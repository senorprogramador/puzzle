import * as z from "zod/v4";

import { definePiece } from "../types";
import {
  SerializableActionSchema,
  SerializableImageSchema,
  SerializableMediaSchema,
  SerializableStyleSchema,
  SerializableTextContentSchema,
} from "../shared";
import type { Template } from "../templates";

const contentSlotSchema = z
  .union([
    SerializableTextContentSchema,
    z.number(),
    z.boolean(),
  ])
  .nullable();

const actionSlotSchema = z
  .union([
    SerializableActionSchema,
    z.array(SerializableActionSchema),
    contentSlotSchema,
  ])
  .nullable();

const editorialImageSchema = z.strictObject({
  src: z.string().optional(),
  alt: z.string(),
  width: z.number().optional(),
  height: z.number().optional(),
  loading: z.enum(["eager", "lazy"]).optional(),
  caption: contentSlotSchema.optional(),
});

const businessImageSchema = z.strictObject({
  src: z.string().optional(),
  alt: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
});

const commerceMoneySchema = z.strictObject({
  amount: z.number(),
  currency: z.string(),
});

const businessSocialLinkSchema = z.strictObject({
  id: z.string(),
  label: z.string(),
  href: z.string(),
  external: z.boolean().optional(),
});

const businessMetricSchema = z.strictObject({
  id: z.string(),
  label: contentSlotSchema,
  value: contentSlotSchema,
  description: contentSlotSchema.optional(),
});

const businessProfileSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  role: contentSlotSchema,
  avatar: businessImageSchema.optional(),
  biography: contentSlotSchema.optional(),
  socials: z.array(businessSocialLinkSchema).optional(),
  href: z.string().optional(),
  external: z.boolean().optional(),
  featured: z.boolean().optional(),
  department: z.string().optional(),
});

const businessDepartmentSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  members: z.array(businessProfileSchema),
});

const businessValueSchema = z.strictObject({
  id: z.string(),
  title: contentSlotSchema,
  description: contentSlotSchema.optional(),
  icon: contentSlotSchema.optional(),
});

const businessTimelineItemSchema = z.strictObject({
  id: z.string(),
  year: contentSlotSchema,
  title: contentSlotSchema,
  description: contentSlotSchema.optional(),
});

const businessServiceFields = {
  id: z.string(),
  title: z.string(),
  description: contentSlotSchema.optional(),
  icon: contentSlotSchema.optional(),
  image: editorialImageSchema.optional(),
  pricing: contentSlotSchema.optional(),
  action: actionSlotSchema.optional(),
  href: z.string().optional(),
  featured: z.boolean().optional(),
  external: z.boolean().optional(),
  number: contentSlotSchema.optional(),
  category: z.string().optional(),
};

const businessServiceSchema = z.strictObject(businessServiceFields);

const businessCaseStudySchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  client: z.string().optional(),
  industry: z.string().optional(),
  challenge: contentSlotSchema.optional(),
  solution: contentSlotSchema.optional(),
  results: contentSlotSchema.optional(),
  metrics: z.array(businessMetricSchema).optional(),
  href: z.string().optional(),
  external: z.boolean().optional(),
  featured: z.boolean().optional(),
  image: editorialImageSchema.optional(),
  beforeAfter: z
    .strictObject({
      before: editorialImageSchema,
      after: editorialImageSchema,
    })
    .optional(),
});

const businessContactPersonSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  role: contentSlotSchema.optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
});

const businessContactDepartmentSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  contacts: z.array(businessContactPersonSchema),
});

const businessCareerPositionSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  department: z.string().optional(),
  location: z.string().optional(),
  employmentType: z.string().optional(),
  description: contentSlotSchema.optional(),
  href: z.string().optional(),
  featured: z.boolean().optional(),
});

const businessBenefitSchema = z.strictObject({
  id: z.string(),
  title: contentSlotSchema,
  description: contentSlotSchema.optional(),
});

const businessPartnerSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  image: businessImageSchema.optional(),
  description: contentSlotSchema.optional(),
  href: z.string().optional(),
  external: z.boolean().optional(),
  category: z.string().optional(),
  featured: z.boolean().optional(),
});

const businessAwardSchema = z.strictObject({
  id: z.string(),
  title: z.string(),
  organization: z.string(),
  year: z.union([z.string(), z.number()]),
  logo: businessImageSchema.optional(),
  description: contentSlotSchema.optional(),
  href: z.string().optional(),
  external: z.boolean().optional(),
  featured: z.boolean().optional(),
});

