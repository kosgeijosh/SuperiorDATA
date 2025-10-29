document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeCharts();
        initializeNavigation();
        initializeFAQ();
        initializeCarousel();
        initializeBackToTop();
        initializeAnimations();
        initializeInPageLinks();
        initializeCompaniesCarousel();
        setupFormValidation();
        initializeChatbot();
    } catch (error) {
        console.error('Initialization error:', error);
    }
});

// ==================== CHART FUNCTIONS ====================
function initializeCharts() {
    try {
        const electionCtx = document.getElementById('electionChart')?.getContext('2d');
        if (electionCtx) {
            document.querySelector('.chart-card:nth-child(1)')?.classList.add('loading');
            
            setTimeout(() => {
                window.electionChart = new Chart(electionCtx, {
                    type: 'bar',
                    data: {
                        labels: ['Kenya', 'Uganda', 'Tanzania', 'Rwanda', 'DRC'],
                        datasets: [{
                            label: 'Voter Turnout %',
                            data: [78, 65, 72, 80, 58],
                            backgroundColor: 'rgba(16, 185, 129, 0.7)',
                            borderColor: '#1E3A8A',
                            borderWidth: 1,
                            hoverBackgroundColor: '#10B981'
                        }]
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: { 
                                position: 'top', 
                                labels: { 
                                    font: { size: 12, family: 'Inter', weight: '500' } 
                                } 
                            },
                            title: { display: false },
                            tooltip: {
                                enabled: true,
                                backgroundColor: '#1E3A8A',
                                titleColor: '#FFFFFF',
                                bodyColor: '#FFFFFF',
                                borderColor: '#10B981',
                                borderWidth: 1,
                                cornerRadius: 6,
                                padding: 10,
                                boxPadding: 6,
                                usePointStyle: true,
                                boxWidth: 8,
                                boxHeight: 8,
                                callbacks: {
                                    label: function(context) {
                                        const label = context.dataset.label || '';
                                        const value = context.parsed.y;
                                        const country = context.label;
                                        return `${label}: ${country} - ${value}%`;
                                    }
                                }
                            }
                        },
                        scales: {
                            y: { 
                                beginAtZero: true, 
                                max: 100, 
                                ticks: {
                                    font: { size: 12, family: 'Inter' },
                                    color: '#6B7280'
                                },
                                grid: {
                                    color: '#E5E7EB'
                                }
                            },
                            x: { 
                                ticks: {
                                    font: { size: 12, family: 'Inter' },
                                    color: '#6B7280'
                                },
                                grid: { display: false }
                            }
                        }
                    }
                });
                document.querySelector('.chart-card:nth-child(1)')?.classList.remove('loading');
            }, 1000);
        }

        const profitCtx = document.getElementById('profitChart')?.getContext('2d');
        if (profitCtx) {
            document.querySelector('.chart-card:nth-child(2)')?.classList.add('loading');
            
            setTimeout(() => {
                window.profitChart = new Chart(profitCtx, {
                    type: 'line',
                    data: {
                        labels: ['2020', '2021', '2022', '2023', '2024'],
                        datasets: [{
                            label: 'East Africa',
                            data: [100, 115, 135, 160, 185],
                            borderColor: '#10B981',
                            backgroundColor: 'rgba(16, 185, 129, 0.2)',
                            fill: true,
                            tension: 0.4
                        }, {
                            label: 'Central Africa',
                            data: [100, 108, 120, 138, 155],
                            borderColor: '#1E3A8A',
                            backgroundColor: 'rgba(30, 58, 138, 0.2)',
                            fill: true,
                            tension: 0.4
                        }]
                    },
                    options: {
                        responsive: true,
                        plugins: {
                            legend: { position: 'top' },
                            title: { display: false },
                            tooltip: { mode: 'index', intersect: false }
                        },
                        interaction: {
                            mode: 'index',
                            intersect: false
                        },
                        scales: {
                            y: { 
                                beginAtZero: false,
                                ticks: { font: { size: 12, family: 'Inter' }, color: '#6B7280' },
                                grid: { color: '#E5E7EB' }
                            },
                            x: { 
                                ticks: { font: { size: 12, family: 'Inter' }, color: '#6B7280' },
                                grid: { display: false }
                            }
                        }
                    }
                });
                document.querySelector('.chart-card:nth-child(2)')?.classList.remove('loading');
            }, 1200);
        }
    } catch (error) {
        console.error('Chart initialization error:', error);
        const chartContainers = document.querySelectorAll('.chart-card');
        chartContainers.forEach(container => {
            container.innerHTML = '<div class="chart-error">Failed to load charts. Please refresh the page.</div>';
        });
    }
}

