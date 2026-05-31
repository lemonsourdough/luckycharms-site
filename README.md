# Lucky Charms — Final Complete Package ✨

About 페이지 + 새 카피 + 새 섹션(Impact/IP/Recognition) + 어드민 수정 기능까지
모두 포함된 완성판입니다.

## 📁 파일 목록 (10개)

| 파일 | 역할 |
|------|------|
| index.html | 홈 (새 카피 + 5개 새 섹션) |
| about.html | About 페이지 (회사 소개) |
| portfolio.html | 포트폴리오 |
| blog.html | 블로그 |
| admin.html | 어드민 (Edit 버튼 추가) |
| styles.css | 기본 디자인 |
| about.css | About + 신규 섹션 디자인 |
| script.js | 사이트 동작 (수정 기능 포함) |
| seed-data.js | 김규린 필모 31개 자동 입력 |
| supabase-config.js | DB 연결 (이미 본인 정보 들어있음) |

## ✨ 이번 버전의 새로운 점

### 1. 새 카피 (영문 + 한글 혼합)
- 너무 캐주얼하지 않은 세련된 톤
- 영문 키워드 + 한국어 본문
- 협력사·파트너사가 보기 좋은 프로페셔널 느낌

### 2. 홈에 5개 새 섹션 추가
- **By the numbers** — 12+ years / 30+ projects / 20,000+ audience
- **Our IP** — Project DOSAN / K-Musical / Callboard (검정 배경 강조)
- **Recognition** — 임팩트 있는 6가지 모먼트 타임라인
- **Partners** 강화 — "함께 만든 곳들"
- **Contact 강화** — 4가지 협업 카테고리 + 연락처

### 3. About 페이지 신규
- Who we are (회사 정보 카드)
- Vision & Mission (검정 시네마틱 밴드)
- What we do (3카드)
- Founder (김규린 솔로)
- Areas of work (4 영역)
- Partners (Main 3 + 로고 wall)
- Team (4명)
- Future plan (3카드)

### 4. 어드민 Edit 기능 추가 ⭐
- 등록한 항목 옆 **Edit** 버튼
- 클릭하면 폼이 자동으로 채워짐
- **Update** 버튼으로 수정 완료
- **Cancel edit** 버튼으로 취소

### 5. 자동 시드 데이터
- 어드민 첫 로그인 시 자동으로:
  - 김규린 필모 31개
  - 블로그 샘플 글 3개
  - 메인 파트너 4개
- 이미 있으면 건너뜀 (안전)

## 🚀 배포 단계

### 1) 옛날 GitHub 저장소 삭제
- https://github.com/lemonsourdough/luckycharms/settings
- 맨 아래 Danger Zone → Delete this repository

### 2) 새 GitHub 저장소
- https://github.com/new
- 이름: `luckycharms-site` (옛날과 다르게)
- Private + 체크박스 다 끄기 → Create

### 3) 파일 업로드
- "uploading an existing file"
- 이 zip의 10개 파일 모두 드래그앤드롭
- Commit changes

### 4) Vercel 배포
**옛날 Vercel 프로젝트도 삭제:**
- Vercel → 옛날 luckycharms → Settings → Delete Project

**새로 배포:**
- Vercel → Add New → Project → 새 GitHub Import → Deploy

### 5) 어드민 로그인
- 본인사이트/admin.html
- Supabase에 등록한 이메일·비밀번호로 로그인
- 첫 로그인 시 자동으로 시드 데이터 들어감

## 🛠 어드민에서 가능한 작업
- 포트폴리오 작품 추가 / **수정** / 삭제
- 블로그 글 추가 / **수정** / 삭제
- 파트너사 추가 / **수정** / 삭제

페이지 본문(카피, 헤드라인)은 HTML 파일에서 직접 수정해야 합니다.

## 💡 자주 묻는 질문

**Q. 사이트가 옛날 데이터를 보여줘요**
→ Vercel Deployments에서 최신 배포가 Ready 상태인지 확인.
   브라우저에서 `Cmd + Shift + R` 강력 새로고침.

**Q. Supabase 시드가 자동 안 들어가요**
→ Supabase의 RLS 정책이 설정되어 있는지 확인.
   Authentication → Users에서 사용자가 Confirmed at 값이 있는지 확인.

**Q. About 페이지에 사진 추가하고 싶어요**
→ about.html을 열어서 적절한 위치에 `<img src="...">` 추가.
