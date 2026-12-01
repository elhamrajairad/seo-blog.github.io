import Link from "next/link";
import { formatDate } from "../lib/site";

export default function PostList({ posts }) {
  if (!posts.length) {
    return <p>هنوز پستی منتشر نشده است. یک فایل .md در content/posts بسازید.</p>;
  }
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <h2>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h2>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <p>{post.description}</p>
        </li>
      ))}
    </ul>
  );
}
