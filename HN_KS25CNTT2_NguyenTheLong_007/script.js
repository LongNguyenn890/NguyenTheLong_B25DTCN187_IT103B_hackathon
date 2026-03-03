const studentList = [
    { id: "S01", name: "Nguyen The Long", math: 9, literature: 6, english: 10, avg: 8.33 },
    { id: "S02", name: "Nguyen Quang Minh", math: 9, literature: 8, english: 5, avg: 7.33 },
]


function showMenu() {
    let menu = "===== STUDNENT MANAGER =====\n";
    menu += "1. Thêm sinh viên\n";
    menu += "2. Xóa sinh viên\n";
    menu += "3. Hiển thị danh sách sinh viên\n";
    menu += "4. Cập nhật thông tin sinh viên\n"
    menu += "5. Tìm sinh viên\n";
    menu += "6. Phân loại học lực\n";
    menu += "7. Tính điểm trung bình cả lớp\n";
    menu += "8. Sắp xếp sinh viên theo điểm trung bình\n";
    menu += "9. Tìm kiếm sinh viên theo khoảng điểm\n";
    menu += "10. Thoát\n";
    menu += "Nhập lựa chọn:"
    return prompt(menu);
}

function addStudent() {
    let inputId;
    while (true) {
        inputId = prompt("Nhập ID:");
        let existId = studentList.find(s => s.id === inputId);
        if (existId) {
            alert("ID đã tồn tại vui lòng chọn ID khác");
            continue;
        }
        break;
    }

    let inputName;
    while (true) {
        inputName = prompt("Nhập tên:");
        if (inputName.trim() === "") {
            alert("Tên sinh viên không được để trống");
            continue;
        }
        break;
    }

    let points;
    while (true) {
        points = prompt("Nhập điểm Toán, Văn, Anh(ngăn cách nhau bởi dấu phẩy (VD: 8, 9, 10)");
        points = points.split(", ");
        if (points.length > 3) {
            alert("Chỉ được nhập 3 điểm");
            continue;
        }
        let check = true;
        for (let point of points) {
            if (Number(point) < 0 || Number(point) > 10) {
                check = false;
            }
        }
        if (!check) {
            alert("Điểm các môn phải là số từ 0 đến 10");
            continue;
        }
        break;
    }
    let totalPoint = points.reduce((total, point) => total + Number(point), 0);
    let avgPoint = totalPoint / points.length.toFixed(2);
    let student = {
        id: inputId,
        name: inputName,
        math: Number(points[0]),
        literature: Number(points[1]),
        english: Number(points[2]),
        avg: avgPoint,
    };
    studentList.push(student);
    alert(`Đã thêm thành công sinh viên: ${student.name}`);
}


function deleteStudent() {
    let inputId = prompt("Nhập ID:");
    let existId = studentList.findIndex(s => s.id === inputId);
    if (existId === -1) {
        return alert("Mã sinh viên không tồn tại");;
    }
    let confirm;
    while (true) {
        inputConfirm = prompt(`Bạn có chác chắn muốn xóa không? (Nhập: "yes/no")`);
        confirm = inputConfirm.toLowerCase().trim();
        if (confirm !== "yes" && confirm !== "no") {
            alert("Hãy nhập yes/no");
            continue;
        }
        break;
    }
    if (confirm === "no") {
        alert("Sinh viên không bị xóa khỏi danh sách");
    } else {
        studentList.splice(existId, 1);
        alert("Đã xóa sinh viên khỏi danh sách");
    }

}

function displayList() {
    studentList.forEach(s => {
        console.log(`ID: ${s.id} | Tên: ${s.name} | Điểm Toán: ${s.math} | Điểm Văn: ${s.literature} | Điểm Anh: ${s.english} | Điểm Trung bình: ${s.avg}`);
    });
}

