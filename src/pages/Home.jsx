
import HeroSection from "../components/HeroSection";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ContactModal from "../components/ContactModal";
import ClientCarousel from "../components/ClientCarousel";
import IndustryCard from "../components/IndustryCard";
import Footer from "../components/Footer";
import ProductVertical from "../components/ProductVertical";
import WhatWeSolve from "../components/WhatWeSolve";
import ProductShowcase from "../components/ProductShowcase";
import { useLocation } from "react-router-dom";
// import Certificates from "../components/Certificate"
export default function Home() {
const location = useLocation();


const [showIntro, setShowIntro] = useState(() => {
  if (window.location.pathname === "/biopm") {
    return false;
  }

  return !sessionStorage.getItem("introShown");
});

const [fadeOut, setFadeOut] = useState(false);
useEffect(() => {
  if (!showIntro && location.pathname === "/biopm") {
    setTimeout(() => {
      document
        .getElementById("products")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 300);
  }
}, [showIntro, location.pathname]);

useEffect(() => {
  if (!showIntro) return;

  const t1 = setTimeout(() => {
    setFadeOut(true);
  }, 2500);

  const t2 = setTimeout(() => {
    sessionStorage.setItem("introShown", "true");
    setShowIntro(false);
  }, 3300);

  return () => {
    clearTimeout(t1);
    clearTimeout(t2);
  };
}, [showIntro]);

const text = "Every Industry Deserves IoT";
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const letter = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
    },
  },
};

  const [openContact, setOpenContact] = useState(false);
if (showIntro) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#02054d]">
    <motion.div
  initial={{ opacity: 1 }}
animate={{
  opacity: fadeOut ? 0 : 1,
  scale: fadeOut ? 1.02 : 1,
}}
transition={{
  duration: 0.8,
}}

  className="fixed inset-0 z-[9999] overflow-hidden bg-[#02054d]"
>
  {/* Grid */}

  <div className="intro-grid" />

  {/* Glow */}

  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(69,174,171,0.25),transparent_60%)]" />

  {/* Text */}

  <div className="flex h-full items-center justify-center px-6">

    <motion.h1
      variants={container}
      initial="hidden"
      animate="visible"
     className="
  text-center
  text-white
  font-bold
  leading-tight
  px-4
  text-3xl
  sm:text-4xl
  md:text-6xl
  lg:text-7xl
  tracking-normal
  md:tracking-wide
"
    >
      {text.split("").map((char, i) => (
        <motion.span key={i} variants={letter}>
{char === " " ? " " : char}
        </motion.span>
      ))}
    </motion.h1>

  </div>
</motion.div>
    </div>
  );
}
  return (
   <div
  className="min-h-screen"
  style={{
    background: `
      radial-gradient(circle at 60% 60%, rgba(69,174,171,0.9) 0%, rgba(69,174,171,0.4) 18%, transparent 35%),
      radial-gradient(circle at 75% 5%, rgba(120,180,255,0.7) 0%, transparent 40%),
      radial-gradient(circle at 25% 25%, rgba(25,60,140,0.35) 0%, transparent 50%),
      linear-gradient(180deg, #071a5e 0%, #02054d 45%, #01043a 100%)
    `,
        backgroundAttachment: "fixed",

  }}
>

<button
  onClick={() => setOpenContact(true)}
  className="
    fixed
    right-0
    top-1/2
    -translate-y-1/2
    z-50
    bg-gradient-to-b
    from-sky-400
    to-sky-600
    text-white
    font-semibold
    tracking-[4px]
    px-4
    py-3
    rounded-l-2xl
    shadow-[0_8px_20px_rgba(0,0,0,0.25)]
    transition-all
    duration-300
    hover:pr-6
    hover:shadow-[0_12px_25px_rgba(0,0,0,0.35)]
  "
  style={{
    writingMode: "vertical-rl",
    textOrientation: "mixed",
  }}
>
  Contact Us
</button>
      <HeroSection />

      <ClientCarousel />

     
     <ProductShowcase />
      <ContactModal
        isOpen={openContact}
        onClose={() => setOpenContact(false)}
      />
       <IndustryCard />
      <ProductVertical />
      <WhatWeSolve />
 
     {/* <Certificates/> */}
      <Footer />
    </div>
  );
}