import { test } from "@playwright/test";
import { Alert } from "../pages/Alerts";
import { Utils } from "../pages/Util";

test('Alert Handling', async ({ page }) => {

    const util = new Utils(page);
    await util.Url("https://demoqa.com/alerts");

    const alert = new Alert(page);

    await alert.Alertbuttons();

});