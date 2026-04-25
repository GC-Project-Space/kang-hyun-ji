---
name: Swiss Grid
description: 엄격한 그리드와 거대한 활자, 빨강·검정 블록 기반의 International Typographic Style.
colors:
  background: "#FFFFFF"
  surface: "#FFFFFF"
  surface-grid: "#F4F4F4"
  ink: "#000000"
  ink-muted: "#5A5A5A"
  ink-subtle: "#9C9C9C"
  rule: "#000000"
  rule-light: "#E0E0E0"
  primary: "#E30613"
  on-primary: "#FFFFFF"
  yellow: "#FFCC00"
  blue: "#0040A0"
  number-marker: "#E30613"
typography:
  display-xxl:
    fontFamily: "Inter Tight, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 144px
    fontWeight: "800"
    lineHeight: 132px
    letterSpacing: -0.04em
  display-xl:
    fontFamily: "Inter Tight, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 96px
    fontWeight: "700"
    lineHeight: 92px
    letterSpacing: -0.035em
  headline-lg:
    fontFamily: "Inter Tight, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 48px
    fontWeight: "700"
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Inter Tight, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 22px
    fontWeight: "700"
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  body-md:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 20px
  caption:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 11px
    fontWeight: "500"
    lineHeight: 14px
    letterSpacing: 0.02em
  number-marker:
    fontFamily: "Inter Tight, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 14px
    fontWeight: "700"
    lineHeight: 14px
rounded:
  none: 0px
  DEFAULT: 0px
spacing:
  unit: 8px
  gutter: 24px
  column: 12
  baseline: 8px
  container-padding: 32px
  page-max-width: 1280px
elevation:
  none: "none"
components:
  hero-poster:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    typography: "{typography.display-xxl}"
    padding: 0
  number-marker:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.number-marker}"
    width: 24px
    height: 24px
    display: inline-flex
  block-red:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: 32px
  block-black:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.background}"
    padding: 32px
  block-yellow:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    padding: 32px
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.background}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    height: 48px
    padding: 0 24px
    fontWeight: "700"
    letterSpacing: 0.02em
    textTransform: uppercase
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    height: 48px
    padding: 0 24px
    border: "2px solid {colors.ink}"
    fontWeight: "700"
    textTransform: uppercase
  rule-thin:
    height: 1px
    backgroundColor: "{colors.ink}"
  rule-thick:
    height: 4px
    backgroundColor: "{colors.ink}"
---

## Overview

Swiss Grid는 1950~60년대 스위스 국제 타이포그래피 양식(International Typographic Style)의 정수를 압축한 시스템이다. 거대한 sans-serif 활자, 흰 종이, 빨강·검정 블록, 12 column 베이스라인 그리드. Müller-Brockmann, Pentagram, Helvetica Now에서 검증된 언어.

해커톤 맥락에서의 장점: (1) 데이터·통계·리포트 화면이 **편집 디자인 수준의 권위**를 즉시 획득, (2) 색이 3색뿐(빨강·검정·노랑)이라 일관성 무너지기 어려움. 단점은 친밀감·재미가 거의 없어 소비자 앱엔 차가워 보인다.

## Colors

- **3색만 사용**: `ink`(검정), `primary`(빨강 `#E30613`), `yellow`(`#FFCC00`). 이외는 그레이스케일.
- 배경은 항상 순백. 회색은 `surface-grid` 한 톤만 (그리드 시각화용).
- 빨강은 **숫자 마커·강조 단어 한 단어**에만. 면적으로 칠하면 강해서 카드 1개에만.
- 노랑은 **블록 배경**으로만. 텍스트 색으로 사용 금지(가독성).

## Typography

- **Inter Tight**(Helvetica Neue 대용). 디스플레이는 weight 700~800, 본문은 400.
- 디스플레이는 **120px+ 거대하게**. 거대한 활자가 시스템 정체성의 70%.
- letterSpacing은 디스플레이만 `-0.035em` 조이고, 본문은 0.
- 대문자는 caption·라벨에만 (자간 0.02em). 본문 대문자는 절대 금지.
- 숫자는 **마커**(빨강 작은 사각형 + 흰색 숫자)로 항상 표시.

## Layout

- **12 column 그리드** 필수. 컬럼 사이 24px gutter.
- 페이지 최대폭 1280px. 좌우 패딩 32px.
- **8px 베이스라인 그리드** — 모든 수직 간격은 8의 배수.
- 큰 빈 공간 사용 — 1/4은 여백, 1/2은 활자, 1/4은 컬러 블록 정도가 황금비.
- 헤드라인은 컬럼을 **건너뛰며** 배치(asymmetric balance) — 중앙 정렬은 가벼워 보이므로 피함.

## Elevation & Depth

- **그림자 없음**. 완전 평면.
- 깊이는 **컬러 블록 면적**과 **활자 크기 대비**로만 표현.
- 카드 보더 없음. 컬럼 디바이더(1px 검정)로만 구역 구분.

## Shapes

- **모든 코너 0px**. 직각이 시스템 정체성.
- 원형은 **숫자 마커, 도트 표시**에만 (이외 사각형).
- 이미지 비율은 1:1, 4:3, 16:9 셋 중 하나만.

## Components

| 컴포넌트 | 용도 | 핵심 규칙 |
|---------|------|----------|
| `hero-poster` | 메인 헤더 | 144px 활자, 1~2단어 강조 |
| `number-marker` | 섹션 번호 | 24×24 빨강 사각형 + 흰 숫자 |
| `block-red` / `block-black` / `block-yellow` | 컬러 블록 | 32px 패딩, 0px 라운드 |
| `rule-thin` / `rule-thick` | 디바이더 | 1px / 4px 검정 |
| `button-primary` | CTA | 검정 배경 + 흰 대문자 |
| `caption` | 메타데이터 | 11/14, 대문자 0.02em 자간 |

## Do's and Don'ts

- Do: 헤드라인을 **페이지 폭 최대까지** 키워라. 96~144px가 정상 범위.
- Do: 섹션마다 **빨강 숫자 마커**(`01 · 02 · 03`)로 순서 표시 — 한 번에 정체성.
- Do: 4px 두꺼운 검정 룰로 헤더와 본문 구분 — 신문 마스트헤드 인상.
- Don't: 그라디언트·그림자·라운드 코너 모두 금지. 평면 직각이 핵심.
- Don't: 빨강을 면적으로 두 번 이상 칠하지 말 것. 한 화면에 빨강 블록 1개만.
- Don't: 중앙 정렬 헤드라인 금지. 항상 좌측 정렬 또는 컬럼 시프트(2/12, 5/12 같은 비대칭).
