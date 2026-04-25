export type Lang = "en" | "ar";

export type Bilingual = { en: string; ar: string };

export type T = (obj: Bilingual | string) => string;

export type IconName =
  | "IconSearch"
  | "IconHome"
  | "IconUtensils"
  | "IconDroplet"
  | "IconPill"
  | "IconHeart"
  | "IconUsers"
  | "IconBus"
  | "IconFile"
  | "IconShield"
  | "IconPhone"
  | "IconMapPin"
  | "IconClock"
  | "IconCheck"
  | "IconX"
  | "IconArrow"
  | "IconExternal"
  | "IconNetwork"
  | "IconLayers"
  | "IconEye"
  | "IconHandshake"
  | "IconGlobe"
  | "IconAlert"
  | "IconBook"
  | "IconCode"
  | "IconChevron";
