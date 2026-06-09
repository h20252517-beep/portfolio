import { ProjectDetail, SkillItem, ActivityGroup } from './types';

export const PERSONAL_INFO = {
  name: '김서연',
  studentId: '20252517',
  major: '디지털미디어 콘텐츠',
  portfolioTitle: 'DIGITAL MEDIA CONTENTS PORTFOLIO 2026 (1학기)',
  email: 'h20252517@glab.hallym.ac.kr',
};

export const INTRO = {
  greeting: '안녕하세요, 아이디어를 콘텐츠로, 콘텐츠를 경험으로 구현하는 기획자 김서연입니다.',
  bio: '아이디어를 콘텐츠로 구현하는 과정에 흥미를 느끼며 기획, 발표, 콘텐츠 제작 분야에서 다양한 경험을 쌓고 있습니다.',
  interests: ['콘텐츠 기획', '게임 기획', '브랜드 마케팅', '광고 분석'],
};

export const COMPETENCIES = [
  {
    title: '콘텐츠 기획',
    description: '새로운 아이디어를 구체적인 결과물로 발전시키는 능력',
    icon: 'Lightbulb',
  },
  {
    title: '커뮤니케이션',
    description: '팀 프로젝트와 발표 경험을 통한 협업 능력',
    icon: 'MessageSquare',
  },
  {
    title: '실행력',
    description: '아이디어를 실제 기획서와 발표 자료로 제작하는 능력',
    icon: 'Zap',
  },
  {
    title: '문제해결',
    description: '프로젝트 진행 중 발생하는 문제를 개선하는 능력',
    icon: 'CheckCircle',
  },
];

export const PROJECT_1: ProjectDetail = {
  title: 'Food Delivery Rush',
  period: '2026년 3월 ~ 6월',
  goals: '게임제작',
  genre: '싱글 시뮬레이션 픽셀',
  roles: ['게임 기획', '규칙 설계', '캐릭터 설정', '발표 자료 제작 + 발표'],
  outputs: {
    image: '/src/assets/images/food_delivery_rush_1780998827793.png',
    docs: 'Food_Delivery_Rush_기획서_v1.0.pdf',
    slides: 'Food_Delivery_Rush_발표자료_최종.pdf',
  },
  lessons: ['사용자 경험 고려', '팀 협업', '게임 밸런스 설계'],
};

export const PROJECT_2: ProjectDetail = {
  title: '광고 텍스트 분석 프로젝트',
  period: '2026년 1학기',
  details: [
    '분석 대상 광고: SONY 헤드폰 광고',
    '핵심 프레임워크: 구조주의 이항대립 분석 (Binary Opposition Analysis)',
  ],
  roles: ['광고 텍스트 의미망 추출', '이항대립 코드화 및 세미오틱 매트릭스 도출', '발표 준비 및 발표 담당'],
  outputs: {
    image: '/src/assets/images/sony_ad_analysis_1780998843274.png',
  },
  lessons: ['광고는 단순한 영상이 아니라 의미를 전달하는 기호 체계라는 점을 이해하게 되었다.'],
};

export const PROJECT_3: ProjectDetail = {
  title: '브랜드 마케팅 기획',
  period: '2026년 대외활동 기획 프로젝트',
  goals: '진라면 글로벌 대외활동 마케팅 아이디어',
  details: [
    '해외 관광객 대상 홍보 전략',
    '푸드트럭 캠페인 기획',
    'SNS 콘텐츠 아이디어 개발',
  ],
  roles: ['아이디어 발굴', '기획안 작성'],
  lessons: ['브랜드 스토리텔링', '소비자 분석', '마케팅 전략 수립'],
};

export const CREATIVE_EXPERIENCE = [
  {
    type: 'PPT 디자인 예시',
    image: '/src/assets/images/ppt_design_example_1781020264355.png', // Main presentation work
    description: '구조적으로 정보를 레이아웃하여 가독성을 극대화한 프레젠테이션 디자인 (기상과 행운의 시작)',
  },
  {
    type: '포스터 예시',
    image: '/src/assets/images/poster_gat_example_1781020279414.png',
    description: '전통 자개(나전칠기) 공예 디자인을 현대적으로 오마주한 브랜드 포스터 기획 (OH MY GAT)',
  },
  {
    type: '로고 예시',
    image: '/src/assets/images/logo_okey_bokey_1781020293567.png',
    description: '트렌디한 힙합 음원 플랫폼의 정체성을 돋보이게 하는 타이포그래피 로고 개발 (오키도보키)',
  },
];

export const TOOLS: SkillItem[] = [
  {
    name: 'PowerPoint',
    stars: 5,
    color: '#D24726',
    description: '기획서 작성의 기본 뼈대가 되는 최고 숙련도 지닌 도구. 구조적이고 설득력 높은 발표 자료 및 장표 가공과 완성형 프레젠테이션 설계가 가능합니다.',
  },
  {
    name: 'Photoshop',
    stars: 2,
    color: '#31A8FF',
    description: '레이어 가이드를 활용해 간단한 카드 뉴스 가공, 배너 크롭, 비주얼 콜라주 등 아이디어를 담아낼 시각 그래픽 리소스를 손쉽게 보정하고 제작할 수 있습니다.',
  },
  {
    name: 'Premiere Pro',
    stars: 2,
    color: '#9999FF',
    description: '기획 의도에 알맞는 영상 컷 편집 및 오디오 트랙 믹스, 무드에 대응하는 기본적인 타이틀 자막 작업을 연출할 수 있습니다.',
  },
  {
    name: 'Excel',
    stars: 3,
    color: '#107C41',
    description: '피벗 테이블 및 기본 함수를 응용하여 프로젝트 정량 데이터 정렬, 예산안 계상, 스케줄 시트 정리와 수치 관리를 수행할 수 있습니다.',
  },
];

export const ACTIVITIES: ActivityGroup[] = [
  {
    category: '팀 프로젝트',
    items: ['광고 분석', '뮤직비디오 제작', '게임 기획'],
  },
  {
    category: '발표 경험',
    items: ['광고 분석', '게임 기획 발표', '마케팅 전략 발표'],
  },
  {
    category: '공모전 참가',
    items: ['디인예 공모전'],
  },
  {
    category: '대외활동 지원 경험',
    items: ['오뚜기 진앤지니 대외활동 에셋 구상'],
  },
];

export const GROWTH_PROCESS =
  '처음에는 단순히 과제를 수행하는 데 집중했지만, 다양한 프로젝트를 경험하며 아이디어를 기획하고 이를 발표와 결과물로 구현하는 과정에 흥미를 느끼게 되었습니다. 특히 게임 기획과 마케팅 프로젝트를 수행하며 콘텐츠가 사람들에게 전달되는 과정을 이해하게 되었고, 앞으로도 창의적인 디지털 콘텐츠를 제작하는 기획자로 성장하고자 합니다.';

export const CONCLUSION =
  '아이디어를 콘텐츠로, 콘텐츠를 경험으로 만드는 사람이 되겠습니다.';
