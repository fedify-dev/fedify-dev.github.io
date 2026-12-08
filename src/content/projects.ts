import type { Language } from "./site";

export const projects = [
  {
    id: "fedify",
    name: { en: "Fedify framework", ko: "Fedify 프레임워크" },
    description: {
      en: "A TypeScript framework for building servers that speak ActivityPub. It handles delivery, signatures, and discovery so you can focus on your application.",
      ko: "ActivityPub 서버를 만드는 TypeScript 프레임워크입니다. 활동 전송, 서명, 계정 검색 같은 공통 기능을 갖추고 있어 애플리케이션 개발에 집중할 수 있습니다.",
    },
    website: "https://fedify.dev/",
    donation: "fedify-framework",
    license: "MIT",
  },
  {
    id: "botkit",
    name: { en: "BotKit", ko: "BotKit" },
    description: {
      en: "A TypeScript toolkit for fediverse bots. Each bot runs its own ActivityPub server and can post, reply, and follow accounts from its own address.",
      ko: "연합우주 봇을 만드는 TypeScript 도구입니다. 봇이 독립된 ActivityPub 서버로 동작하며 자기 주소로 글을 쓰고, 답글을 달고, 다른 계정을 팔로우합니다.",
    },
    website: "https://botkit.fedify.dev/",
    donation: "botkit-by-fedify",
    license: "AGPL-3.0",
  },
  {
    id: "hollo",
    name: { en: "Hollo", ko: "Hollo" },
    description: {
      en: "A federated microblog for one person. Write posts in CommonMark and use your preferred Mastodon-compatible client to read and publish them.",
      ko: "한 사람이 운영할 수 있도록 만든 연합형 마이크로블로그입니다. CommonMark로 글을 쓰고 원하는 Mastodon 호환 클라이언트에서 읽거나 발행할 수 있습니다.",
    },
    website: "https://docs.hollo.social/",
    donation: "hollo",
    license: "AGPL-3.0",
  },
  {
    id: "drfed",
    name: { en: "DrFed", ko: "DrFed" },
    description: {
      en: "A web toolkit for debugging ActivityPub. Inspect objects and activities, trace failed deliveries, and see where servers interpret the same data differently.",
      ko: "ActivityPub 구현을 디버깅하는 웹 도구입니다. 객체와 활동을 살펴보고, 전송이 실패한 지점이나 서버마다 같은 데이터를 다르게 해석하는 부분을 찾을 수 있습니다.",
    },
    website: "https://drfed.org/",
    donation: "drfed",
    license: "AGPL-3.0",
  },
  {
    id: "feder",
    name: { en: "Feder", ko: "Feder" },
    description: {
      en: "A Rust framework for embedding an ActivityPub server in an application. It keeps the portable protocol core separate from platform-specific runtimes.",
      ko: "애플리케이션 안에 ActivityPub 서버를 넣을 수 있도록 만든 Rust 프레임워크입니다. 공통 프로토콜 코드와 플랫폼별 실행 환경을 나누어 구성합니다.",
    },
    donation: "feder",
    license: "AGPL-3.0",
  },
  {
    id: "fedify.com.es",
    name: { en: "fedify.com.es", ko: "fedify.com.es" },
    description: {
      en: "A public tunnel for the Fedify CLI. It gives your local server a temporary HTTPS address so other ActivityPub servers can reach it while you test.",
      ko: "Fedify CLI에서 사용하는 공개 터널 서비스입니다. 로컬 서버에 임시 HTTPS 주소를 만들어 테스트 중에 다른 ActivityPub 서버가 접속할 수 있게 합니다.",
    },
    website: "https://fedify.com.es/",
    license: "AGPL-3.0",
  },
] as const;

export const projectIds = projects.map((project) => project.id);

export type ProjectId = (typeof projects)[number]["id"];

export function repositoryUrl(id: ProjectId): string {
  return `https://github.com/fedify-dev/${id}`;
}

export interface PersonalName {
  primary: string;
  original?: { text: string; lang: string };
}

export const maintainers = [
  {
    name: {
      en: { primary: "Hong Minhee", original: { text: "洪民憙", lang: "ko-Hani" } },
      ko: { primary: "홍민희", original: { text: "洪民憙", lang: "ko-Hani" } },
    },
    github: "dahlia",
    website: "https://hongminhee.org/",
    fediverse: "@hongminhee@hollo.social",
    profile: "https://hollo.social/@hongminhee",
    projects: ["fedify", "botkit", "hollo", "drfed"],
  },
  {
    name: {
      en: { primary: "Jiwon Kwon", original: { text: "權祉源", lang: "ko-Hani" } },
      ko: { primary: "권지원", original: { text: "權祉源", lang: "ko-Hani" } },
    },
    github: "sij411",
    website: "https://kwonjiwon.org/",
    fediverse: "@z9mb1@hackers.pub",
    profile: "https://hackers.pub/@z9mb1",
    projects: ["fedify", "drfed", "feder"],
  },
  {
    name: {
      en: { primary: "ChanHaeng Lee", original: { text: "李璨行", lang: "ko-Hani" } },
      ko: { primary: "이찬행", original: { text: "李璨行", lang: "ko-Hani" } },
    },
    github: "2chanhaeng",
    website: "https://chomu.dev/",
    fediverse: "@2chanhaeng@hackers.pub",
    profile: "https://hackers.pub/@2chanhaeng",
    projects: ["fedify", "drfed"],
  },
  {
    name: {
      en: { primary: "Hyeonseo Kim", original: { text: "金炫舒", lang: "ko-Hani" } },
      ko: { primary: "김현서", original: { text: "金炫舒", lang: "ko-Hani" } },
    },
    github: "dodok8",
    website: "https://gaebalgom.work/",
    fediverse: "@gaebalgom@hackers.pub",
    profile: "https://hackers.pub/@gaebalgom",
    projects: ["drfed"],
  },
  {
    name: {
      en: { primary: "Emelia Smith" },
      ko: { primary: "어밀리어 스미스", original: { text: "Emelia Smith", lang: "en-GB" } },
    },
    github: "ThisIsMissEm",
    website: "https://brandedcode.com/",
    fediverse: "@thisismissem@hachyderm.io",
    profile: "https://hachyderm.io/@thisismissem",
    projects: ["hollo"],
  },
] satisfies Array<{
  name: Record<Language, PersonalName>;
  github: string;
  website: string;
  fediverse: string;
  profile: string;
  projects: ProjectId[];
}>;
