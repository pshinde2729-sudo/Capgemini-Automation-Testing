import{ test } from '@playwright/test'
import { basename } from 'node:path'
const { BaseLibraryClass } = require('../baselibrary/BaseLibaray.spec')

const {PageAction} = require('../pageaction/PageAction.spec')

test('login with valid crenditails',async({page})=>{
    const baselibraryref = new BaseLibraryClass(page)
    const LoginPageref = new PageAction(page)


    try{
        await baselibraryref.gotourl('https://www.saucedemo.com/')
        await LoginPageref.enterusername('standard_user')
        await LoginPageref.enterpassword('secret_sauce')
        await LoginPageref.clickloginbutton()
    }
    finally{
        await LoginPageref.closebrowser()
    }

















})