import { useLocation } from "react-router-dom";
import usePageSEO from "../../hooks/usePageSEO";
import { pageSEO, notFoundSEO } from "../../data/seo";

export default function PageSEO() {
  const { pathname } = useLocation();

  const normalizedPath =
    pathname.replace(/\/+$/, "") || "/";

  const metadata =
    pageSEO[normalizedPath] ?? notFoundSEO;

  usePageSEO(metadata);

  return null;
}