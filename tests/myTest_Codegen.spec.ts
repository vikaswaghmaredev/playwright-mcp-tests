import {test, expect} from "@playwright/test";

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page.locator('body')).toContainText('Books');
  await page.getByRole('link', { name: 'Computers' }).first().click();
  await page.getByRole('link', { name: 'Electronics' }).first().click();
  await page.getByRole('link', { name: 'Apparel & Shoes' }).first().click();
  await page.getByRole('listitem').filter({ hasText: 'Digital downloads' }).first().click();
  await page.getByRole('link', { name: 'Digital downloads' }).first().click();
  await page.getByRole('link', { name: 'Jewelry' }).first().click();
  await page.getByRole('link', { name: 'Gift Cards' }).first().click();
  await page.getByRole('strong').filter({ hasText: 'Categories' }).click();
  await page.getByRole('link', { name: 'Tricentis Demo Web Shop' }).click();
});