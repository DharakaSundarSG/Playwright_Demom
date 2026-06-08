import { Locator, Page } from "@playwright/test";

export class Flipkart {

    page: Page;
    childPage!: Page;

    pop_Up: Locator;
    Search: Locator;
    Click_product: Locator;
    click_cart:Locator;

    constructor(page: Page) {

        this.page = page;

        this.pop_Up = page.getByRole('button', { name: '✕' });

        this.Search = page.getByRole('textbox', {
            name: 'Search for Products, Brands'
        });
       
        this.Click_product = page.locator(
            '[title="Chef Urbano Himalayan Pink Salt 1 Kg * 2 Rock Salt"]'
        );

         this.click_cart=page.getByRole('link', { name: 'Cart Cart' })


        
    }

    public async Pop_Up() {
        await this.pop_Up.click();
    }

    public async Search_product(product: string) {
        await this.Search.fill(product);
        await this.Search.press('Enter');
    }

    public async Click_Product() {

        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.Click_product.click()
        ]);

        await newPage.waitForLoadState();

        this.childPage = newPage;
    }

    public async Scroll_Into_View() {

       const addToCart = this.childPage.locator('text=Add to cart');

await addToCart.waitFor();
await addToCart.scrollIntoViewIfNeeded();
await addToCart.click();

    }
}