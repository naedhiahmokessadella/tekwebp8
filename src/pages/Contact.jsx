export default function Contact() {
  return (
    <section
      id="contact"
      className="
        pt-32 pb-20
        min-h-screen
        w-full
        bg-gradient-to-br from-neutral-500 via-zinc-400 to-slate-600
      "
    >
      <h2 className="text-4xl font-bold text-slate-200 text-center mt-20">
        Hubungi Saya
      </h2>

      <div className="flex justify-center mt-32">
        <div className="
          grid grid-cols-1 md:grid-cols-3 gap-10
          max-w-6xl w-full px-6
        ">
          {/* Email */}
          <div className="bg-white/20 backdrop-blur-md border border-white/40 rounded-2xl shadow-lg p-10 flex flex-col items-center hover:scale-105 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/732/732200.png"
              alt="Email"
              className="w-16 h-16 mb-4"
            />
            <h3 className="text-xl font-extrabold text-white mb-2">Email</h3>
            <a
              href="mailto:naedhiah.m.d@gmail.com"
              className="text-slate-200 hover:text-white"
            >
              naedhiah.m.d@gmail.com
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-white/20 backdrop-blur-md border border-white/40 rounded-2xl shadow-lg p-10 flex flex-col items-center hover:scale-105 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
              alt="WhatsApp"
              className="w-16 h-16 mb-4"
            />
            <h3 className="text-xl font-extrabold text-white mb-2">WhatsApp</h3>
            <a
              href="https://wa.me/6283170731973"
              className="text-slate-200 hover:text-white"
            >
              +62 831 7073 1973
            </a>
          </div>

          {/* Lokasi */}
          <div className="bg-white/20 backdrop-blur-md border border-white/40 rounded-2xl shadow-lg p-10 flex flex-col items-center hover:scale-105 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/684/684908.png"
              alt="Lokasi"
              className="w-16 h-16 mb-4"
            />
            <h3 className="text-xl font-extrabold text-white mb-2">Lokasi</h3>
            <p className="text-slate-200">Yogyakarta, Indonesia</p>
          </div>
        </div>
      </div>
    </section>
  );
}
