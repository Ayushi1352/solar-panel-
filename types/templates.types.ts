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
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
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
  watermark: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badge: {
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

export interface PaginationData {
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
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

export interface RelatedServicesData extends HeadingData {
  detailsText: string;
  serviceIds: string[];
}

export interface CleaningMethodsData extends HeadingData {
  bestForLabel: string;
  items: { id: string; icon: string; title: string; text: string; water: string; time: string; bestFor: string; tag?: string }[];
  waterLabel: string;
  timeLabel: string;
}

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

export interface ProjectDetailData {
  label: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  info: {
    title: string;
    items: { id: string; icon: string; label: string; value: string }[];
  };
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

export interface ReviewsData extends HeadingData {
  items: TestimonialItem[];
}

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

export interface SolvexaSections {
  Header?: { variants?: { SolarHeader1?: HeaderData } };
  Hero?: { variants?: { SolarHero1?: HeroData } };
  AboutUs?: { variants?: { SolarAboutUs1?: AboutUsData } };
  Services?: { variants?: { SolarServices1?: ServicesData; SolarServices2?: ServicesData } };
  BeforeAfter?: { variants?: { SolarBeforeAfter1?: BeforeAfterData; SolarBeforeAfter2?: BeforeAfterData } };
  Process?: { variants?: { SolarProcess1?: ProcessData; SolarProcess2?: ProcessData } };
  Plans?: { variants?: { SolarPlans1?: PlansData } };
  Projects?: { variants?: { SolarProjects1?: ProjectsData; SolarProjects2?: ProjectsData; SolarProjects3?: ProjectsData } };
  Why?: { variants?: { SolarWhy1?: WhyData } };
  Testimonials?: { variants?: { SolarTestimonials1?: TestimonialsData } };
  Faq?: { variants?: { SolarFaq1?: FaqData; SolarFaq2?: FaqData } };
  Blogs?: { variants?: { SolarBlogs1?: BlogsData; SolarBlogs2?: BlogsData } };
  Cta?: { variants?: { SolarCta1?: CtaData; SolarCta2?: CtaData } };
  Stats?: { variants?: { SolarStats1?: StatsData } };
  Values?: { variants?: { SolarValues1?: ValuesData } };
  Timeline?: { variants?: { SolarTimeline1?: TimelineData } };
  Certifications?: { variants?: { SolarCertifications1?: CertificationsData } };
  Team?: { variants?: { SolarTeam1?: TeamData } };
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
  ServiceOverview?: { variants?: { SolarServiceOverview1?: ServiceOverviewData } };
  RelatedServices?: { variants?: { SolarRelatedServices1?: RelatedServicesData } };
  LegalContent?: { variants?: { SolarLegal1?: LegalData; SolarLegal2?: LegalData } };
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
  "template-1": {
    shared: {
      Header: string;
      Footer: string;
    };
    pages: Record<string, { components: TemplateComponentEntry[] }>;
  };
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
