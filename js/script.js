// Console log для проверки загрузки
console.log('Script loaded successfully!');

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Блокировка скролла при открытом меню
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    });

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }));
}

// Form Submission
const educationForm = document.getElementById('educationForm');
if (educationForm) {
    educationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Получаем значения формы
        const name = this.querySelector('input[type="text"]').value;
        const contact = this.querySelector('input[type="tel"]').value;
        const subject = this.querySelector('select').value;
        const goals = this.querySelector('textarea').value;
        
        // Создаём текст сообщения для Telegram
        const subjectText = {
            'math': 'Математика',
            'physics': 'Физика',
            'informatics': 'Информатика',
            'other': 'Другой предмет'
        }[subject] || subject;
        
        const message = `📚 Новая заявка на диагностику:%0A%0A👤 Имя: ${name}%0A📞 Контакт: ${contact}%0A📚 Предмет: ${subjectText}%0A🎯 Цели: ${goals}%0A%0A📅 Дата: ${new Date().toLocaleDateString('ru-RU')}%0A⏰ Время: ${new Date().toLocaleTimeString('ru-RU')}%0A🌐 Сайт: ${window.location.href}`;
        
        // Отправляем в Telegram
        const telegramUrl = `https://t.me/zerukirill?text=${message}`;
        
        // Открываем Telegram в новой вкладке
        window.open(telegramUrl, '_blank');
        
        // Показываем сообщение об успехе
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Отправлено!';
        submitBtn.style.background = 'linear-gradient(135deg, #4cc9f0, #4361ee)';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            
            // Показываем всплывающее сообщение
            showNotification('✅ Спасибо! Заявка отправлена. Я свяжусь с вами в Telegram в течение часа.');
        }, 2000);
        
        // Сбрасываем форму
        this.reset();
    });
}

// Всплывающее уведомление
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #4361ee, #7209b7);
            color: white;
            padding: 15px 25px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 400px;
            font-weight: 500;
        ">
            ${message}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Удаляем через 5 секунд
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Добавляем стили для анимации уведомления
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Project cards animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Применяем анимацию к карточкам проектов
document.querySelectorAll('.project-card, .result-item, .contact-card, .edu-feature').forEach(card => {
    observer.observe(card);
});

// Stats counter animation
const stats = document.querySelectorAll('.stat h3');
let statsAnimated = false;

function animateStats() {
    if (statsAnimated) return;
    
    stats.forEach(stat => {
        const text = stat.textContent;
        // Проверяем, является ли число
        if (/^\d+(\+\+)?$/.test(text)) {
            const target = parseInt(text);
            let current = 0;
            const increment = target / 30;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                    statsAnimated = true;
                }
                stat.textContent = Math.floor(current);
            }, 50);
        }
    });
}

// Анимируем статистику при появлении в поле зрения
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(animateStats, 300);
        }
    });
}, { threshold: 0.5 });

// Отслеживаем секцию героя для анимации статистики
const heroSection = document.querySelector('.hero');
if (heroSection) {
    statsObserver.observe(heroSection);
}

// Добавляем активный класс к ссылкам навигации при прокрутке
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}` || (current === 'home' && href === '#')) {
            link.classList.add('active');
        }
    });
}

// Обновляем при прокрутке
window.addEventListener('scroll', updateActiveNavLink);

// Back to top button
function createBackToTopButton() {
    const backToTopBtn = document.createElement('a');
    backToTopBtn.href = '#home';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopBtn.title = 'Наверх';
    document.body.appendChild(backToTopBtn);
    
    // Показываем/скрываем кнопку при прокрутке
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
}

// Текущий год в футере
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = currentYear;
    }
}

// Анимация прогресс-баров результатов ЕГЭ
function animateResultBars() {
    const bars = document.querySelectorAll('.bar-fill');
    bars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded and parsed');
    
    // Обновляем год в футере
    updateCurrentYear();
    
    // Инициализируем анимации
    updateActiveNavLink();
    
    // Создаём кнопку "Наверх"
    createBackToTopButton();
    
    // Анимируем прогресс-бары результатов
    setTimeout(animateResultBars, 1000);
    
    // Добавляем обработку загрузки изображений
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Добавляем обработчик ошибок для изображений
        img.addEventListener('error', function() {
            console.warn(`Image failed to load: ${this.src}`);
            this.style.opacity = '1';
        });
    });
    
    // Добавляем эффект параллакса для герой-секции
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.backgroundPosition = `center ${rate}px`;
        });
    }
});

// Добавляем обработчик для кнопки "Мой бот" в навигации
const botButton = document.querySelector('.nav-btn');
if (botButton) {
    botButton.addEventListener('click', (e) => {
        if (!botButton.getAttribute('href')) {
            e.preventDefault();
            window.open('https://t.me/KirillTechBot', '_blank');
        }
    });
}

// Добавляем обработку внешних ссылок
document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (link.hostname !== window.location.hostname) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// Добавляем проверку на мобильные устройства
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Оптимизация для мобильных устройств
if (isMobile()) {
    document.documentElement.style.setProperty('--border-radius', '10px');
    
    // Уменьшаем размеры некоторых элементов на мобильных
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .hero-title {
                font-size: 2rem;
            }
            
            .section-title {
                font-size: 2rem;
            }
            
            .stat h3 {
                font-size: 2rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// Добавляем слушатель для клавиатуры (для доступности)
document.addEventListener('keydown', (e) => {
    // Клавиша Escape закрывает меню
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});