import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/departments/',
  '/experience/',
  '/stores/',
  '/about/',
  '/contact/',
  '/privacy/',
];

test('all primary routes load directly and after refresh', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator('main h1').first()).toBeVisible();
    await page.reload();
    await expect(page.locator('main h1').first()).toBeVisible();
  }
});

test('store directory search, area filtering and empty state work', async ({ page }) => {
  await page.goto('/stores/');
  await expect(page.getByText('Demo Market A')).toBeVisible();
  await expect(page.getByText('Demo Market B')).toBeVisible();

  await page.getByLabel('Search stores by name or area').fill('Market A');
  await expect(page.getByText('Demo Market A')).toBeVisible();
  await expect(page.getByText('Demo Market B')).toHaveCount(0);

  await page.getByRole('button', { name: 'Clear search' }).click();
  await page.getByLabel('Filter by area').selectOption({ label: 'Sample Area B' });
  await expect(page.getByText('Demo Market B')).toBeVisible();
  await expect(page.getByText('Demo Market A')).toHaveCount(0);

  await page.getByLabel('Filter by area').selectOption({ label: 'All sample areas' });
  await page.getByLabel('Search stores by name or area').fill('not-a-store');
  await expect(page.getByText('No sample stores found')).toBeVisible();
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(page.getByText('Demo Market A')).toBeVisible();
});

test('mobile menu opens with keyboard and closes after navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('link', { name: 'Stores' }).last().click();
  await expect(page).toHaveURL(/stores/);
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0);
});

test('footer navigation contains the required destinations', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  for (const label of ['About', 'Departments', 'Experience', 'Stores', 'Contact', 'Privacy']) {
    await expect(footer.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
});

test('skip link is keyboard accessible and visible on focus', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
});

test('page-specific metadata is present', async ({ page }) => {
  await page.goto('/contact/');
  await expect(page).toHaveTitle(/Contact \| Ashritha Supermarket/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Ashritha Supermarket/);
});

test('custom not-found page is rendered for an unknown route', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'This page took a wrong turn.' })).toBeVisible();
});

test('all primary routes have no horizontal overflow at required widths', async ({ page }) => {
  for (const route of routes) {
    for (const width of [360, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow on ${route} at ${width}px`).toBe(false);
    }
  }
});
