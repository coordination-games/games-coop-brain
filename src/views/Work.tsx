import { Link } from 'react-router-dom'
import { meta, WORK_COLUMNS } from '../lib/domain'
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

  return (
    <div className="page">
      <h1 className="page-title">Work</h1>
      <p className="page-sub">The board. This vault is the source of truth for what moves.</p>
      {error && <div className="error-note">{error}</div>}
      {loading && !notes.length && (
        <div className="loading-hex"><span /><span /><span /></div>
      )}
      {WORK_COLUMNS.map((col) => {
        const items = notes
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
              {items.map((n) => (
                <Link key={n.id} className="card workcard" to={noteHref(n)}>
                  <h3>{title(n)}</h3>
                  <p className="summary">{meta(n, 'summary')}</p>
                  <div className="workfoot">
                    {meta(n, 'priority') && (
                      <span className={`pill ${meta(n, 'priority') === 'p0' ? 'hot' : ''}`}>
                        {meta(n, 'priority')}
                      </span>
                    )}
                    <span className="assignee">{meta(n, 'assignee')}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )
      })}
      {!loading && !notes.length && <div className="empty">No work items yet.</div>}
    </div>
  )
}
