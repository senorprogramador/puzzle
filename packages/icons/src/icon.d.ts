import type { ComponentProps, ReactNode } from "react";
import type { IconifyIcon } from "@iconify/utils";
type IconProps = Omit<ComponentProps<"svg">, "mode" | "onLoad" | "rotate"> & {
    name: string;
    size?: number;
    color?: string;
    showLoader?: boolean;
    preloadSSR?: boolean;
};
type IconSSRData = Readonly<Record<string, IconifyIcon>>;
type IconSSRProviderProps = {
    icons: IconSSRData;
    children: ReactNode;
};
declare const IconSSRProvider: ({ icons, children }: IconSSRProviderProps) => import("react").JSX.Element;
declare const Icon: ({ name, size, color, showLoader, preloadSSR, ...props }: IconProps) => import("react").JSX.Element;
export { Icon, IconSSRProvider, type IconProps, type IconSSRData };
