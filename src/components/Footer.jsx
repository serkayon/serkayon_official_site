
import {
  FaLinkedinIn,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// import logo from "../assets/logo.png";

export default function Footer() {
    const navigate = useNavigate();
  return (
    <footer className="text-white bg-[#071a5e] border-t border-white/10 ">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">

        {/* TOP */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* LEFT */}
       {/* LEFT */}
<div className="space-y-3">
  <h2 className="text-5xl font-bold tracking-tight text-cyan-400">
    Serkayon
  </h2>



  <p className="text-gray-300 leading-7 max-w-sm">
   Smart industrial intelligence platform enabling predictive maintenance, analytics and automation.
  </p>
</div>

          {/* ADDRESS */}
       <div className="space-y-5">
  <h3 className="font-semibold text-xl">
    Serkayon Industrial Intelligence  Private Limited
  </h3>

  <a
    href="https://maps.app.goo.gl/A56Qu4Nsqa6ZLFj58?g_st=ic"
    target="_blank"
    rel="noopener noreferrer"
    className="flex gap-3 text-gray-300 hover:text-cyan-300 transition"
  >
    <FaMapMarkerAlt className="mt-1 text-red-500 shrink-0" />

    <div>
      <span className="inline-block bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs px-2 py-1 rounded-full mb-2">
     R&D Center
      </span>

      <p className="leading-7">
     
     10 Thilagar Street, Gandhi Nagar, East Thambaram, Thambaram, Chennai - 600059
      </p>
    </div>
  </a>

  <a
    href="https://maps.app.goo.gl/48qVT133HESet8SG6?g_st=ipc"
    target="_blank"
    rel="noopener noreferrer"
    className="flex gap-3 text-gray-300 hover:text-cyan-300 transition"
  >
    <FaMapMarkerAlt className="mt-1 text-red-500 shrink-0" />

    <div>
      <span className="inline-block bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs px-2 py-1 rounded-full mb-2">
Corporate Head Office
      </span>

      <p className="leading-7">
        18, Thippiran Thotti Street
        <br />
        Trichy, Tamil Nadu - 620008
      </p>
    </div>
  </a>
</div>
          {/* CONTACT */}
          <div className="space-y-4">

            <a
              href="mailto:support@serkayon.com"
              className="flex items-center gap-3 text-gray-300 hover:text-cyan-300 transition"
            >
              <FaEnvelope />
              support@serkayon.com
            </a>

            <a
             
              className="flex items-center gap-3 text-gray-300  transition"
            >
              <FaPhoneAlt />
              +91 88702 88649
            </a>

            <div className="pt-4">
              <h4 className="font-semibold text-green-400 text-2xl">
                Products
              </h4>

              <ul className="mt-3 space-y-2 text-gray-300">
                <li>Energy Monitoring</li>
                <li>Bio-Predictive Maintenance</li>
                <li>Column Integrity Guard</li>
                <li>Feed Mill Intelligence</li>
              </ul>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="lg:text-right">

            <h3 className="text-3xl font-bold text-green-400 mb-6">
              Social Links
            </h3>

            <div className="flex lg:justify-end gap-4">

              <a
                href="mailto:support@serkayon.com"
                className="
                  w-14 h-14
                  rounded-full
                  bg-cyan-500
                  flex items-center justify-center
                  text-black
                  hover:scale-110
                  transition
                "
              >
                <FaEnvelope size={20} />
              </a>

              <a
                href="https://www.linkedin.com/company/serkayon/"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-14 h-14
                  rounded-full
                  bg-cyan-500
                  flex items-center justify-center
                  text-black
                  hover:scale-110
                  transition
                "
              >
                <FaLinkedinIn size={20} />
              </a>

              <a
              
                className="
                  w-14 h-14
                  rounded-full
                  bg-cyan-500
                  flex items-center justify-center
                  text-black
                  hover:scale-110
                  transition
                "
              >
                <FaYoutube size={20} />
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Serkayon Technologies Pvt Ltd
            </p>

            {/* <div className="flex flex-wrap gap-6 text-sm text-gray-400">

              <button className="hover:text-cyan-300 transition">
                Privacy Policy
              </button>

              <button className="hover:text-cyan-300 transition">
                Cookie Policy
              </button>

              <button className="hover:text-cyan-300 transition">
                Terms of Use
              </button>

            </div> */}
          </div>

        </div>

      </div>
    </footer>
  );
}