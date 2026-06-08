import test from "@playwright/test";
import { Utils } from "../pages/Util";
import Child from "../pages/Child_W";

test('Handle_child_w', async ({ page }) => {

  const util = new Utils(page);
  await util.Url("https://www.flipkart.com/search?q=mobiles");

  const child = new Child(page);

  await child.Product();

});