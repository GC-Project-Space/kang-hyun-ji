# Hackathon Design Systems

해커톤 당일 바로 꺼내서 쓸 수 있게 세팅한 4개 디자인 시스템. 각 폴더에 **`DESIGN.md`**(에이전트에게 전달할 스펙)와 **`preview.html`**(시각 확인용 단일 파일)이 한 세트로 들어 있다. 포맷은 [`google-labs-code/design.md`](https://github.com/google-labs-code/design.md) 스펙을 따른다 — YAML front matter에 토큰, 본문에 적용 규칙.

## 한 줄 선택 가이드

| 프리셋 | 톤 | 가장 잘 맞는 경우 | 미리보기 |
|--------|------|------------------|----------|
| [`minimal`](./minimal/DESIGN.md) | 라이트 · 중립 · 에어리 | 생산성 툴, 대시보드, 어떤 브랜드 컬러와도 충돌 없이 깔끔하게 | [preview.html](./minimal/preview.html) |
| [`brutal`](./brutal/DESIGN.md) | 라이트 · 원색 · 하드 섀도우 | 시선 강탈이 목표인 랜딩/피치 데모, 카메라 노출 많은 현장 | [preview.html](./brutal/preview.html) |
| [`glass`](./glass/DESIGN.md) | 다크 · 오로라 · 글래스 | AI 툴, 뮤직/영상, 프리미엄 인상이 필요한 서비스 | [preview.html](./glass/preview.html) |
| [`editorial`](./editorial/DESIGN.md) | 라이트 · 세리프 · 페이퍼 | 뉴스레터, 롱폼 리더, AI 요약/검색 콘텐츠 프로젝트 | [preview.html](./editorial/preview.html) |

## 사용법 (해커톤 시나리오)

1. 아이디어가 정해지면 위 표에서 프리셋 1개 선택.
2. 해당 폴더의 `DESIGN.md` 를 AI 에이전트(Claude / Cursor / Codex 등)에게 전달.
   ```
   "이 DESIGN.md 토큰에 맞춰 로그인 페이지를 만들어줘"
   ```
3. 에이전트는 YAML 토큰을 읽어 Tailwind 변수 · CSS custom properties · Figma 토큰으로 변환 가능.
4. `preview.html`을 브라우저로 열어 팀원과 분위기 공유.
   ```bash
   open design-systems/glass/preview.html
   ```

## 각 프리셋의 정체성

### Minimal
Vercel/Linear 계열. **"여백이 말하게 두는"** 시스템. 한 페이지 primary 버튼 1개, accent 1 용도 제한. 해커톤에서 **"깔끔한데 평범하지 않은"** 인상을 주고 싶을 때 기본 선택지.

### Brutal
네오 브루탈리즘. 검정 3px 테두리 + 하드 섀도우 + 원색 블록. **카메라에 가장 잘 잡히는** 대비 구성. 단, 오래 보기 피곤하므로 정보 밀도 높은 화면엔 비적합.

### Glass
오로라 그라디언트 다크 베이스 + 반투명 글래스 패널. **프리미엄 인상**과 빈 공간 연출이 동시에 필요할 때. 프로젝터 감마에 민감하므로 시연 환경 사전 확인 권장.

### Editorial
Fraunces 세리프 + 크림 페이퍼 + 저널 레드. **읽는 경험**이 제품 핵심일 때. 대시보드·툴형 UI에는 무겁고 CTA 전환율에 불리할 수 있음.

## 구조

```
design-systems/
├── README.md              ← 이 문서
├── minimal/
│   ├── DESIGN.md          ← YAML 토큰 + 적용 규칙
│   └── preview.html       ← 단일 파일 미리보기
├── brutal/
│   ├── DESIGN.md
│   └── preview.html
├── glass/
│   ├── DESIGN.md
│   └── preview.html
└── editorial/
    ├── DESIGN.md
    └── preview.html
```

각 `DESIGN.md`는 다음 8개 섹션을 동일 순서로 갖는다: `Overview → Colors → Typography → Layout → Elevation & Depth → Shapes → Components → Do's and Don'ts`. 토큰 참조 문법은 `{path.to.token}`.

## 고칠 때

- **토큰만 수정하고 싶다** → `DESIGN.md`의 front matter만 편집. 본문 규칙은 그대로 둬도 문제 없음.
- **규칙을 새로 쓰고 싶다** → 본문 섹션 수정. 순서는 유지할 것.
- **새 프리셋 추가** → 빈 폴더 만들고 기존 `DESIGN.md` 복사 후 YAML만 치환. preview는 CSS 변수만 교체하면 재활용 가능.

## 참고

- 포맷 스펙: https://github.com/google-labs-code/design.md
- 이 프로젝트의 에이전트 스킬: `npx skills list`
