import React from "react";

// Dummy videos from public folder
import pharmaVideo from "../assets/bio.mp4";
import machineVideo from "../assets/machine.mp4";
import processVideo from "../assets/process.mp4";
import poultryVideo from "../assets/poultry.mp4";
import utilitiesVideo from "../assets/energy.mp4";
import industryVideo from "../assets/discuss.mp4";
import pharmaposter from "../assets/pill-tn.png"
import toolposter from "../assets/tools-tn.png"
import windmillposter from "../assets/windmill-tn.png"
import poultryposter from "../assets/poultry-tn.png"
import processposter from "../assets/process-tn.png"
import moreposter from "../assets/more-tn.png"
import { useNavigate } from "react-router-dom";

export default function IndustryCard() {

const navigate = useNavigate();


  const industries = [
    {
           slug: "column-integrity",

      title: "Pharma & Biotech",
      video: pharmaVideo,
      poster:pharmaposter,
      description:
        "GMP-compliant production monitoring for pharma packaging, injectables, API plants, and cleanrooms.",
    },
    {
       slug: "machine-tools",

      title: "Machine Tool & Mfg",
      poster:toolposter,
      video: machineVideo,
      description:
        "CNC monitoring, tool tracking, predictive maintenance, and OEE optimization.",
    },
    {
         slug: null,
      title: "Process Industries",
      poster:processposter,
      video: processVideo,
      description:
        "Real-time control for chemical, food, dairy, distillery, cement, and steel operations.",
    },
    {
        slug: "poultry-feed-mills",
      poster:poultryposter,
      title: "Poultry & Feed Mills",
      video: poultryVideo,
      description:
        "Feed production, pellet plants, batch traceability, and energy monitoring.",
    },
    {
         slug: null,
   poster:windmillposter,
      title: "Utilities & Infrastructure",
      video: utilitiesVideo,
      description:
        "Energy, water, HVAC, compressor, and DG set monitoring with unified visibility.",
    },
    {
                 slug: null,

   poster:moreposter,
      title: "And More",
      video: industryVideo,
      description:
        "Serkayon adapts to any industrial vertical. Custom integrations available.",
    },
  ];

  return (
    <section className="relative  md:py-0 overflow-hidden font-sans">
      {/* Background */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Heading */}
        <h2 className="text-center text-white font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-12 md:mb-16">
         Case Studies
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
         <div
  key={index}
  className="group overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-cyan-400/50 transition-all duration-300"
>
  {/* Video */}
  <div className="relative h-[220px] sm:h-[290px] overflow-hidden">
    <video
      autoPlay
      muted
      loop
      playsInline
    poster={industry.poster}
   preload="metadata"
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 "
    >
      <source src={industry.video} type="video/mp4" />
    </video>

    {/* Overlay */}
    <div className="absolute inset-0 bg-black/40" />

    {/* Title */}
    <h3 className="absolute top-4 left-4 text-white font-bold text-xl md:text-2xl">
      {industry.title}
    </h3>

    {/* View More Button */}
{industry.slug && (
  <button
    onClick={(e) => {
      e.stopPropagation();
      navigate(`/case-study/${industry.slug}`);
    }}
    className="
      absolute
      bottom-4
      right-4
      flex
      items-center
      gap-2
      rounded-full
      border
      border-white/20
      bg-white/10
      backdrop-blur-xl
      px-5
      py-2.5
      text-sm
      font-semibold
      text-white
      shadow-[0_8px_30px_rgba(0,0,0,0.25)]
      transition-all
      duration-300
      hover:bg-white/20
      hover:border-cyan-400/60
      hover:shadow-[0_10px_35px_rgba(34,211,238,0.25)]
      hover:scale-105
      active:scale-95
    "
  >
    Case Studies
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 5l7 7-7 7"
      />
    </svg>
  </button>
)}
  </div>
</div>
          ))}
        </div>
      </div>
    </section>
  );
}