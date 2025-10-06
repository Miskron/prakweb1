// Interaktif: Greeting di Beranda
document.addEventListener('DOMContentLoaded', function() {
  const greeting = document.getElementById('greeting');
  if (greeting) {
    const hours = new Date().getHours();
    let greetText = 'Selamat datang!';
    if (hours >= 5 && hours < 12) greetText = 'Selamat pagi!';
    else if (hours >= 12 && hours < 18) greetText = 'Selamat siang!';
    else if (hours >= 18 && hours < 22) greetText = 'Selamat malam!';
    greeting.textContent = greetText + ' Saya Miskron Aljahidin.';
  }
});

// Interaktif: Detail Proyek di Beranda
function showProject(name) {
  const detail = document.getElementById('project-detail');
  if (detail) {
    let html = '';
    if (name === 'Website Pribadi') {
      html = `<h4>Website Pribadi</h4>
        <p>Website ini dibuat untuk memperkenalkan diri dan menampilkan portofolio saya.</p>
        <button onclick="closeProject()">Tutup</button>`;
    } else if (name === 'Aplikasi Tugas') {
      html = `<h4>Aplikasi Tugas</h4>
        <p>Aplikasi ini membantu mengelola dan mengingat tugas harian secara efisien.</p>
        <button onclick="closeProject()">Tutup</button>`;
    }
    detail.innerHTML = html;
    detail.classList.remove('hidden');
  }
}
function closeProject() {
  const detail = document.getElementById('project-detail');
  if (detail) {
    detail.classList.add('hidden');
    detail.innerHTML = '';
  }
}

// Interaktif: Tampilkan Skill di About
const showSkillsBtn = document.getElementById('showSkillsBtn');
if (showSkillsBtn) {
  showSkillsBtn.addEventListener('click', function() {
    const skillsList = document.getElementById('skillsList');
    if (skillsList) {
      skillsList.classList.toggle('hidden');
      showSkillsBtn.textContent = skillsList.classList.contains('hidden') ? 'Lihat Skill Saya' : 'Sembunyikan Skill';
    }
  });
}

// Interaktif: Form Kontak
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const pesan = document.getElementById('pesan').value;
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = `Terima kasih, ${nama}! Pesan Anda sudah terkirim.`;
    contactForm.reset();
  });
}