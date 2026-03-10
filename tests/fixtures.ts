import { test as base } from '@playwright/test'
import { PageObjecManagerClass } from '../pages/page_object_manager.js'
import { credentials } from '../testdata/credentials.js'

type platformFixtures = {
    adminSession: PageObjecManagerClass
    doctorSession: PageObjecManagerClass
    patientSession: PageObjecManagerClass
}

export const test = base.extend<platformFixtures>({
    adminSession: async ({ page }, use) => {
        const objManager = new PageObjecManagerClass(page)
        await objManager.loginPage.navigate()
        await objManager.loginPage.login(credentials.admin.username, credentials.admin.password)
        await use(objManager)
        await objManager.logout()
    },
    doctorSession: async ({ page }, use) => {
        const objManager = new PageObjecManagerClass(page)
        await objManager.loginPage.navigate()
        await objManager.loginPage.login(credentials.doctor.username, credentials.doctor.password)
        await use(objManager)
        await objManager.logout()
    },
    patientSession: async ({ page }, use) => {
        const objManager = new PageObjecManagerClass(page)
        await objManager.loginPage.navigate()
        await objManager.loginPage.login(credentials.patient.username, credentials.patient.password)
        await use(objManager)
        await objManager.logout()
    },
})

export { expect } from '@playwright/test'