const { test, expect } = require('@playwright/test')
test("select from droprdown", async function ({ page }) {

    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    await page.locator("#state").selectOption({ label: "Goa" })   //best
    await page.waitForTimeout(5000)


    await page.locator("#state").selectOption({ value: "Himachal Pradesh" })

    await page.waitForTimeout(5000)

    await page.locator("#state").selectOption({ index: 4 })
    await page.waitForTimeout(5000)

    //    const value = await page.locator("#state").textContent()

    //    console.log("All dropdown values "+value);

    //    await expect(value.includes("Keralaa")).toBeTruthy()

    let state = await page.$("#state")
    let allElements = await state.$$("option")

    let ddstatus = false

    for (let i = 0; i < allElements.length; i++) {

        let element = allElements[i]
        let value = await element.textContent()
        console.log("value from dropdown using for loop" + value);

        if (value.includes("Rajasthan")) {
            ddstatus = true
            break

        }
    }
    await expect(ddstatus).toBeTruthy()


    await page.locator("#Hobbies").selectOption(['playing', 'swimming'])

    await page.waitForTimeout(3000)

    })