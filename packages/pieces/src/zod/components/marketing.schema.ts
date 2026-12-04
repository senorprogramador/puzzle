import * as z from "zod/v4";

import { definePiece } from "../types";
import {
  SerializableActionSchema,
  SerializableMediaSchema,
  SerializableStyleSchema,
  SerializableTextContentSchema,
} from "../shared";

const textSlot = SerializableTextContentSchema.nullable().optional();
const requiredTextSlot = SerializableTextContentSchema.nullable();
const mediaSlot = SerializableMediaSchema.nullable().optional();
const actionSlot = SerializableActionSchema.nullable().optional();
const actionGroupSlot = z
  .union([SerializableActionSchema, z.array(SerializableActionSchema)])
  .nullable()
  .optional();

const marketingSectionProps = {
  id: z.string().optional(),
  className: z.string().optional(),
  style: SerializableStyleSchema.optional(),
  theme: z.enum(["default", "light", "dark", "primary", "secondary", "accent"]).optional(),
  fullWidth: z.boolean().optional(),
  noPadding: z.boolean().optional(),
  role: z.string().optional(),
  tabIndex: z.number().optional(),
  lang: z.string().optional(),
  dir: z.enum(["ltr", "rtl", "auto"]).optional(),
  hidden: z.boolean().optional(),
  "data-testid": z.string().optional(),
  "aria-label": z.string().optional(),
  "aria-labelledby": z.string().optional(),
  "aria-describedby": z.string().optional(),
  "aria-live": z.enum(["off", "polite", "assertive"]).optional(),
  "aria-busy": z.boolean().optional(),
  "aria-hidden": z.boolean().optional(),
  actions: actionGroupSlot,
  alignment: z.enum(["start", "center", "end"]).optional(),
  children: textSlot,
  description: textSlot,
  eyebrow: textSlot,
  title: textSlot,
};

const AnnouncementItemSchema = z.strictObject({
  id: z.string(),
  message: requiredTextSlot,
  icon: textSlot,
  action: actionSlot,
  dismissLabel: z.string().optional(),
});

const AnnouncementSectionPropsSchema = z
  .strictObject({
    ...marketingSectionProps,
    variant: z
      .enum([
        "bar",
        "dismissible",
        "centered",
        "split",
        "promotional",
        "countdown",
        "ticker",
        "multi-message",
        "floating",
        "minimal",
      ])
      .optional(),
    dismissible: z.boolean().optional(),
    dismissLabel: z.string().optional(),
    icon: textSlot,
    message: textSlot,
    action: actionSlot,
    countdownTarget: z.string().optional(),
    announcements: z.array(AnnouncementItemSchema).optional(),
  })
  .superRefine((props, context) => {
    const has = (key: string) => Object.hasOwn(props, key);

    if (props.variant === "countdown") {
      if (!has("countdownTarget")) {
        context.addIssue({
          code: "custom",
          path: ["countdownTarget"],
          message: "countdownTarget is required for the countdown variant.",
        });
      }
      if (has("announcements")) {
        context.addIssue({
          code: "custom",
          path: ["announcements"],
          message: "announcements is only supported by the multi-message variant.",
        });
      }
      return;
    }

    if (has("countdownTarget")) {
      context.addIssue({
        code: "custom",
        path: ["countdownTarget"],
        message: "countdownTarget is only supported by the countdown variant.",
      });
    }

    if (props.variant === "multi-message") {
      if (!has("announcements")) {
        context.addIssue({
          code: "custom",
          path: ["announcements"],
          message: "announcements is required for the multi-message variant.",
        });
      }
      for (const key of ["message", "icon", "action"] as const) {
        if (has(key)) {
          context.addIssue({
            code: "custom",
            path: [key],
            message: `${key} is not supported by the multi-message variant.`,
          });
        }
      }
    } else if (has("announcements")) {
      context.addIssue({
        code: "custom",
        path: ["announcements"],
        message: "announcements is only supported by the multi-message variant.",
      });
    }
  });

