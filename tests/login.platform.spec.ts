import { test, expect } from '@playwright/test'
import { LoginPageClass } from '../pages/loginpage.js'

test('Verify mouse hover action on show credentials button', async ({ page }) => {
    const loginPage = new LoginPageClass(page)
    await loginPage.navigate()
    const credentials = await loginPage.showCredentials()
    expect(credentials).toContain('miaaviAdmin')
})