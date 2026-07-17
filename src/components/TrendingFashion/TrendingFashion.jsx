const LOOKS = [
  { tag: 'Street', title: 'Handloom kurtas, reworked', image: 'https://picsum.photos/id/1027/500/650' },
  { tag: 'Wedding', title: 'Pastel lehengas, bold jewellery', image: 'https://picsum.photos/id/1011/500/650' },
  { tag: 'Everyday', title: 'Old dupattas turned into scarves', image: 'https://picsum.photos/id/1025/500/650' },
  { tag: 'Festive', title: 'Mojaris are back, in every colour', image: 'https://picsum.photos/id/1035/500/650' },
]

function TrendingFashion() {
  return (
    <section id="trending-fashion" className="border-b border-line px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        Trending Fashion
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        What the street is wearing
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {LOOKS.map((look) => (
          <div
            key={look.title}
            className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-panel"
          >
            <img
              src={look.image}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-1 p-5">
              <span className="font-mono text-[0.66rem] uppercase tracking-wider text-signal">
                {look.tag}
              </span>
              <h3 className="font-display text-[1rem] uppercase leading-tight text-cloud">
                {look.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TrendingFashion
