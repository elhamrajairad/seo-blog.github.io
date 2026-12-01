import PostList from "../components/PostList";
import { getAllPosts } from "../lib/posts";
import { site } from "../lib/site";

export const metadata = {
  title: { absolute: site.name },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.name,
    description: site.description,
    url: "/",
  },
};

export default function HomePage() {
  const posts = getAllPosts().slice(0, 5);
  return (
    <>
      <h1>{site.homeTitle}</h1>
      <p className="lead">{site.description}</p>
      <PostList posts={posts} />
    </>
  );
}
