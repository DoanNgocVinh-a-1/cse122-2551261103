/* ============================
   Bài 15: Máy tính bỏ túi - đọc phím bấm và tính biểu thức an toàn
   ============================ */

var oBieuThuc = document.getElementById("phep-tinh");
var oKetQua = document.getElementById("ket-qua");
var oBanPhim = document.getElementById("luoi-phim");

var bieuThuc = "";
var vuaTinhXong = false;

// ---------- Băm 1: tách biểu thức thành danh sách token ----------
function tachToken(chuoi) {
    var phepToan = chuoi
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    var token = [];
    var so = "";

    for (var i = 0; i < phepToan.length; i++) {
        var kyTu = phepToan.charAt(i);

        if (/[0-9.]/.test(kyTu)) {
            so += kyTu;
            continue;
        }

        if (so !== "") {
            token.push({ loai: "so", giaTri: parseFloat(so) });
            so = "";
        }

        if (/[+\-*/%()]/.test(kyTu)) {
            token.push({ loai: "toanTu", giaTri: kyTu });
        } else if (kyTu !== " ") {
            return null;
        }
    }

    if (so !== "") {
        if (isNaN(parseFloat(so))) {
            return null;
        }
        token.push({ loai: "so", giaTri: parseFloat(so) });
    }

    return token;
}

// ---------- Băm 2: quy nạp đệ quy, nhân/chia ưu tiên hơn cộng/trừ ----------
function Parser(danhSachToken) {
    this.token = danhSachToken;
    this.viTri = 0;
}

Parser.prototype.xem = function () {
    return this.token[this.viTri];
};

Parser.prototype.bieuThuc = function () {
    var ketQua = this.hang();

    while (this.xem() && this.xem().loai === "toanTu"
            && (this.xem().giaTri === "+" || this.xem().giaTri === "-")) {
        var phepTinh = this.token[this.viTri++].giaTri;
        var benPhai = this.hang();
        ketQua = phepTinh === "+" ? ketQua + benPhai : ketQua - benPhai;
    }

    return ketQua;
};

Parser.prototype.hang = function () {
    var ketQua = this.tuSo();

    while (this.xem() && this.xem().loai === "toanTu"
            && (this.xem().giaTri === "*" || this.xem().giaTri === "/" || this.xem().giaTri === "%")) {
        var phepTinh = this.token[this.viTri++].giaTri;
        var benPhai = this.tuSo();

        if (phepTinh === "*") {
            ketQua = ketQua * benPhai;
        } else if (phepTinh === "/") {
            if (benPhai === 0) {
                throw new Error("Chia cho 0");
            }
            ketQua = ketQua / benPhai;
        } else {
            if (benPhai === 0) {
                throw new Error("Chia cho 0");
            }
            ketQua = ketQua % benPhai;
        }
    }

    return ketQua;
};

Parser.prototype.tuSo = function () {
    var kyTu = this.xem();

    if (kyTu && kyTu.loai === "toanTu" && (kyTu.giaTri === "+" || kyTu.giaTri === "-")) {
        this.viTri++;
        var giaTri = this.tuSo();
        return kyTu.giaTri === "-" ? -giaTri : giaTri;
    }

    if (kyTu && kyTu.loai === "so") {
        this.viTri++;
        return kyTu.giaTri;
    }

    if (kyTu && kyTu.loai === "toanTu" && kyTu.giaTri === "(") {
        this.viTri++;
        var trongNgoac = this.bieuThuc();
        kyTu = this.xem();
        if (!kyTu || kyTu.loai !== "toanTu" || kyTu.giaTri !== ")") {
            throw new Error("Thiếu đóng ngoặc");
        }
        this.viTri++;
        return trongNgoac;
    }

    throw new Error("Biểu thức không hợp lệ");
};

function tinhBieuThuc(chuoi) {
    var danhSachToken = tachToken(chuoi);

    if (!danhSachToken || danhSachToken.length === 0) {
        return null;
    }

    var may = new Parser(danhSachToken);
    var ketQua = may.bieuThuc();

    if (may.viTri !== danhSachToken.length || !isFinite(ketQua)) {
        return null;
    }

    return ketQua;
}

function lamTronSo(ketQua) {
    return parseFloat(ketQua.toFixed(10)).toString();
}

// ---------- Hiển thị ----------
function veManHinh() {
    oBieuThuc.innerHTML = bieuThuc === "" ? "&nbsp;" : bieuThuc;
}

function tinhVaHienThi() {
    try {
        var ketQua = tinhBieuThuc(bieuThuc);
        oKetQua.textContent = ketQua === null ? "Lỗi" : lamTronSo(ketQua);
    } catch (loi) {
        oKetQua.textContent = "Lỗi";
    }
}

oBanPhim.addEventListener("click", function (event) {
    var nut = event.target.closest("button");

    if (!nut) {
        return;
    }

    var phim = nut.getAttribute("data-key");

    if (phim === "C") {
        bieuThuc = "";
        vuaTinhXong = false;
        oKetQua.textContent = "0";
        veManHinh();
        return;
    }

    if (phim === "=") {
        if (bieuThuc !== "") {
            tinhVaHienThi();
            vuaTinhXong = true;
        }
        return;
    }

    if (/[0-9.]/.test(phim) && vuaTinhXong) {
        bieuThuc = "";
        vuaTinhXong = false;
    }

    bieuThuc += phim;
    veManHinh();
});

veManHinh();
