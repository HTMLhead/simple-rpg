# TypeScript 고급

## 제네릭

TypeScript의 제네릭을 사용하면 재사용 가능한 타입을 만들 수 있습니다.

```typescript
function identity<T>(arg: T): T {
  return arg;
}
```

## 유니온 타입

여러 타입 중 하나를 허용하는 유니온 타입을 사용할 수 있습니다.

```typescript
type Status = "pending" | "success" | "error";
```

## 타입 가드

타입 가드를 사용하여 런타임에 타입을 좁힐 수 있습니다.

```typescript
function isString(value: unknown): value is string {
  return typeof value === "string";
}
```

## 고급 타입

### 조건부 타입

```typescript
type NonNullable<T> = T extends null | undefined ? never : T;
```

### 매핑된 타입

```typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};
```
