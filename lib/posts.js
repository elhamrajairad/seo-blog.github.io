import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function toDateString(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value || "1970-01-01");
}

function stripMarkdown(text) {
  return text
    .replace(/<[^>]*>/g, " ")
    .replace(/[#>*_`~\[\]()!-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readPost(fileName) {
  const slug = fileName.replace(/\.(md|markdown)$/i, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title || slug,
    description: data.description || stripMarkdown(content).slice(0, 160),
    date: toDateString(data.date),
    draft: data.draft === true,
    content,
  };
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.(md|markdown)$/i.test(f))
    .map(readPost)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug) {
  const post = getAllPosts().find((p) => p.slug === slug);
  if (!post) return null;
  return { ...post, html: marked.parse(post.content) };
}
