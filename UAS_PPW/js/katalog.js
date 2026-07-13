/* =========================================================
   katalog.js — Pencarian, filter kategori, dan pengurutan produk
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const grid = document.getElementById('productGrid');
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const categoryPills = document.querySelectorAll('.category-pill');
  const resultCount = document.getElementById('resultCount');
  const noResults = document.getElementById('noResults');

  let activeCategory = 'all';

  /* ---------- Render kartu produk ke grid ---------- */
  function renderProducts(list) {
    grid.innerHTML = '';
    resultCount.textContent = list.length;

    if (list.length === 0) {
      noResults.style.display = 'block';
    } else {
      noResults.style.display = 'none';
    }

    list.forEach((p, i) => {
      const stockLabel = p.stock > 0 ? `${p.stock} unit tersedia` : 'Stok habis';
      grid.innerHTML += `
        <div class="col-sm-6 col-lg-4 col-xl-3" data-aos="fade-up" data-aos-delay="${(i % 4) * 80}">
          <div class="product-card">
            <div class="product-img-wrap">
              <img src="${p.img}" alt="${p.name}">
              <span class="product-cat-badge">${p.categoryLabel}</span>
              <span class="product-stock-badge">${stockLabel}</span>
            </div>
            <div class="product-body">
              <h5>${p.name}</h5>
              <p class="product-desc">${p.desc}</p>
              <div class="product-rating"><i class="bi bi-star-fill"></i> ${p.rating} <span>/5.0</span></div>
              <div class="product-price-row">
                <div class="product-price">${formatRupiah(p.price)} <small>/hari</small></div>
              </div>
              <div class="product-actions">
                <button class="btn btn-outline-forest" onclick="showDetail('${p.id}')">Detail</button>
                <a href="booking.html?produk=${p.id}" class="btn btn-blaze">Sewa</a>
              </div>
            </div>
          </div>
        </div>`;
    });

    if (window.AOS) AOS.refreshHard();
  }

  /* ---------- Terapkan pencarian + filter + sort ---------- */
  function applyFilters() {
    const keyword = searchInput.value.trim().toLowerCase();
    let result = PRODUCTS.filter(p => {
      const matchKeyword = p.name.toLowerCase().includes(keyword);
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      return matchKeyword && matchCategory;
    });

    const sortVal = sortSelect.value;
    if (sortVal === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortVal === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortVal === 'rating-desc') result.sort((a, b) => b.rating - a.rating);

    renderProducts(result);
  }

  searchInput.addEventListener('input', applyFilters);
  sortSelect.addEventListener('change', applyFilters);

  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.getAttribute('data-cat');
      applyFilters();
    });
  });

  // Render awal: seluruh produk
  applyFilters();

  /* ---------- Modal detail produk ---------- */
  window.showDetail = function (id) {
    const p = PRODUCTS.find(item => item.id === id);
    if (!p) return;
    document.getElementById('detailModalBody').innerHTML = `
      <img src="${p.img}" alt="${p.name}" style="width:100%;height:260px;object-fit:cover;border-radius:14px 14px 0 0;">
      <div class="p-4">
        <span class="badge-soft mb-2 d-inline-block">${p.categoryLabel}</span>
        <h4>${p.name}</h4>
        <p class="text-secondary">${p.desc}</p>
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div class="product-rating mb-0"><i class="bi bi-star-fill"></i> ${p.rating} <span>/5.0</span></div>
          <span class="text-mono" style="color:var(--stone);">Stok: ${p.stock} unit</span>
        </div>
        <div class="product-price mb-3" style="font-size:1.4rem;">${formatRupiah(p.price)} <small>/hari</small></div>
        <a href="booking.html?produk=${p.id}" class="btn-blaze w-100 text-center d-block">Sewa Sekarang</a>
      </div>`;
    const modal = new bootstrap.Modal(document.getElementById('detailModal'));
    modal.show();
  };

});
