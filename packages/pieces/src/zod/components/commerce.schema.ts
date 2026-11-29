import * as z from "zod/v4";

import { definePiece } from "../types";
import {
  SerializableActionSchema,
  SerializableImageSchema,
  SerializableStyleSchema,
  SerializableTextContentSchema,
} from "../shared";

const content = SerializableTextContentSchema;
const actionSlot = z.union([
  SerializableActionSchema,
  z.array(SerializableActionSchema),
]);
const isoDateTime = z.iso.datetime();
const weekStartsOn = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
  z.literal(6),
]);
const availabilityDayStatus = z.enum([
  "available",
  "unavailable",
  "blocked",
  "check-in-only",
  "check-out-only",
  "changeover",
]);
const currencyAmount = z.strictObject({
  amount: z.number(),
  currency: z.string(),
});
const commerceImage = SerializableImageSchema.omit({
  caption: true,
})
  .extend({
    loading: z.enum(["eager", "lazy"]).optional(),
  })
  .strict();
const commerceRating = z.strictObject({
  value: z.number(),
  count: z.number().optional(),
  max: z.number().optional(),
});
const productGridLabel = z.strictObject({
  id: z.string(),
  content,
});
const dietaryInformationItem = z.strictObject({
  id: z.string(),
  label: content,
  icon: content.optional(),
  description: content.optional(),
});
const guestCount = z.strictObject({
  adults: z.number(),
  children: z.number(),
  childAges: z.array(z.number().nullable()).optional(),
});
const dateFormat = z.strictObject({
  localeMatcher: z.enum(["best fit", "lookup"]).optional(),
  weekday: z.enum(["long", "short", "narrow"]).optional(),
  era: z.enum(["long", "short", "narrow"]).optional(),
  year: z.enum(["numeric", "2-digit"]).optional(),
  month: z
    .enum(["numeric", "2-digit", "long", "short", "narrow"])
    .optional(),
  day: z.enum(["numeric", "2-digit"]).optional(),
  dayPeriod: z.enum(["narrow", "short", "long"]).optional(),
  hour: z.enum(["numeric", "2-digit"]).optional(),
  minute: z.enum(["numeric", "2-digit"]).optional(),
  second: z.enum(["numeric", "2-digit"]).optional(),
  fractionalSecondDigits: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  timeZoneName: z
    .enum([
      "short",
      "long",
      "shortOffset",
      "longOffset",
      "shortGeneric",
      "longGeneric",
    ])
    .optional(),
  formatMatcher: z.enum(["basic", "best fit"]).optional(),
  hour12: z.boolean().optional(),
  timeZone: z.string().optional(),
  hourCycle: z.enum(["h11", "h12", "h23", "h24"]).optional(),
  dateStyle: z.enum(["full", "long", "medium", "short"]).optional(),
  timeStyle: z.enum(["full", "long", "medium", "short"]).optional(),
});
const rootProps = z.strictObject({
  as: z.string().min(1).optional(),
  theme: z.enum(["default", "light", "dark", "primary", "secondary", "accent"]).optional(),
  fullWidth: z.boolean().optional(),
  noPadding: z.boolean().optional(),
  id: z.string().optional(),
  className: z.string().optional(),
  role: z.string().optional(),
  style: SerializableStyleSchema.optional(),
  lang: z.string().optional(),
  dir: z.enum(["ltr", "rtl", "auto"]).optional(),
  hidden: z.boolean().optional(),
  tabIndex: z.number().int().optional(),
  accessKey: z.string().optional(),
  contentEditable: z.union([z.boolean(), z.enum(["true", "false", "inherit"])]).optional(),
  draggable: z.boolean().optional(),
  spellCheck: z.boolean().optional(),
  translate: z.enum(["yes", "no"]).optional(),
  "data-testid": z.string().optional(),
  "aria-label": z.string().optional(),
  "aria-labelledby": z.string().optional(),
  "aria-describedby": z.string().optional(),
  "aria-details": z.string().optional(),
  "aria-errormessage": z.string().optional(),
  "aria-roledescription": z.string().optional(),
  "aria-keyshortcuts": z.string().optional(),
  "aria-hidden": z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  "aria-busy": z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  "aria-live": z.enum(["off", "assertive", "polite"]).optional(),
  "aria-atomic": z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  "aria-current": z
    .union([
      z.boolean(),
      z.enum(["page", "step", "location", "date", "time", "true", "false"]),
    ])
    .optional(),
  "aria-expanded": z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  "aria-disabled": z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  "aria-invalid": z
    .union([z.boolean(), z.enum(["true", "false", "grammar", "spelling"])])
    .optional(),
  "aria-required": z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  "aria-controls": z.string().optional(),
  "aria-haspopup": z
    .union([
      z.boolean(),
      z.enum(["true", "false", "menu", "listbox", "tree", "grid", "dialog"]),
    ])
    .optional(),
  "aria-modal": z.union([z.boolean(), z.enum(["true", "false"])]).optional(),
  "aria-pressed": z
    .union([z.boolean(), z.enum(["true", "false", "mixed"])])
    .optional(),
});
const marketingProps = rootProps.extend({
  actions: actionSlot.optional(),
  alignment: z.enum(["start", "center", "end"]).optional(),
  children: content.optional(),
  description: content.optional(),
  eyebrow: content.optional(),
  title: content.optional(),
  titleAs: z.string().min(1).optional(),
});
const productGridVariant = z.enum([
  "grid",
  "masonry",
  "featured",
  "horizontal",
  "carousel",
  "compact",
  "editorial",
  "collection",
  "category",
  "list",
  "asymmetric",
  "bento",
  "mixed",
  "minimal",
]);
const productGridItem = z.strictObject({
  id: z.string(),
  name: z.string(),
  price: currencyAmount,
  image: commerceImage.optional(),
  compareAtPrice: currencyAmount.optional(),
  labels: z.array(productGridLabel).optional(),
  rating: commerceRating.optional(),
  description: content.optional(),
  category: z.string().optional(),
  collection: z.string().optional(),
  href: z.string().optional(),
  action: actionSlot.optional(),
  featured: z.boolean().optional(),
});
const paymentMethodOption = z.strictObject({
  id: z.string(),
  label: content,
  description: content.optional(),
  icon: content.optional(),
  provider: z.string().optional(),
  disabled: z.boolean().optional(),
});
const availabilityErrors = z.strictObject({
  checkIn: content.optional(),
  checkOut: content.optional(),
  adults: content.optional(),
  children: content.optional(),
  childAges: content.optional(),
  accommodationId: content.optional(),
});
const tableReservationFields = {
  date: z.string().nullable(),
  time: z.string().nullable(),
  partySize: z.number(),
  seating: z.enum(["any", "indoor", "outdoor"]),
  seatingPreference: z.string(),
  specialRequests: z.string(),
  guestName: z.string(),
  email: z.string(),
  phone: z.string(),
};
const tableReservationValues = z.strictObject(tableReservationFields);
const tableReservationErrors = z.strictObject({
  date: content.optional(),
  time: content.optional(),
  partySize: content.optional(),
  seating: content.optional(),
  seatingPreference: content.optional(),
  specialRequests: content.optional(),
  guestName: content.optional(),
  email: content.optional(),
  phone: content.optional(),
});
const dateRange = z.strictObject({
  start: isoDateTime.nullable(),
  end: isoDateTime.nullable(),
});
const availabilityManagerCell = z.strictObject({
  resourceId: z.string(),
  date: isoDateTime,
});
const availabilityManagerRange = z.strictObject({
  start: isoDateTime,
  end: isoDateTime,
  resourceId: z.string().optional(),
});
const availabilityManagerSelection = z.strictObject({
  cells: z.array(availabilityManagerCell),
  anchor: availabilityManagerCell.nullable().optional(),
  range: availabilityManagerRange.nullable().optional(),
});
const availabilityManagerPrice = currencyAmount;
const availabilityManagerDay = z.strictObject({
  date: isoDateTime,
  status: availabilityDayStatus.optional(),
  price: availabilityManagerPrice.optional(),
  label: content.optional(),
  indicator: content.optional(),
  disabled: z.boolean().optional(),
});
const availabilityManagerResource = z.strictObject({
  id: z.string(),
  label: content.optional(),
  name: content.optional(),
  description: content.optional(),
  days: z.array(availabilityManagerDay).optional(),
  availability: z.array(availabilityManagerDay).optional(),
});
const availabilityManagerBulkEdit = z.strictObject({
  status: availabilityDayStatus.optional(),
  price: availabilityManagerPrice.nullable().optional(),
});
const guestCountInitialValue = z.strictObject({
  adults: z.number().optional(),
  children: z.number().optional(),
  childAges: z.array(z.number().nullable()).optional(),
});

