import type { CafeLatteApi } from './index'

declare global {
  interface Window {
    cafelatte: CafeLatteApi
  }
}
