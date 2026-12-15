import { test as base } from 'vitest'
import { TestingClickHouseApplication } from './testing.application'
import type { TTestingFixtures } from './tests.types'

export const test = base.extend<{ $worker: TTestingFixtures }>({
  clickhouse: [
    async ({}, use) => {
      const application = new TestingClickHouseApplication()
      await application.init()
      await use(application)
      await application.close()
    },
    {
      scope: 'worker',
    },
  ],
})
