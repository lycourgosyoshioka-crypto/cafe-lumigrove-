document.addEventListener('DOMContentLoaded', () => {
  // --- Sticky Header Effect ---
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Hamburger Menu ---
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.classList.toggle('no-scroll');
    });

    // Close menu when link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  // --- Active Nav Link Helper ---
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  let activeFound = false;

  navLinks.forEach(link => {
    // Get the href attribute
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href)) {
      link.classList.add('active');
      activeFound = true;
    } else {
      link.classList.remove('active');
    }
  });

  // Default to first link (index.html) if no matching path is active (e.g. at root '/')
  if (!activeFound && navLinks.length > 0) {
    // Check if we are at root or index
    if (currentPath === '/' || currentPath.endsWith('index.html') || currentPath === '') {
      navLinks[0].classList.add('active');
    }
  }

  // --- Scroll Fade-in Animation (Intersection Observer) ---
  const fadeElems = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    fadeElems.forEach(elem => fadeObserver.observe(elem));
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    fadeElems.forEach(elem => elem.classList.add('active'));
  }

  // --- Menu Page Category Filter ---
  const tabBtns = document.querySelectorAll('.menu-tab-btn');
  const menuItems = document.querySelectorAll('.menu-grid-item');

  if (tabBtns.length > 0 && menuItems.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active class on buttons
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        menuItems.forEach(item => {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.9)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // --- Contact Form Handling ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple Validation Check
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('必須項目をすべて入力してください。');
        return;
      }

      // Simulate sending state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>送信中...</span>';

      setTimeout(() => {
        // Hide form and show success message
        contactForm.style.opacity = '0';
        setTimeout(() => {
          contactForm.style.display = 'none';
          const successDiv = document.createElement('div');
          successDiv.className = 'form-success-message fade-in active';
          successDiv.innerHTML = `
            <div class="success-icon">✓</div>
            <h3>メッセージを送信しました</h3>
            <p>お問い合わせいただきありがとうございます。<br>内容を確認の上、担当者より折り返しご連絡いたします。</p>
            <button class="btn btn-outline" onclick="window.location.reload()">フォームに戻る</button>
          `;
          contactForm.parentNode.appendChild(successDiv);
        }, 300);
      }, 1500);
    });
  }
});
