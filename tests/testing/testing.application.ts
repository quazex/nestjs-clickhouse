import { Test, TestingModule } from '@nestjs/testing'
import { ClickHouseModule } from '../../source/clickhouse.module'
import { TestingClickHouseService } from './testing.service'

/**
 * Тестовое приложение с модулем ClickHouse: подключается к контейнеру из global setup
 */
export class TestingClickHouseApplication {
  #instance: TestingModule

  public async init(): Promise<void> {
    const tModule = Test.createTestingModule({
      imports: [
        ClickHouseModule.forRoot({
          url: process.env.CLICKHOUSE_URL,
        }),
      ],
      providers: [
        TestingClickHouseService,
      ],
    })

    this.#instance = await tModule.compile()
    this.#instance.enableShutdownHooks()

    await this.#instance.init()
  }

  public get instance(): TestingModule {
    return this.#instance
  }

  public get service(): TestingClickHouseService {
    return this.#instance.get(TestingClickHouseService)
  }

  public async close(): Promise<void> {
    await this.#instance.close()
  }
}
