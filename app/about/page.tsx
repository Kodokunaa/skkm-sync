import { Navbar } from "../../components/Navbar";
import { SectionTitle } from "../../components/SectionTitle";
import { history, mission, vision } from "../../data/about";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[1000px] px-4 py-10 sm:px-6">
        <SectionTitle title="About Us" subtitle="Discover our story, vision, and mission." />

        <section className="mb-8 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#111] p-6 shadow-md dark:shadow-lg transition-colors duration-300">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">History</h3>
          <p className="mt-3 text-slate-700 dark:text-zinc-300">{history}</p>
        </section>

        <section className="mb-8 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#111] p-6 shadow-md dark:shadow-lg transition-colors duration-300">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Vision</h3>
          <p className="mt-3 text-slate-700 dark:text-zinc-300">{vision}</p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#111] p-6 shadow-md dark:shadow-lg transition-colors duration-300">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Mission</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700 dark:text-zinc-300">
            {mission.map((item) => (
              <li key={item} className="leading-relaxed">{item}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
