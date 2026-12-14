# 나만의 단어장

영어 단어와 뜻을 저장하고, 검색하고, 상세 화면으로 볼 수 있는 간단한 단어장 웹 앱입니다.

UMC 프론트엔드 워크북(React, 라우팅, 전역 상태 관리)에서 배운 내용을 내 것으로 만들기 위해,
워크북 코드를 보지 않고 처음부터 직접 설계하고 구현한 복습용 프로젝트입니다.


## 화면

| 단어 목록 | 검색 | 단어 상세 |
| :---: | :---: | :---: |
| ![단어 목록](./screenshots/1-list.png) | ![검색](./screenshots/2-search.png) | ![단어 상세](./screenshots/3-detail.png) |


## 주요 기능

- **단어 추가** : 영어와 뜻을 입력해 단어를 추가합니다. 빈칸이나 공백만 입력하면 추가되지 않습니다.
- **단어 삭제** : 목록에서 단어를 바로 삭제합니다.
- **검색** : 영어로 단어를 검색합니다. 검색어가 주소창(`?query=`)에 저장되어, 새로고침하거나 주소를 공유해도 검색 결과가 유지됩니다.
- **상세 화면** : 단어를 누르면 `/words/:wordId` 주소의 상세 화면으로 이동합니다.
- **새로고침해도 유지** : 추가하거나 삭제한 단어가 브라우저(localStorage)에 저장되어 새로고침해도 사라지지 않습니다.


## 사용 기술

| 기술 | 사용한 곳 |
| --- | --- |
| React + TypeScript | 화면 구성, 컴포넌트와 props, `useState`로 입력값 관리 |
| Vite | 개발 서버와 빌드 |
| TanStack Router | 파일 기반 라우팅, 상세 페이지 주소(`$wordId`), 검색어를 주소창에 저장(`validateSearch`) |
| Zustand (+ persist) | 단어 목록 전역 상태 관리, localStorage에 저장 |


## 폴더 구조

```
src
├── components
│   └── word-item.tsx        # 단어 한 줄 (영어 · 뜻 · 삭제 버튼)
├── data
│   └── word.ts              # 처음에 들어 있는 기본 단어
├── pages
│   ├── word-list-page.tsx   # 목록 화면 (추가 · 검색 · 목록)
│   └── word-detail-page.tsx # 상세 화면
├── routes
│   ├── __root.tsx           # 모든 화면 공통 머리말
│   ├── index.tsx            # "/" 주소 → 목록 화면
│   └── words.$wordId.tsx    # "/words/:wordId" 주소 → 상세 화면
├── stores
│   └── word-store.ts        # Zustand 단어 저장소 (추가 · 삭제 · persist)
└── types
    └── word.ts              # Word 타입
```


## 만든 순서

처음부터 한 번에 만들지 않고, 워크북에서 배운 순서대로 기능을 하나씩 붙여 가며 만들었습니다.

1. `useState`로 단어 목록을 관리하고 `map`으로 화면에 보여 주기
2. 입력값을 받아 단어 추가 · `filter`로 단어 삭제
3. TanStack Router로 목록 화면과 상세 화면 나누기
4. 검색어를 `useState` 대신 주소창(query)에 저장하도록 바꾸기
5. 단어 목록을 Zustand 전역 상태로 옮기고, persist로 새로고침해도 유지되게 하기


## 실행 방법

```bash
pnpm install
pnpm dev
```


> 기능 구현은 AI 없이 직접 작성했고, 화면 디자인(CSS)은 AI의 도움을 받아 다듬었습니다.
