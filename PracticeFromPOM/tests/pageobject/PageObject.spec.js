const { BaseLibraryClass } = require("../baselibrary/BaseLibaray.spec")
class PageObject extends BaseLibraryClass{
    /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */

  constructor(page,expect) {
    super(page,expect)
    // this.page = page;
    // this.expect = expect;

    this.username=this.page.locator("//input[@id='user-name']")
    this.password=this.page.locator("//input[@id='password']")
    this.loginbutton=this.page.locator("//input[@id='login-button']")
  }


} 

module.exports={PageObject}