import type { CSSProperties, ReactNode } from "react";

/* ---------- Shared building blocks ---------- */

export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export type ThemeFontVariables = CSSProperties & {
  "--font-primary": string;
  "--font-display": string;
};

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
  siteName: string;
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

/** A section's label, its title (the highlighted words in blue) and the text under it */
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
  navLinks: LinkItem[];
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

export interface AboutUsData extends HeadingData {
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

export interface WhyChooseUsData extends HeadingData {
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

export interface ServiceOverviewData {
  label: string;
  title: string;
  titleHighlight: string;
  text: string;
  points: string[];
  highlights: StatItem[];
  buttonText: string;
  buttonUrl: string;
}

export interface ServiceDetailsData {
  related: HeadingData;
  detailsText: string;
  overview: ServiceOverviewData;
  relatedIds: string[];
}

export interface CleaningMethodsData extends HeadingData {
  bestForLabel: string;
  items: { id: string; icon: string; title: string; text: string; water: string; time: string; bestFor: string; tag?: string }[];
  waterLabel: string;
  timeLabel: string;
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

export interface SolvexaSections {
  Header?: { variants?: { SolarHeader1?: HeaderData } };
  Hero?: { variants?: { SolarHero1?: HeroData } };
  AboutUs?: { variants?: { SolarAboutUs1?: AboutUsData } };
  Services?: { variants?: { SolarServices1?: ServicesData; SolarServices2?: ServicesData } };
  BeforeAfter?: { variants?: { SolarBeforeAfter1?: BeforeAfterData; SolarBeforeAfter2?: BeforeAfterData } };
  Process?: { variants?: { SolarProcess1?: ProcessData; SolarProcess2?: ProcessData } };
  Plans?: { variants?: { SolarPlans1?: PlansData } };
  Projects?: { variants?: { SolarProjects1?: ProjectsData; SolarProjects2?: ProjectsData; SolarProjects3?: ProjectsData } };
  WhyChooseUs?: { variants?: { SolarWhyChooseUs1?: WhyChooseUsData } };
  Testimonials?: { variants?: { SolarTestimonials1?: TestimonialsData } };
  Faq?: { variants?: { SolarFaq1?: FaqData; SolarFaq2?: FaqData } };
  Blogs?: { variants?: { SolarBlogs1?: BlogsData; SolarBlogs2?: BlogsData } };
  Cta?: { variants?: { SolarCta1?: CtaData; SolarCta2?: CtaData } };
  Stats?: { variants?: { SolarStats1?: StatsData } };
  Values?: { variants?: { SolarValues1?: ValuesData } };
  Timeline?: { variants?: { SolarTimeline1?: TimelineData } };
  Certifications?: { variants?: { SolarCertifications1?: CertificationsData } };
  Team?: { variants?: { SolarTeam1?: TeamData } };
  ServiceDetails?: { variants?: { SolarServiceDetails1?: ServiceDetailsData } };
  CleaningMethods?: { variants?: { SolarCleaningMethods1?: CleaningMethodsData } };
  VisitSteps?: { variants?: { SolarVisitSteps1?: VisitStepsData } };
  Promises?: { variants?: { SolarPromises1?: PromisesData } };
  Gallery?: { variants?: { SolarGallery1?: GalleryData } };
  Industries?: { variants?: { SolarIndustries1?: IndustriesData } };
  ProjectDetail?: { variants?: { SolarProjectDetail1?: ProjectDetailData } };
  Reviews?: { variants?: { SolarReviews1?: ReviewsData } };
  BlogGrid?: { variants?: { SolarBlogGrid1?: BlogGridData } };
  Newsletter?: { variants?: { SolarNewsletter1?: NewsletterData } };
  BlogDetail?: { variants?: { SolarBlogDetail1?: BlogDetailData } };
  Contact?: { variants?: { SolarContact1?: ContactData } };
  EnquiryForm?: { variants?: { SolarEnquiryForm1?: EnquiryFormData } };
  InspectionIncludes?: { variants?: { SolarInspectionIncludes1?: InspectionIncludesData } };
  Booking?: { variants?: { SolarBooking1?: BookingData } };
  Legal?: { variants?: { SolarLegal1?: LegalData; SolarLegal2?: LegalData } };
  Sitemap?: { variants?: { SolarSitemap1?: SitemapData } };
  NotFound?: { variants?: { SolarNotFound1?: NotFoundData } };
}

export interface CommonData {
  theme: ThemeData;
  metadata: SiteMetadataData;
  globalUI: GlobalUIData;
  company: CompanyData;
  aboutBreadcrumb: BreadcrumbData;
  servicesBreadcrumb: BreadcrumbData;
  serviceDetailBreadcrumb: BreadcrumbData;
  howItWorksBreadcrumb: BreadcrumbData;
  galleryBreadcrumb: BreadcrumbData;
  industriesBreadcrumb: BreadcrumbData;
  projectsBreadcrumb: BreadcrumbData;
  projectDetailBreadcrumb: BreadcrumbData;
  teamBreadcrumb: BreadcrumbData;
  testimonialsBreadcrumb: BreadcrumbData;
  faqBreadcrumb: BreadcrumbData;
  blogBreadcrumb: BreadcrumbData;
  blogDetailBreadcrumb: BreadcrumbData;
  contactBreadcrumb: BreadcrumbData;
  bookInspectionBreadcrumb: BreadcrumbData;
  privacyPolicyBreadcrumb: BreadcrumbData;
  termsAndConditionsBreadcrumb: BreadcrumbData;
  sitemapBreadcrumb: BreadcrumbData;
  Footer: FooterData;
}

export interface TemplateComponentEntry {
  key: string;
  component: string;
}

export interface TemplateComponentsData {
  shared: {
    Header: string;
    Footer: string;
  };
  pages: Record<string, { components: TemplateComponentEntry[] }>;
}

export interface SolvexaTemplateData {
  common: CommonData;
  categories: {
    SolarMaintenance: {
      sections: SolvexaSections;
      templateComponents: TemplateComponentsData;
    };
  };
}

/* ---------- Component props ---------- */

export interface BreadcrumbProps {
  data?: BreadcrumbData;
  globalUI: GlobalUIData;
}

export interface FooterProps {
  data: FooterData;
  company: CompanyData;
  links: LinkItem[];
}

export interface HeaderProps {
  data?: HeaderData;
  company: CompanyData;
}

export interface AboutUsProps {
  data?: AboutUsData;
  showButton?: boolean;
}

export interface BeforeAfterProps {
  data?: BeforeAfterData;
}

export interface BlogDetailProps {
  data?: BlogDetailData;
}

export interface BlogGridProps {
  data?: BlogGridData;
}

export interface BlogsProps {
  data?: BlogsData;
  tone?: "white" | "main" | "tint";
}

export interface BookingFormProps {
  data?: BookingData;
}

export interface CertificationsProps {
  data?: CertificationsData;
}

export interface CleaningMethodsProps {
  data?: CleaningMethodsData;
}

export interface ContactProps {
  data?: ContactData;
  form?: EnquiryFormData;
  company: CompanyData;
}

export interface CtaProps {
  data?: CtaData;
  tone?: "main" | "tint" | "white";
}

export interface EnquiryFormProps {
  data?: EnquiryFormData;
}

export interface FaqProps {
  data?: FaqData;
  tone?: "main" | "tint";
}

export interface GalleryProps {
  data?: GalleryData;
}

export interface HeroSectionProps {
  data?: HeroData;
}

export interface IndustriesProps {
  data?: IndustriesData;
}

export interface InspectionIncludesProps {
  data?: InspectionIncludesData;
}

export interface LegalContentProps {
  data?: LegalData;
}

export interface NewsletterProps {
  data?: NewsletterData;
}

export interface NotFoundProps {
  data?: NotFoundData;
}

export interface PlansProps {
  data?: PlansData;
  tone?: "tint" | "white";
}

export interface ProcessProps {
  data?: ProcessData;
  tone?: "white" | "tint";
}

export interface ProjectDetailProps {
  data?: ProjectDetailData;
}

export interface ProjectsProps {
  data?: ProjectsData;
  tone?: "main" | "tint";
  layout?: "row" | "grid";
}

export interface ProjectsFilterProps {
  items: ProjectItem[];
  filters: OptionItem[];
  filterLabel: string;
  detailsText: string;
  pagination?: PaginationData;
}

export interface PromisesProps {
  data?: PromisesData;
}

export interface RelatedServicesProps {
  heading?: HeadingData;
  ids?: string[];
  services?: ServiceItem[];
  detailsText: string;
}

export interface ReviewsProps {
  data?: ReviewsData;
}

export interface ServiceOverviewProps {
  data?: ServiceOverviewData;
  service?: ServiceItem;
}

export interface ServicesProps {
  data?: ServicesData;
}

export interface ServicesFilterProps {
  items: ServiceItem[];
  filters: OptionItem[];
  filterLabel: string;
  detailsText: string;
  pagination?: PaginationData;
}

export interface SitemapProps {
  data?: SitemapData;
}

export interface StatsProps {
  data?: StatsData;
}

export interface TeamProps {
  data?: TeamData;
  limit?: number;
  tone?: "white" | "tint";
}

export interface TestimonialsProps {
  data?: TestimonialsData;
  tone?: "white" | "tint";
}

export interface TimelineProps {
  data?: TimelineData;
}

export interface ValuesProps {
  data?: ValuesData;
}

export interface VisitStepsProps {
  data?: VisitStepsData;
}

export interface WhyChooseUsProps {
  data?: WhyChooseUsData;
}

export interface BlogCardProps {
  item: BlogItem;
  readMoreText: string;
}

export interface CompareSliderProps {
  firstImage: string;
  firstImageAlt: string;
  secondImage: string;
  secondImageAlt: string;
  firstLabel: string;
  secondLabel: string;
  handleLabel: string;
  /** extra marks drawn over the second image (the thermal hot spots) */
  children?: ReactNode;
  className?: string;
}

export interface FormSuccessProps {
  name: string;
  title: string;
  message: string;
  leaving: boolean;
  visibleFor: number;
  onClose: () => void;
  closeLabel: string;
  className: string;
}

export interface SpinnerProps {
  className: string;
}

export interface IconProps {
  name: string;
  className?: string;
}

export interface LogoProps {
  company: CompanyData;
  className: string;
  tone?: "light" | "dark";
}

export interface PaginationProps {
  data: PaginationData;
  current: number;
  count: number;
  onChange: (page: number) => void;
}

export interface ProjectCardProps {
  item: ProjectItem;
  detailsText: string;
}

export interface ScrollToTopProps {
  children: ReactNode;
}

export interface SectionHeadingProps {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
  align?: "left" | "center";
  /** "light" on dark blue, "dark" on white */
  tone?: "light" | "dark";
  /** the heading as the page's main title (the hero), or a section title */
  as?: "h1" | "h2";
  className?: string;
}

export interface SectionLabelProps {
  label: string;
  light?: boolean;
  center?: boolean;
}

export interface ServiceCardProps {
  item: ServiceItem;
  detailsText: string;
}

export interface StarsProps {
  count: number;
  max?: number;
  className?: string;
}

export interface SwipeListProps {
  children: ReactNode;
  className?: string;
  label: string;
}
