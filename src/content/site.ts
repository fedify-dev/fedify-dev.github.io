export const languages = ["en", "ko"] as const;
export type Language = (typeof languages)[number];

export const pages = [
  "home",
  "about",
  "team",
  "contribute",
  "sponsors",
  "code-of-conduct",
] as const;
export type PageId = (typeof pages)[number];

export function pagePath(language: Language, page: PageId): string {
  const prefix = language === "en" ? "/" : "/ko/";
  return page === "home" ? prefix : `${prefix}${page}/`;
}

export const collective = {
  github: "https://github.com/fedify-dev",
  matrix: "https://matrix.to/#/#fedify:matrix.org",
  matrixAddress: "#fedify:matrix.org",
  fediverse: "https://hackers.pub/@fedifycollective",
  fediverseHandle: "@fedifycollective@hackers.pub",
  openCollective: "https://opencollective.com/fedify",
};

export const content = {
  en: {
    language: "English",
    languageNavigation: "Language",
    navigation: "Main navigation",
    title: {
      home: "Fedify Collective",
      about: "About the Collective",
      team: "Team",
      contribute: "Contribute",
      sponsors: "Support our work",
      "code-of-conduct": "Code of conduct",
    },
    description: {
      home: "We build free/open source software for ActivityPub and the fediverse.",
      about: "How the Fedify Collective grew out of the Fedify framework.",
      team: "Meet the people who maintain and contribute to Fedify Collective projects.",
      contribute: "Find a project, report a bug, or help with code, documentation, or translation.",
      sponsors: "Support the Fedify Collective or give directly to a project.",
      "code-of-conduct": "Draft community guidelines for the Fedify Collective.",
    },
    homeDetail:
      "Our projects help people build federated servers, run their own accounts and bots, and work out why servers sometimes fail to talk to each other.",
    projects: "Projects",
    projectWebsite: "Project website",
    source: "Source code",
    maintainers: "Maintainers",
    teamLink: "Meet the team",
    contributorTitle: "GitHub contributors",
    contributorIntro:
      "This list shows people with commits in our project repositories. Thank you also to everyone who tests releases, reports bugs, translates documentation, or helps others find their way.",
    contributorFilter: "Filter by project",
    allProjects: "All projects",
    contributorEmpty: "See the project repositories for contribution history.",
    noContributors: "No GitHub contributors are listed for this project.",
    contact: "Find us",
    updates: "Follow the Collective on the fediverse",
    website: "Website",
    donationIntro:
      "A donation to the Collective lets us put the money where it is needed across projects. If you want to fund a particular project, you can give directly to it on Open Collective.",
    donate: "Donate to the Fedify Collective",
    projectDonation: "Give to a project",
    publicSupporters: "Open Collective supporters",
    supporterIntro:
      "Thank you to the people and organizations that support this work, including everyone who gives anonymously.",
    supporterEmpty: "See Open Collective for the public supporter list.",
    institutionalSupport: "Institutional support",
    stf: "The Sovereign Tech Fund invested in the Fedify framework in 2025 and 2026.",
    nlnet: "DrFed received support from NLnet's NGI0 Commons Fund starting in June 2026.",
    nlnetCredit:
      "NLnet established the fund with financial support from the European Commission's Next Generation Internet programme under grant agreement 101135429. The Swiss State Secretariat for Education, Research and Innovation (SERI) also provides funding.",
  },
  ko: {
    language: "한국어",
    languageNavigation: "언어",
    navigation: "주 메뉴",
    title: {
      home: "Fedify Collective",
      about: "소개",
      team: "팀",
      contribute: "기여하기",
      sponsors: "후원하기",
      "code-of-conduct": "윤리 강령",
    },
    description: {
      home: "ActivityPub과 연합우주(fediverse)를 위한 자유·오픈 소스 소프트웨어(F/OSS)를 만듭니다.",
      about: "Fedify 프레임워크에서 시작한 Fedify Collective를 소개합니다.",
      team: "Fedify Collective의 프로젝트를 돌보고 개선하는 사람들을 소개합니다.",
      contribute: "관심 있는 프로젝트에서 버그를 제보하거나 코드, 문서, 번역에 기여해 보세요.",
      sponsors: "Fedify Collective 전체나 관심 있는 프로젝트를 후원할 수 있습니다.",
      "code-of-conduct": "Fedify Collective 커뮤니티의 윤리 강령 초안입니다.",
    },
    homeDetail:
      "연합 서버를 개발하거나 개인 계정과 봇을 직접 운영할 때 쓸 도구를 만듭니다. 서버끼리 통신이 잘되지 않을 때 원인을 찾는 도구도 개발합니다.",
    projects: "프로젝트",
    projectWebsite: "프로젝트 웹사이트",
    source: "소스 코드",
    maintainers: "메인테이너",
    teamLink: "팀 소개 보기",
    contributorTitle: "GitHub 기여자",
    contributorIntro:
      "프로젝트 저장소에 커밋을 남긴 분들의 명단입니다. 새 릴리스를 시험하고 버그를 제보하거나, 문서를 번역하고 다른 참여자를 도와주신 분들께도 감사드립니다.",
    contributorFilter: "프로젝트별로 보기",
    allProjects: "모든 프로젝트",
    contributorEmpty: "기여 내역은 각 프로젝트의 저장소에서 볼 수 있습니다.",
    noContributors: "이 프로젝트에 표시할 GitHub 기여자가 없습니다.",
    contact: "소식과 대화",
    updates: "연합우주에서 Collective 소식 받기",
    website: "웹사이트",
    donationIntro:
      "Collective 전체를 후원하면 여러 프로젝트 가운데 필요한 곳에 후원금을 쓸 수 있습니다. 특정 프로젝트를 돕고 싶다면 Open Collective에서 그 프로젝트를 선택해 주세요.",
    donate: "Fedify Collective 후원하기",
    projectDonation: "프로젝트에 직접 후원하기",
    publicSupporters: "Open Collective 후원자",
    supporterIntro:
      "후원해 주신 개인과 단체에 감사드립니다. 익명으로 뜻을 보태 주신 분들께도 감사드립니다.",
    supporterEmpty: "공개 후원자 명단은 Open Collective에서 볼 수 있습니다.",
    institutionalSupport: "기관 투자와 지원",
    stf: "Sovereign Tech Fund는 2025년과 2026년에 Fedify 프레임워크에 투자했습니다.",
    nlnet: "DrFed는 2026년 6월부터 NLnet의 NGI0 Commons Fund 지원을 받았습니다.",
    nlnetCredit:
      "NLnet은 유럽연합 집행위원회의 차세대 인터넷 프로그램에서 보조금 협약 제101135429호에 따라 지원을 받아 이 기금을 마련했습니다. 스위스 교육·연구·혁신 사무국(SERI)도 재정을 지원합니다.",
  },
};
