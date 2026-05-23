# 짐싸기

여행 유형·일정·목적지·동행 정보를 입력하면, 날씨와 계절에 맞는 **짐 목록을 추천**하고 하나씩 체크할 수 있는 스마트 여행 체크리스트 웹앱입니다.

- **Next.js App Router** + **Vercel** 배포 기준
- OpenWeather API는 **서버 Route Handler** (`/api/weather`)에서만 호출합니다
- API 오류 시 **계절 수동 선택** fallback으로 체크리스트를 계속 만들 수 있습니다

**GitHub 저장소:** [https://github.com/jeongho3041/dd](https://github.com/jeongho3041/dd)

---

## 로컬 실행

```bash
npm install
cp .env.local.example .env.local   # Windows: copy .env.local.example .env.local
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

프로덕션 빌드 확인:

```bash
npm run build
npm start
```

---

## 환경 변수 (.env.local)

`.env.local.example`을 복사해 `.env.local`을 만든 뒤, 아래 값을 채웁니다.

| 변수 | 필수 | 설명 |
|------|------|------|
| `OPENWEATHER_API_KEY` | ✅ | [OpenWeatherMap](https://openweathermap.org/api) API 키 (날씨·복장 추천) |
| `PUBLIC_DATA_SERVICE_KEY` | 선택 | 공공데이터포털 키 (현재 앱 로직에서는 미사용, 확장용) |

예시:

```env
OPENWEATHER_API_KEY=여기에_발급받은_키
PUBLIC_DATA_SERVICE_KEY=
```

> **주의:** `.env.local`과 실제 API 키는 **절대 GitHub에 커밋하지 마세요.**  
> `.gitignore`에 `.env.local`, `.env*.local`이 포함되어 있습니다.

---

## Vercel 배포

1. [Vercel](https://vercel.com)에 로그인합니다.
2. **Add New Project** → GitHub에서 `jeongho3041/dd` 저장소를 **Import** 합니다.
3. Framework Preset이 **Next.js**로 잡히는지 확인합니다 (기본값 그대로 사용).
4. **Environment Variables**에 아래를 등록합니다.

   | Name | Value |
   |------|--------|
   | `OPENWEATHER_API_KEY` | OpenWeather에서 발급한 키 |
   | `PUBLIC_DATA_SERVICE_KEY` | (선택) 공공데이터 키 |

5. **Deploy**를 클릭합니다.
6. 배포가 끝나면 Vercel이 준 URL에서 앱을 확인합니다.

로컬과 동일하게, 키 없이 배포하면 날씨 API는 실패하고 **계절 수동 선택** 화면이 나타납니다.

---

## 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint |
| `npm run icons:split` | 스프라이트 아이콘 분할·처리 |

---

## GitHub Pages (참고)

`main` 브랜치 push 시 GitHub Actions로 정적 사이트를 배포할 수 있습니다.  
정적 배포(`output: export`)에서는 **서버 API Route가 동작하지 않아** OpenWeather 연동이 되지 않습니다. 날씨 API를 쓰려면 **Vercel 배포를 권장**합니다.

---

## Vercel 배포 전 체크리스트

- [ ] 변경 사항을 GitHub(`jeongho3041/dd`)에 **push** 완료
- [ ] Vercel에서 해당 **repository import** 완료
- [ ] Vercel **Environment Variables**에 `OPENWEATHER_API_KEY` (필수) 등록
- [ ] (선택) `PUBLIC_DATA_SERVICE_KEY` 등록
- [ ] **Deploy** 클릭 후 빌드 성공 확인
- [ ] 배포 URL에서 **설정 마법사** → 목적지 입력 → **날씨·복장 불러오기** 동작 확인
- [ ] **일별 날씨 목록·날씨 카드**가 체크리스트에 반영되는지 확인
- [ ] API 키를 빼거나 잘못 넣었을 때 **계절 수동 선택 fallback** 이 뜨는지 확인

---

## 보안 안내

- API 키는 **Vercel Environment Variables** 또는 로컬 `.env.local`에만 두세요.
- `NEXT_PUBLIC_` 접두사가 붙은 변수는 브라우저에 노출됩니다. 이 프로젝트의 OpenWeather 키는 서버 전용(`OPENWEATHER_API_KEY`)입니다.
- GitHub Issues, README, 스크린샷에 키가 노출되지 않았는지 배포 전에 한 번 더 확인하세요.