function filterVoterChart(country) {
    try {
        const buttons = document.querySelectorAll('.chart-filters button');
        buttons.forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');

        const data = {
            all: [78, 65, 72, 80, 58],
            kenya: [78, 78, 78, 78, 78],
            uganda: [65, 65, 65, 65, 65],
            tanzania: [72, 72, 72, 72, 72],
            rwanda: [80, 80, 80, 80, 80],
            drc: [58, 58, 58, 58, 58]
        };
        const labels = {
            all: ['Kenya', 'Uganda', 'Tanzania', 'Rwanda', 'DRC'],
            kenya: ['2020', '2021', '2022', '2023', '2024'],
            uganda: ['2020', '2021', '2022', '2023', '2024'],
            tanzania: ['2020', '2021', '2022', '2023', '2024'],
            rwanda: ['2020', '2021', '2022', '2023', '2024'],
            drc: ['2020', '2021', '2022', '2023', '2024']
        };

        if (window.electionChart) {
            window.electionChart.data.labels = labels[country] || labels.all;
            window.electionChart.data.datasets[0].data = data[country] || data.all;
            window.electionChart.data.datasets[0].label = country.charAt(0).toUpperCase() + country.slice(1) + ' Voter Turnout %';
            window.electionChart.update();
        }
    } catch (error) {
        console.error('Chart filter error:', error);
    }
}

function filterProfitChart(region) {
    try {
        const buttons = document.querySelectorAll('.chart-filters button');
        buttons.forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');

        const data = {
            all: [100, 115, 135, 160, 185],
            east: [100, 115, 135, 160, 185],
            central: [100, 108, 120, 138, 155]
        };
        const labels = ['2020', '2021', '2022', '2023', '2024'];

        if (window.profitChart) {
            window.profitChart.data.labels = labels;
            window.profitChart.data.datasets[0].data = data[region] || data.all;
            window.profitChart.data.datasets[0].label = region.charAt(0).toUpperCase() + region.slice(1) + ' Profit Growth';
            window.profitChart.update();
        }
    } catch (error) {
        console.error('Profit chart filter error:', error);
    }
}

// ==================== FORM VALIDATION ====================
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput) {
            emailInput.addEventListener('blur', validateEmailField);
        }
        
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
    });
}

function validateEmailField(e) {
    const email = e.target.value;
    const errorElement = e.target.parentNode.querySelector('.error-message') || createErrorElement(e.target);
    
    if (!email) {
        showError(errorElement, 'Email is required');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showError(errorElement, 'Please enter a valid email address');
        return false;
    }
    
    hideError(errorElement);
    return true;
}

function validateForm(form) {
    const emailInput = form.querySelector('input[type="email"]');
    let isValid = true;
    
    if (emailInput) {
        if (!validateEmailField({ target: emailInput })) {
            isValid = false;
        }
    }
    
    return isValid;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function createErrorElement(input) {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    input.parentNode.appendChild(errorElement);
    return errorElement;
}

function showError(errorElement, message) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    errorElement.previousElementSibling.style.borderColor = '#EF4444';
}

function hideError(errorElement) {
    errorElement.style.display = 'none';
    errorElement.previousElementSibling.style.borderColor = '';
}

// ==================== CHATBOT AI ====================
function initializeChatbot() {
    const chatbotButton = document.querySelector('.chatbot-button');
    const closeChat = document.querySelector('.close-chat');
    const sendButton = document.querySelector('.send-button');
    const chatInput = document.querySelector('#chatbot-input');

    if (chatbotButton) {
        chatbotButton.addEventListener('click', toggleChatbot);
    }
    if (closeChat) {
        closeChat.addEventListener('click', toggleChatbot);
    }
    if (sendButton && chatInput) {
        sendButton.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }
}

function toggleChatbot() {
    const chatbotWindow = document.querySelector('.chatbot-window');
    chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
}

function sendMessage() {
    const chatInput = document.querySelector('#chatbot-input');
    const chatMessages = document.querySelector('.chatbot-messages');
    const message = chatInput.value.trim();

    if (!message) return;

    // Add user message
    addMessage(message, 'user-message');
    chatInput.value = '';

    // Generate bot response
    setTimeout(() => {
        const response = generateResponse(message);
        addMessage(response, 'bot-message');
    }, 1000);
}

