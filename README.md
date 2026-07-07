# khmj

기현과 민주, 딱 두 명만 사용하는 개인용 커플 PWA 웹앱입니다.

이 앱은 일반 사용자 대상 서비스가 아니라 특정 두 사람만 사용하는 폐쇄형 공간입니다. 카카오톡처럼 대화를 대체하는 메신저가 아니라, 둘 사이에서 흘러가는 목표, 계획, 일정, 약속, 취향, 데이트 아이디어를 정리하고 함께 관리하는 커플 전용 공간을 목표로 합니다.

## 핵심 방향

```txt
카톡에서 흘러가는 대화들을
목표, 계획, 일정, 약속, 취향, 데이트 아이디어로 정리해주는
기현-민주 전용 커플 공간
```

- 사용자는 기현과 민주 두 명뿐입니다.
- 대규모 사용자 대응은 목표가 아닙니다.
- iPhone Safari에서 홈 화면에 추가해 앱처럼 실행하는 PWA입니다.
- Firebase 기반 실시간 동기화를 사용합니다.
- 이미지/영상 중심이 아니라 텍스트, 체크리스트, 일정, 테마 중심의 가벼운 앱입니다.
- Firebase 무료 사용량 안에서 운영 가능하도록 단순하고 낭비 적은 구조를 지향합니다.
- 주민등록번호, 구체적인 주소 같은 민감정보는 입력하거나 저장하지 않습니다.

## 기술 스택

- Frontend: React + TypeScript + Vite
- Backend/DB: Firebase
- Database: Firestore
- Storage: Firebase Storage 연결 준비
- Auth: 고정 사용자 선택 + 간단한 본인 확인 방식
- Notification: Web Push / Firebase Cloud Messaging 구조 준비
- Local Persistence: localStorage
- 배포 방식: PWA, Firebase Hosting 우선 고려

## 사용자 흐름

1. 사용자 선택
   - `기현`, `민주` 중 본인을 선택합니다.

2. 본인 확인
   - 본인 생년월일, 사귄 날짜, 상대방 생일을 입력합니다.
   - 입력값은 `src/data/users.ts`에 정의된 값과 비교합니다.
   - 주민등록번호나 주소는 받지 않습니다.

3. Accept 대기
   - 각 사용자가 Accept했는지 실시간으로 확인합니다.
   - 두 명 모두 Accept하면 다음 단계로 이동합니다.

4. 초기 공동 테마 선택
   - 기현과 민주가 각각 원하는 테마를 고릅니다.
   - 둘 다 같은 테마를 선택하면 해당 테마가 확정됩니다.
   - 확정된 테마는 Firestore와 localStorage에 저장됩니다.

5. 메인 대시보드
   - 채팅, 같이 할 것 보관함, 사진 아카이브, 목표, 캘린더, 랜덤 뽑기, 테마 설정으로 이동합니다.

## 현재 구현 범위

### MVP 구현됨

- PWA 기본 구조
- Firebase 연결 코드
- Firestore 데이터 모델 타입
- localStorage 기반 자동 복원
- 사용자 선택 화면
- 본인 확인 입력 화면
- Accept 대기 화면
- 초기 공동 테마 선택 화면
- 테마 투표 및 적용 시스템
- 메인 대시보드
- 간단 채팅 MVP
- 같이 할 것 보관함 MVP
- 인앱 뒤로가기 버튼
- Firebase 미설정 상태에서 localStorage fallback 동작

### 확장 준비됨

- 사진 아카이브
- 목표와 체크리스트
- 약속 및 일정 캘린더
- 오늘 뭐할지 랜덤 뽑기
- Web Push 알림 구조

## 주요 기능

### 간단 채팅

카카오톡을 대체하는 복잡한 채팅이 아니라, 앱 안에서 간단한 텍스트 메시지와 링크를 남기는 용도입니다.

- 텍스트 메시지 전송
- 보낸 사람 구분
- 시간 표시
- 테마에 맞는 말풍선
- Firestore 실시간 리스너 또는 localStorage fallback

### 같이 하고 싶은 것 보관함

둘이 같이 보고, 듣고, 하고, 먹고, 가고 싶은 것들을 저장합니다.

카테고리:

- 영화
- 웹툰
- 음악
- 게임
- 장소
- 음식
- 데이트
- 기타

상태:

- 하고 싶음
- 예정됨
- 진행 중
- 완료

### 테마 시스템

이 앱의 핵심 감성 기능입니다.

- 초기 공동 테마 선택
- 테마 변경 가능
- 두 사람이 같은 테마에 동의하면 적용
- CSS variables 기반 전체 UI 반영
- 카드, 버튼, 채팅 말풍선, 캘린더 색상에 테마 적용

기본 제공 테마:

- 기본 화이트
- 블랙 하트
- 밤하늘
- 핑크 베이지
- 영화관
- 게임룸

### 사진 아카이브

둘의 추억 사진을 저장하기 위한 기능입니다. 현재는 확장 지점과 타입, 서비스 구조를 먼저 마련했습니다.

향후 구현 방향:

- 사진 업로드
- 제목, 메모, 날짜 입력
- 업로드한 사람 표시
- 썸네일 중심 저장
- 이미지 압축
- 대용량 원본 저장 제한

