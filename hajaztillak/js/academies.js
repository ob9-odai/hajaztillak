/**
 * ============================================================================
 * حجزتلك | HAJAZTILLAK - Sports Academies Module
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', async () => {
  // 1. الصفحة الرئيسية: قسم الأكاديميات المميزة
  if (document.getElementById('featured-academies-grid')) {
    await renderFeaturedAcademies();
  }

  // 2. صفحة استكشاف الأكاديميات
  if (document.getElementById('academies-list-grid')) {
    await initAcademiesExplorePage();
  }

  // 3. صفحة تفاصيل الأكاديمية
  if (document.getElementById('academy-details-container')) {
    await renderAcademyDetailsPage();
  }
});

function createAcademyCardHTML(academy) {
  return `
    <article class="card">
      <div class="card-media">
        <img src="${academy.image}" alt="${academy.name}" loading="lazy">
        <span class="badge-top-right">${academy.sport} • ${academy.city}</span>
        <span class="badge-top-left">${academy.monthlyFee} ${academy.currency}</span>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>📍 ${academy.district}</span>
          <span>👥 ${academy.ageGroups}</span>
        </div>
        <h3 class="card-title">${academy.name}</h3>
        <div class="specs-chips">
          ${academy.programs.slice(0, 2).map(p => `<span class="chip">${p}</span>`).join('')}
        </div>
        <div class="card-footer">
          <a href="academy.html?id=${encodeURIComponent(academy.id)}" class="btn btn-primary btn-sm">تفاصيل الأكاديمية</a>
          <a href="${buildWhatsAppLink(academy.whatsapp, `مرحباً، أود الاستفسار عن التسجيل في ${academy.name} عبر منصة حجزتلك.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">استفسار</a>
        </div>
      </div>
    </article>
  `;
}

async function renderFeaturedAcademies() {
  const container = document.getElementById('featured-academies-grid');
  if (!container) return;

  const academies = await HajaztillakDataService.getFeaturedAcademies();
  container.innerHTML = academies.map(createAcademyCardHTML).join('');
}

async function initAcademiesExplorePage() {
  const grid = document.getElementById('academies-list-grid');
  const countEl = document.getElementById('academiesCount');
  const keywordInput = document.getElementById('academyKeyword');
  const citySelect = document.getElementById('academyCity');
  const sportSelect = document.getElementById('academySport');
  const resetBtn = document.getElementById('resetAcademyFilters');

  async function applyAcademyFilters() {
    const results = await HajaztillakDataService.getAllAcademies({
      keyword: keywordInput.value,
      city: citySelect.value,
      sport: sportSelect.value
    });

    countEl.textContent = `عرض ${results.length} أكاديمية رياضية (بيانات معاينة)`;

    if (results.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>لا توجد أكاديميات مطابقة لخيارات البحث</h3>
          <p style="color: var(--text-muted); margin: 0.65rem 0 1.25rem;">جرّب البحث باسم رياضة أخرى أو اختيار جميع المدن.</p>
          <button type="button" class="btn btn-primary btn-sm" id="resetAcdEmpty">عرض كافة الأكاديميات</button>
        </div>
      `;
      const btn = document.getElementById('resetAcdEmpty');
      if (btn) btn.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = results.map(createAcademyCardHTML).join('');
  }

  function resetFilters() {
    keywordInput.value = '';
    citySelect.value = 'all';
    sportSelect.value = 'all';
    applyAcademyFilters();
  }

  keywordInput.addEventListener('input', applyAcademyFilters);
  citySelect.addEventListener('change', applyAcademyFilters);
  sportSelect.addEventListener('change', applyAcademyFilters);
  resetBtn.addEventListener('click', resetFilters);

  await applyAcademyFilters();
}

async function renderAcademyDetailsPage() {
  const container = document.getElementById('academy-details-container');
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  const academy = id
    ? await HajaztillakDataService.getAcademyById(id)
    : (await HajaztillakDataService.getAllAcademies())[0];

  if (!academy) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>الأكاديمية المطلوبة غير موجودة</h2>
        <a href="academies.html" class="btn btn-primary" style="margin-top: 1rem;">العودة للأكاديميات</a>
      </div>
    `;
    return;
  }

  document.title = `${academy.name} | حجزتلك HAJAZTILLAK`;

  const waUrl = buildWhatsAppLink(
    academy.whatsapp,
    `مرحباً، أرغب بالاستفسار عن البرامج التدريبية في (${academy.name}) عبر منصة حجزتلك.`
  );

  container.innerHTML = `
    <div style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem; color: var(--text-muted); font-size: 0.9rem;">
      <a href="index.html">الرئيسية</a> /
      <a href="academies.html">الأكاديميات</a> /
      <span style="color: var(--accent-neon);">${academy.name}</span>
    </div>

    <div class="details-layout">
      <div>
        <img src="${academy.image}" alt="${academy.name}" class="details-hero-img">

        <div class="info-panel">
          <span class="section-tag">أكاديمية معاينة تجريبية • ${academy.sport}</span>
          <h1 style="font-size: clamp(1.5rem, 3vw, 2.1rem); font-weight: 900; margin-bottom: 0.4rem;">${academy.name}</h1>
          <p style="color: var(--text-muted); margin-bottom: 1rem;">📍 ${academy.city} — ${academy.district}</p>
          <p style="color: var(--text-secondary); line-height: 1.8;">${academy.description}</p>

          <div class="specs-grid">
            <div class="spec-box">
              <span>الفئات العمرية المستهدفة</span>
              <strong>${academy.ageGroups}</strong>
            </div>
            <div class="spec-box">
              <span>أيام وأوقات التدريب</span>
              <strong>${academy.schedule}</strong>
            </div>
          </div>
        </div>

        <div class="info-panel">
          <h2 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 1rem;">البرامج والمسارات التدريبية</h2>
          <ul style="display: flex; flex-direction: column; gap: 0.75rem;">
            ${academy.programs.map(prog => `
              <li style="background: var(--bg-secondary); padding: 0.85rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
                <span style="color: var(--accent-neon); font-weight: 800; margin-left: 0.5rem;">●</span> ${prog}
              </li>
            `).join('')}
          </ul>
          <p style="margin-top: 1.15rem; color: var(--text-muted); font-size: 0.92rem;">
            <strong style="color: var(--text-primary);">الكادر التدريبي:</strong> ${academy.coachesInfo}
          </p>
        </div>
      </div>

      <aside class="sticky-sidebar">
        <div class="info-panel" style="border-color: var(--border-accent);">
          <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 1.25rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
            <span style="color: var(--text-muted);">الاشتراك التقديري</span>
            <strong style="font-size: 1.75rem; font-weight: 900; color: var(--accent-neon);">${academy.monthlyFee} ${academy.currency}</strong>
          </div>

          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
            تواصل مباشرة مع إدارة الأكاديمية لمعرفة مواعيد التقييم والتسجيل:
          </p>

          <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="width: 100%;">
              💬 تواصل عبر واتساب
            </a>
            <a href="tel:${academy.phone}" class="btn btn-primary" style="width: 100%;">
              📞 اتصال بالأكاديمية (${academy.phone})
            </a>
            <a href="academies.html" class="btn btn-ghost" style="width: 100%;">
              ← استكشاف أكاديميات أخرى
            </a>
          </div>
        </div>
      </aside>
    </div>
  `;
}
