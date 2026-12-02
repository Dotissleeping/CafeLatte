function Turntable({ side }: { side: 'left' | 'right' }): React.JSX.Element {
  return (
    <section className={`turntable turntable--${side}`} aria-label={`${side} turntable`}>
      <div className="platter">
        <div className="vinyl">
          <div className="vinyl__label">
            <div className="vinyl__spindle" />
          </div>
        </div>
      </div>
      <div className="tonearm-base">
        <div className="tonearm" />
      </div>
      <div className="deck-info">
        <div className="deck-info__title">No record loaded</div>
        <div className="deck-info__artist">—</div>
      </div>
    </section>
  )
}

function Mixer(): React.JSX.Element {
  return (
    <section className="mixer" aria-label="mixer">
      <div className="mixer__plate">
        <div className="mixer__label">MASTER</div>
        <div className="mixer__slot mixer__slot--vertical">
          <div className="mixer__knob" />
        </div>
        <div className="mixer__label">CROSSFADER</div>
        <div className="mixer__slot mixer__slot--horizontal">
          <div className="mixer__knob" />
        </div>
      </div>
    </section>
  )
}

export default function App(): React.JSX.Element {
  return (
    <main className="cafe">
      <header className="cafe__title">CafeLatte</header>
      <div className="cafe__table">
        <Turntable side="left" />
        <Mixer />
        <Turntable side="right" />
      </div>
    </main>
  )
}
