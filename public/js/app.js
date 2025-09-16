// DOM이 로드된 후 실행
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 앱 초기화
function initializeApp() {
    setupFormValidation();
    setupPhoneNumberFormatting();
    setupFormSubmission();

    // 페이지 로드시 애니메이션
    animateOnLoad();
}

// 부드러운 스크롤 이동 함수
function scrollToForm() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        // 폼 첫번째 입력 필드에 포커스
        setTimeout(() => {
            const nameInput = document.getElementById('name');
            if (nameInput) {
                nameInput.focus();
            }
        }, 1000);
    }
}

// FAQ 토글 함수
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');

    // 모든 FAQ 아이템 닫기
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // 클릭된 아이템이 비활성화 상태였다면 활성화
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// 전화번호 자동 포맷팅
function setupPhoneNumberFormatting() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');

            if (value.length <= 3) {
                value = value;
            } else if (value.length <= 7) {
                value = value.slice(0, 3) + '-' + value.slice(3);
            } else {
                value = value.slice(0, 3) + '-' + value.slice(3, 7) + '-' + value.slice(7, 11);
            }

            e.target.value = value;
        });

        // 전화번호 유효성 검사
        phoneInput.addEventListener('blur', function(e) {
            const phonePattern = /^010-\d{4}-\d{4}$/;
            const isValid = phonePattern.test(e.target.value);

            if (e.target.value && !isValid) {
                showFieldError(e.target, '올바른 전화번호 형식을 입력해주세요 (010-1234-5678)');
            } else {
                hideFieldError(e.target);
            }
        });
    }
}

// 폼 유효성 검사 설정
function setupFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const inputs = form.querySelectorAll('input[required], select[required]');

    inputs.forEach(input => {
        // 실시간 유효성 검사
        input.addEventListener('blur', function() {
            validateField(this);
        });

        // 입력시 에러 메시지 제거
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                hideFieldError(this);
            }
        });
    });
}

// 개별 필드 유효성 검사
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // 필수 필드 검사
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = '이 필드는 필수입니다.';
    }

    // 이름 검사
    if (field.id === 'name' && value) {
        if (value.length < 2) {
            isValid = false;
            errorMessage = '이름은 2글자 이상 입력해주세요.';
        }
    }

    // 전화번호 검사
    if (field.id === 'phone' && value) {
        const phonePattern = /^010-\d{4}-\d{4}$/;
        if (!phonePattern.test(value)) {
            isValid = false;
            errorMessage = '올바른 전화번호 형식을 입력해주세요.';
        }
    }

    if (isValid) {
        hideFieldError(field);
    } else {
        showFieldError(field, errorMessage);
    }

    return isValid;
}

// 필드 에러 표시
function showFieldError(field, message) {
    field.classList.add('error');

    // 기존 에러 메시지 제거
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // 새 에러 메시지 추가
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ff6b6b';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '5px';

    field.parentElement.appendChild(errorDiv);
}

// 필드 에러 숨김
function hideFieldError(field) {
    field.classList.remove('error');
    const errorMessage = field.parentElement.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// 폼 제출 처리
function setupFormSubmission() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // 폼 유효성 검사
        if (!validateForm()) {
            return;
        }

        // 개인정보 동의 확인
        const privacyCheckbox = document.getElementById('privacy');
        if (!privacyCheckbox.checked) {
            alert('개인정보 수집 및 이용에 동의해주세요.');
            privacyCheckbox.focus();
            return;
        }

        // 폼 데이터 수집
        const formData = {
            name: document.getElementById('name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            babyAge: document.getElementById('babyAge').value,
            createdAt: new Date().toISOString()
        };

        // 제출 버튼 로딩 상태
        const submitButton = form.querySelector('.submit-button');
        setButtonLoading(submitButton, true);

        try {
            // Firebase에 데이터 저장 (추후 구현)
            await submitFormData(formData);

            // 성공 처리
            showSuccessModal();
            form.reset();

        } catch (error) {
            console.error('Form submission error:', error);
            alert('문의 접수 중 오류가 발생했습니다. 다시 시도해주세요.');
        } finally {
            setButtonLoading(submitButton, false);
        }
    });
}

// 전체 폼 유효성 검사
function validateForm() {
    const form = document.getElementById('contactForm');
    const requiredFields = form.querySelectorAll('input[required], select[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    // 첫 번째 에러 필드로 스크롤
    if (!isValid) {
        const firstError = form.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
            firstError.focus();
        }
    }

    return isValid;
}

// 버튼 로딩 상태 설정
function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.classList.add('loading');
        button.disabled = true;
        button.textContent = '접수 중...';
    } else {
        button.classList.remove('loading');
        button.disabled = false;
        button.textContent = '무료 상담 신청하기';
    }
}

// 폼 데이터 제출 (Firebase 연동 예정)
async function submitFormData(formData) {
    // 임시 구현 - 실제로는 Firebase Firestore에 저장
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Form data submitted:', formData);
            resolve(true);
        }, 1500);
    });
}

// 성공 모달 표시
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'block';

        // 모달 외부 클릭시 닫기
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
}

// 모달 닫기
function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// 개인정보처리방침 보기
function showPrivacyPolicy() {
    alert(`개인정보 수집 및 이용 동의

1. 수집하는 개인정보 항목
- 이름, 전화번호, 태아 나이

2. 개인정보 수집 및 이용 목적
- 태아보험 상담 서비스 제공
- 상담 신청 처리 및 연락

3. 개인정보 보유 및 이용 기간
- 상담 완료 후 1년간 보관
- 정보주체 동의철회 시 즉시 삭제

4. 개인정보 제공 거부권
- 개인정보 제공을 거부할 수 있으며, 거부 시 상담 서비스 이용이 제한될 수 있습니다.`);
}

// 페이지 로드 애니메이션
function animateOnLoad() {
    // 스크롤시 요소 나타나기 효과
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 애니메이션 대상 요소들
    const animateElements = document.querySelectorAll('.benefit-card, .testimonial-card, .faq-item');

    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// 키보드 접근성 개선
document.addEventListener('keydown', function(e) {
    // ESC 키로 모달 닫기
    if (e.key === 'Escape') {
        closeModal();
    }

    // Enter 키로 FAQ 토글
    if (e.key === 'Enter' && e.target.classList.contains('faq-question')) {
        toggleFaq(e.target);
    }
});

// 브라우저 뒤로가기 시 폼 상태 복원 방지
window.addEventListener('pageshow', function(e) {
    if (e.persisted) {
        const form = document.getElementById('contactForm');
        if (form) {
            form.reset();
        }
    }
});

// 전역 에러 핸들링
window.addEventListener('error', function(e) {
    console.error('Global error:', e);
});

// 모바일 터치 이벤트 최적화
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}