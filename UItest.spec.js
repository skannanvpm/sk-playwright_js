const {test} = require('@playwright/test');

test('Launch the browser google', async ({browser}) => 
    {
     const context = await browser.newContext();
     const page = await context.newPage();
     await page.goto('https://www.google.com');
});
test('Launch the browser yahoo', async ({browser}) => 
    {
     const context = await browser.newContext();
     const page = await context.newPage();
     await page.goto('https://www.yahoo.com');
});