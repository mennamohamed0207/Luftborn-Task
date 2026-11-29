import { Locator, Page } from 'playwright';
export class HomePage {
    private readonly page: Page;
    private readonly countryCodeDialog: Locator;
    private readonly searchInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.countryCodeDialog = this.page.locator('div').filter({ hasText: 'Are you shipping to 11511?' }).nth(5)
        this.searchInput = this.page.getByPlaceholder("Search for anything")

    }
    async handleCountryCodeDialog() {

        await this.page.addLocatorHandler(this.countryCodeDialog, async () => {
            const closeBtn = this.countryCodeDialog.locator(
                'button.lightbox-dialog__close, button[aria-label*="Close" i]'
            );
            if (await closeBtn.first().isVisible()) {
                await closeBtn.first().click();
            } else {
                await this.page.keyboard.press('Escape'); // fallback
            }
            await this.countryCodeDialog.waitFor({ state: 'hidden' });
        });
    }
    async navigateToHomePage(url: string) {
        await this.page.goto(url);
    }
    async searchForItem(item: string) {
        await this.searchInput.waitFor({ state: 'visible' });
        await this.searchInput.fill(item);
        await this.page.keyboard.press('Enter');
    }
}