export const AnnouncementSectionDefinition = definePiece({
  type: "announcement-section",
  template: ["campaign", "business", "general"] as const,
  props: AnnouncementSectionPropsSchema,
});
export const AnnouncementSectionSchema = AnnouncementSectionDefinition.schema;
export type AnnouncementSectionConfig = z.infer<typeof AnnouncementSectionSchema>;

const LogoCloudImageSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  alt: z.string(),
  href: z.string().optional(),
  group: z.string().optional(),
  featured: z.boolean().optional(),
  src: z.string(),
  logo: z.never().optional(),
});

const LogoCloudNodeSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  alt: z.string(),
  href: z.string().optional(),
  group: z.string().optional(),
  featured: z.boolean().optional(),
  logo: requiredTextSlot,
  src: z.never().optional(),
});

const LogoCloudSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "centered",
      "monochrome",
      "colored",
      "carousel",
      "marquee",
      "featured",
      "grouped",
      "compact",
      "split",
      "bordered",
      "dark",
    ])
    .optional(),
  logos: z.array(z.union([LogoCloudImageSchema, LogoCloudNodeSchema])),
});

export const LogoCloudSectionDefinition = definePiece({
  type: "logo-cloud-section",
  template: ["business", "saas", "agency", "product"] as const,
  props: LogoCloudSectionPropsSchema,
});
export const LogoCloudSectionSchema = LogoCloudSectionDefinition.schema;
export type LogoCloudSectionConfig = z.infer<typeof LogoCloudSectionSchema>;

const FeatureItemSchema = z.strictObject({
  id: z.string(),
  title: requiredTextSlot,
  description: textSlot,
  icon: textSlot,
  media: mediaSlot,
  action: actionSlot,
  content: textSlot,
  featured: z.boolean().optional(),
});

const FeaturesSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "bento",
      "alternating",
      "split",
      "cards",
      "icons",
      "numbered",
      "tabs",
      "accordion",
      "sticky",
      "horizontal",
      "vertical",
      "media-grid",
      "asymmetric",
      "editorial",
      "compact",
      "full-width",
    ])
    .optional(),
  items: z.array(FeatureItemSchema),
});

export const FeaturesSectionDefinition = definePiece({
  type: "features-section",
  template: ["saas", "product", "app", "business"] as const,
  props: FeaturesSectionPropsSchema,
});
export const FeaturesSectionSchema = FeaturesSectionDefinition.schema;
export type FeaturesSectionConfig = z.infer<typeof FeaturesSectionSchema>;

const ProductShowcaseAnnotationSchema = z.strictObject({
  id: z.string(),
  label: z.string(),
  description: requiredTextSlot,
});

const ProductShowcaseItemSchema = z.strictObject({
  id: z.string(),
  title: requiredTextSlot,
  media: SerializableMediaSchema.nullable(),
  description: textSlot,
  caption: textSlot,
  frame: z.enum(["none", "browser", "desktop", "mobile"]).optional(),
  annotations: z.array(ProductShowcaseAnnotationSchema).optional(),
  action: actionSlot,
  featured: z.boolean().optional(),
});

const ProductShowcaseSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "split",
      "centered",
      "browser",
      "desktop",
      "mobile",
      "device-stack",
      "gallery",
      "tabs",
      "carousel",
      "sticky",
      "bento",
      "full-width",
      "layered",
      "editorial",
      "video",
      "interactive",
    ])
    .optional(),
  items: z.array(ProductShowcaseItemSchema),
});

export const ProductShowcaseSectionDefinition = definePiece({
  type: "product-showcase-section",
  template: ["product", "saas", "store"] as const,
  props: ProductShowcaseSectionPropsSchema,
});
export const ProductShowcaseSectionSchema =
  ProductShowcaseSectionDefinition.schema;
export type ProductShowcaseSectionConfig = z.infer<
  typeof ProductShowcaseSectionSchema
