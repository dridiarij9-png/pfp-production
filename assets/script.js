const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);
});

const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(el => revealObserver.observe(el));
}

const form = document.getElementById('contactForm') || document.getElementById('portfolioForm');
const successMessage = document.getElementById('successMessage');
if (form && successMessage) {
  form.addEventListener('submit', function(e){
    e.preventDefault();
    successMessage.classList.add('visible');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
