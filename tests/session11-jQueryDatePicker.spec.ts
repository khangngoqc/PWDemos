import { test, expect, Locator, Page } from "@playwright/test";


async function selectDate(targetYear: String, targetMonth: String, targetDate: String, page: Page, isFuture: boolean) {
    while (true) {
        const currentMonth = await page.locator('.ui-datepicker-month').textContent();
        const currentYear = await page.locator('.ui-datepicker-year').textContent();

        if (currentMonth === targetMonth && currentYear === targetYear) {
            break;
        }

        //future
        if (isFuture) {
            await page.locator('.ui-datepicker-next').click();

        } else {
            //past
            await page.locator('.ui-datepicker-prev').click();
        }


        //await page.waitForTimeout(2000);

    }

    const allDates: Locator[] = await page.locator(".ui-datepicker-calendar td").all();

    for (const date of allDates) {
        const dateText = await date.textContent();
        if (targetDate === dateText) {
            await date.click();
            break;
        }
    }
}

test("jQuery datepicker", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInput: Locator = page.locator('#datepicker');
    expect(dateInput).toBeVisible();

    //using fill() method
    //dateInput.fill("06/27/2026");  //mm/dd/yyyy

    //select date
    await dateInput.click();
    const year = "2027";
    const month = "June";
    const date = "27";

    selectDate(year, month, date, page, true);

    const expectedDate = "06/27/2027";

    await expect(dateInput).toHaveValue(expectedDate);
    await page.waitForTimeout(5000);
})