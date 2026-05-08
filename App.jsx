export default function JadwalPelajaranAesthetic() {
  const jadwal = [
    {
      hari: "Senin",
      pelajaran: [
        "Matematika",
        "Bahasa Indonesia",
        "Informatika",
        "PKN",
      ],
    },
    {
      hari: "Selasa",
      pelajaran: [
        "Bahasa Inggris",
        "IPA",
        "PJOK",
        "Sejarah",
      ],
    },
    {
      hari: "Rabu",
      pelajaran: [
        "Matematika",
        "Seni Budaya",
        "IPS",
        "Prakarya",
      ],
    },
    {
      hari: "Kamis",
      pelajaran: [
        "Agama",
        "Bahasa Jawa",
        "Informatika",
        "Biologi",
      ],
    },
    {
      hari: "Jumat",
      pelajaran: [
        "Fisika",
        "Kimia",
        "Bahasa Inggris",
        "Olahraga",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 p-6 flex items-center justify-center">
      <div className="w-full max-w-6xl backdrop-blur-xl bg-white/30 border border-white/40 rounded-[35px] shadow-2xl p-8">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black text-gray-800 drop-shadow-sm">
            ✨ Jadwal Pelajaran ✨
          </h1>
          <p className="text-gray-700 mt-3 text-lg">
            Template aesthetic untuk jadwal sekolah kamu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jadwal.map((item, index) => (
            <div
              key={index}
              className="bg-white/50 border border-white/50 rounded-3xl p-6 shadow-lg hover:scale-105 transition duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-2xl font-bold text-purple-700">
                  {item.hari}
                </h2>
                <span className="text-2xl">📚</span>
              </div>

              <div className="space-y-3">
                {item.pelajaran.map((mapel, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-2xl px-4 py-3 font-medium shadow-md"
                  >
                    {idx + 1}. {mapel}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center text-gray-700 text-sm">
          Dibuat dengan desain aesthetic pastel 💖
        </div>
      </div>
    </div>
  );
}
