const {BaseLibraryClass } = require("../baselibrary/BaseLibaray.spec")
class CheckObject extends BaseLibraryClass{
    /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
    // this.page = page;
    // this.expect = expect;
    super(page,expect)


    this.addtocart=this.page.locator("//button[@name='add-to-cart-sauce-labs-backpack']")
    this.shoppingcart=this.page.locator("//a[@data-test='shopping-cart-link']")
    this.checkout=this.page.locator("//button[@data-test='checkout']")
    this.firstname=this.page.locator("//input[@data-test='firstName']")
    this.lastname=this.page.locator("//input[@data-test='lastName']")
    this.zipcode=this.page.locator("//input[@data-test='postalCode']")
    this.continue=this.page.locator("//input[@data-test='continue']")
    this.finish=this.page.locator("//button[@data-test='finish']")
    this.backhome=this.page.locator("//button[@data-test='back-to-products']")

    }
}
module.exports={CheckObject}