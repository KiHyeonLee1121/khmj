# Architecture

## Overview

이 앱은 두 명만 사용하는 폐쇄형 커플 PWA입니다. 대규모 인증, 권한, 결제, 검색 기능은 제외하고 Firestore 실시간 동기화와 로컬 저장 복원을 우선합니다.

## Frontend

- `src/app`: 앱 진입점과 가벼운 라우팅 상태
- `src/pages`: 화면 단위 컴포넌트
- `src/components`: 재사용 UI
- `src/services`: Firebase, Firestore, localStorage 접근
- `src/hooks`: 현재 사용자, 테마, 로컬 저장 훅
- `src/types`: Firestore 데이터 모델 타입
- `src/styles`: 전역 스타일, 테마 변수, 애니메이션

## Data Flow

1. 앱 시작 시 `localStorage`의 `khmj.session`을 읽어 사용자와 테마를 즉시 복원합니다.
2. Firebase 환경 변수가 있으면 Firestore 리스너가 최신 상태로 보정합니다.
3. Firebase 환경 변수가 없으면 같은 서비스 API가 localStorage fallback으로 동작해 화면 개발을 계속할 수 있습니다.
4. 테마는 CSS variables로 반영되어 화면 전체에 즉시 적용됩니다.

## Initial Setup

1. 사용자 선택: `kihyun` 또는 `minju`
2. 본인 확인: 생년월일, 사귄 날짜, 상대방 생일
3. Accept 저장: `coupleSpace/main/setup/acceptStatus`
4. 공동 테마 투표: `coupleSpace/main/setup/themeVotes`
5. 두 명이 같은 테마를 선택하면 `coupleSpace/main/settings/currentTheme`에 저장

## PWA

- `public/manifest.webmanifest`: 설치형 앱 메타데이터
- `public/service-worker.js`: 앱 셸 캐시, offline fallback, push 이벤트 구조
- `public/icon.svg`: 앱 아이콘

## Firebase Cost Notes

- 메시지와 보관함은 필요한 컬렉션만 실시간 구독합니다.
- 이미지/영상 중심 앱이 아니므로 Storage 사용은 사진 아카이브 구현 시 썸네일 중심으로 제한합니다.
- 두 명 전용 앱이므로 복잡한 사용자 컬렉션과 대규모 색인은 만들지 않습니다.
