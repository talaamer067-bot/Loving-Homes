// إعدادات الوضع الليلي وحجم الخط
let currentFontSize = 16;

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

function changeFontSize(step) {
    currentFontSize = Math.min(Math.max(currentFontSize + (step * 2), 12), 26);
    document.documentElement.style.setProperty('--font-size', currentFontSize + 'px');
}

// القارئ الآلي
function readPageOutLoud() {
    if (!('speechSynthesis' in window)) return alert("المتصفح لا يدعم القراءة");
    window.speechSynthesis.cancel();
    const content = document.querySelector('main') || document.body;
    const clone = content.cloneNode(true);
    const toRemove = clone.querySelectorAll('header, footer, nav, .accessibility-bar, button, script');
    toRemove.forEach(el => el.remove());
    const utterance = new SpeechSynthesisUtterance(clone.innerText.trim() || "لا يوجد نص محدد للقراءة في هذه الصفحة.");
    utterance.lang = 'ar-SA';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}

// تفاعل DOM بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {

    // استرجاع الوضع الليلي
    if (localStorage.getItem('darkMode') === 'true') document.body.classList.add('dark-mode');

    // برمجة الأكورديون للأسئلة الشائعة
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            faqItems.forEach(other => {
                if (other !== item) other.classList.remove('active');
            });
            item.classList.toggle('active');

            const answer = question.nextElementSibling;
            if (answer.style.display === "block") {
                answer.style.display = "none";
                question.querySelector('span').innerText = "+";
            } else {
                answer.style.display = "block";
                question.querySelector('span').innerText = "-";
            }
        });
    });

    // معالجة جميع النماذج
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            inputs.forEach(input => {
                if (input.value.trim() === "") isValid = false;
            });
            let alertDiv = form.querySelector('.form-alert');
            if (!alertDiv) {
                alertDiv = document.createElement('div');
                form.appendChild(alertDiv);
            }
            if (!isValid) {
                alertDiv.className = "form-alert error";
                alertDiv.innerText = "⚠️ يرجى تعبئة كافة الحقول المطلوبة.";
            } else {
                alertDiv.className = "form-alert success";
                alertDiv.innerText = "✅ تم استلام طلبك بنجاح! سنتواصل معك قريباً.";
                form.reset();
            }
            alertDiv.style.display = "block";
        });
    });

});