>;

const IntegrationItemSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  logo: textSlot,
  category: z.string().optional(),
  description: textSlot,
  href: z.string().optional(),
  featured: z.boolean().optional(),
});

const IntegrationsSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "categorized",
      "featured",
      "ecosystem",
      "orbit",
      "network",
      "carousel",
      "list",
      "grouped",
      "split",
      "logo-wall",
      "connected",
    ])
    .optional(),
  items: z.array(IntegrationItemSchema),
  filterable: z.boolean().optional(),
  centerLabel: textSlot,
});

export const IntegrationsSectionDefinition = definePiece({
  type: "integrations-section",
  template: ["saas", "app", "business"] as const,
  props: IntegrationsSectionPropsSchema,
});
export const IntegrationsSectionSchema = IntegrationsSectionDefinition.schema;
export type IntegrationsSectionConfig = z.infer<
  typeof IntegrationsSectionSchema
>;

const UseCaseItemSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  description: textSlot,
  persona: z.string().optional(),
  industry: z.string().optional(),
  category: z.string().optional(),
  benefits: z.array(requiredTextSlot).optional(),
  media: mediaSlot,
  action: actionSlot,
  featured: z.boolean().optional(),
});

const UseCasesSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "cards",
      "tabs",
      "split",
      "alternating",
      "persona",
      "industry",
      "bento",
      "featured",
      "list",
      "editorial",
      "carousel",
      "categorized",
    ])
    .optional(),
  items: z.array(UseCaseItemSchema),
  filterable: z.boolean().optional(),
});

export const UseCasesSectionDefinition = definePiece({
  type: "use-cases-section",
  template: ["saas", "business", "agency"] as const,
  props: UseCasesSectionPropsSchema,
});
export const UseCasesSectionSchema = UseCasesSectionDefinition.schema;
export type UseCasesSectionConfig = z.infer<typeof UseCasesSectionSchema>;

const SecurityItemSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  description: textSlot,
  icon: textSlot,
  category: z.string().optional(),
  label: textSlot,
  value: textSlot,
  href: z.string().optional(),
  featured: z.boolean().optional(),
});

const SecuritySectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "badges",
      "compliance",
      "split",
      "certifications",
      "checklist",
      "cards",
      "featured",
      "dark",
      "metrics",
      "audit",
      "trust-center",
    ])
    .optional(),
  items: z.array(SecurityItemSchema),
  auditInfo: textSlot,
});

export const SecuritySectionDefinition = definePiece({
  type: "security-section",
  template: ["saas", "business", "app"] as const,
  props: SecuritySectionPropsSchema,
});
export const SecuritySectionSchema = SecuritySectionDefinition.schema;
export type SecuritySectionConfig = z.infer<typeof SecuritySectionSchema>;

const PricingBillingIntervalSchema = z.strictObject({
  id: z.string(),
  label: z.string(),
});

const PricingPlanPriceSchema = z.strictObject({
  intervalId: z.string().optional(),
  amount: requiredTextSlot,
  currency: textSlot,
  interval: textSlot,
  originalAmount: textSlot,
  discount: textSlot,
});

const PricingFeatureSchema = z.strictObject({
  id: z.string(),
  label: requiredTextSlot,
  included: z.boolean().optional(),
  value: textSlot,
});

const PricingPlanSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  description: textSlot,
  prices: z.array(PricingPlanPriceSchema).optional(),
  customPricing: textSlot,
  features: z.array(PricingFeatureSchema).optional(),
  usage: textSlot,
  badge: textSlot,
  cta: actionSlot,
  highlighted: z.boolean().optional(),
});

const PricingCalculatorSchema = z.strictObject({
  label: z.string(),
  min: z.number(),
  max: z.number(),
  step: z.number().optional(),
  initialValue: z.number().optional(),
  unit: textSlot,
});

const PricingSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "cards",
      "horizontal",
      "comparison",
      "toggle",
      "table",
      "featured",
      "compact",
      "split",
      "enterprise",
      "usage-based",
      "subscription",
      "tiered",
      "minimal",
      "slider",
      "calculator",
    ])
    .optional(),
  plans: z.array(PricingPlanSchema),
  billingIntervals: z.array(PricingBillingIntervalSchema).optional(),
  billingInterval: z.string().optional(),
  defaultBillingInterval: z.string().optional(),
  calculator: PricingCalculatorSchema.optional(),
});

export const PricingSectionDefinition = definePiece({
  type: "pricing-section",
  template: ["saas", "product", "store"] as const,
  props: PricingSectionPropsSchema,
});
export const PricingSectionSchema = PricingSectionDefinition.schema;
export type PricingSectionConfig = z.infer<typeof PricingSectionSchema>;

const CodeSnippetSchema = z.strictObject({
  id: z.string(),
  language: z.string(),
  code: z.string(),
  title: z.string().optional(),
  filename: z.string().optional(),
  highlightedLines: z.array(z.number()).optional(),
});

const CodeShowcaseSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "single",
      "tabs",
      "split",
      "editor",
      "terminal",
      "multi-language",
      "numbered",
      "comparison",
      "installation",
      "playground",
      "featured",
      "compact",
    ])
    .optional(),
  items: z.array(CodeSnippetSchema),
  copyable: z.boolean().optional(),
  showLineNumbers: z.boolean().optional(),
  editable: z.boolean().optional(),
});

export const CodeShowcaseSectionDefinition = definePiece({
  type: "code-showcase-section",
  template: ["saas", "app", "content"] as const,
  props: CodeShowcaseSectionPropsSchema,
});
export const CodeShowcaseSectionSchema =
  CodeShowcaseSectionDefinition.schema;
export type CodeShowcaseSectionConfig = z.infer<
  typeof CodeShowcaseSectionSchema
>;

const RoadmapItemSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  status: z.enum(["planned", "in-progress", "completed", "delayed", "on-hold"]),
  date: textSlot,
  statusLabel: textSlot,
  group: z.string().optional(),
  release: z.string().optional(),
  description: textSlot,
  progress: z.number().optional(),
});

const RoadmapSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "timeline",
      "quarters",
      "columns",
      "cards",
      "list",
      "progress",
      "horizontal",
      "vertical",
      "grouped",
      "kanban",
      "milestones",
      "release",
    ])
    .optional(),
  items: z.array(RoadmapItemSchema),
});

export const RoadmapSectionDefinition = definePiece({
  type: "roadmap-section",
  template: ["saas", "app", "product"] as const,
  props: RoadmapSectionPropsSchema,
});
export const RoadmapSectionSchema = RoadmapSectionDefinition.schema;
export type RoadmapSectionConfig = z.infer<typeof RoadmapSectionSchema>;

const BenefitItemSchema = z.strictObject({
  id: z.string(),
  title: requiredTextSlot,
  description: textSlot,
  icon: textSlot,
  media: mediaSlot,
  action: actionSlot,
  featured: z.boolean().optional(),
});

const BenefitsSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "split",
      "list",
      "cards",
      "icons",
      "numbered",
      "alternating",
      "checklist",
      "editorial",
      "featured",
      "compact",
      "comparison",
    ])
    .optional(),
  items: z.array(BenefitItemSchema),
});

export const BenefitsSectionDefinition = definePiece({
  type: "benefits-section",
  template: ["business", "saas", "product"] as const,
  props: BenefitsSectionPropsSchema,
});
export const BenefitsSectionSchema = BenefitsSectionDefinition.schema;
export type BenefitsSectionConfig = z.infer<typeof BenefitsSectionSchema>;

const StatTrendSchema = z.strictObject({
  direction: z.enum(["up", "down", "neutral"]),
  label: requiredTextSlot,
});

