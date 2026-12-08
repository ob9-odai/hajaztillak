/**
 * ============================================================================
 * حجزتلك | HAJAZTILLAK - Stadiums UI & Filtering Module
 * ============================================================================
 */

let selectedForCompare = [];

document.addEventListener('DOMContentLoaded', async () => {
  // 1. الصفحة الرئيسية: الملاعب المميزة + المدن + نموذج البحث السريع
  if (document.getElementById('featured-stadiums-grid')) {
    await renderFeaturedStadiums();
    await renderCitiesGrid();
    initHeroSearchForm();
  }

  // 2. صفحة استكشاف الملاعب: الفلاتر والنتائج والمقارنة
  if (document.getElementById('explore-stadiums-grid')) {
    await initExploreStadiumsPage();
  }

  // 3. صفحة تفاصيل الملعب
  if (document.getElementById('stadium-details-container')) {
    await renderStadiumDetailsPage();
  }
});

function createStadiumCardHTML(stadium, allowCompare = false) {
  const isCompared = selectedForCompare.includes(stadium.id);
  const compareBtn = allowCompare
    ? `<button type="button" class="btn btn-ghost btn-sm compare-toggle-btn" data-id="${stadium.id}" style="${isCompared ? 'border-color: var(--accent-neon); color: var(--accent-neon);' : ''}">
         ${isCompared ? '✓ في المقارنة' : '+ قارن'}
       </button>`
    : '';

  return `
    <article class="card">
      <div class="card-media">
        <img src="${stadium.image}" alt="${stadium.name}" loading="lazy">
        <span class="badge-top-right">${stadium.sport} • ${stadium.city}</span>
        <span class="badge-top-left">${stadium.pricePerHour} ${stadium.currency} / ساعة</span>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>📍 ${stadium.district}</span>
          <span>⭐ ${stadium.rating} (${stadium.reviewsCount})</span>
        </div>
        <h3 class="card-title">${stadium.name}</h3>
        <div class="specs-chips">
          <span class="chip">${stadium.format}</span>
          <span class="chip">${stadium.surface}</span>
        </div>
        <div class="card-footer">
          <a href="stadium.html?id=${encodeURIComponent(stadium.id)}" class="btn btn-primary btn-sm">عرض التفاصيل</a>
          ${compareBtn}
        </div>
      </div>
    </article>
  `;
}

async function renderFeaturedStadiums() {
  const container = document.getElementById('featured-stadiums-grid');
  if (!container) return;

  const stadiums = await HajaztillakDataService.getFeaturedStadiums();
  container.innerHTML = stadiums.map(s => createStadiumCardHTML(s, false)).join('');
}

async function renderCitiesGrid() {
  const container = document.getElementById('cities-grid');
  if (!container) return;

  const cities = await HajaztillakDataService.getCities();
  container.innerHTML = cities.map(city => `
    <a href="explore.html?city=${encodeURIComponent(city.name)}" class="city-card">
      <img src="${city.image}" alt="ملاعب ${city.name}" loading="lazy">
      <div class="city-card-info">
        <div>
          <h3>${city.name}</h3>
          <span>${city.countLabel}</span>
        </div>
        <span class="btn btn-primary btn-sm">استكشف ←</span>
      </div>
    </a>
  `).join('');
}

