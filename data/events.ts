export type EventStatus = "Upcoming" | "Ongoing" | "Completed";

export interface EventItem { id: string; title: string; date: string; status: EventStatus; image: string; description: string; }

export const events: EventItem[] = [
  {
    id: "e100",
    title: "Night Ops XI",
    date: "2026-05-10",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80",
    description: "A high-level cup focusing on team synergy and advanced tactics."
  },
  {
    id: "e101",
    title: "Urban Legends Clash",
    date: "2026-03-28",
    status: "Ongoing",
    image: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?auto=format&fit=crop&w=800&q=80",
    description: "Live competition with open side-stage broadcasts and community battles."
  },
  {
    id: "e102",
    title: "Legacy Cup Finals",
    date: "2025-12-15",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1596495577886-d920f0dd6de0?auto=format&fit=crop&w=800&q=80",
    description: "Year-end invitational honoring veteran teams in prime condition."
  },
];
