/**
 * 청첩장 콘텐츠 상수. 수정 시 여기만 바꾸면 됨.
 * 빈 문자열이면 해당 블록은 미노출.
 */
const BASE_URL = import.meta.env.BASE_URL || '/'

export const content = {
  // 메인 문구
  mainHeading: '저희 두 사람의 결혼을 소중한 분들께 알리며,\n그 자리에 함께해 주시면 감사하겠습니다.',
  coupleNames: '이승준 · 한지완',

  // 예식
  date: '2027년 2월 13일 토요일',
  time: '오후 2시',
  venueName: '북서울꿈의숲 창녕위궁재사',
  address: '서울특별시 강북구 월계로 173',

  // 지도 링크 (장소 확정 후 실제 URL로 교체)
  kakaoMapUrl: 'https://map.kakao.com/?q=북서울꿈의숲+창녕위궁재사',
  naverMapUrl: 'https://map.naver.com/v5/search/북서울꿈의숲%20창녕위궁재사',

  // 혼주
  groomParents: { label: '신랑 측', father: '이재룡', mother: '김향선' },
  brideParents: { label: '신부 측', father: '한만성', mother: '김선희' },

  // 연락처
  groom: { name: '이승준', tel: '010-3249-1707', telRaw: '01032491707' },
  bride: { name: '한지완', tel: '010-5844-0531', telRaw: '01058440531' },

  // 선택 항목 (비우면 해당 블록 미노출)
  pyeroenNote: '예식 직후 같은 장소에서 피로연이 이어집니다.',
  parkingNote: '',
  accountNote: '',
  rsvpUrl: '',
}

export const images = {
  hero: `${BASE_URL}images/hero.jpg`,
  image1: `${BASE_URL}images/image1.png`,
  image2: `${BASE_URL}images/image2.png`,
}

/** 라이트박스에서 넘기기 순서 (hero, image1, image2) */
export const galleryImages = [images.hero, images.image1, images.image2]
