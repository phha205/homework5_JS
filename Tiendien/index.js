let tinhTienDien = function () 
{
    let ho_ten = document.getElementById('name').value;
    let kw = document.getElementById('soKw').value * 1;
   
    if (kw <= 0) {
        alert('Số kw không hợp lệ! Vui lòng nhập lại');
        return;
    }

    let bac = 0;
    if (kw <= 50) {
        bac = 1;
    } else if (kw <= 100) {
        bac = 2;
    } else if (kw <= 200) {
        bac = 3;
    } else if (kw <= 350) {
        bac = 4;
    } else {
        bac = 5;
    }
    const B1 = 500, B2 = 650, B3 = 850, B4 = 1100, B5 = 1300;
    let total = 0;
  
    switch (bac) {
        case 1: {
            total = kw * B1;
            break;
        }
        case 2: {
            total = 50 * B1 + (kw - 50) * B2;
            break;
        }
        case 3: {
            total = 50 * B1 + 50 * B2 + (kw - 100) * B3;
            break;
        }
        case 4: {
            total = 50 * B1 + 50 * B2 + 100 * B3 + (kw-200) * B4;
            break;
        }
        case 5: {
            total = 50 * B1 + 50 * B2 + 100 * B3 + 150 * B4 + (kw - 350) * B5;
            break;
        }
    }
    const money = total.toLocaleString();
    document.getElementById('ketQua').innerHTML=`Họ tên: ${ho_ten}; Tiền điện ${money}`;
}