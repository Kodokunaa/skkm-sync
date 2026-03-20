import { CardItem } from "../components/CardItem";
import { SectionTitle } from "../components/SectionTitle";
import { Navbar } from "../components/Navbar";
import { events } from "../data/events";

const featuredVideos = [
  { id: "v1", title: "Night Ops XI Trailer", src: "https://www.youtube.com/embed/1a2b3c4d5e", description: "Epic preview for the biggest seasonal showmatch." },
  { id: "v2", title: "Top Plays Round 1", src: "https://www.youtube.com/embed/6f7g8h9i0j", description: "Most insane highlights from our latest tournament." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6">
        <section className="mb-12 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#0e0e0e] p-8 shadow-[0_0_40px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_40px_-20px_rgba(0,0,0,0.8)] transition-colors duration-300">
          <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl">SKKM Sync</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700 dark:text-zinc-300">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Esse ipsum iusto, nemo minima corrupti quia aliquid doloremque obcaecati doloribus pariatur quae suscipit voluptatum sed praesentium sint earum, rerum iure cum voluptate. Atque necessitatibus obcaecati, soluta dignissimos doloremque aspernatur recusandae possimus culpa, officia, debitis dolorum error quas minima commodi voluptatem iste.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#featured-events" className="rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-indigo-400">
              Explore Events
            </a>
            <a href="#featured-videos" className="rounded-xl bg-slate-300 dark:bg-zinc-700 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100 transition hover:bg-slate-400 dark:hover:bg-zinc-600">
              Watch Videos
            </a>
          </div>
        </section>

        <section id="featured-events" className="mb-10">
          <SectionTitle title="Featured Events" subtitle="Watch upcoming and ongoing events at a glance." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 3).map((event) => (
              <CardItem
                key={event.id}
                image={event.image}
                title={event.title}
                subtitle={event.date}
                description={event.description}
                badge={event.status}
              />
            ))}
          </div>
        </section>

        <section id="featured-videos" className="mb-10">
          <SectionTitle title="Featured Videos" subtitle="Get the best moments from our latest competitions." />
          <div className="grid gap-6 md:grid-cols-2">
            {featuredVideos.map((video) => (
              <article key={video.id} className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-[#111] p-4 shadow-lg dark:shadow-lg transition hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.75)]">
                <div className="ratio-video mb-3 overflow-hidden rounded-xl bg-slate-200 dark:bg-black">
                  <iframe
                    className="h-48 w-full transition duration-300 ease-in-out hover:scale-105"
                    src={video.src}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{video.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-zinc-300">{video.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