export const ProductGridSectionDefinition = definePiece({
  type: "product-grid-section",
  template: ["product", "store"] as const,
  props: marketingProps.extend({
    variant: productGridVariant.optional(),
    items: z.array(productGridItem),
    locale: z.string().optional(),
  }),
});
export const ProductGridSectionSchema = ProductGridSectionDefinition.schema;
export type ProductGridSectionConfig = z.infer<typeof ProductGridSectionSchema>;

const giftVoucherOption = z.strictObject({
  id: z.string(),
  name: z.string(),
  price: currencyAmount,
  image: commerceImage.optional(),
  compareAtPrice: currencyAmount.optional(),
  labels: z.array(productGridLabel).optional(),
  rating: commerceRating.optional(),
  description: content.optional(),
  category: z.string().optional(),
  collection: z.string().optional(),
  featured: z.boolean().optional(),
  arrangement: content.optional(),
  purchaseHref: z.string().optional(),
  purchaseAction: actionSlot.optional(),
  purchaseLabel: content.optional(),
});
export const GiftVoucherSectionDefinition = definePiece({
  type: "gift-voucher-section",
  template: ["store", "product"] as const,
  props: marketingProps.extend({
    variant: productGridVariant.optional(),
    vouchers: z.array(giftVoucherOption),
    locale: z.string().optional(),
    purchaseLabel: content.optional(),
    emptyState: content.optional(),
  }),
});
export const GiftVoucherSectionSchema = GiftVoucherSectionDefinition.schema;
export type GiftVoucherSectionConfig = z.infer<typeof GiftVoucherSectionSchema>;

