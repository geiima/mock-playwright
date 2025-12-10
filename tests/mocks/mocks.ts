import { fakeJwt } from '../utils/jwt-generator'
import { Page } from '@playwright/test'

// LOGIN MOCK
export async function mockLogin(page: Page) {
  const jwt = fakeJwt()

  await page.route('**/login/student', async (route) => {
    await route.fulfill({
      body: jwt, // plain text token
      status: 200,
    })
  })
}

// NEGATIVE LOGIN MOCK
export async function loginNegative(page: Page) {
  await page.route('**/login/student', async (route) => {
    await route.fulfill({
      // body not a json but a plain text
      status: 401,
    })
  })
}

// CREATE ORDER MOCK
export async function mockCreateOrder(page: Page) {
  const orderResponse = {
    status: 'OPEN',
    courierId: null,
    customerName: 'test',
    customerPhone: '555555666',
    comment: 'comment',
    id: 7777,
  }

  await page.route('**/orders', async (route) => {
    await route.fulfill({
      // body not a json but a plain text
      json: orderResponse,
      status: 200,
    })
  })
}

// GET ORDER BY ID MOCK
export async function mockGetOrder(page: Page, status: string) {
  const orderResponse = {
    status: status,
    courierId: null,
    customerName: 'test',
    customerPhone: '555555',
    comment: '12345',
    id: 888,
  }

  await page.route('**/orders/888', async (route) => {
    await route.fulfill({
      // body not a json but a plain text
      json: orderResponse,
      status: 200,
    })
  })
}

// ORDER NOT FOUND MOCK

export async function mockNotFoundOrder(page: Page) {
  await page.route('**/orders/0000', async (route) => {
    await route.fulfill({
      // body not a json but a plain text
      status: 200,
    })
  })
}