### 목표

둘이 함께 목표를 만들고 체크하는 기능입니다. 현재는 타입과 컬렉션 경로를 준비했습니다.

향후 구현 방향:

- 목표 생성
- 기간 설정
- 체크리스트 생성
- 오늘 완료 여부
- 누가 체크했는지 표시
- 진행률 표시
- 날짜별 기록 저장

### 캘린더

약속, 일정, 기념일을 관리하기 위한 기능입니다. 현재는 기본 화면과 타입을 준비했습니다.

향후 구현 방향:

- 일정 추가
- 날짜/시간 선택
- 제목, 장소, 메모 입력
- 등록자 표시
- 월간 캘린더 보기
- 오늘/이번 주 일정 요약

### 랜덤 뽑기

같이 할 것 보관함에 저장된 항목 중 하나를 랜덤으로 뽑습니다.

- 보관함 데이터 재사용
- 완료되지 않은 항목 중 랜덤 선택
- 결과 카드 표시
- 향후 결과를 `예정됨` 상태로 바꾸는 흐름 추가 가능

## 프로젝트 구조

```txt
src
 ├── app
 │    ├── App.tsx
 │    └── router.tsx
 ├── pages
 │    ├── UserSelectPage.tsx
 │    ├── IdentityCheckPage.tsx
 │    ├── AcceptWaitingPage.tsx
 │    ├── ThemeVotePage.tsx
 │    ├── MainDashboardPage.tsx
 │    ├── ChatPage.tsx
 │    ├── SharedItemsPage.tsx
 │    ├── PhotoArchivePage.tsx
 │    ├── GoalsPage.tsx
 │    ├── CalendarPage.tsx
 │    ├── RandomPickerPage.tsx
 │    └── ThemeSettingsPage.tsx
 ├── components
 ├── services
 ├── hooks
 ├── types
 ├── data
 └── styles
```

## Firebase 데이터 구조

자세한 데이터 모델은 `docs/api-spec.md`에 정리되어 있습니다.

요약:

```txt
coupleSpace
  └── main
       ├── setup
       │    ├── acceptStatus
       │    ├── themeVotes
       │    └── initialSetupCompleted
       ├── settings
       │    └── currentTheme
       ├── messages
       ├── sharedItems
       ├── photoArchive
       ├── goals
       └── calendarEvents
```

## 로컬 저장

앱 실행 시 localStorage 값을 먼저 읽어 빠르게 상태를 복원합니다.

저장되는 값:

```ts
{
  selectedUser: "kihyun" | "minju" | null;
  coupleId: "main";
  initialSetupCompleted: boolean;
  currentThemeId: string;
  accepted: boolean;
  pushPermissionStatus: NotificationPermission | "unsupported";
  lastOpenedAt: string;
}
```

Firebase 환경 변수가 없을 때도 localStorage fallback으로 주요 화면을 확인할 수 있습니다.

## PWA

PWA 관련 파일:

- `public/manifest.webmanifest`
- `public/service-worker.js`
- `public/icon.svg`

지원 목표:

- iPhone Safari 홈 화면 추가
- standalone display mode
- 앱 아이콘
- offline fallback
- Web Push 이벤트 구조

## 실행

```bash
npm install
npm run dev
```

기본 접속 주소:

```txt
http://localhost:5173
```

## 빌드

```bash
npm run build
```

## Firebase 연결

`.env.example`을 참고해 `.env` 파일을 만들고 Firebase 웹앱 설정값을 채웁니다.

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Firebase를 연결하지 않아도 개발 중 화면 확인은 localStorage fallback으로 가능합니다.

## 본인 확인값 변경

본인 확인용 날짜는 `src/data/users.ts`에서 수정합니다.

```ts
export const COUPLE_USERS = {
  kihyun: {
    birthDate: "YYYY-MM-DD",
    partnerBirthDate: "YYYY-MM-DD",
    anniversaryDate: "YYYY-MM-DD",
  },
  minju: {
    birthDate: "YYYY-MM-DD",
    partnerBirthDate: "YYYY-MM-DD",
    anniversaryDate: "YYYY-MM-DD",
  },
};
```

## 문서

- `docs/architecture.md`: 전체 구조와 데이터 흐름
- `docs/api-spec.md`: Firestore 데이터 모델

## 배포 방향

노트북 또는 데스크탑에서 `npm run dev`로 실행하는 것은 개발용입니다. 실제로 노트북이 꺼져 있어도 사용할 수 있게 하려면 배포가 필요합니다.

권장 방향:

1. Firebase 프로젝트 생성
2. Firestore Database 생성
3. Firebase Storage 생성
4. Firebase Hosting 설정
5. `.env`에 Firebase 웹앱 설정값 입력
6. PWA 배포
7. iPhone Safari에서 배포 URL 접속 후 홈 화면에 추가

## 향후 작업

- 디자인 리뷰용 페이지 preview/debug route 추가
- 실제 생년월일/기념일 확인값 반영
- Firebase 프로젝트 연결
- Firestore security rules 작성
- Firebase Hosting 배포
- 사진 아카이브 실제 업로드 구현
- 목표 체크리스트 구현
- 캘린더 일정 CRUD 구현
- Web Push 알림 고도화
