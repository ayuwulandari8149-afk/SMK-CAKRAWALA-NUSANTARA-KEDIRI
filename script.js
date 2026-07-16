// Pesan saat website dibuka
console.log("Website SMK Cakrawala Nusantara Kediri berhasil dibuka");


// Tombol kirim pesan / daftar
function pesan(){

    alert(
        "Terima kasih telah menghubungi SMK Cakrawala Nusantara Kediri.\nPesan Anda akan segera diproses."
    );

}


// Mengubah tahun footer otomatis
let tahun = document.querySelectorAll("#tahun");


tahun.forEach(function(item){

    item.innerHTML = new Date().getFullYear();

});


// Animasi sederhana saat halaman dibuka
window.onload = function(){

    console.log("Selamat datang di website SMK Cakrawala Nusantara Kediri");

};

