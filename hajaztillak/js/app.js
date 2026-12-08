/**
 * ============================================================================
 * حجزتلك | HAJAZTILLAK - Core UI & Navigation Controller
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  renderSharedHeader();
  renderSharedFooter();
  initMobileNav();
});

function getCurrentPageName() {
  const path = window.location.pathname;
  const page = path.split('/').pop();
  return page === '' ? 'index.html' : page;
}

function renderSharedHeader() {
  const headerContainer = document.getElementById('app-header');
  if (!headerContainer) return;

  const current = getCurrentPageName();
  const navItems = [
    { href: 'index.html', label: 'الرئيسية' },
    { href: 'explore.html', label: 'استكشف الملاعب' },
    { href: 'academies.html', label: 'الأكاديميات' },
    { href: 'about.html', label: 'من نحن' },
    { href: 'contact.html', label: 'تواصل معنا' }
  ];

  const linksHtml = navItems.map(item => {
    const isActive = current === item.href ? 'active' : '';
    return `<li><a href="${item.href}" class="${isActive}">${item.label}</a></li>`;
  }).join('');

  headerContainer.innerHTML = `
    <header class="site-header">
      <div class="container navbar">
        <a href="index.html" class="brand" aria-label="حجزتلك الرئيسية">
          <img src="assets/icons/logo.svg" alt="شعار حجزتلك">
          <div class="brand-text">
            <span class="brand-title">حجزتلك <span class="en ltr-en">| HAJAZTILLAK 🇯🇴</span></span>
            <span class="brand-sub">ملعبك أقرب مما تتخيل</span>
          </div>
        </a>

        <nav aria-label="القائمة الرئيسية">
          <ul class="nav-links" id="navLinks">
            ${linksHtml}
          </ul>
        </nav>

        <div class="nav-actions">
          <a href="contact.html#partner" class="btn btn-outline btn-sm">أضف ملعبك</a>
          <a href="explore.html" class="btn btn-primary btn-sm">ابحث عن ملعب</a>
          <button class="mobile-toggle" id="mobileToggle" aria-label="فتح القائمة" aria-expanded="false">☰</button>
        </div>
      </div>
    </header>
  `;
}

function renderSharedFooter() {
  const footerContainer = document.getElementById('app-footer');
  if (!footerContainer) return;

  footerContainer.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a href="index.html" class="brand" style="margin-bottom: 1rem;">
              <img src="assets/icons/logo.svg" alt="شعار حجزتلك">
              <div class="brand-text">
                <span class="brand-title">حجزتلك <span class="en ltr-en">| HAJAZTILLAK 🇯🇴</span></span>
                <span class="brand-sub">ملعبك أقرب مما تتخيل</span>
              </div>
            </a>
            <p style="color: var(--text-muted); font-size: 0.92rem; max-width: 340px;">
              منصة تقنية رياضية أردنية متخصصة في اكتشاف الملاعب والأكاديميات الرياضية، مقارنة المواصفات والأسعار، والتواصل المباشر في جميع محافظات المملكة.
            </p>
            <div class="social-links" aria-label="حسابات التواصل الاجتماعي">
              <a href="contact.html" title="Instagram" class="ltr-en">IG</a>
              <a href="contact.html" title="X / Twitter" class="ltr-en">X</a>
              <a href="contact.html" title="Facebook" class="ltr-en">FB</a>
              <a href="contact.html" title="LinkedIn" class="ltr-en">IN</a>
            </div>
          </div>

          <div class="footer-col">
            <h4>روابط سريعة</h4>
            <ul>
              <li><a href="index.html">الرئيسية</a></li>
              <li><a href="explore.html">استكشف الملاعب</a></li>
              <li><a href="academies.html">الأكاديميات الرياضية</a></li>
              <li><a href="about.html">من نحن</a></li>
              <li><a href="contact.html">تواصل معنا</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>المدن الرئيسية</h4>
            <ul>
              <li><a href="explore.html?city=عمّان">ملاعب عمّان</a></li>
              <li><a href="explore.html?city=إربد">ملاعب إربد</a></li>
              <li><a href="explore.html?city=الزرقاء">ملاعب الزرقاء</a></li>
              <li><a href="explore.html?city=العقبة">ملاعب العقبة</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>تواصل مع فريقنا</h4>
            <ul>
              <li style="color: var(--text-muted); font-size: 0.92rem;">📍 عمّان، المملكة الأردنية الهاشمية</li>
              <li><a href="tel:+962790000000" dir="ltr">+962 79 000 0000</a></li>
              <li><a href="mailto:hello@hajaztillak.jo" class="ltr-en">hello@hajaztillak.jo</a></li>
              <li style="margin-top: 0.75rem;"><a href="contact.html#partner" style="color: var(--accent-neon); font-weight: 700;">← سجّل منشأتك الرياضية</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2026 حجزتلك | HAJAZTILLAK 🇯🇴 — جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  `;
}

function initMobileNav() {
  const toggleBtn = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.textContent = isOpen ? '✕' : '☰';
  });
}

function buildWhatsAppLink(phone, text) {
  const cleanPhone = String(phone).replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
