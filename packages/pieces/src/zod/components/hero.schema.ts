import * as z from "zod/v4";

import { definePiece } from "../types";
import {
  SerializableActionSchema,
  SerializableMediaSchema,
  SerializableStyleSchema,
  SerializableTextContentSchema,
} from "../shared";

const textSlot = SerializableTextContentSchema.nullable().optional();
const actionSlot = z
  .union([SerializableActionSchema, z.array(SerializableActionSchema)])
  .nullable()
  .optional();

const HeroVideoSourceSchema = z.strictObject({
  src: z.string(),
  type: z.string().optional(),
  poster: z.string().optional(),
});

const HeroPropsSchema = z.strictObject({
  id: z.string().optional(),
  testId: z.string().optional(),
  className: z.string().optional(),
  contentClassName: z.string().optional(),
  mediaClassName: z.string().optional(),
  style: SerializableStyleSchema.optional(),
  layout: z.enum(["centered", "split", "full-width", "asymmetric"]).optional(),
  mediaPosition: z.enum(["left", "right", "background"]).optional(),
  alignment: z.enum(["start", "center", "end"]).optional(),
  height: z.enum(["auto", "large", "viewport"]).optional(),
  theme: z.enum(["light", "dark", "contrast", "brand"]).optional(),
  overlay: z.enum(["none", "subtle", "medium", "strong", "gradient"]).optional(),
  contentWidth: z.enum(["narrow", "normal", "wide", "full"]).optional(),
  reverseOnMobile: z.boolean().optional(),
  eyebrow: textSlot,
  title: textSlot,
  description: textSlot,
  media: SerializableMediaSchema.nullable().optional(),
  backgroundImage: z.string().optional(),
  backgroundVideo: HeroVideoSourceSchema.optional(),
  actions: actionSlot,
  search: textSlot,
  meta: textSlot,
  children: textSlot,
  role: z.string().optional(),
  ariaLabel: z.string().optional(),
  ariaLabelledBy: z.string().optional(),
});

const ImageHeroPropsSchema = HeroPropsSchema.extend({
  backgroundImage: z.string(),
}).strict();

const VideoHeroPropsSchema = HeroPropsSchema.extend({
  backgroundVideo: HeroVideoSourceSchema,
}).strict();

export const HeroDefinition = definePiece({
  type: "hero",
  template: ["general"] as const,
  props: HeroPropsSchema,
});
export const HeroSchema = HeroDefinition.schema;
export type HeroConfig = z.infer<typeof HeroSchema>;

export const SplitHeroDefinition = definePiece({
  type: "split-hero",
  template: ["saas", "product", "app"] as const,
  props: HeroPropsSchema,
});
export const SplitHeroSchema = SplitHeroDefinition.schema;
export type SplitHeroConfig = z.infer<typeof SplitHeroSchema>;

export const AsymmetricHeroDefinition = definePiece({
  type: "asymmetric-hero",
  template: ["agency", "portfolio", "business"] as const,
  props: HeroPropsSchema,
});
export const AsymmetricHeroSchema = AsymmetricHeroDefinition.schema;
export type AsymmetricHeroConfig = z.infer<typeof AsymmetricHeroSchema>;

export const CenteredHeroDefinition = definePiece({
  type: "centered-hero",
  template: ["campaign", "product", "saas"] as const,
  props: HeroPropsSchema,
});
export const CenteredHeroSchema = CenteredHeroDefinition.schema;
export type CenteredHeroConfig = z.infer<typeof CenteredHeroSchema>;

export const FullScreenHeroDefinition = definePiece({
  type: "full-screen-hero",
  template: ["accommodation", "restaurant", "campaign"] as const,
  props: HeroPropsSchema,
});
export const FullScreenHeroSchema = FullScreenHeroDefinition.schema;
export type FullScreenHeroConfig = z.infer<typeof FullScreenHeroSchema>;

export const VideoHeroDefinition = definePiece({
  type: "video-hero",
  template: ["campaign", "product", "app"] as const,
  props: VideoHeroPropsSchema,
});
export const VideoHeroSchema = VideoHeroDefinition.schema;
export type VideoHeroConfig = z.infer<typeof VideoHeroSchema>;

