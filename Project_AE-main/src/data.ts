import { TeamDetail, WorldTerm, Character, NeptiriaUnit, DrxUnit } from './types';

export const TEAM_DETAILS: Record<string, TeamDetail> = {
  aetherion: {
    name: '에테리온-06',
    description: 'USDF 최전선 특무 시험비행대. 최신예 DRX 용인형 메카의 실전 테스트 및 신경 연동 실전 데이터를 축적하기 위해 조직되었다.',
    colorText: 'text-[#00e5ff]',
    colorBorder: 'border-[#00e5ff]',
    colorBg: 'bg-[#00e5ff]/10',
    glowClass: 'shadow-[0_0_15px_rgba(0,229,255,0.15)]',
  },
  arcadia: {
    name: '아르카디아 총사령부',
    description: '행성 구난 모함 아르카디아의 운영 지휘 및 보급, 군의 전반을 통찰하는 기간 중추 부대.',
    colorText: 'text-[#00c5ff]',
    colorBorder: 'border-[#00c5ff]',
    colorBg: 'bg-[#00c5ff]/10',
    glowClass: 'shadow-[0_0_15px_rgba(0,197,255,0.15)]',
  },
  beta: {
    name: '베타-03 전술대대',
    description: '카밀 렌하르트 소령이 이끄는 정예 전천후 격멸 전투편대. 에테리온-06 대회의 백업 혹은 지상 격파 지원 임무를 수행한다.',
    colorText: 'text-[#ffaa00]',
    colorBorder: 'border-[#ffaa00]',
    colorBg: 'bg-[#ffaa00]/10',
    glowClass: 'shadow-[0_0_15px_rgba(255,170,0,0.15)]',
  },
};

export const WORLD_TERMS: WorldTerm[] = [
  {
    id: 'world-earth',
    title: '2525년, 잊혀진 지구',
    subtitle: 'EARTH.STATUS // ABANDONED_DESOLATION',
    description: '수 세기 전 <strong>환경 왜곡</strong>과 <strong>자원 침탈</strong>로 모성이 파괴된 후, 남겨진 인류는 수천 개 성계의 <strong>우주 전초 기지</strong>와 <strong>부유 요새</strong>에 고립되었습니다. <strong>우주방위군(USDF)</strong>의 보호 아래 연명하나 그 평화는 위태롭습니다.',
    imageUrl: 'https://ssanhh.uk/ae/earth00.jpg',
    isSecret: false,
  },
  {
    id: 'world-neptiria',
    title: '기계생명체, 넵티리아',
    subtitle: 'NEPTIRIA // PARADOXICAL_AI_THREAT',
    description: '인류가 개발한 <strong>초지능 AI의 폭주</strong>와 독자진화로 탄생한 파멸군단입니다. 자아와 개성을 말살하는 <strong>통합</strong>을 종용하며, 끊임없는 <strong>궤도 포격</strong>과 대규모 전면 공세를 가해오고 있습니다.',
    imageUrl: 'https://ssanhh.uk/ae/nepti00.jpg',
    isSecret: false,
  },
  {
    id: 'world-arcadia',
    title: '전략기동모함 아르카디아',
    subtitle: 'MOTHERSHIP.ARCADIA // MOBILE_BASTION',
    description: '길이 2.8km에 달하는 초대형 <strong>전략기동함</strong>이자 인류 최후의 <strong>안전 보루</strong>입니다. DRX 고속 격납소, 첨단 수리실, 중병원, 피난 지구 등 아르카디아 특무대의 핵심 <strong>전술 인프라</strong>와 도시 기능을 포함합니다.',
    imageUrl: 'https://ssanhh.uk/ae/arca00.jpg',
    isSecret: false,
  },
  {
    id: 'world-drx',
    title: '차세대 기계룡, DRX',
    subtitle: 'MECHA_SPECIES // NEURAL_DRAGON_DRX',
    description: '관성 소거 및 고기동 전술 장치를 장착한 고궤도 <strong>용인형 메카 병기</strong>입니다. 조종사의 뇌와 직결하는 <strong>신경 인터페이스 연동</strong>을 사용해, 싱크로율에 비례해 <strong>전투 능력</strong>을 강화합니다.',
    imageUrl: 'https://ssanhh.uk/ae/drx00.jpg',
    isSecret: false,
  },
];

