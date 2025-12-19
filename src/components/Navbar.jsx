import { Link } from "react-router-dom";
import logo from "../assets/react.svg";
import cvFile from "../assets/CV.jpeg";

export default function Navbar() {
  return (
    <header className="
      fixed top-0 left-0 w-full z-50
      bg-gradient-to-r from-neutral-800 via-slate-700 to-zinc-800
      border-b border-white/20 shadow-md
    ">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} className="w-10 h-10" />
          <h1 className="text-3xl font-bold text-slate-100">
            My Portofolio
          </h1>
        </div>

        {/* NAV */}
        <nav className="flex items-center gap-6">
          <Link to="/" className="text-slate-200 hover:text-white">
            Home
          </Link>

          <Link to="/projects" className="text-slate-200 hover:text-white">
            Projects
          </Link>

          <Link to="/contact" className="text-slate-200 hover:text-white">
            Contact
          </Link>
          <a
          href={cvFile}
            download
            className="bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-700"
          >
            Download CV
          </a>
        </nav>

      </div>
    </header>
  );
}
