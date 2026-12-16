# 라이브몰 — 라이브커머스 웹 (React + Vite)

모바일 우선 라이브커머스 데모입니다. Vercel에 그대로 배포할 수 있습니다.

## 기능
- **홈**: 퀵메뉴, "바로 지금! 라이브 찬스"(카테고리 칩 필터 · 시청순/인기순/최신순 정렬), 화면에 보이면 자동 재생되는 라이브 카드, 홀리데이 기획전 + 랭킹, 예고 라이브
- **라이브 플레이어** (`/live/:id`): 전체화면 영상, 실시간 채팅(시뮬레이션) + 채팅 입력, 시청자 수 변동, 좋아요 하트 애니메이션, 소리 켜기/끄기, 공유, 상품 바텀시트
- **숏클립** (`/shorts`), **예고** (`/upcoming`, 알림 받기 토글)
- 영상은 Google의 공개 테스트 샘플 MP4를 사용합니다 (`src/data/lives.js`)

## 로컬 실행
```bash
npm install
npm run dev
```

## Vercel 배포
**방법 1 — GitHub 연동**
1. 이 폴더를 GitHub 저장소에 push
2. vercel.com → Add New → Project → 저장소 선택
3. Framework Preset: **Vite** (자동 인식), Build: `npm run build`, Output: `dist` → Deploy

**방법 2 — CLI**
```bash
npm i -g vercel
vercel        # 미리보기 배포
vercel --prod # 운영 배포
```

`vercel.json`의 rewrite 설정으로 `/live/l1` 같은 주소를 새로고침해도 404가 나지 않습니다.

## 데이터 / 영상 교체
`src/data/lives.js`에서 라이브 목록, 상품, 영상 URL을 바꾸면 됩니다.
실제 라이브 스트림(HLS `.m3u8`)을 쓰려면 `hls.js`를 추가해 `<video>`에 연결하세요.

## 구조
```
src/
  data/lives.js          목업 데이터 (라이브, 상품, 랭킹, 숏클립)
  components/            Header, TopTabs, QuickMenu, LiveChance, LiveCard, HolidayBanner, BottomNav
  pages/                 Home, LivePlayer, ShortClips, Upcoming, Placeholder
  styles.css             전체 스타일
```
