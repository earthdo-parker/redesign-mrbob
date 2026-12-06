document.addEventListener('DOMContentLoaded', () => {
  // 1. Toggle Mobile Hamburger Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 2. Filter Tab Katalog Paket Belajar di Beranda
  const filterBtns = document.querySelectorAll('.filter-btn');
  const programCards = document.querySelectorAll('.program-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update tampilan tombol aktif
      filterBtns.forEach((b) => {
        b.classList.remove('bg-brand-primary', 'text-white');
        b.classList.add('bg-white', 'text-slate-600', 'border', 'border-slate-200');
      });
      btn.classList.remove('bg-white', 'text-slate-600', 'border', 'border-slate-200');
      btn.classList.add('bg-brand-primary', 'text-white');

      // Filter kartu paket
      const category = btn.getAttribute('data-filter');
      programCards.forEach((card) => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 3. Auto-Select Paket dari URL Parameter (?paket=...) di program.html
  const paketSelect = document.getElementById('paket');
  if (paketSelect) {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedPaket = urlParams.get('paket');
    if (selectedPaket) {
      for (let i = 0; i < paketSelect.options.length; i++) {
        if (paketSelect.options[i].value.toLowerCase() === selectedPaket.toLowerCase()) {
          paketSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  // 4. Validasi Form Pendaftaran & Redirect ke WhatsApp Admin
  const regForm = document.getElementById('registration-form');
  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const namaInput = document.getElementById('nama');
      const waInput = document.getElementById('whatsapp');
      const asalInput = document.getElementById('asal');
      const paketInput = document.getElementById('paket');
      const catatanInput = document.getElementById('catatan');

      const errNama = document.getElementById('error-nama');
      const errWa = document.getElementById('error-whatsapp');
      const errAsal = document.getElementById('error-asal');
      const successBox = document.getElementById('form-success');

      let isValid = true;

      // Validasi Nama
      if (!namaInput.value.trim()) {
        errNama.classList.remove('hidden');
        namaInput.classList.add('border-red-500');
        isValid = false;
      } else {
        errNama.classList.add('hidden');
        namaInput.classList.remove('border-red-500');
      }

      // Validasi WhatsApp
      if (!waInput.value.trim()) {
        errWa.classList.remove('hidden');
        waInput.classList.add('border-red-500');
        isValid = false;
      } else {
        errWa.classList.add('hidden');
        waInput.classList.remove('border-red-500');
      }

      // Validasi Asal Kota
      if (!asalInput.value.trim()) {
        errAsal.classList.remove('hidden');
        asalInput.classList.add('border-red-500');
        isValid = false;
      } else {
        errAsal.classList.add('hidden');
        asalInput.classList.remove('border-red-500');
      }

      if (isValid) {
        successBox.classList.remove('hidden');
        const pesanWA = `Halo Admin Mr.BOB, saya ingin mendaftar program kursus:%0A` +
          `• Nama: ${encodeURIComponent(namaInput.value.trim())}%0A` +
          `• No. WA: ${encodeURIComponent(waInput.value.trim())}%0A` +
          `• Asal: ${encodeURIComponent(asalInput.value.trim())}%0A` +
          `• Paket: ${encodeURIComponent(paketInput.value)}%0A` +
          `• Catatan: ${encodeURIComponent(catatanInput.value.trim() || '-')}`;

        setTimeout(() => {
          window.open(`https://wa.me/6285784819391?text=${pesanWA}`, '_blank');
        }, 700);
      }
    });
  }
});