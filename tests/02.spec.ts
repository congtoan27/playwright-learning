import { test, expect } from '@playwright/test';

test('TS02 - Search for a non-existing product', async ({ page }) => {
    const searchKeyword = 'zz-no-tool-48269';
    const productNames = page.getByTestId('product-name');

    // Step 1: Open the homepage
    await page.goto('/');

    // Step 2: Verify products are visible
    await expect(productNames.first()).toBeVisible();

    // Step 3: Enter the search keyword
    await page.getByTestId('search-query').fill(searchKeyword);

    // Step 4: Click the Search button
    await page.getByTestId('search-submit').click();

    await expect(page.getByTestId('search-term')).toHaveText(searchKeyword);
    const noResultMessage = page.getByTestId('search_completed').getByTestId('no-results');

    await expect(noResultMessage).toBeVisible();

    await expect(noResultMessage).toHaveText('There are no products found.');

    await expect(productNames).toHaveCount(0);

});