import { test, expect } from '../../fixtures/login.ts'
import { cleanDb } from '../../support/axios.ts'

test.describe('UI layout', () => {
  test.beforeEach(cleanDb)

  test('authenticated admin sees the catalogs list with its empty state', { tag: '@smoke' }, async ({ page, goToWithAuth }) => {
    await goToWithAuth('/catalogs/catalogs', 'test_catalogs_org1_admin')
    await expect(page.getByText(/n'avez pas encore créé de catalogue/)).toBeVisible({ timeout: 10000 })
  })

  test('a failed list fetch shows the error, never the empty state, and can be retried', async ({ page, goToWithAuth }) => {
    await page.route('**/catalogs/api/catalogs?*', route => route.fulfill({ status: 500, contentType: 'text/plain', body: 'list broken' }))
    await goToWithAuth('/catalogs/catalogs', 'test_catalogs_org1_admin')
    await expect(page.getByText('list broken')).toBeVisible({ timeout: 10000 })
    await expect(page.getByText(/n'avez pas encore créé de catalogue/)).toHaveCount(0)

    await page.unroute('**/catalogs/api/catalogs?*')
    await page.getByRole('button', { name: 'Réessayer' }).click()
    await expect(page.getByText(/n'avez pas encore créé de catalogue/)).toBeVisible()
  })
})
