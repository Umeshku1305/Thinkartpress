const PETS = [
  { name: 'Bruno', species: 'Indie Dog', trait: 'Guards the gate, steals the roti', image: 'https://picsum.photos/id/1025/500/500' },
  { name: 'Motu', species: 'Persian Cat', trait: 'Sleeps on the ironed clothes, always', image: 'https://picsum.photos/id/219/500/500' },
  { name: 'Mithu', species: 'Parrot', trait: 'Repeats grandma exactly, even the scoldings', image: 'https://picsum.photos/id/1076/500/500' },
]

function MyPets() {
  return (
    <section id="my-pets" className="border-b border-line px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        My Pets
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        The four-legged family
      </h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PETS.map((pet) => (
          <div key={pet.name} className="overflow-hidden rounded-xl bg-panel">
            <img src={pet.image} alt="" className="h-48 w-full object-cover" />
            <div className="flex flex-col gap-1.5 p-5">
              <h3 className="font-display text-[1.15rem] uppercase text-cloud">{pet.name}</h3>
              <span className="font-mono text-[0.68rem] uppercase tracking-wider text-signal">
                {pet.species}
              </span>
              <p className="text-fog">{pet.trait}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MyPets