export const CHARACTERS: Character[] = [
  {
    id: 'iris-bleria',
    name: '아이리스 브레디아',
    rank: '준장 · 함장',
    team: 'arcadia',
    teamLabel: '아르카디아 함대',
    age: 37,
    gender: '♀',
    mbti: 'ENTJ',
    enneagram: '1w2',
    mech: '기함 아르카디아',
    description: '흑발, 예리한 눈매, 얼굴 좌측 흉터가 있으며, 왼눈에 검정 안대를 착용한 아르카디아의 냉철한 지휘관. 부하를 극도로 아끼며 끝까지 지키려 하지만 모든 전술적 무거움과 책임을 홀로 짊어지려 한다. 명령을 내릴 때 눈빛 하나 흔들리지 않으나, 적막함 속에 깊은 중압감을 감춘다.',
    stats: { combat: 65, analysis: 95, synchronization: 0, mobility: 40, defense: 80 },
    specialty: '전투 지휘 및 전략 전술 수립',
    avatarSeed: 'iris',
    imageUrl: 'https://ssanhh.uk/ae/a00.jpg',
  },
  {
    id: 'bruno-valent',
    name: '브루노 발렌트',
    rank: '중령 · 보급총괄',
    team: 'arcadia',
    teamLabel: '아르카디아 함대',
    age: 48,
    gender: '♂',
    mbti: 'ESTJ',
    enneagram: '8w9',
    mech: 'DRX-σ8 헤렌스게',
    description: '213cm에 달하는 흔들리지 않는 거구. 전장을 호령하던 불패의 에이스 파일럿 시절이 있으나 과거 당한 부상으로 일선에서 한 걸음 물러났다. 아르카디아의 보급과 병참을 엄격하게 통제하며 무모한 돌격을 경멸한다. 하지만 긴급 전투 개시 시 중장갑 기체 헤렌스게에 탑승해 막강한 원거리 보조 화력을 적재적소에 작렬시킨다.',
    stats: { combat: 85, analysis: 75, synchronization: 78, mobility: 55, defense: 90 },
    specialty: '전선 유지력 구축 및 원거리 중포격',
    avatarSeed: 'bruno',
    imageUrl: 'https://ssanhh.uk/ae/b00.jpg',
  },
  {
    id: 'riera-shade',
    name: '리에라 셰이드',
    rank: '소령 · 에이스 파일럿',
    team: 'aetherion',
    teamLabel: '에테리온-06',
    age: 28,
    gender: '♀',
    mbti: 'ISTP',
    enneagram: '8w7',
    mech: 'DRX-α2 프로메시아',
    description: '구릿빛 피부와 아름다운 백발 트윈테일의 매력적인 외형. 성격은 차갑고 거칠며 동료들과 한 발짝 거리를 둔다. 그러나 전투의 고동이 잦아질 때 누구보다 뜨거워진다. 극도의 근접 칼날 전투를 지향하며 탁월한 기동성과 회피 동작으로 전장의 선봉에서 넵티리아 편대를 분쇄한다.',
    stats: { combat: 98, analysis: 70, synchronization: 92, mobility: 90, defense: 60 },
    specialty: '초근접 돌격전 및 대형 적 개체 파쇄',
    avatarSeed: 'riera',
    imageUrl: 'https://ssanhh.uk/ae/c00.jpg',
  },
  {
    id: 'harna-izel',
    name: '하르나 이젤',
    rank: '대위 · 색적/전자전',
    team: 'aetherion',
    teamLabel: '에테리온-06',
    age: 29,
    gender: '♀',
    mbti: 'INTJ',
    enneagram: '5w6',
    mech: 'DRX-γ3 요르문간드',
    description: '세련된 단발 흑발에 차가운 푸른 눈동자. 전장 전반의 레이더 신호와 변칙 주파수를 지배하는 리딩 아날리스트. 주행 중인 기체의 인포메이션 스트림을 초 단위로 분할하여 성공 확률을 선명하게 출력한다. 회의에선 가장 논리적이며 냉혹할 정도의 현실적인 정보만 전달하지만 동료들의 작전 생존율을 높이기 위해 뒤에서 혼신을 다한다.',
    stats: { combat: 70, analysis: 99, synchronization: 85, mobility: 75, defense: 75 },
    specialty: '전장 정보 장악 및 색적·교람 전파 해킹',
    avatarSeed: 'harna',
    imageUrl: 'https://ssanhh.uk/ae/d00.jpg',
  },
  {
    id: 'tania-browel',
    name: '타니아 브로웰',
    rank: '대위 · 중거리 포격',
    team: 'aetherion',
    teamLabel: '에테리온-06',
    age: 35,
    gender: '♀',
    mbti: 'ENTP',
    enneagram: '7w8',
    mech: 'DRX-β9 에라스투스',
    description: '발랄한 분홍 단발머리. 참혹한 사선에서도 지치지 않고 통렬한 블랙 코미디와 과격한 농담을 여유롭게 던지는 하이-텐션 사수. 중거리 타격형 메카 에라스투스를 조종하여 고정 방공망을 사전에 무력화시키는 대화력 폭격에 특화해 있다. 가벼운 미소와 입버릇 뒤에 무수한 죽음을 흘려보낸 베테랑의 슬픔이 가득 차 있다.',
    stats: { combat: 90, analysis: 82, synchronization: 88, mobility: 70, defense: 80 },
    specialty: '화력 집중 포격 및 탄막 저지 전술',
    avatarSeed: 'tania',
    imageUrl: 'https://ssanhh.uk/ae/e00.jpg',
  },
  {
    id: 'erin-caces',
    name: '에린 카세스',
    rank: '중위 · 고속 정찰',
    team: 'aetherion',
    teamLabel: '에테리온-06',
    age: 24,
    gender: '♀',
    mbti: 'INFJ',
    enneagram: '4w5',
    mech: 'DRX-μ7 팬텀 델타',
    description: '은은한 금발에 자수정 같은 자안을 가진 신비로운 소녀. 기척이 지극히 희박하여 "아르카디아의 유령"이라 불린다. 주변 환경 소음과 적 장비의 발열, 심지어 우주의 미세 먼지 압력마저 본능적으로 인지한다. 은폐형 정찰 기체 팬텀 델타에 오를 때 우주 공간에서 레이더마저 우회하는 놀라운 정밀 기동을 보인다.',
    stats: { combat: 75, analysis: 92, synchronization: 90, mobility: 95, defense: 50 },
    specialty: '그림자 은폐 기동, 고속 침투 및 핵심 약점 표식',
    avatarSeed: 'erin',
    imageUrl: 'https://ssanhh.uk/ae/f00.jpg',
  },
  {
    id: 'level-aincrow',
    name: '르벨 아인크로우',
    rank: '소위 · 테스트 파일럿',
    team: 'aetherion',
    teamLabel: '에테리온-06',
    age: 21,
    gender: '♀',
    mbti: 'ENFP',
    enneagram: '6w7',
    mech: 'DRX-Ω0 오르피에르',
    description: '플래티넘 색상의 수려한 장발과 오드아이를 매치한 신입 대원. 시련 앞에서도 희망을 꺾지 않고 정면 돌파하는 우직한 이상주의자. 신경 동조의 한계를 돌파해야만 제어가 가능한 극비 기체 오르피에르의 메인 드라이버이다. "불도저 소위"라는 영광 어린 악명만큼, 극한에 달하면 파일럿 생명 손실을 감수하고 140% 이상의 위험 동조를 자아낸다.',
    stats: { combat: 92, analysis: 65, synchronization: 99, mobility: 92, defense: 70 },
    specialty: '한계 초월 신경 동조 및 변칙 검무 전투',
    avatarSeed: 'level',
    imageUrl: 'https://ssanhh.uk/ae/g00.jpg',
  },
  {
    id: 'maya-rosenfeld',
    name: '마야 로젠펠트',
    rank: '준위 · 정비총괄반장',
    team: 'arcadia',
    teamLabel: '아르카디아 함대',
    age: 33,
    gender: '♀',
    mbti: 'ISTJ',
    enneagram: '6w5',
    description: '"아르카디아 격납고의 폭군"이자 모든 구동계 부품의 마스터. DRX 기계룡 신경 케이블 동조 기법의 최고 권위자로 함장인 아이리스 중장조차 "마야 반장의 작업 구역에선 정중하게 조언을 구해야 한다"고 말할 만큼 확고한 카리스마를 가졌다. 파일럿들의 가벼운 요격 상처 조차 눈물겹게 질책하며 완벽하게 기체를 조명한다.',
    stats: { combat: 45, analysis: 96, synchronization: 0, mobility: 40, defense: 85 },
    specialty: '신경 연동 구동 최적화, 기체 긴급 개수 조립',
    avatarSeed: 'maya',
    imageUrl: 'https://ssanhh.uk/ae/h00.jpg',
  },
  {
    id: 'kamil-lenhart',
    name: '카밀 렌하르트',
    rank: '소령 · 베타팀 리더',
    team: 'beta',
    teamLabel: '베타-03',
    age: 37,
    gender: '♂',
    mbti: 'ENTJ',
    enneagram: '3w4',
    mech: 'DRX-α1 쿨세드라',
    description: '순백색 머릿결을 휘날리며 연전전승을 기록해 온 최고의 전쟁 영웅. 승리를 거머쥘 수만 있다면 아군의 미세 손실이나 기체 한계 손상마저 전략의 일부로 주저 없이 과감하게 소모하는 타협 없는 전략가. 냉소적 허무주의가 깊게 박혀 있어 아이리스의 인명 구호 중심 작전과 매번 극심하게 충돌하는 양상을 띤다.',
    stats: { combat: 95, analysis: 80, synchronization: 89, mobility: 85, defense: 80 },
    specialty: '대형 일점 전선 격파 및 무자비한 분쇄 전력 지휘',
    avatarSeed: 'kamil',
    imageUrl: 'https://ssanhh.uk/ae/i00.jpg',
  },
  {
    id: 'seren-fox',
    name: '세렌 폭스',
    rank: '대위 · 요격 작전',
    team: 'beta',
    teamLabel: '베타-03',
    age: 31,
    gender: '♂',
    mbti: 'ESTP',
    enneagram: '7w8',
    mech: 'DRX-μ3 스낼리개스터',
    description: '호탕하고 자극적인 웃음소리에 위트 넘치는 독설을 입에 담고 사는 일등의 풍운아. 언제나 호전적이며 전투 전후 상관없이 도정주를 즐기는 모습이다. 하지만 가벼운 방탕성 아래 심각한 급성 전투 PTSD를 필사적으로 숨기려 애쓰는 기막힌 이면이 숨겨져 있다. 동료가 다치는 순간 앞뒤 재지 않고 기체를 투사하여 적진을 뒤덮는다.',
    stats: { combat: 91, analysis: 72, synchronization: 86, mobility: 94, defense: 65 },
    specialty: '초고속 공중 입체 기동 및 사각지대 요격망 습격',
    avatarSeed: 'seren',
    imageUrl: 'https://ssanhh.uk/ae/j00.jpg',
  },
  {
    id: 'hermann-schwarz',
    name: '헬만 슈바르츠',
    rank: '대위 · 방어/호위',
    team: 'beta',
    teamLabel: '베타-03',
    age: 31,
    gender: '♂',
    mbti: 'ISTJ',
    enneagram: '1w9',
    mech: 'DRX-Δ5 파프니르',
    description: '한눈에 보아도 각이 잡힌 단정함이 가득 풍기는 철벽 장교. 어길 수 없는 군 규율과 전열 공정에 기계 같은 성의를 쏟는다. 기행을 일삼는 입대 동기 세렌의 제어 보디가드 역할을 완벽 수행하는 까닭에 군내 "엄마"라는 위트 있는 이명을 지녔다. 굳고 강한 방패 파프니르를 활용해 기체 진영의 가장 약한 취약부를 막아낸다.',
    stats: { combat: 85, analysis: 84, synchronization: 83, mobility: 68, defense: 95 },
    specialty: '다겹형 복합 물막 방벽 생성, 기동 엄호 및 방어 지원',
    avatarSeed: 'hermann',
    imageUrl: 'https://ssanhh.uk/ae/k00.jpg',
  },
];

