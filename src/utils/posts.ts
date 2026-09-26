import { connectDB } from "@/utils/database";
import { ObjectId } from "mongodb";

// 빌드 시점에만 호출되어 정적 페이지로 구워짐 (GitHub Pages 정적 배포용)
// ObjectId, Date 는 클라이언트 컴포넌트로 넘길 수 없어서 문자열로 변환

export type PostType = {
  _id: string;
  title: string;
  thumbnail: string;
  phrase: string;
  categories: string[];
  published: boolean;
  createdAt: string;
};

export type CategoryType = {
  _id: string;
  name: string;
  postIds: string[];
};

const toPost = (post: any): PostType => ({
  _id: String(post._id),
  title: post.title,
  thumbnail: post.thumbnail,
  phrase: post.phrase,
  categories: post.categories ?? [],
  published: post.published,
  createdAt: new Date(post.createdAt).toISOString(),
});

// 공개 게시글 전체 (작성일 오름차순, PostList 에서 뒤집어서 최신순으로 보여줌)
export async function getPublishedPosts(): Promise<PostType[]> {
  const db = (await connectDB).db("forum");
  const posts = await db
    .collection("post")
    .find({ published: true })
    .sort({ createdAt: 1 })
    .toArray();

  return posts.map(toPost);
}

// 비공개 게시글은 개수에서 제외하고, 공개 게시글이 없는 카테고리는 노출하지 않음
export async function getVisibleCategories(): Promise<CategoryType[]> {
  const db = (await connectDB).db("forum");
  const [categories, publishedPosts] = await Promise.all([
    db.collection("categories").find({}).toArray(),
    db
      .collection("post")
      .find({ published: true }, { projection: { _id: 1 } })
      .toArray(),
  ]);

  const publishedIds = new Set(publishedPosts.map((post) => String(post._id)));

  return categories
    .map((category) => ({
      _id: String(category._id),
      name: category.name,
      postIds: (category.postIds ?? [])
        .map(String)
        .filter((postId: string) => publishedIds.has(postId)),
    }))
    .filter((category) => category.postIds.length > 0);
}

export async function getPostDetail(id: string) {
  const db = (await connectDB).db("forum");
  const _id = ObjectId.createFromHexString(id);

  const [post, postContent] = await Promise.all([
    db.collection("post").findOne({ _id, published: true }),
    db.collection("postContent").findOne({ postId: _id }),
  ]);

  if (!post) return null;

  return { post: toPost(post), content: postContent?.content ?? "" };
}
