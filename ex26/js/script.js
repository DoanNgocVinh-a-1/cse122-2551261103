var form = document.getElementById("frmCLb");
var hopKetQua = document.getElementById("ketQua");
var oHoTen = document.getElementById("hoTen");
var oMaSV = document.getElementById("maSV");
var oLop = document.getElementById("lop");

function tenCuaRadio(radio) {
    return document.querySelector('label[for="' + radio.id + '"]').textContent;
}

function anKetQua() {
    hopKetQua.classList.add("d-none");
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
        return;
    }
    var radioChon = form.querySelector('input[name="kn"]:checked');
    hopKetQua.textContent = "Đăng ký thành công: " + oHoTen.value.trim()
        + " (" + oMaSV.value.trim() + " – " + oLop.value + ") / Kỹ năng: " + tenCuaRadio(radioChon);
    hopKetQua.classList.remove("d-none");
});

form.addEventListener("reset", anKetQua);
