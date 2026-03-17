import { Page } from '@playwright/test'
import { pageLogger } from '../utils/logger.js'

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
        pageLogger.info('Navigating to login page')
        await this.page.goto('/')
        pageLogger.debug('Login page loaded')
    }

    public async login(usernameValue: string, passwordValue: string){
        pageLogger.info(`Logging in as ${usernameValue}`)
        await this.usernameEle.fill(usernameValue)
        await this.passwordEle.fill(passwordValue)
        await this.loginBtn.click()
        pageLogger.info('Login submitted')
    }

    public async showCredentials(): Promise<string>{
        pageLogger.info('Showing credentials (hover)')
        await this.showCredentialsEle.hover()
        const text = await this.getAdminCredentialsEle.innerText()
        pageLogger.debug('Credentials retrieved')
        return text
    }
}