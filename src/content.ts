/**
 * JetStylePro page content.
 *
 * Images live in src/assets/.
 * Image imports rely on Vite's client types ("types": ["vite/client"]).
 * Items with isSample: true are placeholders and should be labeled on the page.
 */

import churchInteriorSrc from "./assets/church-interior.webp";
import pianoKeysSrc from "./assets/piano-keys.webp";
import stageLightingSrc from "./assets/stage-lighting.webp";
import noirCloseupProfileSrc from "./assets/jason_thompson_noir_gold_closeup_profile.jpg";
import noirHandsKeysSrc from "./assets/jason_thompson_noir_gold_hands_keys.jpg";
import noirHeroOverheadSrc from "./assets/jason_thompson_noir_gold_hero_overhead.jpg";
import noirHeroWideSrc from "./assets/jason_thompson_noir_gold_hero_wide.jpg";
import noirOrganPortraitSrc from "./assets/jason_thompson_noir_gold_organ_portrait.jpg";
import noirPortraitFrontSrc from "./assets/jason_thompson_noir_gold_portrait_front.jpg";
import noirPortraitOverheadSrc from "./assets/jason_thompson_noir_gold_portrait_overhead.jpg";

// Types

export type SectionId =
  | "home"
  | "services"
  | "ministry"
  | "about"
  | "listen"
  | "dates"
  | "booking";

export type ServiceId =
  | "church-music"
  | "music-direction"
  | "live-events"
  | "recording-sessions";

export type ImageId =
  | "pianoKeys"
  | "stageLighting"
  | "churchInterior"
  | "noirHeroOverhead"
  | "noirHeroWide"
  | "noirPortraitFront"
  | "noirPortraitOverhead"
  | "noirOrganPortrait"
  | "noirCloseupProfile"
  | "noirHandsKeys";

