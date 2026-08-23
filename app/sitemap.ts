import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { professionals } from "@/data/professionals";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/clinica",
    "/especialidades",
    "/exames",
    "/profissionais",
    "/estrutura",
    "/localizacao",
    "/contato",
  ];

  const professionalRoutes = professionals.map((p) => `/profissionais/${p.slug}`);

  return [...staticRoutes, ...professionalRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));
}
