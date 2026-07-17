const QUOTES = [
  { text: 'A house becomes a home the day someone remembers to water the tulsi.', by: 'Nani' },
  { text: 'Fix it, mend it, or pass it down — but never simply throw it away.', by: 'Dadaji' },
  { text: 'The best recipes were never written down on purpose.', by: 'Maa' },
]

function Inspiration() {
  return (
    <section id="inspiration" className="border-b border-line px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        Inspiration
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        Words we keep on the fridge
      </h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {QUOTES.map((quote) => (
          <blockquote
            key={quote.text}
            className="m-0 flex flex-col gap-4 rounded-xl border-l-2 border-signal bg-panel px-6 py-6"
          >
            <p className="font-display text-[1.05rem] uppercase leading-snug text-cloud">
              {quote.text}
            </p>
            <cite className="font-mono text-[0.75rem] not-italic text-fog">— {quote.by}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

export default Inspiration
