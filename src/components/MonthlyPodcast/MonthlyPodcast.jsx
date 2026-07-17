const EPISODES = [
  {
    ep: 'EP 12',
    title: 'Dadi ke nuskhe: home remedies that actually work',
    length: '34 min',
    image: 'https://picsum.photos/id/1062/300/300',
  },
  {
    ep: 'EP 11',
    title: 'Why every family needs a designated storyteller',
    length: '28 min',
    image: 'https://picsum.photos/id/1074/300/300',
  },
  {
    ep: 'EP 10',
    title: 'Recording our grandparents before we forget to ask',
    length: '41 min',
    image: 'https://picsum.photos/id/1084/300/300',
  },
]

function MonthlyPodcast() {
  return (
    <section id="monthly-podcast" className="border-b border-line px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        Monthly Podcast
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        Thinkartpress
      </h2>
      <div className="flex flex-col gap-3">
        {EPISODES.map((episode) => (
          <div
            key={episode.ep}
            className="flex flex-wrap items-center gap-5 rounded-xl bg-panel px-5 py-4 transition-colors hover:bg-panel-soft"
          >
            <img
              src={episode.image}
              alt=""
              className="h-14 w-14 flex-shrink-0 rounded-lg object-cover"
            />
            <button
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-signal text-[0.85rem] text-night transition-colors hover:bg-cyan-300"
              aria-label={`Play ${episode.title}`}
            >
              ►
            </button>
            <div className="flex-1">
              <span className="font-mono text-[0.66rem] uppercase tracking-wider text-signal">
                {episode.ep}
              </span>
              <h3 className="mt-1 font-display text-[1rem] uppercase text-cloud">
                {episode.title}
              </h3>
            </div>
            <span className="flex-shrink-0 font-mono text-[0.78rem] text-fog">
              {episode.length}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MonthlyPodcast
