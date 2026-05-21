export default function App() {

  // =========================
  // BAGIAN FOTO LAYANAN
  // =========================

  const services = [
    {
      title: "Penyewaan Sound System",

      // GANTI LINK GAMBAR DI SINI
      image:
        "https://i.postimg.cc/Df6vVkvR/ound.png",
    },

    {
      title: "Lighting & Panggung",

      image:
        "https://i.postimg.cc/9fXMwmQq/ound-(1).png",
    },

    {
      title: "Special Effects Wedding",

      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* CONTAINER */}
      <div className="max-w-md mx-auto">

        {/* ========================= */}
        {/* BAGIAN LOGO */}
        {/* ========================= */}

        <div className="flex items-center gap-4 mb-5">

          {/* 
            GANTI LINK LOGO DI SINI
          */}

          <img
            src="https://i.postimg.cc/qvZwSYnT/LOGO-KUPU-KUPU-new-2.png"
            alt="Logo"
            className="h-16 w-16 rounded-full border border-cyan-400 p-1"
          />

          {/* NAMA BRAND */}
          <div>

            <h1 className="text-4xl font-bold text-cyan-400">
              Kupu Kupu Baja
            </h1>

            <p className="text-gray-300">
              Profesional Audio
            </p>

          </div>
        </div>

        {/* ========================= */}
        {/* BAGIAN CARD LAYANAN */}
        {/* ========================= */}

        <div className="space-y-5">

          {services.map((service, index) => (

            <div
              key={index}
              className="rounded-3xl overflow-hidden border border-cyan-500 bg-[#07111f]"
            >

              {/* FOTO */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-52 object-cover"
              />

              {/* TEKS */}
              <div className="p-4">

                <h2 className="text-2xl font-bold">
                  {service.title}
                </h2>

              </div>
            </div>

          ))}

        </div>

        {/* ========================= */}
        {/* CONTACT */}
        {/* ========================= */}

        <div className="mt-10 border border-cyan-500 rounded-3xl p-5 bg-[#07111f]">

          <h3 className="text-2xl font-bold text-cyan-400 mb-4">
            Contact
          </h3>

          {/* GANTI NOMOR */}
          <p className="mb-2">
            WhatsApp: 085655002017
          </p>

          {/* GANTI EMAIL */}
          <p className="mb-2">
            Email: kupukupubaja@gmail.com
          </p>

          {/* GANTI ALAMAT */}
          <p>
            Jowinong • Kutorejo • Mojokerto
          </p>

        </div>

      </div>
    </div>
  );
}