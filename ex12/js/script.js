/* ============================
   Bài 12: In lịch tờ theo Ngày - Tháng - Năm
   ============================ */

var nam = document.getElementById("hien-nam");
var thang = document.getElementById("hien-thang");
var ngay = document.getElementById("hien-ngay");
var thu = document.getElementById("hien-thu");
var loiChao = document.getElementById("loi-chao");
var formLich = document.getElementById("form-lich");

var oNgay = document.getElementById("nhap-ngay");
var oThang = document.getElementById("nhap-thang");
var oNam = document.getElementById("nhap-nam");

function vietHoa(chuoi) {
    return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

function inLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function veToLich(namDuoc, thangDuoc, ngayDuoc) {
    // Tháng trong JavaScript đếm từ 0, nên Tháng 12 có monthIndex là 11.
    var ngayThu = new Date(namDuoc, thangDuoc - 1, ngayDuoc);
    var dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    nam.textContent = namDuoc;
    thang.textContent = "Tháng " + thangDuoc;
    ngay.textContent = ngayDuoc;
    thu.textContent = vietHoa(dinhDangThu.format(ngayThu));
}

formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    var namCuoi = parseInt(oNam.value, 10);
    var thangCuoi = parseInt(oThang.value, 10);
    var ngayCuoi = parseInt(oNgay.value, 10);

    if (isNaN(namCuoi) || isNaN(thangCuoi) || isNaN(ngayCuoi)) {
        return;
    }

    veToLich(namCuoi, thangCuoi, ngayCuoi);
    loiChao.textContent = inLoiChao(new Date().getHours());
});

// Mở trang: hiển thị đúng ngày hôm nay của máy tính.
var homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();

veToLich(homNay.getFullYear(), homNay.getMonth() + 1, homNay.getDate());
loiChao.textContent = inLoiChao(homNay.getHours());
