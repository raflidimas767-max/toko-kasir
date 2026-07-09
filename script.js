// script.js

// Ambil element-element HTML
const inputNama = document.getElementById("nama-barang");
const inputHarga = document.getElementById("harga-barang");
const inputStok = document.getElementById("jumlah-stok");
const btnTambahBarang = document.getElementById("tambah-barang-btn");
const daftarStokList = document.getElementById("daftar-stok");

const pilihBarangSelect = document.getElementById("pilih-barang");
const inputJumlahBeli = document.getElementById("jumlah-beli");
const btnTambahTransaksi = document.getElementById("tambah-transaksi-btn");
const daftarTransaksiList = document.getElementById("daftar-transaksi");
const totalHargaHtml = document.getElementById("total-harga");

// Database Stok Sederhana (Murni JavaScript!)
let databaseStok = [];
let databaseTransaksi = [];

// === Manajemen Stok ===

btnTambahBarang.addEventListener("click", function () {
  const nama = inputNama.value;
  const harga = parseFloat(inputHarga.value);
  const stok = parseInt(inputStok.value);

  // Validasi input
  if (nama && harga > 0 && stok >= 0) {
    tambahBarangKeDatabase(nama, harga, stok);
    inputNama.value = "";
    inputHarga.value = "";
    inputStok.value = "";
    perbaruiDaftarStok();
    perbaruiPilihanKasir();
  } else {
    alert("Isi data barang dengan benar, Dim!");
  }
});

function tambahBarangKeDatabase(nama, harga, stok) {
  databaseStok.push({ nama: nama, harga: harga, stok: stok });
}

function perbaruiDaftarStok() {
  daftarStokList.innerHTML = ""; // Bersihkan daftar lama
  databaseStok.forEach(function (barang) {
    const li = document.createElement("li");
    li.innerHTML = `<span>${barang.nama}</span><span>Rp${barang.harga}</span><span>Stok: ${barang.stok}</span>`;
    daftarStokList.appendChild(li);
  });
}

function perbaruiPilihanKasir() {
  pilihBarangSelect.innerHTML =
    '<option value="" disabled selected>Pilih Barang</option>';
  databaseStok.forEach(function (barang) {
    const option = document.createElement("option");
    option.value = barang.nama;
    option.text = barang.nama;
    pilihBarangSelect.appendChild(option);
  });
}

// === Manajemen Kasir ===

btnTambahTransaksi.addEventListener("click", function () {
  const namaBarang = pilihBarangSelect.value;
  const jumlahBeli = parseInt(inputJumlahBeli.value);

  // Validasi input kasir
  if (namaBarang && jumlahBeli > 0) {
    tambahKeTransaksi(namaBarang, jumlahBeli);
    inputJumlahBeli.value = "";
    pilihBarangSelect.selectedIndex = 0; // Kembalikan pilihan ke awal
    perbaruiDaftarTransaksi();
    perbaruiTotalHarga();
  } else {
    alert("Pilih barang dan isi jumlah beli, Dim!");
  }
});

function tambahKeTransaksi(nama, jumlah) {
  const barangAsli = databaseStok.find(function (barang) {
    return barang.nama === nama;
  });

  if (barangAsli) {
    if (jumlah <= barangAsli.stok) {
      databaseTransaksi.push({
        nama: nama,
        harga: barangAsli.harga,
        jumlah: jumlah,
      });
      barangAsli.stok -= jumlah; // Kurangi stok asli (Logika Utama!)
      perbaruiDaftarStok(); // Perbarui tampilan stok
    } else {
      alert(`Stok ${nama} gak cukup, Dim! Cuma ada ${barangAsli.stok}.`);
    }
  }
}

function perbaruiDaftarTransaksi() {
  daftarTransaksiList.innerHTML = "";
  databaseTransaksi.forEach(function (item) {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.nama} x ${item.jumlah}</span><span>Rp${item.harga * item.jumlah}</span>`;
    daftarTransaksiList.appendChild(li);
  });
}

function perbaruiTotalHarga() {
  let total = 0;
  databaseTransaksi.forEach(function (item) {
    total += item.harga * item.jumlah;
  });
  totalHargaHtml.textContent = total;
}

// Inisialisasi awal (kosongkan stok)
perbaruiDaftarStok();
perbaruiPilihanKasir();