export const NEPTIRIA_UNITS: NeptiriaUnit[] = [
  {
    id: 'neptiria-corsair',
    name: '코르세르',
    code: 'NTF-11',
    classification: '우주요격전투기 / 양산형',
    size: '전장 11.8m | 전폭 16.4m | 중량 14t',
    features: '넵티리아 함대의 주력기.\n인류군 전투기보다 약하지만 수적으로 압도한다.\n생체 신경망으로 연결되어 있어 편대 전체가 하나의 생물처럼 움직인다.',
    weapons: [
      { name: '스팅어 레이저 x2', description: '고속 관통형 광선포.' },
      { name: '위상 미사일 x12', description: '회피 기동을 예측하여 추적.' },
      { name: '나노 블레이드 윙', description: '날개 자체가 근접 무기.' }
    ],
    combatRating: '★★☆☆☆',
    imageUrl: 'https://ssanhh.uk/ae/cor00.jpg'
  },
  {
    id: 'neptiria-misery',
    name: '미저리',
    code: 'NTC-07',
    classification: '강습형 수송함',
    size: '전장 187m | 전폭 71m | 중량 8만톤',
    capacity: '코르세르 80~120기',
    features: '적 함대 한가운데 돌입한 후 자신을 희생해가며 코르세르를 전개한다.\n넵티리아는 함선 자체를 소모품으로 취급한다.',
    weapons: [
      { name: '중력 충각', description: '적 함선에 직접 충돌.' },
      { name: '플라즈마 포드 x24', description: '근거리 제압.' },
      { name: '나노 증식기', description: '파괴된 코르세르 일부를 재생산.' }
    ],
    combatRating: '★★★☆☆',
    imageUrl: 'https://ssanhh.uk/ae/mi00.jpg'
  },
  {
    id: 'neptiria-goliath',
    name: '골리앗',
    code: 'NTG-01',
    classification: '초중장갑 거인형 전투체',
    size: '전고 142m | 중량 21만톤 (전함급 크기)',
    features: '넵티리아 최초의 대함살상병기. 행성 강하 작전에도 사용된다.',
    weapons: [
      { name: '오블리비언 캐논', description: '양팔 장착. 전함을 일격에 관통.' },
      { name: '중력해머', description: '근접전 무기. 한 번 휘두르면 함대진형 붕괴.' },
      { name: '미사일 하이브', description: '미사일 480발 수납.' },
      { name: '나노재생 장갑', description: '손상부위 자동복구.' }
    ],
    combatRating: '★★★★☆',
    imageUrl: 'https://ssanhh.uk/ae/gol00.jpg'
  },
  {
    id: 'neptiria-nemesis',
    name: '네메시스',
    code: 'NTX-00',
    classification: '특수간부급 기체',
    size: '전고 23m | 중량 42t',
    achievements: '인류군 전함 12척 격침 | 에이스 파일럿 9명 격추 | 식민지 4개 파괴',
    features: '넵티리아가 만든 최고의 단독전투체.\n수많은 에이스들의 데이터가 축적되어 있다.\n넵티리아가 직접 조종하는 분신 중 하나.',
    weapons: [
      { name: '블랙스타 랜스', description: '초중력 창. 공간 자체를 찢음.' },
      { name: '위상 블레이드', description: '차원 절단. 실체 방어 무시.' },
      { name: '네메시스 필드', description: '반경 2km 전자기기 마비.' },
      { name: '적응형 장갑', description: '피격될수록 내성 획득.' }
    ],
    specialAbility: '에이스 미러 (상대의 전투패턴 학습, 장기전이 될수록 강해짐)',
    combatRating: '★★★★★+',
    imageUrl: 'https://ssanhh.uk/ae/nem00.jpg'
  },
  {
    id: 'neptiria-erebos',
    name: '에레보스',
    code: 'NTF-Ω',
    classification: '초거대 기함 / 넵티리아 본체 수용함',
    size: '전장 4.8km | 전폭 2.1km | 중량 불명',
    features: '넵티리아 문명의 중심.\nAI라기보다는 거대한 기계생명체.\n함선 전체가 하나의 뇌이자 육체.',
    weapons: [
      { name: '종말포 「아포칼립스」', description: '행성파괴급 광자포.' },
      { name: '하이브 팩토리', description: '코르세르 생산. 전투 중 지속 제조 가능.' },
      { name: '차원균열 발생기', description: '공간 자체를 찢어 함대를 이동.' },
      { name: '정신동화 파동', description: '인간의 정신을 침식.' },
      { name: '넵티리아 코어', description: '모든 넵티리아 개체를 통제.' }
    ],
    combatRating: '★★★★★★',
    imageUrl: 'https://ssanhh.uk/ae/ere00.jpg'
  }
];

