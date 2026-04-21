import { THEMES } from "@/entities/theme";
import type { Theme } from "@/entities/theme";
import { COOKIE_NAME } from "@/shared/config/constants";

export const readCookie = (name: string, cookieString: string): string | null => {
  const m = cookieString.match(new RegExp(`(?:^|;)\\s*${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
};

export const getTheme = (cookieString: string): Theme => {
  const id = readCookie(COOKIE_NAME, cookieString);
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
};
