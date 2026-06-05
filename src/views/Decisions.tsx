import { Link } from 'react-router-dom'
import { byMetaDesc, meta } from '../lib/domain'
import { fmtDate, noteHref, title } from '../lib/format'
import { useNotes } from '../vault/useNotes'

export function Decisions() {
  const { notes, loading, error } = useNotes({ tag: 'decision', limit: 300 })
  const sorted = [...notes].sort(byMetaDesc('decided_on'))

  return (
    <div className="page">
      <h1 className="page-title">Decisions</h1>
      <p className="page-sub">
        What the team chose and why — the memory teams always lose, kept.
      </p>
      {error && <div className="error-note">{error}</div>}
      {loading && !notes.length && (
        <div className="loading-hex"><span /><span /><span /></div>
      )}
      {!loading && !notes.length && <div className="empty">No decisions yet.</div>}
      <div className="grid2">
        {sorted.map((n) => (
          <Link key={n.id} className="card" to={noteHref(n)}>
            <div className="cardmeta">
              <span className={`pill ${meta(n, 'status') === 'accepted' ? 'mint' : meta(n, 'status') === 'superseded' ? '' : 'hot'}`}>
                {meta(n, 'status') || 'recorded'}
              </span>
              <span className="mono-tag">{fmtDate(meta(n, 'decided_on'))}</span>
            </div>
            <h3>{title(n)}</h3>
            <p className="summary">{meta(n, 'summary')}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
