import { Navbar } from "../../components/Navbar";
import { SectionTitle } from "../../components/SectionTitle";
import { CardItem } from "../../components/CardItem";
import { committees, director, officers } from "../../data/people";

export default function PeoplePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[1100px] px-4 py-10 sm:px-6">
        <SectionTitle title="Our Team" subtitle="Meet the people powering the organization." />

        <section className="mb-10">
          <h3 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">Director</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <CardItem image={director.image} title={director.name} subtitle={director.role} />
          </div>
        </section>

        <section className="mb-10">
          <h3 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">Officers</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {officers.map((item) => (
              <CardItem key={item.name} image={item.image} title={item.name} subtitle={item.role} />
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">Committees</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {committees.map((item) => (
              <CardItem key={item.name} image={item.image} title={item.name} subtitle={item.role} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
