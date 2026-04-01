import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-[#061c06] text-white selection:bg-emerald-500/30 overflow-hidden relative font-sans">
      {/* Background Glows (Green theme) */}
      <div className="absolute top-0 -left-1/4 w-[80vw] h-[80vh] bg-emerald-600/10 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 -right-1/4 w-[80vw] h-[80vh] bg-lime-600/10 blur-[150px] rounded-full" />

      <main className="z-10 flex flex-col items-center gap-8 opacity-100 transition-all duration-1000 transform translate-y-0">
        <div className="flex items-center gap-4 group">
          <div className="w-12 h-12 bg-white flex items-center justify-center rounded-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            <Image
              src="/next.svg"
              alt="Next.js logo"
              width={24}
              height={24}
              className="dark:invert"
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <h1 className="text-7xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-emerald-100 to-emerald-700 drop-shadow-2xl text-center">
            สวัดดีชาวโลก
          </h1>
          <p className="text-emerald-400/80 text-lg md:text-xl font-medium tracking-tight decoration-emerald-500/50 underline underline-offset-8">
            เริ่มต้นการเดินทางในโลกสีเขียวของคุณที่นี่
          </p>
        </div>

        <div className="flex flex-row gap-4 mt-8">
          <a
            href="https://nextjs.org/docs"
            className="px-8 py-4 bg-emerald-500 text-neutral-950 font-bold rounded-full hover:bg-emerald-400 transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(16,185,129,0.2)] active:scale-95"
          >
            เอกสารประกอบ
          </a>
          <a
            href="https://github.com/vercel/next.js/tree/canary/examples"
            className="px-8 py-4 bg-transparent border border-emerald-500/30 text-emerald-400 font-bold rounded-full hover:bg-emerald-500/10 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            ตัวอย่างโค้ด
          </a>
        </div>
      </main>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
    </div>
  );
}
