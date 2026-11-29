import { test, expect } from '@playwright/test';
import type { Page, Route } from '@playwright/test';

test.describe('Тестирование конструктора бургера', () => {
  let page: Page;

  test.beforeEach(async ({ page: p }) => {
    page = p;

    await page.route('**/api/ingredients', async (route: Route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: [
            {
              _id: '643d69a513f7700027a1d977',
              name: 'Краторная булка N-200i',
              type: 'bun',
              proteins: 80,
              fat: 24,
              carbohydrates: 53,
              calories: 420,
              price: 1255,
              image: '',
              image_mobile: '',
              image_large: '',
            },
            {
              _id: '643d69a513f7700027a1d978',
              name: 'Филе Люминесцентного тетраодонтимформа',
              type: 'main',
              proteins: 44,
              fat: 26,
              carbohydrates: 85,
              calories: 643,
              price: 988,
              image: '',
              image_mobile: '',
              image_large: '',
            },
            {
              _id: '643d69a513f7700027a1d979',
              name: 'Соус Spicy-X',
              type: 'sauce',
              proteins: 30,
              fat: 20,
              carbohydrates: 40,
              calories: 30,
              price: 90,
              image: '',
              image_mobile: '',
              image_large: '',
            },
          ],
        }),
      });
    });

    await page.context().addCookies([
      {
        name: 'accessToken',
        value: 'Bearer mock-access-token',
        domain: 'localhost',
        path: '/',
      },
      {
        name: 'refreshToken',
        value: 'mock-refresh-token',
        domain: 'localhost',
        path: '/',
      },
    ]);

    await page.goto('http://localhost:4000/');
    await page.waitForSelector('text=Краторная булка');
  });

  test('Добавление булки из списка в конструктор', async () => {
    const bunCard = page.locator('[class*="burger-ingredient"]').filter({ hasText: 'Краторная булка' }).first();
    const addButton = bunCard.locator('button:has-text("Добавить")').first();
    await addButton.click();

    const constructorBun = page.locator('[class*="constructor-element_pos_top"]');
    await expect(constructorBun).toBeVisible();
  });

  test('Добавление начинки из списка в конструктор', async () => {
    const fillingCard = page.locator('[class*="burger-ingredient"]').filter({ hasText: 'Филе Люминесцентного' }).first();
    const addButton = fillingCard.locator('button:has-text("Добавить")').first();
    await addButton.click();

    const constructorIngredients = page.locator('[class*="burger-constructor__elements"]');
    await expect(constructorIngredients).toBeVisible();
  });

  test('Открытие модального окна ингредиента', async () => {
    const ingredient = page.locator('text=Краторная булка N-200i').first();
    await ingredient.click();

    const modal = page.locator('[class*="modal"]').first();
    await expect(modal).toBeVisible();
  });

  test('Закрытие модального окна по крестику', async () => {
    const ingredient = page.locator('text=Краторная булка N-200i').first();
    await ingredient.click();

    const modal = page.locator('[class*="modal"]').first();
    await expect(modal).toBeVisible();

    const closeButton = page.locator('button[aria-label="Закрыть"]');
    await closeButton.click();

    await expect(modal).not.toBeVisible();
  });

  test('Закрытие модального окна по клику на оверлей', async () => {
    const ingredient = page.locator('text=Краторная булка N-200i').first();
    await ingredient.click();

    const modal = page.locator('[class*="modal__modal"]');
    await expect(modal).toBeVisible();

    await page.mouse.click(10, 10);

    await expect(modal).not.toBeVisible();
  });

  test('Создание заказа', async () => {
    await page.route('**/api/orders', async (route: Route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          name: 'Флюоресцентный бургер',
          order: { number: 12345 },
        }),
      });
    });

    await page.route('**/api/auth/user', async (route: Route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          user: { email: 'test@test.com', name: 'Test User' },
        }),
      });
    });

    const bunCard = page.locator('[class*="burger-ingredient"]').filter({ hasText: 'Краторная булка' }).first();
    const bunButton = bunCard.locator('button:has-text("Добавить")').first();
    await bunButton.click();

    const fillingCard = page.locator('[class*="burger-ingredient"]').filter({ hasText: 'Филе Люминесцентного' }).first();
    const fillingButton = fillingCard.locator('button:has-text("Добавить")').first();
    await fillingButton.click();

    const orderButton = page.locator('button:has-text("Оформить заказ")');
    await orderButton.click();

    const orderModal = page.locator('[class*="modal__modal"]');
    await expect(orderModal).toBeVisible();

    const orderNumber = page.locator('text=12345');
    await expect(orderNumber).toBeVisible();

    const closeButton = page.locator('button[aria-label="Закрыть"]');
    await closeButton.click();

    await expect(orderModal).not.toBeVisible();
  });
});