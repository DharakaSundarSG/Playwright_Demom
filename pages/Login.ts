import { Locator ,Page} from "@playwright/test";

export class Login 
{
    page:Page
    username:Locator
    userpass:Locator
    Loginpage:Locator
    constructor(page:Page)
    {
              this.page=page
        this.username=page.locator(`[name="email"]`)
        this.userpass=page.locator(`[name="pass"]`)
        this.Loginpage=page.getByRole('button', { name: 'Log in' })

    }
    public async LoginPage(username:string,userpass:string)
    {
        this.username.fill(username)
        this.userpass.fill(userpass)
        this.Loginpage.click()
        


    }
    }
    