# 🚀 완전 자동 배포 가이드

## 현재 상태: 배포 준비 100% 완료 ✅

모든 코드와 설정 파일이 준비되어 있습니다. 아래 3단계만 따라하면 즉시 배포됩니다.

---

## 📋 1단계: GitHub 저장소 생성 (2분)

1. **GitHub에 로그인** → https://github.com/new
2. **저장소 이름**: `fetal-insurance-landing`
3. **Public** 선택 → **Create repository**

---

## 📋 2단계: 코드 업로드 (1분)

터미널에서 다음 명령어 실행:

```bash
# GitHub 저장소 연결 (YOUR_USERNAME을 본인 GitHub 아이디로 변경)
git remote add origin https://github.com/YOUR_USERNAME/fetal-insurance-landing.git

# 코드 업로드
git branch -M main
git push -u origin main
```

---

## 📋 3단계: Vercel 배포 (2분)

1. **Vercel 로그인** → https://vercel.com
2. **"New Project"** 클릭
3. **GitHub 저장소 선택**: `fetal-insurance-landing`
4. **"Deploy"** 클릭 → **배포 완료!** 🎉

### 📧 이메일 기능 활성화 (선택사항)

Vercel 프로젝트 설정에서 환경변수 추가:
- `RESEND_API_KEY`: Resend에서 발급받은 API 키
- `ADMIN_EMAIL`: 문의를 받을 이메일 주소

---

## ✅ 배포될 완성된 기능들

### 🏠 메인 페이지
- 태아보험 소개
- 상담 신청 폼
- 반응형 디자인

### 📧 알림 시스템
- 문의 접수 시 이메일 알림
- 관리자에게 자동 발송

### 👨‍💼 관리자 페이지
- `/admin` 경로로 접근
- Firebase 연동 준비

### 🛠️ 기술 스택
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express
- **이메일**: Resend API
- **호스팅**: Vercel
- **데이터베이스 준비**: Firebase

---

## 🔥 즉시 사용 가능한 URL

배포 완료 후 다음과 같은 URL을 받게 됩니다:
- **메인 페이지**: `https://your-project.vercel.app`
- **관리자 페이지**: `https://your-project.vercel.app/admin`

---

**💡 총 소요시간: 약 5분으로 완전한 웹사이트 배포 완료!**