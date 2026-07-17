const STORIES = [
  {
    name: 'Nanaji',
    years: '1938 — present',
    story:
      'Walked eleven kilometres to school and still remembers every teacher\u2019s name. Ask him about the 1965 harvest and clear an hour.',
    image: 'https://picsum.photos/id/1074/300/300',
  },
  {
    name: 'Dadaji',
    years: '1941 — present',
    story:
      'Built the first radio in the village by hand. Still fixes every appliance before anyone is allowed to call a repairman.',
    image: 'https://picsum.photos/id/1062/300/300',
  },
]

function Grandfathers() {
  return (
    <section id="grandfathers" className="px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        Grandfathers
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        The keepers of old stories
      </h2>
      <div className="flex max-w-[820px] flex-col gap-6">
        {STORIES.map((person) => (
          <article
            key={person.name}
            className="flex flex-wrap items-start gap-5 rounded-xl bg-panel p-6"
          >
            <img
              src={person.image}
              alt=""
              className="h-16 w-16 flex-shrink-0 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="mb-2 flex flex-wrap items-baseline gap-3">
                <h3 className="font-display text-[1.2rem] uppercase text-cloud">{person.name}</h3>
                <span className="font-mono text-[0.72rem] text-fog">{person.years}</span>
              </div>
              <p className="max-w-[600px] text-fog">{person.story}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Grandfathers