function initHeroSearchForm() {
  const form = document.getElementById('heroSearchForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const keyword = document.getElementById('heroKeyword').value.trim();
    const city = document.getElementById('heroCity').value;
    const sport = document.getElementById('heroSport').value;

    const params = new URLSearchParams();
    if (keyword) params.set('q', keyword);
    if (city && city !== 'all') params.set('city', city);
    if (sport && sport !== 'all') params.set('sport', sport);

    window.location.href = `explore.html?${params.toString()}`;
  });
}
async function initExploreStadiumsPage() {
  const grid = document.getElementById('explore-stadiums-grid');
  const countEl = document.getElementById('resultsCount');
  const keywordInput = document.getElementById('filterKeyword');
  const citySelect = document.getElementById('filterCity');
  const sportSelect = document.getElementById('filterSport');
  const priceInput = document.getElementById('filterMaxPrice');
  const resetBtn = document.getElementById('resetFiltersBtn');

  // قراءة معاملات الرابط (URL Query Params)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('q')) keywordInput.value = urlParams.get('q');
  if (urlParams.has('city')) citySelect.value = urlParams.get('city');
  if (urlParams.has('sport')) sportSelect.value = urlParams.get('sport');

  async function applyFilters() {
    const filters = {
      keyword: keywordInput.value,
      city: citySelect.value,
      sport: sportSelect.value,
      maxPrice: priceInput.value
    };

    const stadiums = await HajaztillakDataService.getAllStadiums(filters);
    countEl.textContent = `تم العثور على ${stadiums.length} منشأة رياضية (بيانات معاينة)`;

    if (stadiums.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3 style="margin-bottom: 0.5rem;">لا توجد ملاعب مطابقة لخيارات البحث الحالية</h3>
          <p style="color: var(--text-muted); margin-bottom: 1.25rem;">جرّب تغيير المدينة أو نوع الرياضة أو إعادة ضبط الفلاتر.</p>
          <button type="button" class="btn btn-primary btn-sm" id="emptyResetBtn">عرض جميع الملاعب</button>
        </div>
      `;
      const emptyBtn = document.getElementById('emptyResetBtn');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', () => {
          resetAll();
        });
      }
      return;
    }

    grid.innerHTML = stadiums.map(s => createStadiumCardHTML(s, true)).join('');
    bindCompareButtons();
  }

  function resetAll() {
    keywordInput.value = '';
    citySelect.value = 'all';
    sportSelect.value = 'all';
    priceInput.value = '';
    window.history.replaceState({}, '', 'explore.html');
    applyFilters();
  }

  keywordInput.addEventListener('input', applyFilters);
  citySelect.addEventListener('change', applyFilters);
  sportSelect.addEventListener('change', applyFilters);
  priceInput.addEventListener('input', applyFilters);
  resetBtn.addEventListener('click', resetAll);

  initCompareModalControls();
  await applyFilters();
}

function bindCompareButtons() {
  document.querySelectorAll('.compare-toggle-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-id');
      if (selectedForCompare.includes(id)) {
        selectedForCompare = selectedForCompare.filter(item => item !== id);
      } else {
        if (selectedForCompare.length >= 3) {
          alert('يمكنك مقارنة 3 ملاعب كحد أقصى في نفس الوقت.');
          return;
        }
        selectedForCompare.push(id);
      }
      updateCompareDrawer();
      // تحديث حالة الأزرار بصرياً
      document.querySelectorAll('.compare-toggle-btn').forEach(b => {
        const bId = b.getAttribute('data-id');
        const active = selectedForCompare.includes(bId);
        b.textContent = active ? '✓ في المقارنة' : '+ قارن';
        b.style.borderColor = active ? 'var(--accent-neon)' : '';
        b.style.color = active ? 'var(--accent-neon)' : '';
      });
    });
  });
}

function updateCompareDrawer() {
  const drawer = document.getElementById('compareDrawer');
  const countSpan = document.getElementById('compareCountText');
  if (!drawer || !countSpan) return;

  if (selectedForCompare.length > 0) {
    drawer.classList.add('visible');
    countSpan.textContent = `تم اختيار (${selectedForCompare.length}) ملاعب للمقارنة`;
  } else {
    drawer.classList.remove('visible');
  }
}

function initCompareModalControls() {
  const openBtn = document.getElementById('openCompareModalBtn');
  const clearBtn = document.getElementById('clearCompareBtn');
  const closeBtn = document.getElementById('closeCompareModalBtn');
  const backdrop = document.getElementById('compareModalBackdrop');
  const bodyContainer = document.getElementById('compareModalBody');

  if (!openBtn || !backdrop) return;

  openBtn.addEventListener('click', async () => {
    if (selectedForCompare.length < 2) {
      alert('يرجى اختيار ملعبين على الأقل لإجراء المقارنة.');
      return;
    }

    const items = await Promise.all(
      selectedForCompare.map(id => HajaztillakDataService.getStadiumById(id))
    );
    const validItems = items.filter(Boolean);

    bodyContainer.innerHTML = `
      <div style="overflow-x: auto;">
        <table class="compare-table">
          <thead>
            <tr>
              <th>المواصفة</th>
              ${validItems.map(s => `<th style="color: var(--accent-neon); font-size: 1rem;">${s.name}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>المدينة والحي</th>
              ${validItems.map(s => `<td>${s.city} — ${s.district}</td>`).join('')}
            </tr>
            <tr>
              <th>نوع الرياضة</th>
              ${validItems.map(s => `<td>${s.sport} (${s.format})</td>`).join('')}
            </tr>
            <tr>
              <th>السعر / ساعة</th>
              ${validItems.map(s => `<td><strong style="color: var(--accent-neon);">${s.pricePerHour} ${s.currency}</strong></td>`).join('')}
            </tr>
            <tr>
              <th>نوع الأرضية</th>
              ${validItems.map(s => `<td>${s.surface}</td>`).join('')}
            </tr>
            <tr>
              <th>الإضاءة</th>
              ${validItems.map(s => `<td>${s.lighting}</td>`).join('')}
            </tr>
            <tr>
              <th>الإجراء</th>
              ${validItems.map(s => `<td><a href="stadium.html?id=${encodeURIComponent(s.id)}" class="btn btn-primary btn-sm">التفاصيل</a></td>`).join('')}
            </tr>
          </tbody>
        </table>
      </div>
    `;
    backdrop.classList.add('open');
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      selectedForCompare = [];
      updateCompareDrawer();
      document.querySelectorAll('.compare-toggle-btn').forEach(b => {
        b.textContent = '+ قارن';
        b.style.borderColor = '';
        b.style.color = '';
      });
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => backdrop.classList.remove('open'));
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
}

async function renderStadiumDetailsPage() {
  const container = document.getElementById('stadium-details-container');
  const params = new URLSearchParams(window.location.search);
  const stadiumId = params.get('id');

  const stadium = stadiumId
    ? await HajaztillakDataService.getStadiumById(stadiumId)
    : (await HajaztillakDataService.getAllStadiums())[0];

  if (!stadium) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>الملعب المطلوب غير متوفر</h2>
        <p style="color: var(--text-muted); margin: 0.75rem 0 1.5rem;">قد يكون الرابط غير صحيح أو تمت إزالة المنشأة.</p>
        <a href="explore.html" class="btn btn-primary">العودة لاستكشاف الملاعب</a>
      </div>
    `;
    return;
  }

  document.title = `${stadium.name} | حجزتلك HAJAZTILLAK`;

  const waUrl = buildWhatsAppLink(
    stadium.whatsapp,
    `مرحباً، أرغب بالاستفسار عن توفر المواعيد في (${stadium.name}) عبر منصة حجزتلك.`
  );

  container.innerHTML = `
    <div style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem; color: var(--text-muted); font-size: 0.9rem;">
      <a href="index.html">الرئيسية</a> /
      <a href="explore.html">استكشف الملاعب</a> /
      <span style="color: var(--accent-neon);">${stadium.name}</span>
    </div>

    <div class="details-layout">
      <div>
        <img src="${stadium.image}" alt="${stadium.name}" class="details-hero-img">

        <div class="info-panel">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
            <div>
              <span class="section-tag">منشأة معاينة تجريبية • ${stadium.sport}</span>
              <h1 style="font-size: clamp(1.5rem, 3vw, 2.1rem); font-weight: 900;">${stadium.name}</h1>
              <p style="color: var(--text-muted);">📍 ${stadium.city} — ${stadium.district} | ⭐ ${stadium.rating} (${stadium.reviewsCount} تقييم)</p>
            </div>
          </div>

          <p style="color: var(--text-secondary); line-height: 1.8;">${stadium.description}</p>

          <div class="specs-grid">
            <div class="spec-box">
              <span>حجم وتنسيق الملعب</span>
              <strong>${stadium.format}</strong>
            </div>
            <div class="spec-box">
              <span>نوع الأرضية</span>
              <strong>${stadium.surface}</strong>
            </div>
            <div class="spec-box">
              <span>نظام الإضاءة</span>
              <strong>${stadium.lighting}</strong>
            </div>
            <div class="spec-box">
              <span>ساعات العمل</span>
              <strong>${stadium.workingHours}</strong>
            </div>
          </div>
        </div>

        <div class="info-panel">
          <h2 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 1rem;">المرافق والخدمات المتوفرة</h2>
          <div class="specs-chips">
            ${stadium.amenities.map(item => `<span class="chip" style="padding: 0.45rem 0.95rem; font-size: 0.88rem;">✓ ${item}</span>`).join('')}
          </div>
        </div>
      </div>

      <aside class="sticky-sidebar">
        <div class="info-panel" style="border-color: var(--border-accent);">
          <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 1.25rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-subtle);">
            <span style="color: var(--text-muted);">تكلفة الساعة التقديرية</span>
            <div>
              <strong style="font-size: 2rem; font-weight: 900; color: var(--accent-neon);">${stadium.pricePerHour} ${stadium.currency}</strong>
              <span style="color: var(--text-muted); font-size: 0.85rem;">/ ساعة</span>
            </div>
          </div>

          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.25rem;">
            تواصل مباشرة مع إدارة المنشأة للاستفسار عن الأوقات المتاحة أو تثبيت موعدك فوراً:
          </p>

          <div style="display: flex; flex-direction: column; gap: 0.8rem;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="width: 100%;">
              💬 تواصل عبر واتساب
            </a>
            <a href="tel:${stadium.phone}" class="btn btn-primary" style="width: 100%;">
              📞 اتصال مباشر (${stadium.phone})
            </a>
            <a href="explore.html" class="btn btn-ghost" style="width: 100%;">
              ← استكشاف ملاعب أخرى
            </a>
          </div>

          <div style="margin-top: 1.35rem; padding: 0.9rem; background: var(--bg-secondary); border-radius: var(--radius-md); font-size: 0.82rem; color: var(--text-muted);">
            <strong>إحداثيات الموقع (معاينة):</strong>
            <div class="ltr-en" style="margin-top: 0.25rem; color: var(--text-secondary);">${stadium.mapCoords} — ${stadium.city}</div>
          </div>
        </div>
      </aside>
    </div>
  `;
}
