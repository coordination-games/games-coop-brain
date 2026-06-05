import { useState } from 'react'
import { useSession } from '../vault/Session'

export function Connect() {
  const { login } = useSession()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const go = async () => {
    setBusy(true)
    setError(null)
    try {
      await login() // navigates away to the hub consent page
    } catch (e) {
      setBusy(false)
      setError(e instanceof Error ? e.message : String(e))
    }
  }

  return (
    <div className="connect-wrap">
      <div className="connect">
        <span className="hexmark" style={{ display: 'block', width: 26, height: 30, background: 'var(--mint)', clipPath: 'polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)' }} />
        <h1>games.coop — brain</h1>
        <p>
          The project memory for the Coordination Games: meetings, decisions, work, people. Sign in
          through the Parachute hub to open the vault.
        </p>
        {error && <div className="error-note">{error}</div>}
        <button type="button" onClick={go} disabled={busy}>
          {busy ? 'Heading to the hub…' : 'Connect to the vault'}
        </button>
      </div>
    </div>
  )
}
