import { contextBridge } from 'electron'

// The only bridge between the renderer and privileged code.
// Phase 1 exposes read-only app info. File access and the database
// arrive in later phases as narrow, specific IPC calls.
const cafelatte = {
  appName: 'CafeLatte',
  version: '0.1.0',
  platform: process.platform
}

contextBridge.exposeInMainWorld('cafelatte', cafelatte)

export type CafeLatteApi = typeof cafelatte
