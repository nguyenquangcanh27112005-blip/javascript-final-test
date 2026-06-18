// Bài 4: Tìm sinh viên

function findStudent(students, name) {

    for(let i = 0; i < students.length; i++) {

        if(students[i] === name) {
            return true;
        }
    }

    return false;
}

let students = ["An","Binh","Chi","Dung"];

console.log(findStudent(students,"Chi"));
console.log(findStudent(students,"Minh"));
console.log(findStudent(students,"An"));