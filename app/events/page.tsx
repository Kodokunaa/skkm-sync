import { Navbar } from "../../components/Navbar";
import { SectionTitle } from "../../components/SectionTitle";
import { CardItem } from "../../components/CardItem";
import { events } from "../../data/events";

const statusGroups = {
  Upcoming: events.filter((item) => item.status === "Upcoming"),
  Ongoing: events.filter((item) => item.status === "Ongoing"),
  Completed: events.filter((item) => item.status === "Completed"),
};

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[1100px] px-4 py-10 sm:px-6">
        <SectionTitle title="Events" subtitle="Track upcoming, ongoing, and completed tournaments." />

        {Object.entries(statusGroups).map(([status, eventsForStatus]) => (
          <section key={status} className="mb-8">
            <h3 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">{status}</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {eventsForStatus.map((event) => (
                <CardItem key={event.id} image={event.image} title={event.title} subtitle={event.date} description={event.description} badge={event.status} />
              ))}
            </div>
          </section>
        ))}

      </main>
    </div>
  );
}
