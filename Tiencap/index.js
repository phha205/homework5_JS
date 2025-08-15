let loaiKH  = document.getElementById('loai_KH');
let maKH  = document.getElementById('ma_KH');
let soKetNoi = document.getElementById('so_KetNoi');
let ketNoi  = document.getElementById('ket_Noi');
let soKenh  = document.getElementById('so_Kenh');

function handleLoaiKHChange() {
  const isBusiness = loaiKH.value === 'B';
  ketNoi.style.display = isBusiness ? 'block' : 'none';
  if (!isBusiness) ketNoi.value = '';
}
loaiKH.addEventListener('change', handleLoaiKHChange);
handleLoaiKHChange(); 

const usd = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

let tinhTienCap = function () 
{
    let loai = document.getElementById('loai_KH').value;
    let ma = document.getElementById('ma_KH').value;
    let kenh = document.getElementById('so_Kenh').value * 1;
    let soKN = document.getElementById('ket_Noi').value * 1;

    if (!loai) {
        alert('Vui lòng chọn loại khách hàng');
        return;
    }
    let phiXuLy = 0, phiDVCoBan = 0, phiKenh = 0, phiPhatSinh = 0;
    if (loai == "A") {
        phiXuLy = 4.5;
        phiDVCoBan = 20.5;
        phiKenh = 7.5 * kenh;
    } else if (loai == "B"){
        phiXuLy = 15;
        phiDVCoBan = 75;
        phiKenh = 50 * kenh;
    }
    if (soKN > 10) {
        phiPhatSinh = (soKN - 10) * 5;
    } else {
        phiPhatSinh = 0;
    }
    let tong = phiXuLy + phiDVCoBan + phiKenh + phiPhatSinh;
 
   document.getElementById('ketQua').innerHTML = `Mã khách hàng: ${ma}; Tiền cáp: ${usd(tong)}`
}

