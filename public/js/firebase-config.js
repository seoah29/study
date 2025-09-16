// Firebase 설정 및 초기화
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase 설정 (실제 사용 시 환경변수로 관리 필요)
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// 문의 데이터를 Firestore에 저장하는 함수
export async function saveInquiry(formData) {
    try {
        const inquiryData = {
            name: formData.name,
            phone: formData.phone,
            babyAge: formData.babyAge,
            createdAt: serverTimestamp(),
            status: 'new' // 새 접수 상태
        };

        const docRef = await addDoc(collection(db, 'inquiries'), inquiryData);
        console.log('Document written with ID: ', docRef.id);

        // 이메일 알림 발송 (Resend API 호출)
        await sendNotificationEmail(inquiryData);

        return docRef.id;
    } catch (error) {
        console.error('Error adding document: ', error);
        throw error;
    }
}

// Resend를 통한 이메일 알림 발송
async function sendNotificationEmail(inquiryData) {
    try {
        const response = await fetch('/api/send-notification', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                inquiry: inquiryData
            })
        });

        if (!response.ok) {
            throw new Error('Failed to send notification email');
        }

        console.log('Notification email sent successfully');
    } catch (error) {
        console.error('Error sending notification email:', error);
        // 이메일 발송 실패는 전체 프로세스를 중단시키지 않음
    }
}

// Export Firebase instances
export { db, auth };