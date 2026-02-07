const{test, expect} = require('@playwright/test')

test.use({viewport:{width:1500,height:1000}})

test ("errortest", async function ({page}) {

      await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

      console.log(await page.viewportSize().width)
      console.log(await page.viewportSize().height)

    await page.getByPlaceholder("Username").type("Admin",{delay:100})
    await page.locator("input[name='password']").type("admin1923",{delay:100})

    await page.locator("//button[@type='submit']").click()

    const errormessage=await page.locator("//p[text()='Invalid credentials']").textContent()
    console.log("error message is "+errormessage)

    expect(errormessage.includes("Invalid")).toBeTruthy()

    expect(errormessage==="Invalid credentials").toBeTruthy()
})