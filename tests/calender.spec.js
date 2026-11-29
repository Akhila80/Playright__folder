import test from '@playwright/test'
test("calender test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/date-picker.php")
    const datepicker = page.locator(".form-control.datepicker")
    await datepicker.click()
    await page.locator(".datepicker-days").locator("th.datepicker-switch").click()
    await page.locator(".datepicker-months").locator("th.datepicker-switch").click()

    const year = 2017
    const month = 9
    const day = 20
    while (true) {
        const yearrange = await page.locator(".datepicker-years").locator("th.datepicker-switch").textContent()
        console.log("year range is from " + yearrange)
        const yeararray = yearrange.split("-")
        const startyear = parseInt(yeararray[0])
        const endyear = parseInt(yeararray[1])
        console.log("start year is " + startyear)
        console.log("end year is " + endyear)

        if (year >= startyear && year <= endyear) {
            break
        } else if (year < startyear) {
            await page.locator(".datepicker-years").locator(".prev").click()
        }
        else {
            await page.locator(".datepicker-years").locator(".next").click()
        }
    }
    await page.locator(".datepicker-years").locator(".year", { hasText: year.toString() }).click()
    await page.locator(".datepicker-months").locator(".month").nth(month - 1).click()
    await page.locator(".datepicker-days").locator(".day:not(.new)",{ hasText: new RegExp(`^${day}$`) }).click()
    await page.waitForTimeout(3000)


})
