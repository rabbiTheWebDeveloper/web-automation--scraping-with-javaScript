import puppeteer from 'puppeteer';

async function main () {


    const browser =await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto("https://funnelliner.com/");
    await page.screenshot({path:"example.png"});
    await browser.close();
}
main()