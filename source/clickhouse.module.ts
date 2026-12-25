import { DynamicModule, OnApplicationShutdown } from '@nestjs/common'
import { InjectClickHouse } from './clickhouse.decorators'
import { ClickHouseAsyncOptions } from './clickhouse.interfaces'
import { ClickHouseProviders } from './clickhouse.providers'
import type { ClickHouseClient, ClickHouseClientConfigOptions } from '@clickhouse/client'

export class ClickHouseModule implements OnApplicationShutdown {
  constructor(@InjectClickHouse() private readonly client: ClickHouseClient) {}

  public async onApplicationShutdown(): Promise<void> {
    await this.client.close()
  }

  public static forRoot(options: ClickHouseClientConfigOptions): DynamicModule {
    const optionsProvider = ClickHouseProviders.getOptions(options)
    const clientProvider = ClickHouseProviders.getClient()

    const dynamicModule: DynamicModule = {
      module: ClickHouseModule,
      global: true,
      providers: [
        optionsProvider,
        clientProvider,
      ],
      exports: [
        clientProvider,
      ],
    }
    return dynamicModule
  }


  public static forRootAsync(asyncOptions: ClickHouseAsyncOptions): DynamicModule {
    const optionsProvider = ClickHouseProviders.getAsyncOptions(asyncOptions)
    const clientProvider = ClickHouseProviders.getClient()

    const dynamicModule: DynamicModule = {
      module: ClickHouseModule,
      global: true,
      imports: asyncOptions.imports,
      providers: [
        optionsProvider,
        clientProvider,
      ],
      exports: [
        clientProvider,
      ],
    }

    return dynamicModule
  }
}
