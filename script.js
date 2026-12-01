document.addEventListener('DOMContentLoaded', () => {
  const navButtons = document.querySelectorAll('.nav-btn');
  const pages = document.querySelectorAll('.page');
  const goToContactBtn =
    document.getElementById('go-to-contact');
  const backToAboutBtn =
    document.getElementById('back-to-about');
  const copyButtons =
    document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  const messageForm =
    document.getElementById('quick-message-form');

  function switchPage(targetId) {
    pages.forEach((page) => {
      page.classList.toggle(
        'active',
        page.id === targetId
      );
    });

    navButtons.forEach((btn) => {
      const isActive = btn.dataset.target === targetId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchPage(btn.dataset.target);
    });
  });

  if (goToContactBtn) {
    goToContactBtn.addEventListener('click', () => {
      switchPage('page-2');
    });
  }

  if (backToAboutBtn) {
    backToAboutBtn.addEventListener('click', () => {
      switchPage('page-1');
    });
  }

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`Disalin: ${textToCopy}`);
      } catch {
        showToast('Gagal menyalin otomatis');
      }
    });
  });

  if (messageForm) {
    messageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document
        .getElementById('sender-name')
        .value.trim();
      const topic = document
        .getElementById('sender-topic')
        .value;
      const msg = document
        .getElementById('sender-msg')
        .value.trim();

      // Ganti dengan nomor WhatsApp asli (format 628xxx)
      const phoneNumber = '6281234567890';
      const formattedText =
        `Halo Zhafirul! Saya *${name}*.\n` +
        `Keperluan: *${topic}*\n\n` +
        `Pesan:\n${msg}`;
      const waUrl =
        `https://wa.me/${phoneNumber}` +
        `?text=${encodeURIComponent(formattedText)}`;

      window.open(waUrl, '_blank', 'noopener');
    });
  }
});