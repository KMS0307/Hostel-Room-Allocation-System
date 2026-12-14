
// ==========================================
// HOSTELHUB - HOSTEL ROOM ALLOCATION SYSTEM
// ==========================================

// ---------- STUDENT DATA ----------
let students = [];

try {
    students = JSON.parse(localStorage.getItem("hostelStudents") || "[]");
    if (!Array.isArray(students)) students = [];
} catch (error) {
    students = [];
}

students = students.map(student => ({
    ...student,
    feeStatus: student.feeStatus || "Pending"
}));

function saveStudents() {
    localStorage.setItem("hostelStudents", JSON.stringify(students));
}

// ---------- ROOM DATA ----------
const rooms = [
    { number: 101, type: "Single", capacity: 1, fee: 8000 },
    { number: 102, type: "Single", capacity: 1, fee: 8000 },
    { number: 201, type: "Double", capacity: 2, fee: 6000 },
    { number: 202, type: "Double", capacity: 2, fee: 6000 },
    { number: 203, type: "Double", capacity: 2, fee: 6000 },
    { number: 301, type: "Triple", capacity: 3, fee: 4500 },
    { number: 302, type: "Triple", capacity: 3, fee: 4500 },
    { number: 303, type: "Triple", capacity: 3, fee: 4500 }
];

// ---------- HELPER FUNCTIONS ----------
function getRoomOccupancy(roomNumber) {
    return students.filter(student => student.room == roomNumber).length;
}

function getRoomDetails(roomNumber) {
    return rooms.find(room => room.number == roomNumber);
}

function createCell(value) {
    const cell = document.createElement("td");
    cell.textContent = value ?? "-";
    return cell;
}

function showEmptyRow(tableBody, columns, message) {
    const row = document.createElement("tr");
    const cell = createCell(message);
    cell.colSpan = columns;
    cell.className = "empty-state";
    row.appendChild(cell);
    tableBody.appendChild(row);
}

function getTotalBeds() {
    return rooms.reduce((total, room) => total + room.capacity, 0);
}

function getOccupiedBeds() {
    return students.filter(student => student.room).length;
}

// ==========================================
// NAVIGATION
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

const pageTitles = {
    dashboard: "Dashboard",
    students: "Students",
    rooms: "Room Management",
    allocation: "Room Allocation",
    fees: "Fee Management"
};

function navigateToPage(pageId) {
    const targetPage = document.getElementById(pageId);

    if (!targetPage || !targetPage.classList.contains("page")) {
        return;
    }

    // Update sidebar links
    navLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.page === pageId);
    });

    // IMPORTANT: CSS requires active-page, not active
    pages.forEach(page => {
        page.classList.toggle("active-page", page.id === pageId);
    });

    // Update page heading
    const title = pageTitles[pageId];

    if (title) {
        document.querySelector(".topbar h1").textContent = title;
        document.querySelector(".breadcrumb").textContent =
            `Pages / ${title}`;
    }

    refreshAllData();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Sidebar navigation
navLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        navigateToPage(this.dataset.page);
    });
});

// Dashboard quick-action buttons
document.querySelectorAll("[data-goto]").forEach(button => {
    button.addEventListener("click", function () {
        navigateToPage(this.dataset.goto);

        if (this.dataset.goto === "students") {
            studentFormCard.classList.remove("hidden");
        }
    });
});

// ==========================================
// STUDENT REGISTRATION
// ==========================================

const studentForm = document.getElementById("studentForm");
const studentFormCard = document.getElementById("studentFormCard");

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const id = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const age = Number(document.getElementById("studentAge").value);
    const phone = document.getElementById("studentPhone").value.trim();
    const department = document.getElementById("studentDepartment").value;

    if (!id || !name || !department) {
        alert("Please fill in all required fields.");
        return;
    }

    if (age < 16 || age > 60 || !Number.isInteger(age)) {
        alert("Please enter a valid age between 16 and 60.");
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    if (students.some(student =>
        String(student.id).toLowerCase() === id.toLowerCase()
    )) {
        alert("A student with this ID already exists.");
        return;
    }

    students.push({
        id,
        name,
        age,
        phone,
        department,
        room: null,
        feeStatus: "Pending"
    });

    saveStudents();
    studentForm.reset();
    studentFormCard.classList.add("hidden");

    refreshAllData();
    alert("Student registered successfully!");
});