const categoriesVariant = z.enum([
  "grid",
  "image-grid",
  "cards",
  "horizontal",
  "carousel",
  "editorial",
  "featured",
  "split",
  "list",
  "compact",
]);
const categoryItem = z.strictObject({
  id: z.string(),
  title: z.string(),
  image: commerceImage.optional(),
  description: content.optional(),
  href: z.string().optional(),
  featured: z.boolean().optional(),
});
export const CategoriesSectionDefinition = definePiece({
  type: "categories-section",
  template: ["store", "product"] as const,
  props: marketingProps.extend({
    variant: categoriesVariant.optional(),
    items: z.array(categoryItem),
  }),
});
export const CategoriesSectionSchema = CategoriesSectionDefinition.schema;
export type CategoriesSectionConfig = z.infer<typeof CategoriesSectionSchema>;

const productGalleryVariant = z.enum([
  "grid",
  "masonry",
  "featured",
  "carousel",
  "thumbnails",
  "split",
  "editorial",
  "fullscreen",
  "stacked",
  "collage",
  "horizontal",
  "vertical",
]);
const productGalleryImage = SerializableImageSchema.extend({
  id: z.string(),
  loading: z.enum(["eager", "lazy"]).optional(),
}).strict();
export const ProductGallerySectionDefinition = definePiece({
  type: "product-gallery-section",
  template: ["product", "store"] as const,
  props: marketingProps.extend({
    variant: productGalleryVariant.optional(),
    images: z.array(productGalleryImage),
    initialImageId: z.string().optional(),
    lightbox: z.boolean().optional(),
    zoom: z.boolean().optional(),
  }),
});
export const ProductGallerySectionSchema =
  ProductGallerySectionDefinition.schema;
export type ProductGallerySectionConfig = z.infer<
  typeof ProductGallerySectionSchema
>;

