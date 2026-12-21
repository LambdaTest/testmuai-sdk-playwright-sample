import { test, expect } from '@playwright/test';

test.describe('Todo list', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
  });

  test('adds a new todo', { tag: '@smoke' }, async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy milk');
    await input.press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveText(['Buy milk']);
    await expect(page.getByTestId('todo-count')).toContainText('1 item left');
  });

  test('completes a todo', { tag: '@regression' }, async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    for (const item of ['Buy milk', 'Book flights']) {
      await input.fill(item);
      await input.press('Enter');
    }

    await test.step('mark the first todo as done', async () => {
      await page.getByTestId('todo-item').first().getByRole('checkbox').check();
    });

    await expect(page.getByTestId('todo-item').first()).toHaveClass(/completed/);
    await expect(page.getByTestId('todo-count')).toContainText('1 item left');
  });

  test('shows only active todos', { tag: '@regression' }, async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    for (const item of ['Buy milk', 'Book flights', 'Call the bank']) {
      await input.fill(item);
      await input.press('Enter');
    }
    await page.getByTestId('todo-item').nth(1).getByRole('checkbox').check();

    await page.getByRole('link', { name: 'Active' }).click();

    await expect(page.getByTestId('todo-title')).toHaveText(['Buy milk', 'Call the bank']);
  });
});