export interface SiteImage {
  id: ImageId;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Link {
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  sectionId: SectionId;
  href: `#${SectionId}`;
}

export interface CallToAction {
  label: string;
  href: `#${SectionId}`;
  /** Service to preselect in the booking form when this action is used. */
  serviceId?: ServiceId;
}

export interface SectionIntro {
  id: SectionId;
  eyebrow: string;
  heading: string;
  intro: string;
}

export interface Service {
  id: ServiceId;
  title: string;
  summary: string;
  includes: readonly string[];
  cta: CallToAction;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
}

export interface MediaSlot {
  id: string;
  kind: "audio" | "video";
  title: string;
  description: string;
  durationLabel: string;
  /** Set to a real audio or video URL when one is available. */
  src: string | null;
  thumbnail: ImageId | null;
  isSample: boolean;
}

export interface PerformanceDate {
  id: string;
  /** ISO calendar date, YYYY-MM-DD. */
  date: string;
  dateLabel: string;
  weekday: string;
  day: string;
  month: string;
  timeLabel: string;
  title: string;
  venue: string;
  serviceId: ServiceId;
  isSample: boolean;
}

export type BookingFieldName =
  | "name"
  | "email"
  | "eventType"
  | "date"
  | "location"
  | "message";

export interface BookingField {
  name: BookingFieldName;
  label: string;
  placeholder: string;
  required: boolean;
  requiredError: string;
  invalidError?: string;
}

export interface EventTypeOption {
  value: ServiceId;
  label: string;
}

export interface SocialLink extends Link {
  id: "instagram" | "youtube" | "facebook";
  ariaLabel: string;
  isPlaceholder: boolean;
}

// Site, images, and shared labels

export const site = {
  name: "JetStylePro",
  domain: "JetStylePro.com",
  monogram: "JET",
  artistName: "Jason Erik Thompson",
  firstName: "Jason",
  title: "JetStylePro | Jason Erik Thompson, Pianist / Keyboardist",
  description:
    "Pianist and keyboardist Jason Erik Thompson for church music, music direction, live events, weddings, and recording sessions.",
  skipLink: "Skip to main content",
} as const;

export const sampleNotice = {
  badge: "Sample",
  media: "These are sample slots. Performance audio and video will appear here.",
  dates: "These are sample dates. Confirmed performances will appear here.",
} as const;

export const images: Record<ImageId, SiteImage> = {
  pianoKeys: {
    id: "pianoKeys",
    src: pianoKeysSrc,
    alt: "Piano keys lit by warm gold light against a dark background",
    width: 1280,
    height: 720,
  },
  stageLighting: {
    id: "stageLighting",
    src: stageLightingSrc,
    alt: "Warm stage lights shining through haze beside a keyboard on an empty stage",
    width: 1280,
    height: 720,
  },
  churchInterior: {
    id: "churchInterior",
    src: churchInteriorSrc,
    alt: "Empty church sanctuary with wooden pews and a piano near the softly lit chancel",
    width: 1152,
    height: 864,
  },
  noirHeroOverhead: {
    id: "noirHeroOverhead",
    src: noirHeroOverheadSrc,
    alt: "Jason Erik Thompson playing a dual-manual Hammond organ from an overhead angle in dark and gold noir lighting",
    width: 1344,
    height: 756,
  },
  noirHeroWide: {
    id: "noirHeroWide",
    src: noirHeroWideSrc,
    alt: "Wide view of Jason Erik Thompson seated at the Hammond organ in dark and gold noir lighting",
    width: 1344,
    height: 756,
  },
  noirPortraitFront: {
    id: "noirPortraitFront",
    src: noirPortraitFrontSrc,
    alt: "Three-quarter front portrait of Jason Erik Thompson at the organ in dark and gold noir lighting",
    width: 895,
    height: 1120,
  },
  noirPortraitOverhead: {
    id: "noirPortraitOverhead",
    src: noirPortraitOverheadSrc,
    alt: "Overhead portrait of Jason Erik Thompson playing the dual-manual organ in dark and gold noir lighting",
    width: 895,
    height: 1120,
  },
  noirOrganPortrait: {
    id: "noirOrganPortrait",
    src: noirOrganPortraitSrc,
    alt: "Portrait of Jason Erik Thompson performing on the Hammond organ in dark and gold noir lighting",
    width: 895,
    height: 1120,
  },
  noirCloseupProfile: {
    id: "noirCloseupProfile",
    src: noirCloseupProfileSrc,
    alt: "Close-up side profile of Jason Erik Thompson focused at the organ manuals in dark and gold noir lighting",
    width: 1248,
    height: 832,
  },
  noirHandsKeys: {
    id: "noirHandsKeys",
    src: noirHandsKeysSrc,
    alt: "Close-up of Jason Erik Thompson's hands playing the Hammond organ keys and drawbars in dark and gold noir lighting",
    width: 1344,
    height: 756,
  },
};

// Header and hero

const navLink = (sectionId: SectionId, label: string): NavLink => ({
  label,
  sectionId,
  href: `#${sectionId}`,
});

export const navLinks: readonly NavLink[] = [
  navLink("services", "Services"),
  navLink("ministry", "Ministry"),
  navLink("about", "About"),
  navLink("listen", "Listen & Watch"),
  navLink("dates", "Dates"),
  navLink("booking", "Contact"),
];

export const bookCta: CallToAction = {
  label: "Book Jason",
  href: "#booking",
};

export const header = {
  homeLink: { label: "JET", ariaLabel: "JetStylePro home", href: "#home" },
  navAriaLabel: "Main navigation",
  links: navLinks,
  cta: bookCta,
  menu: {
    openLabel: "Open menu",
    closeLabel: "Close menu",
  },
} as const;

export const hero = {
  id: "home" as const,
  eyebrow: "Piano / Organ / Keyboard",
  heading: "Jason Erik Thompson",
  tagline: "Soulful keys for worship, live performance, and the studio.",
  intro:
    "Gospel, soul, and R&B feel brought to the moment, whether it is a Sunday service, a celebration, or a recording session.",
  primaryCta: bookCta,
  secondaryCta: { label: "Listen", href: "#listen" } satisfies CallToAction,
  image: "noirHeroOverhead" as const,
};

// Services

const bookService = (serviceId: ServiceId, title: string): CallToAction => ({
  label: `Book ${title}`,
  href: "#booking",
  serviceId,
});

export const services: readonly Service[] = [
  {
    id: "church-music",
    title: "Church Music & Worship",
    summary:
      "Supportive, attentive keyboard playing for worship services and church gatherings.",
    includes: ["Sunday worship", "Choir accompaniment", "Special services"],
    cta: bookService("church-music", "church music"),
  },
  {
    id: "music-direction",
    title: "Music Direction",
    summary:
      "Musical leadership that brings musicians and vocalists together around one sound.",
    includes: ["Song preparation", "Rehearsal leadership", "Arrangements"],
    cta: bookService("music-direction", "music direction"),
  },
  {
    id: "live-events",
    title: "Live Events & Weddings",
    summary:
      "Live piano and keyboard for ceremonies, receptions, and other gatherings.",
    includes: ["Wedding ceremonies", "Receptions", "Private and public events"],
    cta: bookService("live-events", "a live event"),
  },
  {
    id: "recording-sessions",
    title: "Recording Sessions",
    summary:
      "Piano and keyboard parts for songs, demos, and other recording projects.",
    includes: ["Piano parts", "Keyboard textures", "Session playing"],
    cta: bookService("recording-sessions", "a recording session"),
  },
];

export const servicesSection = {
  id: "services",
  eyebrow: "Services",
  heading: "Keys for every setting",
  intro: "Choose the service that fits your plans to start a booking request.",
  items: services,
} satisfies SectionIntro & { items: readonly Service[] };

// Ministry and music direction

export const ministrySection = {
  id: "ministry",
  eyebrow: "For churches",
  heading: "Ministry & Music Direction",
  intro:
    "Looking for a keyboardist or music director for your church? Share your needs and explore how Jason can support your music ministry.",
  features: [
    {
      id: "worship-support",
      title: "Worship support",
      description: "Playing that follows the flow of the service and supports those leading.",
    },
    {
      id: "team-direction",
      title: "Music team direction",
      description: "Guidance to help musicians and singers prepare and perform together.",
    },
    {
      id: "rehearsal",
      title: "Rehearsal preparation",
      description: "Focused time to learn songs, shape arrangements, and build confidence.",
    },
    {
      id: "special-services",
      title: "Special services",
      description: "Music for revivals, holiday programs, funerals, and other church occasions.",
    },
  ] as readonly Feature[],
  actions: [
    { label: "Book a keyboardist", href: "#booking", serviceId: "church-music" },
    { label: "Book a music director", href: "#booking", serviceId: "music-direction" },
  ] as readonly CallToAction[],
  image: "noirOrganPortrait" as const,
} satisfies SectionIntro & Record<string, unknown>;

// About

export const aboutSection = {
  id: "about",
  eyebrow: "About",
  heading: "Meet Jason",
  intro: "Jason Erik Thompson is a pianist and keyboardist.",
  paragraphs: [
    "His playing draws on the warmth of gospel, soul, and R&B, with attention to the people in the room and the purpose of the occasion.",
    "This space is open for more about Jason's story, musical influences, and approach.",
  ],
  isSample: true,
  /** Add a real portrait here. While src is null, render the designed placeholder. */
  portrait: {
    src: noirPortraitFrontSrc as string | null,
    alt: "Portrait of Jason Erik Thompson at the organ in dark and gold noir lighting",
    placeholderMark: "JET",
    placeholderLabel: "Portrait coming soon",
  },
  cta: bookCta,
} satisfies SectionIntro & Record<string, unknown>;

// Listen and watch

export const mediaSlots: readonly MediaSlot[] = [
  {
    id: "video-hero-orbit",
    kind: "video",
    title: "Live Performance Orbit",
    description: "Sweeping side-to-front angle of Jason commanding the dual-manual Hammond organ.",
    durationLabel: "0:13",
    src: "/media/jason_thompson_clip_hero_orbit_noir_gold.mp4",
    thumbnail: "noirHeroOverhead",
    isSample: false,
  },
  {
    id: "video-overhead-solo",
    kind: "video",
    title: "Overhead Organ Solo",
    description: "Top-down perspective capturing hand movement across both manuals and drawbars.",
    durationLabel: "0:07",
    src: "/media/jason_thompson_clip_overhead_solo_noir_gold.mp4",
    thumbnail: "noirPortraitOverhead",
    isSample: false,
  },
  {
    id: "video-hands-closeup",
    kind: "video",
    title: "Close-Up Keys & Drawbars",
    description: "Intimate look at Jason's touch, phrasing, and voicings on the ivory and black keys.",
    durationLabel: "0:05",
    src: "/media/jason_thompson_clip_hands_closeup_noir_gold.mp4",
    thumbnail: "noirHandsKeys",
    isSample: false,
  },
  {
    id: "video-groove-pedals",
    kind: "video",
    title: "Groove & Bass Pedals",
    description: "Full-body view of Jason locking in the groove on keys and bass pedals.",
    durationLabel: "0:09",
    src: "/media/jason_thompson_clip_groove_and_pedals_noir_gold.mp4",
    thumbnail: "noirHeroWide",
    isSample: false,
  },
];

export const galleryStills: readonly { id: ImageId; caption: string }[] = [
  { id: "noirPortraitFront", caption: "Front Portrait" },
  { id: "noirPortraitOverhead", caption: "Overhead Portrait" },
  { id: "noirOrganPortrait", caption: "Organ Portrait" },
  { id: "noirCloseupProfile", caption: "Close-Up Profile" },
  { id: "noirHeroOverhead", caption: "Hero Overhead" },
  { id: "noirHeroWide", caption: "Wide Sanctuary View" },
  { id: "noirHandsKeys", caption: "Hands & Drawbars" },
];

export const listenSection = {
  id: "listen",
  eyebrow: "Listen & Watch",
  heading: "Hear the sound",
  intro: "Live performance clips and portraits in Dark & Gold Noir.",
  notice: sampleNotice.media,
  kindLabels: { audio: "Audio", video: "Video" },
  unavailableLabel: "Sample slot: media coming soon",
  items: mediaSlots,
  galleryHeading: "Portraits & Stills",
  gallery: galleryStills,
} satisfies SectionIntro & Record<string, unknown>;

// Upcoming dates

const sampleDate = (
  date: string,
  weekday: string,
  month: string,
  day: string,
  timeLabel: string,
  title: string,
  venue: string,
  serviceId: ServiceId,
): PerformanceDate => ({
  id: `sample-${date}`,
  date,
  weekday,
  month,
  day,
  dateLabel: `${weekday}, ${month} ${day}, ${date.slice(0, 4)}`,
  timeLabel,
  title,
  venue,
  serviceId,
  isSample: true,
});

export const performanceDates: readonly PerformanceDate[] = [
  sampleDate("2027-01-17", "Sun", "Jan", "17", "10:00 AM", "Sample Sunday Worship", "Sample Church", "church-music"),
  sampleDate("2027-01-31", "Sun", "Jan", "31", "4:00 PM", "Sample Gospel Concert", "Sample Auditorium", "music-direction"),
  sampleDate("2027-02-13", "Sat", "Feb", "13", "6:00 PM", "Sample Private Event", "Sample Event Venue", "live-events"),
  sampleDate("2027-02-28", "Sun", "Feb", "28", "11:00 AM", "Sample Choir Service", "Sample Sanctuary", "church-music"),
  sampleDate("2027-03-20", "Sat", "Mar", "20", "7:30 PM", "Sample Soul and R&B Set", "Sample Stage", "live-events"),
];

export const datesSection = {
  id: "dates",
  eyebrow: "Upcoming Dates",
  heading: "On the calendar",
  intro: "Find upcoming services, performances, and events.",
  notice: sampleNotice.dates,
  emptyMessage: "No upcoming dates are listed right now.",
  items: performanceDates,
  image: "noirCloseupProfile" as const,
} satisfies SectionIntro & Record<string, unknown>;

// Booking

export const eventTypeOptions: readonly EventTypeOption[] = services.map(
  ({ id, title }) => ({ value: id, label: title }),
);

export const bookingFields: Record<BookingFieldName, BookingField> = {
  name: {
    name: "name",
    label: "Name",
    placeholder: "Your full name",
    required: true,
    requiredError: "Please enter your name.",
  },
  email: {
    name: "email",
    label: "Email",
    placeholder: "you@example.com",
    required: true,
    requiredError: "Please enter your email address.",
    invalidError: "Please enter a valid email address.",
  },
  eventType: {
    name: "eventType",
    label: "Event type",
    placeholder: "Select an event type",
    required: true,
    requiredError: "Please choose an event type.",
  },
  date: {
    name: "date",
    label: "Date",
    placeholder: "Choose a date",
    required: true,
    requiredError: "Please choose a date.",
    invalidError: "Please choose a date that is today or later.",
  },
  location: {
    name: "location",
    label: "Location or church",
    placeholder: "Venue, church, or city",
    required: true,
    requiredError: "Please enter a location or church.",
  },
  message: {
    name: "message",
    label: "Message",
    placeholder: "Tell Jason about your event, timing, and the music you have in mind.",
    required: true,
    requiredError: "Please add a short message.",
  },
};

export const bookingFieldOrder: readonly BookingFieldName[] = [
  "name",
  "email",
  "eventType",
  "date",
  "location",
  "message",
];

export const bookingSection = {
  id: "booking",
  eyebrow: "Booking",
  heading: "Book Jason",
  intro: "Share a few details about your service, event, or project.",
  formAriaLabel: "Booking request",
  fields: bookingFields,
  fieldOrder: bookingFieldOrder,
  eventTypeOptions,
  requiredNote: "All fields are required.",
  errorSummary: "Please check the highlighted fields.",
  previewNote: "This is a preview. The form does not send messages yet.",
  preselectedNote: (service: string) => `${service} is selected for your request.`,
  submitLabel: "Send booking request",
  confirmation: {
    heading: "Request checked",
    message:
      "Your details look good. This preview does not send anything yet, so no message was delivered.",
    resetLabel: "Start another request",
    summaryLabel: "Request details",
  },
} satisfies SectionIntro & Record<string, unknown>;

// Footer

export const socialLinks: readonly SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "#",
    ariaLabel: "Instagram (placeholder link)",
    isPlaceholder: true,
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "#",
    ariaLabel: "YouTube (placeholder link)",
    isPlaceholder: true,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "#",
    ariaLabel: "Facebook (placeholder link)",
    isPlaceholder: true,
  },
];

export const footer = {
  monogram: site.monogram,
  brand: site.name,
  tagline: "Jason Erik Thompson · Pianist / Keyboardist",
  navAriaLabel: "Footer navigation",
  links: navLinks,
  socialHeading: "Follow along",
  socialLinks,
  socialNote: "Sample social links",
  copyright: "© 2026 JetStylePro. All rights reserved.",
  backToTop: { label: "Back to top", href: "#home" } satisfies CallToAction,
};

export function isServiceId(value: string): value is ServiceId {
  return services.some((service) => service.id === value);
}
