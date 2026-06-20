document.addEventListener('DOMContentLoaded', () => {

  // Custom Cursor
  const cursor = document.querySelector('.cursor');
  const hoverables = document.querySelectorAll('a, button, .service-card, .feature-tag, .about-img');

  if(window.innerWidth > 900) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    hoverables.forEach(item => {
      item.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
      });
      item.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
      });
    });
  }

  // Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal');

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });

  // Dynamic Marquee Content
  const marquee = document.querySelector('.marquee-content');
  if(marquee) {
    const text = "&nbsp;VELTRIX GYM & WELLNESS &bull; ADULT SPORTS &bull; AEROBICS &bull; PERSONAL TRAINING &bull; WEIGHT TRAINING &bull; YOGA &bull; ZUMBA &bull; ";
    // repeat the text multiple times for continuous effect
    marquee.innerHTML = text.repeat(10);
  }

});
