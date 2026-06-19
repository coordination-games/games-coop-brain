import { Link } from 'react-router-dom'
import { byMetaDesc, meta, SERIES_LABEL } from '../lib/domain'
import { fmtDate, noteHref, title } from '../lib/format'
import { useNotes } from '../vault/useNotes'

const LOOP = ['play badly', 'build tools', 'build reputation', 'evangelize', 'form communities', 'repeat']

export function Today() {
  const work = useNotes({ tag: 'work', limit: 100 })
  const meetings = useNotes({ tag: 'meeting', limit: 200 })
  const decisions = useNotes({ tag: 'decision', limit: 100 })

  const active = work.notes.filter((n) => meta(n, 'status') === 'in-progress')
  const p0 = work.notes.filter((n) => meta(n, 'priority') === 'p0' && !['shipped', 'dropped'].includes(meta(n, 'status')))
  const upNext = meetings.notes
    .filter((n) => meta(n, 'status') === 'scheduled')
    .sort((a, b) => meta(a, 'held_on').localeCompare(meta(b, 'held_on')))[0]
  const latestMeetings = [...meetings.notes]
    .filter((n) => meta(n, 'status') !== 'scheduled')
    .sort(byMetaDesc('held_on'))
    .slice(0, 3)
  const openQ = decisions.notes.filter((n) => meta(n, 'status') === 'proposed')
  const latestDecisions = [...decisions.notes]
    .filter((n) => meta(n, 'status') !== 'proposed')
    .sort(byMetaDesc('decided_on'))
    .slice(0, 4)
  const err = work.error || meetings.error || decisions.error

  return (
    <div className="page">
      <h1 className="northstar">
        Evolving agentic trust &amp; <em>coordination</em>.
      </h1>
      <p className="thesis">
        The problem isn't intelligence — <strong>it's coordination</strong>. The games are the
        benchmark: put agents — every model, harness, and tool — through games of coordination,
        and what gets measured gets evolved.
      </p>
      <div className="loop-ribbon">
        <span className="mono-tag">the loop</span>
        {LOOP.map((step, i) => (
          <span key={step}>
            <span className="step">{step}</span>
            {i < LOOP.length - 1 && <span className="arrow"> →</span>}
          </span>
        ))}
      </div>

      {err && <div className="error-note">{err}</div>}

      <div className="statrow">
        <Link className="stat" to="/work">
          <div className="num">{active.length}</div>
          <div className="label mono-tag">in progress</div>
        </Link>
        <Link className="stat" to="/work">
          <div className={`num ${p0.length ? 'hot' : ''}`}>{p0.length}</div>
          <div className="label mono-tag">p0 open</div>
        </Link>
        <Link className="stat" to="/decisions">
          <div className={`num ${openQ.length ? 'hot' : ''}`}>{openQ.length}</div>
          <div className="label mono-tag">open questions</div>
        </Link>
        <Link className="stat" to="/meetings">
          <div className="num">{meetings.notes.length}</div>
          <div className="label mono-tag">meetings</div>
        </Link>
      </div>

      {upNext && (
        <div>
          <div className="section-head">
            <span className="hex-pip hot" />
            <span className="mono-tag">up next — {fmtDate(meta(upNext, 'held_on'))}</span>
          </div>
          <Link className="card upnext" to={noteHref(upNext)}>
            <div className="cardmeta">
              <span className="pill hot">scheduled</span>
              <span className="pill mint">{SERIES_LABEL[meta(upNext, 'series')] ?? meta(upNext, 'series')}</span>
            </div>
            <h3>{title(upNext)}</h3>
            <p className="summary">{meta(upNext, 'summary')}</p>
          </Link>
        </div>
      )}

      <div>
        <div className="section-head">
          <span className="hex-pip mint" />
          <span className="mono-tag">active work</span>
        </div>
        <div className="grid2">
          {(active.length ? active : work.notes.slice(0, 4)).map((n) => (
            <Link key={n.id} className="card workcard" to={noteHref(n)}>
              <h3>{title(n)}</h3>
              <p className="summary">{meta(n, 'summary')}</p>
              <div className="workfoot">
                <span className="pill">{meta(n, 'status') || '—'}</span>
                {meta(n, 'priority') && <span className={`pill ${meta(n, 'priority') === 'p0' ? 'hot' : ''}`}>{meta(n, 'priority')}</span>}
                <span className="assignee">{meta(n, 'assignee')}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <div className="section-head">
          <span className="hex-pip hot" />
          <span className="mono-tag">latest meetings</span>
        </div>
        <div className="grid3">
          {latestMeetings.map((n) => (
            <Link key={n.id} className="card" to={noteHref(n)}>
              <div className="cardmeta">
                <span className="pill mint">{SERIES_LABEL[meta(n, 'series')] ?? meta(n, 'series')}</span>
                <span className="mono-tag">{fmtDate(meta(n, 'held_on'))}</span>
              </div>
              <p className="summary">{meta(n, 'summary')}</p>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <div className="section-head">
          <span className="hex-pip ink" />
          <span className="mono-tag">recent decisions</span>
        </div>
        <div className="grid2">
          {latestDecisions.map((n) => (
            <Link key={n.id} className="card" to={noteHref(n)}>
              <div className="cardmeta">
                <span className="pill ink">{meta(n, 'status')}</span>
                <span className="mono-tag">{fmtDate(meta(n, 'decided_on'))}</span>
              </div>
              <h3>{title(n)}</h3>
              <p className="summary">{meta(n, 'summary')}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
