import type { Site } from "@/lib/schema";

import { THEME_STORAGE_KEY } from "./theme-constants";

/**
 * Inline script in <head> that applies the light/dark class before first paint (no flash).
 */
export function ThemeScript({ site }: { site: Site }) {
  const allowUserChoice = site.features.themeToggle ? "true" : "false";
  const code = `(function(){try{var d=document.documentElement,t="light",s=${allowUserChoice}?localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}):null;if(s==="light"||s==="dark")t=s;d.classList.toggle("dark",t==="dark");}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
