import { Link } from "react-router-dom";
import { AlertTriangle, Home, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import notFoundImg from "../assets/404(2).png";
export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 60% 60%, rgba(69,174,171,0.9) 0%, rgba(69,174,171,0.35) 18%, transparent 38%),
          radial-gradient(circle at 80% 10%, rgba(120,180,255,0.5) 0%, transparent 45%),
          radial-gradient(circle at 20% 30%, rgba(25,60,140,0.35) 0%, transparent 50%),
          linear-gradient(180deg, #071a5e 0%, #02054d 45%, #01043a 100%)
        `,
      }}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          relative
          z-10
          w-full
          max-w-3xl
          p-8
          
          text-center
        "
      >
        {/* <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center">
            <AlertTriangle className="h-10 w-10 text-cyan-300" />
          </div>
        </div>

        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-white">
          404
        </h1>

        <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-white">
          Page Not Found
        </h2> */}
<div className=" flex justify-center">
  <img
    src={notFoundImg}
    alt="Page Not Found"
    className="
      w-72
      sm:w-96
      md:w-[20rem]
      xl:w-[30rem]

   
      h-auto
      object-contain
      drop-shadow-2xl
      select-none
      pointer-events-none
    "
  />
</div>
<div className="mt-6 text-center">
  <h2 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
    Page Not Found
  </h2>

  <p className="mt-2 text-slate-300 text-sm sm:text-base">
    The page you requested could not be found. Return to the homepage.
  </p>
</div> 
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-cyan-500
              hover:bg-cyan-400
              px-6
              py-3
              font-semibold
              text-white
              transition
            "
          >
            <Home size={18} />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-white/20
              bg-white/5
              hover:bg-white/10
              px-6
              py-3
              font-semibold
              text-white
              transition
            "
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}