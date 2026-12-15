import { faker } from '@faker-js/faker'
import { DateTime } from 'luxon'
import { describe, expect } from 'vitest'
import { test, TTestingDocument } from './testing'

describe('ClickHouse > E2E', () => {
  test('Check connection', async({ clickhouse }) => {
    const isHealth = await clickhouse.service.ping()
    expect(isHealth).toBe(true)
  })

  test('Check write/read operations', async({ clickhouse }) => {
    const total = faker.number.int({ min: 10, max: 20 })

    const faked = Array(total).fill({}).map<TTestingDocument>(() => ({
      id: faker.string.uuid(),
      visits: faker.number.int({ min: 0, max: 1_000_000 }),
      updated: DateTime.utc().toFormat('yyyy-MM-dd HH:mm:ss'),
    }))

    await clickhouse.service.write(faked)
    const reply = await clickhouse.service.read()

    expect(reply).toBeDefined()
    expect(reply.length).toBe(faked.length)
  })
})
