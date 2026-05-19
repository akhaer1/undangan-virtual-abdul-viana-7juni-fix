'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

interface Wish {
  id: number;
  name: string;
  presence: string;
  message: string;
  time: string;
}

function InvitationContent() {
  const searchParams = useSearchParams();
  const guestParam = searchParams.get('to');
  const guestName = guestParam
    ? decodeURIComponent(guestParam)
    : 'Tamu Undangan';

  const weddingDate = new Date('2026-06-07T10:00:00');

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [wishes, setWishes] = useState<Wish[]>([
    {
      id: 1,
      name: 'Budi Santoso',
      presence: 'Hadir',
      message:
        'Selamat ya Abdul & Viana! Semoga acaranya lancar sampai hari H dan menjadi keluarga yang sakinah, mawaddah, warahmah. Amin!',
      time: '2 jam yang lalu',
    },
    {
      id: 2,
      name: 'Siti Rahma',
      presence: 'Sangat Ingin Hadir',
      message:
        "Barakallahulakum wa baaraka 'alaikum wa jama'a bainakuma fii khair. Selamat menempuh hidup baru kalian berdua!",
      time: '5 jam yang lalu',
    },
  ]);
  const [formName, setFormName] = useState('');
  const [formPresence, setFormPresence] = useState('Hadir');
  const [formMessage, setFormMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = weddingDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopyNoRek = () => {
    navigator.clipboard.writeText('8010359881');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopySubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formMessage.trim()) return;

    const newWish: Wish = {
      id: Date.now(),
      name: formName,
      presence: formPresence,
      message: formMessage,
      time: 'Baru saja',
    };

    setWishes([newWish, ...wishes]);
    setFormName('');
    setFormMessage('');
  };

  return (
    <div className="bg-neutral-950 text-white font-sans scroll-smooth">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        >
          <source
            src="https://www.w3schools.com/howto/rain.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-neutral-950"></div>

        <div className="relative z-10 max-w-4xl">
          <div className="mb-8 inline-block bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full">
            <p className="text-xs tracking-widest text-neutral-300 uppercase">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <h2 className="text-xl font-semibold mt-1 text-amber-200">
              {guestName}
            </h2>
          </div>

          <p className="tracking-[0.4em] text-xs mb-4 text-amber-200/80 font-light uppercase">
            Undangan Ngunduh Mantu
          </p>
          <h1 className="text-5xl md:text-7xl font-serif font-extrabold tracking-wide mb-2 bg-gradient-to-r from-white via-amber-100 to-white bg-clip-text text-transparent">
            Abdul Khaer
          </h1>
          <p className="text-2xl md:text-3xl font-serif italic my-2 text-amber-200">
            &
          </p>
          <h1 className="text-5xl md:text-7xl font-serif font-extrabold tracking-wide mb-8 bg-gradient-to-r from-white via-amber-100 to-white bg-clip-text text-transparent">
            Viana Anesianti Dewi
          </h1>

          <p className="text-md md:text-xl text-neutral-300 tracking-widest mb-10 uppercase border-y border-white/20 py-2 inline-block px-6">
            Minggu, 7 Juni 2026
          </p>

          {/* COUNTDOWN */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-4 min-w-[80px] md:min-w-[100px] shadow-xl"
              >
                <p className="text-3xl md:text-4xl font-bold text-amber-200">
                  {String(item.value).padStart(2, '0')}
                </p>
                <span className="text-xs uppercase tracking-wider text-neutral-400">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#mempelai"
            className="inline-block px-8 py-3 rounded-full bg-amber-200 text-neutral-900 font-semibold tracking-wider hover:bg-amber-300 transition-all shadow-lg shadow-amber-200/20"
          >
            👇 Buka Undangan
          </a>
        </div>
      </section>

      {/* 2. QUOTE SECTION */}
      <section className="py-20 px-6 text-center max-w-3xl mx-auto border-t border-white/5">
        <p className="italic text-neutral-400 leading-relaxed text-sm md:text-base">
          "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan
          pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung
          dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa
          kasih dan sayang."
        </p>
        <p className="text-amber-200 font-semibold mt-4 text-sm tracking-wide">
          - Ar-Rum: 21 -
        </p>
      </section>

      {/* 3. MEMPELAI SECTION */}
      <section id="mempelai" className="py-20 px-6 bg-neutral-900/50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-serif text-amber-200 mb-4">
            Mempelai Pernikahan
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto mb-12 text-sm">
            Maha Suci Allah yang telah menciptakan makhluk-Nya
            berpasang-pasangan. Dengan memohon rahmat-Mu, kami bermaksud
            melangsungkan resepsi Ngunduh Mantu putra-putri kami:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-6 items-center">
            <div className="p-8 rounded-3xl bg-neutral-900 border border-white/5 shadow-xl">
              <div className="w-28 h-28 bg-neutral-800 rounded-full mx-auto mb-6 border-2 border-amber-200/50 flex items-center justify-center text-4xl">
                🤵🏻‍♂️
              </div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2">
                Abdul Khaer
              </h3>
              <p className="text-xs text-neutral-400 mb-4">Putra dari:</p>
              <p className="text-sm font-medium text-neutral-300">
                Bpk. Saudih H. Jaman
              </p>
              <p className="text-sm text-neutral-400">& Ibu Ijah Khadijah</p>
            </div>

            <div className="p-8 rounded-3xl bg-neutral-900 border border-white/5 shadow-xl">
              <div className="w-28 h-28 bg-neutral-800 rounded-full mx-auto mb-6 border-2 border-amber-200/50 flex items-center justify-center text-4xl">
                👰🏻‍♀️
              </div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2">
                Viana Anesianti Dewi
              </h3>
              <p className="text-xs text-neutral-400 mb-4">Putri dari:</p>
              <p className="text-sm font-medium text-neutral-300">
                Bpk. Agus Setiawan
              </p>
              <p className="text-sm text-neutral-400">& Ibu Nurmiati</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. RIWAYAT AKAD NIKAH */}
      <section className="py-16 px-6 max-w-3xl mx-auto text-center border-t border-white/5">
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-amber-200/20 p-8 rounded-3xl shadow-xl">
          <div className="text-2xl mb-3">🤍</div>
          <h3 className="text-xl font-bold font-serif text-amber-200 mb-2">
            Akad Nikah Telah Dilaksanakan
          </h3>
          <p className="text-sm text-neutral-300 mb-4">
            Alhamdulillah, dengan memohon rahmat dan ridho Allah SWT, prosesi
            akad nikah kami telah berlangsung dengan khidmat pada:
          </p>
          <div className="py-3 px-6 bg-white/5 rounded-2xl inline-block text-sm font-semibold tracking-wider text-white mb-4">
            📅 Sabtu, 31 Januari 2026
          </div>
          <p className="text-xs text-neutral-400 uppercase tracking-widest mb-1">
            📍 Lokasi:
          </p>
          <p className="text-sm font-medium text-amber-100">
            Resto Rimba Alam Kademangan
          </p>
          <p className="text-xs text-neutral-400 mb-4">
            Kota Tangerang Selatan
          </p>
        </div>
      </section>

      {/* 5. ACARA NGUNDUH MANTU (RESEPSI) */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif text-amber-200 mb-2">
            Resepsi Ngunduh Mantu
          </h2>
          <p className="text-neutral-400 text-sm">
            Undangan kehormatan di Kediaman Mempelai Pria
          </p>
        </div>

        <div className="bg-neutral-900 border border-white/10 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <div className="text-4xl mb-4">✨</div>
          <h3 className="text-2xl font-bold font-serif text-amber-200 mb-4">
            Waktu Pelaksanaan
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center text-center divide-y md:divide-y-0 md:divide-x divide-white/10 bg-white/5 p-6 rounded-2xl mb-8">
            <div className="pb-4 md:pb-0">
              <p className="text-xs uppercase text-neutral-400 tracking-wider mb-1">
                Hari & Tanggal
              </p>
              <p className="text-lg font-semibold text-white">
                Minggu, 7 Juni 2026
              </p>
            </div>
            <div className="pt-4 md:pt-0">
              <p className="text-xs uppercase text-neutral-400 tracking-wider mb-1">
                Pukul
              </p>
              <p className="text-lg font-semibold text-white">
                10.00 WIB s/d Selesai
              </p>
            </div>
          </div>

          <h3 className="text-xl font-bold font-serif text-amber-200 mb-2">
            📍 Tempat & Lokasi
          </h3>
          <p className="text-sm md:text-md font-medium text-white max-w-xl mx-auto mb-6 leading-relaxed">
            Jl. Raya Puspitek Pondok benda Gg H.djaman Rt 01/04 Kel Buaran, Kec
            Serpong, Kota Tangerang Selatan
          </p>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-amber-200 text-neutral-900 font-semibold text-sm transition-all hover:bg-amber-300 hover:scale-105 shadow-lg shadow-amber-200/10"
          >
            🗺️ Buka Google Maps
          </a>
        </div>
      </section>

      {/* 6. PREWEDDING GALLERY SECTION (SUDAH DIUPGRADE JADI 7 FOTO DENGAN FORMAT SPASI) */}
      <section className="py-20 px-6 bg-neutral-900/30 border-t border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-serif text-amber-200 mb-2">
            Momen Bahagia
          </h2>
          <p className="text-neutral-400 text-sm mb-12">
            Kisah cinta kami dalam bingkai prewedding
          </p>

          {/* Pengaturan Susunan Grid Kotak-Kotak */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* FOTO 1 */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800 border border-white/10 group shadow-lg">
              <img
                src="/foto%201.jpg"
                alt="Prewedding 1"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* FOTO 2 */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800 border border-white/10 group shadow-lg">
              <img
                src="/foto%202.jpg"
                alt="Prewedding 2"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* FOTO 3 */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800 border border-white/10 group shadow-lg">
              <img
                src="/foto%203.jpg"
                alt="Prewedding 3"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* FOTO 4 */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800 border border-white/10 group shadow-lg">
              <img
                src="/foto%204.jpg"
                alt="Prewedding 4"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* FOTO 5 */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800 border border-white/10 group shadow-lg">
              <img
                src="/foto%205.jpg"
                alt="Prewedding 5"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* FOTO 6 */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800 border border-white/10 group shadow-lg">
              <img
                src="/foto%206.jpg"
                alt="Prewedding 6"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* FOTO 7 */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-800 border border-white/10 group shadow-lg">
              <img
                src="/foto%207.jpg"
                alt="Prewedding 7"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. WEDDING WISHES SECTION */}
      <section className="py-20 px-6 border-t border-white/5 bg-neutral-900/20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-4xl mb-3">✍️</div>
            <h2 className="text-3xl font-serif text-amber-200 mb-2">
              Wedding Wishes
            </h2>
            <p className="text-neutral-400 text-sm">
              Berikan ucapan selamat, doa restu, serta konfirmasi kehadiran Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <form
              onSubmit={handleCopySubmitWish}
              className="md:col-span-2 bg-neutral-900 border border-white/10 p-6 rounded-2xl h-fit shadow-xl"
            >
              <h3 className="text-md font-semibold text-amber-100 mb-4">
                Kirim Ucapan
              </h3>

              <div className="mb-4">
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1 font-medium">
                  Nama Anda
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Andi Wijaya"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-200 text-white"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1 font-medium">
                  Konfirmasi Kehadiran
                </label>
                <select
                  value={formPresence}
                  onChange={(e) => setFormPresence(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-200 text-white"
                >
                  <option value="Hadir">Hadir</option>
                  <option value="Sangat Ingin Hadir">Sangat Ingin Hadir</option>
                  <option value="Berhalangan">Berhalangan Hadir</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1 font-medium">
                  Pesan / Doa Restu
                </label>
                <textarea
                  rows={4}
                  placeholder="Tulis ucapan indah & doa restu di sini..."
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  className="w-full bg-neutral-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-200 text-white resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-200 text-neutral-900 font-semibold text-sm hover:bg-amber-300 transition-colors shadow-lg shadow-amber-200/10"
              >
                🕊️ Kirim Ucapan
              </button>
            </form>

            <div className="md:col-span-3 bg-neutral-900/50 border border-white/5 p-6 rounded-2xl max-h-[480px] overflow-y-auto space-y-4 custom-scrollbar">
              <h3 className="text-sm font-semibold text-neutral-400 border-b border-white/5 pb-2">
                Daftar Ucapan ({wishes.length})
              </h3>

              {wishes.map((wish) => (
                <div
                  key={wish.id}
                  className="bg-neutral-900/80 border border-white/5 p-4 rounded-xl shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">
                        {wish.name}
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          wish.presence === 'Hadir'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : wish.presence === 'Sangat Ingin Hadir'
                            ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {wish.presence}
                      </span>
                    </div>
                    <span className="text-[10px] text-neutral-500 font-mono">
                      {wish.time}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed font-light">
                    {wish.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <section className="py-12 bg-neutral-950 text-center border-t border-white/5 text-xs text-neutral-500 tracking-widest">
        <p>THANK YOU</p>
        <p className="mt-2 text-amber-200/50">ABDUL & VIANA © 2026</p>
      </section>
    </div>
  );
}

export default function WeddingInvitation() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center text-white">
          Loading...
        </div>
      }
    >
      <InvitationContent />
    </Suspense>
  );
}
