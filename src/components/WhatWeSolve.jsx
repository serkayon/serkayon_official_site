import {
  BarChart3,
  Cpu,
  TrendingUp,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Network,
  Brain,
  Cloud,
  LayoutDashboard,
} from "lucide-react";

const solutions = [
  {
    title: "Unplanned Downtime",
    icon: BarChart3,
    desc: "Identify downtime in real time, uncover root causes, and maximize production availability.",
  },
  {
    title: "Disconnected Machines",
    icon: Cpu,
    desc: "Connect every PLC, CNC, sensor, and legacy system into one unified industrial platform.",
  },
  {
    title: "Unexpected Equipment Failures",
    icon: TrendingUp,
    desc: "Predict failures before they occur using AI-driven condition monitoring and analytics.",
  },
  {
    title: "High Energy Costs",
    icon: Zap,
    desc: "Monitor energy consumption across the plant to reduce waste and improve efficiency.",
  },
  {
    title: "Lack of Traceability",
    icon: CheckCircle2,
    desc: "Track every batch, process, and product from raw material to final dispatch.",
  },
  {
    title: "Quality & Compliance Risks",
    icon: ShieldCheck,
    desc: "Maintain digital records, audit trails, and process visibility for regulatory compliance.",
  },
  {
    title: "Data Silos",
    icon: Network,
    desc: "Break down disconnected systems by creating a single source of operational truth.",
  },
  {
    title: "Hidden Operational Insights",
    icon: Brain,
    desc: "Leverage AI to detect anomalies, forecast trends, and support better business decisions.",
  },
  {
    title: "Limited Plant Visibility",
    icon: Cloud,
    desc: "Monitor multiple facilities remotely with secure cloud-based industrial intelligence.",
  },
  {
    title: "Slow Decision Making",
    icon: LayoutDashboard,
    desc: "Empower leaders with real-time KPIs, interactive dashboards, and automated reporting.",
  },
];


export default function WhatWeSolve() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#388B97]/15 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1450px] mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16 animate-fade-up">

          <h2 className="text-white font-bold text-5xl md:text-6xl lg:text-7xl">
            What We Solve
          </h2>

          <p className="mt-4 text-slate-300 text-base md:text-lg max-w-3xl mx-auto">
            Industrial Intelligence Platform with 10 core solutions that
            address your most critical challenges.
          </p>
        </div>

        {/* First Row */}

        <div className="grid md:grid-cols-2 xl:grid-cols-5 border-b border-white/10">

          {solutions.slice(0, 5).map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="
                  group
                  flex
                  gap-4
                  px-5
                  py-8
                  border-r
                  border-white/10
                  animate-fade-up
                "
              >
                {/* Icon */}

                <div className="flex-shrink-0">
                  <div
                    className="
                      relative
                      h-14
                      w-14
                      rounded-full
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <div className="absolute inset-0 rounded-full bg-[#388B97]/20 blur-md" />

                    <div
                      className="
                        relative
                        h-14
                        w-14
                        rounded-full
                        border
                        border-[#388B97]/40
                        bg-[#388B97]/10
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Icon
                        size={24}
                        className="text-cyan-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Text */}

                <div>
                  <h3 className="text-white font-semibold text-base">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Second Row */}

        <div className="grid md:grid-cols-2 xl:grid-cols-5">

          {solutions.slice(5).map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="
                  group
                  flex
                  gap-4
                  px-5
                  py-8
                  border-r
                  border-white/10
                  animate-fade-up
                "
              >
                <div className="flex-shrink-0">
                  <div className="relative h-14 w-14 rounded-full flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-[#388B97]/20 blur-md" />

                    <div
                      className="
                        relative
                        h-14
                        w-14
                        rounded-full
                        border
                        border-[#388B97]/40
                        bg-[#388B97]/10
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Icon
                        size={24}
                        className="text-cyan-300"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-semibold text-base">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}