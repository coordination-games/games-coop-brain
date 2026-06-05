import { Link } from 'react-router-dom'
import { meta } from '../lib/domain'
import { noteHref, title } from '../lib/format'
import { useNotes } from '../vault/useNotes'

const ROLE_PIP: Record<string, string> = {
  'coordination-lead': 'mint',
  architect: 'deep',
  builder: 'deep',
  sponsor: 'hot',
  finance: 'ink',
  designer: 'ash',
  advisor: 'ash',
  contributor: 'ash',
}

export function People() {
  const people = useNotes({ tag: 'person', limit: 100 })
  const orgs = useNotes({ tag: 'org', limit: 100 })

  return (
    <div className="page">
      <h1 className="page-title">People</h1>
      <p className="page-sub">The roster — who's in the lobby, and what they hold.</p>
      {people.error && <div className="error-note">{people.error}</div>}
      {people.loading && !people.notes.length && (
        <div className="loading-hex"><span /><span /><span /></div>
      )}
      <div className="roster">
        {people.notes.map((n) => (
          <Link key={n.id} className="card player" to={noteHref(n)}>
            <div className="role-line">
              <span className={`hex-pip ${ROLE_PIP[meta(n, 'role')] ?? ''}`} />
              <span className="mono-tag">
                {meta(n, 'role')}
                {meta(n, 'org') ? ` · ${meta(n, 'org')}` : ''}
              </span>
            </div>
            <h3>{title(n)}</h3>
            <p className="summary">{meta(n, 'summary')}</p>
          </Link>
        ))}
      </div>

      {orgs.notes.length > 0 && (
        <div>
          <div className="section-head">
            <span className="hex-pip ink" />
            <span className="mono-tag">orgs</span>
          </div>
          <div className="grid3">
            {orgs.notes.map((n) => (
              <Link key={n.id} className="card" to={noteHref(n)}>
                <div className="cardmeta">
                  <span className="pill">{meta(n, 'kind')}</span>
                </div>
                <h3>{title(n)}</h3>
                <p className="summary">{meta(n, 'summary')}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
