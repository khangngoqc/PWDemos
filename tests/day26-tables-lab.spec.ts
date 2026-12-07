import { expect, test, Locator } from "@playwright/test";

test("Lab 1: Handling Dynamic Table", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const rows: Locator[] = await page.locator("#taskTable tbody tr").all();
    const expectedCpu: string = await page.locator(".chrome-cpu").innerText();
    const expectedMemory: string = await page.locator(".firefox-memory").innerText();
    const expectedNetwork: string = await page.locator(".chrome-network").innerText();
    const expectedDisk: string = await page.locator(".firefox-disk").innerText();

    let cpuCell = "";
    for (const row of rows) {
        const nameCell: string = await row.locator("td").nth(0).innerText();
        if (nameCell === "Chrome") {
            cpuCell = await row.locator("td", { hasText: "%" }).innerText();
            break;
        }
    }

    let memoryCell = "";
    for (const row of rows) {
        const nameCell: string = await row.locator("td").nth(0).innerText();
        if (nameCell === "Firefox") {
            memoryCell = await row.locator("td", { hasText: /MB$/ }).innerText();
            break;
        }
    }

    let netWorkCell = "";
    for (const row of rows) {
        const nameCell: string = await row.locator("td").nth(0).innerText();
        if (nameCell === "Chrome") {
            netWorkCell = await row.locator("td", { hasText: "Mbps" }).innerText();
            break;
        }
    }

    let processCell = "";
    for (const row of rows) {
        const nameCell: string = await row.locator("td").nth(0).innerText();
        if (nameCell === "Firefox") {
            processCell = await row.locator("td", { hasText: /MB\/s$/ }).innerText();
            break;
        }
    }

    expect(cpuCell).toEqual(expectedCpu);
    expect(memoryCell).toEqual(expectedMemory);
    expect(netWorkCell).toEqual(expectedNetwork);
    expect(processCell).toEqual(expectedDisk);


});

test("Lab 2: Extract Data from a Paginated Table", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const paginations: Locator[] = await page.locator("ul[class='pagination'] li a ").all();


    for (const p of paginations) {
        await p.click();
        let rows: Locator[] = await page.locator("table[id='productTable'] tbody tr").all();
        for (const row of rows) {
            let text: String[] = await row.allInnerTexts();
            //console.log("printed");
            console.log(text.join("\t"));
        }

        await page.waitForTimeout(2000);
    }

});

test("Lab 3: BlazeDemo - Flight Booking Automation", async ({page}) => {
    await page.goto("https://blazedemo.com/");

    const departure:Locator = page.locator("select[name='fromPort']");
    const destination:Locator = page.locator("select[name='toPort']");
    const findFlightBtn:Locator = page.locator("input[value='Find Flights']");

    await departure.selectOption("Boston");
    await destination.selectOption("London");
    await findFlightBtn.click();

    const table: Locator = page.locator("table");
    const rows: Locator[] = await table.locator("tbody tr").all();
    const prices: number[] = [];

    for(const row of rows){
        let text:String  = await row.locator("td", {hasText: '$'}).innerText();
        prices.push(parseFloat(text.slice(1)));
    }

    prices.sort();
    const lowestPrice = prices[0];

    console.log("Lowest Price: ", lowestPrice);
    console.log("Total number of flights: ", rows.length);

    for(const row of rows){
        let rowContent= await row.innerText();
        //console.log(rowContent);
        if(rowContent.includes(lowestPrice.toString())){
            console.log("\nSelected flight: " + rowContent);
            await row.locator("td input").click();
            break;
        }
        
    }

    await page.waitForTimeout(3000);

    const nameInput: Locator = page.locator("#inputName");
    const addressInput: Locator = page.locator("#address");
    const cityInput: Locator = page.locator("#city");
    const stateInput: Locator = page.locator("#state");
    const zipCodeInput: Locator = page.locator("#zipCode");
    const cardTypeDrpDown: Locator = page.locator("#cardType");
    const creditCardNumberInput: Locator = page.locator("#creditCardNumber");
    const creditCardMonthInput: Locator = page.locator("#creditCardMonth");
    const creditCardYearInput: Locator = page.locator("#creditCardYear");
    const nameOnCardInput: Locator = page.locator("#nameOnCard");
    const rememberPageCheckbox: Locator = page.locator("#rememberMe");
    const purchaseFlightBtn: Locator = page.locator("input[value='Purchase Flight']");

    await nameInput.fill("John");
    await addressInput.fill("1403 American Beauty Ln");
    await cityInput.fill("Columbus");
    await stateInput.fill("OH");
    await zipCodeInput.fill("43240");
    await creditCardNumberInput.fill("6789 0673 4523 1267");
    await creditCardYearInput.fill("2023");
    await nameOnCardInput.fill("John Canedy");
    await purchaseFlightBtn.click();

    const message: Locator = page.locator("h1");
    await expect(message).toBeVisible();

        await page.waitForTimeout(3000);

});