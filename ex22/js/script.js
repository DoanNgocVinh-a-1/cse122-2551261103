var theBody = document.body;
var nutGat = document.getElementById("cong-gat");
var dongTrangThai = document.getElementById("trang-thai");

function veLaiGiaoDien() {
    var dangToi = theBody.classList.contains("toi");
    nutGat.setAttribute("aria-pressed", dangToi ? "true" : "false");
    dongTrangThai.textContent = "Đây là giao diện ở chế độ " + (dangToi ? "Tối (đang bật)." : "Sáng (đang tắt).");
}

nutGat.addEventListener("click", function () {
    theBody.classList.toggle("toi");
    veLaiGiaoDien();
});

veLaiGiaoDien();
