import logo from "../assets/react.svg";
import cvFile from "../assets/CV.jpeg";

export default function Navbar({ setPage }) {
  return (
    <header
      className="
        fixed top-0 left-0 w-full z-50
        bg-gradient-to-r from-neutral-800 via-slate-700 to-zinc-800
        border-b border-white/20
        shadow-md
      "
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo + Judul */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo Portofolio"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-3xl font-bold text-slate-100">
            My Portofolio
          </h1>
        </div>

        {/* Navigasi + Button */}
        <div className="flex items-center gap-6">
          <nav className="space-x-6">
            <button
              onClick={() => setPage("home")}
              className="text-slate-200 hover:text-white font-medium transition"
            >
              Home
            </button>

            <button
              onClick={() => setPage("projects")}
              className="text-slate-200 hover:text-white font-medium transition"
            >
              Projects
            </button>

            <button
              onClick={() => setPage("contact")}
              className="text-slate-200 hover:text-white font-medium transition"
            >
              Contact
            </button>
          </nav>

          {/* DOWNLOAD CV */}
          <a
            href={cvFile}
            download="CV.jpeg"
            className="
              bg-neutral-900 text-white px-4 py-2 rounded-lg
              hover:bg-neutral-700 transition duration-300
            "
          >
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}
