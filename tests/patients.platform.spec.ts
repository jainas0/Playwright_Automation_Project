import { test, expect } from './fixtures.js'
import book_an_appointment from '../testdata/book_an_appointment.json' with { type: 'json' }

test('has patient session', async ({ patientSession }) => {
    const appointment = book_an_appointment[0]!
    await patientSession.patientsPage.bookAppointmentFunc(
        appointment.first_name,
        appointment.last_name,
        appointment.age,
        appointment.specialization,
        appointment.symptoms,
        appointment.pathOfReportFile,
        appointment.doctorName,
        appointment.dateVal,
        appointment.timeVal
    )
})

test('Veiw doctor profile', async ({ patientSession }) => {
    const url = await patientSession.patientsPage.doctorProfile()
    expect(url).toContain('https://automatetesting-platform.com/doctor-profile')
})