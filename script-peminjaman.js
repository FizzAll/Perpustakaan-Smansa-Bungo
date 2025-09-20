// Ambil data diri dari localStorage
const nama = localStorage.getItem("namaPeminjam");
const kelas = localStorage.getItem("kelasPeminjam");
document.getElementById("welcome").textContent = `Halo ${nama} dari kelas ${kelas}`;

// Tambah peminjaman
document.getElementById("formPeminjaman").addEventListener("submit", function(e) {
  e.preventDefault();

  const judul = document.getElementById("judul").value;
  const penulis = document.getElementById("penulis").value;
  const tglPinjam = document.getElementById("tglPinjam").value;
  const tglKembali = document.getElementById("tglKembali").value;

  const tbody = document.querySelector("#tabelPeminjaman tbody");
  const row = tbody.insertRow();

  row.innerHTML = `
    <td>${judul}</td>
    <td>${penulis}</td>
    <td>${tglPinjam}</td>
    <td>${tglKembali}</td>
    <td><button class="hapus">Hapus</button></td>
  `;

  // tombol hapus
  row.querySelector(".hapus").addEventListener("click", () => row.remove());

  // reset form
  document.getElementById("formPeminjaman").reset();
});
