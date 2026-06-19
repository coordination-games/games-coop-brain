import { Link } from 'react-router-dom'
import { byMetaDesc, meta, TRACK_LABEL, TRACK_PIP } from '../lib/domain'
import { fmtDate, noteHref, title } from '../lib/format'
import { useNotes } from '../vault/useNotes'

function DecisionCard({ n, open }: { n: import('@openparachute/surface-client').Note; open?: boolean }) {
  const track = meta(n, 'track')
  return (
    <Link className={`card ${open ? 'openq' : ''}`} to={noteHref(n)}>
      <div className="cardmeta">
        {open ? (
          <span className="pill hot">needs agreement</span>
        ) : (
          <span className={`pill ${meta(n, 'status') === 'accepted' ? 'mint' : ''}`}>
            {meta(n, 'status') || 'recorded'}
          </span>
        )}
        {track && (
          <span className="trackchip">
            <span className={`hex-pip ${TRACK_PIP[track] ?? ''}`} />
            {TRACK_LABEL[track] ?? track}
          </span>
        )}
        {!open && <span className="mono-tag">{fmtDate(meta(n, 'decided_on'))}</span>}
      </div>
      <h3>{title(n)}</h3>
      <p className="summary">{meta(n, 'summary')}</p>
    </Link>
  )
}

export function Decisions() {
  const { notes, loading, error } = useNotes({ tag: 'decision', limit: 300 })
  const open = notes.filter((n) => meta(n, 'status') === 'proposed').sort(byMetaDesc('track'))
  const settled = notes.filter((n) => meta(n, 'status') !== 'proposed').sort(byMetaDesc('decided_on'))

  return (
    <div className="page">
      <h1 className="page-title">Decisions</h1>
      <p className="page-sub">
        What the team chose and why — and, up top, what it still needs to agree on. The decision
        backlog is often the real bottleneck.
      </p>
      {error && <div className="error-note">{error}</div>}
      {loading && !notes.length && (
        <div className="loading-hex"><span /><span /><span /></div>
      )}

      {open.length > 0 && (
        <div>
          <div className="section-head">
            <span className="hex-pip hot" />
            <span className="mono-tag">open questions — needs agreement</span>
            <span className="count">{open.length}</span>
          </div>
          <div className="grid2">
            {open.map((n) => (
              <DecisionCard key={n.id} n={n} open />
            ))}
          </div>
        </div>
      )}

      <div>
        {open.length > 0 && (
          <div className="section-head">
            <span className="hex-pip ink" />
            <span className="mono-tag">decided</span>
            <span className="count">{settled.length}</span>
          </div>
        )}
        <div className="grid2">
          {settled.map((n) => (
            <DecisionCard key={n.id} n={n} />
          ))}
        </div>
      </div>
      {!loading && !notes.length && <div className="empty">No decisions yet.</div>}
    </div>
  )
}
