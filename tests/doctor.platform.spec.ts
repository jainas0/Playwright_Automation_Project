import { test, expect } from './fixtures.js'
import { testLogger } from '../utils/logger.js'

test('has doctor session', async ({ doctorSession }) => {
    testLogger.info('Test: has doctor session - drag and drop patient')
    await doctorSession.doctorPage.dragAndDropPatient()
    testLogger.info('Test: has doctor session - completed')
})