const StatItemSchema = z.strictObject({
  id: z.string(),
  label: requiredTextSlot,
  value: z.union([z.number(), z.string()]),
  prefix: textSlot,
  suffix: textSlot,
  description: textSlot,
  trend: StatTrendSchema.optional(),
  progress: z.number().optional(),
  featured: z.boolean().optional(),
});

const StatsSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "inline",
      "cards",
      "split",
      "centered",
      "featured",
      "horizontal",
      "vertical",
      "dashboard",
      "comparison",
      "progress",
      "animated",
    ])
    .optional(),
  items: z.array(StatItemSchema),
});

export const StatsSectionDefinition = definePiece({
  type: "stats-section",
  template: ["business", "saas", "dashboard"] as const,
  props: StatsSectionPropsSchema,
});
export const StatsSectionSchema = StatsSectionDefinition.schema;
export type StatsSectionConfig = z.infer<typeof StatsSectionSchema>;

const TestimonialItemSchema = z.strictObject({
  id: z.string(),
  quote: requiredTextSlot,
  author: z.string(),
  role: z.string().optional(),
  organization: z.string().optional(),
  avatar: mediaSlot,
  companyLogo: mediaSlot,
  rating: z.number().optional(),
  media: mediaSlot,
  featured: z.boolean().optional(),
  metadata: textSlot,
});

const TestimonialsSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "cards",
      "carousel",
      "featured",
      "quote",
      "masonry",
      "split",
      "video",
      "avatar-grid",
      "wall",
      "minimal",
      "editorial",
      "rating",
      "dark",
    ])
    .optional(),
  items: z.array(TestimonialItemSchema),
  carouselLabel: z.string().optional(),
});

export const TestimonialsSectionDefinition = definePiece({
  type: "testimonials-section",
  template: ["business", "saas", "product", "agency"] as const,
  props: TestimonialsSectionPropsSchema,
});
export const TestimonialsSectionSchema =
  TestimonialsSectionDefinition.schema;
export type TestimonialsSectionConfig = z.infer<
  typeof TestimonialsSectionSchema
>;

const GuestReviewSchema = z.strictObject({
  id: z.string(),
  quote: requiredTextSlot,
  author: z.string(),
  role: z.string().optional(),
  organization: z.string().optional(),
  avatar: mediaSlot,
  companyLogo: mediaSlot,
  rating: z.number().optional(),
  media: mediaSlot,
  featured: z.boolean().optional(),
  date: z.string().optional(),
  dateLabel: textSlot,
  source: textSlot,
});

const GuestRatingDistributionEntrySchema = z.strictObject({
  score: z.number(),
  count: z.number(),
});

const GuestRatingSummarySchema = z.strictObject({
  score: z.number(),
  maxScore: z.number().optional(),
  totalReviews: z.number().optional(),
  distribution: z.array(GuestRatingDistributionEntrySchema).optional(),
});

const GuestReviewsLabelsSchema = z.strictObject({
  overallRating: textSlot,
  scoreDistribution: textSlot,
});

const GuestReviewsSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "grid",
      "cards",
      "carousel",
      "featured",
      "quote",
      "masonry",
      "split",
      "video",
      "avatar-grid",
      "wall",
      "minimal",
      "editorial",
      "rating",
      "dark",
    ])
    .optional(),
  reviews: z.array(GuestReviewSchema),
  summary: GuestRatingSummarySchema.optional(),
  labels: GuestReviewsLabelsSchema.optional(),
  carouselLabel: z.string().optional(),
});

export const GuestReviewsSectionDefinition = definePiece({
  type: "guest-reviews-section",
  template: ["restaurant", "accommodation", "business"] as const,
  props: GuestReviewsSectionPropsSchema,
});
export const GuestReviewsSectionSchema =
  GuestReviewsSectionDefinition.schema;
export type GuestReviewsSectionConfig = z.infer<
  typeof GuestReviewsSectionSchema
>;

const CTASectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "centered",
      "split",
      "banner",
      "card",
      "full-width",
      "image",
      "background",
      "gradient",
      "newsletter",
      "trial",
      "download",
      "contact",
      "app",
      "minimal",
      "editorial",
      "floating",
    ])
    .optional(),
  media: mediaSlot,
  primaryAction: actionSlot,
  secondaryAction: actionSlot,
});

export const CTASectionDefinition = definePiece({
  type: "cta-section",
  template: ["campaign", "saas", "product", "business"] as const,
  props: CTASectionPropsSchema,
});
export const CTASectionSchema = CTASectionDefinition.schema;
export type CTASectionConfig = z.infer<typeof CTASectionSchema>;

const FAQItemSchema = z.strictObject({
  id: z.string(),
  question: requiredTextSlot,
  answer: requiredTextSlot,
  category: z.string().optional(),
  searchText: z.string().optional(),
  featured: z.boolean().optional(),
});

const FAQSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "accordion",
      "two-column",
      "grid",
      "cards",
      "split",
      "grouped",
      "categorized",
      "searchable",
      "minimal",
      "bordered",
      "numbered",
      "featured",
    ])
    .optional(),
  items: z.array(FAQItemSchema),
  expandMode: z.enum(["single", "multiple"]).optional(),
  searchLabel: z.string().optional(),
  searchPlaceholder: z.string().optional(),
  emptyState: textSlot,
});

export const FAQSectionDefinition = definePiece({
  type: "faq-section",
  template: ["content", "saas", "general"] as const,
  props: FAQSectionPropsSchema,
});
export const FAQSectionSchema = FAQSectionDefinition.schema;
export type FAQSectionConfig = z.infer<typeof FAQSectionSchema>;

const HowItWorksItemSchema = z.strictObject({
  id: z.string(),
  title: requiredTextSlot,
  description: textSlot,
  icon: textSlot,
  media: mediaSlot,
  action: actionSlot,
  content: textSlot,
});

const HowItWorksSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "steps",
      "numbered",
      "timeline",
      "cards",
      "alternating",
      "horizontal",
      "vertical",
      "connected",
      "image-steps",
      "video-steps",
      "process",
      "split",
      "carousel",
      "editorial",
    ])
    .optional(),
  steps: z.array(HowItWorksItemSchema),
  carouselLabel: z.string().optional(),
});

export const HowItWorksSectionDefinition = definePiece({
  type: "how-it-works-section",
  template: ["saas", "app", "product"] as const,
  props: HowItWorksSectionPropsSchema,
});
export const HowItWorksSectionSchema =
  HowItWorksSectionDefinition.schema;
export type HowItWorksSectionConfig = z.infer<
  typeof HowItWorksSectionSchema
>;

const WaitlistCountdownSchema = z.strictObject({
  days: z.number(),
  hours: z.number(),
  minutes: z.number(),
  seconds: z.number().optional(),
});

const WaitlistProgressSchema = z.strictObject({
  value: z.number(),
  max: z.number().optional(),
  label: textSlot,
});

const WaitlistSectionPropsSchema = z.strictObject({
  ...marketingSectionProps,
  variant: z
    .enum([
      "centered",
      "split",
      "countdown",
      "progress",
      "referral",
      "launch",
      "early-access",
      "card",
      "social-proof",
      "multi-step",
    ])
    .optional(),
  submitLabel: textSlot,
  emailLabel: z.string().optional(),
  emailPlaceholder: z.string().optional(),
  loading: z.boolean().optional(),
  success: textSlot,
  error: textSlot,
  countdown: WaitlistCountdownSchema.optional(),
  progress: WaitlistProgressSchema.optional(),
  socialProof: textSlot,
  referralInfo: textSlot,
});

export const WaitlistSectionDefinition = definePiece({
  type: "waitlist-section",
  template: ["campaign", "app", "event", "saas"] as const,
  props: WaitlistSectionPropsSchema,
});
export const WaitlistSectionSchema = WaitlistSectionDefinition.schema;
export type WaitlistSectionConfig = z.infer<typeof WaitlistSectionSchema>;

