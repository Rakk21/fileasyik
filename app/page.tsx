"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

const photos = [
  "WhatsApp Image 2026-09-25 at 07.25.17 (1).jpeg",
  "WhatsApp Image 2026-09-25 at 07.25.17 (2).jpeg",
  "7.jpeg",
  "10.jpeg",
  "8.jpeg",
  "3.jpeg",
];

const wishes = [
  {
    title: "Aku berdoa untuk sehatmu",
    text: "Aku selalu berdoa agar kamu diberi tubuh yang sehat, hati yang tenang, dan tenaga untuk terus mengejar semua yang kamu impikan.",
  },
  {
    title: "Aku ingin kamu bahagia",
    text: "Aku ingin kamu selalu bertemu dengan orang-orang baik, cerita-cerita indah, dan alasan untuk tersenyum bahkan pada hari yang paling biasa.",
  },
  {
    title: "Aku ingin semua mimpimu tumbuh",
    text: "Aku ingin langkahmu selalu dipermudah, setiap mimpi perlahan menjadi nyata, dan kamu tidak pernah merasa sendirian saat berusaha.",
  },
];

const wishWall = [
  "Aku bersyukur punya kamu. Aku bersyukur karena di antara banyak orang dan banyak cerita, aku bisa mengenal kamu, melihat kamu tumbuh, dan memiliki kamu sebagai bagian dari hidupku.",
  "Aku berharap kamu selalu punya alasan untuk tersenyum, bahkan pada hari-hari yang terasa biasa. Aku ingin kamu tahu bahwa senyummu selalu punya cara untuk membuat hariku terasa lebih baik.",
  "Aku ingin setiap langkahmu dipermudah. Aku tahu kamu punya banyak mimpi, dan aku akan selalu berharap setiap mimpi itu perlahan menemukan jalannya.",
  "Aku selalu berdoa agar kesehatanmu baik, hatimu tenang, dan pikiranmu tidak terlalu keras pada dirimu sendiri. Aku ingin kamu selalu memperlakukan dirimu dengan lembut.",
  "Aku ingin kamu semakin berani menjadi dirimu sendiri. Jangan pernah meragukan betapa berharganya dirimu, karena bagiku kamu bukan cuma orang yang aku sayangi, tapi juga orang yang aku banggakan.",
  "Aku berharap tahun baru hidupmu membawa banyak cerita indah, pencapaian baru, dan kebahagiaan yang tidak terduga. Aku ingin melihat kamu sukses dan bahagia dengan caramu sendiri.",
  "Aku ingin kamu selalu punya tempat pulang yang hangat. Aku ingin menjadi salah satu tempat yang membuatmu merasa aman, didengar, dan tidak sendirian.",
  "Aku sayang kamu, dan aku berharap semua doa baik yang kamu bisikkan pelan-pelan menjadi nyata satu per satu. Aku akan selalu berdoa yang terbaik untukmu, hari ini dan setelahnya.",
];