const cartSummaryVariant = z.enum([
  "sidebar",
  "compact",
  "full",
  "card",
  "sticky",
  "checkout",
  "split",
  "minimal",
  "detailed",
  "mobile",
]);
const cartSummaryItem = z.strictObject({
  id: z.string(),
  name: z.string(),
  quantity: z.number(),
  unitPrice: currencyAmount,
  lineTotal: currencyAmount.optional(),
  image: commerceImage.optional(),
  description: content.optional(),
  href: z.string().optional(),
});
const cartSummaryAdjustment = z.strictObject({
  id: z.string(),
  label: z.string(),
  amount: currencyAmount,
});
const cartSummaryTotals = z.strictObject({
  subtotal: currencyAmount.optional(),
  discounts: z.array(cartSummaryAdjustment).optional(),
  shipping: currencyAmount.optional(),
  total: currencyAmount.optional(),
});
export const CartSummarySectionDefinition = definePiece({
  type: "cart-summary-section",
  template: ["store", "product"] as const,
  props: marketingProps.extend({
    variant: cartSummaryVariant.optional(),
    items: z.array(cartSummaryItem),
    totals: cartSummaryTotals.optional(),
    emptyState: content.optional(),
    locale: z.string().optional(),
  }),
});
export const CartSummarySectionSchema = CartSummarySectionDefinition.schema;
export type CartSummarySectionConfig = z.infer<
  typeof CartSummarySectionSchema
>;

const productDetailsVariant = z.enum([
  "split",
  "gallery",
  "editorial",
  "tabs",
  "accordion",
  "specifications",
  "features",
  "comparison",
  "compact",
  "full-width",
  "sticky",
  "media-led",
]);
const productSpecification = z.strictObject({
  id: z.string(),
  label: z.string(),
  value: content,
});
const productComparisonRow = z.strictObject({
  id: z.string(),
  label: z.string(),
  productValue: content,
  comparisonValue: content,
});
const productDetailsComparison = z.strictObject({
  comparisonName: z.string(),
  rows: z.array(productComparisonRow),
});
const productDetailsData = z.strictObject({
  id: z.string(),
  name: z.string(),
  description: content.optional(),
  media: z.array(commerceImage).optional(),
  price: currencyAmount.optional(),
  compareAtPrice: currencyAmount.optional(),
  rating: commerceRating.optional(),
  labels: z.array(productGridLabel).optional(),
  availability: content.optional(),
  variantSelector: content.optional(),
  features: z.array(content).optional(),
  specifications: z.array(productSpecification).optional(),
  comparison: productDetailsComparison.optional(),
  actions: actionSlot.optional(),
});
export const ProductDetailsSectionDefinition = definePiece({
  type: "product-details-section",
  template: ["product", "store"] as const,
  props: marketingProps.extend({
    variant: productDetailsVariant.optional(),
    product: productDetailsData,
    locale: z.string().optional(),
  }),
});
export const ProductDetailsSectionSchema =
  ProductDetailsSectionDefinition.schema;
export type ProductDetailsSectionConfig = z.infer<
  typeof ProductDetailsSectionSchema
>;

const bookingSectionVariant = z.enum([
  "calendar",
  "form",
  "split",
  "availability",
  "appointment",
  "event",
  "accommodation",
  "restaurant",
  "multi-step",
  "sidebar",
  "compact",
]);
const bookingStep = z.strictObject({
  id: z.string(),
  title: content,
  completed: z.boolean().optional(),
  disabled: z.boolean().optional(),
});
export const BookingSectionDefinition = definePiece({
  type: "booking-section",
  template: ["accommodation", "restaurant", "event"] as const,
  props: marketingProps.omit({ as: true }).extend({
    variant: bookingSectionVariant.optional(),
    bookingDetails: content.optional(),
    calendar: content.optional(),
    availability: content.optional(),
    formSlot: content.optional(),
    priceSummary: content.optional(),
    steps: z.array(bookingStep).optional(),
    currentStepId: z.string().optional(),
    submitLabel: content.optional(),
    loading: z.boolean().optional(),
    success: content.optional(),
    error: content.optional(),
  }),
});
export const BookingSectionSchema = BookingSectionDefinition.schema;
export type BookingSectionConfig = z.infer<typeof BookingSectionSchema>;

