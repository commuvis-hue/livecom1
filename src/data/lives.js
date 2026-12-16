// 테스트용 공개 샘플 영상 (Google gtv-videos-bucket 샘플)
const V = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/'

const img = (seed, w = 300, h = 300) => `https://picsum.photos/seed/${seed}/${w}/${h}`

export const CATEGORIES = [
  { key: 'all', label: '전체', icon: 'ALL' },
  { key: 'tech', label: '테크', icon: '💻' },
  { key: 'fashion', label: '패션', icon: '👕' },
  { key: 'life', label: '라이프', icon: '🏠' },
  { key: 'beauty', label: '뷰티', icon: '💄' },
  { key: 'food', label: '푸드', icon: '🍎' },
]

export const QUICK_MENU = [
  { label: '선물완벽대전', emoji: '🎁', color: '#1f5c3a' },
  { label: '빠른배송', emoji: '🚚', color: '#2d2a8c' },
  { label: '추천구매템', emoji: '⭐', color: '#2b7de9' },
  { label: '전체', emoji: '📺', color: '#eef1f5', dark: true },
  { label: '뷰티', emoji: '💄', color: '#fdeef3', dark: true },
  { label: '푸드', emoji: '🍱', color: '#fff4e0', dark: true },
  { label: '패션', emoji: '👗', color: '#eaf4ff', dark: true },
  { label: '테크', emoji: '🎧', color: '#eef8ee', dark: true },
]

export const LIVES = [
  {
    id: 'l1',
    status: 'live',
    category: 'food',
    brand: '그린웰니스',
    title: '[윈터특가] 그린웰니스 비에날씬 연말 대잔치',
    event: '10명 추첨 이벤트 진행 중',
    viewers: 421300,
    likes: 18234,
    video: V + 'ForBiggerJoyrides.mp4',
    poster: img('live-food-1', 400, 600),
    badges: ['빠른배송', '무료배송'],
    products: [
      { id: 'p1', name: '[타임딜] 다이어트 유산균 12주분', original: 789000, price: 319000, image: img('prod-1') },
      { id: 'p2', name: '비에날씬 프로 4주분 + 쉐이커', original: 159000, price: 89000, image: img('prod-2') },
    ],
  },
  {
    id: 'l2',
    status: 'live',
    category: 'food',
    brand: '한빛홍삼',
    title: '한빛홍삼 브랜드데이 쇼핑라이브',
    event: '복수구매 5% 추가할인',
    eventIcon: '💰',
    viewers: 320500,
    likes: 9921,
    video: V + 'ForBiggerBlazes.mp4',
    poster: img('live-food-2', 400, 600),
    badges: ['빠른배송', '무료배송'],
    products: [
      { id: 'p3', name: '[LIVE] 홍삼정 에브리타임 30포', original: 129000, price: 105000, image: img('prod-3') },
      { id: 'p4', name: '홍삼정 로얄 240g', original: 210000, price: 168000, image: img('prod-4') },
    ],
  },
  {
    id: 'l3',
    status: 'live',
    category: 'life',
    brand: '온누리보일러',
    title: '[본사직영] 온누리 AI 콘덴싱 보일러 특별전',
    event: '기본설치 포함',
    viewers: 270800,
    likes: 4410,
    video: V + 'ForBiggerEscapes.mp4',
    poster: img('live-life-1', 400, 600),
    badges: ['무료배송'],
    note: '설치비 별도',
    products: [
      { id: 'p5', name: '온누리 콘덴싱 AI 보일러 22K', original: 1054000, price: 890000, image: img('prod-5') },
    ],
  },
  {
    id: 'l4',
    status: 'live',
    category: 'tech',
    brand: '테크마켓',
    title: '노이즈캔슬링 헤드폰 연말 최저가 LIVE',
    event: '구매 시 파우치 증정',
    viewers: 158200,
    likes: 3120,
    video: V + 'ForBiggerFun.mp4',
    poster: img('live-tech-1', 400, 600),
    badges: ['빠른배송', '무료배송'],
    products: [
      { id: 'p6', name: '무선 노이즈캔슬링 헤드폰 X5', original: 459000, price: 329000, image: img('prod-6') },
      { id: 'p7', name: '무선 이어버드 Pro 2', original: 289000, price: 199000, image: img('prod-7') },
    ],
  },
  {
    id: 'l5',
    status: 'live',
    category: 'beauty',
    brand: '루미에르',
    title: '루미에르 홀리데이 기초 세트 단독 구성',
    event: '라이브 단독 5종 증정',
    viewers: 96400,
    likes: 2875,
    video: V + 'ForBiggerMeltdowns.mp4',
    poster: img('live-beauty-1', 400, 600),
    badges: ['무료배송'],
    products: [
      { id: 'p8', name: '루미에르 수분크림 홀리데이 세트', original: 98000, price: 59000, image: img('prod-8') },
    ],
  },
  {
    id: 'l6',
    status: 'live',
    category: 'fashion',
    brand: '데일리핏',
    title: '데일리핏 구스다운 롱패딩 클리어런스',
    event: '전 상품 무료반품',
    viewers: 74100,
    likes: 1940,
    video: V + 'SubaruOutbackOnStreetAndDirt.mp4',
    poster: img('live-fashion-1', 400, 600),
    badges: ['빠른배송', '무료배송'],
    products: [
      { id: 'p9', name: '구스다운 롱패딩 (5colors)', original: 399000, price: 189000, image: img('prod-9') },
      { id: 'p10', name: '울 블렌드 머플러', original: 59000, price: 29000, image: img('prod-10') },
    ],
  },
  {
    id: 'l7',
    status: 'live',
    category: 'tech',
    brand: '스마트홈랩',
    title: '로봇청소기 신제품 런칭 라이브',
    event: '선착순 100명 사은품',
    viewers: 51200,
    likes: 1302,
    video: V + 'VolkswagenGTIReview.mp4',
    poster: img('live-tech-2', 400, 600),
    badges: ['무료배송'],
    products: [
      { id: 'p11', name: '올인원 로봇청소기 S9', original: 1290000, price: 990000, image: img('prod-11') },
    ],
  },
  // 예고 라이브
  {
    id: 'u1',
    status: 'upcoming',
    category: 'beauty',
    brand: '플로라',
    title: '플로라 향수 연말 기프트 라이브',
    startAt: '12.17 (목) 20:00',
    viewers: 0,
    likes: 0,
    video: V + 'TearsOfSteel.mp4',
    poster: img('up-1', 400, 600),
    badges: ['무료배송'],
    products: [{ id: 'p12', name: '오드퍼퓸 50ml 기프트', original: 128000, price: 89000, image: img('prod-12') }],
  },
  {
    id: 'u2',
    status: 'upcoming',
    category: 'food',
    brand: '제철한상',
    title: '제철 한우 선물세트 특가',
    startAt: '12.18 (금) 19:30',
    viewers: 0,
    likes: 0,
    video: V + 'ElephantsDream.mp4',
    poster: img('up-2', 400, 600),
    badges: ['빠른배송'],
    products: [{ id: 'p13', name: '1++ 한우 구이세트 1.2kg', original: 249000, price: 179000, image: img('prod-13') }],
  },
  {
    id: 'u3',
    status: 'upcoming',
    category: 'tech',
    brand: '픽셀랩',
    title: '미러리스 카메라 입문 라이브',
    startAt: '12.19 (토) 14:00',
    viewers: 0,
    likes: 0,
    video: V + 'Sintel.mp4',
    poster: img('up-3', 400, 600),
    badges: ['무료배송'],
    products: [{ id: 'p14', name: '미러리스 카메라 바디 + 렌즈킷', original: 1590000, price: 1290000, image: img('prod-14') }],
  },
]

