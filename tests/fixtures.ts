import { test as base } from '@playwright/test'
import { PageObjecManagerClass } from '../pages/page_object_manager.js'
import { credentials } from '../testdata/credentials.js'
import { fixtureLogger } from '../utils/logger.js'

type platformFixtures = {
    adminSession: PageObjecManagerClass
    doctorSession: PageObjecManagerClass
    patientSession: PageObjecManagerClass
}

export const test = base.extend<platformFixtures>({
    adminSession: async ({ page }, use) => {
        fixtureLogger.info('Starting admin session')
        const objManager = new PageObjecManagerClass(page)
        await objManager.loginPage.navigate()
        fixtureLogger.info('Logging in as admin')
        await objManager.loginPage.login(credentials.admin.username, credentials.admin.password)
        await use(objManager)
        fixtureLogger.info('Admin session ended, logging out')
        await objManager.logout()
    },
    doctorSession: async ({ page }, use) => {
        fixtureLogger.info('Starting doctor session')
        const objManager = new PageObjecManagerClass(page)
        await objManager.loginPage.navigate()
        fixtureLogger.info('Logging in as doctor')
        await objManager.loginPage.login(credentials.doctor.username, credentials.doctor.password)
        await use(objManager)
        fixtureLogger.info('Doctor session ended, logging out')
        await objManager.logout()
    },
    patientSession: async ({ page }, use) => {
        fixtureLogger.info('Starting patient session')
        const objManager = new PageObjecManagerClass(page)
        await objManager.loginPage.navigate()
        fixtureLogger.info('Logging in as patient')
        await objManager.loginPage.login(credentials.patient.username, credentials.patient.password)
        await use(objManager)
        fixtureLogger.info('Patient session ended, logging out')
        await objManager.logout()
    },
})

export { expect } from '@playwright/test'