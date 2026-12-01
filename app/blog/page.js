import PostList from "../../components/PostList";
import { getAllPosts } from "../../lib/posts";
import { site } from "../../lib/site";

export const metadata = {
  title: site.blogTitle,
  description: site.description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `${site.blogTitle} | ${site.name}`,
    description: site.description,
    url: "/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <h1>{site.blogTitle}</h1>
      <PostList posts={posts} />
    </>
  );
}
