/* =========================================================
   booking.js — Validasi form, hitung total biaya otomatis,
   simpan ke Local Storage, dan notifikasi SweetAlert2
   ========================================================= */

// Global function untuk format mata uang Rupiah
function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka);
}

document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('bookingForm');
  const selectProduk = document.getElementById('pilihProduk');
  const inputJumlah = document.getElementById('jumlahBarang');
  const tanggalMulai = document.getElementById('tanggalMulai');
  const tanggalKembali = document.getElementById('tanggalKembali');

  const sumProduk = document.getElementById('sumProduk');
  const sumHarga = document.getElementById('sumHarga');
  const sumDurasi = document.getElementById('sumDurasi');
  const sumJumlah = document.getElementById('sumJumlah');
  const sumTotal = document.getElementById('sumTotal');

  // Pengaman jika data PRODUCTS dari js/products-data.js belum termuat
  const produkData = typeof PRODUCTS !== 'undefined' ? PRODUCTS : [];

  /* ---------- 1. Isi dropdown produk dari data produk ---------- */
  if (selectProduk) {
    selectProduk.innerHTML = '<option value="">-- Pilih perlengkapan --</option>'; // Reset default
    if (produkData.length === 0) {
      console.warn("Peringatan: Data array PRODUCTS kosong atau tidak terbaca!");
    }
    produkData.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id; 
      opt.textContent = `${p.name} — ${formatRupiah(p.price)}/hari`;
      selectProduk.appendChild(opt);
    });
  }

  // Batasi tanggal minimal = hari ini
  const today = new Date().toISOString().split('T')[0];
  if (tanggalMulai) tanggalMulai.min = today;
  if (tanggalKembali) tanggalKembali.min = today;

  // 🟢 FIX 2 & 3: Tangkap query ?produk= ATAU ?paket= dari URL
  const urlParams = new URLSearchParams(window.location.search);
  const preselectId = urlParams.get('produk') || urlParams.get('paket'); 
  
  // 🟢 FIX 1: Gunakan String() alih-alih Number() agar bisa membaca ID berupa teks
  if (preselectId && selectProduk && produkData.some(p => String(p.id) === String(preselectId))) {
    selectProduk.value = preselectId;
  }

  /* ---------- 2. Toggle tampilan opsi pembayaran aktif ---------- */
  document.querySelectorAll('.payment-option input').forEach(radio => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('active'));
      const wrapper = radio.closest('.payment-option');
      if (wrapper) wrapper.classList.add('active');
    });
  });

  /* ---------- 3. Hitung total biaya otomatis ---------- */
  function hitungDurasiHari() {
    if (!tanggalMulai || !tanggalKembali || !tanggalMulai.value || !tanggalKembali.value) return 0;
    const start = new Date(tanggalMulai.value);
    const end = new Date(tanggalKembali.value);
    const diffMs = end - start;
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  }

  function updateSummary() {
    if (!selectProduk || !inputJumlah) return 0;
    
    // 🟢 FIX 1: Hapus konversi Number(), gunakan perbandingan String
    const selectedId = selectProduk.value;
    const produk = produkData.find(p => String(p.id) === String(selectedId));
    
    const jumlah = parseInt(inputJumlah.value, 10) || 0;
    const durasi = hitungDurasiHari();

    if (sumProduk) sumProduk.textContent = produk ? produk.name : '-';
    if (sumHarga) sumHarga.textContent = produk ? formatRupiah(produk.price) : 'Rp0';
    if (sumDurasi) sumDurasi.textContent = durasi + ' hari';
    if (sumJumlah) sumJumlah.textContent = jumlah;

    const total = produk ? produk.price * jumlah * durasi : 0;
    if (sumTotal) sumTotal.textContent = formatRupiah(total);
    return total;
  }

  // Pasang event listener ke elemen input untuk update summary otomatis
  [selectProduk, inputJumlah, tanggalMulai, tanggalKembali].forEach(el => {
    if (el) {
      el.addEventListener('input', updateSummary);
      el.addEventListener('change', updateSummary);
    }
  });
  
  // Jalankan kalkulasi awal saat halaman pertama kali dibuka
  updateSummary();

  /* ---------- 4. Validasi & submit form ---------- */
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();

      let valid = true;

      if (!form.checkValidity()) {
        valid = false;
      }

      const durasi = hitungDurasiHari();
      if (tanggalKembali) {
        if (durasi <= 0) {
          tanggalKembali.classList.add('is-invalid');
          valid = false;
        } else {
          tanggalKembali.classList.remove('is-invalid');
        }
      }

      form.classList.add('was-validated');

      if (!valid) {
        Swal.fire({
          icon: 'warning',
          title: 'Formulir Belum Lengkap',
          text: 'Mohon periksa kembali data yang kamu isi, ya.',
          confirmButtonColor: '#2c4c38'
        });
        return;
      }

      // 🟢 FIX 1: Samakan logika pencarian produk saat disubmit
      const selectedId = selectProduk.value;
      const produk = produkData.find(p => String(p.id) === String(selectedId));
      const total = updateSummary();
      const opsiBayarTerpilih = document.querySelector('input[name="metodeBayar"]:checked');
      const metodeBayar = opsiBayarTerpilih ? opsiBayarTerpilih.value : 'Transfer Bank';

      const bookingData = {
        id: 'BOOK-' + Date.now(),
        nama: document.getElementById('namaPenyewa').value.trim(),
        email: document.getElementById('emailPenyewa').value.trim(),
        telepon: document.getElementById('teleponPenyewa').value.trim(),
        alamat: document.getElementById('alamatPenyewa').value.trim(),
        tanggalMulai: tanggalMulai.value,
        tanggalKembali: tanggalKembali.value,
        produk: produk ? produk.name : '',
        jumlah: parseInt(inputJumlah.value, 10),
        metodeBayar: metodeBayar,
        catatan: document.getElementById('catatanTambahan').value.trim(),
        total: total,
        dibuatPada: new Date().toISOString()
      };

      const existing = JSON.parse(localStorage.getItem('gunung-bookings') || '[]');
      existing.push(bookingData);
      localStorage.setItem('gunung-bookings', JSON.stringify(existing));

      Swal.fire({
        icon: 'success',
        title: 'Booking Berhasil!',
        html: `Terima kasih, <b>${bookingData.nama}</b>.<br>Total biaya sewa: <b>${formatRupiah(total)}</b><br>Kode booking: <b>${bookingData.id}</b>`,
        confirmButtonText: 'Selesai',
        confirmButtonColor: '#2c4c38'
      }).then(() => {
        form.reset();
        form.classList.remove('was-validated');
        
        document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('active'));
        const firstOption = document.querySelector('.payment-option');
        if (firstOption) {
          firstOption.classList.add('active');
          const radio = firstOption.querySelector('input[type="radio"]');
          if (radio) radio.checked = true;
        }
        
        updateSummary();
      });
    });
  }

  /* ---------- 5. Efek tombol Back To Top ---------- */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});