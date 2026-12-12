// Laporan rekap peminat mata kuliah untuk BAAK.
// Data simulasi 50.000 mahasiswa angkatan lain, dibuat tetap (deterministik).
function buatDataSimulasi(jumlah = 50000) {
  const kode = ['TI701', 'TI702', 'TI703', 'TI704', 'TI705', 'TI706', 'TI707', 'TI708'];
  let acak = 12345;
  const berikut = () => (acak = (acak * 1664525 + 1013904223) % 4294967296);
  const data = [];
  for (let i = 0; i < jumlah; i++) {
    const pilihan = kode.filter(() => (berikut() >>> 16) % 4 !== 0); // tiap MK diambil dengan peluang 3/4
    data.push({ nim: String(231011400000 + i), mataKuliah: pilihan });
  }
  return data;
}

// Versi awal (LAMBAT): untuk setiap mata kuliah, seluruh data disalin lalu disaring ulang.
function rekapPeminat(dataKrs, daftarMk) {
  return daftarMk.map((mk) => {
    const salinan = JSON.parse(JSON.stringify(dataKrs));
    const peminat = salinan.filter((k) => k.mataKuliah.includes(mk.kode)).length;
    return { kode: mk.kode, nama: mk.nama, peminat };
  });
}

module.exports = { buatDataSimulasi, rekapPeminat };
