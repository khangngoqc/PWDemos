import { test, expect, Locator } from "@playwright/test"

test("Booking.com Date Picker Test - Checkin", async ({ page }) => {

    await page.goto("https://www.booking.com/");

    await page.locator('body > div.dc7e768484.a37804931c > div > div > div > div.c1cb99b7ca > div.fd1bba3c6c.a5d282bede > div > div > button').click();

    //Click the date picker field to open the calendar
    await page.getByTestId('searchbox-dates-container').click();

    //Check-in Date selection
    let checkinYear: string = "2027";
    let checkinMonth: string = "June";
    let checkinDate: string = "27";


    //Navigate through the calendar to find the desired check-in month and year
    while (true) {
        const checkInMonthYear = await page.locator("h3[class='e7addce19e af236b7586']").nth(0).innerText();

        console.log(checkInMonthYear);

        const currentMonth = checkInMonthYear.split(" ")[0];
        const currentYear = checkInMonthYear.split(" ")[1];

        if (currentMonth === checkinMonth && currentYear === checkinYear) {
            break;
        } else {
            await page.locator('button[aria-label="Next month"]').click();
        }
    }

    //Select the specific check-in date
    let allDates = await page.locator("table.b8fcb0c66a tbody").nth(0).locator('td').all();
    let checkinDateSelected = false;

    for (const date of allDates) {
        const dateText = await date.innerText();
        if (dateText === checkinDate) {
            await date.click();
            checkinDateSelected = true;
            break;
        }
    }

    expect(checkinDateSelected).toBeTruthy();
    await page.waitForTimeout(1000);

    //Check-in Date selection
    let checkoutYear: string = "2027";
    let checkoutMonth: string = "July";
    let checkoutDate: string = "23";


    //Navigate through the calendar to find the desired check-in month and year
    while (true) {
        const checkOutMonthYear = await page.locator("h3[class='e7addce19e af236b7586']").nth(1).innerText();

        console.log(checkOutMonthYear);

        const currentMonth = checkOutMonthYear.split(" ")[0];
        const currentYear = checkOutMonthYear.split(" ")[1];

        if (currentMonth === checkoutMonth && currentYear === checkoutYear) {
            break;
        } else {
            await page.locator('button[aria-label="Next month"]').click();
        }
    }

    //Select the specific check-in date
    let allDates2 = await page.locator("table.b8fcb0c66a tbody").nth(1).locator('td').all();
    let checkoutDateSelected = false;

    for (const date of allDates2) {
        const dateText = await date.innerText();
        if (dateText === checkoutDate) {
            await date.click();
            checkoutDateSelected = true;
            break;
        }
    }


    expect(checkoutDateSelected).toBeTruthy();

    await page.waitForTimeout(3000);


});