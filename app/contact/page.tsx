import { Navbar } from "../../components/Navbar";
import { SectionTitle } from "../../components/SectionTitle";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[800px] px-4 py-10 sm:px-6">
        <SectionTitle title="Contact" subtitle="Get in touch with the team." />

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#111] p-6 shadow-md dark:shadow-lg transition-colors duration-300">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Reach Us</h3>
            <ul className="mt-4 space-y-3 text-slate-700 dark:text-zinc-300">
              <li>
                <strong>Email:</strong> <span className="text-slate-900 dark:text-white">hello@skkmarena.gg</span>
              </li>
              <li>
                <strong>Phone:</strong> <span className="text-slate-900 dark:text-white">+1 (555) 123-4567</span>
              </li>
              <li>
                <strong>Address:</strong> <span className="text-slate-900 dark:text-white">329 Champion Ave, Suite 210, Phoenix, AZ</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#111] p-6 shadow-md dark:shadow-lg transition-colors duration-300">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Quick Message</h3>
            <form className="mt-4 space-y-4">
              <input className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-[#0d0d0d] px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-indigo-500" placeholder="Name" />
              <input className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-[#0d0d0d] px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-indigo-500" placeholder="Email" />
              <textarea className="w-full rounded-lg border border-slate-300 dark:border-zinc-700 bg-white dark:bg-[#0d0d0d] px-3 py-2 text-slate-900 dark:text-white outline-none focus:border-indigo-500" rows={4} placeholder="Message" />
              <button type="button" className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-500">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
