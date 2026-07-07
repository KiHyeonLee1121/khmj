# khmj

기현과 민주만 사용하는 커플 전용 PWA 웹앱입니다.

## 기술 스택

- React + TypeScript + Vite
- Firebase Firestore, Firebase Storage 연결 준비
- localStorage 기반 빠른 복원 및 Firebase 미설정 시 개발용 fallback
- PWA manifest, service worker, iPhone 홈 화면 추가 대응

## 실행

```bash
npm install
npm run dev
```

Firebase를 연결하려면 `.env.example`을 참고해 `.env`를 만들고 Firebase 웹앱 설정값을 채워주세요.

## 현재 구현 범위

- 사용자 선택
- 본인 확인 날짜 입력
- Accept 대기 화면
- 공동 테마 투표와 적용
- 메인 대시보드
- 간단 채팅 MVP
- 같이 할 것 보관함 MVP
- 테마 설정 화면
- PWA 기본 설정
- Firestore 데이터 모델 문서화

사진 아카이브, 목표, 캘린더, 랜덤 뽑기는 타입과 확장 지점을 먼저 마련해두었습니다.

## 확인값 변경

본인 확인용 날짜는 [src/data/users.ts](src/data/users.ts)에서 수정합니다.
주민등록번호나 주소 같은 민감정보는 사용하지 않습니다.
