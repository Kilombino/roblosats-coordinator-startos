import { VersionInfo } from '@start9labs/start-sdk'
export const v0_9_21_1 = VersionInfo.of({
  version: '0.9.21:1',
  releaseNotes: {
    en_US:
      'Roblosats coordinator 0.9.21-c1: order handling fixes (cancel flow and amounts shown during take). No database migrations.',
  },
  migrations: {
    up: async () => {},
    down: async () => {},
  },
})
