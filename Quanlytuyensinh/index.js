
let tinhKetQua = function () {
  let dc = document.getElementById('diemChuan').value * 1;
  let kv = document.getElementById('khuVuc').value;
  let dt = document.getElementById('doiTuong').value;
  let m1 = document.getElementById('mon_1').value * 1;
  let m2 = document.getElementById('mon_2').value * 1;
  let m3 = document.getElementById('mon_3').value * 1;
  
if (m1 <= 0 || m2 <= 0 || m3 <= 0) {
    document.getElementById('ketQua').innerHTML=`Bạn đã rớt. Do có điểm nhỏ hơn hoặc bằng 0`;
    return;
}
  
let kvut = 0
if (kv == "A") {
    kvut = 2;
} else if (kv == "B") {
    kvut = 1;
} else if (kv == "C") {
    kvut = 0.5
} else {
    kvut = 0
}

let dtut = 0;
if (dt == "1") {
    dtut = 2.5;
} else if (dt == "2") {
    dtut = 1.5;
} else if (dt == "3") {
    dtut = 1;
} else {
    dtut = 0;
}
 
let tong3mon = m1 + m2 + m3;
let tongCuoi = tong3mon + kvut + dtut;
let passed = tongCuoi >= dc;

if (passed) {
    document.getElementById('ketQua').innerHTML=`Bạn đã đậu. Tổng điểm:${tongCuoi}`
} else {
    document.getElementById('ketQua').innerHTML=`Bạn đã rớt. Tổng điểm:${tongCuoi}`
}

}