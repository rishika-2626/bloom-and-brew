import { useEffect } from "react";
import type { PageMetadata } from "../data/seo";

export default function usePageSEO({
  title,
  description,
}: PageMetadata) {
  useEffect(() => {
    document.title = title;

    function updateMeta(
      attribute: "name" | "property",
      key: string,
      content: string
    ) {
      let element =
        document.querySelector<HTMLMetaElement>(
          `meta[${attribute}="${key}"]`
        );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    }

    updateMeta("name", "description", description);
    updateMeta("property", "og:title", title);
    updateMeta("property", "og:description", description);
  }, [title, description]);
}