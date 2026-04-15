/**
 * EcoVolt Solar Website - Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Solar Savings Calculator ---
    const billInput = document.getElementById('billInput');
    const billVal = document.getElementById('billVal');
    const yearSave = document.getElementById('yearSave');
    const totalSave = document.getElementById('totalSave');
    const co2Val = document.getElementById('co2Val');

    const updateCalculator = () => {
        const bill = parseInt(billInput.value);
        billVal.textContent = bill;
        
        // Logical Estimates
        const annualSavings = (bill * 12) * 0.9;
        const savings20Year = annualSavings * 20;
        const tonsCo2 = (bill / 50) * 1.2;

        yearSave.textContent = `$${Math.round(annualSavings).toLocaleString()}`;
        totalSave.textContent = `$${Math.round(savings20Year).toLocaleString()}`;
        co2Val.textContent = tonsCo2.toFixed(1);
    };

    if (billInput) {
        billInput.addEventListener('input', updateCalculator);
    }

    // --- Form Handling ---
    const quoteForm = document.getElementById('quoteForm');
    const successMsg = document.getElementById('successMsg');

    if (quoteForm && successMsg) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            quoteForm.classList.add('hidden');
            successMsg.classList.remove('hidden');
        });
    }

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card-reveal').forEach(card => {
        // Set initial state
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
    });
});