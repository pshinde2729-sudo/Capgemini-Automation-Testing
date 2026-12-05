import{ test } from '@playwright/test'
import { basename } from 'node:path'
const { BaseLibraryClass } = require('../baselibrary/BaseLibaray.spec')
const {PageAction} = require('../pageaction/PageAction.spec')
const {CheckOutAction} = require('../pageaction/CheckOutAction.spec')

test('login with valid crenditails',async({page})=>{
    const baselibraryref = new BaseLibraryClass(page)
    const LoginPageref = new PageAction(page)
    const checkoutref = new CheckOutAction(page)


    try{
        await baselibraryref.gotourl('https://www.saucedemo.com/')
        await LoginPageref.enterusername('standard_user')
        await LoginPageref.enterpassword('secret_sauce')
        await LoginPageref.clickloginbutton()
        await checkoutref.clickaddtocart()
        await checkoutref.clickshoppingcart()
        await checkoutref.clickcheckout()
        await checkoutref.fillfirstname("Pratiksha")
        await checkoutref.filllastname("Shinde")
        await checkoutref.fillzipcode("413307")
        await checkoutref.clickcontinue()
        await checkoutref.clickfinish()
        await checkoutref.clickbackhome()
    }
    finally{
        await LoginPageref.closebrowser()
    }

















})