# React 기초

## 소개

React는 사용자 인터페이스를 구축하기 위한 JavaScript 라이브러리입니다.

## 주요 개념

### 컴포넌트

React는 컴포넌트 기반 아키텍처를 사용합니다.

```jsx
function Welcome() {
  return <h1>Hello, World!</h1>;
}
```

### Props

Props를 통해 컴포넌트에 데이터를 전달할 수 있습니다.

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
```

### State

State를 사용하여 컴포넌트의 상태를 관리합니다.

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

## 다음 단계

- React Hooks 학습
- 상태 관리 라이브러리 탐색
- 성능 최적화 기법