// Show/hide registration form
document.getElementById("showStudentForm").addEventListener("click", () => {
    studentFormCard.classList.toggle("hidden");
});

// ==========================================
// DISPLAY STUDENTS + SEARCH + FILTER
// ==========================================

function displayStudents() {
    const tableBody = document.getElementById("studentTableBody");
    const countElement = document.getElementById("studentCount");

    const searchText = document.getElementById("studentSearch")
        .value.toLowerCase().trim();

    const selectedDepartment =
        document.getElementById("departmentFilter").value;

    tableBody.innerHTML = "";

    const filteredStudents = students.filter(student => {
        const matchesSearch =
            String(student.id).toLowerCase().includes(searchText) ||
            String(student.name).toLowerCase().includes(searchText) ||
            String(student.phone).includes(searchText) ||
            String(student.department).toLowerCase().includes(searchText);

        const matchesDepartment =
            !selectedDepartment ||
            student.department === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });

    if (filteredStudents.length === 0) {
        showEmptyRow(tableBody, 7, "No students found.");
    }

    filteredStudents.forEach(student => {
        const row = document.createElement("tr");

        row.appendChild(createCell(student.id));
        row.appendChild(createCell(student.name));
        row.appendChild(createCell(student.age));
        row.appendChild(createCell(student.department));
        row.appendChild(createCell(student.phone));
        row.appendChild(createCell(student.room || "Not Allocated"));

        const actionsCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-student-btn";

        editButton.addEventListener("click", () => {
            startEditStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-student-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionsCell.append(editButton, deleteButton);
        row.appendChild(actionsCell);
        tableBody.appendChild(row);
    });

    countElement.textContent =
        `${filteredStudents.length} Students`;
}

document.getElementById("studentSearch")
    .addEventListener("input", displayStudents);

document.getElementById("departmentFilter")
    .addEventListener("change", displayStudents);

document.getElementById("clearStudentFilters")
    .addEventListener("click", function () {
        document.getElementById("studentSearch").value = "";
        document.getElementById("departmentFilter").value = "";
        displayStudents();
    });

// ==========================================
// EDIT STUDENT
// ==========================================

const editStudentCard = document.getElementById("editStudentCard");
const editStudentForm = document.getElementById("editStudentForm");

function startEditStudent(studentId) {
    const student = students.find(item => item.id === studentId);

    if (!student) {
        alert("Student not found.");
        return;
    }

    document.getElementById("editStudentId").value = student.id;
    document.getElementById("editStudentName").value = student.name;
    document.getElementById("editStudentAge").value = student.age;
    document.getElementById("editStudentPhone").value = student.phone;
    document.getElementById("editStudentDepartment").value =
        student.department;

    studentFormCard.classList.add("hidden");
    editStudentCard.classList.remove("hidden");

    editStudentCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

editStudentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentId = document.getElementById("editStudentId").value;
    const student = students.find(item => item.id === studentId);

    if (!student) {
        alert("Student not found.");
        return;
    }

    const name = document.getElementById("editStudentName").value.trim();
    const age = Number(document.getElementById("editStudentAge").value);
    const phone = document.getElementById("editStudentPhone").value.trim();
    const department =
        document.getElementById("editStudentDepartment").value;

    if (!name || !department) {
        alert("Please fill in all required fields.");
        return;
    }

    if (age < 16 || age > 60 || !Number.isInteger(age)) {
        alert("Please enter a valid age between 16 and 60.");
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    student.name = name;
    student.age = age;
    student.phone = phone;
    student.department = department;

    saveStudents();
    editStudentForm.reset();
    editStudentCard.classList.add("hidden");

    refreshAllData();
    alert("Student details updated successfully!");
});

document.getElementById("cancelEditStudent")
    .addEventListener("click", function () {
        editStudentForm.reset();
        editStudentCard.classList.add("hidden");
    });

// ==========================================
// DELETE STUDENT
// ==========================================

function deleteStudent(studentId) {
    const student = students.find(item => item.id === studentId);

    if (!student) {
        alert("Student not found.");
        return;
    }

    if (!confirm(
        `Are you sure you want to delete ${student.name} (${student.id})?`
    )) {
        return;
    }

    students = students.filter(item => item.id !== studentId);

    saveStudents();
    refreshAllData();

    alert("Student deleted successfully!");
}

// ==========================================
// ROOM MANAGEMENT
// ==========================================

function displayRooms() {
    const tableBody = document.getElementById("roomTableBody");
    tableBody.innerHTML = "";

    rooms.forEach(room => {
        const occupied = getRoomOccupancy(room.number);
        const available = room.capacity - occupied;

        const row = document.createElement("tr");

        row.appendChild(createCell(room.number));
        row.appendChild(createCell(room.type));
        row.appendChild(createCell(room.capacity));
        row.appendChild(createCell(occupied));
        row.appendChild(createCell(available));
        row.appendChild(createCell(`₹${room.fee}`));

        const statusCell = createCell(
            available > 0 ? "Available" : "Full"
        );

        statusCell.className =
            available > 0 ? "status-available" : "status-full";

        row.appendChild(statusCell);
        tableBody.appendChild(row);
    });

    const occupiedBeds = getOccupiedBeds();

    document.getElementById("roomTotal").textContent = rooms.length;
    document.getElementById("roomAvailable").textContent =
        getTotalBeds() - occupiedBeds;
    document.getElementById("roomOccupied").textContent = occupiedBeds;
}

// ==========================================
// STUDENT AND ROOM DROPDOWNS
// ==========================================

function populateStudentDropdown() {
    const dropdown = document.getElementById("allocationStudent");

    dropdown.innerHTML = '<option value="">Select Student</option>';

    students.forEach(student => {
        if (!student.room) {
            const option = document.createElement("option");
            option.value = student.id;
            option.textContent = `${student.name} (${student.id})`;
            dropdown.appendChild(option);
        }
    });
}

function populateRoomDropdown() {
    const dropdown = document.getElementById("allocationRoom");

    dropdown.innerHTML = '<option value="">Select Room</option>';

    rooms.forEach(room => {
        if (getRoomOccupancy(room.number) < room.capacity) {
            const option = document.createElement("option");
            option.value = room.number;
            option.textContent =
                `${room.number} - ${room.type} (₹${room.fee})`;
            dropdown.appendChild(option);
        }
    });
}

// ==========================================
// ROOM ALLOCATION
// ==========================================

document.getElementById("allocationForm")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        const studentId =
            document.getElementById("allocationStudent").value;

        const roomNumber =
            Number(document.getElementById("allocationRoom").value);

        const student = students.find(item => item.id === studentId);
        const room = getRoomDetails(roomNumber);

        if (!student || !room) {
            alert("Please select a valid student and room.");
            return;
        }

        if (student.room) {
            alert("This student already has a room allocated.");
            return;
        }

        if (getRoomOccupancy(roomNumber) >= room.capacity) {
            alert("This room is already full.");
            return;
        }

        student.room = roomNumber;
        student.feeStatus = "Pending";

        saveStudents();
        this.reset();
        refreshAllData();

        alert("Room allocated successfully!");
    });