const businessContactItemSchema = z.strictObject({
  id: z.string(),
  label: contentSlotSchema,
  value: contentSlotSchema,
  href: z.string().optional(),
});

const accommodationFeatureSchema = z.strictObject({
  id: z.string(),
  label: contentSlotSchema,
  description: contentSlotSchema.optional(),
  icon: contentSlotSchema.optional(),
});

const accommodationBadgeSchema = z.strictObject({
  id: z.string(),
  content: contentSlotSchema,
});

const accommodationStatsShape = {
  capacity: z.number().optional(),
  bedrooms: z.number().optional(),
  beds: z.number().optional(),
  bathrooms: z.number().optional(),
};

const accommodationOverviewItemSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  ...accommodationStatsShape,
  description: contentSlotSchema.optional(),
  image: editorialImageSchema.optional(),
  price: commerceMoneySchema.optional(),
  priceNote: contentSlotSchema.optional(),
  badges: z.array(accommodationBadgeSchema).optional(),
  highlights: z.array(accommodationFeatureSchema).optional(),
  href: z.string().optional(),
  action: actionSlotSchema.optional(),
  featured: z.boolean().optional(),
});

const accommodationSleepingArrangementSchema = z.strictObject({
  id: z.string(),
  name: contentSlotSchema,
  description: contentSlotSchema,
});

const accommodationDetailsSchema = z.strictObject({
  name: contentSlotSchema,
  ...accommodationStatsShape,
  description: contentSlotSchema.optional(),
  sleepingArrangements: z
    .array(accommodationSleepingArrangementSchema)
    .optional(),
  highlights: z.array(accommodationFeatureSchema).optional(),
});

const amenitySchema = z.strictObject({
  ...accommodationFeatureSchema.shape,
  content: contentSlotSchema.optional(),
});

const amenityCategorySchema = z.strictObject({
  id: z.string(),
  name: contentSlotSchema,
  items: z.array(amenitySchema),
});

const openingHoursWeekdaySchema = z.enum([
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
]);

const openingHoursIntervalSchema = z.strictObject({
  opensAt: z.string(),
  closesAt: z.string(),
  label: contentSlotSchema.optional(),
});

const openingHoursDaySchema = z.strictObject({
  day: openingHoursWeekdaySchema,
  intervals: z.array(openingHoursIntervalSchema),
});

const openingHoursSeasonSchema = z.strictObject({
  id: z.string(),
  label: contentSlotSchema,
  startDate: z.string(),
  endDate: z.string(),
  days: z.array(openingHoursDaySchema),
});

const openingHoursExceptionSchema = z.strictObject({
  id: z.string(),
  label: contentSlotSchema,
  startDate: z.string(),
  endDate: z.string(),
  intervals: z.array(openingHoursIntervalSchema),
});

const openingHoursSchema = z.strictObject({
  days: z.array(openingHoursDaySchema),
  seasons: z.array(openingHoursSeasonSchema).optional(),
  exceptions: z.array(openingHoursExceptionSchema).optional(),
  timeZone: z.string().optional(),
});

const locationCoordinatesSchema = z.strictObject({
  latitude: z.number(),
  longitude: z.number(),
});

const locationOpeningHoursSchema = z.strictObject({
  day: contentSlotSchema,
  hours: contentSlotSchema,
});

const locationItemSchema = z.strictObject({
  id: z.string(),
  name: contentSlotSchema,
  address: contentSlotSchema.optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  coordinates: locationCoordinatesSchema.optional(),
  openingHours: z.array(locationOpeningHoursSchema).optional(),
  directionsHref: z.string().optional(),
  image: SerializableImageSchema.nullable().optional(),
  mapSlot: contentSlotSchema.optional(),
  description: contentSlotSchema.optional(),
});

const contactFormValueSchema = z.union([z.string(), z.boolean()]);

const contactFormOptionSchema = z.strictObject({
  id: z.union([z.string(), z.number()]).optional(),
  value: z.string(),
  label: z.string(),
  description: contentSlotSchema.optional(),
  group: z.string().optional(),
  disabled: z.boolean().optional(),
});

const contactFormFieldSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  type: z.enum(["text", "email", "phone", "textarea", "select", "checkbox"]),
  label: contentSlotSchema,
  description: contentSlotSchema.optional(),
  placeholder: z.string().optional(),
  required: z.boolean().optional(),
  options: z.array(contactFormOptionSchema).optional(),
});

