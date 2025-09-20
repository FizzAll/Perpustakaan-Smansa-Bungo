document.getElementById("formDataDiri").addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const kelas = document.getElementById("kelas").value;

  
  localStorage.setItem("namaPeminjam", nama);
  localStorage.setItem("kelasPeminjam", kelas);

 
  window.location.href = "peminjaman.html";
});
document.getElementById("formDataDiri").addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const kelas = document.getElementById("kelas").value;

  
  localStorage.setItem("namaPeminjam", nama);
  localStorage.setItem("kelasPeminjam", kelas);

  
  document.body.classList.add("out");
  setTimeout(() => {
    window.location.href = "peminjaman.html";
  }, 600); 
});
