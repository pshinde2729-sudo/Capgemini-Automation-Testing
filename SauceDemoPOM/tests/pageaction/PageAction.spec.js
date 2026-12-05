const {PageObject} = require("../pageobject/PageObject.spec")

class PageAction extends PageObject{
     /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {

    super(page,expect)
    
    
  }

  async enterusername(pratiksha){
    await this.username.screenshot({path :"C://Users//91950//Desktop//Capgemini Automation Testing//SauceDemoPOM//Screenshots/Login/usernamepre.png"})
    await this.username.fill(pratiksha)
    await this.username.screenshot({path :"C://Users//91950//Desktop//Capgemini Automation Testing//SauceDemoPOM//Screenshots/Login/usernamepost.png"})
    await this.page.waitForTimeout(1000)
  }
   async enterpassword(abc){
    await this.password.fill(abc)
    await this.page.waitForTimeout(1000)
   }
   async clickloginbutton(){
    await this.loginbutton.click()
    await this.page.waitForTimeout(1000)
   }
 
}
module.exports={PageAction};