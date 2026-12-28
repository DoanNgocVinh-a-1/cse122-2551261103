/* ============================
   Bài 14: Kết xuất 6 kỳ quan từ mảng dữ liệu JavaScript
   ============================ */

var kyQuan = [
    {
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg"
    },
    {
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg"
    },
    {
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg"
    },
    {
        ten: "Fansipan",
        moTa: "\u201CMái nhà Đông Dương\u201D, cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg"
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg"
    },
    {
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg"
    }
];

var danhSach = document.getElementById("danh-sach");
var noiDung = "";

for (var i = 0; i < kyQuan.length; i++) {
    var mot = kyQuan[i];
    noiDung += '<article class="the">'
        + '<img src="' + mot.anh + '" alt="' + mot.ten + '">'
        + "<h3>" + (i + 1) + ". " + mot.ten + "</h3>"
        + "<p>" + mot.moTa + "</p>"
        + "</article>";
}

danhSach.innerHTML = noiDung;
