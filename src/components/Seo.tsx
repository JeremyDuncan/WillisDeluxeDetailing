import { useEffect } from "react";

type SeoProps = {
  title: string;
  description?: string;
};

function setMeta(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute("content", content);
}

/**
 * Lightweight per-route document head management. Avoids pulling in a helmet
 * dependency for what amounts to two attribute writes.
 */
export default function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[property="og:title"]', title);
    if (description) {
      setMeta('meta[name="description"]', description);
      setMeta('meta[property="og:description"]', description);
    }
  }, [title, description]);

  return null;
}