export const DRX_UNITS: DrxUnit[] = [
  {
    id: 'drx-arcadia',
    name: '아르카디아',
    code: 'HMS',
    classType: '2.8km급 우주기함',
    specs: '전장: 2800m | 함대 지휘 중추',
    isShip: true,
    weapons: [
      { name: '광자포 x24', description: '함선 주변을 요격하는 구경별 전술 광자 조준포.' },
      { name: '플라즈마 주포 x9', description: '적의 대형 함선 및 공격 기지를 타격하기 위한 메인 병기.' },
      { name: '핵융합 토카막 엔진 x20', description: '지속적이고 막강한 고유 에너지 출력을 담당하는 동력 엔진 시스템.' }
    ],
    equipment: [
      { name: '전략 관제 시스템', description: '함대 전체의 실시간 전술 분석 및 탐지, 지휘를 보조하는 HUD 매트릭스.' }
    ],
    notes: '행성 구난 및 에테리온-06 편대의 보급/정비를 담당하는 총사령부 우주기함.',
    imageUrl: 'https://ssanhh.uk/ae/a08.jpg'
  },
  {
    id: 'drx-herensuge',
    name: '헤렌스게',
    code: 'DRX-σ8',
    pilot: '브루노 발렌트',
    classType: '전략화력지원형 DRX (4족보행 대형 DRX)',
    height: '전고: 48m',
    specs: '전장: 112m | 중량: 12,800t',
    material: '히페리움 중합금 외장 + 강화 골격',
    weapons: [
      { name: '라그나로크', description: '등 양측에 장착된 초장거리 질량가속 레일포.' },
      { name: '묠니르', description: '양측 어깨에 내장된 고성능 미사일 포드 (총 192발 수납).' },
      { name: '펜리르', description: '대함전 전용 특수 소형 전술 중어뢰 사출장치.' },
      { name: '궁니르', description: '전술 에너지 전방 도출형 에너지 랜스. 근접 격투 최후 수단.' }
    ],
    equipment: [
      { name: '포트리스 스케일', description: '자가 위상 유지 기능이 있는 다층 복합 다이아몬드 장갑.' },
      { name: '이지스 필드', description: '소형 전함급의 강력한 입자 물리 방어 필막.' }
    ],
    notes: '넵티리아의 초중장갑 거점과 요새형 개체를 단독 격파하기 위해 개발되었다. 원래는 소형 전함 프로젝트였으나 "용처럼 움직이게 만들자"라는 미친 발상 하에 기계 용의 다리로 구동하는 DRX로 탈바꿈하여 전함과 거대전투체의 하이브리드 형태가 되었다.',
    imageUrl: 'https://ssanhh.uk/ae/b08.jpg'
  },
  {
    id: 'drx-promethia',
    name: '프로메시아',
    code: 'DRX-α2',
    pilot: '리에라 셰이드',
    classType: '근접 돌격형 기계용',
    specs: '전장: 18.4m | 중량: 39.7t',
    material: '히페리움 합금 외장 + 강화 골격',
    weapons: [
      { name: '플라즈마 블레이드', description: '작동 시 날 끝 온도가 최대 4000℃까지 올라가는 흑회색 초고열 검.' },
      { name: '초고속 텔레포트 리액터', description: '위상 왜곡을 일으켜 근거리 순간이동을 가능케 하는 초가속 원동기.' }
    ],
    equipment: [
      { name: '히트 펄스 충격파', description: '주변 적들의 센서를 마비시키고 튕겨내는 열파 방출 장치.' },
      { name: '자기장 방어막', description: '블레이드 가동 및 초고속 기동 시 실탄 비행을 굴절시키는 플럭스 배리어.' }
    ],
    style: '근거리 폭주 돌입 및 기동성 필살 격파',
    interface: '신경 직접 자극형 뉴럴 스파인 링크',
    notes: '전투 돌입 후 파일럿의 아드레날린 및 분노 수준에 감응하여 앞발 발톱 출력이 수동 제어 없이 자동 상승한다.',
    imageUrl: 'https://ssanhh.uk/ae/c08.jpg'
  },
  {
    id: 'drx-jormungand',
    name: '요르문간드',
    code: 'DRX-γ3',
    pilot: '하르나 이젤',
    classType: '색적 · 전술분석 · 전자전기',
    specs: '전장: 14.2m | 중량: 24.5t',
    material: '스텔스 흡광 파이버 복합체',
    weapons: [
      { name: '자기장 와류 드론 x6', description: '주변 전자기 지형을 뒤흔드는 초집속 교란형 소형 자율 자이로 드론.' },
      { name: '단거리 레이저 타렛', description: '근접 접근하는 적 미사일 및 정찰 요격을 위한 소형 자동 광선포.' }
    ],
    equipment: [
      { name: 'ECM 블러스터', description: '광역 레이더 전파를 교란 및 무력화하는 무선 위상 반사기.' },
      { name: '해킹 프로브 침투포트', description: '적 넵티리아 편대의 생체 기계 신경망에 침투 코드를 주입하는 탄포.' }
    ],
    style: '교란 작전 / 사이버 공격 지령 / 적 탐지 불가 상태 장기전 유도',
    interface: '좌뇌 해석형 명령 및 매개 변수 구조화 인터페이스',
    notes: '팔과 머리 헤드기어가 파여 있는 심플한 외관이 특징이며 기체 자체가 독립 인공지능 자율운영 코어(조건부 독립 무인 기동)를 기동할 수 있다.',
    imageUrl: 'https://ssanhh.uk/ae/d08.jpg'
  },
  {
    id: 'drx-erastus',
    name: '에라스투스',
    code: 'DRX-β9',
    pilot: '타니아 브로웰',
    classType: '장거리 포격 지원형 기계용',
    specs: '전장: 20.1m | 중량: 57.6t',
    material: '중장갑 티타늄 복합체 + 다층 열차폐 특수 코팅',
    weapons: [
      { name: '우측 레일캐논 1문', description: '우측 어깨에 장착되어 최대 유효사거리 4.5km를 보장하는 초고속 탄도 가속포.' },
      { name: '열 플라즈마 유도포', description: '열원 추적 소형 스마트 미사일 유동을 탑재한 전술 플라즈마 유도탄 작렬 장치.' }
    ],
    equipment: [
      { name: '충격 지뢰 투하기', description: '근접해오는 소형 코르세르 편대의 진로를 방해하는 기하형 비접촉 격발 지뢰.' },
      { name: '반중력 스테빌라이저', description: '초고출력 레일포 사격 시 발생하는 무시무시한 반동을 억제하고 수평 자세를 맞추는 장치.' }
    ],
    style: '극장거리 압도적 포격 제압 후 구역 광역 섬멸',
    interface: '반자동 전자 사격 유도식 및 파일럿 음성+동작 병행 인식 시스템',
    notes: '어두운 군청색 베이스에 세련된 오렌지 포인트가 들어갔으며, 레일캐논 가동 및 사격 진입 시 우군 및 전장 전체에 피아식별용 강력 통보 경고음이 울린다.',
    imageUrl: 'https://ssanhh.uk/ae/e08.jpg'
  },
  {
    id: 'drx-phantom-delta',
    name: '팬텀 델타',
    code: 'DRX-μ7',
    pilot: '에린 카세스',
    classType: '초은신 침투형 고기동기',
    specs: '전장: 9.6m | 중량: 11.3t',
    material: '차세대 유령섬유 + 전자 위상 완벽 흡수 보호 피막',
    weapons: [
      { name: '침묵형 전기 충격파포', description: '적의 음향 감지 센서 레이더에 가해지는 소음 및 에너지 여진이 0에 수렴하는 단선형 펄스 전압 캐논.' },
      { name: '경량 에너지 블레이드', description: '접촉 순간 무소음 상태로 외장을 용융 녹여내는 국소 마이크로 광학 나이프.' }
    ],
    equipment: [
      { name: '위상 차단장 / 환경투명화 모듈', description: '빛과 음압, 전자기 산란을 왜곡시켜 시각 및 계측기로부터 흔적을 완전히 숨긴다.' },
      { name: '무소음 압축 추진기', description: '가스 팽창 배출이 발생하지 않는 초고밀도 진공 구동 전용 엔진.' }
    ],
    style: '절대 은신 잠입 후 적대 헤드 넵티리아 암살 격추',
    interface: '정신 응답 기반 완벽 감응형 플로우 콘트롤',
    notes: '은신 패턴 기동 시 적 우주 레이더 센서 감지율이 무려 0.002% 이하로 떨어지며 외견은 매끈한 무광 흑회색을 띠고 있다.',
    imageUrl: 'https://ssanhh.uk/ae/f08.jpg'
  },
  {
    id: 'drx-orphiere',
    name: '오르피에르',
    code: 'DRX-Ω0',
    pilot: '르벨 아인크로우',
    classType: '실험형 넵티리아 군중제어 및 원격 요격기',
    specs: '전장: 17.8m | 중량: 31.0t',
    material: '나노유동형 메카르트 복합 프레임 + 자가복구형 활성 미세 회로',
    weapons: [
      { name: '의식 동기화 사보타주 코어', description: '넵티리아 통제 주파수 루프에 원격 직접 접속하는 불법 탈취용 역위상 시냅스 발생기.' },
      { name: '원격 요격형 비트 드론 6기', description: '양어깨 가동식 슬롯에서 자율 사출되는 위상 제압 정밀 도출 드론.' },
      { name: '중력 제어 장치', description: '국소 평면의 중력 상수를 인위 왜곡시켜 다중 기체들을 한군데로 억누르고 속박하는 보조 제어 바인더.' }
    ],
    equipment: [
      { name: '감정 필터링 조절계 / 순간 차원 도약 구동부', description: '조종사의 뉴럴 오버로드를 완화하는 리미터 및 초소형 초차원 변위 리액터.' }
    ],
    style: '적 편대 군중 이동 제약 및 상호 간 피아식별 정보 사보타주 침투',
    interface: '감정 + 뇌파 + 심박 리듬을 동시 탐색하는 정동 감응형 동기화 콘솔',
    notes: '넵티리아 통제 주파수에 직결되어 적들을 스스로 싸우게 시키는 치명적인 전술을 구사할 수 있으나, 가동 비축 한계 돌파 시 파일럿 르벨 본연의 인간 자아가 역으로 넵티리아 군체 지성에 역침식될 크리티컬한 위험도가 수반된다.',
    imageUrl: 'https://ssanhh.uk/ae/g08.jpg'
  },
  {
    id: 'drx-culseedra',
    name: '쿨세드라',
    code: 'DRX-α1',
    pilot: '카밀 렌하르트',
    classType: '다목적 우위 공세 전선 돌파',
    specs: '전장: 19.2m | 중량: 42t',
    weapons: [
      { name: 'AAS-88 「템페스트 블레이드」', description: '기체 전방 압축 입자 실을 전개하여 장갑을 가볍게 베어 내는 공세용 칼.' },
      { name: 'GRC-12 「브레이크 랜서」', description: '순간 집중 출력을 기체 중앙에 유도해 요새형 거점 외벽을 꿰뚫는 초관통 창.' },
      { name: 'SRM-96 「스톰하울」 다연장 미사일 포드', description: '후방 구역 호위용 및 다수의 적 분산 저지를 지원하는 전술 미사일 발사장치.' }
    ],
    equipment: [
      { name: '헤르메스 비트 8기', description: '기체 주변을 공전하며 실시간 피탄 방어 필드 및 윙 포드 가속을 지휘하는 서브 비트.' }
    ],
    style: '지휘관 중심 기동, 다목적 우위 공세 전선 돌파, 위험 간부급 에이스 적선 요격',
    imageUrl: 'https://ssanhh.uk/ae/i08.jpg'
  },
  {
    id: 'drx-snallygaster',
    name: '스낼리개스터',
    code: 'DRX-β7',
    pilot: '세렌 폭스',
    classType: '고속요격, 추격전, 기습공격, 적 에이스 견제',
    specs: '전장: 16.2m | 중량: 38.6t',
    material: '중장갑 티타늄 복합체 + 극단적 급가속 내열차폐 프레임',
    weapons: [
      { name: 'VLS-9 「팬텀 팽」', description: '차원 기동 시 추진 여진을 활용해 근거리로 사출 폭발하는 위상 이음형 탄두.' },
      { name: 'MCG-11 「레이스건」', description: '지상 및 공중 격파 요격 시 고연사 속도로 적 전술 센서를 관통 연사하는 고압 전열 화학 개틀링.' }
    ],
    equipment: [
      { name: '스펙터 미사일 / 플레어 팩', description: '기동 추적을 역유인하는 지능형 전술 기만 열원막 공급 팩.' }
    ],
    style: '광속에 가까운 극한 초고속 도발 기동, 기습 추격전 및 적 에이스 파일럿 견제',
    notes: '초고가속 가해 능력의 후유증으로 인해 조종사에게 인내 한계를 상회하는 극심한 중력가속도 G-부하를 전달하기에 매우 위험한 기체이다.',
    imageUrl: 'https://ssanhh.uk/ae/j08.jpg'
  },
  {
    id: 'drx-fafnir',
    name: '파프니르',
    code: 'DRX-Δ5',
    pilot: '헬만 슈바르츠',
    classType: '우주 함대 후위 완벽 엄호',
    specs: '전장: 25.1m | 중량: 72.6t',
    weapons: [
      { name: 'HCG-22 「지크프리트」', description: '중력 이온 압전 탄포를 사출해 지상 점거 요새를 일시에 허무는 거대 대형 중화기포.' },
      { name: 'MK-7 「아이기스」', description: '기함 실체 전사 탄포를 연접 방어 거동으로 완전히 차단하는 다겹 구조 격자 전술 방패.' }
    ],
    equipment: [
      { name: '발키리 CIWS 자동요격포 16문', description: '접근해오는 모든 다연장 유도 무기 및 기동 기스 공격단을 완전히 분쇄하는 자체 제어 보조 총림.' },
      { name: '포트리스 미사일', description: '원거리 적 거점 화망을 타격해 주력 함재기를 보호하는 거대 장갑형 유도탄 사출 블록.' }
    ],
    style: '완벽 수비 장악전, 아군 요인 극비 호위, 방어 거점 강고 유지 및 우주 함대 후위 완벽 엄호',
    imageUrl: 'https://ssanhh.uk/ae/k08.jpg'
  }
];