// ==========================================
// DISPLAY ALLOCATIONS
// ==========================================

function displayAllocations() {
    const tableBody = document.getElementById("allocationTableBody");
    tableBody.innerHTML = "";

    const allocatedStudents = students.filter(student => student.room);

    if (allocatedStudents.length === 0) {
        showEmptyRow(tableBody, 5, "No room allocations yet.");
    }

    allocatedStudents.forEach(student => {
        const room = getRoomDetails(student.room);
        const row = document.createElement("tr");

        row.appendChild(createCell(student.id));
        row.appendChild(createCell(student.name));
        row.appendChild(createCell(student.room));
        row.appendChild(createCell(room ? room.type : "-"));
        row.appendChild(createCell(room ? `₹${room.fee}` : "-"));

        tableBody.appendChild(row);
    });
}

// ==========================================
// CHANGE ROOM
// ==========================================

function populateChangeStudentDropdown() {
    const dropdown = document.getElementById("changeStudent");

    dropdown.innerHTML = '<option value="">Select Student</option>';

    students.filter(student => student.room).forEach(student => {
        const option = document.createElement("option");
        option.value = student.id;
        option.textContent =
            `${student.name} - Room ${student.room}`;
        dropdown.appendChild(option);
    });
}

function populateNewRoomDropdown(excludedRoom = null) {
    const dropdown = document.getElementById("newRoom");

    dropdown.innerHTML = '<option value="">Select New Room</option>';

    rooms.forEach(room => {
        const occupied = getRoomOccupancy(room.number);

        if (
            room.number != excludedRoom &&
            occupied < room.capacity
        ) {
            const option = document.createElement("option");
            option.value = room.number;
            option.textContent = `${room.number} - ${room.type}`;
            dropdown.appendChild(option);
        }
    });
}

