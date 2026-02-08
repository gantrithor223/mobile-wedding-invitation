# 모바일 청첩장 (모청)

이승준 · 한지완 결혼합니다. Vite + React로 만든 모바일 청첩장이며, GitHub Pages로 배포합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

## 배포 (GitHub Pages)

1. 이 저장소를 GitHub에 push합니다.
2. 저장소 **Settings → Pages → Build and deployment** 에서 Source를 **GitHub Actions** 로 선택합니다.
3. `main` 브랜치에 push하면 자동으로 빌드·배포됩니다.
4. 배포 URL: `https://<your-username>.github.io/모청/`

## 이미지 설정

- 대표 이미지는 `public/images/hero.jpg` 에 두면 됩니다.
- 현재 레포의 `KakaoTalk_20260208_213131235.jpg` 를 **복사**해서 `public/images/hero.jpg` 로 저장해 주세요.
  - Windows: `copy KakaoTalk_20260208_213131235.jpg public\images\hero.jpg`
  - macOS/Linux: `cp KakaoTalk_20260208_213131235.jpg public/images/hero.jpg`
- 나중에 다른 사진으로 바꿀 때는 같은 파일명(`hero.jpg`)으로 교체만 하면 됩니다.

## 콘텐츠 수정

`src/content.js` 에서 날짜, 장소, 연락처, 혼주, 피로연·주차·계좌 문구 등을 수정할 수 있습니다. 빈 문자열이면 해당 블록은 표시되지 않습니다.

## Giscus (축하 댓글) 설정

1. GitHub 저장소가 **Public** 이어야 합니다.
2. 저장소 **Settings → General → Features** 에서 **Discussions** 를 켭니다.
3. [giscus.app](https://giscus.app) 에 접속해 저장소를 연결한 뒤, 안내에 따라 **Repository ID**, **Category**, **Category ID** 등을 확인합니다.
4. `src/Giscus.jsx` 의 `GISCUS_CONFIG` 객체에 위에서 확인한 값을 넣습니다.
   - `repo`: 예) `'your-username/모청'`
   - `repoId`, `category`, `categoryId`: giscus.app에서 복사

설정 후 빌드·배포하면 축하 메시지 영역에 댓글이 표시됩니다.

## 공유 미리보기 (OG 이미지)

카카오톡 등으로 링크 공유 시 미리보기 이미지를 쓰려면, 배포 후 `index.html` 의 `og:image` content를 **절대 URL**로 바꿉니다.

- 예: `https://<your-username>.github.io/모청/images/hero.jpg`

## 저장소 이름 변경 시

`vite.config.js` 의 `base: '/모청/'` 를 새 저장소 이름에 맞게 수정한 뒤 다시 빌드·배포하면 됩니다.
