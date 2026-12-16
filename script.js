const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentlist");
const searchInput = document.getElementById("search");

//load saved student records
let student = JSON.parse(localStorage.getItem("students")) || []

//display student records
function displayStudents(list = students) {
    studentList.innerHTML ="";
    
    list.forEach(student) => {
        const row = document.createElement("tr");
        [student.name, student.usn, student.course, student.email]
        .forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function () {
            editStudent(student.usn);
        };

        const deletButton = document.createElement("button");
        deletButton.textContent = "Delete";

        deletButton.onclick = function () {
            deletStudent(student.usn);
        };

        actionCell.appendChild(editButton);
        actionCell.appendChild(deletButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    };
}

//Add Student
studentForm.addEventListener("submit",  function(event) {
    event.preventDefault();

const name = document.getElementById("name").value.trim();
const usn = document.getElementById("usn").value.trim();
const course = document.getElementById("course").value.trim();
const email = document.getElementById("email").value.trim();

if (student.some(student => student.usn.toLowerCase() === usn.toLowerCase())) {
    alert("This USN already exists!");
    return;
}
student.push({ name, usn, course, email});

saveStudents();
studentForm.requestFullscreen();

alert("Student added successfully!");
});

//save student records
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

//Edit student
function editStudent(usn) {
    const student = students.find(s => s.usn === usn);

    if(!student) return;

    const name = prompt("enter new name:", student.name);
    if(name === null) return;

    const course = prompt("enter nem course:", student.course);
    if(course === null) return;

    const email = prompt("enter nem email:", student.email);
    if(email === null) return;

    student.name = name.trim()
    student.course = course.trim()
    student.email = email.trim()

    saveStudents();
}

//Delete student
function deletStudent(usn) {
    if(confirm("Are you sure you to delete this student?")) {
        student = student.filter(s => s.usn !== uns);
        saveStudents();
    }
}

// search student
searchInput.addEventListener("input", function() {
    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = student.filter(student =>
        student.name.toLowerCase().includes(searchValue) || 
         student.usn.toLowerCase().includes(searchValue)
    );
    displayStudents(filteredStudents);
});

// show saved records when page opens
displayStudents();