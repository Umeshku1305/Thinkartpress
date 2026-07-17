const CRAFTS = [
  { title: 'Macrame plant hangers', time: '2 hrs', level: 'Easy' },
  { title: 'Block-printed table runners', time: '3 hrs', level: 'Medium' },
  { title: 'Newspaper basket weaving', time: '1.5 hrs', level: 'Easy' },
  { title: 'Hand-embroidered jhola bags', time: '4 hrs', level: 'Hard' },
]

const LEVEL_STYLES = {
  easy: 'bg-signal/15 text-signal',
  medium: 'bg-amber-400/15 text-amber-300',
  hard: 'bg-rose-400/15 text-rose-300',
}

function Handicraft() {
  return (
    <section id="handicraft" className="border-b border-line px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        Handicraft
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        Made slowly, by hand
      </h2>
      <div className="flex flex-col">
        {CRAFTS.map((craft, i) => (
          <div
            key={craft.title}
            className={`flex flex-wrap items-center gap-4 border-t border-line py-5 sm:gap-6 ${
              i === CRAFTS.length - 1 ? 'border-b' : ''
            }`}
          >
            <h3 className="flex-1 font-display text-[1.05rem] uppercase text-cloud">
              {craft.title}
            </h3>
            <span className="font-mono text-[0.78rem] text-fog">{craft.time}</span>
            <span
              className={`rounded-full px-3 py-1 font-mono text-[0.66rem] uppercase tracking-wider ${
                LEVEL_STYLES[craft.level.toLowerCase()]
              }`}
            >
              {craft.level}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Handicraft
