import { useState } from 'react'
import CodeGate from './CodeGate.jsx'
import { ECKDATEN, FRAGEN } from './content.js'
import HarbourMap from './HarbourMap.jsx'
import { Harbour, Snow, TinyWorld, WinterHills, Wreath } from './Scenes.jsx'

export default function App() {
  const [step, setStep] = useState(-1) // -1 = Code, 0 = Start, 1–3 = Fragen, 4 = Auflösung
  const [picked, setPicked] = useState(null)

  const go = (next) => {
    setStep(next)
    setPicked(null)
    window.scrollTo(0, 0)
  }

  if (step > FRAGEN.length) return <Reveal onRestart={() => go(0)} />

  const question = FRAGEN[step - 1]
  const solved = question && picked === question.richtig
  return (
    <div className="winter">
      <WinterHills />
      <Snow />
      <main key={step}>
        {step >= 0 && <Wreath lit={solved ? step + 1 : step} />}
        {step < 0 ? (
          <CodeGate onUnlock={() => go(0)} />
        ) : question ? (
          <>
            <h1>{question.frage}</h1>
            <div className="parcels">
              {question.antworten.map(([label], i) => (
                <button
                  key={label}
                  className={picked === i ? `parcel ${solved ? 'right' : 'wrong'}` : 'parcel'}
                  aria-pressed={picked === i}
                  disabled={solved && picked !== i}
                  onClick={() => setPicked(i)}
                >
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="reply" aria-live="polite">
              {picked === null ? (
                <p>Such dir ein Päckchen aus.</p>
              ) : (
                <>
                  <p><strong>{solved ? 'Richtig!' : 'Leider falsch.'}</strong> {question.antworten[picked][1]}</p>
                  {solved ? (
                    <button className="go" onClick={() => go(step + 1)}>
                      {step === FRAGEN.length ? 'Geschenk auspacken' : 'Nächste Frage'}
                    </button>
                  ) : (
                    <p>Versuch es noch mal.</p>
                  )}
                </>
              )}
            </div>
          </>
        ) : (
          <>
            <h1>Frohe Weihnachten, mein Schatz!</h1>
            <p className="lead">
              Dein Geschenk passt unter keinen Baum. Beantworte drei Fragen richtig, dann weißt du, was wir beide vorhaben.
            </p>
            <button className="go" onClick={() => go(1)}>Erste Kerze anzünden</button>
          </>
        )}
      </main>
    </div>
  )
}

function Reveal({ onRestart }) {
  return (
    <div className="evening">
      <Snow />
      <header>
        <p className="lead">Frohe Weihnachten, mein Schatz!</p>
        <h1>Wir fahren zum Hafen</h1>
      </header>
      <Harbour />
      <main>
        <section className="plan">
          <article>
            <h2>Erst aufs Wasser</h2>
            <p>Wir machen eine Hafenrundfahrt am Abend, vorbei an Schiffen, Kränen und all den Lichtern.</p>
          </article>
          <article>
            <h2>Dann ins Miniatur Wunderland</h2>
            <p>Nach der Rundfahrt geht es in die kleinste große Welt, die Hamburg zu bieten hat.</p>
          </article>
        </section>
        <dl>
          {ECKDATEN.map(([label, main, lines]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <strong>{main}</strong>
                {lines.map((line) => <span key={line}>{line}</span>)}
              </dd>
            </div>
          ))}
        </dl>
        <HarbourMap />
        <p className="closing">Ich freu mich auf dich.</p>
        <button className="again" onClick={onRestart}>Noch mal von vorn</button>
      </main>
      <TinyWorld />
    </div>
  )
}
