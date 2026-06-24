// ========================================
// 1. ДАННЫЕ
// ========================================

let currentStep = 0;
const totalSteps = 4;

// Данные анкеты
let formData = {
    // Шаг 1
    fullName: '',
    age: '',
    email: '',
    phone: '',
    // Шаг 2
    education: 'Среднее',
    profession: '',
    experience: '',
    company: '',
    // Шаг 3
    interests: [],
    aboutMe: ''
};

// ========================================
// 2. DOM ЭЛЕМЕНТЫ
// ========================================

const steps = document.querySelectorAll('.form-step');
const progressFill = document.getElementById('progressFill');
const progressSteps = document.querySelectorAll('.step');

// Поля шага 1
const fullName = document.getElementById('fullName');
const age = document.getElementById('age');
const email = document.getElementById('email');
const phone = document.getElementById('phone');

// Поля шага 2
const education = document.getElementById('education');
const profession = document.getElementById('profession');
const experience = document.getElementById('experience');
const company = document.getElementById('company');

// Поля шага 3
const interestsCheckboxes = document.querySelectorAll('.checkbox-group input[type="checkbox"]');
const aboutMe = document.getElementById('aboutMe');

// Итог
const summaryContainer = document.getElementById('summaryContainer');

// ========================================
// 3. LOCALSTORAGE
// ========================================

function loadProgress() {
    try {
        const saved = localStorage.getItem('multiStepForm');
        if (saved) {
            const data = JSON.parse(saved);
            currentStep = data.currentStep || 0;
            formData = data.formData || formData;
            return true;
        }
    } catch (e) {
        console.error('Ошибка загрузки:', e);
    }
    return false;
}

function saveProgress() {
    try {
        const data = {
            currentStep: currentStep,
            formData: formData
        };
        localStorage.setItem('multiStepForm', JSON.stringify(data));
    } catch (e) {
        console.error('Ошибка сохранения:', e);
    }
}

function clearProgress() {
    localStorage.removeItem('multiStepForm');
}

// ========================================
// 4. СОХРАНЕНИЕ ДАННЫХ ПОЛЕЙ
// ========================================

function saveFieldData() {
    // Шаг 1
    formData.fullName = fullName.value;
    formData.age = age.value;
    formData.email = email.value;
    formData.phone = phone.value;
    
    // Шаг 2
    formData.education = education.value;
    formData.profession = profession.value;
    formData.experience = experience.value;
    formData.company = company.value;
    
    // Шаг 3
    const selectedInterests = [];
    interestsCheckboxes.forEach(cb => {
        if (cb.checked) {
            selectedInterests.push(cb.value);
        }
    });
    formData.interests = selectedInterests;
    formData.aboutMe = aboutMe.value;
    
    saveProgress();
}

// ========================================
// 5. ЗАГРУЗКА ДАННЫХ В ПОЛЯ
// ========================================

function loadFieldData() {
    // Шаг 1
    fullName.value = formData.fullName || '';
    age.value = formData.age || '';
    email.value = formData.email || '';
    phone.value = formData.phone || '';
    
    // Шаг 2
    education.value = formData.education || 'Среднее';
    profession.value = formData.profession || '';
    experience.value = formData.experience || '';
    company.value = formData.company || '';
    
    // Шаг 3
    interestsCheckboxes.forEach(cb => {
        cb.checked = formData.interests && formData.interests.includes(cb.value);
    });
    aboutMe.value = formData.aboutMe || '';
}

// ========================================
// 6. НАВИГАЦИЯ
// ========================================

function goToStep(step) {
    // Сохраняем данные текущего шага
    saveFieldData();
    
    // Скрываем все шаги
    steps.forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });
    
    // Показываем целевой шаг
    const targetStep = document.querySelector(`.form-step[data-step="${step}"]`);
    if (targetStep) {
        targetStep.style.display = 'block';
        // Используем requestAnimationFrame для плавного появления
        requestAnimationFrame(() => {
            targetStep.classList.add('active');
        });
    }
    
    currentStep = step;
    updateProgress();
    saveProgress();
    
    // Если это последний шаг, обновляем итог
    if (step === totalSteps - 1) {
        updateSummary();
    }
}

function nextStep() {
    // Валидация текущего шага
    if (!validateStep(currentStep)) {
        return;
    }
    
    if (currentStep < totalSteps - 1) {
        goToStep(currentStep + 1);
    }
}

function prevStep() {
    if (currentStep > 0) {
        goToStep(currentStep - 1);
    }
}

// ========================================
// 7. ВАЛИДАЦИЯ
// ========================================

function validateStep(step) {
    switch (step) {
        case 0: // Шаг 1
            if (!fullName.value.trim()) {
                alert('Введите полное имя!');
                fullName.focus();
                return false;
            }
            if (fullName.value.trim().length < 2) {
                alert('Имя должно содержать минимум 2 символа!');
                fullName.focus();
                return false;
            }
            if (age.value && (parseInt(age.value) < 1 || parseInt(age.value) > 120)) {
                alert('Введите корректный возраст (1-120)!');
                age.focus();
                return false;
            }
            if (email.value && !email.value.includes('@')) {
                alert('Введите корректный email!');
                email.focus();
                return false;
            }
            return true;
            
        case 1: // Шаг 2
            if (!profession.value.trim()) {
                alert('Введите профессию!');
                profession.focus();
                return false;
            }
            if (experience.value && (parseInt(experience.value) < 0 || parseInt(experience.value) > 50)) {
                alert('Введите корректный опыт работы (0-50)!');
                experience.focus();
                return false;
            }
            return true;
            
        case 2: // Шаг 3
            return true; // Необязательные поля
            
        default:
            return true;
    }
}

