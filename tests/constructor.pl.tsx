import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

test.describe('Тестирование конструктора бургера', () => {
  let page: Page;

  test.beforeEach(async ({ page: p }) => {
    page = p;

    const harPath = join(__dirname, 'hars', 'constructor.har');
    await page.routeFromHAR(harPath, { update: false });

    await page.route('**/api/auth/user', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, user: { email: 'test@test.com', name: 'Test User' } }),
      })
    );

    await page.route('**/api/orders', route =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, name: 'Тестовый бургер', order: { number: 12345 } }),
      })
    );

    await page.addInitScript(() => {
      localStorage.setItem('accessToken', 'Bearer mock-access-token');
      localStorage.setItem('refreshToken', 'mock-refresh-token');
    });

    await page.goto('http://localhost:4000/');
    await page.waitForSelector('text=Краторная булка');
  });

  const card = (name: string) =>
    page.locator('[class*="burger-ingredient__container"]').filter({ hasText: name });

  test('Добавление булки из списка в конструктор', async () => {
    await card('Краторная булка').locator('button:has-text("Добавить")').click();
    await expect(page.locator('[class*="constructor-element_pos_top"]')).toContainText('Краторная булка');
    console.log(await page.locator('[class*="burger-ingredient__container"]').count());
  });

  test('Добавление начинки из списка в конструктор', async () => {
    await card('Филе Люминесцентного').locator('button:has-text("Добавить")').click();
    await expect(page.locator('[class*="burger-constructor__elements"]')).toContainText('Филе Люминесцентного');
  });

  test('Открытие модального окна ингредиента', async () => {
    await page.locator('[class*="burger-ingredient__article"]').filter({ hasText: 'Филе Люминесцентного' }).click();

    const modal = page.locator('[class*="modal__modal"]');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText('Филе Люминесцентного');
    await expect(modal).toContainText('643');
  });

  test('Закрытие модального окна по крестику', async () => {
    await page.locator('[class*="burger-ingredient__article"]').filter({ hasText: 'Краторная булка' }).click();
    const modal = page.locator('[class*="modal__modal"]');
    await expect(modal).toBeVisible();

    await page.locator('button[aria-label="Закрыть"]').click();
    await expect(modal).not.toBeVisible();
  });

  test('Закрытие модального окна по клику на оверлей', async () => {
    await page.locator('[class*="burger-ingredient__article"]').filter({ hasText: 'Краторная булка' }).click();
    const modal = page.locator('[class*="modal__modal"]');
    await expect(modal).toBeVisible();

    await page.locator('[class*="modal-overlay"]').click({ position: { x: 10, y: 10 } });
    await expect(modal).not.toBeVisible();
  });

  test('Создание заказа', async () => {
    await card('Краторная булка').locator('button:has-text("Добавить")').click();
    await card('Филе Люминесцентного').locator('button:has-text("Добавить")').click();

    await page.locator('button:has-text("Оформить заказ")').click();

    const orderModal = page.locator('[class*="modal__modal"]');
    await expect(orderModal).toBeVisible();
    await expect(orderModal.getByText('12345', { exact: true })).toBeVisible();

    await page.locator('button[aria-label="Закрыть"]').click();
    await expect(orderModal).not.toBeVisible();

    await expect(page.locator('[class*="constructor-element_pos_top"]')).toHaveCount(0);
    await expect(page.locator('[class*="constructor-element_pos_bottom"]')).toHaveCount(0);
    await expect(page.getByText('Выберите начинку')).toBeVisible();
  });

  test('Удаление начинки из конструктора', async () => {
    await card('Филе Люминесцентного').locator('button:has-text("Добавить")').click();
    await card('Соус Spicy-X').locator('button:has-text("Добавить")').click();

    const list = page.locator('[class*="burger-constructor__elements"]');
    await expect(list).toContainText('Филе Люминесцентного');
    await expect(list).toContainText('Соус Spicy-X');

    await list.locator('li')
    .filter({ hasText: 'Филе Люминесцентного' })
    .locator('span[class*="constructor-element__action"] svg')
    .click();

    await expect(list).not.toContainText('Филе Люминесцентного');
    await expect(list).toContainText('Соус Spicy-X');
  });
});