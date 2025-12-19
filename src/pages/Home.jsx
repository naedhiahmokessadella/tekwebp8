import profileImg from "../assets/foto.jpeg";

export default function Home() {
  return (
    <section
      id="about"
      className="
        min-h-screen w-full
        flex items-center
        bg-gradient-to-br from-slate-400 via-zinc-200 to-slate-500
      "
    >
      <div
        className="
          max-w-6xl mx-auto
          px-6 pt-32 pb-20
          flex flex-col md:flex-row items-center gap-16
        "
      >
        {/* Kartu Profil */}
        <div
          className="
            bg-gradient-to-br from-slate-600 via-zinc-500 to-zinc-700
            rounded-3xl shadow-2xl
            p-20
            w-full md:w-[600px]
            text-center
            hover:scale-105 transition duration-300
          "
        >
          <img
            src={profileImg}
            alt="Profil Naedhiah Mokessa Della"
            className="
              w-48 h-48
              rounded-full object-cover
              mx-auto mb-6
              ring-4 ring-white/30
              shadow-lg
            "
          />

          <h2 className="text-2xl font-semibold text-white">
            Naedhiah Mokessa Della
          </h2>

          <p className="text-slate-200 text-sm uppercase tracking-widest mt-1">
            Data Entry & UI/UX Designer
          </p>
        </div>

        {/* Teks */}
        <div className="w-full md:w-2/3 text-center md:text-left">
          <h1
            className="
              text-5xl md:text-6xl font-extrabold
              text-slate-900 mb-6
              leading-tight
            "
          >
            Hi, I’m <span className="text-slate-600">Naedhiah</span> 👋
          </h1>

          <p className="text-slate-700 leading-relaxed max-w-xl text-lg">
            Saya mahasiswa yang tertarik pada pengolahan data dan desain
            antarmuka. Memiliki ketelitian tinggi dalam data entry serta fokus
            pada pengalaman pengguna yang sederhana dan efektif.
          </p>
        </div>
      </div>
    </section>
  );
}
