import { test } from '@playwright/test'
import assert from 'node:assert/strict'
import { anonymousAx, axiosAuth } from '../../support/axios.ts'

test.describe('health', () => {
  test('ping answers ok without cache', async () => {
    const res = await anonymousAx.get('/api/ping')
    assert.equal(res.status, 200)
    assert.equal(res.data, 'ok')
    assert.match(String(res.headers['cache-control']), /no-store/)
  })

  test('admin status lists the own dependencies of the service', async () => {
    await assert.rejects(anonymousAx.get('/api/admin/status'), (err: any) => err.status === 401)
    const superadmin = await axiosAuth({ email: 'test_catalogs_superadmin@test.com', adminMode: true })
    const res = await superadmin.get('/api/admin/status')
    assert.equal(res.data.status, 'ok')
    assert.deepEqual(res.data.details.map((d: any) => d.name), ['mongodb', 'data-dir'])
  })
})
