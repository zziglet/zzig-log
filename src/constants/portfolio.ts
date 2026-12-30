import { CharacterName } from '@/components/illustration/characters';

export interface HomeStory {
  /** Notion 제목보다 짧은 이름 */
  name: string;
  who: string;
  /** 그 사람에게서 읽은 것. 가운데 글에 형광펜을 칠한다. */
  insight: [before: string, highlight: string, after: string];
  summary: string;
}

export interface ProjectProfile {
  character: CharacterName;
  /** 만들기 전에 그 사람이 하던 말 */
  worry?: string;
  /** 만든 뒤에 그 사람이 하는 말 */
  relief?: string;
  /** 홈에서 만났을 때 보여 줄 글 */
  home?: HomeStory;
}

const DEFAULT_PROFILE: ProjectProfile = { character: 'me' };

/** Notion 페이지 id별 인물. 여기에 없는 새 프로젝트는 기본 인물로 보인다. */
const PROJECT_PROFILES: Record<string, ProjectProfile> = {
  // Kioschool
  '3e0b37c0-f882-805d-9f43-f726c7baf7c2': {
    character: 'boothStaff',
    worry: '주문 보랴 재고 보랴 정신이 없네',
    relief: '어, 한 화면에 다 있네',
    home: {
      name: 'Kioschool',
      who: '축제 주점을 맡은 운영진',
      insight: ['화면을 오가는 사이에', '지금 판단할 순간', '을 놓친다.'],
      summary: '운영자가 판단하는 순서대로 다시 짠 대시보드와 QR 테이블 오더',
    },
  },
  // 유머스트알엔디 인턴쉽
  '3e0b37c0-f882-80d5-8249-cc28f2789119': {
    character: 'neighbor',
    worry: '우리 동네 소식은 어디서 보면 되지?',
    relief: '동네 소식이 여기 다 있었네',
    home: {
      name: '도봉라이프',
      who: '동네 소식이 궁금한 주민',
      insight: ['생활 정보도 행정 정보도', '손에 든 휴대폰 하나로', ' 보고 싶다.'],
      summary: 'iOS와 Android에 함께 출시한 지역 생활 앱. 65일, 32개 화면',
    },
  },
  // 인와이즈 산학근로장학생
  '3e0b37c0-f882-80ef-91eb-c2077d50332b': {
    character: 'shopOwner',
    worry: '이 장면에 나온 상품이 뭐였더라',
    relief: '장면마다 상품이 바로 나오네',
    home: {
      name: '인와이즈',
      who: '영상으로 물건을 파는 쇼핑몰 운영자',
      insight: ['영상을 되감으며', '상품을 하나씩 찾아 잇느라', ' 시간이 다 간다.'],
      summary: '자막을 AI로 읽어 장면마다 상품을 추천하는 화면. 제작 시간 약 34% 단축',
    },
  },
  // GDGoC Konkuk
  '3e0b37c0-f882-8095-9242-dbf5be1e9d9a': {
    character: 'clubLead',
    worry: '이름이랑 메일을 또 한 명씩 적어야 해',
    relief: '파일 하나로 다 들어갔네',
    home: {
      name: 'GDGoC Konkuk',
      who: '개발 동아리 운영진',
      insight: ['메일을 쓰는 시간보다', '받는 사람을 옮겨 적는 시간', '이 더 길다.'],
      summary: '파일 하나로 받는 사람을 한 번에 넣고 미리 보는 메일 관리 화면',
    },
  },
  // BokBookBok
  '3ebb37c0-f882-80ae-abc3-da1364a63e0e': {
    character: 'reader',
    worry: '읽고는 싶은데 혼자서는 자꾸 덮게 돼',
    relief: '같이 읽으니까 다음 장이 궁금하네',
    home: {
      name: 'BokBookBok',
      who: '책을 끝까지 읽고 싶은 사람',
      insight: ['의지가 약한 게 아니라', '같이 읽을 사람', '이 없었다.'],
      summary: '같은 책을 읽고 감상과 투표를 나누는 독서 커뮤니티 앱',
    },
  },
  // 건국대학교 학사정보시스템 4기
  '3e0b37c0-f882-80c5-a2ee-ca95329a4cd4': {
    character: 'student',
    worry: '나 졸업할 수 있는 거 맞지?',
    relief: '뭐가 남았는지 바로 보이네',
    home: {
      name: '학사정보시스템',
      who: '졸업을 앞둔 재학생',
      insight: ['설문을 돌려 보니', '졸업까지 뭐가 남았는지', ' 한 번에 보고 싶어 했다.'],
      summary: '졸업 가능 여부부터 보여주는 졸업 시뮬레이션. 설문, UX 설계, 개발',
    },
  },
  // ReBorn
  '3ebb37c0-f882-8072-9462-c9a4e9bd65be': {
    character: 'jobSeeker',
    worry: '다시 시작하려니 어디부터 봐야 하지',
    relief: '하나씩 답하니까 길이 보이네',
    home: {
      name: 'ReBorn',
      who: '다시 일을 찾는 50·60대',
      insight: ['경력이 끊긴 뒤에는', '첫 단계를 떼는 일', '이 가장 어렵다.'],
      summary: '경력과 관심사를 하나씩 답하면 맞는 일자리를 보여주는 Android 앱',
    },
  },
};

export function getProjectProfile(id: string): ProjectProfile {
  return PROJECT_PROFILES[id] ?? DEFAULT_PROFILE;
}

/** 홈에 서 있는 순서. 앞의 HOME_FEATURED_COUNT개는 스크롤하며 만나고, 나머지는 눌렀을 때만 만난다. */
export const HOME_PROJECT_IDS = [
  '3e0b37c0-f882-805d-9f43-f726c7baf7c2', // Kioschool
  '3e0b37c0-f882-80d5-8249-cc28f2789119', // 유머스트알엔디 인턴쉽
  '3e0b37c0-f882-80ef-91eb-c2077d50332b', // 인와이즈
  '3e0b37c0-f882-8095-9242-dbf5be1e9d9a', // GDGoC Konkuk
  '3ebb37c0-f882-80ae-abc3-da1364a63e0e', // BokBookBok
  '3e0b37c0-f882-80c5-a2ee-ca95329a4cd4', // 학사정보시스템
  '3ebb37c0-f882-8072-9462-c9a4e9bd65be', // ReBorn
];

export const HOME_FEATURED_COUNT = 3;
