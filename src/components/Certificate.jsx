import {
  ShieldCheck,
  Leaf,
  BriefcaseBusiness,
} from "lucide-react";

const certificates = [
  {
    image: "/src/assets/certificate.png",
    title: "ISO 9001:2015",
    subtitle: "Quality Management System",
    icon: ShieldCheck,
    ribbon: "ISO 9001:2015",
    ribbonColor: "bg-blue-700",
  },
  {
    image: "/src/assets/certificate.png",
    title: "DMIT Certificate",
    subtitle: "Environmental Management System",
    icon: Leaf,
    ribbon: "DMIT Certificate",
    ribbonColor: "bg-green-700",
  },
  {
    image: "/src/assets/certificate.png",
    title: "MSME Udyam ",
    subtitle: "Occupational Health & Safety",
    icon: BriefcaseBusiness,
    ribbon: "MSME Udyam ",
    ribbonColor: "bg-indigo-700",
  },
];

export default function Certificate() {
  return (
    <section
      id="certificate"
      className="relative overflow-hidden  py-20 lg:py-28"
    >
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[450px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[160px]" />

        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="text-center">

<h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            Certified. Trusted. Committed to{" "}
            <span className="text-cyan-400">
              Excellence.
            </span>

          </h2>

<p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">            Our certifications reflect our commitment to quality,
            security, environmental responsibility, and global
            industry standards.
          </p>

        </div>

        {/* Cards */}

<div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {certificates.map((certificate) => {
            const Icon = certificate.icon;

            return (
              <div
                key={certificate.title}
className="group relative overflow-hidden rounded-2xl border border-cyan-400/15 bg-gradient-to-b from-white/10 to-white/[0.03] backdrop-blur-2xl shadow-[0_20px_45px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-3 hover:border-cyan-400/40"              >
                {/* Certificate Frame */}

                <div className="p-6">

                  {/* This component will come in Part 2 */}
<div className="relative overflow-hidden rounded-md bg-[#0d1f57] p-[8px] shadow-[0_15px_40px_rgba(0,0,0,0.45)] transition-all duration-500 group-hover:shadow-[0_20px_55px_rgba(34,211,238,0.25)]">

  {/* Outer Gold Border */}
  <div className="rounded-sm bg-gradient-to-br from-[#f8ebae] via-[#b98d35] to-[#f7e9a6] p-[3px]">

    {/* Black Frame */}
    <div className="relative overflow-hidden rounded-[2px] bg-[#111111] p-[6px]">

      {/* Inner Gold Border */}
      <div className="rounded-[2px] bg-gradient-to-br from-[#f5e5a0] via-[#b6882d] to-[#fff1b8] p-[2px]">

        {/* Certificate Area */}
        <div className="relative h-[210px] overflow-hidden bg-white sm:h-[240px]">

          {/* Ribbon */}
          <div
            className={`absolute left-0 top-0 bottom-0 z-20 flex w-11 items-center justify-center ${certificate.ribbonColor}`}
          >
            <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-bold tracking-[2px] text-white">
              {certificate.ribbon}
            </span>
          </div>

          {/* Certificate */}
          <img
            src={certificate.image}
            alt={certificate.title}
            className="h-full w-full object-contain pl-11 transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Glass Reflection */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent" />

          {/* Shine */}
          <div className="pointer-events-none absolute -left-24 top-0 h-full w-16 -skew-x-12 bg-white/20 blur-md transition-all duration-1000 group-hover:left-[120%]" />

        </div>

      </div>

    </div>

  </div>

</div>
                </div>

                {/* Footer */}

            <div className="relative border-t border-white/10 px-7 py-6">

  {/* Background Glow */}
  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/[0.04] via-transparent to-blue-500/[0.04]" />

  <div className="relative flex items-center gap-5">

    {/* Icon */}



    {/* Text */}

    <div className="flex-1">

      <h3 className="text-xl font-semibold tracking-wide text-white transition-colors duration-500 group-hover:text-cyan-300">

        {certificate.title}

      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-300">

        {certificate.subtitle}

      </p>

    </div>

  </div>

</div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}