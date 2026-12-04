import { createElement, type ComponentType, type ReactNode } from "react";

import {
  AboutSection,
  AccommodationDetailsSection,
  AccommodationOverviewSection,
  AmenityListSection,
  AwardsSection,
  CareersSection,
  CaseStudiesSection,
  ContactForm,
  ContactSection,
  HostProfileSection,
  HouseRulesSection,
  LocationSection,
  OpeningHoursSection,
  PartnersSection,
  ServiceOptionsSection,
  ServicesSection,
  TeamSection,
} from "../../components/business";
import {
  AvailabilityCalendar,
  AvailabilityManager,
  AvailabilitySearchSection,
  BookingSection,
  CartSummarySection,
  CategoriesSection,
  CheckoutSection,
  CommerceBenefitsSection,
  DietaryInformation,
  DishCard,
  GiftVoucherSection,
  PaymentMethodSelector,
  ProductDetailsSection,
  ProductGallerySection,
  ProductGridSection,
  RatePlansSection,
  RestaurantMenuSection,
  StaySummarySection,
  TableReservationSection,
} from "../../components/commerce";
import {
  BlogSection,
  ChangelogSection,
  ContentSection,
  EventSection,
  GallerySection,
  LocalGuideSection,
  ResourceSection,
  TimelineSection,
  VideoSection,
} from "../../components/content";
import {
  DashboardActivityFeed,
  DashboardHeader,
  DashboardOverviewSection,
  DashboardProgressCard,
  DashboardShell,
  DashboardStatCard,
  DashboardStatGroup,
} from "../../components/dashboard";
import { ActivitySection } from "../../components/activity";
import { OnboardingSection } from "../../components/onboarding";
import {
  DashboardBreadcrumbs,
  DashboardMobileNavigation,
  DashboardNavigation,
  DashboardSidebar,
  DashboardTopbar,
  DashboardUserMenu,
  LocaleSwitcher,
  SiteHeader,
} from "../../components/navigation";
import {
  ProjectCard,
  ProjectGrid,
  ProjectHeader,
  ProjectList,
  ProjectMembers,
  ProjectProgress,
  ProjectStatusBadge,
} from "../../components/project";
import {
  EmptyStatePanel,
  EmptyStateSection,
  MetricComparison,
} from "../../components/data-display";
import {
  FormActions,
  ProfileHeader,
  SecurityMethodCard,
  SettingsGroup,
  SettingsRow,
  SettingsSection,
} from "../../components/settings";
import {
  ConfirmAction,
  ErrorStatePanel,
  NotificationItem,
  NotificationList,
} from "../../components/feedback";
import {
  AuditLogViewer,
  BlockEditor,
  CmsShell,
  ContentEditor,
  ContentList,
  EditorialCalendar,
  LocalizationEditor,
  PublishScheduler,
  RelationshipField,
  RevisionHistory,
  WebhookManagement,
} from "../../components/cms";
import {
  AssetDetailsPanel,
  AssetPickerDialog,
  MediaField,
  MediaLibrary,
} from "../../components/media";
import { FooterSection } from "../../components/footer";
import {
  AgencyHero,
  AsymmetricHero,
  CampaignHero,
  CenteredHero,
  ComingSoonHero,
  DashboardWelcomeHero,
  FullScreenHero,
  Hero,
  ImageHero,
  MinimalHero,
  RestaurantHero,
  SearchHero,
  SplitHero,
  VideoHero,
} from "../../components/hero";
import {
  AnnouncementSection,
  BenefitsSection,
  CodeShowcaseSection,
  ComparisonSection,
  CTASection,
  FAQSection,
  FeaturesSection,
  GuestReviewsSection,
  HowItWorksSection,
  IntegrationsSection,
  LogoCloudSection,
  PricingSection,
  ProductShowcaseSection,
  RoadmapSection,
  SecuritySection,
  StatsSection,
  TestimonialsSection,
  UseCasesSection,
  WaitlistSection,
} from "../../components/marketing";
import type { PiecePreviewDefinition, PiecePreviewRegistry } from "../types";
import type { PieceType } from "../../zod";

const PREVIEW_IMAGE =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="640" height="420" ' +
  'viewBox="0 0 640 420"%3E%3Crect width="640" height="420" fill="%23dbeafe"/%3E' +
  '%3Ccircle cx="460" cy="120" r="72" fill="%2393c5fd"/%3E' +
  '%3Cpath d="M0 340 190 190l130 110 120-95 200 160v55H0z" fill="%2360a5fa"/%3E%3C/svg%3E';

const PREVIEW_AVATAR =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ' +
  'viewBox="0 0 96 96"%3E%3Crect width="96" height="96" rx="48" fill="%23fef3c7"/%3E' +
  '%3Ccircle cx="48" cy="37" r="17" fill="%23b77952"/%3E' +
  '%3Cpath d="M15 96c2-22 15-34 33-34s31 12 33 34" fill="%233b82f6"/%3E%3C/svg%3E';

const createPreviewAvatar = () =>
  createElement("img", {
    src: PREVIEW_AVATAR,
    alt: "",
    width: 32,
    height: 32,
    style: { objectFit: "cover" },
  });

const previewImage = {
  src: PREVIEW_IMAGE,
  alt: "Illustrated blue mountain landscape",
  width: 640,
  height: 420,
};

const PREVIEW_VIDEO =
  "data:video/mp4;base64," +
  "AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAANFbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAA+gAAQAAAQAA" +
  "AAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAA" +
  "Am90cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+gAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAA" +
  "AAAAAAAAAAAAAABAAAAAAKAAAABaAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPoAAAAAAABAAAAAAHnbWRpYQAAACBtZGhk" +
  "AAAAAAAAAAAAAAAAAABAAAAAQABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABkm1p" +
  "bmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAVJzdGJsAAAAunN0c2QA" +
  "AAAAAAAAAQAAAKphdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAKAAWgBIAAAASAAAAAAAAAABFUxhdmM2Mi4yOC4xMDEgbGli" +
  "eDI2NAAAAAAAAAAAAAAAGP//AAAAMGF2Y0MBQsAK/+EAGGdCwAraCjfkwEQAAAMABAAAAwBAPEiagAEABWjOAlyAAAAAEHBhc3AA" +
  "AAABAAAAAQAAABRidHJ0AAAAAAAAHdAAAAAAAAAAGHN0dHMAAAAAAAAAAQAAAAgAAAgAAAAAFHN0c3MAAAAAAAAAAQAAAAEAAAAc" +
  "c3RzYwAAAAAAAAABAAAAAQAAAAgAAAABAAAANHN0c3oAAAAAAAAAAAAAAAgAAALtAAAACgAAAAoAAAB3AAAAGgAAABQAAAAKAAAA" +
  "CgAAABRzdGNvAAAAAAAAAAEAAAN1AAAAYnVkdGEAAABabWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAA" +
  "AAAtaWxzdAAAACWpdG9vAAAAHWRhdGEAAAABAAAAAExhdmY2Mi4xMi4xMDEAAAAIZnJlZQAAA8JtZGF0AAACUwYF//9P3EXpvebZ" +
  "SLeWLNgg2SPu73gyNjQgLSBjb3JlIDE2NSByMzIyMiBiMzU2MDVhIC0gSC4yNjQvTVBFRy00IEFWQyBjb2RlYyAtIENvcHlsZWZ0" +
  "IDIwMDMtMjAyNSAtIGh0dHA6Ly93d3cudmlkZW9sYW4ub3JnL3gyNjQuaHRtbCAtIG9wdGlvbnM6IGNhYmFjPTAgcmVmPTEgZGVi" +
  "bG9jaz0wOjA6MCBhbmFseXNlPTA6MCBtZT1kaWEgc3VibWU9MCBwc3k9MSBwc3lfcmQ9MS4wMDowLjAwIG1peGVkX3JlZj0wIG1l" +
  "X3JhbmdlPTE2IGNocm9tYV9tZT0xIHRyZWxsaXM9MCA4eDhkY3Q9MCBjcW09MCBkZWFkem9uZT0yMSwxMSBmYXN0X3Bza2lwPTEg" +
  "Y2hyb21hX3FwX29mZnNldD0wIHRocmVhZHM9MyBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNp" +
  "bWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0w" +
  "IGtleWludD0yNTAga2V5aW50X21pbj04IHNjZW5lY3V0PTAgaW50cmFfcmVmcmVzaD0wIHJjPWNyZiBtYnRyZWU9MCBjcmY9MzUu" +
  "MCBxY29tcD0wLjYwIHFwbWluPTAgcXBtYXg9NjkgcXBzdGVwPTQgaXBfcmF0aW89MS40MCBhcT0wAIAAAACSZYiEOhGKAAIH8cDH" +
  "AZOTk5OTk5OTk666664WwHABFBIWlsHgZkHgZnB4GZB4GZ/xBCQgABABUXS7geYpYeYpftaeuuuuuuuFsBwAiggzLf4OgRkHQIzg" +
  "6BGQdAjODaGINeTSbgdMcsOmOW1p66666667W1rrrmxQAD0cAAQBI4A2tra2tra2tra11111111114AAAAAGQZogegewAAAABkGa" +
  "QCqB7AAAAHNBmmAyvV/q/1f6v9X+r/V/q/1f6vn8/n8/n/iLugaBu6BoHCC1OZOZ22+d8/n8/n8/n8/8XYNg3dg2Dd4QWuQyQzpp" +
  "zvn8/n8/n8/n865/P5/P/W/1v9b/W/1v9b/W/1v9b/W+fF4jxHiPEeI8R4jxHiPAAAAAFkGagDaCHPUHcyDuZ/Fc9cHxkHxnwRwA" +
  "AAAQQZqgPoNcXd934QWv6aYIoAAAAAZBmsA+gewAAAAGQZrgEKB7";

