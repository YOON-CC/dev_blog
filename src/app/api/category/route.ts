import { connectDB } from "@/utils/database";
import { NextRequest, NextResponse } from "next/server";

// GET 라우트가 빌드 시점에 정적으로 캐싱되어 카테고리가 갱신되지 않는 문제 방지
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const db = (await connectDB).db("forum");
    const categoryCollection = db.collection("categories");

    const categories = await categoryCollection.find({}).toArray();
    // console.log(categories);
    return NextResponse.json(categories);
  } catch (error) {
    console.error("데이터 조회 중 오류 발생:", error);
    return NextResponse.json(
      { message: "데이터 조회 실패", error },
      { status: 500 }
    );
  }
}