// ========================================
// 8. ОБНОВЛЕНИЕ ПРОГРЕССА
// ========================================

function updateProgress() {
    // Обновляем прогресс-бар
    const progress = ((currentStep + 1) / totalSteps) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Обновляем шаги
    progressSteps.forEach((step, index) => {
        step.classList.remove('active', 'done');
        if (index < currentStep) {
            step.classList.add('done');
        } else if (index === currentStep) {
            step.classList.add('active');
        }
    });
}

// ========================================
// 9. ОБНОВЛЕНИЕ ИТОГА
// ========================================

function updateSummary() {
    const data = formData;
    
    summaryContainer.innerHTML = `
        <div class="summary-item">
            <span class="label">Имя:</span>
            <span class="value">${escapeHtml(data.fullName) || '—'}</span>
        </div>
        <div class="summary-item">
            <span class="label">Возраст:</span>
            <span class="value">${escapeHtml(data.age) || '—'}</span>
        </div>
        <div class="summary-item">
            <span class="label">Email:</span>
            <span class="value">${escapeHtml(data.email) || '—'}</span>
        </div>
        <div class="summary-item">
            <span class="label">Телефон:</span>
            <span class="value">${escapeHtml(data.phone) || '—'}</span>
        </div>
        <div class="summary-item">
            <span class="label">Образование:</span>
            <span class="value">${escapeHtml(data.education) || '—'}</span>
        </div>
        <div class="summary-item">
            <span class="label">Профессия:</span>
            <span class="value">${escapeHtml(data.profession) || '—'}</span>
        </div>
        <div class="summary-item">
            <span class="label">Опыт работы:</span>
            <span class="value">${escapeHtml(data.experience) || '—'} лет</span>
        </div>
        <div class="summary-item">
            <span class="label">Компания:</span>
            <span class="value">${escapeHtml(data.company) || '—'}</span>
        </div>
        <div class="summary-item">
            <span class="label">Интересы:</span>
            <span class="value">${data.interests && data.interests.length > 0 ? data.interests.join(', ') : '—'}</span>
        </div>
        <div class="summary-item">
            <span class="label">О себе:</span>
            <span class="value">${escapeHtml(data.aboutMe) || '—'}</span>
        </div>
    `;
}

// ========================================
// 10. ОТПРАВКА
// ========================================

function submitForm() {
    saveFieldData();
    
    // Проверяем, что все обязательные поля заполнены
    if (!formData.fullName || !formData.profession) {
        alert('Пожалуйста, заполните все обязательные поля!');
        return;
    }
    
    const data = formData;
    console.log('📋 Данные анкеты:', data);
    
    alert('✅ Анкета успешно отправлена! Спасибо!');
    
    // Очищаем локальное хранилище
    clearProgress();
    
    // Сбрасываем форму
    formData = {
        fullName: '',
        age: '',
        email: '',
        phone: '',
        education: 'Среднее',
        profession: '',
        experience: '',
        company: '',
        interests: [],
        aboutMe: ''
    };
    loadFieldData();
    goToStep(0);
}

// ========================================
// 11. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ========================================

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========================================
// 12. ИНИЦИАЛИЗАЦИЯ
// ========================================

function init() {
    console.log('📋 Многошаговая анкета');
    
    // Загружаем сохранённый прогресс
    const hasSaved = loadProgress();
    
    if (hasSaved) {
        console.log(`📂 Загружен прогресс: шаг ${currentStep + 1}/${totalSteps}`);
        // Загружаем данные в поля
        loadFieldData();
    } else {
        console.log('🆕 Новая анкета');
    }
    
    // Переходим на сохранённый шаг
    goToStep(currentStep);
    
    // ===== ОБРАБОТЧИКИ СОБЫТИЙ =====
    
    // Сохраняем данные при вводе
    fullName.addEventListener('input', saveFieldData);
    age.addEventListener('input', saveFieldData);
    email.addEventListener('input', saveFieldData);
    phone.addEventListener('input', saveFieldData);
    education.addEventListener('change', saveFieldData);
    profession.addEventListener('input', saveFieldData);
    experience.addEventListener('input', saveFieldData);
    company.addEventListener('input', saveFieldData);
    interestsCheckboxes.forEach(cb => {
        cb.addEventListener('change', saveFieldData);
    });
    aboutMe.addEventListener('input', saveFieldData);
    
    // Клавиатура
    document.addEventListener('keydown', function(e) {
        // Enter для перехода на следующий шаг
        if (e.key === 'Enter') {
            const activeStep = document.querySelector('.form-step.active');
            if (activeStep) {
                const nextBtn = activeStep.querySelector('.next-btn');
                if (nextBtn) {
                    e.preventDefault();
                    nextBtn.click();
                }
            }
        }
        // Escape для возврата
        if (e.key === 'Escape') {
            if (currentStep > 0) {
                prevStep();
            }
        }
    });

    console.log('✅ Анкета готова!');
}

// ========================================
// 13. ЗАПУСК
// ========================================

document.addEventListener('DOMContentLoaded', init);