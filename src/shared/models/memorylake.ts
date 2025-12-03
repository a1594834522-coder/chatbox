import type { ModelDependencies } from '../types/adapters'
import OpenAICompatible, { type OpenAICompatibleSettings } from './openai-compatible'

interface Options extends OpenAICompatibleSettings {}

export default class MemoryLake extends OpenAICompatible {
  public name = 'MemoryLake'
  public options: Options

  constructor(options: Options, dependencies: ModelDependencies) {
    const formattedApiHost = formatApiHost(options.apiHost)
    super(
      {
        apiKey: options.apiKey,
        apiHost: formattedApiHost,
        model: options.model,
        temperature: options.temperature,
        topP: options.topP,
        maxOutputTokens: options.maxOutputTokens,
        stream: options.stream,
        useProxy: options.useProxy,
      },
      dependencies
    )

    this.options = {
      ...options,
      apiHost: formattedApiHost,
    }
  }
}

function formatApiHost(apiHost?: string) {
  const defaultHost = 'https://api.memorylake.ai'
  const normalized = (apiHost || defaultHost).replace(/\/+$/, '')
  if (normalized.endsWith('/v1')) {
    return normalized
  }
  return `${normalized}/v1`
}
