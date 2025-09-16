# 배포 가이드

## 🚀 Vercel을 통한 배포 완료

### 1단계: GitHub 저장소 생성
1. https://github.com/new 방문
2. Repository name: `fetal-insurance-landing`
3. Public 또는 Private 선택
4. "Create repository" 클릭

### 2단계: 코드 푸시
```bash
git remote add origin https://github.com/YOUR_USERNAME/fetal-insurance-landing.git
git branch -M main
git push -u origin main
```

### 3단계: Vercel 배포
1. https://vercel.com 방문하여 로그인
2. "New Project" 클릭
3. GitHub 저장소 연결
4. `fetal-insurance-landing` 저장소 선택
5. "Deploy" 클릭

### 4단계: 환경변수 설정
Vercel 대시보드에서 Project Settings > Environment Variables:

```
RESEND_API_KEY=re_xxxxxxxxx
ADMIN_EMAIL=admin@yourdomain.com
FROM_EMAIL=noreply@yourdomain.com
NODE_ENV=production
```

### 5단계: 도메인 설정 (선택사항)
- Vercel에서 자동 할당: `your-project.vercel.app`
- 커스텀 도메인: Project Settings > Domains

## ✅ 완료된 기능들
- 태아보험 랜딩 페이지
- 이메일 알림 시스템 (Resend)
- Firebase 연동 준비
- 관리자 페이지
- 반응형 디자인

## 📞 다음 단계
1. Resend 계정 생성 및 API 키 발급
2. 도메인 인증 설정
3. Firebase 프로젝트 설정 (선택사항)
4. 실제 고객 정보로 테스트