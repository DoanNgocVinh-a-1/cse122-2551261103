/* ============================
   Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)
   ============================ */

var khungDongHo = document.getElementById("dong-ho");
var khungLoiChao = document.getElementById("loi-chao");

// Giá trị 0..9 tương ứng với ảnh images/00.gif -> images/09.gif.
function anhChuSo(chuSo) {
    return '<img src="images/0' + chuSo + '.gif" alt="' + chuSo + '">';
}

function anhDauHaiCham() {
    return '<img src="images/haicham.gif" alt=":">';
}

// Ghép 6 chữ số (giờ, phút, giây) ngăn cách bởi 2 dấu hai chấm = 8 thẻ ảnh.
function chuoiDongHo(gio, phut, giay) {
    return anhChuSo(Math.floor(gio / 10)) + anhChuSo(gio % 10)
        + anhDauHaiCham()
        + anhChuSo(Math.floor(phut / 10)) + anhChuSo(phut % 10)
        + anhDauHaiCham()
        + anhChuSo(Math.floor(giay / 10)) + anhChuSo(giay % 10);
}

function loiChaoTheoGio(gio) {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function capNhat() {
    var bayGio = new Date();
    var gio = bayGio.getHours();

    khungDongHo.innerHTML = chuoiDongHo(gio, bayGio.getMinutes(), bayGio.getSeconds());
    khungLoiChao.textContent = loiChaoTheoGio(gio);
}

capNhat();
setInterval(capNhat, 1000);
