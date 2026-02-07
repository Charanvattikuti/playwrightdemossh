const {test, expect} =require("@playwright/test")
test("virify file upload", async function ({page}) {
    await page.goto("https://the-internet.herokuapp.com/upload")
    await page.locator("#file-upload").setInputFiles("./upload/products.JPG");
    await page.locator("#file-submit").click()
    expect (await page.locator("//h3")).toHaveText("File Uploaded!")



    
})