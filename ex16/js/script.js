/* ============================
   Bài 16: Quản lý mảng trạng thái công việc và dựng danh sách bằng DOM
   ============================ */

var congViec = [
    { ten: "Đọc chương HTML5 cơ bản", done: true },
    { ten: "Làm bài tập CSS Grid", done: false },
    { ten: "Quay video OBS nộp bài", done: false }
];

var oDanhSach = document.getElementById("danh-sach");
var oChanTrang = document.getElementById("chan-trang");
var oForm = document.getElementById("form-them");
var oNhap = document.getElementById("nhap-viec");

function demViecChuaXong() {
    var dem = 0;

    for (var i = 0; i < congViec.length; i++) {
        if (!congViec[i].done) {
            dem++;
        }
    }

    return dem;
}

function veChanTrang() {
    var conLai = demViecChuaXong();

    if (congViec.length === 0) {
        oChanTrang.textContent = "Danh sách trống";
        return;
    }

    oChanTrang.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}

function taoDongCongViec(viec, viTri) {
    var dong = document.createElement("li");
    dong.className = "li" + (viec.done ? " done" : "");
    dong.setAttribute("data-vi-tri", viTri);

    var oKiem = document.createElement("input");
    oKiem.type = "checkbox";
    oKiem.className = "o-kiem";
    oKiem.checked = viec.done;
    oKiem.setAttribute("aria-label", "Đánh dấu " + viec.ten + " đã hoàn thành");

    var ten = document.createElement("span");
    ten.className = "ten-viec";
    ten.textContent = viec.ten;

    var nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    dong.appendChild(oKiem);
    dong.appendChild(ten);
    dong.appendChild(nutXoa);

    return dong;
}

function veLaiDanhSach() {
    oDanhSach.innerHTML = "";

    for (var i = 0; i < congViec.length; i++) {
        oDanhSach.appendChild(taoDongCongViec(congViec[i], i));
    }

    veChanTrang();
}

oForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var tenMoi = oNhap.value.trim();

    if (tenMoi === "") {
        return;
    }

    congViec.push({ ten: tenMoi, done: false });
    oNhap.value = "";
    oNhap.focus();
    veLaiDanhSach();
});

oDanhSach.addEventListener("click", function (event) {
    var nutXoa = event.target.closest(".nut-xoa");

    if (nutXoa) {
        var viTriXoa = parseInt(nutXoa.closest("li").getAttribute("data-vi-tri"), 10);
        congViec.splice(viTriXoa, 1);
        veLaiDanhSach();
        return;
    }

    var dong = event.target.closest("li");

    if (!dong) {
        return;
    }

    var viTri = parseInt(dong.getAttribute("data-vi-tri"), 10);
    congViec[viTri].done = !congViec[viTri].done;
    veLaiDanhSach();
});

veLaiDanhSach();
