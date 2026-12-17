
import logo from "../assets/logo.jpeg";
import { useState } from "react";

const hotspots = [
  {
    id: 1,
    title: "Feed Mill",
    description:
      "Monitor production, batch traceability, machine performance, energy consumption, and predictive maintenance in real time.",
    top: "22%",
    left: "22%",
  },
  {
    id: 2,
    title: "Agriculture",
    description:
      "Connect pumps, irrigation systems, weather stations, and field sensors for centralized monitoring and smart automation.",
    top: "18%",
    left: "44%",
  },
  {
    id: 3,
    title: "Manufacturing",
    description:
      "Track machine health, OEE, production, downtime, quality, and maintenance using real-time industrial AI.",
    top: "46%",
    left: "64%",
  },
  {
    id: 4,
    title: "Process Industry",
    description:
      "Monitor process parameters, bioreactors, utilities, and production with AI-powered analytics and predictive insights.",
    top: "43%",
    left: "83%",
  },
  {
    id: 5,
    title: "Water Treatment",
    description:
      "Monitor pumps, tank levels, flow, pressure, energy usage, and treatment processes with real-time alerts.",
    top: "70%",
    left: "29%",
  },
  {
    id: 6,
    title: "Warehouse",
    description:
      "Track inventory, assets, environmental conditions, and warehouse operations through a connected industrial platform.",
    top: "73%",
    left: "50%",
  },
  {
    id: 7,
    title: "Industrial Storage",
    description:
      "Monitor tank levels, storage conditions, utilities, and critical equipment with predictive monitoring and cloud dashboards.",
    top: "70%",
    left: "82%",
  },
{
  id: 8,
  title: "Bio & Pharma",
  description:
    "Monitor bioreactors, predict process conditions using AI, receive early alerts, track equipment health, and manage pharmaceutical inventory through a centralized smart dashboard.",
  top: "42.8%",
  left: "28.9%",
},
];
export default function HeroSection() {
  const [active, setActive] = useState(null);

  return (
<div className="hero-scroll overflow-x-auto md:overflow-hidden">
  <section className="relative h-screen min-w-[1200px] md:min-w-full">

      {/* Video */}
    <img
  src="/Hero.webp"
  alt="Hero Background"
  className="absolute inset-0 h-full w-full object-cover"
  draggable={false}
                      loading="eager"
                      fetchPriority="high"
decoding="sync"

/>
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Logo */}
      <img
        src={logo}
        alt="logo"
        className="absolute top-4 left-4 md:top-8 md:left-8 w-28 md:w-40 z-20"
      />

      {/* Hotspots */}
      {hotspots.map((spot) => (
        <div
          key={spot.id}
          className="absolute z-30"
          style={{
            top: spot.top,
            left: spot.left,
          }}
          onMouseEnter={() => setActive(spot.id)}
          onMouseLeave={() => setActive(null)}
          onClick={() =>
            setActive(active === spot.id ? null : spot.id)
          }
        >
          {/* Pulsing Dot */}
          <div className="relative flex items-center justify-center">
            <span className="absolute h-6 w-6 rounded-full bg-blue-500 animate-ping opacity-75" />

            <span className="relative h-4 w-4 rounded-full bg-blue-600 border-2 border-white cursor-pointer" />
          </div>

          {/* Info Card */}
       {active === spot.id && (
  <div
    className="
      absolute
      left-6
      top-1/2
      -translate-y-1/2
      w-64
      rounded-xl
      bg-white/95
      backdrop-blur-md
      p-4
      border
      border-slate-200
      shadow-2xl

      animate-hotspot-card
    "
  >
    <h3 className="font-semibold text-slate-800 text-sm">
      {spot.title}
    </h3>

    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
      {spot.description}
    </p>
  </div>
)}
        </div>
      ))
      }
    </section>
      </div>

  );
}