const POSTS = [
  {
    date: '02 Jul',
    title: 'The window seat where amma reads',
    excerpt:
      'Every house has one chair everyone quietly agrees belongs to someone. This month we mapped ours.',
  },
  {
    date: '14 Jul',
    title: 'What the courtyard neem tree has seen',
    excerpt: 'Three generations, one tree, and the letters we buried under its roots as kids.',
  },
  {
    date: '29 Jul',
    title: 'Power cuts, candles, and better conversations',
    excerpt: 'A short essay on why the best family stories still happen without electricity.',
  },
]

function MonthlyBlog() {
  return (
    <section id="monthly-blog" className="border-b border-line px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        Monthly Blog
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        News, ideas, and discoveries — interpreted by children.
      </h2>
      <div className="flex flex-col">
        {POSTS.map((post, i) => (
          <article
            key={post.title}
            className={`grid grid-cols-1 gap-2 border-t border-line py-6 sm:grid-cols-[90px_1fr] sm:gap-6 ${
              i === POSTS.length - 1 ? 'border-b' : ''
            }`}
          >
            <span className="font-mono text-[0.8rem] text-signal">{post.date}</span>
            <div>
              <h3 className="mb-1.5 font-display text-[1.15rem] uppercase text-cloud">
                {post.title}
              </h3>
              <p className="text-fog">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MonthlyBlog
