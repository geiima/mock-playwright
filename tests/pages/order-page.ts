import { Page } from '@playwright/test'
import { getBackgroundColor } from '../utils/color-validator'
import { Locator } from 'playwright-core'

export class OrderPage {
  readonly page: Page
  readonly statusButton: Locator
  readonly searchInput: Locator
  readonly searchSubmitButton: Locator
  readonly createOrderButton: Locator
  readonly orderSuccessPopup: Locator
  readonly orderNotFound: Locator

  constructor(page: Page) {
    this.page = page
    this.statusButton = page.getByTestId('openStatusPopup-button')
    this.searchInput = page.getByTestId('searchOrder-input')
    this.searchSubmitButton = page.getByTestId('searchOrder-submitButton')
    this.createOrderButton = page.getByTestId('createOrder-button')
    this.orderSuccessPopup = page.getByTestId('orderSuccessfullyCreated-popup-ok-button')
    this.orderNotFound = page.getByRole('heading', { name: 'Order not found' })
  }

  async getStatusButtonColor(): Promise<string> {
    return getBackgroundColor(this.statusButton)
  }

  async getStatusColor(status: string): Promise<string> {
    const locator = this.page.locator('.status-list__status', { hasText: status })
    return getBackgroundColor(locator)
  }

  async openStatusButton() {
    await this.statusButton.click()
  }

  async searchOrderById(orderId: string) {
    await this.page.getByTestId('searchOrder-input').fill(orderId)
    await this.page.getByTestId('searchOrder-submitButton').click()
  }

  async createOrder(customerName: string, phone: string, comment: string) {
    await this.page.getByTestId('username-input').fill(customerName)
    await this.page.getByTestId('phone-input').fill(phone)
    await this.page.getByTestId('comment-input').fill(comment)
    await this.createOrderButton.click()
  }
}
