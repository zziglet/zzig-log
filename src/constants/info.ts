export const EMAIL = 'zziglet0403@gmail.com';
export const GITHUB_URL = 'https://github.com/zziglet';

/** 홈 첫 화면의 경력. 최근 순서로 적는다. */
export const CAREERS = [
  { company: '키오스쿨', role: 'Frontend Developer', period: '2025.09 – 지금' },
  { company: '유머스트알엔디', role: 'Mobile App Engineer 인턴', period: '2025.12 – 2026.02' },
  { company: '인와이즈', role: 'Frontend Engineer', period: '2025.04 – 2025.12' },
];

interface InfoGroup {
  title: string;
  items: { label: string; lines: string[] }[];
}

/** 홈의 이력. label은 기간이나 분류, lines는 한 줄씩 보여 줄 내용이다. */
export const INFO_GROUPS: InfoGroup[] = [
  {
    title: 'Education',
    items: [{ label: '2022.03 – 2027.02 졸업', lines: ['건국대학교 컴퓨터공학부'] }],
  },
  {
    title: 'Tech Stack',
    items: [
      { label: 'Web & Mobile', lines: ['TypeScript, React, Next.js, React Native(Expo)'] },
      { label: 'State & Data', lines: ['TanStack Query, Zustand, Jotai, WebSocket'] },
      { label: 'Deploy & Quality', lines: ['GitHub Actions, Expo EAS, Sentry, Storybook, MSW'] },
    ],
  },
  {
    title: 'Community & Teaching',
    items: [
      { label: '2024.09 – 2026.06', lines: ['GDGoC Konkuk 멤버, 운영진(Core)', '스터디 운영, Build with AI 등 테크 행사 기획'] },
      { label: '2025.06 – 2025.08', lines: ['건국대학교 학생개발팀 4기 Frontend, Design'] },
      { label: '2024.11 – 2025.12', lines: ['디랩코딩학원 초중등 프로그래밍 강사'] },
      { label: '2022.06 – 2023.06', lines: ['건국대학교 중앙동아리 소리나래 대표'] },
    ],
  },
  {
    title: 'Certificates & Awards',
    items: [
      { label: '2026.09', lines: ['정보처리기사, SQLD', 'TOEIC Speaking IH(150)'] },
      { label: '2025.08', lines: ['컴퓨터공학부 해커톤 우수상'] },
      { label: '2025.01', lines: ['학습공동체 장려상'] },
    ],
  },
];
