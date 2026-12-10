import type { Language } from "./site";

export const projects = [
  {
    id: "fedify",
    name: { en: "Fedify framework", ko: "Fedify 프레임워크", ja: "Fedifyフレームワーク" },
    description: {
      en: "A TypeScript framework for building servers that speak ActivityPub. It handles delivery, signatures, and discovery so you can focus on your application.",
      ko: "ActivityPub 서버를 만드는 TypeScript 프레임워크입니다. 활동 전송, 서명, 계정 검색 같은 공통 기능을 갖추고 있어 애플리케이션 개발에 집중할 수 있습니다.",
      ja: "ActivityPubサーバーを作るためのTypeScriptフレームワークです。アクティビティの配信、リクエストの署名、アカウントの検索などを任せられるので、アプリケーションの開発に集中できます。",
    },
    website: "https://fedify.dev/",
    fediverse: { handle: "@fedify@hackers.pub", url: "https://hackers.pub/@fedify" },
    donation: "fedify-framework",
    license: "MIT",
  },
  {
    id: "botkit",
    name: { en: "BotKit", ko: "BotKit", ja: "BotKit" },
    description: {
      en: "A TypeScript toolkit for fediverse bots. Each bot runs its own ActivityPub server and can post, reply, and follow accounts from its own address.",
      ko: "연합우주 봇을 만드는 TypeScript 도구입니다. 봇이 독립된 ActivityPub 서버로 동작하며 자기 주소로 글을 쓰고, 답글을 달고, 다른 계정을 팔로우합니다.",
      ja: "フェディバースのボットを作るためのTypeScriptツールキットです。各ボットは独立したActivityPubサーバーとして動作し、自分のアドレスで投稿や返信をしたり、ほかのアカウントをフォローしたりできます。",
    },
    website: "https://botkit.fedify.dev/",
    fediverse: { handle: "@botkit@hackers.pub", url: "https://hackers.pub/@botkit" },
    donation: "botkit-by-fedify",
    license: "AGPL-3.0",
  },
  {
    id: "hollo",
    name: { en: "Hollo", ko: "Hollo", ja: "Hollo" },
    description: {
      en: "A federated microblog for one person. Write posts in CommonMark and use your preferred Mastodon-compatible client to read and publish them.",
      ko: "한 사람이 운영할 수 있도록 만든 연합형 마이크로블로그입니다. CommonMark로 글을 쓰고 원하는 Mastodon 호환 클라이언트에서 읽거나 발행할 수 있습니다.",
      ja: "一人で運用できる連合型マイクロブログです。CommonMarkで投稿を書けます。好きなMastodon互換クライアントで投稿を読んだり公開したりできます。",
    },
    website: "https://docs.hollo.social/",
    fediverse: { handle: "@hollo@hollo.social", url: "https://hollo.social/@hollo" },
    donation: "hollo",
    license: "AGPL-3.0",
  },
  {
    id: "drfed",
    name: { en: "DrFed", ko: "DrFed", ja: "DrFed" },
    description: {
      en: "A web toolkit for debugging ActivityPub. Inspect objects and activities, trace failed deliveries, and see where servers interpret the same data differently.",
      ko: "ActivityPub 구현을 디버깅하는 웹 도구입니다. 객체와 활동을 살펴보고, 전송이 실패한 지점이나 서버마다 같은 데이터를 다르게 해석하는 부분을 찾을 수 있습니다.",
      ja: "ActivityPubをデバッグするためのウェブツールです。オブジェクトやアクティビティを調べて、配信が失敗した箇所や、同じデータをサーバーごとにどう解釈しているかを確認できます。",
    },
    website: "https://drfed.org/",
    fediverse: { handle: "@drfed@hackers.pub", url: "https://hackers.pub/@drfed" },
    donation: "drfed",
    license: "AGPL-3.0",
  },
  {
    id: "feder",
    name: { en: "Feder", ko: "Feder", ja: "Feder" },
    description: {
      en: "A Rust framework for ActivityPub servers, designed with resource-constrained embedded devices in mind. It keeps the portable protocol core separate from platform-specific runtimes.",
      ko: "시스템 자원이 제한된 임베디드 장비를 염두에 둔 Rust 기반 ActivityPub 서버 프레임워크입니다. 공통 프로토콜 코드와 플랫폼별 실행 환경을 나누어 구성합니다.",
      ja: "リソースの限られた組み込み機器を想定したRust製のActivityPubサーバーフレームワークです。複数の環境で使えるプロトコルのコードと、プラットフォームごとのランタイムを分けています。",
    },
    donation: "feder",
    license: "AGPL-3.0",
  },
  {
    id: "fedify.com.es",
    name: { en: "fedify.com.es", ko: "fedify.com.es", ja: "fedify.com.es" },
    description: {
      en: "A public tunnel for the Fedify CLI. It gives your local server a temporary HTTPS address so other ActivityPub servers can reach it while you test.",
      ko: "Fedify CLI에서 사용하는 공개 터널 서비스입니다. 로컬 서버에 임시 HTTPS 주소를 만들어 테스트 중에 다른 ActivityPub 서버가 접속할 수 있게 합니다.",
      ja: "Fedify CLIで使える公開トンネルサービスです。ローカルサーバーに一時的なHTTPSアドレスを割り当て、テスト中にほかのActivityPubサーバーから接続できるようにします。",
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
  reading?: string;
  alternate?: { text: string; lang: string };
}

// Keep maintainers in the order they joined the Collective.
export const maintainers = [
  {
    name: {
      en: { primary: "Hong Minhee", alternate: { text: "洪民憙", lang: "ko-Hani" } },
      ko: { primary: "홍민희", alternate: { text: "洪民憙", lang: "ko-Hani" } },
      ja: {
        primary: "洪 民憙",
        reading: "ホン・ミンヒ",
        alternate: { text: "Hong Minhee", lang: "ko-Latn" },
      },
    },
    github: "dahlia",
    githubId: 12431,
    website: "https://hongminhee.org/",
    fediverse: "@hongminhee@hollo.social",
    profile: "https://hollo.social/@hongminhee",
    projects: ["fedify", "botkit", "hollo", "drfed"],
  },
  {
    name: {
      en: { primary: "Emelia Smith" },
      ko: { primary: "어밀리어 스미스", alternate: { text: "Emelia Smith", lang: "en-GB" } },
      ja: { primary: "エミリア・スミス", alternate: { text: "Emelia Smith", lang: "en-GB" } },
    },
    github: "ThisIsMissEm",
    githubId: 30827,
    website: "https://brandedcode.com/",
    fediverse: "@thisismissem@hachyderm.io",
    profile: "https://hachyderm.io/@thisismissem",
    projects: ["hollo"],
  },
  {
    name: {
      en: { primary: "Jiwon Kwon", alternate: { text: "權祉源", lang: "ko-Hani" } },
      ko: { primary: "권지원", alternate: { text: "權祉源", lang: "ko-Hani" } },
      ja: {
        primary: "権 祉源",
        reading: "クォン・ジウォン",
        alternate: { text: "Jiwon Kwon", lang: "ko-Latn" },
      },
    },
    github: "sij411",
    githubId: 77471503,
    website: "https://kwonjiwon.org/",
    fediverse: "@z9mb1@hackers.pub",
    profile: "https://hackers.pub/@z9mb1",
    projects: ["fedify", "drfed", "feder"],
  },
  {
    name: {
      en: { primary: "ChanHaeng Lee", alternate: { text: "李璨行", lang: "ko-Hani" } },
      ko: { primary: "이찬행", alternate: { text: "李璨行", lang: "ko-Hani" } },
      ja: {
        primary: "李 璨行",
        reading: "イ・チャンヘン",
        alternate: { text: "ChanHaeng Lee", lang: "ko-Latn" },
      },
    },
    github: "2chanhaeng",
    githubId: 61987505,
    website: "https://chomu.dev/",
    fediverse: "@2chanhaeng@hackers.pub",
    profile: "https://hackers.pub/@2chanhaeng",
    projects: ["fedify", "drfed"],
  },
  {
    name: {
      en: { primary: "Hyeonseo Kim", alternate: { text: "金炫舒", lang: "ko-Hani" } },
      ko: { primary: "김현서", alternate: { text: "金炫舒", lang: "ko-Hani" } },
      ja: {
        primary: "金 炫舒",
        reading: "キム・ヒョンソ",
        alternate: { text: "Hyeonseo Kim", lang: "ko-Latn" },
      },
    },
    github: "dodok8",
    githubId: 17683473,
    website: "https://gaebalgom.work/",
    fediverse: "@gaebalgom@hackers.pub",
    profile: "https://hackers.pub/@gaebalgom",
    projects: ["drfed"],
  },
] satisfies Array<{
  name: Record<Language, PersonalName>;
  github: string;
  githubId: number;
  website: string;
  fediverse: string;
  profile: string;
  projects: ProjectId[];
}>;
