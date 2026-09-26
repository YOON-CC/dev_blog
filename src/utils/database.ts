import { MongoClient } from "mongodb";

// 빌드 시점에만 사용 (GitHub Actions 에서는 Secrets 의 DB_URL 로 주입)
// NEXT_PUBLIC_ 접두사를 쓰면 브라우저 번들에 노출될 수 있어서 DB_URL 로 변경
const url = process.env.DB_URL;

if (!url) {
  throw new Error("DB_URL 환경변수가 없습니다. .env.local 을 확인해주세요.");
}

// 개발 서버 재실행, 빌드 중 여러 페이지 생성 시 연결을 재사용
if (!global._mongo) {
  global._mongo = new MongoClient(url).connect();
}

const connectDB: Promise<MongoClient> = global._mongo;

export { connectDB };