export default function Home() {
  const [chapter, setChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [wishVisible, setWishVisible] = useState(false);
  const [candlesOut, setCandlesOut] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [openedWish, setOpenedWish] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const goTo = (nextChapter: number) => {
    setChapter(nextChapter);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleMusic = () => setIsPlaying((value) => !value);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf6] text-[#402b2b]">
      <audio ref={audioRef} loop preload="auto">
        <source
          src="/music/Nadhif Basalamah - bergema sampai selamanya (Stripped Version - Official Audio) - (192 Kbps).mp3"
          type="audio/mpeg"
        />
      </audio>

      <div className="fixed right-4 top-4 z-50">
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Jeda musik" : "Putar musik"}
          className="flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-3 text-sm font-semibold text-rose-600 shadow-lg backdrop-blur-md"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          <span className="hidden sm:inline">{isPlaying ? "Jeda musik" : "Putar musik"}</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {chapter === 0 && (
          <motion.section
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-screen items-center justify-center px-6 py-24"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#fbcfe8_0%,transparent_42%),linear-gradient(135deg,#fffaf6,#fdf2f8,#fff7ed)]" />
            <PageAtmosphere variant="intro" />
            <FloatingHeart className="left-[8%] top-[18%]" />
            <FloatingHeart className="bottom-[16%] right-[10%]" delay={1} />
            <FloatingSparkle className="right-[17%] top-[22%]" />
            <FloatingSparkle className="bottom-[24%] left-[14%]" delay={1.4} />
            <LoveOrbit className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-35" />

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, type: "spring", bounce: 0.25 }}
              className="relative z-10 max-w-3xl text-center"
            >
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 4, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-600 shadow-2xl shadow-pink-300"
              >
                <Heart fill="white" className="text-white" size={42} />
              </motion.div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.45em] text-rose-500">
                29 Desember 2026 · Hari istimewa
              </p>
              <h1 className="font-serif text-5xl leading-tight text-[#3f2929] sm:text-7xl md:text-8xl">
                Selamat ulang tahun,
                <span className="mt-3 block bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 bg-clip-text italic text-transparent">
                  Shelomita Azzahra
                </span>
              </h1>
              <p className="mt-8 text-lg leading-relaxed text-[#705454] sm:text-xl">
                Hari ini dunia menjadi lebih indah karena di tanggal ini,
                seseorang yang sangat berarti untukku lahir.
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => goTo(1)}
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-9 py-5 text-lg font-bold text-white shadow-xl shadow-pink-300"
              >
                <Sparkles size={22} />
                Buka kejutan ulang tahun
              </motion.button>
            </motion.div>
          </motion.section>
        )}

        {chapter === 1 && (
          <motion.section
            key="cake"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="relative flex min-h-screen items-center justify-center px-6 py-24"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#fce7f3_0%,transparent_48%),linear-gradient(to_bottom,#fffaf6,#fff1f2)]" />
            <PageAtmosphere variant="cake" />
            <div className="relative z-10 w-full max-w-4xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.45em] text-rose-500">
                Untuk sayangku yang berusia 19 tahun
              </p>
              <h2 className="mt-5 font-serif text-5xl leading-tight text-[#3f2929] sm:text-7xl">
                Satu kue, satu harapan,
                <span className="block italic text-rose-500">dan satu doa khusus untukmu.</span>
              </h2>

              <div className="mx-auto mt-14 max-w-lg">
                <div className="relative mx-auto h-[250px] w-[330px]">
                  <motion.div
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="absolute bottom-0 left-1/2 h-[94px] w-[280px] -translate-x-1/2 rounded-[50%_50%_18%_18%/28%_28%_12%_12%] bg-gradient-to-b from-pink-300 to-rose-400 shadow-2xl"
                  />
                  <div className="absolute bottom-[70px] left-1/2 h-[95px] w-[230px] -translate-x-1/2 rounded-[50%_50%_18%_18%/26%_26%_12%_12%] bg-gradient-to-b from-[#fff8f1] to-pink-100 shadow-lg" />
                  <div className="absolute bottom-[142px] left-1/2 h-[66px] w-[170px] -translate-x-1/2 rounded-[50%_50%_18%_18%/25%_25%_12%_12%] bg-gradient-to-b from-pink-200 to-pink-300 shadow-md" />
                  {[0, 1, 2].map((index) => (
                    <div key={index} className="absolute bottom-[190px] w-3" style={{ left: `${42 + index * 8}%` }}>
                      <div className="h-10 w-3 rounded-full bg-gradient-to-b from-amber-100 to-rose-400" />
                      <AnimatePresence>
                        {!candlesOut && (
                          <motion.div
                            animate={{ scale: [1, 1.2, 0.9], rotate: [-4, 5, -4] }}
                            transition={{ duration: 0.7, repeat: Infinity }}
                            className="absolute -top-7 left-1/2 h-8 w-6 -translate-x-1/2 rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-orange-500 to-yellow-200 shadow-[0_0_18px_#fbbf24]"
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-lg leading-relaxed text-[#705454]">
                  Tutup matamu sebentar, buat satu harapan yang paling kamu inginkan,
                  lalu tiup lilinnya.
                </p>
                <button
                  type="button"
                  onClick={() => setCandlesOut(true)}
                  className="mt-7 rounded-full border-2 border-rose-300 bg-white px-8 py-4 font-bold text-rose-600 shadow-lg"
                >
                  {candlesOut ? "Harapanmu sudah terbang ✨" : "Tiup lilinnya 🎂"}
                </button>
              </div>

              <AnimatePresence>
                {candlesOut && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-10 rounded-[2rem] border border-pink-100 bg-white/80 p-7 shadow-xl backdrop-blur"
                  >
                    <p className="font-serif text-2xl italic text-rose-600">
                      Semoga harapanmu sampai ke langit dan suatu hari menjadi nyata.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
              <Navigation current={1} goTo={goTo} />
            </div>
          </motion.section>
        )}

        {chapter === 2 && (
          <motion.section
            key="wishes"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen px-6 py-24"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#fff7ed] via-[#fff1f2] to-[#fdf2f8]" />
            <PageAtmosphere variant="wishes" />
            <div className="relative z-10 mx-auto max-w-6xl">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.45em] text-rose-500">Harapan terbaik dari aku</p>
                <h2 className="mt-5 font-serif text-5xl text-[#3f2929] sm:text-7xl">
                  Aku punya beberapa harapan
                  <span className="block italic text-rose-500">untuk tahun barumu.</span>
                </h2>
              </div>
              <div className="mt-16 grid gap-7 md:grid-cols-3">
                {wishes.map((wish, index) => (
                  <motion.div
                    key={wish.title}
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.18 }}
                    className="rounded-[2rem] border border-white bg-white/70 p-8 shadow-xl shadow-pink-100/50 backdrop-blur"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-600 text-white shadow-lg">
                      <Heart fill="currentColor" size={25} />
                    </div>
                    <h3 className="font-serif text-3xl text-[#4a3030]">{wish.title}</h3>
                    <p className="mt-4 leading-relaxed text-[#705454]">{wish.text}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-14 text-center">
                <button
                  type="button"
                  onClick={() => setWishVisible(true)}
                  className="rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-4 font-bold text-white shadow-xl"
                >
                  Buka doa terakhir
                </button>
                <AnimatePresence>
                  {wishVisible && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="mx-auto mt-8 max-w-3xl rounded-[2.5rem] border border-pink-100 bg-white p-8 shadow-2xl"
                    >
                      <p className="font-serif text-2xl leading-relaxed text-rose-600 sm:text-3xl">
                        “Aku ingin kamu selalu percaya pada dirimu, selalu punya tempat pulang
                        yang hangat, dan selalu merasa dicintai apa pun keadaanmu. Aku akan
                        selalu berdoa agar kamu bahagia dan tidak pernah merasa sendirian.”
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Navigation current={2} goTo={goTo} />
            </div>
          </motion.section>
        )}

        {chapter === 3 && (
          <motion.section
            key="photos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen overflow-hidden bg-[#120d10] px-6 py-24 text-white"
          >
            <PageAtmosphere variant="photos" />
            <div className="mx-auto max-w-6xl">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.45em] text-pink-300">
                  Potret kebahagiaanmu
                </p>
                <h2 className="mt-5 font-serif text-5xl leading-tight sm:text-7xl">
                  Setiap senyummu
                  <span className="block italic text-pink-300">adalah hadiah untukku.</span>
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
                  Aku ingin mengingatmu dalam banyak momen: saat kamu tertawa,
                  saat kamu diam, saat kamu bahagia, dan saat kamu menjadi dirimu sendiri.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7">
                {photos.map((photo, index) => (
                  <motion.button
                    key={photo}
                    type="button"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    onClick={() => setSelectedPhoto(index)}
                    className="group relative aspect-square overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 shadow-2xl"
                  >
                    <Image
                      src={`/photos/${photo}`}
                      alt={`Momen kebahagiaan ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-4 left-0 right-0 text-center text-sm font-medium text-white/80">
                      Momen #{index + 1}
                    </div>
                  </motion.button>
                ))}
              </div>
              <Navigation current={3} goTo={goTo} dark />
            </div>
          </motion.section>
        )}

        {chapter === 4 && (
          <motion.section
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-screen items-center justify-center px-6 py-24"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#fbcfe8_0%,transparent_38%),linear-gradient(135deg,#fffaf6,#fdf2f8,#fff7ed)]" />
            <PageAtmosphere variant="letter" />
            <FloatingHeart className="left-[8%] top-[14%]" />
            <FloatingHeart className="bottom-[12%] right-[8%]" delay={1} />
            <div className="relative z-10 w-full max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.45em] text-rose-500">
                Surat kecil untuk ulang tahunmu
              </p>
              <h2 className="mt-5 font-serif text-5xl text-[#3f2929] sm:text-7xl">
                Ada satu hal yang ingin aku bilang.
              </h2>

              {!letterOpen ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04, y: -5 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setLetterOpen(true)}
                  className="mx-auto mt-14 block w-full max-w-md rounded-[2.5rem] border border-pink-100 bg-white p-10 shadow-2xl"
                >
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-600 shadow-xl">
                    <Heart fill="white" className="text-white" size={43} />
                  </div>
                  <p className="mt-7 font-serif text-3xl text-[#4a3030]">Untuk Sayangku</p>
                  <p className="mt-3 text-rose-500">Klik untuk membuka surat ❤️</p>
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 35, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.22 }}
                  className="mt-12 rounded-[2.5rem] border border-white bg-[#fffdf9] p-8 text-left shadow-2xl sm:p-12"
                >
                  <div className="space-y-6 font-serif text-lg leading-relaxed text-[#594040] sm:text-xl">
                    <p>Sayangku,</p>
                    <p>
                      Selamat ulang tahun. Hari ini aku berharap kamu merasa
                      dihargai, dicintai, dan dipeluk oleh semua kebahagiaan
                      yang pantas kamu dapatkan.
                    </p>
                    <p>
                      Terima kasih sudah menjadi dirimu sendiri. Terima kasih
                      sudah bertahan, tumbuh, dan terus mencoba meski tidak
                      semua hari mudah. Kamu tidak harus sempurna untuk layak
                      dicintai. Kamu sudah cukup, tepat seperti kamu.
                    </p>
                    <p>
                      Di usia 19 tahun ini, aku berharap kamu semakin berani
                      memilih jalanmu, semakin percaya pada kemampuanmu, dan
                      semakin lembut pada dirimu sendiri.
                    </p>
                    <p className="text-center text-3xl font-bold italic text-rose-500">
                      Semoga semua hal baik selalu menemukanmu.
                    </p>
                    <p>
                      Aku mungkin tidak bisa selalu ada di setiap saat,
                      tetapi aku selalu ingin menjadi bagian dari cerita
                      bahagia yang kamu tulis.
                    </p>
                    <p className="pt-3 text-2xl font-bold text-rose-600">
                      Selamat ulang tahun, Sayangku. Aku sayang kamu. ❤️
                    </p>
                  </div>
                  <div className="mt-10 flex flex-wrap justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => goTo(0)}
                      className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-7 py-4 font-bold text-rose-600"
                    >
                      Baca ulang
                    </button>
                    <button
                      type="button"
                      onClick={() => setLetterOpen(false)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-7 py-4 font-bold text-white"
                    >
                      Tutup surat
                    </button>
                  </div>
                </motion.div>
              )}
              {!letterOpen && <Navigation current={4} goTo={goTo} />}
            </div>
          </motion.section>
        )}

        {chapter === 5 && (
          <motion.section
            key="special-day"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 sm:px-6"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#fbcfe8_0%,transparent_42%),linear-gradient(135deg,#190d15,#3a152c,#6d2247)]" />
            <PageAtmosphere variant="special" />
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:24px_24px]" />
            <LoveOrbit className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0 }}
                animate={{ opacity: [0, 0.8, 0], y: -420, scale: [0, 1, 0.5] }}
                transition={{ duration: 4.5, delay: index * 0.55, repeat: Infinity }}
                className="absolute bottom-[-20px] text-pink-300"
                style={{ left: `${8 + index * 12}%` }}
              >
                <Heart fill="currentColor" size={18 + (index % 3) * 8} />
              </motion.div>
            ))}
            <div className="relative z-10 w-full max-w-4xl text-center text-white">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-bold uppercase tracking-[0.45em] text-pink-200 sm:text-sm"
              >
                Hari paling spesial
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, type: "spring", bounce: 0.25 }}
                className="mt-6 font-serif text-5xl leading-tight sm:text-7xl md:text-8xl"
              >
                29 Desember
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, type: "spring", bounce: 0.5 }}
                className="mx-auto mt-8 flex h-28 w-28 items-center justify-center rounded-full border border-pink-200/40 bg-pink-400/20 shadow-[0_0_60px_rgba(244,114,182,0.35)] backdrop-blur"
              >
                <Heart fill="currentColor" className="text-pink-200" size={54} />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                className="mx-auto mt-9 max-w-2xl text-lg leading-relaxed text-pink-100/80 sm:text-xl"
              >
                Hari ini bukan hanya tanggal biasa. Hari ini adalah hari ketika
                seseorang yang sangat aku sayangi lahir dan membuat dunia menjadi
                lebih hangat.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 font-serif text-2xl italic text-pink-200 sm:text-4xl"
              >
                Hari istimewa untuk Sayangku, selalu.
              </motion.p>
              <Navigation current={5} goTo={goTo} dark />
            </div>
          </motion.section>
        )}

        {chapter === 6 && (
          <motion.section
            key="wish-wall"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative min-h-screen px-5 py-24 sm:px-6"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#fbcfe8_0%,transparent_35%),linear-gradient(to_bottom,#fffaf6,#fdf2f8,#fff7ed)]" />
            <PageAtmosphere variant="wall" />
            <div className="relative z-10 mx-auto max-w-6xl">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.45em] text-rose-500">
                  Ucapan dari aku
                </p>
                <h2 className="mt-5 font-serif text-5xl leading-tight text-[#3f2929] sm:text-7xl">
                  Banyak kata tulus,
                  <span className="block italic text-rose-500">semua untukmu.</span>
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#705454]">
                  Klik setiap hati untuk membuka satu ucapan dari aku.
                  Setiap kata ini aku tulis karena aku benar-benar ingin yang terbaik untukmu.
                </p>
              </div>
              <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
                {wishWall.map((wish, index) => (
                  <motion.button
                    key={wish}
                    type="button"
                    initial={{ opacity: 0, y: 35, rotate: index % 2 ? 2 : -2 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ delay: index * 0.08, type: "spring", bounce: 0.25 }}
                    whileHover={{ y: -8, scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setOpenedWish(index)}
                    className="group flex aspect-square flex-col items-center justify-center rounded-[1.6rem] border border-pink-100 bg-white/75 p-4 text-center shadow-xl shadow-pink-100/50 backdrop-blur sm:rounded-[2rem] sm:p-6"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.12, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.12 }}
                    >
                      <Heart fill="currentColor" className="text-rose-400" size={38} />
                    </motion.div>
                    <p className="mt-4 font-serif text-lg text-[#4a3030] sm:text-xl">
                      Ucapan dari aku #{index + 1}
                    </p>
                    <p className="mt-2 text-xs text-rose-400 sm:text-sm">Tap untuk buka</p>
                  </motion.button>
                ))}
              </div>
              <Navigation current={6} goTo={goTo} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {openedWish !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenedWish(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#28101f]/80 p-5 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.84, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.84 }}
              transition={{ type: "spring", bounce: 0.24 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-xl rounded-[2.5rem] border border-pink-100 bg-[#fffdf9] p-8 text-center shadow-2xl sm:p-12"
            >
              <motion.div
                animate={{ scale: [1, 1.16, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-600 shadow-xl"
              >
                <Heart fill="white" className="text-white" size={36} />
              </motion.div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.35em] text-rose-400">
                Dari aku, untuk kamu · Ucapan #{openedWish + 1}
              </p>
              <p className="mt-5 font-serif text-2xl leading-relaxed text-[#4a3030] sm:text-3xl">
                “{wishWall[openedWish]}”
              </p>
              <button
                type="button"
                onClick={() => setOpenedWish(null)}
                className="mt-8 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-8 py-4 font-bold text-white shadow-xl"
              >
                Simpan di hati ❤️
              </button>
            </motion.div>
          </motion.div>
        )}

        {selectedPhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white p-2">
                <Image
                  src={`/photos/${photos[selectedPhoto]}`}
                  alt={`Momen kebahagiaan ${selectedPhoto + 1}`}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <button
                type="button"
                aria-label="Foto sebelumnya"
                onClick={() =>
                  setSelectedPhoto((selectedPhoto - 1 + photos.length) % photos.length)
                }
                className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-rose-600 shadow-xl md:-left-16"
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                aria-label="Foto berikutnya"
                onClick={() => setSelectedPhoto((selectedPhoto + 1) % photos.length)}
                className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-rose-600 shadow-xl md:-right-16"
              >
                <ChevronRight />
              </button>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute -right-2 -top-12 rounded-full bg-white px-5 py-2 font-bold text-rose-600"
              >
                Tutup
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function Navigation({
  current,
  goTo,
  dark = false,
}: {
  current: number;
  goTo: (chapter: number) => void;
  dark?: boolean;
}) {
  return (
    <div className="mt-14 flex flex-wrap justify-center gap-4">
      {current > 0 && (
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          className={`inline-flex items-center gap-2 rounded-full px-7 py-4 font-bold ${
            dark
              ? "border border-white/20 bg-white/5 text-white"
              : "border border-rose-200 bg-white text-rose-600"
          }`}
        >
          <ChevronLeft size={19} />
          Kembali
        </button>
      )}
      {current < 6 && (
        <button
          type="button"
          onClick={() => goTo(current + 1)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-7 py-4 font-bold text-white shadow-xl"
        >
          {current === 3
            ? "Buka surat terakhir"
            : current === 4
              ? "Hari spesial"
              : current === 5
                ? "Ucapan ulang tahun"
                : "Lanjut"}
          <ChevronRight size={19} />
        </button>
      )}
    </div>
  );
}

function FloatingHeart({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      animate={{ y: [0, -20, 0], rotate: [0, 8, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, delay }}
      className={`absolute text-pink-300/60 ${className}`}
    >
      <Heart fill="currentColor" size={34} />
    </motion.div>
  );
}

function FloatingSparkle({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.25, 0.8, 0.25] }}
      transition={{ duration: 3.2, repeat: Infinity, delay }}
      className={`absolute text-amber-400 ${className}`}
    >
      <Sparkles size={28} />
    </motion.div>
  );
}

function LoveOrbit({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none h-72 w-72 ${className}`}>
      {Array.from({ length: 10 }).map((_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        const x = Math.cos(angle) * 132;
        const y = Math.sin(angle) * 132;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
            animate={{
              opacity: [0.25, 0.85, 0.25],
              x: [0, x, x * 0.82],
              y: [0, y, y * 0.82],
              scale: [0, 1, 0.75],
              rotate: [0, 20, -20, 0],
            }}
            transition={{
              duration: 4.5,
              delay: index * 0.12,
              repeat: Infinity,
              repeatType: "loop",
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-300"
          >
            <Heart fill="currentColor" size={13 + (index % 3) * 5} />
          </motion.div>
        );
      })}
      <motion.div
        animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <Heart fill="currentColor" className="text-pink-300" size={58} />
      </motion.div>
    </div>
  );
}

type AtmosphereVariant =
  | "intro"
  | "cake"
  | "wishes"
  | "photos"
  | "letter"
  | "special"
  | "wall";

function PageAtmosphere({ variant }: { variant: AtmosphereVariant }) {
  const count =
    variant === "intro" || variant === "letter"
      ? 18
      : variant === "photos"
        ? 6
        : 14;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, index) => {
        const left = (index * 37 + 6) % 96;
        const top = (index * 29 + 7) % 92;
        const delay = (index % 7) * 0.25;

        if (variant === "photos") {
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 0.16, 0], scaleX: [0, 1, 0.2] }}
              transition={{ duration: 5.5, delay: index * 0.55, repeat: Infinity }}
              className="absolute h-px w-[55vw] bg-gradient-to-r from-transparent via-pink-200 to-transparent"
              style={{ left: `${(index * 19) % 70}%`, top: `${12 + index * 13}%` }}
            />
          );
        }

        if (variant === "cake") {
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -80, x: 0, rotate: 0 }}
              animate={{
                opacity: [0, 0.75, 0],
                y: [0, 620],
                x: [0, index % 2 ? 35 : -35, 0],
                rotate: [0, 180, 340],
              }}
              transition={{ duration: 7 + (index % 4), delay, repeat: Infinity }}
              className="absolute top-[-80px] h-4 w-3 rounded-[80%_20%_80%_20%] bg-pink-300/70"
              style={{ left: `${left}%` }}
            />
          );
        }

        if (variant === "letter") {
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 0.8, 0],
                scale: [0, 1, 0.4],
                y: [0, -55 - (index % 4) * 16],
                x: [0, index % 2 ? 18 : -18, 0],
              }}
              transition={{ duration: 4 + (index % 3), delay, repeat: Infinity }}
              className="absolute h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_#fbbf24]"
              style={{ left: `${left}%`, top: `${top}%` }}
            />
          );
        }

        if (variant === "intro") {
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 0.9, 0],
                scale: [0, 1.2, 0],
                rotate: [0, 90, 180],
              }}
              transition={{ duration: 3.2 + (index % 4), delay, repeat: Infinity }}
              className="absolute text-amber-300"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <Sparkles size={8 + (index % 3) * 4} />
            </motion.div>
          );
        }

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30, scale: 0.5 }}
            animate={{
              opacity: [0, 0.65, 0],
              y: [30, -90 - (index % 4) * 18],
              x: [0, index % 2 ? 35 : -35, 0],
              scale: [0.5, 1, 0.7],
              rotate: [0, 18, -18, 0],
            }}
            transition={{ duration: 5 + (index % 4), delay, repeat: Infinity }}
            className={`absolute ${
              variant === "wishes"
                ? "text-pink-300"
                : variant === "special"
                  ? "text-pink-200"
                  : "text-rose-300"
            }`}
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <Heart fill="currentColor" size={10 + (index % 4) * 4} />
          </motion.div>
        );
      })}
    </div>
  );
}