const previewVideo = {
  src: PREVIEW_VIDEO,
  type: "video/mp4",
  poster: PREVIEW_IMAGE,
};

const preview = <TType extends PieceType, TProps extends object>(
  type: TType,
  name: string,
  Component: ComponentType<TProps>,
  previewProps: TProps,
): PiecePreviewDefinition & Readonly<{ type: TType }> => ({
  type,
  name,
  previewProps,
  renderPreview: () => createElement(Component, previewProps),
});

const customPreview = <TType extends PieceType>(
  type: TType,
  name: string,
  renderPreview: () => ReactNode,
): PiecePreviewDefinition & Readonly<{ type: TType }> => ({
  type,
  name,
  renderPreview,
});

const previewAsset = {
  id: "preview-image",
  folderId: "preview-folder",
  originalName: "mountain-landscape.svg",
  displayName: "Mountain landscape",
  kind: "image" as const,
  mimeType: "image/svg+xml",
  size: 128,
  status: "ready" as const,
  previewUrl: PREVIEW_IMAGE,
  width: 640,
  height: 420,
  altText: previewImage.alt,
  caption: "A local preview illustration",
  title: "Mountain landscape",
  description: "A deterministic local SVG fixture.",
  tags: ["landscape", "preview"],
  hotspots: [],
  focalPoint: null,
  variants: [],
  usages: [],
};

const previewFolders = [
  { id: "preview-folder", parentId: null, name: "Preview assets" },
];

const previewLibraryProps = {
  assets: [previewAsset],
  folders: previewFolders,
  canUpload: false,
  showDetailsPanel: false,
  defaultQuery: {
    search: "",
    kind: "all" as const,
    status: "all" as const,
    tag: null,
    sortBy: "name" as const,
    sortDirection: "asc" as const,
    page: 1,
    pageSize: 12,
    view: "grid" as const,
    folderId: null,
  },
};

const previewContentType = {
  kind: "collection" as const,
  name: "Article",
  fields: {
    title: { type: "text" as const, label: "Title", required: true },
    summary: { type: "textarea" as const, label: "Summary", rows: 3 },
  },
};

