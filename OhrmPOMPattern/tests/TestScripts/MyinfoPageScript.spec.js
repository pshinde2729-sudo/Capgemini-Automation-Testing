const { test, expect } = require('@playwright/test');
const { LoginAction } = require("../PageActions/LoginPageActions.spec");
const { MyInfoAction } = require("../PageActions/MyinfoPageaction.spec");

test.describe("My Info Page Test Scenarios", () => {
  test("to verify add name details", async ({ page }) => {
    const loginAction = new LoginAction(page);
    const myinfoAction = new MyInfoAction(page);

    await loginAction.launchBrowser('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginAction.login('Admin', 'admin123');

    await expect(page).toHaveURL(/.*dashboard/);

    await myinfoAction.clickMyinfo();
    await myinfoAction.clickPersonaldetail();
    await myinfoAction.enterFname("Anuj");
    await myinfoAction.entermname("Bhimaji");
    await myinfoAction.enterlname("Kandalkar");
    await myinfoAction.Saveinfo();

    const result = await myinfoAction.checkSaved();
    expect(result).toContain('Success');
  });
});