const contactFormConsentSchema = z.strictObject({
  name: z.string().optional(),
  label: contentSlotSchema,
  description: contentSlotSchema.optional(),
  required: z.boolean().optional(),
  privacyHref: z.string().optional(),
  privacyLabel: contentSlotSchema.optional(),
});

const sectionProps = {
  actions: z
    .union([SerializableActionSchema, z.array(SerializableActionSchema)])
    .nullable()
    .optional(),
  alignment: z.enum(["left", "center", "right"]).optional(),
  "aria-label": z.string().optional(),
  "aria-labelledby": z.string().optional(),
  children: contentSlotSchema.optional(),
  className: z.string().optional(),
  description: contentSlotSchema.optional(),
  eyebrow: contentSlotSchema.optional(),
  fullWidth: z.boolean().optional(),
  id: z.string().optional(),
  noPadding: z.boolean().optional(),
  role: z.string().optional(),
  style: SerializableStyleSchema.optional(),
  tabIndex: z.number().optional(),
  theme: z.enum(["default", "light", "dark", "primary", "secondary", "accent"]).optional(),
  title: contentSlotSchema.optional(),
} satisfies z.ZodRawShape;

const accommodationOverviewTemplate = [
  "accommodation",
  "business",
] as const satisfies readonly [Template, ...Template[]];
const accommodationDetailsTemplate = [
  "accommodation",
  "business",
] as const satisfies readonly [Template, ...Template[]];
const amenityListTemplate = [
  "accommodation",
  "restaurant",
] as const satisfies readonly [Template, ...Template[]];
const houseRulesTemplate = [
  "accommodation",
  "business",
] as const satisfies readonly [Template, ...Template[]];
const openingHoursTemplate = [
  "restaurant",
  "business",
  "accommodation",
] as const satisfies readonly [Template, ...Template[]];
const serviceOptionsTemplate = [
  "accommodation",
  "restaurant",
] as const satisfies readonly [Template, ...Template[]];

export const AboutSectionDefinition = definePiece({
  type: "about-section",
  template: ["business", "agency"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "split",
        "centered",
        "editorial",
        "image-led",
        "story",
        "timeline",
        "stats",
        "team",
        "mission",
        "values",
        "asymmetric",
        "full-width",
      ])
      .optional(),
    company: z
      .strictObject({
        name: z.string(),
        tagline: contentSlotSchema.optional(),
        description: contentSlotSchema.optional(),
        logo: businessImageSchema.optional(),
        href: z.string().optional(),
        external: z.boolean().optional(),
      })
      .optional(),
    story: z
      .strictObject({
        title: contentSlotSchema.optional(),
        description: contentSlotSchema,
        image: editorialImageSchema.optional(),
      })
      .optional(),
    mission: contentSlotSchema.optional(),
    vision: contentSlotSchema.optional(),
    images: z.array(editorialImageSchema).optional(),
    stats: z.array(businessMetricSchema).optional(),
    values: z.array(businessValueSchema).optional(),
    timeline: z.array(businessTimelineItemSchema).optional(),
    team: z.array(businessProfileSchema).optional(),
  }),
});
export const AboutSectionSchema = AboutSectionDefinition.schema;
export type AboutSectionConfig = z.infer<typeof AboutSectionSchema>;

export const AccommodationDetailsSectionDefinition = definePiece({
  type: "accommodation-details-section",
  template: accommodationDetailsTemplate,
  props: z.strictObject({
    ...sectionProps,
    variant: z.enum(["split", "stacked"]).optional(),
    accommodation: accommodationDetailsSchema,
    media: SerializableMediaSchema.nullable().optional(),
    facilities: contentSlotSchema.optional(),
  }),
});
export const AccommodationDetailsSectionSchema =
  AccommodationDetailsSectionDefinition.schema;
export type AccommodationDetailsSectionConfig = z.infer<
  typeof AccommodationDetailsSectionSchema
>;

export const AccommodationOverviewSectionDefinition = definePiece({
  type: "accommodation-overview-section",
  template: accommodationOverviewTemplate,
  props: z.strictObject({
    ...sectionProps,
    variant: z.enum(["grid", "list", "carousel"]).optional(),
    items: z.array(accommodationOverviewItemSchema),
    locale: z.string().optional(),
  }),
});
export const AccommodationOverviewSectionSchema =
  AccommodationOverviewSectionDefinition.schema;
export type AccommodationOverviewSectionConfig = z.infer<
  typeof AccommodationOverviewSectionSchema
>;

