# 태아보험 영업 랜딩 페이지

PRD 문서를 기반으로 제작된 태아 보험 상담 신청 랜딩 페이지입니다.

## 🎯 프로젝트 개요

- **목적**: 태아 보험에 관심 있는 예비 부모들이 간단히 정보를 입력하고 상담 요청을 할 수 있는 원페이지 랜딩 페이지
- **주요 기능**: 원페이지 랜딩, CTA 버튼을 통한 문의폼 이동, Firebase 기반 DB 저장, 어드민 페이지, Resend를 통한 알림 메일 발송

## 🛠 기술 스택

- **프론트엔드**: HTML5, CSS3, Vanilla JavaScript
- **백엔드**: Node.js + Express
- **데이터베이스**: Firebase Firestore
- **인증**: Firebase Authentication
- **메일 서비스**: Resend
- **배포**: Vercel / Firebase Hosting / VPS 호환

## 🏗 프로젝트 구조

```
├── public/
│   ├── index.html          # 메인 랜딩 페이지
│   ├── css/
│   │   └── style.css       # 스타일시트 (반응형)
│   └── js/
│       ├── app.js          # 메인 JavaScript 로직
│       └── firebase-config.js # Firebase 설정
├── server.js               # Express 서버
├── package.json            # 프로젝트 의존성
└── README.md              # 프로젝트 문서
```

## 🚀 시작하기

### 1. 프로젝트 설치

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

### 2. Firebase 설정

1. [Firebase Console](https://console.firebase.google.com/)에서 새 프로젝트 생성
2. Authentication 활성화 (이메일/비밀번호 방식)
3. Firestore Database 생성
4. 웹 앱 등록 후 설정값 확인
5. `public/js/firebase-config.js` 파일의 설정값 업데이트:

```javascript
const firebaseConfig = {
    apiKey: "실제_API_키",
    authDomain: "프로젝트_ID.firebaseapp.com",
    projectId: "프로젝트_ID",
    storageBucket: "프로젝트_ID.appspot.com",
    messagingSenderId: "발신자_ID",
    appId: "앱_ID"
};
```

### 3. Resend 설정

1. [Resend](https://resend.com/)에서 API 키 발급
2. 환경변수 설정:

```bash
# .env 파일 생성
RESEND_API_KEY=your_resend_api_key
```

### 4. 이메일 설정

`server.js` 파일에서 발송자 및 수신자 이메일 주소 변경:

```javascript
from: 'noreply@yourdomain.com',  // 발송자 이메일
to: ['admin@yourdomain.com'],    // 관리자 이메일
```

## 📱 주요 기능

### 랜딩 페이지
- **Hero 섹션**: 태아보험의 필요성과 핵심 USP 강조
- **혜택 섹션**: 태아보험의 차별화 포인트 소개
- **고객 후기**: 신뢰감 제공을 위한 고객 후기
- **FAQ**: 자주 묻는 질문과 답변
- **반응형 디자인**: 모바일/PC 완벽 지원

### 문의 폼
- **수집 정보**: 이름, 전화번호, 태아 나이
- **실시간 유효성 검사**: 입력값 검증 및 에러 메시지
- **전화번호 자동 포맷팅**: 010-1234-5678 형식
- **개인정보 동의**: 필수 체크박스

### 백엔드 처리
- **Firebase Firestore**: 문의 데이터 저장
- **Resend 이메일**: 관리자에게 신규 접수 알림
- **에러 핸들링**: 안정적인 폼 제출 처리

## 🔐 데이터 모델

### Firestore Collection: `inquiries`

```javascript
{
  "id": "자동생성",
  "name": "홍길동",
  "phone": "010-1234-5678",
  "babyAge": "20주",
  "createdAt": "2025-09-16T09:00:00Z",
  "status": "new"
}
```

## 🎨 디자인 특징

- **색상 테마**: 그라데이션 기반 모던 디자인
- **타이포그래피**: Pretendard 폰트 적용
- **애니메이션**: 스크롤 기반 요소 나타나기 효과
- **접근성**: 키보드 네비게이션 및 스크린 리더 지원

## 📊 성능 최적화

- **CSS**: 효율적인 그리드 레이아웃
- **JavaScript**: 바닐라 JS로 가벼운 구현
- **이미지**: CSS 아이콘 및 이모지 활용
- **로딩**: 지연 로딩 및 애니메이션 최적화

## 🔧 환경 설정

### 개발 환경
```bash
npm run dev
```

### 프로덕션 환경
```bash
npm start
```

### 필요한 환경변수
```
RESEND_API_KEY=your_resend_api_key
NODE_ENV=production
PORT=3000
```

## 📝 사용 가이드

### 관리자 페이지 접근
- URL: `http://localhost:3000/admin`
- Firebase Authentication을 통한 로그인 (구현 예정)

### 문의 접수 프로세스
1. 사용자가 랜딩 페이지 방문
2. CTA 버튼 클릭으로 문의 폼 이동
3. 필수 정보 입력 및 제출
4. Firebase DB 저장 + 관리자 이메일 알림
5. 성공 모달 표시

## 🚧 추가 구현 예정

- [ ] Firebase Authentication 기반 어드민 로그인
- [ ] 문의 목록 조회 및 상태 관리
- [ ] 검색 및 필터링 기능
- [ ] 통계 대시보드
- [ ] 리드 스코어링 시스템

## 📄 라이선스

MIT License

## 🤝 기여하기

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

💡 **참고**: Firebase 및 Resend 설정 완료 후 모든 기능이 정상 작동합니다.