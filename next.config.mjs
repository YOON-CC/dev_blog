/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages 정적 배포 (빌드 결과물: out/)
  output: "export",
  // /post/abc → /post/abc/index.html 로 생성해서 GitHub Pages 에서 새로고침해도 열리도록
  trailingSlash: true,
  images: {
    // 정적 배포에서는 Next 이미지 최적화 서버를 쓸 수 없음
    unoptimized: true,
  },
};
export default nextConfig;