export const AmenityListSectionDefinition = definePiece({
  type: "amenity-list-section",
  template: amenityListTemplate,
  props: z.strictObject({
    ...sectionProps,
    variant: z.enum(["compact", "expanded"]).optional(),
    layout: z.enum(["grid", "list"]).optional(),
    categories: z.array(amenityCategorySchema),
    collapsible: z.boolean().optional(),
    defaultExpanded: z.boolean().optional(),
  }),
});
export const AmenityListSectionSchema = AmenityListSectionDefinition.schema;
export type AmenityListSectionConfig = z.infer<typeof AmenityListSectionSchema>;

export const AwardsSectionDefinition = definePiece({
  type: "awards-section",
  template: ["business", "agency"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "grid",
        "list",
        "featured",
        "badges",
        "timeline",
        "cards",
        "logo-wall",
        "split",
        "compact",
        "editorial",
      ])
      .optional(),
    items: z.array(businessAwardSchema),
    featuredAward: z.union([businessAwardSchema, z.string()]).optional(),
  }),
});
export const AwardsSectionSchema = AwardsSectionDefinition.schema;
export type AwardsSectionConfig = z.infer<typeof AwardsSectionSchema>;

export const CareersSectionDefinition = definePiece({
  type: "careers-section",
  template: ["business", "agency", "saas"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "list",
        "grid",
        "featured",
        "departments",
        "culture",
        "split",
        "benefits",
        "editorial",
        "cards",
        "locations",
        "compact",
        "hiring",
      ])
      .optional(),
    positions: z.array(businessCareerPositionSchema),
    benefits: z.array(businessBenefitSchema).optional(),
    culture: contentSlotSchema.optional(),
    emptyState: contentSlotSchema.optional(),
    featuredPosition: z.union([businessCareerPositionSchema, z.string()]).optional(),
  }),
});
export const CareersSectionSchema = CareersSectionDefinition.schema;
export type CareersSectionConfig = z.infer<typeof CareersSectionSchema>;

export const CaseStudiesSectionDefinition = definePiece({
  type: "case-studies-section",
  template: ["business", "agency", "portfolio", "saas"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "grid",
        "featured",
        "split",
        "masonry",
        "carousel",
        "editorial",
        "metrics",
        "before-after",
        "cards",
        "list",
        "portfolio",
        "bento",
        "horizontal",
      ])
      .optional(),
    items: z.array(businessCaseStudySchema),
    featuredCase: z.union([businessCaseStudySchema, z.string()]).optional(),
  }),
});
export const CaseStudiesSectionSchema = CaseStudiesSectionDefinition.schema;
export type CaseStudiesSectionConfig = z.infer<typeof CaseStudiesSectionSchema>;

