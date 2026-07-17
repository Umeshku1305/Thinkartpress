// Stacked wordmark with a signal-cyan bullet, echoing a masthead stamp.
function Logo() {
  return (
    <a href="#home" className="flex flex-shrink-0 items-start gap-1.5" aria-label="Apna Aangan — Home">
      <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-signal" />
      <span className="font-display text-[0.85rem] uppercase leading-[1.15] tracking-tight text-cloud">
        Thinkartpress<br />
      </span>
    </a>
  )
}

export default Logo
