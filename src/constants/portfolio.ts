import { CharacterName } from '@/components/illustration/characters';

export interface ProjectProfile {
  character: CharacterName;
  /** 만들기 전에 그 사람이 하던 말 */
  worry?: string;
  /** 만든 뒤에 그 사람이 하는 말 */
  relief?: string;
}

const DEFAULT_PROFILE: ProjectProfile = { character: 'me' };

/** Notion 페이지 id별 인물. 여기에 없는 새 프로젝트는 기본 인물로 보인다. */
const PROJECT_PROFILES: Record<string, ProjectProfile> = {
  // Kioschool
  '3e0b37c0-f882-805d-9f43-f726c7baf7c2': {
    character: 'boothStaff',
    worry: '주문 보랴 재고 보랴 정신이 없네',
    relief: '어, 한 화면에 다 있네',
  },
  // 유머스트알엔디 인턴쉽
  '3e0b37c0-f882-80d5-8249-cc28f2789119': {
    character: 'neighbor',
    worry: '우리 동네 소식은 어디서 보면 되지?',
    relief: '동네 소식이 여기 다 있었네',
  },
  // 인와이즈 산학근로장학생
  '3e0b37c0-f882-80ef-91eb-c2077d50332b': {
    character: 'shopOwner',
    worry: '이 장면에 나온 상품이 뭐였더라',
    relief: '장면마다 상품이 바로 나오네',
  },
  // GDGoC Konkuk
  '3e0b37c0-f882-8095-9242-dbf5be1e9d9a': {
    character: 'clubLead',
    worry: '이름이랑 메일을 또 한 명씩 적어야 해',
    relief: '파일 하나로 다 들어갔네',
  },
  // BokBookBok
  '3ebb37c0-f882-80ae-abc3-da1364a63e0e': {
    character: 'reader',
    worry: '읽고는 싶은데 혼자서는 자꾸 덮게 돼',
    relief: '같이 읽으니까 다음 장이 궁금하네',
  },
  // 건국대학교 학사정보시스템 4기
  '3e0b37c0-f882-80c5-a2ee-ca95329a4cd4': {
    character: 'student',
    worry: '나 졸업할 수 있는 거 맞지?',
    relief: '뭐가 남았는지 바로 보이네',
  },
  // ReBorn
  '3ebb37c0-f882-8072-9462-c9a4e9bd65be': {
    character: 'jobSeeker',
    worry: '다시 시작하려니 어디부터 봐야 하지',
    relief: '하나씩 답하니까 길이 보이네',
  },
};

export function getProjectProfile(id: string): ProjectProfile {
  return PROJECT_PROFILES[id] ?? DEFAULT_PROFILE;
}
