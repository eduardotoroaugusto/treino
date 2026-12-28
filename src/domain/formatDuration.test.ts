import { describe, expect, it } from 'vitest'
import { formatDuration } from './formatDuration'

describe('formatDuration', () => {
  it('formata minutos e segundos com dois dígitos', () => {
    expect(formatDuration(90)).toBe('1:30')
    expect(formatDuration(45)).toBe('0:45')
    expect(formatDuration(5)).toBe('0:05')
  })

  it('arredonda frações para cima, para não mostrar 0:00 antes do fim', () => {
    expect(formatDuration(0.2)).toBe('0:01')
  })

  it('nunca mostra tempo negativo', () => {
    expect(formatDuration(-3)).toBe('0:00')
  })
})
