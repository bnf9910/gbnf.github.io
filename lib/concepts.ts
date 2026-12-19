/**
 * The design options being compared. Preview only: once one is chosen, this
 * file, app/[locale]/concepts and components/concepts are removed.
 */
export const CONCEPTS = [
  {
    id: 'signal',
    letter: 'A',
    name: 'Signal',
    href: '/concepts/signal',
    summary: '검정 배경, 큰 고딕, 주홍색 포인트',
    motion: '영상 파일 없이 코드로 만든 막대그래프 오프닝',
    reference: '',
  },
  {
    id: 'film',
    letter: 'B',
    name: 'Film',
    href: '/concepts/film',
    summary: '세리프 서체, 크림색, 사진 중심',
    motion: '화면 전체가 영상 (지금은 사무실 사진으로 만든 임시 영상)',
    reference: '',
  },
  {
    id: 'lab',
    letter: 'C',
    name: 'Lab',
    href: '/concepts/lab',
    summary: '논문·리포트 형식, 흰 바탕, 파란 잉크',
    motion: '영상 대신 움직이는 차트',
    reference: '',
  },
  {
    id: 'poster',
    letter: 'D',
    name: 'Poster',
    href: '/concepts/poster',
    summary: '코발트 블루와 레몬색, 넓은 대문자',
    motion: '기울어진 영상 창, 흐르는 띠, 회전 배지',
    reference: '',
  },
  {
    id: 'system',
    letter: 'E',
    name: 'System',
    href: '/concepts/system',
    summary: '색 번짐 배경, 플랫폼 화면, 카드 그리드',
    motion: '배경 색이 천천히 움직임',
    reference: '솔루션 기업 (Stripe, Linear, Vercel 계열)',
  },
  {
    id: 'studio',
    letter: 'F',
    name: 'Studio',
    href: '/concepts/studio',
    summary: '초대형 세리프, 컬러 타일 모자이크, 문장 속 사진',
    motion: '타일이 차례로 등장, 사진 띠',
    reference: '디자인 스튜디오 (Pentagram, Collins, Locomotive 계열)',
  },
  {
    id: 'field',
    letter: 'G',
    name: 'Field',
    href: '/concepts/field',
    summary: '검정, 호박색, 기술적인 화면',
    motion: '흩어진 점들이 정렬되는 실시간 3D',
    reference: '크리에이티브 테크 에이전시 (AKQA, Media.Monks, Active Theory 계열)',
  },
] as const;

export type ConceptId = (typeof CONCEPTS)[number]['id'];
