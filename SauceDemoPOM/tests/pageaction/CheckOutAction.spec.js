const {CheckObject} = require("../pageobject/CheckObject.spec")

class CheckOutAction extends CheckObject{
     /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page,expect) {
    // this.page = page;
    // this.expect = expect;
    super(page,expect)
  }

  async clickaddtocart(){
    await this.addtocart.click()
     

  }
  async clickshoppingcart(){
    await this.shoppingcart.click()
  }
  async clickcheckout(){
    await this.checkout.click()
  }

  async fillfirstname(first){
    await this.firstname.fill(first)
  }

  async filllastname(last){
    await this.lastname.fill(last)
  }

  async fillzipcode(wertjk){
    await this.zipcode.fill(wertjk)

  }

  async clickcontinue() {
    await this.continue.click()
    
  }

  async clickfinish(){
    await this.finish.click()

  }

  async clickbackhome(){
    await this.backhome.click()

  }



}

module.exports={CheckOutAction}