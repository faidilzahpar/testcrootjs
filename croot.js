import { onClick, getValue, setInner } from "https://cdn.jsdelivr.net/gh/jscroot/lib@0.2.6/element.js";
import { getRandomColor } from "https://cdn.jsdelivr.net/gh/jscroot/lib@0.2.6/image.js";

onClick("btn-buat", generateAvatar);

function generateAvatar() {
    let namaUser = getValue("input-nama");
    
    if (namaUser.trim() === "") {
        alert("Nama tidak boleh kosong!");
        return;
    }

    let inisial = namaUser.charAt(0).toUpperCase();

    let warnaBackground = getRandomColor();

    setInner("avatar-box", inisial);
    
    document.getElementById("avatar-box").style.backgroundColor = warnaBackground;
    
    setInner("info-warna", `Kode Warna Avatar Kamu: <strong>${warnaBackground}</strong>`);
}