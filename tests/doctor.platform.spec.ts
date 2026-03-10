import { test, expect } from '../tests/fixtures.js'

test('has doctor session', async ({ doctorSession }) => {
    await doctorSession.doctorPage.dragAndDropPatient()
})