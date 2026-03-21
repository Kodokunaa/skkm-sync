export type EventStatus = "Upcoming" | "Ongoing" | "Completed";

export interface EventItem { id: string; title: string; date: string; status: EventStatus; image: string; description: string; }

export const events: EventItem[] = [
  {
    id: "e100",
    title: "SKKM Annual Summer Camp",
    date: "May 26, 2026",
    status: "Upcoming",
    image: "https://scontent.fmnl45-1.fna.fbcdn.net/v/t39.30808-6/653703822_1442430464593720_3456452785352123698_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=2a1932&_nc_ohc=6GFdB_YflZkQ7kNvwExZhpz&_nc_oc=AdpWBmZ_rWc4p_mDrsM9z0WNCbCwuCEk369u3X0U_5y3NLQPbpChHUo6xYtRHk5GyKCqu7vDybdoE4PyrHkcg_ma&_nc_zt=23&_nc_ht=scontent.fmnl45-1.fna&_nc_gid=MAV-exNYlnQ9Zt-cexUrXQ&_nc_ss=7a30f&oh=00_AfxECHSEFQ3HqVa0ITWHqXtQCr0d50AwZvVJw_kzifmTLg&oe=69C3C206",
    description: "A faith-driven gathering focused on worship, connection, and spiritual development for youth across Mindoro."
  },
/*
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
*/
];
