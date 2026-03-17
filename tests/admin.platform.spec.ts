import { test, expect } from './fixtures.js'
import add_doctor_data from '../testdata/add_doctor_data.json' with { type: 'json' }
import { testLogger } from '../utils/logger.js'

test.describe.serial('Admin doctor add and delete', () => {
    for (const data of add_doctor_data) {
        test(`Login and add a doctor: ${data.doctor_name}`, async ({ adminSession }) => {
            testLogger.info(`Test: Add doctor - ${data.doctor_name}`)
            await adminSession.adminPage.addADoctor(
                data.doctor_name,
                data.doctor_specialazation,
                data.doctor_location,
                data.doctor_email,
                data.doctor_phone
            )
            testLogger.info(`Test: Add doctor completed - ${data.doctor_name}`)
        })

        test(`Login and delete a doctor: ${data.doctor_name}`, async ({ adminSession }) => {
            testLogger.info(`Test: Delete doctor - ${data.doctor_name}`)
            await adminSession.adminPage.deleteDoctor(
                data.doctor_name,
                data.doctor_email
            )
            testLogger.info(`Test: Delete doctor completed - ${data.doctor_name}`)
        })
    }
})