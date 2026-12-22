import { useState } from 'react'
import { LockedGift } from './Scenes.jsx'
import { CODE_HASH } from './content.js'

// Keeps the code itself out of the source. This is a playful gate, not real protection.
export function hash(text) {
  let h = 2166136261
  for (const c of `weihnachten-${text}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return h >>> 0
}

export default function CodeGate({ onUnlock }) {
  const [code, setCode] = useState('')
  const [wrong, setWrong] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    if (hash(code) === CODE_HASH) return onUnlock()
    setWrong(true)
    setCode('')
  }

  return (
    <>
      <LockedGift />
      <h1>Hier wartet etwas auf dich</h1>
      <form className="gate" onSubmit={submit}>
        <label htmlFor="code">Gib den Code ein, um das Schloss zu öffnen.</label>
        <input
          id="code"
          className={wrong ? 'wrong' : ''}
          value={code}
          onChange={(event) => {
            setCode(event.target.value.replace(/\D/g, ''))
            setWrong(false)
          }}
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          placeholder="••••"
          aria-describedby="code-hint"
        />
        <p id="code-hint" aria-live="polite">{wrong && 'Das war nicht der richtige Code. Versuch es noch mal.'}</p>
        <button className="go" disabled={code.length < 4}>Schloss öffnen</button>
      </form>
    </>
  )
}
