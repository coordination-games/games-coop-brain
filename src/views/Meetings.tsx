import { Link } from 'react-router-dom'
import { byMetaDesc, meta, SERIES_LABEL, SERIES_PIP } from '../lib/domain'
import { fmtDate, fmtMonth, noteHref, title } from '../lib/format'
import { useNotes } from '../vault/useNotes'

export function Meetings() {
  const { notes, loading, error } = useNotes({ tag: 'meeting', limit: 300 })
  const sorted = [...notes].sort(byMetaDesc('held_on'))

  // Group by month of held_on, newest first.
  const groups: { month: string; items: typeof sorted }[] = []
  for (const n of sorted) {
    const m = meta(n, 'held_on').slice(0, 7) || 'undated'
    const g = groups.at(-1)
    if (g && g.month === m) g.items.push(n)
    else groups.push({ month: m, items: [n] })
  }

  return (
    <div className="page">
      <h1 className="page-title">Meetings</h1>
      <p className="page-sub">
        The project's living memory — every call digested, every transcript kept verbatim
        underneath.
      </p>
      {error && <div className="error-note">{error}</div>}
      {loading && !notes.length && (
        <div className="loading-hex"><span /><span /><span /></div>
      )}
      {!loading && !notes.length && <div className="empty">No meetings yet.</div>}
      <div className="timeline">
        {groups.map((g) => (
          <div key={g.month}>
            <div className="month-label mono-tag">{g.month === 'undated' ? 'undated' : fmtMonth(g.month)}</div>
            {g.items.map((n) => {
              const series = meta(n, 'series')
              return (
                <div className="t-item" key={n.id}>
                  <span className={`hex-pip ${SERIES_PIP[series] ?? ''}`} />
                  <Link className="card" to={noteHref(n)}>
                    <div className="cardmeta">
                      <span className="pill">{SERIES_LABEL[series] ?? series ?? 'meeting'}</span>
                      {meta(n, 'status') === 'scheduled' && <span className="pill hot">upcoming</span>}
                      <span className="mono-tag">{fmtDate(meta(n, 'held_on'))}</span>
                    </div>
                    <h3>{title(n)}</h3>
                    <p className="summary">{meta(n, 'summary')}</p>
                  </Link>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
