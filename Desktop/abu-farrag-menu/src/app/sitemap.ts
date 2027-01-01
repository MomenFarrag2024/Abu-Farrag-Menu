import type { MetadataRoute } from "next";
import { restaurant } from "@/data/menu";
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: restaurant.url }]; }
