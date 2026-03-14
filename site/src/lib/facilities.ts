import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import type { Facility, Interview, NewsItem } from "./types";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "../data");

export function getAllFacilities(): Facility[] {
  const dir = path.join(dataDir, "facilities");
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
  return files.map((file) => {
    const content = fs.readFileSync(path.join(dir, file), "utf-8");
    return JSON.parse(content) as Facility;
  });
}

export function getFacilityBySlug(slug: string): Facility | null {
  const filePath = path.join(dataDir, "facilities", `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as Facility;
}

export async function getInterviewBySlug(slug: string): Promise<Interview | null> {
  const filePath = path.join(dataDir, "interviews", `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);
  return {
    ...(data as Omit<Interview, "content">),
    content: processed.toString(),
  };
}

export async function getNewsByFacility(slug: string): Promise<NewsItem[]> {
  const dir = path.join(dataDir, "news");
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.startsWith(`${slug}-`) && f.endsWith(".md"));
  const items = await Promise.all(
    files.map(async (file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      const processed = await remark().use(html).process(content);
      return {
        ...(data as Omit<NewsItem, "content" | "slug">),
        content: processed.toString(),
        slug: file.replace(".md", ""),
      } as NewsItem;
    })
  );
  return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getAllNews(): Promise<NewsItem[]> {
  const dir = path.join(dataDir, "news");
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  const items = await Promise.all(
    files.map(async (file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      const processed = await remark().use(html).process(content);
      return {
        ...(data as Omit<NewsItem, "content" | "slug">),
        content: processed.toString(),
        slug: file.replace(".md", ""),
      } as NewsItem;
    })
  );
  return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
