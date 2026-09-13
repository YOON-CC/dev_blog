import { connectDB } from "@/utils/database";
import { NextRequest, NextResponse } from "next/server";

// GET 라우트가 빌드 시점에 정적으로 캐싱되어 카테고리가 갱신되지 않는 문제 방지
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const db = (await connectDB).db("forum");
    const categoryCollection = db.collection("categories");
    const postCollection = db.collection("post");

    const [categories, publishedPosts] = await Promise.all([
      categoryCollection.find({}).toArray(),
      postCollection
        .find({ published: true }, { projection: { _id: 1 } })
        .toArray(),
    ]);

    const publishedIds = new Set(publishedPosts.map((post) => String(post._id)));

    // 비공개 게시글은 개수에서 제외하고, 공개 게시글이 없는 카테고리는 노출하지 않음
    const visibleCategories = categories
      .map((category) => ({
        ...category,
        postIds: (category.postIds ?? []).filter((postId: any) =>
          publishedIds.has(String(postId))
        ),
      }))
      .filter((category) => category.postIds.length > 0);

    return NextResponse.json(visibleCategories);
  } catch (error) {
    console.error("데이터 조회 중 오류 발생:", error);
    return NextResponse.json(
      { message: "데이터 조회 실패", error },
      { status: 500 }
    );
  }
}
