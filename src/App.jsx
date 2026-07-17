import Navbar from './components/Navbar/Navbar.jsx'
import Home from './components/Home/Home.jsx'
import MonthlyBlog from './components/MonthlyBlog/MonthlyBlog.jsx'
import MonthlyPodcast from './components/MonthlyPodcast/MonthlyPodcast.jsx'
import Inspiration from './components/Inspiration/Inspiration.jsx'
import TrendingFashion from './components/TrendingFashion/TrendingFashion.jsx'
import Handicraft from './components/Handicraft/Handicraft.jsx'
import MyPets from './components/MyPets/MyPets.jsx'
import Doctors from './components/Doctors/Doctors.jsx'
import Recipes from './components/Recipes/Recipes.jsx'
import Grandfathers from './components/Grandfathers/Grandfathers.jsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Home />
        <MonthlyBlog />
        <MonthlyPodcast />
        <Inspiration />
        <TrendingFashion />
        <Handicraft />
        <MyPets />
        <Doctors />
        <Recipes />
        <Grandfathers />
      </main>
      <footer className="border-t border-line px-[4vw] py-6 text-center font-mono text-[0.72rem] uppercase tracking-wider text-fog">
        <span>© {new Date().getFullYear()} Apna Aangan — kept, not just published.</span>
      </footer>
    </div>
  )
}

export default App
