import { test as base, expect } from '@playwright/test'
import { loginFixtures, type GoToWithAuth } from '@data-fair/lib-node/playwright-login.js'
import { processLogs } from '../support/process-logs.ts'

const baseUrl = `http://${process.env.DEV_HOST}:${process.env.NGINX_PORT}`

/**
 * The `test` of every api and e2e spec.
 * - `goToWithAuth(url, user, account?)` and the `page` override: the shared login helper of
 *   @data-fair/lib-node (sessions from simple-directory's API, one login per user and account).
 * - on a failure, the last lines of the api and worker logs are attached to the report and the trace.
 */
export const test = base.extend<{ goToWithAuth: GoToWithAuth, diagnostics: void }>({
  ...loginFixtures({ baseUrl, redirect: `${baseUrl}/catalogs/` }),

  // eslint-disable-next-line no-empty-pattern -- playwright requires a destructuring pattern here
  diagnostics: [async ({}, use, testInfo) => {
    await use()
    if (testInfo.status === testInfo.expectedStatus) return
    for (const name of ['api', 'worker']) {
      const logs = processLogs(name)
      if (logs) await testInfo.attach(`${name}.log`, { body: logs, contentType: 'text/plain' })
    }
  }, { auto: true }]
})

export { expect }
