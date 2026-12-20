// Bài TS01. Gõ code của bạn bên dưới. Xem buổi 02 trong BAT-DAU.html.
// Tìm Combination Pliers, kiểm tra từ khóa và đúng tên trong vùng kết quả.
// File chỉ có chú thích sẽ chưa xuất hiện trong danh sách test.
var productName = 'Combination Pliers';
 import {test, expect} from "@playwright/test";
 test('TS01 - Combination Pliers', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('product-name').first()).toBeVisible();
    await page.getByTestId('search-query').fill(productName);
    await page.getByTestId('search-submit').click();
    await expect(page.getByTestId('search-term')).toHaveText(productName);
    await expect(page.getByTestId('search_completed').getByTestId('product-name')).toHaveText([productName]);
 })