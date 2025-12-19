import { useState } from "react";

export default function ProjectCard({ image, title, description }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      className="
        cursor-pointer
        bg-gradient-to-br from-neutral-300 via-neutral-200 to-neutral-400
        shadow-md rounded-xl p-4 border border-white/20
        w-64 h-[380px]
        hover:shadow-xl transition
        flex flex-col
        backdrop-blur-md
        relative
      "
    >
      {/* Icon Panah */}
      <div className="absolute top-80 right-5 bg-white/100 rounded-full p-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-4 h-4 transition-transform ${
            open ? "rotate-45" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17L17 7M7 7h10v10"
          />
        </svg>
      </div>

      {/* Foto */}
      <img
        src={image}
        alt={title}
        className="rounded-md mb-4 w-full h-40 object-cover shadow-sm"
      />

      {/* Judul */}
      <h3 className="text-lg font-semibold text-slate-800 text-center">
        {title}
      </h3>

      {/* Deskripsi */}
      {open && (
        <p className="text-slate-600 text-sm mt-4 text-center animate-fade-in">
          {description}
        </p>
      )}
    </div>
  );
}
