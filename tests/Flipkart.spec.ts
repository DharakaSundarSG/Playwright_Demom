import test from "@playwright/test";
import { Flipkart } from "../pages/Flipkart";
import { Utils } from "../pages/Util";

test('Home_page', async ({ page }) => {

    const util = new Utils(page);
    const flip = new Flipkart(page);

    await page.pause()

    await util.Url("https://www.flipkart.com/");

    await flip.Pop_Up();

    await flip.Search_product("Rock salt");

    await flip.Click_Product();

    await flip.Scroll_Into_View();

});