const availabilitySearchValues = z.strictObject({
  checkIn: isoDateTime.nullable(),
  checkOut: isoDateTime.nullable(),
  guests: guestCount,
  accommodationId: z.string().nullable(),
  flexibleDates: z.boolean(),
});
const availabilitySearchInitialValue = z.strictObject({
  checkIn: isoDateTime.nullable().optional(),
  checkOut: isoDateTime.nullable().optional(),
  accommodationId: z.string().nullable().optional(),
  flexibleDates: z.boolean().optional(),
  guests: guestCountInitialValue.optional(),
});
const availabilityAccommodationOption = z.strictObject({
  id: z.string(),
  name: z.string(),
  description: content.optional(),
  disabled: z.boolean().optional(),
});
const availabilityChildAgeOption = z.strictObject({
  value: z.number(),
  label: z.string(),
});
export const AvailabilitySearchSectionDefinition = definePiece({
  type: "availability-search-section",
  template: ["accommodation"] as const,
  props: marketingProps.omit({ children: true }).extend({
    variant: z.enum(["compact", "expanded"]).optional(),
    value: availabilitySearchValues.optional(),
    defaultValue: availabilitySearchInitialValue.optional(),
    accommodations: z.array(availabilityAccommodationOption).optional(),
    childAgeOptions: z.array(availabilityChildAgeOption).optional(),
    accommodationRequired: z.boolean().optional(),
    minAdults: z.number().optional(),
    maxAdults: z.number().optional(),
    minChildren: z.number().optional(),
    maxChildren: z.number().optional(),
    locale: z.string().optional(),
    dateFormat: dateFormat.optional(),
    requiredDescription: content.optional(),
    errors: availabilityErrors.optional(),
    error: content.optional(),
    loading: z.boolean().optional(),
    disabled: z.boolean().optional(),
    submitLabel: content.optional(),
    loadingLabel: content.optional(),
  }),
});
export const AvailabilitySearchSectionSchema =
  AvailabilitySearchSectionDefinition.schema;
export type AvailabilitySearchSectionConfig = z.infer<
  typeof AvailabilitySearchSectionSchema
>;

const ratePlanService = z.strictObject({
  id: z.string(),
  label: content,
  description: content.optional(),
});
const ratePlan = z.strictObject({
  id: z.string(),
  name: content,
  description: content.optional(),
  arrangement: content.optional(),
  pricePerNight: currencyAmount,
  weeklyPrice: currencyAmount.optional(),
  includedServices: z.array(ratePlanService).optional(),
  cancellation: content.optional(),
  featured: z.boolean().optional(),
  recommendedLabel: content.optional(),
  disabled: z.boolean().optional(),
  action: actionSlot.optional(),
  actionLabel: content.optional(),
});
export const RatePlansSectionDefinition = definePiece({
  type: "rate-plans-section",
  template: ["accommodation"] as const,
  props: marketingProps.extend({
    plans: z.array(ratePlan),
    locale: z.string().optional(),
    recommendedLabel: content.optional(),
    selectLabel: content.optional(),
    emptyState: content.optional(),
  }),
});
export const RatePlansSectionSchema = RatePlansSectionDefinition.schema;
export type RatePlansSectionConfig = z.infer<typeof RatePlansSectionSchema>;

const staySummaryAccommodation = z.strictObject({
  name: content,
  description: content.optional(),
  image: commerceImage.optional(),
});
const staySummaryPriceLine = z.strictObject({
  id: z.string(),
  label: content,
  amount: currencyAmount,
  kind: z.enum(["rate", "discount", "fee", "service"]).optional(),
});
export const StaySummarySectionDefinition = definePiece({
  type: "stay-summary-section",
  template: ["accommodation"] as const,
  props: marketingProps.extend({
    accommodation: staySummaryAccommodation,
    checkIn: isoDateTime.nullable(),
    checkOut: isoDateTime.nullable(),
    guests: guestCount,
    nights: z.number().optional(),
    priceLines: z.array(staySummaryPriceLine).optional(),
    subtotal: currencyAmount.optional(),
    total: currencyAmount,
    variant: z.enum(["default", "compact"]).optional(),
    locale: z.string().optional(),
    timeZone: z.string().optional(),
    totalLabel: content.optional(),
    editLabel: content.optional(),
    continueLabel: content.optional(),
  }),
});
export const StaySummarySectionSchema = StaySummarySectionDefinition.schema;
export type StaySummarySectionConfig = z.infer<
  typeof StaySummarySectionSchema
>;

