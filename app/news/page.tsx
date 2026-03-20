import { Navbar } from "../../components/Navbar";
import { SectionTitle } from "../../components/SectionTitle";
import { CardItem } from "../../components/CardItem";
import { news } from "../../data/news";

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[1000px] px-4 py-10 sm:px-6">
        <SectionTitle title="News" subtitle="Latest announcements and event recaps." />
        <div className="space-y-4">
          {news.map((item) => (
            <CardItem key={item.id} title={item.title} subtitle={item.date} description={item.summary} />
          ))}
        </div>
      </main>
    </div>
  );
}
