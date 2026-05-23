# 짐싸기

여행 조건에 맞는 짐 목록을 추천하고 체크하는 스마트 여행 체크리스트 웹앱입니다.

## 로컬 실행

```bash
npm install
cp .env.example .env.local   # OpenWeather API 키 입력
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

## 환경 변수

| 변수 | 설명 |
|------|------|
| `NEXT_PUBLIC_OPENWEATHER_API_KEY` | [OpenWeatherMap](https://openweathermap.org/api) API 키 (날씨·복장 추천) |

## GitHub Pages 배포

1. GitHub 저장소 **Settings → Pages → Build and deployment** 에서 Source를 **GitHub Actions** 로 설정합니다.
2. **Settings → Secrets and variables → Actions** 에 `NEXT_PUBLIC_OPENWEATHER_API_KEY` 시크릿을 추가합니다.
3. `main` 브랜치에 push 하면 자동 배포됩니다.

배포 URL: `https://<사용자명>.github.io/<저장소이름>/`

## 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run icons:split` | 스프라이트 아이콘 분할·처리 |
