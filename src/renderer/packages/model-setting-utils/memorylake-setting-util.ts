import MemoryLake from 'src/shared/models/memorylake'
import { type ModelProvider, ModelProviderEnum, type ProviderSettings, type SessionType } from 'src/shared/types'
import { createModelDependencies } from '@/adapters'
import BaseConfig from './base-config'
import type { ModelSettingUtil } from './interface'

export default class MemoryLakeSettingUtil extends BaseConfig implements ModelSettingUtil {
  public provider: ModelProvider = ModelProviderEnum.MemoryLake

  getCurrentModelDisplayName(
    model: string,
    _sessionType: SessionType,
    providerSettings?: ProviderSettings
  ): Promise<string> {
    const nickname = providerSettings?.models?.find((m) => m.modelId === model)?.nickname || model
    return Promise.resolve(`MemoryLake API (${nickname})`)
  }

  protected async listProviderModels(settings: ProviderSettings) {
    if (!settings.apiKey) {
      return []
    }

    const dependencies = await createModelDependencies()
    const model = settings.models?.[0] || { modelId: 'gpt-4o-mini', capabilities: [] }
    const memoryLake = new MemoryLake(
      {
        apiKey: settings.apiKey,
        apiHost: settings.apiHost || 'https://api.memorylake.ai/v1',
        model,
        temperature: 0,
        topP: 1,
        maxOutputTokens: 1024,
        stream: true,
        useProxy: settings.useProxy,
      },
      dependencies
    )

    return memoryLake.listModels()
  }
}
