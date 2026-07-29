document.getElementById('formChat').addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value;
    const telepon = document.getElementById('telepon').value;
    const alamat = document.getElementById('alamat').value;

    const nomorAdminWA = "6281395859316"; // ganti dengan nomor admin asli

    const pesan = `Halo, saya tertarik dengan Package Offering.
Nama: ${nama}
Nomor Telepon: ${telepon}
Alamat Pengiriman: ${alamat}`;

    const urlWA = `https://wa.me/${nomorAdminWA}?text=${encodeURIComponent(pesan)}`;

    window.open(urlWA, '_blank');
});