const {test, expect}= require("@playwright/test")
test("googlesuggestions", async function ({page}) {

 await page.goto("https://google.com")
    await page.locator("textarea[name='q']").type("charan")
    await page.waitForSelector("//li[@role='presentation']")
 const elements=await page.$$("//li[@role='presentation']")

    for (let i=0; i>elements.length;i++)
    {

        const text = await elements[i].textContent()

        if (text.includes("raj"))
        {
            await elements[i].click()
            break

        }


    }

})