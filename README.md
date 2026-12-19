# B&F (gbnf.kr)

**B&F** 회사 웹사이트. 영어 전용입니다.
메시지: *AI assists. Data decides.*

## 구조

```
app/
├── [locale]/
│   ├── page.tsx              # 홈 (히어로 모션 + Front/Back + 방법론 + 스튜디오)
│   ├── services/             # 서비스 목록, [slug] 상세 (Front 3개, Back 4개)
│   ├── platform/             # 고객용 플랫폼 소개 (개발 중)
│   ├── data-science/         # 측정 기준 6가지, 용어 정의, 참고 문헌
│   ├── about/                # 스튜디오 소개
│   ├── contact/              # 문의 폼
│   └── layout.tsx
├── api/contact/route.ts      # 문의 접수 (Resend 메일 + 선택적으로 Supabase 저장)
├── globals.css               # 전체 스타일
├── robots.ts, sitemap.ts
components/site/              # Header, Footer, ContactForm, Arrow
i18n/messages/en.json         # 모든 문구
lib/site.ts                   # 회사 정보, 서비스 목록
lib/references.ts             # 방법론 페이지 참고 문헌
public/media/                 # 스튜디오 사진
supabase/leads.sql            # 문의 저장 테이블 (선택)
```

## 디자인 시안 (임시)

`/concepts/film`, `/concepts/lab`, `/concepts/poster`, `/concepts/system`, `/concepts/studio`,
`/concepts/field` 는 홈 디자인을 비교하기 위한 미리보기 페이지입니다. 검색엔진에 노출되지 않으며,
시안이 정해지면 `app/[locale]/concepts` 와 `components/concepts` 를 지웁니다.

## 실행

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

```bash
npm run build
```

## 문의 폼이 동작하려면

문의는 두 경로 중 하나라도 성공하면 접수된 것으로 처리합니다. 둘 다 실패하면
방문자에게 같은 내용을 이메일로 보낼 수 있는 링크를 보여줍니다.

1. **메일 (Resend)** — Vercel 환경변수 `RESEND_API_KEY` 가 있어야 하고,
   Resend 대시보드에서 `gbnf.kr` 도메인이 Verified 상태여야 합니다.
   발신·수신 주소는 `lib/resend.ts` 에 `info@gbnf.kr` 로 고정되어 있습니다.
2. **저장 (Supabase, 선택)** — `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` 를 넣고
   `supabase/leads.sql` 을 한 번 실행하면 문의가 `leads` 테이블에 남습니다.

실패 원인은 Vercel 로그에서 `[contact]` 로 검색하면 나옵니다.

## 문구와 수치에 대한 원칙

사이트의 헤드라인이 "Data decides" 이므로, 확인되지 않은 수치·사례·연혁은 넣지 않습니다.
히어로의 막대그래프는 그래픽이며 실제 성과 수치가 아닙니다.

## 기술

Next.js 15 (App Router) · TypeScript · next-intl · Resend · Vercel

© 2026 B&F Inc.
