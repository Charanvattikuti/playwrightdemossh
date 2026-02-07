const{test,expect} = require('@playwright/test')

test("verify google keyb", async ({page})=>{

    await page.goto("https://google.com")
    // await page.locator("textarea[name='q']").type("charan vattikuti motovlogger")
    // await page.keyboard.press("Control+A")
    // await page.keyboard.press("Control+C")
    // await page.keyboard.press("Backspace")
    //     await page.keyboard.press("Control+V")
    //     await page.keyboard.press("Enter")
        
await page.locator("textarea[name='q']").focus()
await page.keyboard.type("charan vattikuti")
// await page.keyboard.press("ArrowLeft")
await page.keyboard.down("Shift")

for (let i=0; i<"vattikuti".length; i++)

{
    await page.keyboard.press("ArrowLeft")
}
await page.keyboard.up("Shift")
await page.keyboard.press("Backspace")
await page.waitForTimeout(3000)


})