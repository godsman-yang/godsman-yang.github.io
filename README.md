# godsman-yang.github.io

[AstroPaper](https://github.com/satnaing/astro-paper) 테마로 만든 블로그입니다. 주소는 <https://godsman-yang.github.io> 입니다.

## 새 글 쓰기

`src/content/posts/`에 마크다운 파일을 추가합니다. 파일 이름이 글 주소가 됩니다. 예를 들어 `my-post.md`는 `/my-post/`가 됩니다.

```yaml
---
title: "글 제목"
description: "목록과 검색 결과에 나오는 한 줄 설명"
pubDatetime: 2026-12-29T09:00:00+09:00
tags:
  - python
---
```

- 이미지는 `public/assets/images/`에 넣고 `/assets/images/파일이름`으로 씁니다.
- 파일 이름에 점(`.`)이 있으면 머리말에 `slug: "글-주소"`를 적습니다.
- 날짜가 미래인 글은 그날 이후에 다시 배포해야 공개됩니다.

## 설정

- 사이트 이름, 소개, 링크: `astro-paper.config.ts`
- 첫 화면 소개글: `src/pages/index.astro`
- 소개 페이지: `src/content/pages/about.md`
- 메뉴와 버튼 문구: `src/i18n/lang/ko.ts`
- 색상: `src/styles/theme.css`

## 내 컴퓨터에서 보기

Node.js 22.23.4 이상과 pnpm이 필요합니다.

```bash
pnpm install
pnpm dev
```

## 배포

`main` 브랜치에 올리면 GitHub Actions가 빌드하고 배포합니다. 저장소의 Settings > Pages에서 Source가 **GitHub Actions**여야 합니다.
