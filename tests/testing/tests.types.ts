import type { TestingClickHouseApplication } from './testing.application'

export interface TTestingDocument {
  id: string
  visits: number
  updated: string
}

/**
 * Фикстуры на весь прогон: создаются по первому запросу на воркер и закрываются после всех файлов
 */
export interface TTestingFixtures {
  clickhouse: TestingClickHouseApplication
}
