import { describe, test, expect } from 'vitest'
import counterReducer from './counterReducer'

describe('counterReducer', () => {
  const initialState = { good: 0, ok: 0, bad: 0 }

  test('returns initial state', () => {
    expect(counterReducer(undefined, { type: '@@INIT' })).toEqual(initialState)
  })

  test('good is incremented', () => {
    expect(counterReducer(initialState, { type: 'GOOD' })).toEqual({ good: 1, ok: 0, bad: 0 })
  })

  test('ok is incremented', () => {
    expect(counterReducer(initialState, { type: 'OK' })).toEqual({ good: 0, ok: 1, bad: 0 })
  })

  test('bad is incremented', () => {
    expect(counterReducer(initialState, { type: 'BAD' })).toEqual({ good: 0, ok: 0, bad: 1 })
  })

  test('reset works', () => {
    expect(counterReducer({ good: 5, ok: 3, bad: 2 }, { type: 'ZERO' })).toEqual(initialState)
  })
})