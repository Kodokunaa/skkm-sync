import { Navbar } from "../../components/Navbar";
import { SectionTitle } from "../../components/SectionTitle";

const videoList = [
  { id: "v1", title: "2026 Night Ops Highlights", embed: "https://www.youtube.com/embed/OgkXnjBqXX4" },
  { id: "v2", title: "Behind the Scenes: Team Prep", embed: "https://www.youtube.com/embed/eU4d7n2QMlw" },
  { id: "v3", title: "Strategy Breakdown: Finals", embed: "https://www.youtube.com/embed/5yT2q7d5FsI" },
];

export default function VideosPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[1100px] px-4 py-10 sm:px-6">
        <SectionTitle title="Videos" subtitle="Watch featured match footage and interviews." />
        <div className="grid gap-6 md:grid-cols-2">
          {videoList.map((video) => (
            <article key={video.id} className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-[#111] p-4 shadow-md dark:shadow-lg transition hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)]">
              <div className="relative overflow-hidden rounded-xl bg-slate-200 dark:bg-black pt-[56.25%]">
                <iframe
                  className="absolute left-0 top-0 h-full w-full"
                  src={video.embed}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{video.title}</h3>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
