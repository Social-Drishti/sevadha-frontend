export type SectionStatus = 'draft' | 'published';
export type PageStatus = 'draft' | 'published';

export interface PageRecord {
  id: number;
  title: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  template: string;
  status: PageStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  section_count?: number;
  sections?: SectionRecord[];
}

export interface SectionRecord<T = Record<string, unknown>> {
  id: number;
  page_id: number;
  type: string;
  title: string;
  content: string;
  data: T;
  sort_order: number;
  status: SectionStatus;
  created_at: string;
  updated_at: string;
  page_title?: string;
  page_slug?: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PagedResult<T> {
  items: T[];
  pagination: Pagination;
}

export interface SiteSettings {
  site_name?: string;
  tagline?: string;
  phone_display?: string;
  phone_href?: string;
  whatsapp_display?: string;
  whatsapp_href?: string;
  email?: string;
  address?: string;
  hours?: string;
  service_areas?: string[];
  navigation?: { label: string; href: string }[];
  social?: Record<string, string>;
  seo?: { default_title?: string; default_description?: string };
}

export interface CallToAction {
  label: string;
  href?: string;
  action?: 'link' | 'booking';
}

export interface CareProgram {
  id: string;
  code: string;
  title: string;
  categoryLabel: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  responseLead: string;
  shiftOptions: string;
  verification: string;
  inclusions: string[];
  idealFor: string;
}

export interface ServiceZone {
  id: string;
  zoneCode: string;
  name: string;
  neighborhoods: string;
  arrivalWindow: string;
  activeCaregivers: number;
  inHouseServices: string[];
  x: number;
  y: number;
}

export interface HeroData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  trustPoints?: string[];
  primaryCta?: CallToAction;
  secondaryCta?: CallToAction;
  image?: string;
  imageAlt?: string;
  panel?: {
    title?: string;
    note?: string;
    phoneLabel?: string;
    phoneDisplay?: string;
    phoneHref?: string;
    highlights?: { value: string; label: string }[];
    footerText?: string;
    footerLinkLabel?: string;
    footerLinkHref?: string;
  };
}

export interface CareProgramsData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  featuredCta?: string;
  secondaryCta?: string;
  programs?: CareProgram[];
}

export interface CoverageData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  phone?: { display?: string; href?: string };
  mapLabel?: string;
  mapSummary?: string;
  mapHint?: string;
  selectedLabel?: string;
  switchLabel?: string;
  servicesLabel?: string;
  callLabel?: string;
  zones?: ServiceZone[];
}

export interface DailyRoutineRow {
  time: string;
  activity: string;
  details: string;
  loggedBy: string;
}

export interface RoutineData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  rows?: DailyRoutineRow[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  categories?: string[];
  items?: FaqItem[];
}

export interface PageHeaderData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  image?: string;
}

export interface RichTextData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  paragraphs?: string[];
  highlights?: { title: string; text: string }[];
}

export interface StatsData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: { value: string; label: string }[];
}

export interface AboutData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  paragraphs?: string[];
  items?: { value: string; label: string }[];
}

export interface ServicesData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  programs?: CareProgram[];
}

export interface GalleryData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  images?: { src: string; alt: string; caption?: string }[];
}

export interface NewsArticle {
  title: string;
  excerpt: string;
  date: string;
  image?: string;
  imageAlt?: string;
  href?: string;
}

export interface NewsData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  articles?: NewsArticle[];
}

export interface TestimonialsData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  items?: { quote: string; name: string; location?: string }[];
}

export interface CtaData {
  heading?: string;
  description?: string;
  primaryCta?: CallToAction;
  secondaryCta?: CallToAction;
}

export interface ContactData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  phone?: { display?: string; href?: string };
  email?: string;
  address?: string;
  hours?: string;
  formTitle?: string;
  formDescription?: string;
}

export interface BookingFormData {
  eyebrow?: string;
  heading?: string;
  description?: string;
  note?: string;
  defaultProgram?: string;
}

export interface CustomData {
  heading?: string;
  body?: string;
  [key: string]: unknown;
}

export interface BookingOptions {
  programs: CareProgram[];
  zones: ServiceZone[];
}

export interface BookingPayload {
  source: 'booking' | 'callback' | 'contact';
  family_name?: string;
  senior_name?: string;
  senior_age?: number;
  phone: string;
  email?: string;
  program_id?: string;
  program_title?: string;
  zone_id?: string;
  zone_name?: string;
  preferred_slot?: string;
  mobility_level?: string;
  care_notes?: string;
  message?: string;
}

export interface BookingRecord extends BookingPayload {
  id: number;
  reference_id: string;
  status: string;
  admin_notes?: string | null;
  created_at: string;
  updated_at: string;
}
