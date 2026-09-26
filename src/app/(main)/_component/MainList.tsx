"use client";

import { useEffect, useState } from "react";
import PostList from "@/components/view/PostList";
import SideProfile from "@/components/layout/SideProfile";
import type { CategoryType, PostType } from "@/utils/posts";

type Props = {
  posts: PostType[];
  categories: CategoryType[];
};

export default function MainList({ posts, categories }: Props) {
  const [category, setCategory] = useState("All");
  const [isSticky, setIsSticky] = useState(false);

  // 정적 배포라 API 대신 빌드 시점에 받은 전체 게시글을 카테고리로 필터링
  const selected = categories.find((cat) => cat.name === category);
  const postList =
    category === "All" || !selected
      ? posts
      : posts.filter((post) => selected.postIds.includes(post._id));

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 200) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="xl:flex">
      {/* 카테고리-xl 사이즈가 아닐 때*/}
      <aside className="xl:hidden flex justify-center items-center mb-[20px]">
        <div className="flex flex-wrap overflow-x-auto w-[90%] gap-[7px]">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className={`text-[16px] cursor-pointer border rounded-lg px-3 pt-3 pb-2  ${
                category === cat.name
                  ? "font-bold text-[#3F96FF] dark:text-[#3F96FF] border-[#3F96FF]"
                  : "dark:text-white"
              }`}
              onClick={() => setCategory(cat.name)}
            >
              {cat.name === "All" ? "전체" : cat.name}{" "}
              {`(${cat.postIds.length})`}
            </div>
          ))}
        </div>
      </aside>

      <SideProfile isSticky={isSticky} />

      {/* 리스트 */}

      <article className="flex flex-col items-center">
        <PostList postList={postList} />
      </article>

      {/* 카테고리-xl 사이즈일 때*/}
      <aside
        className={`xl:block xl:w-[300px] sticky top-[100px] h-fit xl:p-[20px] xl:border-l xl:border-[#e3e3e3] 
        flex-col gap-[5px] dark:xl:border-[#1D1D1D] transition-opacity duration-500`}
      >
        <div className="hidden xl:flex flex-col gap-[5px]">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className={`text-[16px] cursor-pointer ${
                category === cat.name
                  ? "font-bold text-[#3F96FF] dark:text-[#3F96FF]"
                  : "dark:text-[#ffffff]"
              }`}
              onClick={() => setCategory(cat.name)}
            >
              {cat.name === "All" ? "전체" : cat.name}{" "}
              {`(${cat.postIds.length})`}
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
