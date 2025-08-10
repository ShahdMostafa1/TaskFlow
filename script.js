//script.js
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (!this.classList.contains('select')) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const targetRect = targetElement.getBoundingClientRect();
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                const offset = targetRect.top + scrollTop - (window.innerHeight / 2) + (targetElement.offsetHeight / 2);
                
                window.scrollTo({
                    top: offset,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// IntersectionObserver for animations
const animatedElements = document.querySelectorAll('.animate');

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

animatedElements.forEach((el, index) => {
    el.style.transitionDelay = `${index * 100}ms`;
    observer.observe(el);
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.08)';
    }
});

document.querySelectorAll('.pricing-card .select').forEach(button => {
    button.addEventListener('click', function(e) {
       
        e.stopPropagation();
        
   
        this.classList.add('clicked');
        setTimeout(() => {
            this.classList.remove('clicked');
        }, 300);
        e.stopPropagation();
    
        const planName = this.closest('.pricing-card').querySelector('h3').textContent;
        
        console.log(`Selected plan: ${planName}`);
    
        alert(`You selected the ${planName} plan successfully!`);
         return true;
    });
});

const style = document.createElement('style');
style.textContent = `
    .pricing-card .select.clicked {
        transform: scale(0.95);
        background-color: var(--primary-dark);
        transition: transform 0.2s ease, background-color 0.2s ease;
    }
    
    .pricing-card .select {
        transition: transform 0.2s ease, background-color 0.2s ease;
    }
`;
document.head.appendChild(style);