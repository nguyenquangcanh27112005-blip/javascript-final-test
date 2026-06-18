// Danh sách sinh viên

let students = [];

// Hiển thị danh sách

function renderStudents(data = students) {

    let list =
        document.getElementById("studentList");

    list.innerHTML = "";

    for(let i = 0; i < data.length; i++) {

        list.innerHTML += `
            <li>
                ${data[i]}

                <button onclick="editStudent(${i})">
                    Sửa
                </button>

                <button onclick="deleteStudent(${i})">
                    Xóa
                </button>
            </li>
        `;
    }
}

// Thêm sinh viên

function addStudent() {

    let name =
        document.getElementById("studentName").value;

    if(name.trim() === "") {

        alert("Vui lòng nhập tên");

        return;
    }

    students.push(name);

    document.getElementById("studentName").value = "";

    renderStudents();
}

// Xóa sinh viên

function deleteStudent(index) {

    students.splice(index,1);

    renderStudents();
}

// Sửa sinh viên

function editStudent(index) {

    let newName =
        prompt("Nhập tên mới:", students[index]);

    if(newName !== null && newName !== "") {

        students[index] = newName;

        renderStudents();
    }
}

// Tìm kiếm

function searchStudent() {

    let keyword =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase();

    let result =
        students.filter(student =>
            student.toLowerCase().includes(keyword)
        );

    renderStudents(result);
}

// Sắp xếp

function sortStudents() {

    students.sort();

    renderStudents();
}