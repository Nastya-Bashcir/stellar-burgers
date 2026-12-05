import { writeFileSync, mkdirSync } from 'node:fs';

const ingredients = {
  success: true,
  data: [
    {
      _id: '6acd6b8163765e371c0bd9eb',
      name: 'Краторная булка N-200i',
      type: 'bun',
      proteins: 80,
      fat: 24,
      carbohydrates: 53,
      calories: 420,
      price: 1255,
      image: 'https://norma.ffapi.ru/images/bun-02.png',
      image_mobile: 'https://norma.ffapi.ru/images/bun-02-mobile.png',
      image_large: 'https://norma.ffapi.ru/images/bun-02-large.png',
    },
    {
      _id: '6acd6b8163765e9acf0bd9ef',
      name: 'Филе Люминесцентного',
      type: 'main',
      proteins: 420,
      fat: 142,
      carbohydrates: 242,
      calories: 643,
      price: 424,
      image: 'https://norma.ffapi.ru/images/meat-01.png',
      image_mobile: 'https://norma.ffapi.ru/images/meat-01-mobile.png',
      image_large: 'https://norma.ffapi.ru/images/meat-01-large.png',
    },
    {
      _id: '6acd6b8163765e05c50bd9f2',
      name: 'Соус Spicy-X',
      type: 'sauce',
      proteins: 30,
      fat: 20,
      carbohydrates: 40,
      calories: 30,
      price: 90,
      image: 'https://norma.ffapi.ru/images/sauce-02.png',
      image_mobile: 'https://norma.ffapi.ru/images/sauce-02-mobile.png',
      image_large: 'https://norma.ffapi.ru/images/sauce-02-large.png',
    },
  ],
};

const login = {
  success: true,
  accessToken: 'Bearer mock-access-token',
  refreshToken: 'mock-refresh-token',
  user: { email: 'test@test.com', name: 'Test User' },
};

const authToken = {
  success: true,
  accessToken: 'Bearer mock-access-token',
  refreshToken: 'mock-refresh-token',
};

const authUser = {
  success: true,
  user: { email: 'test@test.com', name: 'Test User' },
};

const order = {
  success: true,
  name: 'Краторный люминесцентный бургер',
  order: {
    _id: '6b0efa2bd52992ca5ffe7752',
    number: 12345,
    name: 'Краторный люминесцентный бургер',
    ingredients: ['6acd6b8163765e371c0bd9eb', '6acd6b8163765e9acf0bd9ef'],
  },
};

const ordersAll = { success: true, orders: [order.order] };

const createEntry = (method, url, body) => ({
  request: {
    method,
    url,
    httpVersion: 'HTTP/1.1',
    headers: [],
    queryString: [],
    cookies: [],
    headersSize: -1,
    bodySize: -1,
  },
  response: {
    status: 200,
    statusText: 'OK',
    httpVersion: 'HTTP/1.1',
    headers: [
      { name: 'Content-Type', value: 'application/json' },
      { name: 'Access-Control-Allow-Origin', value: '*' },
    ],
    cookies: [],
    content: {
      size: JSON.stringify(body).length,
      mimeType: 'application/json',
      text: JSON.stringify(body),
    },
    redirectURL: '',
    headersSize: -1,
    bodySize: -1,
    timings: { send: 0, wait: 0, receive: 0 },
  },
  time: 0,
  timings: { send: 0, wait: 0, receive: 0 },
});

const har = {
  log: {
    version: '1.2',
    creator: { name: 'Manual', version: '1.0' },
    entries: [
      createEntry('GET', 'https://norma.ffapi.ru/api/ingredients', ingredients),
      createEntry('POST', 'https://norma.ffapi.ru/api/auth/login', login),
      createEntry('POST', 'https://norma.ffapi.ru/api/auth/token', authToken),
      createEntry('GET', 'https://norma.ffapi.ru/api/auth/user', authUser),
      createEntry('POST', 'https://norma.ffapi.ru/api/orders', order),
      createEntry('GET', 'https://norma.ffapi.ru/api/orders/all', ordersAll),
    ],
  },
};

mkdirSync('tests/hars', { recursive: true });
writeFileSync('tests/hars/constructor.har', JSON.stringify(har, null, 2));
console.log('HAR создан');