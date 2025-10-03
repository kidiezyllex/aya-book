document.addEventListener('DOMContentLoaded', function() {
    initializeSignUpForm();
    initializeAnimations();
});
function initializeSignUpForm() {
    const signupForm = document.querySelector('.signup-form');

    // Xử lý submit form
    if (signupForm) {
        signupForm.addEventListener('submit', handleFormSubmit);
    }
}

/**
 * Xử lý submit form đăng ký
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const userData = {
        email: formData.get('email'),
        password: formData.get('password'),
        name: formData.get('name'),
        terms: formData.get('terms')
    };

    // Hiển thị loading
    showLoading(true);

    // Simulate API call
    setTimeout(() => {
        showLoading(false);
        showNotification('Đăng ký thành công! Chào mừng bạn đến với Aya Book', 'success');
        
        // Redirect to login page after 2 seconds
        setTimeout(() => {
            window.location.href = 'sign-in.html';
        }, 2000);
    }, 2000);
}


/**
 * Hiển thị loading
 */
function showLoading(show) {
    const submitButton = document.querySelector('.submit-button');
    
    if (show) {
        submitButton.textContent = 'Đang xử lý...';
        submitButton.disabled = true;
        submitButton.style.opacity = '0.7';
    } else {
        submitButton.textContent = 'Đăng ký';
        submitButton.disabled = false;
        submitButton.style.opacity = '1';
    }
}

/**
 * Hiển thị thông báo
 */
function showNotification(message, type = 'info') {
    // Tạo element thông báo
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Styling
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    switch (type) {
        case 'success':
            notification.style.background = '#27ae60';
            break;
        case 'error':
            notification.style.background = '#e74c3c';
            break;
        case 'warning':
            notification.style.background = '#f39c12';
            break;
        default:
            notification.style.background = '#3498db';
    }
    
    // Thêm vào DOM
    document.body.appendChild(notification);
    
    // Hiển thị animation
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Tự động ẩn sau 5 giây
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

/**
 * Khởi tạo animations
 */
function initializeAnimations() {
    // Intersection Observer cho animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe các elements cần animate
    const animateElements = document.querySelectorAll('.form-group, .submit-button, .form-footer');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification
    };
}
