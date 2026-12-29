export default function PlannerGuide({ copy }) {
  return (
    <div className="bg-[#111111] py-12 text-white lg:py-16">
      <div className="mycontainer grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <section>
          <h2 className="text-balance text-[28px] font-black uppercase leading-tight sm:text-[34px] xl:text-[42px]">
            {copy.introTitle}<span className="text-[#FF6868]">?</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/75 lg:text-lg">
            {copy.intro}
          </p>
        </section>
        <section id="how-it-works">
          <h2 className="text-[28px] font-black uppercase leading-tight sm:text-[34px] xl:text-[42px]">
            {copy.stepsTitle}<span className="text-[#FF6868]">.</span>
          </h2>
          <ol className="mt-5 divide-y divide-white/15">
            {copy.steps.map(({ title, text }, index) => (
              <li key={title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                <span aria-hidden="true" className="text-2xl font-black text-[#FF6868]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-1 leading-6 text-white/75">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
