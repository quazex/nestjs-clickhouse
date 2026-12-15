import { TestingContainers } from './global.containers'

const testingContainers = new TestingContainers()

export async function setup(): Promise<void> {
  await testingContainers.startClickHouse()

  // Env прогона: выставляется до запуска воркеров, воркеры его наследуют
  process.env.CLICKHOUSE_URL = testingContainers.clickhouseURL
}

export async function teardown(): Promise<void> {
  await testingContainers.stopClickHouse()
}