export const DietaryInformationDefinition = definePiece({
  type: "dietary-information",
  template: ["restaurant"] as const,
  props: z.strictObject({
    tags: z.array(dietaryInformationItem).optional(),
    allergens: z.array(dietaryInformationItem).optional(),
    variant: z.enum(["compact", "expanded"]).optional(),
    dietaryHeading: content.optional(),
    allergenHeading: content.optional(),
    showDetailsPopover: z.boolean().optional(),
    detailsLabel: content.optional(),
    popoverTitle: content.optional(),
    closeLabel: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const DietaryInformationSchema = DietaryInformationDefinition.schema;
export type DietaryInformationConfig = z.infer<
  typeof DietaryInformationSchema
>;

const restaurantDish = z.strictObject({
  id: z.string(),
  name: content,
  description: content.optional(),
  price: currencyAmount,
  image: commerceImage.optional(),
  dietaryTags: z.array(dietaryInformationItem).optional(),
  allergens: z.array(dietaryInformationItem).optional(),
  featured: z.boolean().optional(),
  popular: z.boolean().optional(),
  portionSize: content.optional(),
});
const dishCardHeadingAs = z.enum(["h3", "h4", "h5", "h6"]);
export const DishCardDefinition = definePiece({
  type: "dish-card",
  template: ["restaurant"] as const,
  props: z.strictObject({
    dish: restaurantDish,
    variant: z.enum(["compact", "standard", "featured"]).optional(),
    headingAs: dishCardHeadingAs.optional(),
    locale: z.string().optional(),
    featuredLabel: content.optional(),
    popularLabel: content.optional(),
    dietaryInformationVariant: z.enum(["compact", "expanded"]).optional(),
    showDietaryDetailsPopover: z.boolean().optional(),
    mediaSlot: content.optional(),
    contentSlot: content.optional(),
    actions: actionSlot.optional(),
    className: z.string().optional(),
  }),
});
export const DishCardSchema = DishCardDefinition.schema;
export type DishCardConfig = z.infer<typeof DishCardSchema>;

const restaurantMenuCategory = z.strictObject({
  id: z.string(),
  title: content,
  description: content.optional(),
  dishes: z.array(restaurantDish),
});
const restaurantMenu = z.strictObject({
  id: z.string(),
  title: content,
  description: content.optional(),
  categories: z.array(restaurantMenuCategory),
});
export const RestaurantMenuSectionDefinition = definePiece({
  type: "restaurant-menu-section",
  template: ["restaurant"] as const,
  props: marketingProps.extend({
    menus: z.array(restaurantMenu),
    locale: z.string().optional(),
    cardVariant: z.enum(["compact", "standard", "featured"]).optional(),
    dietaryInformationVariant: z.enum(["compact", "expanded"]).optional(),
    showDietaryDetailsPopover: z.boolean().optional(),
    featuredLabel: content.optional(),
    popularLabel: content.optional(),
    dietaryFilters: z
      .array(
        z.strictObject({
          id: z.string(),
          label: z.string(),
        }),
      )
      .optional(),
    selectedDietaryTagId: z.string().nullable().optional(),
    categoryNavigationLabel: z.string().optional(),
    filterLabel: content.optional(),
    allDishesLabel: content.optional(),
    emptyState: content.optional(),
    filterEmptyState: content.optional(),
  }),
});
export const RestaurantMenuSectionSchema =
  RestaurantMenuSectionDefinition.schema;
export type RestaurantMenuSectionConfig = z.infer<
  typeof RestaurantMenuSectionSchema
>;

export const TableReservationSectionDefinition = definePiece({
  type: "table-reservation-section",
  template: ["restaurant"] as const,
  props: marketingProps.extend({
    value: tableReservationValues.optional(),
    defaultValue: tableReservationValues.partial().optional(),
    minPartySize: z.number().optional(),
    maxPartySize: z.number().optional(),
    locale: z.string().optional(),
    dateFormat: dateFormat.optional(),
    requiredDescription: content.optional(),
    errors: tableReservationErrors.optional(),
    error: content.optional(),
    success: content.optional(),
    loading: z.boolean().optional(),
    disabled: z.boolean().optional(),
    dateLabel: content.optional(),
    timeLabel: content.optional(),
    partySizeLabel: content.optional(),
    seatingLabel: content.optional(),
    anySeatingLabel: z.string().optional(),
    indoorLabel: z.string().optional(),
    outdoorLabel: z.string().optional(),
    seatingPreferenceLabel: content.optional(),
    specialRequestsLabel: content.optional(),
    guestNameLabel: content.optional(),
    emailLabel: content.optional(),
    phoneLabel: content.optional(),
    submitLabel: content.optional(),
    loadingLabel: content.optional(),
    bookingHref: z.string().optional(),
    bookingLinkLabel: content.optional(),
    bookingLinkDescription: content.optional(),
    calendarLabel: z.string().optional(),
  }),
});
export const TableReservationSectionSchema =
  TableReservationSectionDefinition.schema;
export type TableReservationSectionConfig = z.infer<
  typeof TableReservationSectionSchema
>;

const commerceBenefitItem = z.strictObject({
  id: z.string(),
  title: z.string(),
  description: content.optional(),
  icon: content.optional(),
  kind: z
    .enum(["shipping", "returns", "warranty", "secure-checkout", "service"])
    .optional(),
  label: content.optional(),
  href: z.string().optional(),
  action: actionSlot.optional(),
});
export const CommerceBenefitsSectionDefinition = definePiece({
  type: "commerce-benefits-section",
  template: ["store", "product", "business"] as const,
  props: marketingProps.extend({
    variant: z
      .enum([
        "grid",
        "inline",
        "icons",
        "cards",
        "banner",
        "split",
        "compact",
        "trust",
        "shipping",
        "service",
      ])
      .optional(),
    items: z.array(commerceBenefitItem),
  }),
});
export const CommerceBenefitsSectionSchema =
  CommerceBenefitsSectionDefinition.schema;
export type CommerceBenefitsSectionConfig = z.infer<
  typeof CommerceBenefitsSectionSchema
>;

const checkoutStep = z.strictObject({
  id: z.string(),
  title: content,
  completed: z.boolean().optional(),
  disabled: z.boolean().optional(),
});
export const CheckoutSectionDefinition = definePiece({
  type: "checkout-section",
  template: ["store", "product"] as const,
  props: marketingProps.omit({ as: true }).extend({
    variant: z
      .enum(["form", "split", "compact", "multi-step", "sidebar"])
      .optional(),
    customerDetails: content.optional(),
    billingDetails: content.optional(),
    shippingDetails: content.optional(),
    payment: content.optional(),
    review: content.optional(),
    summary: content.optional(),
    paymentMethods: z.array(paymentMethodOption).optional(),
    selectedPaymentMethod: z.string().optional(),
    defaultPaymentMethod: z.string().optional(),
    paymentMethodName: z.string().optional(),
    steps: z.array(checkoutStep).optional(),
    currentStepId: z.string().optional(),
    terms: content.optional(),
    actions: actionSlot.optional(),
    submitLabel: content.optional(),
    loading: z.boolean().optional(),
    success: content.optional(),
    error: content.optional(),
  }),
});
export const CheckoutSectionSchema = CheckoutSectionDefinition.schema;
export type CheckoutSectionConfig = z.infer<typeof CheckoutSectionSchema>;

export const PaymentMethodSelectorDefinition = definePiece({
  type: "payment-method-selector",
  template: ["store", "product"] as const,
  props: z.strictObject({
    methods: z.array(paymentMethodOption),
    value: z.string().optional(),
    defaultValue: z.string().optional(),
    name: z.string().optional(),
    label: content.optional(),
    description: content.optional(),
    error: content.optional(),
    required: z.boolean().optional(),
    disabled: z.boolean().optional(),
  }),
});
export const PaymentMethodSelectorSchema =
  PaymentMethodSelectorDefinition.schema;
export type PaymentMethodSelectorConfig = z.infer<
  typeof PaymentMethodSelectorSchema
>;

const availabilityDay = z.strictObject({
  date: isoDateTime,
  status: availabilityDayStatus,
  label: content.optional(),
  price: currencyAmount.optional(),
  indicator: content.optional(),
});
export const AvailabilityCalendarDefinition = definePiece({
  type: "availability-calendar",
  template: ["accommodation"] as const,
  props: marketingProps.omit({ children: true }).extend({
    availability: z.array(availabilityDay),
    value: dateRange.optional(),
    defaultValue: dateRange.optional(),
    minDate: isoDateTime.optional(),
    maxDate: isoDateTime.optional(),
    minNights: z.number().optional(),
    maxNights: z.number().optional(),
    months: z.union([z.literal(1), z.literal(2)]).optional(),
    locale: z.string().optional(),
    weekStartsOn: weekStartsOn.optional(),
    loading: z.boolean().optional(),
    error: content.optional(),
    emptyState: content.optional(),
    legend: content.optional(),
    labels: z
      .strictObject({
        available: content.optional(),
        unavailable: content.optional(),
        blocked: content.optional(),
        "check-in-only": content.optional(),
        "check-out-only": content.optional(),
        changeover: content.optional(),
      })
      .optional(),
    disabled: z.boolean().optional(),
    calendarLabel: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const AvailabilityCalendarSchema =
  AvailabilityCalendarDefinition.schema;
export type AvailabilityCalendarConfig = z.infer<
  typeof AvailabilityCalendarSchema
>;

export const AvailabilityManagerDefinition = definePiece({
  type: "availability-manager",
  template: ["accommodation", "business"] as const,
  props: marketingProps.omit({ children: true }).extend({
    resources: z.array(availabilityManagerResource),
    value: availabilityManagerSelection.nullable().optional(),
    defaultValue: availabilityManagerSelection.nullable().optional(),
    selection: availabilityManagerSelection.nullable().optional(),
    initialMonth: isoDateTime.optional(),
    month: isoDateTime.optional(),
    months: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    selectionMode: z.enum(["single", "range", "multiple"]).optional(),
    locale: z.string().optional(),
    weekStartsOn: weekStartsOn.optional(),
    loading: z.boolean().optional(),
    error: content.optional(),
    disabled: z.boolean().optional(),
    emptyState: content.optional(),
    bulkActions: content.optional(),
    bulkEdit: content.optional(),
    slots: z
      .strictObject({
        emptyState: content.optional(),
      })
      .optional(),
    calendarLabel: z.string().optional(),
    previousMonthLabel: z.string().optional(),
    nextMonthLabel: z.string().optional(),
    className: z.string().optional(),
  }),
});
export const AvailabilityManagerSchema =
  AvailabilityManagerDefinition.schema;
export type AvailabilityManagerConfig = z.infer<
  typeof AvailabilityManagerSchema
>;

export const commercePieceDefinitions = {
  [ProductGridSectionDefinition.type]: ProductGridSectionDefinition,
  [GiftVoucherSectionDefinition.type]: GiftVoucherSectionDefinition,
  [CategoriesSectionDefinition.type]: CategoriesSectionDefinition,
  [ProductGallerySectionDefinition.type]: ProductGallerySectionDefinition,
  [CartSummarySectionDefinition.type]: CartSummarySectionDefinition,
  [ProductDetailsSectionDefinition.type]: ProductDetailsSectionDefinition,
  [BookingSectionDefinition.type]: BookingSectionDefinition,
  [AvailabilitySearchSectionDefinition.type]:
    AvailabilitySearchSectionDefinition,
  [RatePlansSectionDefinition.type]: RatePlansSectionDefinition,
  [StaySummarySectionDefinition.type]: StaySummarySectionDefinition,
  [DietaryInformationDefinition.type]: DietaryInformationDefinition,
  [DishCardDefinition.type]: DishCardDefinition,
  [RestaurantMenuSectionDefinition.type]: RestaurantMenuSectionDefinition,
  [TableReservationSectionDefinition.type]: TableReservationSectionDefinition,
  [CommerceBenefitsSectionDefinition.type]: CommerceBenefitsSectionDefinition,
  [CheckoutSectionDefinition.type]: CheckoutSectionDefinition,
  [PaymentMethodSelectorDefinition.type]: PaymentMethodSelectorDefinition,
  [AvailabilityCalendarDefinition.type]: AvailabilityCalendarDefinition,
  [AvailabilityManagerDefinition.type]: AvailabilityManagerDefinition,
} as const;

export const commercePieceSchemas = [
  ProductGridSectionSchema,
  GiftVoucherSectionSchema,
  CategoriesSectionSchema,
  ProductGallerySectionSchema,
  CartSummarySectionSchema,
  ProductDetailsSectionSchema,
  BookingSectionSchema,
  AvailabilitySearchSectionSchema,
  RatePlansSectionSchema,
  StaySummarySectionSchema,
  DietaryInformationSchema,
  DishCardSchema,
  RestaurantMenuSectionSchema,
  TableReservationSectionSchema,
  CommerceBenefitsSectionSchema,
  CheckoutSectionSchema,
  PaymentMethodSelectorSchema,
  AvailabilityCalendarSchema,
  AvailabilityManagerSchema,
] as const;
