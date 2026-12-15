import { ClickHouseContainer, StartedClickHouseContainer } from '@testcontainers/clickhouse'

export class TestingContainers {
  #setupLogger = console

  #clickhouseContainer: ClickHouseContainer
  #clickhouseStarted: StartedClickHouseContainer

  constructor() {
    // Порт хоста выбирает testcontainers, адрес подключения — из getConnectionUrl()
    this.#clickhouseContainer = new ClickHouseContainer('clickhouse:26.2.4')
      .withReuse()
  }

  public async startClickHouse(): Promise<void> {
    this.#setupLogger.info('🚀 Starting ClickHouse test container...')
    this.#clickhouseStarted = await this.#clickhouseContainer.start()
    this.#setupLogger.info('✅ ClickHouse container started')
  }

  public get clickhouseURL(): string {
    return this.#clickhouseStarted.getConnectionUrl()
  }

  public async stopClickHouse(): Promise<void> {
    await this.#clickhouseStarted?.stop()
    this.#setupLogger.info('✅ ClickHouse container stopped successfully')
  }
}
