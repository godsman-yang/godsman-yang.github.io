import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://godsman-yang.github.io/",
    title: "Veriludo",
    description: 
      "진지하게 배우고, 자유롭게 즐기며, 끊임없이 만들어 간다. AI와 보안, 악기, 축구, 탁구를 직접 해보고 배운 것을 나눕니다.",
    author: "veriludo",
    profile: "https://github.com/godsman-yang",
    ogImage: "default-og.png",
    lang: "ko",
    timezone: "Asia/Seoul",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    // 자동 생성 이미지의 글꼴에는 한글이 없어서 기능을 빼고 고정 이미지(ogImage)를 사용합니다.
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/godsman-yang/godsman-yang.github.io/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/godsman-yang" },
    {
      name: "naver",
      url: "https://blog.naver.com/veriludo",
      linkTitle: "Veriludo 네이버 블로그",
    },
  ],
  shareLinks: [
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "linkedin", url: "https://www.linkedin.com/sharing/share-offsite/?url=" },
    { name: "mail", url: "mailto:?body=" },
  ],
});