export const ContactFormDefinition = definePiece({
  type: "contact-form",
  template: ["business", "saas"] as const,
  props: z.strictObject({
    fields: z.array(contactFormFieldSchema).optional(),
    value: z.record(z.string(), contactFormValueSchema).optional(),
    defaultValue: z.record(z.string(), contactFormValueSchema).optional(),
    errors: z.record(z.string(), contentSlotSchema).optional(),
    error: contentSlotSchema.optional(),
    success: contentSlotSchema.optional(),
    loading: z.boolean().optional(),
    disabled: z.boolean().optional(),
    title: contentSlotSchema.optional(),
    description: contentSlotSchema.optional(),
    submitLabel: contentSlotSchema.optional(),
    loadingLabel: contentSlotSchema.optional(),
    consent: contactFormConsentSchema.optional(),
    honeypotName: z.string().optional(),
    honeypotLabel: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const ContactFormSchema = ContactFormDefinition.schema;
export type ContactFormConfig = z.infer<typeof ContactFormSchema>;

export const ContactSectionDefinition = definePiece({
  type: "contact-section",
  template: ["business", "agency", "saas"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "split",
        "centered",
        "form",
        "card",
        "map",
        "details",
        "minimal",
        "full-width",
        "departments",
        "multi-column",
        "editorial",
        "support",
        "inquiry",
      ])
      .optional(),
    address: contentSlotSchema.optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    openingHours: contentSlotSchema.optional(),
    details: z.array(businessContactItemSchema).optional(),
    departments: z.array(businessContactDepartmentSchema).optional(),
    formSlot: contentSlotSchema.optional(),
    mapSlot: contentSlotSchema.optional(),
    mapLabel: z.string().optional(),
    successSlot: contentSlotSchema.optional(),
  }),
});
export const ContactSectionSchema = ContactSectionDefinition.schema;
export type ContactSectionConfig = z.infer<typeof ContactSectionSchema>;

export const HostProfileSectionDefinition = definePiece({
  type: "host-profile-section",
  template: ["accommodation", "business"] as const,
  props: z.strictObject({
    ...sectionProps,
    host: z.strictObject({
      id: z.string(),
      name: z.string(),
      role: contentSlotSchema.optional(),
      avatar: businessImageSchema.optional(),
      biography: contentSlotSchema.optional(),
      socials: z.array(businessSocialLinkSchema).optional(),
      href: z.string().optional(),
      external: z.boolean().optional(),
      featured: z.boolean().optional(),
      department: z.string().optional(),
      languages: z.array(z.string()).optional(),
      story: contentSlotSchema.optional(),
      contactAction: actionSlotSchema.optional(),
    }),
    variant: z.enum(["compact", "profile"]).optional(),
    languagesLabel: z.string().optional(),
    storyLabel: contentSlotSchema.optional(),
  }),
});
export const HostProfileSectionSchema = HostProfileSectionDefinition.schema;
export type HostProfileSectionConfig = z.infer<typeof HostProfileSectionSchema>;

export const HouseRulesSectionDefinition = definePiece({
  type: "house-rules-section",
  template: houseRulesTemplate,
  props: z.strictObject({
    ...sectionProps,
    categories: z.array(
      z.strictObject({
        id: z.string(),
        title: contentSlotSchema,
        description: contentSlotSchema.optional(),
        rules: z.array(
          z.strictObject({
            id: z.string(),
            label: contentSlotSchema,
            value: contentSlotSchema,
            description: contentSlotSchema.optional(),
          }),
        ),
      }),
    ),
    variant: z.enum(["compact", "expanded"]).optional(),
    collapsible: z.boolean().optional(),
    defaultOpen: z.boolean().optional(),
    emptyState: contentSlotSchema.optional(),
  }),
});
export const HouseRulesSectionSchema = HouseRulesSectionDefinition.schema;
export type HouseRulesSectionConfig = z.infer<typeof HouseRulesSectionSchema>;

export const LocationSectionDefinition = definePiece({
  type: "location-section",
  template: ["business", "restaurant", "accommodation"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "map",
        "split",
        "cards",
        "offices",
        "single",
        "directions",
        "image",
        "gallery",
        "hours",
        "interactive",
      ])
      .optional(),
    locations: z.array(locationItemSchema),
    selectedLocationId: z.string().optional(),
    defaultSelectedLocationId: z.string().optional(),
    mapSlot: contentSlotSchema.optional(),
    mapLabel: z.string().optional(),
  }),
});
export const LocationSectionSchema = LocationSectionDefinition.schema;
export type LocationSectionConfig = z.infer<typeof LocationSectionSchema>;

export const OpeningHoursSectionDefinition = definePiece({
  type: "opening-hours-section",
  template: openingHoursTemplate,
  props: z.strictObject({
    ...sectionProps,
    openingHours: openingHoursSchema,
    variant: z.enum(["compact", "expanded"]).optional(),
    showStatus: z.boolean().optional(),
    locale: z.string().optional(),
    openLabel: contentSlotSchema.optional(),
    closedLabel: contentSlotSchema.optional(),
    unknownStatusLabel: contentSlotSchema.optional(),
    unknownHoursLabel: contentSlotSchema.optional(),
    currentStatusLabel: contentSlotSchema.optional(),
    timeZoneLabel: contentSlotSchema.optional(),
    exceptionsLabel: contentSlotSchema.optional(),
    seasonsLabel: contentSlotSchema.optional(),
  }),
});
export const OpeningHoursSectionSchema = OpeningHoursSectionDefinition.schema;
export type OpeningHoursSectionConfig = z.infer<
  typeof OpeningHoursSectionSchema
>;

export const PartnersSectionDefinition = definePiece({
  type: "partners-section",
  template: ["business", "agency", "saas"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "grid",
        "logo-wall",
        "featured",
        "categories",
        "cards",
        "network",
        "split",
        "carousel",
        "ecosystem",
        "minimal",
      ])
      .optional(),
    items: z.array(businessPartnerSchema),
    featuredPartner: z.union([businessPartnerSchema, z.string()]).optional(),
  }),
});
export const PartnersSectionSchema = PartnersSectionDefinition.schema;
export type PartnersSectionConfig = z.infer<typeof PartnersSectionSchema>;

