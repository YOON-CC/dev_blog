import { notFound } from "next/navigation";
import MarkDwonViewer from "@/components/view/MarkDownViewer";
import PostFooter from "@/components/layout/PostFooter";
import utcToKst from "@/utils/utcToKst";
import { getPostDetail, getPublishedPosts } from "@/utils/posts";

// 공개 게시글만 빌드 시점에 HTML 로 생성, 목록에 없는 id 는 404
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ id: post._id }));
}

export default async function Page({ params }: { params: { id: string } }) {
  const result = await getPostDetail(params.id);
  if (!result) notFound();

  const { post, content } = result;

  return (
    <main className="w-[90%] xl:w-[750px] mx-[20px] flex flex-col justify-center items-center h-fit">
      <article className="bg-white w-full max-w-[100%] pb-16 xl:pb-20 pt-10 xl:pt-16 dark:bg-[#2F2F2F]">
        <div className="text-gray-500 dark:text-[#c4c4c4]">
          {utcToKst(post.createdAt)}
        </div>
        <h1 className="text-4xl font-bold mt-2 xl:mt-4 dark:text-[#ffffff]">
          {post.title}
        </h1>

        <div className="flex flex-wrap gap-2 mt-2 xl:mt-4 ">
          {post.categories
            .filter((tag) => tag !== "All")
            .map((tag, index) => (
              <span
                key={index}
                className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm mt-1 dark:bg-[#1D1D1D] dark:text-[#d9d9d9]"
              >
                {tag}
              </span>
            ))}
        </div>
        <div className="w-full bg-gray-100 p-4 mt-6 xl:mt-6 rounded-2xl dark:bg-[#1D1D1D] dark:text-[#d9d9d9]">
          &quot;{post.phrase}&quot;
        </div>
      </article>

      <MarkDwonViewer content={content} />
      <PostFooter />
    </main>
  );
}
