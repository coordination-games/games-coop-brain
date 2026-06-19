import { useState } from 'react'
import { Link } from 'react-router-dom'
import { meta, TRACK_LABEL, TRACK_ORDER, TRACK_PIP, WORK_COLUMNS } from '../lib/domain'
import { noteHref, title } from '../lib/format'
import { useNotes } from '../vault/useNotes'

const PRIO_ORDER: Record<string, number> = { p0: 0, p1: 1, p2: 2 }
const COL_PIP: Record<string, string> = {
  'in-progress': 'mint',
  planned: 'deep',
  blocked: 'hot',
  inbox: 'ash',
  shipped: 'ink',
}

export function Work() {
  const { notes, loading, error } = useNotes({ tag: 'work', limit: 300 })
  const [track, setTrack] = useState<string | null>(null)

  // Tracks present in the data, in canonical order.
  const present = TRACK_ORDER.filter((t) => notes.some((n) => meta(n, 'track') === t))
  const shown = track ? notes.filter((n) => meta(n, 'track') === track) : notes

  return (
    <div className="page">
      <h1 className="page-title">Work</h1>
      <p className="page-sub">The board. This vault is the source of truth for what moves.</p>
      {error && <div className="error-note">{error}</div>}
      {loading && !notes.length && (
        <div className="loading-hex"><span /><span /><span /></div>
      )}

      {present.length > 1 && (
        <div className="trackfilter">
          <button type="button" className={`trackbtn ${!track ? 'on' : ''}`} onClick={() => setTrack(null)}>
            all
          </button>
          {present.map((t) => (
            <button
              key={t}
              type="button"
              className={`trackbtn ${track === t ? 'on' : ''}`}
              onClick={() => setTrack(track === t ? null : t)}
            >
              <span className={`hex-pip ${TRACK_PIP[t] ?? ''}`} />
              {TRACK_LABEL[t] ?? t}
            </button>
          ))}
        </div>
      )}

      {WORK_COLUMNS.map((col) => {
        const items = shown
          .filter((n) => meta(n, 'status') === col)
          .sort((a, b) => (PRIO_ORDER[meta(a, 'priority')] ?? 9) - (PRIO_ORDER[meta(b, 'priority')] ?? 9))
        if (!items.length) return null
        return (
          <div key={col}>
            <div className="colhead">
              <span className={`hex-pip ${COL_PIP[col]}`} />
              <span className="mono-tag">{col}</span>
              <span className="count">{items.length}</span>
            </div>
            <div className="grid2">
              {items.map((n) => {
                const t = meta(n, 'track')
                return (
                  <Link key={n.id} className="card workcard" to={noteHref(n)}>
                    <h3>{title(n)}</h3>
                    <p className="summary">{meta(n, 'summary')}</p>
                    <div className="workfoot">
                      {meta(n, 'priority') && (
                        <span className={`pill ${meta(n, 'priority') === 'p0' ? 'hot' : ''}`}>
                          {meta(n, 'priority')}
                        </span>
                      )}
                      {t && (
                        <span className="trackchip">
                          <span className={`hex-pip ${TRACK_PIP[t] ?? ''}`} />
                          {TRACK_LABEL[t] ?? t}
                        </span>
                      )}
                      <span className="assignee">{meta(n, 'assignee')}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )
      })}
      {!loading && !notes.length && <div className="empty">No work items yet.</div>}
    </div>
  )
}
