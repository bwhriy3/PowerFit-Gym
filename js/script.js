const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const modal = document.getElementById('bmiModal');
const closeBtn = document.querySelector('.close');
const openModalBtn = document.getElementById('openModal');
const themeToggle = document.getElementById('themeToggle');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
}

if (openModalBtn) {
    openModalBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modal.style.display = 'block';
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
}

window.addEventListener('click', function(e) {
    if (e.target == modal) {
        modal.style.display = 'none';
    }
});

function showSlide(n) {
    if (slides.length === 0) return;
    
    if (n >= slides.length) {
        currentSlide = 0;
    }
    if (n < 0) {
        currentSlide = slides.length - 1;
    }
    
    slides.forEach(function(slide) {
        slide.classList.remove('active');
    });
    
    slides[currentSlide].classList.add('active');
}

if (prevBtn) {
    prevBtn.addEventListener('click', function() {
        currentSlide--;
        showSlide(currentSlide);
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', function() {
        currentSlide++;
        showSlide(currentSlide);
    });
}

setInterval(function() {
    if (slides.length > 0) {
        currentSlide++;
        showSlide(currentSlide);
    }
}, 5000);

const bmiForm = document.getElementById('bmiForm');
if (bmiForm) {
    bmiForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const weight = parseFloat(document.getElementById('weight').value);
        const height = parseFloat(document.getElementById('height').value);
        
        if (weight > 0 && height > 0) {
            const heightM = height / 100;
            const bmi = (weight / (heightM * heightM)).toFixed(1);
            
            let category = '';
            
            if (bmi < 18.5) {
                category = 'Underweight';
            } else if (bmi < 25) {
                category = 'Normal';
            } else if (bmi < 30) {
                category = 'Overweight';
            } else {
                category = 'Obese';
            }
            
            document.getElementById('bmiResult').innerHTML = 
                '<h3>Your BMI: ' + bmi + '</h3><p>Category: ' + category + '</p>';
        }
    });
}

if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

const membershipForm = document.getElementById('membershipForm');
if (membershipForm) {
    membershipForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('firstName').value;
        const email = document.getElementById('email').value;
        const terms = document.getElementById('terms').checked;
        
        if (firstName.length < 2) {
            alert('Please enter your name');
            return;
        }
        
        if (!email.includes('@')) {
            alert('Please enter valid email');
            return;
        }
        
        if (!terms) {
            alert('Please accept terms');
            return;
        }
        
        alert('Registration successful!');
        membershipForm.reset();
    });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const message = document.getElementById('message').value;
        
        if (name.length < 3) {
            alert('Please enter your name');
            return;
        }
        
        if (message.length < 10) {
            alert('Message too short');
            return;
        }
        
        alert('Message sent!');
        contactForm.reset();
    });
}

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(function(item) {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', function() {
        item.classList.toggle('active');
    });
});