# TanStack Router

## 파일 기반 라우팅

TanStack Router는 파일 기반 라우팅을 지원합니다.

```
src/routes/
  ├── index.tsx          → /
  ├── about.tsx          → /about
  └── posts/
      └── $postId.tsx    → /posts/:postId
```

## 라우트 정의

```typescript
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});
```

## 데이터 로딩

Loader를 사용하여 라우트 데이터를 미리 로드할 수 있습니다.

```typescript
export const Route = createFileRoute("/posts/$postId")({
  loader: async ({ params }) => {
    return fetchPost(params.postId);
  },
  component: PostPage,
});
```

## 타입 안전성

TanStack Router는 완전한 타입 안전성을 제공합니다.

```typescript
const router = useRouter();
router.navigate({ to: "/posts/$postId", params: { postId: "123" } });
```
