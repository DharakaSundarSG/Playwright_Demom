import { Locator, Page } from "@playwright/test";

export class Alert {
    page: Page;
    Click_alert_button: Locator;

    constructor(page: Page) {
        this.page = page;

        this.Click_alert_button = page.locator('[id="alertButton"]');
    }

    public async Alertbuttons() {
        this.page.on('dialog', async dialog =>{
             
            console.log(dialog.message)
            await dialog.accept()
        });
        await this.Click_alert_button.click();
    }
}
