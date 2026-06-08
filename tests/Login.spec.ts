import test from "@playwright/test";
import { Login } from "../pages/Login";
import { Utils } from "../pages/Util";

test('Login',async({page})=>
{
    const util =new Utils(page)
    const login=new Login(page)
    
    await util.Url("https://www.facebook.com/")

    await login.LoginPage("dfgy","hhkio")
    
  
})