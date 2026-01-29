// Main JavaScript file for StudentWorks landing page
document.addEventListener('DOMContentLoaded', function() {
    // Calculator functionality
    const projectTypeSelect = document.getElementById('project-type');
    const urgencySelect = document.getElementById('urgency');
    const designCheckbox = document.getElementById('design');
    const domainCheckbox = document.getElementById('domain');
    const hostingCheckbox = document.getElementById('hosting');
    const totalPriceElement = document.getElementById('total-price');
    const deliveryTimeElement = document.getElementById('delivery-time');
    const discussBtn = document.getElementById('discuss-btn');

    // Base prices for different project types
    const basePrices = {
        'landing': 15000,
        'multipage': 25000,
        'backend': 35000
    };

    // Delivery times for different project types
    const baseTimes = {
        'landing': 7,
        'multipage': 10,
        'backend': 14
    };

    // Calculate total price and delivery time
    function calculateTotal() {
        let total = basePrices[projectTypeSelect.value];
        let days = baseTimes[projectTypeSelect.value];

        // Apply urgency multiplier
        if (urgencySelect.value === 'urgent') {
            total *= 1.25; // +25% for urgent
            days = Math.ceil(days / 2); // Approximately half the time
        }

        // Add extra services
        if (designCheckbox.checked) total += 2000;
        if (domainCheckbox.checked) total += 500;
        if (hostingCheckbox.checked) total += 1000;

        // Update display
        totalPriceElement.textContent = Math.round(total).toLocaleString();
        deliveryTimeElement.textContent = days;
    }

    // Add event listeners to all calculator elements
    projectTypeSelect.addEventListener('change', calculateTotal);
    urgencySelect.addEventListener('change', calculateTotal);
    designCheckbox.addEventListener('change', calculateTotal);
    domainCheckbox.addEventListener('change', calculateTotal);
    hostingCheckbox.addEventListener('change', calculateTotal);

    // Initialize calculator
    calculateTotal();

    // Discuss button functionality
    discussBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get selected values for summary
        const projectType = projectTypeSelect.options[projectTypeSelect.selectedIndex].text;
        const urgency = urgencySelect.options[urgencySelect.selectedIndex].text;
        
        let extras = [];
        if (designCheckbox.checked) extras.push('Дизайн в Figma');
        if (domainCheckbox.checked) extras.push('Регистрация домена');
        if (hostingCheckbox.checked) extras.push('Помощь с хостингом');
        
        // Create summary message
        const summary = `
            Тип проекта: ${projectType}
            Срочность: ${urgency}
            Доп. услуги: ${extras.length > 0 ? extras.join(', ') : 'Нет'}
            Примерная стоимость: ${totalPriceElement.textContent} руб.
            Срок: ${deliveryTimeElement.textContent} дней
        `;
        
        // In a real implementation, this would open a chat or send data to backend
        alert(`Детали вашего заказа:\n${summary}\n\nМы свяжемся с вами в Telegram для обсуждения деталей.`);
    });

    // FAQ accordion functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const toggle = question.querySelector('.faq-toggle');
            
            // Toggle active class on answer
            answer.classList.toggle('active');
            
            // Change toggle icon
            if (answer.classList.contains('active')) {
                toggle.textContent = '-';
            } else {
                toggle.textContent = '+';
            }
            
            // Close other FAQ items
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question) {
                    const otherAnswer = otherQuestion.parentElement.querySelector('.faq-answer');
                    const otherToggle = otherQuestion.querySelector('.faq-toggle');
                    
                    otherAnswer.classList.remove('active');
                    otherToggle.textContent = '+';
                }
            });
        });
    });

    // Mobile menu toggle functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Account for fixed header
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (hamburger && navMenu) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // Form validation for brief page if linked
    const briefForms = document.querySelectorAll('form[action*="brief"]');
    briefForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Basic validation would go here
            // This is just a placeholder for the form submission logic
        });
    });

    // Animation on scroll for key elements
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe key sections for animations
    document.querySelectorAll('.card, .portfolio-card, .timeline-item').forEach(el => {
        observer.observe(el);
    });

    // Add animation class for CSS transitions
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .card, .portfolio-card, .timeline-item {
            opacity: 0;
            transform: translateY(20px);
        }
    `;
    document.head.appendChild(style);

    console.log('StudentWorks landing page initialized successfully.');
});