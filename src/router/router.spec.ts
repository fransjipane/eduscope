import router from './index'
import { describe, test, expect } from 'vitest'

describe('page title', () => {
  test('every route has a title value', () =>
    expect(router.getRoutes().every((r) => !!r.meta?.title)).toBe(true))
})
