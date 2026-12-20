import { test, expect } from '@playwright/test';

// Kiểm tra môi trường. Đây không phải bài tự viết của bạn.
test('TS00 - Trang chủ hiển thị danh mục', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('textbox', { name: 'Search' })).toBeVisible();
  await expect(page.getByTestId('product-name').first()).toHaveText(/\S/);
});
