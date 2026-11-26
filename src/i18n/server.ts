import { cookies } from "next/headers";
import { DEFAULT_LANG, getDict, isLang, type Lang } from "./dictionaries";

export const LANG_COOKIE = "secureher_lang";

/** The visitor's chosen language (from a cookie), for Server Components. */
export function getLang(): Lang {
  const value = cookies().get(LANG_COOKIE)?.value;
  return isLang(value) ? value : DEFAULT_LANG;
}

export function getServerDict() {
  return getDict(getLang());
}
