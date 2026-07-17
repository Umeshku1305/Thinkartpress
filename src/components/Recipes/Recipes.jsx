const RECIPES = [
  { title: 'Nani\u2019s Rajma', time: '45 min', origin: 'Punjab', image: 'https://picsum.photos/id/292/500/400' },
  { title: 'Sunday Mutton Curry', time: '1 hr 20 min', origin: 'Hyderabad', image: 'https://picsum.photos/id/365/500/400' },
  { title: 'Amma\u2019s Filter Coffee', time: '10 min', origin: 'Tamil Nadu', image: 'https://picsum.photos/id/431/500/400' },
  { title: 'Winter Gajar Halwa', time: '50 min', origin: 'Delhi', image: 'https://picsum.photos/id/1080/500/400' },
]

function Recipes() {
  return (
    <section id="recipes" className="border-b border-line px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        Recipes
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        Recipes with a history
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {RECIPES.map((recipe) => (
          <div key={recipe.title} className="overflow-hidden rounded-xl bg-panel">
            <img src={recipe.image} alt="" className="h-36 w-full object-cover" />
            <div className="flex flex-col gap-3 p-5">
              <h3 className="font-display text-[1rem] uppercase text-cloud">{recipe.title}</h3>
              <div className="flex justify-between font-mono text-[0.7rem] text-fog">
                <span>{recipe.origin}</span>
                <span>{recipe.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Recipes
