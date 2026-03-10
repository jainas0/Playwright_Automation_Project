import { Page } from '@playwright/test'

export class LoginPageClass {

    private readonly page
    private readonly usernameEle
    private readonly passwordEle
    private readonly showCredentialsEle
    private readonly getAdminCredentialsEle
    private readonly loginBtn

    constructor(page: Page){
        this.page = page
        this.usernameEle = this.page.getByPlaceholder('Enter username')
        this.passwordEle = this.page.getByPlaceholder('Enter password')
        this.showCredentialsEle = this.page.getByText('Show Credentials')
        this.getAdminCredentialsEle = this.page.locator("//ul[@class='login-credentials-list']/li[1]")
        this.loginBtn = this.page.getByRole("button", { name: 'Login' })
    }

    public async navigate(){
        await this.page.goto('/')
    }

    public async login(usernameValue: string, passwordValue: string){
        await this.usernameEle.fill(usernameValue)
        await this.passwordEle.fill(passwordValue)
        await this.loginBtn.click()
    }

    public async showCredentials(): Promise<string>{
        await this.showCredentialsEle.hover()
        return await this.getAdminCredentialsEle.innerText()
    }
}