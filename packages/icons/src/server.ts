import { getIconData, matchIconName, stringToIcon } from "@iconify/utils";
import type { IconifyIcon } from "@iconify/utils";
import type { IconifyJSON } from "@iconify/react";
import type { IconSSRData } from "./icon";

const ICONIFY_API_URL = "https://api.iconify.design";
const MAX_API_URL_LENGTH = 500;

type IconRequest = {
  name: string;
  iconName: string;
};

type IconGroup = {
  provider: string;
  prefix: string;
  requests: IconRequest[];
};

type PreloadSSRIconsOptions = {
  apiProviders?: Readonly<Record<string, string>>;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isIconifyJSON = (value: unknown, prefix: string): value is IconifyJSON =>
  isRecord(value) &&
  value.prefix === prefix &&
  isRecord(value.icons) &&
  Object.values(value.icons).every(
    (icon) => isRecord(icon) && typeof icon.body === "string",
  );

const getProviderResource = (
  provider: string,
  apiProviders: PreloadSSRIconsOptions["apiProviders"],
): string => {
  if (!provider) return ICONIFY_API_URL;

  const resource = apiProviders?.[provider];
  if (!resource || !Object.hasOwn(apiProviders ?? {}, provider)) {
    throw new Error(
      `No API resource is configured for Iconify provider "${provider}".`,
    );
  }

  let url: URL;
  try {
    url = new URL(resource);
  } catch {
    throw new TypeError(`Invalid API resource configured for "${provider}".`);
  }

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new TypeError(
      `Iconify provider "${provider}" must use an HTTPS API base URL without credentials, query, or fragment.`,
    );
  }

  const value = url.toString();
  return value.endsWith("/") ? value : `${value}/`;
};

const makeRequestURL = (
  resource: string,
  prefix: string,
  requests: readonly IconRequest[],
): URL => {
  const url = new URL(`${prefix}.json`, resource);
  url.searchParams.set(
    "icons",
    requests.map((request) => request.iconName).join(","),
  );
  return url;
};

const chunkRequests = (
  resource: string,
  prefix: string,
  requests: readonly IconRequest[],
): IconRequest[][] => {
  const chunks: IconRequest[][] = [];
  let chunk: IconRequest[] = [];

  for (const request of requests) {
    const candidate = [...chunk, request];
    if (makeRequestURL(resource, prefix, candidate).toString().length > MAX_API_URL_LENGTH) {
      if (chunk.length === 0) {
        throw new Error(`Icon "${request.name}" exceeds the Iconify API URL limit.`);
      }
      chunks.push(chunk);
      chunk = [request];
      if (makeRequestURL(resource, prefix, chunk).toString().length > MAX_API_URL_LENGTH) {
        throw new Error(`Icon "${request.name}" exceeds the Iconify API URL limit.`);
      }
    } else {
      chunk = candidate;
    }
  }

  if (chunk.length > 0) chunks.push(chunk);
  return chunks;
};

const fetchIconSet = async (
  url: URL,
  prefix: string,
): Promise<IconifyJSON> => {
  const response = await fetch(url, { redirect: "error" });
  if (!response.ok) {
    throw new Error(
      `Iconify API request for "${prefix}" failed with HTTP ${response.status}.`,
    );
  }

  const data: unknown = await response.json();
  if (!isIconifyJSON(data, prefix)) {
    throw new Error(`Iconify API returned invalid icon data for "${prefix}".`);
  }

  return data;
};

export const preloadSSRIcons = async (
  names: readonly string[],
  options: PreloadSSRIconsOptions = {},
): Promise<IconSSRData> => {
  const groups = new Map<string, IconGroup>();

  for (const name of new Set(names)) {
    const parsedName = stringToIcon(name, true);
    if (
      !parsedName ||
      !matchIconName.test(parsedName.prefix) ||
      !matchIconName.test(parsedName.name)
    ) {
      throw new TypeError(`Invalid Iconify icon name "${name}".`);
    }

    const key = `${parsedName.provider}\0${parsedName.prefix}`;
    const group = groups.get(key) ?? {
      provider: parsedName.provider,
      prefix: parsedName.prefix,
      requests: [],
    };
    group.requests.push({ name, iconName: parsedName.name });
    groups.set(key, group);
  }

  const icons: Record<string, IconifyIcon> = {};
  await Promise.all(
    [...groups.values()].map(async ({ provider, prefix, requests }) => {
      const resource = getProviderResource(provider, options.apiProviders);
      const chunks = chunkRequests(resource, prefix, requests);

      await Promise.all(
        chunks.map(async (chunk) => {
          const iconSet = await fetchIconSet(
            makeRequestURL(resource, prefix, chunk),
            prefix,
          );

          for (const request of chunk) {
            const iconData = getIconData(iconSet, request.iconName);
            if (!iconData) {
              throw new Error(`Icon "${request.name}" was not found by the Iconify API.`);
            }
            icons[request.name] = iconData;
          }
        }),
      );
    }),
  );

  return icons;
};

export type { PreloadSSRIconsOptions };
