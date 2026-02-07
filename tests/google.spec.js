const{test,expect} = require('@playwright/test')

test("verify google title", async ({page})=>{

    await page.goto("https://google.com")

    const url = await page.url()

    console.log("title is "+url)

    const title=await page.title()

    console.log("Titile is" +title)

    await expect(page).toHaveTitle("Google")
    
})