// 숏클립용 영상
export const SHORT_CLIPS = [
  { id: 's1', title: '30초 만에 보는 겨울 패딩 코디', video: V + 'ForBiggerJoyrides.mp4', views: 125000 },
  { id: 's2', title: '홍삼 하루 한 포 루틴', video: V + 'ForBiggerBlazes.mp4', views: 88000 },
  { id: 's3', title: '보일러 교체 전 꼭 볼 것', video: V + 'ForBiggerEscapes.mp4', views: 64000 },
  { id: 's4', title: '헤드폰 노캔 비교 테스트', video: V + 'ForBiggerFun.mp4', views: 210000 },
  { id: 's5', title: '연말 메이크업 3분 완성', video: V + 'ForBiggerMeltdowns.mp4', views: 47000 },
  { id: 's6', title: '로봇청소기 문턱 넘기', video: V + 'WeAreGoingOnBullrun.mp4', views: 31000 },
]

export const RANKING = [
  { rank: 1, delta: 1, liveId: 'l1' },
  { rank: 2, delta: -1, liveId: 'l2' },
  { rank: 3, delta: 2, liveId: 'l4' },
  { rank: 4, delta: 0, liveId: 'l3' },
  { rank: 5, delta: 3, liveId: 'l6' },
]

export const getLive = (id) => LIVES.find((l) => l.id === id)

export const formatViewers = (n) => {
  if (n >= 10000) return `${Math.floor(n / 10000)}만`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}천`
  return String(n)
}

export const won = (n) => n.toLocaleString('ko-KR') + '원'
export const discountRate = (o, p) => Math.round(((o - p) / o) * 100)
