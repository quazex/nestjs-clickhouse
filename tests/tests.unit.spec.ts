import { Faker, faker } from '@faker-js/faker'
import { Injectable, Module, ValueProvider } from '@nestjs/common'
import { Test } from '@nestjs/testing'
import { afterEach, beforeEach, describe, expect, test, vi, type Mock } from 'vitest'
import { ClickHouseProviders, ClickHouseTokens } from '../source'
import { ClickHouseOptionsFactory } from '../source/clickhouse.interfaces'
import { ClickHouseModule } from '../source/clickhouse.module'
import type { ClickHouseClient, ClickHouseClientConfigOptions } from '@clickhouse/client'

describe('ClickHouse > Unit', () => {
  // Клиент подменяется шпионом, а не vi.mock('@clickhouse/client'): при isolate: false мок модуля протёк бы в другие файлы
  beforeEach(() => {
    vi.spyOn(ClickHouseProviders, 'getClient').mockReturnValue({
      provide: ClickHouseTokens.CLIENT,
      useFactory: () => ({
        close: vi.fn(),
      }) as unknown as ClickHouseClient,
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  test('forRoot()', async() => {
    const tBuilder = Test.createTestingModule({
      imports: [
        ClickHouseModule.forRoot({
          url: faker.internet.url(),
        }),
      ],
    })
    const tFixture = await tBuilder.compile()

    const oModule = tFixture.get(ClickHouseModule)
    expect(oModule).toBeDefined()

    await tFixture.close()
  })

  test('forRootAsync with useFactory()', async() => {
    const configToken = faker.word.adjective()
    const provider: ValueProvider<Faker> = {
      provide: configToken,
      useValue: faker,
    }

    @Module({
      providers: [provider],
      exports: [provider],
    })
    class ConfigModule {}

    const tBuilder = Test.createTestingModule({
      imports: [
        ClickHouseModule.forRootAsync({
          imports: [ConfigModule],
          useFactory: (f: Faker) => ({
            url: f.internet.url(),
          }),
          inject: [configToken],
        }),
      ],
    })
    const tFixture = await tBuilder.compile()

    const oModule = tFixture.get(ClickHouseModule)
    expect(oModule).toBeInstanceOf(ClickHouseModule)

    await tFixture.close()
  })

  test('forRootAsync with useExisting()', async() => {
    @Injectable()
    class ClickHouseConfig implements ClickHouseOptionsFactory {
      public createClickHouseOptions(): ClickHouseClientConfigOptions {
        return {
          url: faker.internet.url(),
        }
      }
    }

    @Module({
      providers: [ClickHouseConfig],
      exports: [ClickHouseConfig],
    })
    class ConfigModule {}

    const tBuilder = Test.createTestingModule({
      imports: [
        ClickHouseModule.forRootAsync({
          imports: [ConfigModule],
          useExisting: ClickHouseConfig,
        }),
      ],
    })
    const tFixture = await tBuilder.compile()

    const oModule = tFixture.get(ClickHouseModule)
    expect(oModule).toBeInstanceOf(ClickHouseModule)

    await tFixture.close()
  })

  test('Closes client after HTTP server on shutdown', async() => {
    const tBuilder = Test.createTestingModule({
      imports: [
        ClickHouseModule.forRoot({
          url: faker.internet.url(),
        }),
      ],
    })
    const tFixture = await tBuilder.compile()

    // В dispose() Nest останавливает HTTP сервер и микросервисы
    const dispose = vi.spyOn(tFixture as unknown as { dispose: () => Promise<void> }, 'dispose')
    const client = tFixture.get<{ close: Mock }>(ClickHouseTokens.CLIENT)

    await tFixture.close()

    expect(client.close).toHaveBeenCalledOnce()
    expect(client.close).toHaveBeenCalledAfter(dispose)
  })
})
