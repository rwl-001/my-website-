document.addEventListener('DOMContentLoaded', () => {
    // 1. BMI Calculation Logic
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');
    const calcBtn = document.getElementById('calc-btn');
    const resultPlaceholder = document.querySelector('.result-placeholder');
    const resultContent = document.querySelector('.result-content');
    const bmiValueEl = document.getElementById('bmi-value');
    const bmiStatusEl = document.getElementById('bmi-status');
    const rangePointer = document.getElementById('range-pointer');

    calcBtn.addEventListener('click', () => {
        const weight = parseFloat(weightInput.value);
        const height = parseFloat(heightInput.value) / 100; // to meters

        if (weight > 0 && height > 0) {
            const bmi = (weight / (height * height)).toFixed(1);
            updateBMIResult(bmi);
        } else {
            alert('Please enter valid weight and height.');
        }
    });

    function updateBMIResult(bmi) {
        resultPlaceholder.classList.add('hidden');
        resultContent.classList.remove('hidden');

        // Animate count up
        let start = 0;
        const end = parseFloat(bmi);
        const duration = 1000;
        const startTime = performance.now();

        function animate(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = (progress * end).toFixed(1);
            bmiValueEl.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }
        requestAnimationFrame(animate);

        // Update status and pointer
        let status = '';
        let pointerPos = 0; // percentage

        if (bmi < 18.5) {
            status = 'Underweight';
            pointerPos = 12.5;
            bmiStatusEl.style.color = '#3498db';
        } else if (bmi >= 18.5 && bmi < 25) {
            status = 'Normal Weight';
            pointerPos = 37.5;
            bmiStatusEl.style.color = '#2ecc71';
        } else if (bmi >= 25 && bmi < 30) {
            status = 'Overweight';
            pointerPos = 62.5;
            bmiStatusEl.style.color = '#f1c40f';
        } else {
            status = 'Obese';
            pointerPos = 87.5;
            bmiStatusEl.style.color = '#e74c3c';
        }

        bmiStatusEl.textContent = status;
        rangePointer.style.left = `${pointerPos}%`;
    }

    // 2. Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Scroll Reveal Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply scroll reveal to sections
    document.querySelectorAll('section, .plan-card, .calculator-card, .result-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Custom reveal class for JS
    document.body.insertAdjacentHTML('beforeend', '<style>.revealed { opacity: 1 !important; transform: translateY(0) !important; }</style>');

    // 4. Newsletter Form
    const newsletterForm = document.getElementById('newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        const btn = newsletterForm.querySelector('button');
        
        btn.innerHTML = '<i data-lucide="check"></i>';
        lucide.createIcons();
        newsletterForm.querySelector('input').value = '';
        alert(`Thanks! We'll send healthy tips to ${email}`);
        
        setTimeout(() => {
            btn.innerHTML = '<i data-lucide="send"></i>';
            lucide.createIcons();
        }, 3000);
    });
});
