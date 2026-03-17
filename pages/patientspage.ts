import { Page, Locator } from '@playwright/test'
import { pageLogger } from '../utils/logger.js'

export class PatientsPageClass{
    private readonly page
    private readonly locationPopupEle
    private readonly first_nameEle
    private readonly last_nameEle
    private readonly genderMale
    private readonly ageEle
    private readonly specialazationEle
    private readonly symptomsEle
    private readonly attachEle
    private readonly doctorEle
    private readonly dateEle
    private readonly timeEle
    private readonly allCheckBoxes
    private readonly book_appointmentEle
    private readonly searchDoctorEle
    private readonly viewProfile

    constructor(page: Page){
        this.page = page
        this.locationPopupEle = this.page.locator("//h3[text()='Mumbai']")
        this.first_nameEle = this.page.locator("//input[@id='first-name']")
        this.last_nameEle = this.page.locator("//input[@id='last-name']")
        this.genderMale = this.page.locator("//span[text()='Male']")
        this.ageEle = this.page.locator("//input[@id='age']")
        this.specialazationEle = this.page.locator("//select[@id='specialization-select']")
        this.symptomsEle = this.page.getByPlaceholder("Describe your symptoms...")
        this.attachEle = this.page.locator('input[type="file"]')
        this.doctorEle = this.page.locator("//select[@id='doctor-select']")
        this.dateEle = this.page.getByTestId('input-appointment-date')
        this.timeEle = this.page.locator("//select[@id='appointment-time']") 
        this.allCheckBoxes = this.page.locator("//input[@type='checkbox']")
        this.book_appointmentEle = this.page.locator("//button[@id='booking-submit-button']")
        this.searchDoctorEle = this.page.locator("//button[@id='search-tab-button']")
        this.viewProfile = this.page.getByRole("button", { name: "View Profile" })
    }

    public async bookAppointmentFunc(first_name_value: string, last_name_value: string, ageValue: number, specialazationValue: string, symptomsVal: string, pathOfReportFile: string, doctorName: string, dateVal: string, timeVal: string){
        pageLogger.info(`Booking appointment: ${first_name_value} ${last_name_value} with ${doctorName} on ${dateVal}`)
        await this.locationPopupEle.click()
        await this.first_nameEle.fill(first_name_value)
        await this.last_nameEle.fill(last_name_value)
        await this.genderMale.click()
        await this.ageEle.fill(ageValue.toString())
        await this.specialazationEle.selectOption(specialazationValue)
        await this.symptomsEle.fill(symptomsVal)
        await this.attachEle.setInputFiles(pathOfReportFile)
        await this.doctorEle.selectOption(doctorName)
        await this.dateEle.fill(dateVal)
        await this.timeEle.selectOption(timeVal)
        for (const box of await this.allCheckBoxes.all()) {
            await box.check();
            await this.page.waitForTimeout(500)
        }
        await this.page.waitForTimeout(500)
        await this.book_appointmentEle.click()
        pageLogger.info('Appointment booking submitted')
    }

    public async doctorProfile(): Promise<string>{
        pageLogger.info('Opening doctor profile (new tab)')
        await this.searchDoctorEle.click()

        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),  // Wait for the new tab to be created
            this.viewProfile.first().click(),                  // The action that opens the new tab
        ])

        await newPage.waitForLoadState()
        const newTabUrl = newPage.url()
        pageLogger.info(`Doctor profile opened: ${newTabUrl}`)
        return newTabUrl
    }
}