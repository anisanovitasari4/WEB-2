// 1. FUNGSI UNTUK MEMBUKA MODAL (Pop-up)
// Fungsi ini akan bekerja untuk semua modal (Dusun maupun Kegiatan)
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "flex";
        // Tambahan: agar layar tidak bisa di-scroll saat pop-up terbuka
        document.body.style.overflow = "hidden";
    }
}

// 2. FUNGSI UNTUK MENUTUP MODAL
function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "none";
        // Tambahan: mengembalikan scroll layar
        document.body.style.overflow = "auto";
    }
}

// 3. FITUR TUTUP OTOMATIS
// Jika pengguna klik di area hitam (di luar kotak putih), modal akan tertutup
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
        document.body.style.overflow = "auto";
    }
}
// 4. FITUR UNTUK HAMBURGER MENU (NAVIGASI)
const hamburger = document.querySelectior('.hamburger');
const navMenu = document.querySelectior('.nav-menu');
if (hamburger && navMenu){
    hamburger.addEventListener('click',function() {
        navMenu.classList.toggle('active');
    });
}
