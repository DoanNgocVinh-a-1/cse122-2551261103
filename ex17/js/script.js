/* ============================
   Bài 17: Client-side validation - kiểm tra khi gõ và khi bấm Đăng ký
   ============================ */

var form = document.getElementById("form-dk");
var ketLuan = document.getElementById("ket-luan");

var oHoTen = document.getElementById("ho-ten");
var oEmail = document.getElementById("email");
var oMatKhau = document.getElementById("mat-khau");
var oXacNhan = document.getElementById("xac-nhan");

var quyTacEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function kiemHoTen(giaTri) {
    var chuoi = giaTri.trim();

    if (chuoi === "") {
        return "Họ và tên không được để trống";
    }
    if (chuoi.length < 2) {
        return "Họ và tên phải có ít nhất 2 ký tự";
    }

    return "";
}

function kiemEmail(giaTri) {
    var chuoi = giaTri.trim();

    if (chuoi === "") {
        return "Email không được để trống";
    }
    if (!quyTacEmail.test(chuoi)) {
        return "Email không hợp lệ (thiếu tên miền)";
    }

    return "";
}

function kiemMatKhau(giaTri) {
    if (giaTri === "") {
        return "Mật khẩu không được để trống";
    }
    if (giaTri.length < 6) {
        return "Mật khẩu phải có ít nhất 6 ký tự";
    }

    return "";
}

function kiemXacNhan(giaTri) {
    if (giaTri === "") {
        return "Xác nhận mật khẩu không được để trống";
    }
    if (giaTri !== oMatKhau.value) {
        return "Mật khẩu nhập lại chưa khớp";
    }

    return "";
}

var danhSachTruong = [
    { input: oHoTen, tb: document.getElementById("tb-ho-ten"), kiemTra: kiemHoTen },
    { input: oEmail, tb: document.getElementById("tb-email"), kiemTra: kiemEmail },
    { input: oMatKhau, tb: document.getElementById("tb-mat-khau"), kiemTra: kiemMatKhau },
    { input: oXacNhan, tb: document.getElementById("tb-xac-nhan"), kiemTra: kiemXacNhan }
];

// Trả về true khi trường này hợp lệ.
function capNhatTruong(mot) {
    var loi = mot.kiemTra(mot.input.value);

    if (loi === "") {
        mot.input.classList.remove("loi");
        mot.input.classList.add("ok");
        mot.tb.className = "tb ok";
        mot.tb.textContent = "✓ Hợp lệ";
        return true;
    }

    mot.input.classList.remove("ok");
    mot.input.classList.add("loi");
    mot.tb.className = "tb loi";
    mot.tb.textContent = "✗ " + loi;
    return false;
}

function kiemTraToanBo() {
    var tatCaDung = true;

    for (var i = 0; i < danhSachTruong.length; i++) {
        if (!capNhatTruong(danhSachTruong[i])) {
            tatCaDung = false;
        }
    }

    return tatCaDung;
}

for (var i = 0; i < danhSachTruong.length; i++) {
    (function (mot) {
        mot.input.addEventListener("input", function () {
            capNhatTruong(mot);

            // Mật khẩu đổi thì phải kiểm tra lại ô xác nhận.
            if (mot.input === oMatKhau && oXacNhan.value !== "") {
                capNhatTruong(danhSachTruong[3]);
            }

            ketLuan.textContent = "";
            ketLuan.className = "ket-luan";
        });
    })(danhSachTruong[i]);
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (kiemTraToanBo()) {
        ketLuan.textContent = "✓ Đăng ký thành công cho " + oHoTen.value.trim();
        ketLuan.className = "ket-luan ok";
    } else {
        ketLuan.textContent = "✗ Vui lòng sửa các trường bị đánh dấu đỏ";
        ketLuan.className = "ket-luan loi";
    }
});