function addMessage(text, className) {
    const chatMessages = document.querySelector('.chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${className}`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    const responses = {
        'hello': 'Hello! How can I help you with Superior Data services today?',
        'hi': 'Hi there! What would you like to know about our data analytics services?',
        'service': 'We offer Election Analytics, Business Intelligence, and Custom Data Solutions for East and Central Africa.',
        'election': 'Our election analytics include voter turnout prediction, fraud detection, and campaign optimization using AI models.',
        'business': 'Our business intelligence services provide market entry data and investment analytics for African markets.',
        'price': 'Please contact us at info@superiordata.co.ke for custom pricing based on your specific needs.',
        'cost': 'We offer customized pricing. Email us at info@superiordata.co.ke for a quote.',
        'contact': 'You can reach us at: Email: info@superiordata.co.ke | Phone: +254 700 123 456 | Nairobi, Kenya',
        'email': 'Our email is info@superiordata.co.ke - we typically respond within 24 hours.',
        'phone': 'Call us at +254 700 123 456 during business hours (9 AM - 5 PM EAT).',
        'location': 'We are based in Nairobi, Kenya, serving East and Central Africa.',
        'africa': 'We specialize in data analytics for East and Central African markets including Kenya, Uganda, Tanzania, Rwanda, and DRC.',
        'data': 'We provide trusted data insights through AI-driven models, IoT sensors, and real-time analytics.',
        'analytics': 'Our analytics services cover elections, business intelligence, and custom data solutions with 85-92% accuracy.',
        'default': 'I can help with information about our services, pricing, contact details, or data analytics in Africa. What would you like to know?'
    };

    for (const [keyword, response] of Object.entries(responses)) {
        if (lowerMessage.includes(keyword)) {
            return response;
        }
    }
    
    return responses.default;
}

// ==================== EXISTING FUNCTIONS ====================
function initializeNavigation() {
    try {
        const links = document.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('click', function () {
                links.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });
    } catch (error) {
        console.error('Navigation initialization error:', error);
    }
}

function initializeFAQ() {
    try {
        const questions = document.querySelectorAll('.faq-question');
        questions.forEach(q => {
            q.addEventListener('click', () => {
                const item = q.closest('.faq-item');
                const answer = q.nextElementSibling;
                const icon = q.querySelector('i');

                item.classList.toggle('active');
                icon.classList.toggle('fa-chevron-down');
                icon.classList.toggle('fa-chevron-up');
            });
        });
    } catch (error) {
        console.error('FAQ initialization error:', error);
    }
}

function initializeCarousel() {
    try {
        const track = document.querySelector('.testimonial-track');
        const slides = document.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.carousel-dot');
        if (!track || slides.length === 0) return;

        let currentSlide = 0;

        function goToSlide(slideIndex) {
            track.style.transform = `translateX(-${slideIndex * 100}%)`;
            dots.forEach(dot => dot.classList.remove('active'));
            dots[slideIndex].classList.add('active');
            currentSlide = slideIndex;
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => goToSlide(index));
        });

        setInterval(() => {
            let next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }, 5000);
    } catch (error) {
        console.error('Carousel initialization error:', error);
    }
}

function initializeCompaniesCarousel() {
    try {
        const track = document.querySelector('.carousel-track');
        if (!track) return;

        track.addEventListener('animationiteration', () => {
            track.style.transition = 'none';
            track.style.transform = 'translateX(0)';
            setTimeout(() => {
                track.style.transition = 'transform 20s linear';
            }, 0);
        });
    } catch (error) {
        console.error('Companies carousel error:', error);
    }
}

function initializeBackToTop() {
    try {
        const backToTop = document.querySelector('.back-to-top');
        if (backToTop) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            });
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    } catch (error) {
        console.error('Back to top error:', error);
    }
}

function initializeAnimations() {
    try {
        const sections = document.querySelectorAll('section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, { threshold: 0.1 });
        sections.forEach(section => observer.observe(section));
    } catch (error) {
        console.error('Animations error:', error);
    }
}

function initializeInPageLinks() {
    try {
        document.querySelectorAll('a[href*="#"]').forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });
    } catch (error) {
        console.error('In-page links error:', error);
    }
}