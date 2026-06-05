// Thin domain helpers — read metadata straight off notes, no model layer.
import type { Note } from '@openparachute/surface-client'

export const WORK_COLUMNS = ['in-progress', 'planned', 'blocked', 'inbox', 'shipped'] as const

export const SERIES_LABEL: Record<string, string> = {
  'weekly-sync': 'weekly sync',
  'contributor-call': 'contributor call',
  'gitcoin-x-ef': 'gitcoin × EF',
  'ad-hoc': 'ad hoc',
}

export const SERIES_PIP: Record<string, string> = {
  'weekly-sync': 'mint',
  'contributor-call': 'ash',
  'gitcoin-x-ef': 'ink',
  'ad-hoc': 'deep',
}

export function meta(n: Note, key: string): string {
  const v = (n.metadata as Record<string, unknown> | undefined)?.[key]
  return typeof v === 'string' ? v : ''
}

export function byMetaDesc(key: string) {
  return (a: Note, b: Note) => meta(b, key).localeCompare(meta(a, key))
}
