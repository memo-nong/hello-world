export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <main className="flex flex-col items-center gap-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 text-4xl backdrop-blur">
          💼
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-white">
          BagIdea Office
        </h1>
        <p className="text-xl text-slate-300">
          Hello World — Our first project, built by the AI team
        </p>
        <div className="mt-4 rounded-full border border-slate-600 px-6 py-2 text-sm text-slate-400">
          Next.js + TypeScript + Tailwind CSS
        </div>
      </main>
    </div>
  );
}