document.getElementById("changeStudent")
    .addEventListener("change", function () {
        const student = students.find(item => item.id === this.value);

        populateNewRoomDropdown(student ? student.room : null);
    });

document.getElementById("changeRoomForm")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        const studentId =
            document.getElementById("changeStudent").value;

        const newRoomNumber =
            Number(document.getElementById("newRoom").value);

        const student = students.find(item => item.id === studentId);
        const room = getRoomDetails(newRoomNumber);

        if (!student || !room) {
            alert("Please select a valid student and room.");
            return;
        }

        if (student.room == newRoomNumber) {
            alert("Student is already allocated to this room.");
            return;
        }

        if (getRoomOccupancy(newRoomNumber) >= room.capacity) {
            alert("Selected room is full.");
            return;
        }

        student.room = newRoomNumber;

        saveStudents();
        this.reset();
        refreshAllData();

        alert("Room changed successfully!");
    });

// ==========================================
// FEE MANAGEMENT
// ==========================================

function displayFees() {
    const tableBody = document.getElementById("feeTableBody");
    tableBody.innerHTML = "";

    let totalFees = 0;
    let paidFees = 0;
    let pendingFees = 0;

    const allocatedStudents = students.filter(student => student.room);

    if (allocatedStudents.length === 0) {
        showEmptyRow(tableBody, 6, "No fee records available.");
    }

    allocatedStudents.forEach(student => {
        const room = getRoomDetails(student.room);
        if (!room) return;

        totalFees += room.fee;

        if (student.feeStatus === "Paid") {
            paidFees += room.fee;
        } else {
            pendingFees += room.fee;
        }

        const row = document.createElement("tr");

        row.appendChild(createCell(student.id));
        row.appendChild(createCell(student.name));
        row.appendChild(createCell(student.room));
        row.appendChild(createCell(`₹${room.fee}`));

        const statusCell = createCell(student.feeStatus);
        statusCell.className =
            student.feeStatus === "Paid"
                ? "payment-paid"
                : "payment-pending";

        row.appendChild(statusCell);

        const actionCell = document.createElement("td");
        const paymentButton = document.createElement("button");

        paymentButton.className = "payment-action";

        if (student.feeStatus === "Paid") {
            paymentButton.textContent = "Mark Pending";
            paymentButton.classList.add("pending-action");
        } else {
            paymentButton.textContent = "Mark Paid";
            paymentButton.classList.add("paid-action");
        }

        paymentButton.addEventListener("click", () => {
            student.feeStatus =
                student.feeStatus === "Paid" ? "Pending" : "Paid";

            saveStudents();
            refreshAllData();
        });

        actionCell.appendChild(paymentButton);
        row.appendChild(actionCell);
        tableBody.appendChild(row);
    });

    document.getElementById("totalFees").textContent = `₹${totalFees}`;
    document.getElementById("paidFees").textContent = `₹${paidFees}`;
    document.getElementById("pendingFees").textContent = `₹${pendingFees}`;

    document.getElementById("feeStudents").textContent =
        `${allocatedStudents.length} Students`;
}

// ==========================================
// REFRESH ALL DATA
// ==========================================

function refreshAllData() {
    displayStudents();
    displayRooms();
    displayAllocations();
    displayFees();

    populateStudentDropdown();
    populateRoomDropdown();
    populateChangeStudentDropdown();
    populateNewRoomDropdown();

    const occupiedBeds = getOccupiedBeds();

    document.getElementById("totalStudents").textContent = students.length;
    document.getElementById("totalRooms").textContent = rooms.length;
    document.getElementById("occupiedBeds").textContent = occupiedBeds;
    document.getElementById("availableBeds").textContent =
        getTotalBeds() - occupiedBeds;
}

// ==========================================
// INITIAL LOAD
// ==========================================

saveStudents();
refreshAllData();
