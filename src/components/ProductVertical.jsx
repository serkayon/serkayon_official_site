import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

// Your videos
import iotVideo from "../assets/iot.mp4";
import productionVideo from "../assets/monitoring.mp4";
import predictiveVideo from "../assets/pm.mp4";
import energyVideo from "../assets/energy-1.mp4";
import visionVideo from "../assets/vision.mp4";
import oemVideo from "../assets/oem.mp4";
import scadaVideo from "../assets/dashboard.mp4";
import analyticsVideo from "../assets/analytics.mp4";

export default function ProductVertical() {
  const products = [
    {
      title: "Industrial IoT & Data Acquisition",
      video: iotVideo,
      heading: "Build the Foundation for a Connected Enterprise",
      points: [
        "Connect every industrial asset into one platform",
        "Enable real-time operational visibility",
        "Create a trusted data foundation for AI",
      ],
    },
    {
      title: "Production Monitoring & OEE",
      video: productionVideo,
      heading: "Maximize Productivity Across Every Production Line",
      points: [
        "Increase OEE and production efficiency",
        "Eliminate hidden downtime losses",
        "Make faster, data-driven operational decisions",
      ],
    },
    {
      title: "Predictive Maintenance",
      video: predictiveVideo,
      heading: "Prevent Failures Before They Impact Production",
      points: [
        "Reduce unplanned downtime",
        "Extend equipment life",
        "Lower maintenance costs with AI",
      ],
    },
    {
      title: "Energy Management",
      video: energyVideo,
      heading: "Transform Energy into a Competitive Advantage",
      points: [
        "Reduce utility and operating costs",
        "Identify energy losses instantly",
        "Achieve sustainability goals with confidence",
      ],
    },
    {
      title: "Vision Inspection & Traceability",
      video: visionVideo,
      heading: "Deliver Quality with Complete Digital Traceability",
      points: [
        "Detect defects before they reach customers",
        "Track every batch from source to shipment",
        "Strengthen compliance and customer trust",
      ],
    },
    {
      title: "OEM IoT Platforms",
      video: oemVideo,
      heading: "Turn Machines into Recurring Revenue Platforms",
      points: [
        "Offer smart connected products",
        "Provide remote support and diagnostics",
        "Create new digital service revenue",
      ],
    },
    {
      title: "Custom SCADA & KPI Dashboards",
      video: scadaVideo,
      heading: "Give Every Decision Maker Real-Time Visibility",
      points: [
        "Monitor operations from anywhere",
        "Visualize critical KPIs in real time",
        "Empower teams with actionable insights",
      ],
    },
    {
      title: "Cloud-Based Industrial Analytics",
      video: analyticsVideo,
      heading: "Convert Industrial Data into Business Growth",
      points: [
        "Uncover opportunities hidden in operational data",
        "Forecast performance with AI",
        "Accelerate strategic decision-making",
      ],
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section className="py-20 px-4">
      <div className="max-w-[1200px] mx-auto">

        <h2 className="text-white text-center text-4xl md:text-6xl font-bold mb-14">
          Solution Verticals
        </h2>

        <div className="grid lg:grid-cols-[300px_1fr_420px] gap-10 items-center">

          {/* Left Buttons */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2">
            {products.map((product, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                className={`
                  px-5 py-4 rounded-xl
                  min-w-[260px]
                  text-center
                  font-medium
                  transition-all duration-300
                  ${
                    active === index
                      ? "bg-[#72C83E] text-black shadow-lg scale-[1.02]"
                      : "bg-[#12AEEA] text-white hover:bg-[#0e9bd1]"
                  }
                `}
              >
                {product.title}
              </button>
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.3 }}
              className="text-white"
            >
              <h3 className="text-[#12AEEA] text-2xl md:text-4xl font-bold mb-8">
                {products[active].heading}
              </h3>

              <div className="space-y-5">
                {products[active].points.map((point, i) => (
                  <div key={i} className="flex gap-4">
                    <Check
                      size={22}
                      className="text-white shrink-0 mt-1"
                    />
                    <p className="text-lg text-slate-200">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Video */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-[250px] md:h-[420px] object-cover"
                >
                  <source
                    src={products[active].video}
                    type="video/mp4"
                  />
                </video>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}