import { Page } from '@playwright/test'
import { LoginPageClass } from '../pages/loginpage.js'
import { AdminPageClass } from '../pages/adminpage.js'
import { PatientsPageClass } from '../pages/patientspage.js'
import { DoctorPageClass } from '../pages/doctorpage.js'

export class PageObjecManagerClass {
    private readonly page
    private readonly loginpage: LoginPageClass
    private readonly adminpage: AdminPageClass
    private readonly patientspage: PatientsPageClass
    private readonly doctorpage: DoctorPageClass

    constructor (page: Page){
        this.page = page
        this.loginpage = new LoginPageClass(this.page)
        this.adminpage = new AdminPageClass(this.page)
        this.patientspage = new PatientsPageClass(this.page)
        this.doctorpage = new DoctorPageClass(this.page)
    }

    public get loginPage(): LoginPageClass {
        return this.loginpage
    }

    public get adminPage(): AdminPageClass {
        return this.adminpage
    }

    public get doctorPage(): DoctorPageClass {
        return this.doctorpage
    }

    public get patientsPage(): PatientsPageClass {
        return this.patientspage
    }

    public async logout(): Promise<void> {
        await this.page.getByRole('button', { name: 'Logout' }).click()
    }
}