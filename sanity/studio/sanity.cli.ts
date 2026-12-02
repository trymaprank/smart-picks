import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'iidt9efa',
    dataset: 'production'
  },
  deployment: {
    appId: 'pjvuk8pfu5advyj6rfme39an',
    autoUpdates: true,
  }
})