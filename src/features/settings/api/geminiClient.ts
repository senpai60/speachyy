// Browser-only fallback when running outside Electron (no preload bridge)
let fallbackKey = ''

function getBrowserGeminiApi(): GeminiApi {
  return {
    async setApiKey(apiKey: string) {
      const trimmed = apiKey.trim()
      if (!trimmed) return false
      fallbackKey = trimmed
      return true
    },
    async checkApiKey() {
      return Boolean(fallbackKey.trim())
    },
    async removeApiKey() {
      if (!fallbackKey) return false
      fallbackKey = ''
      return true
    },
  }
}

function getApi(): GeminiApi {
  if (typeof window !== 'undefined' && window.geminiApi) {
    return window.geminiApi
  }
  return getBrowserGeminiApi()
}

export const geminiClient = {
  setApiKey: (apiKey: string) => getApi().setApiKey(apiKey),
  checkApiKey: () => getApi().checkApiKey(),
  removeApiKey: () => getApi().removeApiKey(),
}
