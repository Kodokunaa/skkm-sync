import { Navbar } from "../../components/Navbar";
import { SectionTitle } from "../../components/SectionTitle";
import { CardItem } from "../../components/CardItem";

const presidents = [
  { name: "Leody Formento", year: "2026" },
  { name: "Philip Opena", year: "2025" },
  { name: "Leomel Formento", year: "2023" },
];

const directors = [
  { name: "Leomel Formento", year: "2026" },
  { name: "Gener Famorcan", year: "2025" },
  { name: "Bang Rovera", year: "2024" },
];

const bestCampers = [
  { name: "Charlie", year: "2025",},
  { name: "Apple", year: "2025" },
];

const bestTeams = [
  { name: "Team Ruby", year: "2025" },
];

function FameGrid({ title, entries }: { title: string; entries: Array<{ name: string; year: string }> }) {
  return (
    <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#111] p-5 shadow-md dark:shadow-lg transition-colors duration-300">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {entries.map((item) => (
          <CardItem key={`${title}-${item.name}`} title={item.name} subtitle={`${item.year}`} />
        ))}
      </div>
    </section>
  );
}

export default function HallOfFamePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[1100px] px-4 py-10 sm:px-6">
        <SectionTitle title="Hall of Fame" subtitle="Recognizing outstanding talent and leadership." />
        <div className="grid gap-6 lg:grid-cols-2">
          <FameGrid title="Presidents" entries={presidents} />
          <FameGrid title="Directors" entries={directors} />
          <FameGrid title="Best Campers" entries={bestCampers} />
          <FameGrid title="Best Teams" entries={bestTeams} />
        </div>
      </main>
    </div>
  );
}
