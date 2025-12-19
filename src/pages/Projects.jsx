import ProjectCard from "../components/ProjectCard";

import meditra from "../assets/meditra.jpeg";
import dailydelight from "../assets/dailydelight.jpeg";
import careconnect from "../assets/careconnect.jpeg";
import imasjid from "../assets/imasjid.jpeg";

export default function Projects() {
  return (
    <section
      id="projects"
      className="
        pt-32 pb-20
        bg-gradient-to-br
        min-h-screen
        w-full
        from-neutral-800 via-slate-500 to-neutral-500
        animate-gradient
      "
    >
      <h2 className="text-4xl font-bold text-slate-200 text-center">
        My Projects
      </h2>
      <p className="text-slate-300 mt-5 mb-10 text-center">
        Beberapa proyek saya.
      </p>

      <div className="flex gap-8 justify-center flex-wrap">
        <ProjectCard
          image={meditra}
          title="Meditra"
          description="Website penghubung antara UMKM dan Investor agar bisa bekerja sama dengan mudah."
          link="https://example.com/meditra"
        />

        <ProjectCard
          image={dailydelight}
          title="Daily Delight Group"
          description="Prototype analisis kebutuhan sistem informasi sebagai klien."
          link="https://example.com/dailydelight"
        />

        <ProjectCard
          image={careconnect}
          title="Care Connect"
          description="Proyek aplikasi kesehatan mata kuliah AKSI sebagai pengembang."
          link="https://example.com/careconnect"
        />

        <ProjectCard
          image={imasjid}
          title="Imasjid"
          description="Perancangan sistem website masjid center UAD."
          link="https://example.com/imajid"
        />
      </div>
    </section>
  );
}
