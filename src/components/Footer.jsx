import React from "react";
import {
  FaLinkedinIn,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const offices = [
  {
    label: "R&D Center",
    city: "Chennai",
    address: "10 Thilagar Street, Gandhi Nagar, East Thambaram, Thambaram, Chennai - 600059",
    url: "https://www.google.com/maps?cid=8813040733193531646",
  },
  {
    label: "Corporate Head Office",
    city: "Trichy",
    address: <>18, Thippiran Thotti Street<br />Trichy, Tamil Nadu - 620008</>,
    url: "https://www.google.com/maps?cid=4001875859733315834",
  },
];

const socialClass = "w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-black hover:scale-110 transition";

export default function Footer() {
  return (
    <footer className="text-white bg-[#071a5e] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="space-y-3">
            <h2 className="text-5xl font-bold tracking-tight text-cyan-400">Serkayon</h2>
            <p className="text-gray-300 leading-7 max-w-sm">
              Smart industrial intelligence platform enabling predictive maintenance, analytics and automation.
            </p>
          </div>

          {/* Addresses */}
          <div className="space-y-5">
            <h3 className="font-semibold text-xl">Serkayon Industrial Intelligence Private Limited</h3>
            {offices.map(({ label, city, address, url }) => (
              <a key={city} href={url} target="_blank" rel="noopener noreferrer"
                className="flex gap-3 text-gray-300 hover:text-cyan-300 transition">
                <FaMapMarkerAlt aria-hidden="true" className="mt-1 text-red-500 shrink-0" />
                <div>
                  <span className="inline-block bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs px-2 py-1 rounded-full mb-2">
                    {label}
                  </span>
                  <p className="leading-7">{address}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <a href="mailto:support@serkayon.com" className="flex items-center gap-3 text-gray-300 hover:text-cyan-300 transition">
              <FaEnvelope /> support@serkayon.com
            </a>
            <a href="tel:+918870288649" className="flex items-center gap-3 text-gray-300 transition">
              <FaPhoneAlt /> +91 88702 88649
            </a>
            <div className="pt-4">
              <h4 className="font-semibold text-green-400 text-2xl">Products</h4>
              <ul className="mt-3 space-y-2 text-gray-300">
                <li>Energy Monitoring</li>
                <li>Bio-Predictive Maintenance</li>
                <li>Column Integrity Guard</li>
                <li>Feed Mill Intelligence</li>
              </ul>
            </div>
          </div>

          {/* Social */}
          <div className="lg:text-right">
            <h3 className="text-3xl font-bold text-green-400 mb-6">Social Links</h3>
            <div className="flex lg:justify-end gap-4">
              <a aria-label="Email Serkayon" href="mailto:support@serkayon.com" className={socialClass}>
                <FaEnvelope size={20} />
              </a>
              <a aria-label="Serkayon on LinkedIn" href="https://www.linkedin.com/company/serkayon/" target="_blank" rel="noopener noreferrer" className={socialClass}>
                <FaLinkedinIn size={20} />
              </a>
              <span className={socialClass} aria-label="YouTube" role="img">
                <FaYoutube size={20} />
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Serkayon Technologies Pvt Ltd
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
