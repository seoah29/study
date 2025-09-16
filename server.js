const express = require('express');
const path = require('path');
const { Resend } = require('resend');

const app = express();
const port = process.env.PORT || 3000;

// 환경변수에서 Resend API 키 가져오기
const resend = new Resend(process.env.RESEND_API_KEY || 'your-resend-api-key');

// 미들웨어 설정
app.use(express.json());
app.use(express.static('public'));

// 기본 라우트 - 랜딩 페이지 제공
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 문의 접수 알림 이메일 발송 API
app.post('/api/send-notification', async (req, res) => {
    try {
        const { inquiry } = req.body;

        if (!inquiry) {
            return res.status(400).json({ error: 'Missing inquiry data' });
        }

        // 관리자에게 보낼 이메일 내용
        const emailContent = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px;">
                    🍼 새로운 태아보험 상담 신청
                </h2>

                <div style="background-color: #f8faff; padding: 20px; border-radius: 10px; margin: 20px 0;">
                    <h3 style="color: #667eea; margin-top: 0;">고객 정보</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold; width: 100px;">이름:</td>
                            <td style="padding: 8px 0;">${inquiry.name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold;">전화번호:</td>
                            <td style="padding: 8px 0;">${inquiry.phone}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold;">태아 나이:</td>
                            <td style="padding: 8px 0;">${inquiry.babyAge}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-weight: bold;">접수 시간:</td>
                            <td style="padding: 8px 0;">${new Date().toLocaleString('ko-KR')}</td>
                        </tr>
                    </table>
                </div>

                <div style="background-color: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
                    <p style="margin: 0; color: #856404;">
                        <strong>📞 상담 요청:</strong> 빠른 시일 내에 고객에게 연락하여 태아보험 상담을 진행해주세요.
                    </p>
                </div>

                <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">

                <p style="color: #666; font-size: 12px; text-align: center;">
                    이 이메일은 태아보험 랜딩 페이지에서 자동으로 발송되었습니다.
                </p>
            </div>
        `;

        // Resend를 통해 이메일 발송
        const data = await resend.emails.send({
            from: 'noreply@yourdomain.com', // 발송자 이메일 (실제 도메인으로 변경 필요)
            to: ['admin@yourdomain.com'], // 관리자 이메일 (실제 이메일로 변경 필요)
            subject: `[태아보험] 새로운 상담 신청 - ${inquiry.name}님`,
            html: emailContent
        });

        console.log('Email sent successfully:', data);
        res.json({ success: true, emailId: data.id });

    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({
            error: 'Failed to send notification email',
            details: error.message
        });
    }
});

// 어드민 페이지 라우트 (추후 구현)
app.get('/admin', (req, res) => {
    res.send(`
        <html>
            <head>
                <title>어드민 페이지</title>
                <meta charset="UTF-8">
            </head>
            <body style="font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px;">
                <h1>태아보험 어드민 페이지</h1>
                <p>Firebase Authentication과 Firestore 연동이 완료되면 접수 현황을 확인할 수 있습니다.</p>

                <h2>구현 예정 기능:</h2>
                <ul>
                    <li>Firebase Auth 로그인</li>
                    <li>접수된 문의 목록 조회</li>
                    <li>문의별 상태 관리 (신규/진행중/완료)</li>
                    <li>검색 및 필터링</li>
                    <li>통계 대시보드</li>
                </ul>

                <div style="background-color: #f0f8ff; padding: 20px; border-radius: 8px; margin-top: 30px;">
                    <h3>Firebase 설정 가이드:</h3>
                    <ol>
                        <li>Firebase Console에서 새 프로젝트 생성</li>
                        <li>Authentication 활성화 (이메일/비밀번호)</li>
                        <li>Firestore Database 생성</li>
                        <li>웹 앱 등록 후 설정값 확인</li>
                        <li>firebase-config.js 파일의 설정값 업데이트</li>
                    </ol>
                </div>

                <a href="/" style="display: inline-block; margin-top: 20px; padding: 10px 20px; background-color: #667eea; color: white; text-decoration: none; border-radius: 5px;">랜딩 페이지로 돌아가기</a>
            </body>
        </html>
    `);
});

// 404 에러 핸들링
app.use((req, res) => {
    res.status(404).send(`
        <html>
            <head>
                <title>페이지를 찾을 수 없습니다</title>
                <meta charset="UTF-8">
            </head>
            <body style="font-family: Arial, sans-serif; text-align: center; margin-top: 100px;">
                <h1>404 - 페이지를 찾을 수 없습니다</h1>
                <p>요청하신 페이지가 존재하지 않습니다.</p>
                <a href="/" style="color: #667eea;">홈으로 돌아가기</a>
            </body>
        </html>
    `);
});

// 에러 핸들링 미들웨어
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    });
});

// 서버 시작
app.listen(port, () => {
    console.log(`🚀 태아보험 랜딩 페이지 서버가 http://localhost:${port} 에서 실행 중입니다.`);
    console.log('📝 관리자 페이지: http://localhost:${port}/admin');

    if (!process.env.RESEND_API_KEY) {
        console.warn('⚠️  RESEND_API_KEY 환경변수가 설정되지 않았습니다. 이메일 알림이 작동하지 않을 수 있습니다.');
    }
});

module.exports = app;