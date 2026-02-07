const { test, expect } = require('@playwright/test')
test("frames", async function ({ page }) {

await page.goto("https://docs.oracle.com/en/java/javase/25/")

const iframe = await page.frameLocator("iframexpath")

await iframe.locator("insideframe xpath").click()


await page.pause()

})