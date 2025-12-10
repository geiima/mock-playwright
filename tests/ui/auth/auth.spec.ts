import { expect, test } from '@playwright/test'

import {
  mockCreateOrder,
  loginNegative,
  mockLogin,
  mockGetOrder,
  mockNotFoundOrder,
} from '../../mocks/mocks'
import { STATUS_COLORS } from '../../utils/color-validator'
import { LoginPage } from '../../pages/login-page'
import { OrderPage } from '../../pages/order-page'

let loginPage: LoginPage
let orderPage: OrderPage

test.describe('Positive login tests', () => {
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await mockLogin(page)
    await loginPage.open()
    orderPage = await loginPage.login('user', 'password')
  })

  test('Login flow with positive mocks', async ({ page }) => {
    await expect(orderPage.statusButton).toBeVisible()
    expect(await orderPage.getStatusButtonColor()).toBe(STATUS_COLORS.YELLOW)
  })

  test('Login and create order with mocks', async ({ page }) => {
    await mockCreateOrder(page)
    await orderPage.createOrder('Eimante', '5555566666', 'new comment')
    await expect(orderPage.orderSuccessPopup).toBeVisible()
  })

  const statuses = ['OPEN', 'ACCEPTED', 'INPROGRESS', 'DELIVERED']
  for (const status of statuses) {
    test(`Login and check order status: ${status}`, async ({ page }) => {
      await mockGetOrder(page, status)

      await orderPage.openStatusButton()
      await orderPage.searchOrderById('888')

      expect(await orderPage.getStatusColor(status)).toBe(STATUS_COLORS.YELLOW)
    })
  }

  test('Login and verify order is NOT FOUND with mocks', async ({ page }) => {
    await mockNotFoundOrder(page)
    await orderPage.openStatusButton()
    await orderPage.searchOrderById('0000')
    await expect(orderPage.orderNotFound).toBeVisible()
  })
})

test.describe('Negative login test', () => {
  test('Login flow with negative mocks', async ({ page }) => {
    await loginNegative(page)
    const loginPage = new LoginPage(page)
    await loginPage.open()
    await loginPage.login('user', 'password')
    await expect(loginPage.authorizationError).toBeVisible()
  })
})
