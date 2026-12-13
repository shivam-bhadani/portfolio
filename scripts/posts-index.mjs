import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const directory = path.join(process.cwd(), "content", "student-guide");
const output = path.join(process.cwd(), "src", "generated", "posts.json");

const posts = fs
  .readdirSync(directory)
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const { data } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
    return {
      slug: file.replace(/\.md$/, ""),
      title: String(data.title),
      order: Number(data.order),
      topic: String(data.topic),
      description: String(data.description),
    };
  })
  .sort((a, b) => a.order - b.order);

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(posts, null, 2)}\n`);
