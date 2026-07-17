import { useState } from "react";

const CATEGORIES = [
  "All",
  "Monthly Blog",
  "Monthly Podcast",
  "Inspiration",
  "Trending Fashion",
  "Handicraft",
  "My Pets",
  "Doctors",
  "Recipes",
  "Grandfathers",
];

const FEATURED = [
  {
    tag: "Monthly Blog",
    title: "What the courtyard neem tree has seen",
    href: "#monthly-blog",
    image: "https://picsum.photos/id/1015/900/700",
  },
  {
    tag: "Monthly Podcast",
    title: "Recording our grandparents before we forget to ask",
    href: "#monthly-podcast",
    image: "https://picsum.photos/id/1074/900/700",
  },
  {
    tag: "Trending Fashion",
    title: "Handloom kurtas, reworked for the street",
    href: "#trending-fashion",
    image: "https://picsum.photos/id/1027/900/700",
  },
];

function Home() {
  const [active, setActive] = useState("All");

  return (
    <section id="home" className="border-b border-line px-[4vw] pb-20 pt-20">
      <div className="flex max-w-[820px] flex-col gap-6">
        {/* <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
          A Home Journal, Kept Since 2024
        </span> */}
        <h1 className="font-display text-[clamp(6rem,6vw,3rem)] uppercase leading-[1.02] tracking-tight text-cloud">
          The world ,<br /> drawn by <br />
          Children
        </h1>
        <p className="max-w-[560px] text-[1.05rem] leading-relaxed text-fog">
          Hand-made objects from artisans across six continents. Children who
          join Think Art Press receive 50% off — every order also funds an art
          kit for a child in their region.
        </p>
      </div>

      <div className="mt-14 flex flex-wrap gap-3">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`rounded-full border px-4 py-2 text-[0.82rem] font-medium transition-colors ${
              active === category
                ? "border-signal bg-signal text-night"
                : "border-line text-fog hover:border-fog hover:text-cloud"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {FEATURED.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-panel"
          >
            <img
              src={item.image}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-1.5 p-5">
              <span className="font-mono text-[0.66rem] uppercase tracking-wider text-signal">
                {item.tag}
              </span>
              <h3 className="font-display text-[1.05rem] uppercase leading-tight text-cloud">
                {item.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Home;
