import { getPublishedPosts, getVisibleCategories } from "@/utils/posts";
import MainList from "./_component/MainList";

export default async function Page() {
  const [posts, categories] = await Promise.all([
    getPublishedPosts(),
    getVisibleCategories(),
  ]);

  return <MainList posts={posts} categories={categories} />;
}
