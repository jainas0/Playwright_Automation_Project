import { test, expect } from '../tests/fixtures.js'
import add_doctor_data from '../testdata/add_doctor_data.json' with { type: 'json' }

test.describe.serial('Admin doctor add and delete', () => {
    for (const data of add_doctor_data) {
        test(`Login and add a doctor: ${data.doctor_name}`, async ({ adminSession }) => {
            await adminSession.adminPage.addADoctor(
                data.doctor_name,
                data.doctor_specialazation,
                data.doctor_location,
                data.doctor_email,
                data.doctor_phone
            )
        })

        test(`Login and delete a doctor: ${data.doctor_name}`, async ({ adminSession }) => {
            await adminSession.adminPage.deleteDoctor(
                data.doctor_name,
                data.doctor_email
            )
        })
    }
})