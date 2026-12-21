export interface NavChildItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  items: NavChildItem[];
}

/**
 * Approved site navigation structure (docs/03 §5.0, decision D-10).
 */
export const PRIMARY_NAV_GROUPS: NavGroup[] = [
  {
    label: "Visit",
    href: "/visit",
    items: [
      {
        label: "Plan your visit",
        href: "/visit",
        description: "Service times, directions, map and FAQs",
      },
      {
        label: "Contact & prayer",
        href: "/contact-us",
        description: "Reach the parish office or send a prayer request",
      },
    ],
  },
  {
    label: "Worship",
    href: "/program",
    items: [
      {
        label: "Weekly programme",
        href: "/program",
        description: "Sunday services and midweek gatherings",
      },
      {
        label: "Sermons",
        href: "/sermons",
        description: "Recorded sermons and Watch live",
      },
      {
        label: "Sacraments",
        href: "/sacraments",
        description: "Baptism, Confirmation, Communion and Matrimony",
      },
    ],
  },
  {
    label: "Get Involved",
    href: "/ministries",
    items: [
      {
        label: "Ministries",
        href: "/ministries",
        description: "Leadership, departments and fellowships",
      },
      {
        label: "Events",
        href: "/events",
        description: "Upcoming parish events and past archives",
      },
      {
        label: "Classes & requests",
        href: "/services",
        description: "Confirmation classes and parish requests",
      },
    ],
  },
  {
    label: "About",
    href: "/about-us",
    items: [
      {
        label: "About us",
        href: "/about-us",
        description: "Our mission, Vicar's message and parish history",
      },
      {
        label: "Our team",
        href: "/team",
        description: "Clergy and parish leadership",
      },
      {
        label: "Gallery",
        href: "/gallery",
        description: "Photos from parish life",
      },
    ],
  },
  {
    label: "News",
    href: "/blog",
    items: [
      {
        label: "News & updates",
        href: "/blog",
        description: "Parish stories and articles",
      },
      {
        label: "Announcements",
        href: "/announcements",
        description: "Current weekly parish notices",
      },
    ],
  },
];
