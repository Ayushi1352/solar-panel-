/* ---------- Shared building blocks ---------- */

export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface SeoData {
  title: string;
  description: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
}

/** A section's label, its title (the highlighted words in amber) and the text under it */
export interface HeadingData {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface IconCardItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface StepItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface OptionItem {
  id: string;
  label: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  /** the same logo with white words, for dark backgrounds */
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

/* ---------- Common: header, footer, breadcrumb, 404 ---------- */

export interface NavChild {
  id: string;
  label: string;
  url: string;
  icon?: string;
}

export interface NavLink {
  id: string;
  label: string;
  url: string;
  children?: NavChild[];
  /** the mega menu's footer link ("View all services") */
  allText?: string;
}

export interface TopBarItem {
  id: string;
  icon: string;
  text: string;
  url?: string;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  submenuLabel: string;
  navLinks: NavLink[];
  buttonText: string;
  buttonUrl: string;
  topBar: {
    items: TopBarItem[];
    emergencyText: string;
    emergencyUrl: string;
    emergencyIcon: string;
  };
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  /** pages the footer lists that are not in the header menu */
  extraLinks: LinkItem[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  bottomLinks: LinkItem[];
  copyrightText: string;
  poweredBy: { text: string; label: string; url: string };
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  seo: SeoData;
  paths: BreadcrumbPath[];
}

export interface GlobalUIData {
  breadcrumbLabel: string;
  breadcrumbImage: string;
  breadcrumbImageAlt: string;
  breadcrumbSeparatorIcon: string;
}

export interface NotFoundData {
  code: string;
  label: string;
  title: string;
  titleHighlight: string;
  text: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  seo: SeoData;
}

/* ---------- Home ---------- */

export interface HeroSlide {
  id: string;
  title: string;
  titleHighlight: string;
  text: string;
  image: string;
  imageAlt: string;
}

export interface HeroData {
  label: string;
  slides: HeroSlide[];
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
}

export interface AboutData extends HeadingData {
  id: string;
  /** the large faded word beside the photos */
  watermark: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  experience: {
    value: string;
    label: string;
  };
  points: string[];
  buttonText: string;
  buttonUrl: string;
  founder: {
    name: string;
    role: string;
  };
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  url: string;
  categories: string[];
}

/** Page numbers under a long grid: the labels read out by screen readers and how many cards each page holds */
export interface PaginationData {
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
  perPage: number;
}

export interface ServicesData extends HeadingData {
  detailsText: string;
  filters?: OptionItem[];
  filterLabel?: string;
  pagination?: PaginationData;
  buttonText?: string;
  buttonUrl?: string;
  items: ServiceItem[];
}

export interface GalleryData extends HeadingData {
  filterLabel: string;
  allLabel: string;
  filters: OptionItem[];
  openLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  counterLabel: string;
  pagination: PaginationData;
  items: { id: string; category: string; title: string; image: string; imageAlt: string }[];
}

export interface BeforeAfterData extends HeadingData {
  beforeImage: string;
  beforeImageAlt: string;
  afterImage: string;
  afterImageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  handleLabel: string;
  stats: StatItem[];
}

export interface ProcessData extends HeadingData {
  steps: StepItem[];
}

export interface PlanItem {
  id: string;
  icon: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  visits: string;
  features: string[];
  buttonText: string;
  buttonUrl: string;
  popular: boolean;
}

export interface PlansData extends HeadingData {
  monthlyLabel: string;
  yearlyLabel: string;
  saveLabel: string;
  monthlyPeriod: string;
  yearlyPeriod: string;
  currency: string;
  popularLabel: string;
  note: string;
  plans: PlanItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: string;
  categoryLabel: string;
  capacity: string;
  result: string;
  image: string;
  imageAlt: string;
  url: string;
}

export interface ProjectsData extends HeadingData {
  detailsText: string;
  allLabel?: string;
  filters?: OptionItem[];
  pagination?: PaginationData;
  buttonText?: string;
  buttonUrl?: string;
  items: ProjectItem[];
}

export interface WhyData extends HeadingData {
  image: string;
  imageAlt: string;
  badge: {
    value: string;
    label: string;
  };
  items: IconCardItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  text: string;
  stars: number;
  service: string;
}

export interface TestimonialsData extends HeadingData {
  previousLabel: string;
  nextLabel: string;
  rating: number;
  ratingText: string;
  items: TestimonialItem[];
}

export interface FaqData extends HeadingData {
  categories?: OptionItem[];
  items: FaqItem[];
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  url: string;
}

export interface BlogsData extends HeadingData {
  readMoreText: string;
  buttonText?: string;
  buttonUrl?: string;
  items: BlogItem[];
}

export interface CtaData extends HeadingData {
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  phone: {
    icon: string;
    label: string;
    text: string;
    url: string;
  };
}

/* ---------- About, team ---------- */

export interface StatsData {
  image: string;
  imageAlt: string;
  items: { id: string; icon: string; value: number; suffix: string; label: string }[];
}

export interface ValuesData extends HeadingData {
  items: IconCardItem[];
}

export interface TimelineData extends HeadingData {
  items: { id: string; year: string; title: string; text: string }[];
}

export interface CertificationsData extends HeadingData {
  image: string;
  imageAlt: string;
  items: IconCardItem[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  socials: SocialLink[];
}

export interface TeamData extends HeadingData {
  buttonText?: string;
  buttonUrl?: string;
  items: TeamMember[];
}

/* ---------- Services page, service pages ---------- */

export interface ComparisonData extends HeadingData {
  featureLabel: string;
  diyTitle: string;
  proTitle: string;
  rows: { id: string; label: string; diy: string; pro: string }[];
}

export interface ServiceDetailItem {
  overview: {
    label: string;
    title: string;
    titleHighlight: string;
    text: string;
    image: string;
    imageAlt: string;
    points: string[];
    highlights: StatItem[];
    buttonText: string;
    buttonUrl: string;
  };
  faq: FaqData;
  relatedIds: string[];
}

export interface ServiceDetailsData {
  related: HeadingData;
  detailsText: string;
  items: Record<string, ServiceDetailItem>;
}

export interface CleaningMethodsData extends HeadingData {
  bestForLabel: string;
  items: { id: string; icon: string; title: string; text: string; water: string; time: string; bestFor: string; tag?: string }[];
  waterLabel: string;
  timeLabel: string;
}

export interface VisitCalendarData extends HeadingData {
  legend: { id: string; label: string }[];
  months: { id: string; label: string; visit?: string; tasks: string[] }[];
}

/* ---------- How it works, plans, industries ---------- */

export interface VisitStepsData extends HeadingData {
  image: string;
  imageAlt: string;
  items: { id: string; time: string; icon: string; title: string; text: string }[];
}

export interface PromisesData extends HeadingData {
  items: IconCardItem[];
  note: string;
}

export interface PlanComparisonData extends HeadingData {
  featureLabel: string;
  plans: string[];
  rows: { id: string; feature: string; values: (string | boolean)[] }[];
}

export interface IndustryItem {
  id: string;
  icon: string;
  label: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  challenges: string[];
  solutions: string[];
  stat: StatItem;
}

export interface IndustriesData extends HeadingData {
  challengesTitle: string;
  solutionsTitle: string;
  buttonText: string;
  buttonUrl: string;
  items: IndustryItem[];
}

/* ---------- Projects ---------- */

export interface ProjectDetailData {
  label: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  infoTitle: string;
  info: { id: string; icon: string; label: string; value: string }[];
  blocks: IconCardItem[];
  timeline: {
    title: string;
    items: { id: string; icon: string; when: string; title: string; text: string }[];
  };
  quote: {
    text: string;
    name: string;
    role: string;
  };
}

/* ---------- Testimonials page ---------- */

export interface ReviewsData extends HeadingData {
  items: TestimonialItem[];
}

export interface VideoData extends HeadingData {
  image: string;
  imageAlt: string;
  video: {
    url: string;
    title: string;
    playLabel: string;
    closeLabel: string;
  };
  quote: string;
  name: string;
  role: string;
}

/* ---------- Blog ---------- */

export interface BlogGridData {
  featuredLabel: string;
  readMoreText: string;
  items: BlogItem[];
  pagination: {
    label: string;
    previousLabel: string;
    nextLabel: string;
    pageLabel: string;
    pages: number;
  };
}

export interface NewsletterData extends HeadingData {
  emailLabel: string;
  placeholder: string;
  buttonText: string;
  note: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface BlogBlock {
  id: string;
  type: string;
  text?: string;
  items?: string[];
}

export interface BlogDetailData {
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  authorImage: string;
  authorImageAlt: string;
  title: string;
  image: string;
  imageAlt: string;
  blocks: BlogBlock[];
  shareLabel: string;
  shareLinks: SocialLink[];
  sidebar: {
    searchLabel: string;
    searchPlaceholder: string;
    categoriesTitle: string;
    categories: { id: string; label: string; count: number; url: string }[];
    recentTitle: string;
    recent: { id: string; title: string; date: string; image: string; imageAlt: string; url: string }[];
    cta: {
      icon: string;
      title: string;
      text: string;
      buttonText: string;
      buttonUrl: string;
    };
  };
}

/* ---------- Contact, booking ---------- */

export interface FormField {
  label: string;
  placeholder: string;
}

export interface ContactData extends HeadingData {
  id: string;
  map: {
    title: string;
    url: string;
  };
}

export interface EnquiryFormData {
  fields: {
    name: FormField;
    email: FormField;
    phone: FormField;
    service: FormField;
    message: FormField;
  };
  serviceOptions: string[];
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface BookingData extends HeadingData {
  serviceLabel: string;
  serviceOptions: string[];
  fields: {
    name: FormField;
    phone: FormField;
    date: FormField;
  };
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
  side: {
    title: string;
    items: IconCardItem[];
    note: string;
  };
}

export interface InspectionIncludesData extends HeadingData {
  items: IconCardItem[];
  prepare: {
    icon: string;
    title: string;
    items: string[];
    facts: { id: string; icon: string; text: string }[];
  };
}

/* ---------- Legal pages, sitemap ---------- */

export interface LegalItem {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export interface LegalData {
  items: LegalItem[];
}

export interface SitemapData extends HeadingData {
  groups: { id: string; title: string; icon: string; links: LinkItem[] }[];
}

/* ---------- The whole file ---------- */

export interface Variants<T> {
  variants?: Record<string, T>;
}

export interface SolvexaSections {
  Header?: Variants<HeaderData>;
  Hero?: Variants<HeroData>;
  About?: Variants<AboutData>;
  Services?: Variants<ServicesData>;
  BeforeAfter?: Variants<BeforeAfterData>;
  Process?: Variants<ProcessData>;
  Plans?: Variants<PlansData>;
  Projects?: Variants<ProjectsData>;
  Why?: Variants<WhyData>;
  Testimonials?: Variants<TestimonialsData>;
  Faq?: Variants<FaqData>;
  Blogs?: Variants<BlogsData>;
  Cta?: Variants<CtaData>;
  Stats?: Variants<StatsData>;
  Values?: Variants<ValuesData>;
  Timeline?: Variants<TimelineData>;
  Certifications?: Variants<CertificationsData>;
  Team?: Variants<TeamData>;
  Comparison?: Variants<ComparisonData>;
  ServiceDetails?: Variants<ServiceDetailsData>;
  CleaningMethods?: Variants<CleaningMethodsData>;
  VisitCalendar?: Variants<VisitCalendarData>;
  VisitSteps?: Variants<VisitStepsData>;
  Promises?: Variants<PromisesData>;
  PlanComparison?: Variants<PlanComparisonData>;
  Gallery?: Variants<GalleryData>;
  Industries?: Variants<IndustriesData>;
  ProjectDetail?: Variants<ProjectDetailData>;
  Reviews?: Variants<ReviewsData>;
  Video?: Variants<VideoData>;
  BlogGrid?: Variants<BlogGridData>;
  Newsletter?: Variants<NewsletterData>;
  BlogDetail?: Variants<BlogDetailData>;
  Contact?: Variants<ContactData>;
  EnquiryForm?: Variants<EnquiryFormData>;
  InspectionIncludes?: Variants<InspectionIncludesData>;
  Booking?: Variants<BookingData>;
  Legal?: Variants<LegalData>;
  Sitemap?: Variants<SitemapData>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface SolvexaTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    globalUI: GlobalUIData;
    company: CompanyData;
    breadcrumbs: Record<string, BreadcrumbData>;
    Footer: FooterData;
    NotFound: NotFoundData;
  };
  categories: {
    SolarMaintenance: {
      sections: SolvexaSections;
      templateComponents: {
        shared: TemplateComponent[];
        pages: Record<string, { components: TemplateComponent[] }>;
      };
    };
  };
}