export const ImageHeroDefinition = definePiece({
  type: "image-hero",
  template: ["campaign", "product", "store"] as const,
  props: ImageHeroPropsSchema,
});
export const ImageHeroSchema = ImageHeroDefinition.schema;
export type ImageHeroConfig = z.infer<typeof ImageHeroSchema>;

export const MinimalHeroDefinition = definePiece({
  type: "minimal-hero",
  template: ["portfolio", "blog", "content"] as const,
  props: HeroPropsSchema,
});
export const MinimalHeroSchema = MinimalHeroDefinition.schema;
export type MinimalHeroConfig = z.infer<typeof MinimalHeroSchema>;

export const AgencyHeroDefinition = definePiece({
  type: "agency-hero",
  template: ["agency", "business", "portfolio"] as const,
  props: HeroPropsSchema,
});
export const AgencyHeroSchema = AgencyHeroDefinition.schema;
export type AgencyHeroConfig = z.infer<typeof AgencyHeroSchema>;

export const RestaurantHeroDefinition = definePiece({
  type: "restaurant-hero",
  template: ["restaurant", "accommodation", "business"] as const,
  props: HeroPropsSchema,
});
export const RestaurantHeroSchema = RestaurantHeroDefinition.schema;
export type RestaurantHeroConfig = z.infer<typeof RestaurantHeroSchema>;

export const DashboardWelcomeHeroDefinition = definePiece({
  type: "dashboard-welcome-hero",
  template: ["dashboard", "app"] as const,
  props: HeroPropsSchema,
});
export const DashboardWelcomeHeroSchema = DashboardWelcomeHeroDefinition.schema;
export type DashboardWelcomeHeroConfig = z.infer<typeof DashboardWelcomeHeroSchema>;

export const CampaignHeroDefinition = definePiece({
  type: "campaign-hero",
  template: ["campaign", "event", "product"] as const,
  props: HeroPropsSchema,
});
export const CampaignHeroSchema = CampaignHeroDefinition.schema;
export type CampaignHeroConfig = z.infer<typeof CampaignHeroSchema>;

export const ComingSoonHeroDefinition = definePiece({
  type: "coming-soon-hero",
  template: ["campaign", "event", "app"] as const,
  props: HeroPropsSchema,
});
export const ComingSoonHeroSchema = ComingSoonHeroDefinition.schema;
export type ComingSoonHeroConfig = z.infer<typeof ComingSoonHeroSchema>;

export const SearchHeroDefinition = definePiece({
  type: "search-hero",
  template: ["store", "content", "app"] as const,
  props: HeroPropsSchema,
});
export const SearchHeroSchema = SearchHeroDefinition.schema;
export type SearchHeroConfig = z.infer<typeof SearchHeroSchema>;

export const heroPieceDefinitions = {
  hero: HeroDefinition,
  "split-hero": SplitHeroDefinition,
  "asymmetric-hero": AsymmetricHeroDefinition,
  "centered-hero": CenteredHeroDefinition,
  "full-screen-hero": FullScreenHeroDefinition,
  "video-hero": VideoHeroDefinition,
  "image-hero": ImageHeroDefinition,
  "minimal-hero": MinimalHeroDefinition,
  "agency-hero": AgencyHeroDefinition,
  "restaurant-hero": RestaurantHeroDefinition,
  "dashboard-welcome-hero": DashboardWelcomeHeroDefinition,
  "campaign-hero": CampaignHeroDefinition,
  "coming-soon-hero": ComingSoonHeroDefinition,
  "search-hero": SearchHeroDefinition,
} as const;

export const heroPieceSchemas = [
  HeroSchema,
  SplitHeroSchema,
  AsymmetricHeroSchema,
  CenteredHeroSchema,
  FullScreenHeroSchema,
  VideoHeroSchema,
  ImageHeroSchema,
  MinimalHeroSchema,
  AgencyHeroSchema,
  RestaurantHeroSchema,
  DashboardWelcomeHeroSchema,
  CampaignHeroSchema,
  ComingSoonHeroSchema,
  SearchHeroSchema,
] as const;
