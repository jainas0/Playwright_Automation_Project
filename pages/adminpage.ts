import { Page, Locator } from "@playwright/test"

export class AdminPageClass {
    private readonly page
    private readonly plusAddDoctorEle
    private readonly nameEle
    private readonly specializationEle
    private readonly locationEle
    private readonly emailEle
    private readonly phoneEle
    private readonly addDoctorEle

    private readonly searchEle
    
    private readonly logoutEle

    constructor(page: Page){
        this.page = page
        this.plusAddDoctorEle = this.page.getByRole("button", { name: "+ Add Doctor" })
        this.nameEle = this.page.locator("//input[@id='doctor-name']")
        this.specializationEle = this.page.locator("//select[@id='doctor-specialization']")
        this.locationEle = this.page.locator("//select[@id='doctor-location']")
        this.emailEle = this.page.locator("//input[@id='doctor-email']")
        this.phoneEle = this.page.locator("//input[@id='doctor-phone']")
        this.addDoctorEle = this.page.locator("//button[@data-testid='submit-doctor-button']")
        this.logoutEle = this.page.getByRole("button", { name: 'Logout' })
        this.searchEle = this.page.getByPlaceholder("Search...")
    }

    public async addADoctor(docName: string, docspecialization: string, docLocation: string, docEmail: string, docPhone: number){
        await this.plusAddDoctorEle.click()
        await this.nameEle.fill(docName)
        await this.specializationEle.selectOption(docspecialization)
        await this.locationEle.selectOption(docLocation)
        await this.emailEle.fill(docEmail)
        await this.phoneEle.fill(docPhone.toString())
        await this.page.waitForTimeout(500)
        await this.addDoctorEle.click()
    }

    public async deleteDoctor(docName: string, docEmail: string){
        await this.searchEle.fill(docName)
        const rows = this.page.locator("//tbody/tr")
        const rowCount = await rows.count()
        for (let indexVal = 0; indexVal < rowCount; indexVal++) {
            const row = rows.nth(indexVal)
            const nameCell = row.locator("td").nth(0)
            const emailCell = row.locator("td").nth(3)
            const name = (await nameCell.innerText()).trim()
            const email = (await emailCell.innerText()).trim()
            if (name === docName && email === docEmail) {
                this.page.once("dialog", async (dialog) => {
                    await dialog.accept(docName)
                })
                await row.getByRole("button", { name: "Delete" }).click()
                return
            }
        }
    }

    public async logout(){
        await this.logoutEle.click()
    }
}


/*

//tagname[@attributename='attributevalue']
//input[@id='doctor-name']


//tagname[constains(@attributename, attributevalue)]

//tagname[text()='textvalue')]

//button[text()='Add Doctor']


*/
