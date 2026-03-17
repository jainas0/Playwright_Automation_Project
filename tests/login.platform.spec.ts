import { test, expect } from '@playwright/test'
import { LoginPageClass } from '../pages/loginpage.js'
import { testLogger } from '../utils/logger.js'

test('Verify mouse hover action on show credentials button', async ({ page }) => {
    testLogger.info('Test: Verify show credentials hover')
    const loginPage = new LoginPageClass(page)
    await loginPage.navigate()
    const credentials = await loginPage.showCredentials()
    expect(credentials).toContain('miaaviAdmin')
    testLogger.info('Test: Verify show credentials - passed')
})