import { Page } from "@playwright/test"
import { pageLogger } from '../utils/logger.js'

export class DoctorPageClass {
    private readonly page: Page
    private readonly outPatientsEle
    private readonly firstPatientEle
    private readonly dragFromEle
    private readonly dragToEle
    private readonly submitBtnEle

    constructor(page: Page) {
        this.page = page
        this.outPatientsEle = this.page.locator("//span[@id='outpatients-label']")
        this.firstPatientEle = this.page.locator("//li[@id='outpatient-item-1']")
        this.dragFromEle = this.page.locator("(//ul/li[1])[2]")
        this.dragToEle = this.page.locator("//div[@data-testid='prescription-inputs-drop-zone']")
        this.submitBtnEle = this.page.locator("//button[@id='submit-prescriptions-button']")
    }

    public async dragAndDropPatient(){
        pageLogger.info('Drag and drop patient to prescription')
        await this.outPatientsEle.click()
        await this.firstPatientEle.click()
        await this.page.waitForTimeout(500)
        await this.dragFromEle.dragTo(this.dragToEle), {
            force: true,      // Bypass actionability checks if needed
            timeout: 5000,   // Set a custom timeout in milliseconds
            noWaitAfter: true // Do not wait for the page to load after the drop
          }
        await this.page.waitForTimeout(500)
        await this.submitBtnEle.click()
        pageLogger.info('Prescription submitted')
    }
}