export const piecePreviewRegistry = {
  hero: preview(
    "hero",
    "Hero",
    Hero,
    {
      eyebrow: "Thoughtful by design",
      title: "Make room for your next idea",
      description: "A clear introduction to a calm, considered product.",
      backgroundImage: PREVIEW_IMAGE,
      overlay: "medium",
      theme: "light",
    },
  ),
  "split-hero": preview(
    "split-hero",
    "Split hero",
    SplitHero,
    {
      eyebrow: "Built for teams",
      title: "Work that moves forward",
      description: "Bring your projects, people, and plans together.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "asymmetric-hero": preview(
    "asymmetric-hero",
    "Asymmetric hero",
    AsymmetricHero,
    {
      eyebrow: "Independent studio",
      title: "Ideas with a little more character",
      description: "A flexible introduction for a creative business.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "centered-hero": preview(
    "centered-hero",
    "Centered hero",
    CenteredHero,
    {
      eyebrow: "A better everyday",
      title: "Find your focus",
      description: "A centered introduction with a little breathing room.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "full-screen-hero": preview(
    "full-screen-hero",
    "Full-screen hero",
    FullScreenHero,
    {
      title: "A place to slow down",
      description: "A welcoming stay surrounded by the landscape.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "video-hero": preview(
    "video-hero",
    "Video hero",
    VideoHero,
    {
      eyebrow: "A moving picture",
      title: "See the bigger picture",
      description: "A cinematic introduction with a local poster image.",
      backgroundVideo: previewVideo,
    },
  ),
  "image-hero": preview(
    "image-hero",
    "Image hero",
    ImageHero,
    {
      eyebrow: "Made to be seen",
      title: "A story in every detail",
      description: "A media-led introduction using a local illustration.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "minimal-hero": preview(
    "minimal-hero",
    "Minimal hero",
    MinimalHero,
    {
      eyebrow: "Field notes",
      title: "A quieter point of view",
      description: "A simple heading and introduction for editorial pages.",
    },
  ),
  "agency-hero": preview(
    "agency-hero",
    "Agency hero",
    AgencyHero,
    {
      eyebrow: "Independent creative studio",
      title: "Good work starts with good questions",
      description: "Strategy, design, and technology for ambitious teams.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "restaurant-hero": preview(
    "restaurant-hero",
    "Restaurant hero",
    RestaurantHero,
    {
      eyebrow: "Seasonal kitchen",
      title: "Gather around the table",
      description: "Local ingredients, generous plates, and a warm welcome.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "dashboard-welcome-hero": preview(
    "dashboard-welcome-hero",
    "Dashboard welcome hero",
    DashboardWelcomeHero,
    {
      eyebrow: "Monday, October 12",
      title: "Good morning, Alex",
      description: "Here is the latest from your workspace.",
    },
  ),
  "campaign-hero": preview(
    "campaign-hero",
    "Campaign hero",
    CampaignHero,
    {
      eyebrow: "Autumn collection",
      title: "Make the season your own",
      description: "A short-lived campaign with a strong visual story.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "coming-soon-hero": preview(
    "coming-soon-hero",
    "Coming soon hero",
    ComingSoonHero,
    {
      eyebrow: "Opening soon",
      title: "Something good is on its way",
      description: "Leave a little space for what comes next.",
    },
  ),
  "search-hero": preview(
    "search-hero",
    "Search hero",
    SearchHero,
    {
      eyebrow: "Find your next stay",
      title: "A good place to begin",
      description: "Search a hand-picked collection of welcoming places.",
      backgroundImage: PREVIEW_IMAGE,
    },
  ),
  "announcement-section": preview(
    "announcement-section",
    "Announcement section",
    AnnouncementSection,
    {
      variant: "dismissible",
      message: "New season, new stories — explore the latest collection.",
      dismissible: true,
      dismissLabel: "Dismiss announcement",
    },
  ),
  "logo-cloud-section": preview(
    "logo-cloud-section",
    "Logo cloud section",
    LogoCloudSection,
    {
      title: "Trusted by thoughtful teams",
      logos: [
        {
          id: "northstar",
          name: "Northstar",
          alt: "Northstar",
          src: PREVIEW_IMAGE,
        },
        {
          id: "fieldwork",
          name: "Fieldwork",
          alt: "Fieldwork",
          src: PREVIEW_IMAGE,
        },
      ],
    },
  ),
  "features-section": preview(
    "features-section",
    "Features section",
    FeaturesSection,
    {
      title: "Everything in its right place",
      description: "Small details make a smoother working day.",
      items: [
        {
          id: "shared-workspace",
          title: "A shared workspace",
          description: "Keep plans and conversations close together.",
          icon: "✦",
        },
        {
          id: "clear-progress",
          title: "Clear progress",
          description: "See what is moving and what needs attention.",
          icon: "↗",
        },
      ],
    },
  ),
  "product-showcase-section": preview(
    "product-showcase-section",
    "Product showcase section",
    ProductShowcaseSection,
    {
      title: "Made for the way you work",
      items: [
          {
            id: "workspace",
            title: "A calmer workspace",
            description: "Bring everyday work into one clear view.",
            media: createElement("img", {
              src: PREVIEW_IMAGE,
              alt: "Product workspace preview",
            }),
          },
        ],
    },
  ),
  "integrations-section": preview(
    "integrations-section",
    "Integrations section",
    IntegrationsSection,
    {
      title: "Works with your everyday tools",
      items: [
          {
            id: "calendar",
            name: "Calendar",
            category: "Productivity",
            description: "Keep important dates in sync.",
            logo: "C",
          },
          {
            id: "mail",
            name: "Mail",
            category: "Communication",
            description: "Bring conversations into context.",
            logo: "M",
          },
        ],
    },
  ),
  "use-cases-section": preview(
    "use-cases-section",
    "Use cases section",
    UseCasesSection,
    {
      title: "A fit for every kind of team",
      items: [
        {
          id: "design",
          title: "Design teams",
          description: "Share work, gather feedback, and stay in flow.",
          persona: "Creative teams",
        },
        {
          id: "operations",
          title: "Operations",
          description: "Make the moving parts easier to manage.",
          persona: "Operations leads",
        },
      ],
    },
  ),
  "security-section": preview(
    "security-section",
    "Security section",
    SecuritySection,
    {
      title: "Security that feels considered",
      items: [
        {
          id: "encryption",
          title: "Encrypted by default",
          description: "Your information is protected in transit and at rest.",
          label: "Encryption",
          value: "AES-256",
        },
        {
          id: "access",
          title: "Access you control",
          description: "Manage permissions for every workspace.",
          label: "Access",
          value: "Role-based",
        },
      ],
    },
  ),
  "pricing-section": preview(
    "pricing-section",
    "Pricing section",
    PricingSection,
    {
      title: "Simple plans for growing teams",
      plans: [
        {
          id: "starter",
          name: "Starter",
          description: "For small teams getting organized.",
          prices: [{ amount: "$12", currency: "USD", interval: "per user / month" }],
          features: [
            { id: "projects", label: "Unlimited projects", included: true },
            { id: "support", label: "Priority support", included: false },
          ],
        },
      ],
    },
  ),
  "code-showcase-section": preview(
    "code-showcase-section",
    "Code showcase section",
    CodeShowcaseSection,
    {
      title: "A small example",
      items: [
          {
            id: "hello",
            language: "tsx",
            title: "Welcome.tsx",
            code: "export const Welcome = () => <h1>Hello, world</h1>;",
          },
        ],
      copyable: false,
      editable: false,
    },
  ),
  "roadmap-section": preview(
    "roadmap-section",
    "Roadmap section",
    RoadmapSection,
    {
      title: "What we are working on",
      items: [
        {
          id: "workspace-home",
          title: "A more useful home",
          status: "in-progress",
          date: "Q2",
          description: "A clearer overview of the work ahead.",
          progress: 60,
        },
        {
          id: "shared-templates",
          title: "Shared templates",
          status: "planned",
          date: "Q3",
        },
      ],
    },
  ),
  "benefits-section": preview(
    "benefits-section",
    "Benefits section",
    BenefitsSection,
    {
      title: "A little more breathing room",
      items: [
        {
          id: "less-context-switching",
          title: "Less context switching",
          description: "Keep the details you need close at hand.",
        },
        {
          id: "more-clarity",
          title: "More clarity",
          description: "Understand priorities without another meeting.",
        },
      ],
    },
  ),
  "stats-section": preview(
    "stats-section",
    "Stats section",
    StatsSection,
    {
      title: "Small changes, meaningful progress",
      items: [
        { id: "teams", label: "Teams supported", value: "2,400+" },
        { id: "time", label: "Hours returned", value: "18k" },
      ],
    },
  ),
  "testimonials-section": preview(
    "testimonials-section",
    "Testimonials section",
    TestimonialsSection,
    {
      title: "A better way to do the work",
      items: [
          {
            id: "maya",
            quote: "Our team finally has one place to see what matters.",
            author: "Maya Chen",
            role: "Design lead",
            organization: "Fieldwork",
          },
        ],
    },
  ),
  "guest-reviews-section": preview(
    "guest-reviews-section",
    "Guest reviews section",
    GuestReviewsSection,
    {
      title: "A stay guests remember",
      reviews: [
          {
            id: "review-one",
            quote: "A peaceful place, thoughtful details, and a lovely welcome.",
            author: "Jordan Lee",
            rating: 5,
            date: "September 2026",
          },
        ],
    },
  ),
  "cta-section": preview(
    "cta-section",
    "Call to action section",
    CTASection,
    {
      eyebrow: "Ready when you are",
      title: "Make space for your next good idea",
      description: "Start with a workspace that helps your team focus.",
    },
  ),
  "faq-section": preview(
    "faq-section",
    "FAQ section",
    FAQSection,
    {
      title: "A few helpful answers",
      items: [
        {
          id: "getting-started",
          question: "How do we get started?",
          answer: "Create a workspace and invite your team when you are ready.",
        },
        {
          id: "change-plan",
          question: "Can we change plans later?",
          answer: "Yes. You can update your plan as your team grows.",
        },
      ],
    },
  ),
  "how-it-works-section": preview(
    "how-it-works-section",
    "How it works section",
    HowItWorksSection,
    {
      title: "A simple way to get moving",
      steps: [
          {
            id: "gather",
            title: "Gather your work",
            description: "Bring projects and conversations into one place.",
          },
          {
            id: "move",
            title: "Move forward together",
            description: "Make the next step clear for everyone.",
          },
        ],
    },
  ),
  "waitlist-section": preview(
    "waitlist-section",
    "Waitlist section",
    WaitlistSection,
    {
      title: "Be the first to know",
      description: "Get a note when the next chapter is ready.",
      submitLabel: "Join the waitlist",
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      loading: false,
    },
  ),
  "comparison-section": preview(
    "comparison-section",
    "Comparison section",
    ComparisonSection,
    {
      title: "Choose what works for you",
      options: [
        { id: "basic", title: "Basic", description: "The essentials" },
        { id: "plus", title: "Plus", description: "A little more room" },
      ],
      features: [
        {
          id: "projects",
          label: "Projects",
          values: { basic: "5", plus: "Unlimited" },
        },
        {
          id: "support",
          label: "Support",
          values: { basic: "Email", plus: "Priority" },
        },
      ],
    },
  ),
  "product-grid-section": preview(
    "product-grid-section",
    "Product grid section",
    ProductGridSection,
    {
      title: "Made for the everyday",
      items: [
        {
          id: "ceramic-cup",
          name: "Everyday cup",
          price: { amount: 28, currency: "USD" },
          image: previewImage,
          description: "A sturdy stoneware cup for slow mornings.",
        },
      ],
    },
  ),
  "gift-voucher-section": preview(
    "gift-voucher-section",
    "Gift voucher section",
    GiftVoucherSection,
    {
      title: "Give a little good",
      vouchers: [
        {
          id: "gift-50",
          name: "$50 gift voucher",
          price: { amount: 50, currency: "USD" },
          image: previewImage,
          description: "A thoughtful gift, ready whenever they are.",
        },
      ],
      purchaseLabel: "Choose voucher",
    },
  ),
  "categories-section": preview(
    "categories-section",
    "Categories section",
    CategoriesSection,
    {
      title: "Find your favorite",
      items: [
        {
          id: "tableware",
          title: "Tableware",
          image: previewImage,
          description: "Pieces for everyday rituals.",
        },
      ],
    },
  ),
  "product-gallery-section": preview(
    "product-gallery-section",
    "Product gallery section",
    ProductGallerySection,
    {
      title: "A closer look",
      images: [
          { ...previewImage, id: "detail-one" },
          { ...previewImage, id: "detail-two", alt: "Landscape detail" },
        ],
      lightbox: false,
      zoom: false,
    },
  ),
  "cart-summary-section": preview(
    "cart-summary-section",
    "Cart summary section",
    CartSummarySection,
    {
      title: "Your basket",
      items: [
        {
          id: "ceramic-cup",
          name: "Everyday cup",
          quantity: 2,
          unitPrice: { amount: 28, currency: "USD" },
          lineTotal: { amount: 56, currency: "USD" },
          image: previewImage,
        },
      ],
      totals: {
        subtotal: { amount: 56, currency: "USD" },
        total: { amount: 56, currency: "USD" },
      },
    },
  ),
  "product-details-section": preview(
    "product-details-section",
    "Product details section",
    ProductDetailsSection,
    {
      product: {
          id: "ceramic-cup",
          name: "Everyday cup",
          description: "A handmade stoneware cup with a comfortable, rounded handle.",
          media: [previewImage],
          price: { amount: 28, currency: "USD" },
          features: ["Hand-finished stoneware", "Dishwasher safe"],
        },
    },
  ),
  "booking-section": preview(
    "booking-section",
    "Booking section",
    BookingSection,
    {
      title: "Plan your visit",
      description: "Choose a time that works for you.",
      steps: [
        { id: "date", title: "Choose a date" },
        { id: "details", title: "Your details" },
      ],
      currentStepId: "date",
      loading: false,
    },
  ),
  "availability-search-section": preview(
    "availability-search-section",
    "Availability search section",
    AvailabilitySearchSection,
    {
      title: "Find your stay",
      accommodations: [
          {
            id: "garden-suite",
            name: "Garden suite",
            description: "A quiet suite for two.",
          },
        ],
      defaultValue: {
          checkIn: null,
          checkOut: null,
          accommodationId: "garden-suite",
          flexibleDates: false,
          guests: { adults: 2, children: 0 },
        },
      submitLabel: "Check availability",
      onSubmit: () => {},
    },
  ),
  "rate-plans-section": preview(
    "rate-plans-section",
    "Rate plans section",
    RatePlansSection,
    {
      title: "Choose your stay",
      plans: [
        {
          id: "breakfast",
          name: "Bed and breakfast",
          description: "Start the day with a seasonal breakfast.",
          pricePerNight: { amount: 185, currency: "USD" },
          includedServices: [
            { id: "breakfast", label: "Breakfast included" },
            { id: "wifi", label: "Complimentary Wi-Fi" },
          ],
          featured: true,
          onSelect: () => {},
        },
      ],
    },
  ),
  "stay-summary-section": preview(
    "stay-summary-section",
    "Stay summary section",
    StaySummarySection,
    {
      accommodation: {
        name: "The Garden Suite",
        description: "A bright, restful room with a private terrace.",
        image: previewImage,
      },
      checkIn: new Date("2026-10-12T15:00:00.000Z"),
      checkOut: new Date("2026-10-15T11:00:00.000Z"),
      guests: { adults: 2, children: 0 },
      nights: 3,
      total: { amount: 555, currency: "USD" },
      locale: "en-US",
    },
  ),
  "dietary-information": preview(
    "dietary-information",
    "Dietary information",
    DietaryInformation,
    {
      tags: [
        { id: "vegetarian", label: "Vegetarian" },
        { id: "gluten-free", label: "Gluten-free" },
      ],
      allergens: [{ id: "dairy", label: "Dairy" }],
      variant: "compact",
    },
  ),
  "dish-card": preview(
    "dish-card",
    "Dish card",
    DishCard,
    {
      dish: {
        id: "roasted-carrots",
        name: "Honey-roasted carrots",
        description: "Whipped feta, toasted seeds, and garden herbs.",
        price: { amount: 16, currency: "USD" },
        image: previewImage,
        dietaryTags: [{ id: "vegetarian", label: "Vegetarian" }],
        featured: true,
      },
    },
  ),
  "restaurant-menu-section": preview(
    "restaurant-menu-section",
    "Restaurant menu section",
    RestaurantMenuSection,
    {
      title: "From our kitchen",
      menus: [
          {
            id: "dinner",
            title: "Dinner",
            description: "A few favorites from the evening menu.",
            categories: [
              {
                id: "small-plates",
                title: "Small plates",
                dishes: [
                  {
                    id: "roasted-carrots",
                    name: "Honey-roasted carrots",
                    description: "Whipped feta and garden herbs.",
                    price: { amount: 16, currency: "USD" },
                    image: previewImage,
                  },
                ],
              },
            ],
          },
        ],
    },
  ),
  "table-reservation-section": preview(
    "table-reservation-section",
    "Table reservation section",
    TableReservationSection,
    {
      title: "Save a seat",
      defaultValue: {
          date: null,
          time: null,
          partySize: 2,
          seating: "any",
          seatingPreference: "",
          specialRequests: "",
          guestName: "",
          email: "",
          phone: "",
        },
      loading: false,
      disabled: false,
    },
  ),
  "commerce-benefits-section": preview(
    "commerce-benefits-section",
    "Commerce benefits section",
    CommerceBenefitsSection,
    {
      title: "A little extra care",
      items: [
          { id: "shipping", title: "Free shipping", description: "On orders over $75." },
          { id: "returns", title: "Easy returns", description: "A simple 30-day return policy." },
        ],
    },
  ),
  "checkout-section": preview(
    "checkout-section",
    "Checkout section",
    CheckoutSection,
    {
      title: "Almost there",
      customerDetails: "Your details",
      billingDetails: "Billing address",
      payment: "Payment details",
      review: "Review your order",
      summary: "One everyday cup · $28.00",
      loading: false,
    },
  ),
  "payment-method-selector": preview(
    "payment-method-selector",
    "Payment method selector",
    PaymentMethodSelector,
    {
      label: "Choose a payment method",
      methods: [
          { id: "card", label: "Credit or debit card", description: "Visa, Mastercard, and more" },
          { id: "wallet", label: "Digital wallet", description: "A quick and secure checkout" },
        ],
      value: "card",
      onValueChange: () => {},
    },
  ),
  "availability-calendar": preview(
    "availability-calendar",
    "Availability calendar",
    AvailabilityCalendar,
    {
      availability: [
          {
            date: new Date("2026-10-12T00:00:00.000Z"),
            status: "available",
            price: { amount: 185, currency: "USD" },
          },
          {
            date: new Date("2026-10-13T00:00:00.000Z"),
            status: "unavailable",
          },
        ],
      months: 1,
      loading: false,
      disabled: true,
    },
  ),
  "availability-manager": preview(
    "availability-manager",
    "Availability manager",
    AvailabilityManager,
    {
      resources: [
          {
            id: "garden-suite",
            name: "Garden suite",
            days: [
              {
                date: new Date("2026-10-12T00:00:00.000Z"),
                status: "available",
                price: { amount: 185, currency: "USD" },
              },
              {
                date: new Date("2026-10-13T00:00:00.000Z"),
                status: "blocked",
              },
            ],
          },
        ],
      initialMonth: new Date("2026-10-01T00:00:00.000Z"),
      loading: false,
      disabled: true,
    },
  ),
  "about-section": preview(
    "about-section",
    "About section",
    AboutSection,
    {
      company: {
        name: "Northstar Studio",
        tagline: "Thoughtful products for everyday life.",
      },
      story: {
        title: "A little about us",
        description: "We build useful things with care, curiosity, and a long view.",
        image: previewImage,
      },
      mission: "Make the everyday a little more considered.",
      images: [previewImage],
    },
  ),
  "accommodation-details-section": preview(
    "accommodation-details-section",
    "Accommodation details section",
    AccommodationDetailsSection,
    {
      accommodation: {
          name: "The Garden Suite",
          description: "A bright suite with a private garden terrace.",
          bedrooms: 1,
          beds: 1,
          bathrooms: 1,
          sleepingArrangements: [
            { id: "king-bed", name: "King bed", description: "One king-sized bed." },
          ],
          highlights: [
            { id: "terrace", label: "Private terrace" },
            { id: "breakfast", label: "Seasonal breakfast" },
          ],
        },
      media: createElement("img", {
          src: PREVIEW_IMAGE,
          alt: "Garden suite landscape",
        }),
    },
  ),
  "accommodation-overview-section": preview(
    "accommodation-overview-section",
    "Accommodation overview section",
    AccommodationOverviewSection,
    {
      title: "Find your kind of quiet",
      items: [
          {
            id: "garden-suite",
            name: "The Garden Suite",
            capacity: 2,
            bedrooms: 1,
            beds: 1,
            bathrooms: 1,
            image: previewImage,
            description: "A restful room with a private terrace.",
            price: { amount: 185, currency: "USD" },
          },
        ],
    },
  ),
  "amenity-list-section": preview(
    "amenity-list-section",
    "Amenity list section",
    AmenityListSection,
    {
      title: "Everything you need",
      categories: [
        {
          id: "comfort",
          name: "In your room",
          items: [
            { id: "wifi", label: "Complimentary Wi-Fi" },
            { id: "coffee", label: "Fresh coffee and tea" },
          ],
        },
      ],
      collapsible: false,
    },
  ),
  "awards-section": preview(
    "awards-section",
    "Awards section",
    AwardsSection,
    {
      title: "Recognized for the details",
      items: [
        {
          id: "design-award",
          title: "Independent Design Award",
          organization: "Design Guild",
          year: "2025",
          logo: previewImage,
        },
      ],
    },
  ),
  "careers-section": preview(
    "careers-section",
    "Careers section",
    CareersSection,
    {
      title: "Come build with us",
      positions: [
        {
          id: "product-designer",
          title: "Product designer",
          department: "Design",
          location: "Remote",
          employmentType: "Full-time",
          description: "Help make useful tools feel effortless.",
        },
      ],
      benefits: [
        { id: "flexibility", title: "Flexible work", description: "Choose the setup that suits you." },
      ],
    },
  ),
  "case-studies-section": preview(
    "case-studies-section",
    "Case studies section",
    CaseStudiesSection,
    {
      title: "Good work, together",
      items: [
        {
          id: "fieldwork-refresh",
          title: "A clearer home for Fieldwork",
          client: "Fieldwork",
          industry: "Creative services",
          challenge: "Bring a growing collection of projects into focus.",
          solution: "A flexible site and a more useful content system.",
          results: "A clearer story from first visit to final detail.",
          image: previewImage,
        },
      ],
    },
  ),
  "contact-form": preview(
    "contact-form",
    "Contact form",
    ContactForm,
    {
      title: "Send us a note",
      fields: [
        { id: "name", name: "name", type: "text", label: "Your name", required: true },
        { id: "email", name: "email", type: "email", label: "Email address", required: true },
        { id: "message", name: "message", type: "textarea", label: "How can we help?" },
      ],
      defaultValue: { name: "", email: "", message: "" },
      submitLabel: "Send message",
      disabled: true,
      onSubmit: () => {},
    },
  ),
  "contact-section": preview(
    "contact-section",
    "Contact section",
    ContactSection,
    {
      title: "We would love to hear from you",
      description: "Tell us what you are working on and we will be in touch.",
      email: "hello@northstar.example",
      phone: "+1 555 0100",
      address: "12 Garden Lane, Portland",
    },
  ),
  "host-profile-section": preview(
    "host-profile-section",
    "Host profile section",
    HostProfileSection,
    {
      title: "Your host",
      host: {
        id: "alex-morgan",
        name: "Alex Morgan",
        role: "Host and local guide",
        avatar: previewImage,
        biography: "Alex loves sharing quiet corners, good coffee, and the best local walks.",
        languages: ["English", "French"],
      },
    },
  ),
  "house-rules-section": preview(
    "house-rules-section",
    "House rules section",
    HouseRulesSection,
    {
      title: "A few things to know",
      categories: [
        {
          id: "arrival",
          title: "Arrival and departure",
          rules: [
            { id: "check-in", label: "Check-in", value: "From 3:00 PM" },
            { id: "check-out", label: "Check-out", value: "By 11:00 AM" },
          ],
        },
      ],
    },
  ),
  "location-section": preview(
    "location-section",
    "Location section",
    LocationSection,
    {
      title: "Find us in the neighborhood",
      locations: [
        {
          id: "northstar-house",
          name: "Northstar House",
          address: "12 Garden Lane, Portland",
          coordinates: { latitude: 45.5231, longitude: -122.6765 },
          image: createElement("img", {
            src: PREVIEW_IMAGE,
            alt: "Northstar House",
          }),
          description: "A short walk from the river and the old town.",
        },
      ],
      mapLabel: "Map preview",
    },
  ),
  "opening-hours-section": preview(
    "opening-hours-section",
    "Opening hours section",
    OpeningHoursSection,
    {
      title: "When we are here",
      openingHours: {
        timeZone: "America/Los_Angeles",
        days: [
          { day: "monday", intervals: [{ opensAt: "09:00", closesAt: "17:00" }] },
          { day: "tuesday", intervals: [{ opensAt: "09:00", closesAt: "17:00" }] },
          { day: "wednesday", intervals: [{ opensAt: "09:00", closesAt: "17:00" }] },
          { day: "thursday", intervals: [{ opensAt: "09:00", closesAt: "17:00" }] },
          { day: "friday", intervals: [{ opensAt: "09:00", closesAt: "16:00" }] },
          { day: "saturday", intervals: [] },
          { day: "sunday", intervals: [] },
        ],
      },
      showStatus: false,
    },
  ),
  "partners-section": preview(
    "partners-section",
    "Partners section",
    PartnersSection,
    {
      title: "People we are glad to know",
      items: [
        {
          id: "fieldwork",
          name: "Fieldwork",
          image: previewImage,
          description: "A thoughtful creative partner.",
          category: "Design",
        },
      ],
    },
  ),
  "service-options-section": preview(
    "service-options-section",
    "Service options section",
    ServiceOptionsSection,
    {
      title: "Make your stay your own",
      services: [
          {
            id: "late-checkout",
            title: "Late checkout",
            description: "Enjoy a slower final morning.",
            inclusion: "optional",
            price: "$25",
          },
          {
            id: "breakfast",
            title: "Breakfast basket",
            description: "A seasonal basket delivered to your door.",
            inclusion: "included",
          },
        ],
    },
  ),
  "services-section": preview(
    "services-section",
    "Services section",
    ServicesSection,
    {
      title: "A thoughtful set of services",
      items: [
        {
          id: "brand-strategy",
          title: "Brand strategy",
          description: "Find the story your team can build around.",
          image: previewImage,
          pricing: "Starting at $2,400",
        },
      ],
    },
  ),
  "team-section": preview(
    "team-section",
    "Team section",
    TeamSection,
    {
      title: "A small, curious team",
      items: [
        {
          id: "maya-chen",
          name: "Maya Chen",
          role: "Creative director",
          avatar: previewImage,
          biography: "Maya helps teams turn good questions into clear ideas.",
          department: "Design",
        },
      ],
    },
  ),
  "blog-section": preview(
    "blog-section",
    "Blog section",
    BlogSection,
    {
      title: "Notes from the studio",
      items: [
        {
          id: "slow-design",
          title: "The case for a slower first draft",
          excerpt: "Good ideas often need a little room to take shape.",
          image: previewImage,
          author: { name: "Maya Chen", image: previewImage },
          date: "October 8, 2026",
          category: "Studio notes",
          readingTime: "5 min",
        },
      ],
    },
  ),
  "changelog-section": preview(
    "changelog-section",
    "Changelog section",
    ChangelogSection,
    {
      title: "The latest improvements",
      items: [
        {
          id: "v2-4",
          version: "2.4",
          date: "October 2026",
          type: "Improvement",
          description: "A smoother way to organize shared work.",
          categories: [
            {
              name: "Workspace",
              changes: ["A clearer project overview", "More flexible sharing"],
            },
          ],
        },
      ],
    },
  ),
  "content-section": preview(
    "content-section",
    "Content section",
    ContentSection,
    {
      eyebrow: "Our point of view",
      title: "Useful things should feel simple",
      description: "We bring thoughtful design and practical details together.",
      image: previewImage,
      variant: "image-right",
      attribution: "Northstar Studio",
    },
  ),
  "event-section": preview(
    "event-section",
    "Event section",
    EventSection,
    {
      title: "Coming up at Northstar",
      events: [
        {
          id: "open-studio",
          title: "Open studio evening",
          startDate: "2026-10-22T18:00:00.000Z",
          endDate: "2026-10-22T20:00:00.000Z",
          description: "Meet the makers and see what is on the workbench.",
          location: "Northstar Studio",
          category: "Community",
          image: createElement("img", {
            src: PREVIEW_IMAGE,
            alt: "Open studio landscape",
          }),
        },
      ],
      referenceDate: "2026-10-12T00:00:00.000Z",
    },
  ),
  "gallery-section": preview(
    "gallery-section",
    "Gallery section",
    GallerySection,
    {
      title: "A few things we have made",
      items: [
        {
          id: "quiet-morning",
          image: previewImage,
          caption: "A quiet morning in the garden",
          featured: true,
        },
        {
          id: "blue-hour",
          image: { ...previewImage, alt: "Landscape at blue hour" },
          caption: "The last light of the day",
        },
      ],
      lightbox: false,
    },
  ),
  "local-guide-section": preview(
    "local-guide-section",
    "Local guide section",
    LocalGuideSection,
    {
      title: "A few local favorites",
      places: [
        {
          id: "river-walk",
          title: "Riverside walk",
          description: "An easy loop with lovely views.",
          category: "Outdoors",
          thumbnail: createElement("img", {
            src: PREVIEW_IMAGE,
            alt: "Riverside landscape",
          }),
          distance: "0.4 mi",
          travelTime: "10 min walk",
        },
      ],
      mapLabel: "Local area map",
      filterable: false,
    },
  ),
  "resource-section": preview(
    "resource-section",
    "Resource section",
    ResourceSection,
    {
      title: "A few useful resources",
      items: [
        {
          id: "brand-guide",
          title: "A practical brand guide",
          description: "A short guide to making a system feel consistent.",
          metadata: "PDF · 12 pages",
          category: "Guide",
          type: "PDF",
          thumbnail: createElement("img", {
            src: PREVIEW_IMAGE,
            alt: "Brand guide cover",
          }),
          updatedAt: "October 2026",
        },
      ],
      searchable: false,
      filterable: false,
    },
  ),
  "timeline-section": preview(
    "timeline-section",
    "Timeline section",
    TimelineSection,
    {
      title: "A few important milestones",
      items: [
        {
          id: "beginnings",
          title: "A small beginning",
          date: "2021",
          description: "Two friends started with a shared sketchbook.",
          image: previewImage,
        },
        {
          id: "first-studio",
          title: "Our first studio",
          date: "2023",
          description: "A place for making, testing, and learning together.",
        },
      ],
    },
  ),
  "video-section": preview(
    "video-section",
    "Video section",
    VideoSection,
    {
      title: "A short look inside",
      videos: [
        {
          id: "studio-tour",
          title: "A morning at the studio",
          accessibleLabel: "Preview video: a morning at the studio",
          sources: [{ src: previewVideo.src, type: previewVideo.type }],
          poster: PREVIEW_IMAGE,
          thumbnail: PREVIEW_IMAGE,
          duration: "1:24",
          description: "A quiet walk through the Northstar studio.",
        },
      ],
      controls: true,
      autoplay: false,
      muted: true,
      loop: false,
      preload: "none",
    },
  ),
  "dashboard-header": preview(
    "dashboard-header",
    "Dashboard header",
    DashboardHeader,
    {
      eyebrow: "Workspace",
      title: "Good morning, Alex",
      description: "Here is what is happening with your projects.",
    },
  ),
  "dashboard-stat-card": preview(
    "dashboard-stat-card",
    "Dashboard stat card",
    DashboardStatCard,
    {
      label: "Active projects",
      value: "12",
      description: "Across 4 teams",
      trend: { value: "+2", label: "this month", direction: "positive" },
    },
  ),
  "dashboard-stat-group": customPreview(
    "dashboard-stat-group",
    "Dashboard stat group",
    () =>
      createElement(
        DashboardStatGroup,
        {
          label: "Workspace overview",
          columns: 2,
          children: [
            createElement(DashboardStatCard, {
              key: "active-projects",
              label: "Active projects",
              value: "12",
            }),
            createElement(DashboardStatCard, {
              key: "due-this-week",
              label: "Due this week",
              value: "4",
            }),
          ],
        },
      ),
  ),
  "dashboard-activity-feed": preview(
    "dashboard-activity-feed",
    "Dashboard activity feed",
    DashboardActivityFeed,
    {
      title: "Recent activity",
      items: [
          {
            id: "project-updated",
            description: "Maya updated the Northstar launch plan.",
            timestamp: "2 hours ago",
            dateTime: "2026-10-12T08:30:00.000Z",
          },
          {
            id: "task-completed",
            description: "Jordan completed the homepage review.",
            timestamp: "Yesterday",
            dateTime: "2026-10-11T16:00:00.000Z",
          },
        ],
    },
  ),
  "dashboard-progress-card": preview(
    "dashboard-progress-card",
    "Dashboard progress card",
    DashboardProgressCard,
    {
      title: "Launch readiness",
      description: "A few final details before launch.",
      value: 72,
      status: "On track",
    },
  ),
  "dashboard-shell": customPreview(
    "dashboard-shell",
    "Dashboard shell",
    () =>
      createElement(
        DashboardShell,
        {
          sidebar: createElement(DashboardSidebar, {
            label: "Main navigation",
            pathname: "/overview",
            items: [
              { id: "overview", label: "Overview", href: "#" },
              { id: "projects", label: "Projects", href: "#" },
            ],
          }),
          topbar: createElement(DashboardTopbar, {}, "Workspace"),
          sidebarLabel: "Main navigation",
          children: [
            createElement(DashboardHeader, {
              key: "overview-heading",
              title: "Workspace overview",
            }),
            createElement(
              DashboardStatGroup,
              {
                key: "overview-stats",
                label: "At a glance",
                columns: 2,
                children: [
                  createElement(DashboardStatCard, {
                    key: "active-projects",
                    label: "Active projects",
                    value: "12",
                  }),
                  createElement(DashboardStatCard, {
                    key: "due-this-week",
                    label: "Due this week",
                    value: "4",
                  }),
                ],
              },
            ),
          ],
        },
      ),
  ),
  "dashboard-overview-section": preview(
    "dashboard-overview-section",
    "Dashboard overview section",
    DashboardOverviewSection,
    {
      eyebrow: "Workspace",
      title: "Your work at a glance",
      description: "A focused view of the projects moving forward.",
      summary: "12 active projects · 4 due this week",
      metrics: "Projects are on track this month.",
      charts: "Project activity is steady.",
      dateRange: "October 2026",
    },
  ),
  "activity-section": preview(
    "activity-section",
    "Activity section",
    ActivitySection,
    {
      title: "Recent activity",
      items: [
        {
          id: "comment",
          actor: "Maya Chen",
          action: "left a note",
          timestamp: "2 hours ago",
          description: "The new layout feels much clearer.",
          group: "Today",
          groupLabel: "Today",
        },
        {
          id: "complete",
          actor: "Jordan Lee",
          action: "completed a task",
          timestamp: "Yesterday",
          description: "Homepage review",
          group: "Yesterday",
          groupLabel: "Yesterday",
        },
      ],
      variant: "timeline",
    },
  ),
  "onboarding-section": preview(
    "onboarding-section",
    "Onboarding section",
    OnboardingSection,
    {
      title: "A great place to start",
      description: "A few quick steps will get your workspace ready.",
      steps: [
        {
          id: "profile",
          title: "Set up your profile",
          description: "Add a name and a photo so teammates can find you.",
          completed: true,
        },
        {
          id: "invite",
          title: "Invite your team",
          description: "Bring the right people into the conversation.",
          completed: false,
        },
      ],
      currentStep: "invite",
      variant: "checklist",
    },
  ),
  "footer-section": preview(
    "footer-section",
    "Footer section",
    FooterSection,
    {
      logo: "Northstar",
      description: "Useful things, made with care.",
      navigationGroups: [
        {
          id: "company",
          label: "Company",
          links: [
            { id: "about", label: "About", href: "#" },
            { id: "contact", label: "Contact", href: "#" },
          ],
        },
      ],
      socialLinks: [{ id: "social", label: "Instagram", href: "#" }],
      copyright: "© 2026 Northstar Studio",
    },
  ),
  "dashboard-navigation": preview(
    "dashboard-navigation",
    "Dashboard navigation",
    DashboardNavigation,
    {
      label: "Main navigation",
      pathname: "/overview",
      orientation: "vertical",
      items: [
        { id: "overview", label: "Overview", href: "#" },
        { id: "projects", label: "Projects", href: "#" },
      ],
    },
  ),
  "dashboard-sidebar": preview(
    "dashboard-sidebar",
    "Dashboard sidebar",
    DashboardSidebar,
    {
      label: "Main navigation",
      pathname: "/overview",
      items: [
        { id: "overview", label: "Overview", href: "#" },
        { id: "projects", label: "Projects", href: "#" },
      ],
    },
  ),
  "dashboard-topbar": customPreview(
    "dashboard-topbar",
    "Dashboard topbar",
    () =>
      createElement(
        DashboardTopbar,
        { children: createElement("span", {}, "Northstar workspace") },
      ),
  ),
  "dashboard-user-menu": customPreview(
    "dashboard-user-menu",
    "Dashboard user menu",
    () =>
      createElement(
        DashboardUserMenu,
        {
          trigger: "Alex Morgan",
          label: "Account menu",
          children: createElement("span", {}, "alex@example.test"),
        },
      ),
  ),
  "dashboard-mobile-navigation": preview(
    "dashboard-mobile-navigation",
    "Dashboard mobile navigation",
    DashboardMobileNavigation,
    {
      label: "Mobile navigation",
      pathname: "/overview",
      items: [
          { id: "overview", label: "Overview", href: "#" },
          { id: "projects", label: "Projects", href: "#" },
        ],
    },
  ),
  "dashboard-breadcrumbs": preview(
    "dashboard-breadcrumbs",
    "Dashboard breadcrumbs",
    DashboardBreadcrumbs,
    {
      label: "Breadcrumb",
      items: [
          { id: "workspace", label: "Workspace", href: "#" },
          { id: "projects", label: "Projects" },
        ],
    },
  ),
  "site-header": preview(
    "site-header",
    "Site header",
    SiteHeader,
    {
      logo: "Northstar",
      items: [
        { id: "work", label: "Work", href: "#" },
        { id: "about", label: "About", href: "#" },
      ],
      mobileMenuLabel: "Open menu",
      closeLabel: "Close menu",
    },
  ),
  "locale-switcher": preview(
    "locale-switcher",
    "Locale switcher",
    LocaleSwitcher,
    {
      currentLocale: "en",
      locales: [
        { id: "en", locale: "en", label: "English", href: "#" },
        { id: "fr", locale: "fr", label: "Français", href: "#" },
      ],
      presentation: "inline",
    },
  ),
  "project-status-badge": preview(
    "project-status-badge",
    "Project status badge",
    ProjectStatusBadge,
    {
      label: "On track",
      tone: "success",
    },
  ),
  "project-progress": preview(
    "project-progress",
    "Project progress",
    ProjectProgress,
    {
      label: "Launch readiness",
      value: 72,
    },
  ),
  "project-members": preview(
    "project-members",
    "Project members",
    ProjectMembers,
    {
      label: "Project members",
      members: [
        {
          id: "maya",
          name: "Maya Chen",
          avatar: createPreviewAvatar(),
        },
        {
          id: "jordan",
          name: "Jordan Lee",
          avatar: createPreviewAvatar(),
        },
      ],
    },
  ),
  "project-card": preview(
    "project-card",
    "Project card",
    ProjectCard,
    {
      title: "Northstar launch",
      description: "Prepare the next collection for launch.",
      status: "In progress",
      progress: 72,
      members: [
        {
          id: "maya",
          name: "Maya Chen",
          avatar: createPreviewAvatar(),
        },
        {
          id: "jordan",
          name: "Jordan Lee",
          avatar: createPreviewAvatar(),
        },
      ],
    },
  ),
  "project-grid": customPreview(
    "project-grid",
    "Project grid",
    () =>
      createElement(
        ProjectGrid,
        {
          label: "Projects",
          children: [
            createElement(ProjectCard, {
              key: "northstar-launch",
              title: "Northstar launch",
              status: "In progress",
              progress: 72,
            }),
            createElement(ProjectCard, {
              key: "studio-refresh",
              title: "Studio refresh",
              status: "Planning",
              progress: 28,
            }),
          ],
        },
      ),
  ),
  "project-list": customPreview(
    "project-list",
    "Project list",
    () =>
      createElement(
        ProjectList,
        {
          label: "Projects",
          children: [
            createElement(ProjectCard, {
              key: "northstar-launch",
              title: "Northstar launch",
              status: "In progress",
              progress: 72,
            }),
            createElement(ProjectCard, {
              key: "studio-refresh",
              title: "Studio refresh",
              status: "Planning",
              progress: 28,
            }),
          ],
        },
      ),
  ),
  "project-header": preview(
    "project-header",
    "Project header",
    ProjectHeader,
    {
      title: "Northstar launch",
      description: "Prepare the next collection for launch.",
      status: "In progress",
      meta: "Updated 2 hours ago",
    },
  ),
  "metric-comparison": preview(
    "metric-comparison",
    "Metric comparison",
    MetricComparison,
    {
      title: "Monthly sign-ups",
      primaryLabel: "This month",
      primaryValue: "1,284",
      comparisonLabel: "Last month",
      comparisonValue: "1,046",
      description: "A steady increase in new interest.",
    },
  ),
  "empty-state-panel": preview(
    "empty-state-panel",
    "Empty state panel",
    EmptyStatePanel,
    {
      title: "No projects yet",
      description: "Create a project to give your team a place to begin.",
      illustration: createElement("img", {
    src: PREVIEW_IMAGE,
    alt: "Illustrated landscape",
  }),
      illustrationLabel: "Illustrated landscape",
      status: "status",
    },
  ),
  "empty-state-section": preview(
    "empty-state-section",
    "Empty state section",
    EmptyStateSection,
    {
      title: "Nothing here for now",
      description: "When something needs your attention, it will appear here.",
      icon: "✦",
      status: "status",
    },
  ),
  "settings-section": customPreview(
    "settings-section",
    "Settings section",
    () =>
      createElement(
        SettingsSection,
        {
          title: "Account settings",
          children: createElement(
            SettingsGroup,
            {
              title: "Profile",
              children: [
                createElement(SettingsRow, {
                  key: "display-name",
                  label: "Display name",
                  control: createElement("input", {
                    value: "Alex Morgan",
                    readOnly: true,
                  }),
                }),
                createElement(SettingsRow, {
                  key: "email-address",
                  label: "Email address",
                  control: createElement("input", {
                    value: "alex@example.test",
                    readOnly: true,
                  }),
                }),
              ],
            },
          ),
        },
      ),
  ),
  "settings-group": customPreview(
    "settings-group",
    "Settings group",
    () =>
      createElement(
        SettingsGroup,
        {
          title: "Notifications",
          children: [
            createElement(SettingsRow, {
              key: "weekly-summary",
              label: "Weekly summary",
              control: createElement("input", {
                type: "checkbox",
                checked: true,
                disabled: true,
              }),
            }),
            createElement(SettingsRow, {
              key: "product-updates",
              label: "Product updates",
              control: createElement("input", {
                type: "checkbox",
                disabled: true,
              }),
            }),
          ],
        },
      ),
  ),
  "settings-row": preview(
    "settings-row",
    "Settings row",
    SettingsRow,
    {
      label: "Display name",
      description: "This is how teammates will see you.",
      control: createElement("input", {
        value: "Alex Morgan",
        readOnly: true,
      }),
    },
  ),
  "form-actions": customPreview(
    "form-actions",
    "Form actions",
    () =>
      createElement(
        FormActions,
        {
          children: [
            createElement("button", { key: "cancel", type: "button" }, "Cancel"),
            createElement("button", { key: "save", type: "button" }, "Save changes"),
          ],
        },
      ),
  ),
  "profile-header": preview(
    "profile-header",
    "Profile header",
    ProfileHeader,
    {
      name: "Alex Morgan",
      email: "alex@example.test",
      avatar: createElement("img", {
        src: PREVIEW_AVATAR,
        alt: "Alex Morgan",
      }),
    },
  ),
  "security-method-card": preview(
    "security-method-card",
    "Security method card",
    SecurityMethodCard,
    {
      title: "Two-factor authentication",
      description: "Add an extra layer of protection to your account.",
      status: "Enabled",
      icon: "✓",
    },
  ),
  "notification-item": preview(
    "notification-item",
    "Notification item",
    NotificationItem,
    {
      title: "Project update",
      description: "Maya shared a new update on Northstar launch.",
      timestamp: "2 hours ago",
      dateTime: "2026-10-12T08:30:00.000Z",
      unread: true,
    },
  ),
  "notification-list": preview(
    "notification-list",
    "Notification list",
    NotificationList,
    {
      label: "Notifications",
      items: [
        {
          id: "project-update",
          title: "Project update",
          description: "Maya shared a new update on Northstar launch.",
          timestamp: "2 hours ago",
          unread: true,
        },
        {
          id: "task-due",
          title: "Task due soon",
          description: "Homepage review is due tomorrow.",
          timestamp: "Yesterday",
        },
      ],
    },
  ),
  "error-state-panel": preview(
    "error-state-panel",
    "Error state panel",
    ErrorStatePanel,
    {
      title: "We could not load this view",
      description: "Please try again in a moment.",
    },
  ),
  "confirm-action": preview(
    "confirm-action",
    "Confirm action",
    ConfirmAction,
    {
      triggerLabel: "Archive project",
      title: "Archive this project?",
      description: "You can restore it later from your archived projects.",
      confirmLabel: "Archive",
      cancelLabel: "Cancel",
      confirmVariant: "danger",
      onConfirm: () => {},
    },
  ),
  "media-library": preview(
    "media-library",
    "Media library",
    MediaLibrary,
    {
      ...previewLibraryProps,
      selectionMode: "none",
      selectedAssetIds: [],
      canUpload: false,
      showDetailsPanel: false,
    },
  ),
  "asset-picker-dialog": preview(
    "asset-picker-dialog",
    "Asset picker dialog",
    AssetPickerDialog,
    {
      open: false,
      onOpenChange: () => {},
      libraryProps: previewLibraryProps,
      allowedKinds: ["image"],
      confirmLabel: "Select image",
      cancelLabel: "Cancel",
      multiple: false,
      onConfirm: () => {},
    },
  ),
  "asset-details-panel": preview(
    "asset-details-panel",
    "Asset details panel",
    AssetDetailsPanel,
    {
      asset: previewAsset,
      folders: previewFolders,
      readOnly: true,
    },
  ),
  "media-field": preview(
    "media-field",
    "Media field",
    MediaField,
    {
      name: "coverImage",
      label: "Cover image",
      description: "Choose an image for the cover.",
      value: previewAsset.id,
      asset: previewAsset,
      libraryProps: previewLibraryProps,
      allowedKinds: ["image"],
      readOnly: true,
      onChange: () => {},
    },
  ),
  "audit-log-viewer": preview(
    "audit-log-viewer",
    "Audit log viewer",
    AuditLogViewer,
    {
      events: [
        {
          id: "audit-1",
          actorId: "user-1",
          resourceId: "entry-1",
          action: "updated",
          resource: "entry",
          result: "success",
          timestamp: "2026-10-12T08:30:00.000Z",
        },
      ],
      loading: false,
    },
  ),
  "block-editor": preview(
    "block-editor",
    "Block editor",
    BlockEditor,
    {
      label: "Page sections",
      definitions: [
        {
          type: "text-block",
          label: "Text block",
          fields: {
            text: { type: "textarea", label: "Text", rows: 4 },
          },
        },
      ],
      value: [
        {
          type: "text-block",
          fields: { text: "A small, useful section of content." },
        },
      ],
      disabled: true,
      onChange: () => {},
    },
  ),
  "cms-shell": customPreview(
    "cms-shell",
    "CMS shell",
    () =>
      createElement(
        CmsShell,
        {
          title: "Content studio",
          navigation: [
            { id: "articles", label: "Articles", href: "#" },
            { id: "pages", label: "Pages", href: "#" },
          ],
          activeNavigationId: "articles",
          breadcrumbs: [{ label: "Articles" }],
          children: createElement(
            "p",
            {},
            "Manage stories, pages, and shared content.",
          ),
        },
      ),
  ),
  "content-list": preview(
    "content-list",
    "Content list",
    ContentList,
    {
      title: "Articles",
      contentTypeName: "Article",
      locales: ["en"],
      items: [
        {
          id: "article-1",
          revision: 3,
          slug: "slow-design",
          locale: "en",
          status: "published",
          fields: { title: "The case for a slower first draft" },
          revisionNumber: 3,
          updatedAt: "2026-10-12T08:30:00.000Z",
        },
      ],
      loading: false,
    },
  ),
  "content-editor": preview(
    "content-editor",
    "Content editor",
    ContentEditor,
    {
      contentType: previewContentType,
      value: {
        title: "The case for a slower first draft",
        summary: "Good ideas often need a little room to take shape.",
      },
      disabled: true,
      dirty: false,
      saving: false,
      onChange: () => {},
      onSaveDraft: () => {},
    },
  ),
  "editorial-calendar": preview(
    "editorial-calendar",
    "Editorial calendar",
    EditorialCalendar,
    {
      timeZone: "America/Los_Angeles",
      initialMonth: new Date("2026-10-01T00:00:00.000Z"),
      items: [
        {
          id: "article-1",
          title: "The case for a slower first draft",
          contentType: "Article",
          locale: "en",
          status: "scheduled",
          scheduledAt: "2026-10-22T16:00:00.000Z",
          timeZone: "America/Los_Angeles",
        },
      ],
      loading: false,
    },
  ),
  "localization-editor": preview(
    "localization-editor",
    "Localization editor",
    LocalizationEditor,
    {
      contentType: previewContentType,
      values: {
        en: { title: "A slower first draft" },
        fr: { title: "Un premier brouillon plus calme" },
      },
      activeLocale: "en",
      disabled: true,
      onChange: () => {},
    },
  ),
  "publish-scheduler": preview(
    "publish-scheduler",
    "Publish scheduler",
    PublishScheduler,
    {
      scheduledAt: "2026-10-22T16:00:00.000Z",
      timeZone: "America/Los_Angeles",
      disabled: true,
      scheduling: false,
      onSchedule: () => {},
    },
  ),
  "relationship-field": preview(
    "relationship-field",
    "Relationship field",
    RelationshipField,
    {
      label: "Related articles",
      relation: { type: "relationship", target: "Article" },
      options: [
        { id: "article-1", label: "The case for a slower first draft", contentType: "Article", locale: "en", status: "published" },
        { id: "article-2", label: "Designing for everyday rituals", contentType: "Article", locale: "en", status: "draft" },
      ],
      value: ["article-1"],
      disabled: true,
      onChange: () => {},
    },
  ),
  "revision-history": preview(
    "revision-history",
    "Revision history",
    RevisionHistory,
    {
      revisions: [
        {
          id: "revision-3",
          revisionNumber: 3,
          schemaVersion: 1,
          slug: "slow-design",
          fields: { title: "The case for a slower first draft" },
          status: "published",
          action: "publish",
          actorId: "user-1",
          createdAt: "2026-10-12T08:30:00.000Z",
          changeSummary: "Published the final edit.",
        },
        {
          id: "revision-2",
          revisionNumber: 2,
          schemaVersion: 1,
          slug: "slow-design",
          fields: { title: "The case for a slower first draft" },
          status: "draft",
          action: "save-draft",
          actorId: "user-1",
          createdAt: "2026-10-11T15:00:00.000Z",
        },
      ],
      currentRevisionNumber: 3,
      loading: false,
    },
  ),
  "webhook-management": preview(
    "webhook-management",
    "Webhook management",
    WebhookManagement,
    {
      subscriptions: [
        {
          id: "webhook-1",
          revision: 1,
          endpoint: "https://hooks.example.test/content",
          events: ["entry:publish"],
          enabled: true,
          secretConfigured: true,
        },
      ],
      eventTypes: ["entry:publish", "entry:save-draft"],
      deliveries: [
        {
          id: "delivery-1",
          revision: 1,
          status: "delivered",
          attempts: 1,
          lastStatus: 200,
          lastFailure: null,
          createdAt: "2026-10-12T08:30:00.000Z",
        },
      ],
      loading: false,
      onSelectSubscription: () => {},
      onCreate: async () => ({
        id: "preview-webhook",
        revision: 1,
        endpoint: "https://hooks.example.test/preview",
        events: ["entry:publish"],
        enabled: true,
        secretConfigured: true,
      }),
      onUpdate: async () => ({
        id: "webhook-1",
        revision: 1,
        endpoint: "https://hooks.example.test/content",
        events: ["entry:publish"],
        enabled: true,
        secretConfigured: true,
      }),
      onRetry: () => {},
    },
  ),
} satisfies PiecePreviewRegistry;
