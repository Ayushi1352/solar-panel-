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
  name: string;
  tagline: string;
  logo: string;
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
  emergency: {
    icon: string;
    label: string;
    title: string;
    buttonText: string;
    buttonUrl: string;
  };
  bottomLinks: LinkItem[];
  copyrightText: string;
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  text: string;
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
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  experience: {
    value: string;
    label: string;
    ring: string;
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

export interface ServicesData extends HeadingData {
  detailsText: string;
  filters?: OptionItem[];
  filterLabel?: string;
  buttonText?: string;
  buttonUrl?: string;
  items: ServiceItem[];
}

export interface LossCalculatorData extends HeadingData {
  size: {
    label: string;
    unit: string;
    min: number;
    max: number;
    step: number;
    value: number;
  };
  tariff: {
    label: string;
    unit: string;
    min: number;
    max: number;
    step: number;
    value: number;
  };
  conditionLabel: string;
  conditions: { id: string; label: string; loss: number }[];
  unitsPerKw: number;
  currency: string;
  results: {
    title: string;
    unitsLabel: string;
    unitsUnit: string;
    moneyLabel: string;
    paybackLabel: string;
    paybackText: string;
    cleanLabel: string;
    dirtyLabel: string;
  };
  note: string;
  buttonText: string;
  buttonUrl: string;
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
  text: string;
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
  showLabel: string;
  rating: number;
  ratingText: string;
  ratingOutOf: string;
  items: TestimonialItem[];
}

export interface FaqData extends HeadingData {
  categories?: OptionItem[];
  items: FaqItem[];
  help: {
    icon: string;
    title: string;
    text: string;
    buttonText: string;
    buttonUrl: string;
  };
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
  experience: string;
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
  included: HeadingData;
  includedItems: IconCardItem[];
  signs: {
    label: string;
    title: string;
    titleHighlight: string;
    text: string;
    items: { id: string; title: string; text: string }[];
  };
  process: ProcessData;
  faq: FaqData;
  relatedIds: string[];
}

export interface ServiceDetailsData {
  included: {
    label: string;
  };
  signsTag: string;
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

export interface ChecklistData extends HeadingData {
  progressLabel: string;
  groups: { id: string; icon: string; label: string; items: string[] }[];
}

export interface ThermalRevealData extends HeadingData {
  normalImage: string;
  normalImageAlt: string;
  thermalImage: string;
  thermalImageAlt: string;
  normalLabel: string;
  thermalLabel: string;
  handleLabel: string;
  scale: { cold: string; hot: string };
  hotspots: { id: string; x: number; y: number; temp: string; label: string }[];
  findings: IconCardItem[];
}

export interface DroneReportData extends HeadingData {
  image: string;
  imageAlt: string;
  markers: { id: string; x: number; y: number; label: string; level: string }[];
  report: {
    title: string;
    rows: { id: string; label: string; value: string }[];
  };
  deliverables: string[];
}

export interface DashboardData extends HeadingData {
  title2: string;
  liveLabel: string;
  kpis: { id: string; icon: string; label: string; value: string; trend: string; good: boolean }[];
  chart: {
    title: string;
    expectedLabel: string;
    actualLabel: string;
    days: { id: string; label: string; expected: number; actual: number }[];
  };
  alerts: {
    title: string;
    items: { id: string; level: string; title: string; time: string }[];
  };
}

export interface ErrorCodesData extends HeadingData {
  searchLabel: string;
  searchPlaceholder: string;
  emptyText: string;
  codeLabel: string;
  meaningLabel: string;
  actionLabel: string;
  items: { id: string; code: string; title: string; meaning: string; action: string; level: string }[];
}

export interface BatteryHealthData extends HeadingData {
  meters: { id: string; label: string; value: number; display: string; note: string }[];
  checks: IconCardItem[];
}

export interface ProofingProductsData extends HeadingData {
  items: { id: string; icon: string; title: string; text: string; features: string[]; tag: string }[];
}

export interface SafetyTestsData extends HeadingData {
  columns: { test: string; finds: string; standard: string };
  items: { id: string; icon: string; test: string; finds: string; standard: string }[];
}

export interface RustStagesData extends HeadingData {
  items: { id: string; stage: string; title: string; text: string; action: string; level: number }[];
  actionLabel: string;
}

export interface SlaTiersData extends HeadingData {
  kpis: StatItem[];
  items: { id: string; name: string; text: string; response: string; uptime: string; features: string[]; featured: boolean }[];
  responseLabel: string;
  uptimeLabel: string;
  featuredLabel: string;
  buttonText: string;
  buttonUrl: string;
}

/* ---------- How it works, plans, industries ---------- */

export interface VisitStepsData extends HeadingData {
  image: string;
  imageAlt: string;
  items: { id: string; time: string; icon: string; title: string; text: string }[];
}

export interface ReportPreviewData extends HeadingData {
  points: IconCardItem[];
  report: {
    title: string;
    site: string;
    date: string;
    score: number;
    scoreLabel: string;
    rows: { id: string; label: string; value: string; status: string }[];
    footnote: string;
  };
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
  results: {
    title: string;
    items: { id: string; label: string; before: string; after: string; change: string }[];
    beforeLabel: string;
    afterLabel: string;
  };
  galleryTitle: string;
  gallery: { id: string; image: string; imageAlt: string }[];
  quote: {
    text: string;
    name: string;
    role: string;
  };
}

/* ---------- Testimonials page ---------- */

export interface ReviewsData extends HeadingData {
  summary: {
    rating: number;
    ratingOutOf: string;
    text: string;
    bars: { id: string; label: string; percent: number }[];
  };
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
  tagsLabel: string;
  tags: string[];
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

/* ---------- Contact, booking, emergency ---------- */

export interface FormField {
  label: string;
  placeholder: string;
}

export interface ContactData extends HeadingData {
  id: string;
  form: {
    title: string;
    text: string;
  };
  map: {
    title: string;
    url: string;
  };
  hours: {
    title: string;
    icon: string;
    items: { id: string; day: string; time: string }[];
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
  stepLabel: string;
  steps: OptionItem[];
  systemLabel: string;
  systemTypes: { id: string; icon: string; label: string; text: string }[];
  sizeLabel: string;
  sizeOptions: string[];
  serviceLabel: string;
  serviceOptions: string[];
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    address: FormField;
    date: FormField;
    time: FormField;
    notes: FormField;
  };
  timeOptions: string[];
  backText: string;
  nextText: string;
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

export interface EmergencyCallData extends HeadingData {
  image: string;
  imageAlt: string;
  phone: {
    icon: string;
    label: string;
    text: string;
    url: string;
  };
  buttonText: string;
  buttonUrl: string;
  response: {
    value: string;
    label: string;
  };
  stats: StatItem[];
}

export interface EmergencyIssuesData extends HeadingData {
  levels: { id: string; label: string }[];
  items: { id: string; icon: string; title: string; text: string; level: string }[];
}

export interface SafetyTipsData extends HeadingData {
  items: IconCardItem[];
  warning: {
    icon: string;
    title: string;
    text: string;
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
  tocTitle: string;
  updatedLabel: string;
  updated: string;
  intro: string;
  items: LegalItem[];
  contact: {
    title: string;
    text: string;
    buttonText: string;
    buttonUrl: string;
  };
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
  LossCalculator?: Variants<LossCalculatorData>;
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
  Checklist?: Variants<ChecklistData>;
  ThermalReveal?: Variants<ThermalRevealData>;
  DroneReport?: Variants<DroneReportData>;
  Dashboard?: Variants<DashboardData>;
  ErrorCodes?: Variants<ErrorCodesData>;
  BatteryHealth?: Variants<BatteryHealthData>;
  ProofingProducts?: Variants<ProofingProductsData>;
  SafetyTests?: Variants<SafetyTestsData>;
  RustStages?: Variants<RustStagesData>;
  SlaTiers?: Variants<SlaTiersData>;
  VisitSteps?: Variants<VisitStepsData>;
  ReportPreview?: Variants<ReportPreviewData>;
  PlanComparison?: Variants<PlanComparisonData>;
  Industries?: Variants<IndustriesData>;
  ProjectDetail?: Variants<ProjectDetailData>;
  Reviews?: Variants<ReviewsData>;
  Video?: Variants<VideoData>;
  BlogGrid?: Variants<BlogGridData>;
  Newsletter?: Variants<NewsletterData>;
  BlogDetail?: Variants<BlogDetailData>;
  Contact?: Variants<ContactData>;
  EnquiryForm?: Variants<EnquiryFormData>;
  Booking?: Variants<BookingData>;
  EmergencyCall?: Variants<EmergencyCallData>;
  EmergencyIssues?: Variants<EmergencyIssuesData>;
  SafetyTips?: Variants<SafetyTipsData>;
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
