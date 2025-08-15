let tinhTienThue = function ()
{
    let ho_ten = document.getElementById('name').value;
    let i =  document.getElementById('tongThunhap').value * 1;
    let p =  document.getElementById('soNguoi').value * 1;

    if (i <= 0 || p <= 0) {
        alert('không hợp lệ, vui lòng nhập lại');
        return;
    }
    let taxable = i - 4e6 - p * 1.6e6;
    if (taxable <= 0) {
        alert('không hợp lệ, vui lòng nhập lại');
        return;
    }
    let bac = 0
    if (taxable <= 60e6) {
        bac = 1;
    } else if (taxable <= 120e6) {
        bac = 2;
    } else if (taxable <= 210e6) {
        bac = 3;
    } else if (taxable <= 384e6) {
        bac = 4;
    } else if (taxable <= 624e6) {
        bac = 5;
    } else if (taxable <= 960e6) {
        bac = 6;
    } else {
        bac = 7;    
    }
    
const B1= 60e6, B2=120e6, B3=210e6, B4=384e6, B5=624e6, B6=960e6;
const R1=0.05,  R2=0.10,  R3=0.15,  R4=0.20,  R5=0.25,  R6=0.30,  R7=0.35;

let tax = 0;
switch (bac) {
    case 1: {
        tax = taxable * R1;
        break;
    }
    case 2: {
        tax = B1*R1 + (taxable - B1) * R2;
        break;
    }
    case 3: {
        tax = B1*R1 + (B2 - B1) * R2 + (taxable-B2) * R3;
        break;
    }
    case 4: {
        tax = B1*R1 + (B2 - B1) * R2 + (B3 - B2) * R3 + (taxable-B3) * R4;
        break;
    }
    case 5: {
        tax = B1*R1 + (B2 - B1) * R2 + (B3 - B2) * R3 + (B4-B3)*R4 + (taxable-B4)*R5;
        break;
    }
    case 6: {
        tax = B1*R1 + (B2 - B1) * R2 + (B3 - B2) * R3 + (B4-B3)*R4 + (B5-B4)*R5 + (taxable - B5)*R6;
        break;
    }
    case 7: {
        tax = B1*R1 + (B2 - B1) * R2 + (B3 - B2) * R3 + (B4-B3)*R4 + (B5-B4)*R5 + (B6-B5)*R6 + (taxable - B6)* R7;
        break;
    }
}
const money = tax.toLocaleString();
    document.getElementById('ketQua').innerHTML=`Họ tên: ${ho_ten}; Tiền thuế thu nhập cá nhân ${money} VND`;

}