function updateStudent() {
    let inputId = prompt("Nhập ID:");
    let student = studentList.find(s => s.id === inputId);
    if (!student) {
        return alert("Mã sinh viên không tồn tại");;
    }
    let newName;
    while (true) {
        newName = prompt(`Nhập tên mới (Tên cũ: ${student.name})`);
        if (newName === null || newName.trim() === "") {
            alert("Tên không được để trống");
            continue;
        }
        break;
    }

    let newPoints;
    while (true) {
        newPoints = prompt("Nhập điểm Toán, Văn, Anh mới(ngăn cách nhau bởi dấu phẩy (VD: 8, 9, 10)");
        newPoints = newPoints.split(", ");
        if (newPoints.length > 3) {
            alert("Chỉ được nhập 3 điểm");
            continue;
        }
        let check = true;
        for (let point of newPoints) {
            if (Number(point) < 0 || Number(point) > 10) {
                check = false;
            }
        }
        if (!check) {
            alert("Điểm các môn phải là số từ 0 đến 10");
            continue;
        }
        break;
    }
    student.name = newName;
    student.math = Number(newPoints[0]);
    student.literature = Number(newPoints[1]);
    student.english = Number(newPoints[2]);
    student.avg = ((newPoints.reduce((total, point) => total + Number(point), 0)) / 3).toFixed(2);
    alert(`Đã cập nhật sinh viên: ${newName}`);
}

function findStudent() {
    let input = prompt("Nhập tên sinh viên hoặc ID");
    let checkId = studentList.find(s => s.id === input);
    if (!checkId) {
        return alert("Mã sinh viên không tồn tại");
    } else {
        return console.log(`ID: ${checkId.id} | Tên: ${checkId.name} | Điểm Toán: ${checkId.math} | Điểm Văn: ${checkId.literature} | Điểm Anh: ${checkId.english} | Điểm Trung bình: ${checkId.avg}`);
    }
}


function filterStudent() {
    let input = prompt(`Nhập loại học lực (Giỏi/Khá/Trung Bình)`);
    let good = studentList.filter(s => s.avg >= 8);
    let mid = studentList.filter(s => s.avg <= 6.5 && s.avg < 8);
    let low = studentList.filter(s => s.avg < 6.5);
    if (input.toLowerCase() === "giỏi") {
        good.forEach(s => {
            console.log(`ID: ${s.id} | Tên: ${s.name} | Điểm Toán: ${s.math} | Điểm Văn: ${s.literature} | Điểm Anh: ${s.english} | Điểm Trung bình: ${s.avg}`);
        });
    } else if (input.toLowerCase() === "khá") {
        mid.forEach(s => {
            console.log(`ID: ${s.id} | Tên: ${s.name} | Điểm Toán: ${s.math} | Điểm Văn: ${s.literature} | Điểm Anh: ${s.english} | Điểm Trung bình: ${s.avg}`);
        });
    } else if (input.toLowerCase() === "trung bình") {
        low.forEach(s => {
            console.log(`ID: ${s.id} | Tên: ${s.name} | Điểm Toán: ${s.math} | Điểm Văn: ${s.literature} | Điểm Anh: ${s.english} | Điểm Trung bình: ${s.avg}`);
        });
    } else {
        alert("Vui lòng nhập lại");
    }
}

function avgPointOfClass() {
    let avgPoint = (studentList.reduce((total, s) => total + s.avg, 0) / studentList.length).toFixed(2);
    console.log("Điểm trung bình của cả lớp là: ", avgPoint);
}

function arrangeStudent() {
    let asc = studentList.sort((a,b) => {
        return a.avg - b.avg;
    });
    console.log("Theo điểm trung bình tăng dần:");
    asc.forEach(s => {
            console.log(`ID: ${s.id} | Tên: ${s.name} | Điểm Toán: ${s.math} | Điểm Văn: ${s.literature} | Điểm Anh: ${s.english} | Điểm Trung bình: ${s.avg}`);
        });
    

    let decs = studentList.sort((a,b) => {
        return b.avg - a.avg;
    });
    console.log("Theo điểm trung bình giảm dần:");
    decs.forEach(s => {
            console.log(`ID: ${s.id} | Tên: ${s.name} | Điểm Toán: ${s.math} | Điểm Văn: ${s.literature} | Điểm Anh: ${s.english} | Điểm Trung bình: ${s.avg}`);
        });

}
const main = () => {
    let choice;
    do {
        choice = Number(showMenu());
        switch (choice) {
            case 1:
                addStudent();
                break;
            case 2:
                deleteStudent();
                break;
            case 3:
                displayList();
                break;
            case 4:
                updateStudent();
                break;
            case 5:
                findStudent();
                break;
            case 6:
                filterStudent();
                break;
            case 7:
                avgPointOfClass();
                break;
            case 8:
                arrangeStudent();                
                break;
            case 9:
                break;
            case 10:
                alert("Bạn đã thoát khỏi chương trình");
                break;
            default:
                alert("Lỗi. Vui lòng nhập 1 - 10");
        }
    } while (choice != 10)

}

main();