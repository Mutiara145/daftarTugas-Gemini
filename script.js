// Mengambil referensi elemen dari DOM
const inputTodo = document.getElementById("todo-input");
const tombolTambah = document.getElementById("add-btn");
const listTugas = document.getElementById("todo-list");

// Ketika tombol tambah ditekan
tombolTambah.addEventListener("click", function () {
  const teksTugas = inputTodo.value;

  if (teksTugas === "") {
    alert("Tugas tidak boleh kosong!");
    return;
  }

  tambahTugasKeDaftar(teksTugas); //Jalankan fungsi untuk menambah item
  inputTodo.value = ""; // Kosongkan kembali input setelah menambah

  function tambahTugasKeDaftar(teks) {
    //Buat elemen li
    const li = document.createElement("li");

    //Isi kontennya
    li.textContent = teks;

    //Tambahkan fitur hapus saat diklik
    li.addEventListener("click", () => {
      li.remove();
    });

    //Masukkan kedalam daftar (ul) di HTML
    listTugas.appendChild(li);
  }
});