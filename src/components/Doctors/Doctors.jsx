const DOCTORS = [
  { name: 'Dr. Meera Shah', specialty: 'General Physician', advice: 'Sleep before you medicate.' },
  { name: 'Dr. Arvind Rao', specialty: 'Pediatrician', advice: 'Fever is a response, not always an emergency.' },
  { name: 'Dr. Kavita Nair', specialty: 'Dietician', advice: 'Dadi\u2019s khichdi is still the best fallback meal.' },
]

function Doctors() {
  return (
    <section id="doctors" className="border-b border-line px-[4vw] py-20">
      <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-signal">
        Doctors
      </span>
      <h2 className="mb-10 mt-2 font-display text-[2rem] uppercase text-cloud">
        Advice worth trusting
      </h2>
      <div className="flex flex-col gap-3">
        {DOCTORS.map((doctor) => (
          <div
            key={doctor.name}
            className="flex flex-wrap items-center justify-between gap-6 rounded-xl bg-panel px-6 py-5"
          >
            <div>
              <h3 className="font-display text-[1.05rem] uppercase text-cloud">{doctor.name}</h3>
              <span className="font-mono text-[0.68rem] uppercase tracking-wider text-signal">
                {doctor.specialty}
              </span>
            </div>
            <p className="max-w-[320px] text-left text-fog sm:text-right">
              &ldquo;{doctor.advice}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Doctors
