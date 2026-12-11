
const form = document.getElementById("studentForm");
const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const studentTable = document.getElementById("studentTable");
const saveBtn = document.getElementById("saveBtn");
const message = document.getElementById("message");

let busy = false;

// Simulate asynchronous database operations
function delay(ms = 300) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

// READ: Get students from LocalStorage
async function getStudents() {

    await delay();

    const data = localStorage.getItem("students");

    return data ? JSON.parse(data) : [];
}

// Save students into LocalStorage
async function saveStudents(students) {

    await delay();

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// CREATE: Add a new student
async function createStudent(name, age, course) {

    const students = await getStudents();

    const newStudent = {
        id: Number(localStorage.getItem("nextId") || 1),
        name: name,
        age: age,
        course: course
    };

    localStorage.setItem("nextId", newStudent.id + 1);

    students.push(newStudent);

    await saveStudents(students);
}

// UPDATE: Update existing student
async function updateStudent(id, name, age, course) {

    const students = await getStudents();

    const updatedStudents = students.map((student) => {

        if (student.id === id) {

            return {
                ...student,
                name: name,
                age: age,
                course: course
            };
        }

        return student;
    });

    await saveStudents(updatedStudents);
}

// DELETE: Remove a student
async function deleteStudent(id) {

    const students = await getStudents();

    const filteredStudents = students.filter(
        (student) => student.id !== id
    );

    await saveStudents(filteredStudents);
}

// READ: Display all students
async function displayStudents() {

    const students = await getStudents();

    studentTable.innerHTML = "";

    if (students.length === 0) {

        studentTable.innerHTML = `
            <tr>
                <td colspan="5">No students found</td>
            </tr>
        `;

        return;
    }

    students.forEach((student) => {

        const row = document.createElement("tr");

        // Display student information safely
        [
            student.id,
            student.name,
            student.age,
            student.course

        ].forEach((value) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        // Edit button
        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.dataset.id = student.id;
        editBtn.dataset.action = "edit";

        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.id = student.id;
        deleteBtn.dataset.action = "delete";

        actionCell.append(editBtn, deleteBtn);

        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });
}

// EDIT: Load student details into the form
async function editStudent(id) {

    const students = await getStudents();

    const student = students.find(
        (student) => student.id === id
    );

    if (!student) return;

    studentId.value = student.id;
    nameInput.value = student.name;
    ageInput.value = student.age;
    courseInput.value = student.course;

    saveBtn.textContent = "Update";
}

// Reset form
function resetForm() {

    form.reset();

    studentId.value = "";

    saveBtn.textContent = "Save";
}

// Disable operations while processing
function setBusy(value) {

    busy = value;

    saveBtn.disabled = value;

    studentTable.querySelectorAll("button").forEach(
        (button) => {
            button.disabled = value;
        }
    );
}

// Form submission: CREATE or UPDATE
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (busy) return;

    const id = studentId.value;
    const name = nameInput.value.trim();
    const age = Number(ageInput.value);
    const course = courseInput.value.trim();

    if (
        !name ||
        !Number.isInteger(age) ||
        age <= 0 ||
        !course
    ) {
        message.textContent = "Enter valid student details.";
        return;
    }

    try {

        setBusy(true);

        message.textContent = "Processing...";

        if (id) {

            // UPDATE operation
            await updateStudent(
                Number(id),
                name,
                age,
                course
            );

            message.textContent =
                "Student updated successfully!";

        } else {

            // CREATE operation
            await createStudent(name, age, course);

            message.textContent =
                "Student added successfully!";
        }

        resetForm();

        await displayStudents();

    } catch (error) {

        console.error(error);

        message.textContent = "Something went wrong.";

    } finally {

        setBusy(false);
    }
});

// Event Delegation: EDIT and DELETE
studentTable.addEventListener("click", async (event) => {

    const button = event.target.closest("button");

    if (!button || busy) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    try {

        setBusy(true);

        if (action === "edit") {

            await editStudent(id);

            message.textContent = "Editing student details.";
        }

        if (action === "delete") {

            const confirmed = confirm(
                "Are you sure you want to delete this student?"
            );

            if (!confirmed) return;

            await deleteStudent(id);

            if (Number(studentId.value) === id) {
                resetForm();
            }

            await displayStudents();

            message.textContent =
                "Student deleted successfully!";
        }

    } catch (error) {

        console.error(error);

        message.textContent = "Operation failed.";

    } finally {

        setBusy(false);
    }
});

// Initialize application
async function init() {

    try {

        setBusy(true);

        await displayStudents();

    } catch (error) {

        console.error(error);

        message.textContent = "Failed to load students.";

    } finally {

        setBusy(false);
    }
}

init();
