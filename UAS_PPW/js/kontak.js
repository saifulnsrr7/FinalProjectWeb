/* =========================================================
   kontak.js — Validasi & notifikasi formulir kontak sederhana
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      Swal.fire({
        icon: 'warning',
        title: 'Lengkapi Formulir',
        text: 'Nama, email, dan pesan wajib diisi.',
        confirmButtonColor: '#2D5738'
      });
      return;
    }

    const nama = document.getElementById('contactNama').value.trim();

    // Simpan pesan ke Local Storage (opsional, sebagai riwayat sementara)
    const pesanBaru = {
      nama,
      email: document.getElementById('contactEmail').value.trim(),
      pesan: document.getElementById('contactPesan').value.trim(),
      dikirimPada: new Date().toISOString()
    };
    const existing = JSON.parse(localStorage.getItem('gunung-messages') || '[]');
    existing.push(pesanBaru);
    localStorage.setItem('gunung-messages', JSON.stringify(existing));

    Swal.fire({
      icon: 'success',
      title: 'Pesan Terkirim!',
      text: `Terima kasih ${nama}, tim kami akan segera membalas pesanmu.`,
      confirmButtonColor: '#2D5738'
    }).then(() => {
      form.reset();
      form.classList.remove('was-validated');
    });
  });
});