const ComparisonOptionSchema = z.strictObject({
  id: z.string(),
  title: requiredTextSlot,
  description: textSlot,
  action: actionSlot,
  featured: z.boolean().optional(),
});

const ComparisonValueSchema = z.union([
  z.boolean(),
  z.number(),
  SerializableTextContentSchema,
  z.null(),
]);

const ComparisonFeatureSchema = z.strictObject({
  id: z.string(),
  label: requiredTextSlot,
  values: z.record(z.string(), ComparisonValueSchema),
});

const ComparisonSectionPropsSchema = z
  .strictObject({
    ...marketingSectionProps,
    variant: z
      .enum([
        "table",
        "cards",
        "split",
        "versus",
        "checklist",
        "feature-matrix",
        "pricing",
        "highlighted",
        "horizontal",
        "vertical",
        "compact",
        "interactive",
      ])
      .optional(),
    options: z.array(ComparisonOptionSchema),
    features: z.array(ComparisonFeatureSchema),
    highlightedOptionId: z.string().optional(),
    comparisonLabel: z.string().optional(),
    selectedOptionId: z.string().optional(),
    defaultSelectedOptionId: z.string().optional(),
  })
  .superRefine((props, context) => {
    if (props.variant === "interactive") {
      return;
    }

    for (const key of ["selectedOptionId", "defaultSelectedOptionId"] as const) {
      if (Object.hasOwn(props, key)) {
        context.addIssue({
          code: "custom",
          path: [key],
          message: `${key} is only supported by the interactive variant.`,
        });
      }
    }
  });

export const ComparisonSectionDefinition = definePiece({
  type: "comparison-section",
  template: ["product", "saas", "store", "business"] as const,
  props: ComparisonSectionPropsSchema,
});
export const ComparisonSectionSchema = ComparisonSectionDefinition.schema;
export type ComparisonSectionConfig = z.infer<typeof ComparisonSectionSchema>;

export const marketingPieceDefinitions = {
  "announcement-section": AnnouncementSectionDefinition,
  "logo-cloud-section": LogoCloudSectionDefinition,
  "features-section": FeaturesSectionDefinition,
  "product-showcase-section": ProductShowcaseSectionDefinition,
  "integrations-section": IntegrationsSectionDefinition,
  "use-cases-section": UseCasesSectionDefinition,
  "security-section": SecuritySectionDefinition,
  "pricing-section": PricingSectionDefinition,
  "code-showcase-section": CodeShowcaseSectionDefinition,
  "roadmap-section": RoadmapSectionDefinition,
  "benefits-section": BenefitsSectionDefinition,
  "stats-section": StatsSectionDefinition,
  "testimonials-section": TestimonialsSectionDefinition,
  "guest-reviews-section": GuestReviewsSectionDefinition,
  "cta-section": CTASectionDefinition,
  "faq-section": FAQSectionDefinition,
  "how-it-works-section": HowItWorksSectionDefinition,
  "waitlist-section": WaitlistSectionDefinition,
  "comparison-section": ComparisonSectionDefinition,
} as const;

export const marketingPieceSchemas = [
  AnnouncementSectionSchema,
  LogoCloudSectionSchema,
  FeaturesSectionSchema,
  ProductShowcaseSectionSchema,
  IntegrationsSectionSchema,
  UseCasesSectionSchema,
  SecuritySectionSchema,
  PricingSectionSchema,
  CodeShowcaseSectionSchema,
  RoadmapSectionSchema,
  BenefitsSectionSchema,
  StatsSectionSchema,
  TestimonialsSectionSchema,
  GuestReviewsSectionSchema,
  CTASectionSchema,
  FAQSectionSchema,
  HowItWorksSectionSchema,
  WaitlistSectionSchema,
  ComparisonSectionSchema,
] as const;