const businessServiceWithoutPricingFields = {
  id: businessServiceFields.id,
  title: businessServiceFields.title,
  description: businessServiceFields.description,
  icon: businessServiceFields.icon,
  image: businessServiceFields.image,
  action: businessServiceFields.action,
  href: businessServiceFields.href,
  featured: businessServiceFields.featured,
  external: businessServiceFields.external,
  number: businessServiceFields.number,
  category: businessServiceFields.category,
};

const serviceOptionSchema = z.strictObject({
  ...businessServiceWithoutPricingFields,
  inclusion: z.enum(["included", "optional"]).optional(),
  price: contentSlotSchema.optional(),
});

const servicesSectionVariantSchema = z.enum([
  "grid",
  "cards",
  "list",
  "split",
  "alternating",
  "featured",
  "icons",
  "numbered",
  "pricing",
  "editorial",
  "categorized",
  "carousel",
]);

export const ServiceOptionsSectionDefinition = definePiece({
  type: "service-options-section",
  template: serviceOptionsTemplate,
  props: z.strictObject({
    ...sectionProps,
    variant: servicesSectionVariantSchema.optional(),
    services: z.array(serviceOptionSchema),
    featuredServiceId: z.string().optional(),
    includedLabel: contentSlotSchema.optional(),
    optionalLabel: contentSlotSchema.optional(),
  }),
});
export const ServiceOptionsSectionSchema =
  ServiceOptionsSectionDefinition.schema;
export type ServiceOptionsSectionConfig = z.infer<
  typeof ServiceOptionsSectionSchema
>;

export const ServicesSectionDefinition = definePiece({
  type: "services-section",
  template: ["business", "agency", "saas", "restaurant"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: servicesSectionVariantSchema.optional(),
    items: z.array(businessServiceSchema),
    featuredService: z.union([businessServiceSchema, z.string()]).optional(),
  }),
});
export const ServicesSectionSchema = ServicesSectionDefinition.schema;
export type ServicesSectionConfig = z.infer<typeof ServicesSectionSchema>;

export const TeamSectionDefinition = definePiece({
  type: "team-section",
  template: ["business", "agency", "saas"] as const,
  props: z.strictObject({
    ...sectionProps,
    variant: z
      .enum([
        "grid",
        "cards",
        "featured",
        "leadership",
        "departments",
        "horizontal",
        "carousel",
        "editorial",
        "compact",
        "asymmetric",
        "profile",
        "split",
      ])
      .optional(),
    items: z.array(businessProfileSchema).optional(),
    departments: z.array(businessDepartmentSchema).optional(),
    featuredMember: z.union([businessProfileSchema, z.string()]).optional(),
  }),
});
export const TeamSectionSchema = TeamSectionDefinition.schema;
export type TeamSectionConfig = z.infer<typeof TeamSectionSchema>;

export const businessPieceDefinitions = {
  "about-section": AboutSectionDefinition,
  "accommodation-details-section": AccommodationDetailsSectionDefinition,
  "accommodation-overview-section": AccommodationOverviewSectionDefinition,
  "amenity-list-section": AmenityListSectionDefinition,
  "awards-section": AwardsSectionDefinition,
  "careers-section": CareersSectionDefinition,
  "case-studies-section": CaseStudiesSectionDefinition,
  "contact-form": ContactFormDefinition,
  "contact-section": ContactSectionDefinition,
  "host-profile-section": HostProfileSectionDefinition,
  "house-rules-section": HouseRulesSectionDefinition,
  "location-section": LocationSectionDefinition,
  "opening-hours-section": OpeningHoursSectionDefinition,
  "partners-section": PartnersSectionDefinition,
  "service-options-section": ServiceOptionsSectionDefinition,
  "services-section": ServicesSectionDefinition,
  "team-section": TeamSectionDefinition,
} as const;

export const businessPieceSchemas = [
  AboutSectionSchema,
  AccommodationDetailsSectionSchema,
  AccommodationOverviewSectionSchema,
  AmenityListSectionSchema,
  AwardsSectionSchema,
  CareersSectionSchema,
  CaseStudiesSectionSchema,
  ContactFormSchema,
  ContactSectionSchema,
  HostProfileSectionSchema,
  HouseRulesSectionSchema,
  LocationSectionSchema,
  OpeningHoursSectionSchema,
  PartnersSectionSchema,
  ServiceOptionsSectionSchema,
  ServicesSectionSchema,
  TeamSectionSchema,
] as const;
