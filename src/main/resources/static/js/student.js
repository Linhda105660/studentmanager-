
const API_URL = "/api/students";

let students = [];


// =====================================
// 1. HIỂN THỊ DANH SÁCH (GET ALL)
// =====================================

async function loadStudents() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Không thể lấy danh sách");
        }

        students = await response.json();

        renderStudents(students);

    } catch (error) {

        console.error(error);

        alert("Lỗi khi tải danh sách sinh viên!");

    }

}


// =====================================
// 2. RENDER BẢNG
// =====================================

function renderStudents(data) {

    const tbody =
        document.getElementById("studentTableBody");

    tbody.innerHTML = "";

    data.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${index + 1}</td>

            <td>${escapeHtml(student.studentCode)}</td>

            <td>${escapeHtml(student.fullName)}</td>

            <td>${escapeHtml(student.email)}</td>

            <td>${escapeHtml(student.phone)}</td>

            <td>${escapeHtml(student.className)}</td>

            <td>

                <button
                    class="btn btn-warning btn-sm"
                    onclick="editStudent('${student.id}')">

                    ✏️ Sửa

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteStudent('${student.id}')">

                    🗑️ Xóa

                </button>

            </td>

        `;

        tbody.appendChild(row);

    });

}


// =====================================
// 3. HIỂN THỊ FORM THÊM
// =====================================

function showAddForm() {

    document.getElementById("studentFormCard")
        .style.display = "block";

    document.getElementById("formTitle")
        .textContent = "Thêm sinh viên";

    document.getElementById("studentForm")
        .reset();

    document.getElementById("studentId")
        .value = "";

    document.getElementById("studentCode")
        .focus();

}


// =====================================
// 4. ẨN FORM
// =====================================

function hideForm() {

    document.getElementById("studentFormCard")
        .style.display = "none";

}


// =====================================
// 5. THÊM / CẬP NHẬT
// =====================================

document.getElementById("studentForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const id =
            document.getElementById("studentId").value;

        const student = {

            studentCode:
                document.getElementById("studentCode").value.trim(),

            fullName:
                document.getElementById("fullName").value.trim(),

            email:
                document.getElementById("email").value.trim(),

            phone:
                document.getElementById("phone").value.trim(),

            className:
                document.getElementById("className").value.trim()

        };


        try {

            let response;

            if (id) {

                // CẬP NHẬT
                response = await fetch(`${API_URL}/${id}`, {

                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(student)

                });

            } else {

                // THÊM MỚI
                response = await fetch(API_URL, {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(student)

                });

            }


            if (!response.ok) {

                const message = await response.text();

                throw new Error(message || "API trả về lỗi");

            }


            alert(
                id
                    ? "Cập nhật sinh viên thành công!"
                    : "Thêm sinh viên thành công!"
            );

            hideForm();

            await loadStudents();

        } catch (error) {

            console.error(error);

            alert("Có lỗi khi lưu sinh viên: " + error.message);

        }

    });


// =====================================
// 6. SỬA SINH VIÊN
// =====================================

async function editStudent(id) {

    try {

        const response =
            await fetch(`${API_URL}/${id}`);

        if (!response.ok) {

            throw new Error("Không tìm thấy sinh viên");

        }

        const student = await response.json();


        document.getElementById("studentFormCard")
            .style.display = "block";

        document.getElementById("formTitle")
            .textContent = "Cập nhật sinh viên";


        document.getElementById("studentId")
            .value = student.id;

        document.getElementById("studentCode")
            .value = student.studentCode ?? "";

        document.getElementById("fullName")
            .value = student.fullName ?? "";

        document.getElementById("email")
            .value = student.email ?? "";

        document.getElementById("phone")
            .value = student.phone ?? "";

        document.getElementById("className")
            .value = student.className ?? "";


        document.getElementById("studentFormCard")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });


    } catch (error) {

        console.error(error);

        alert("Không thể lấy thông tin sinh viên!");

    }

}


// =====================================
// 7. XÓA SINH VIÊN
// =====================================

async function deleteStudent(id) {

    const confirmDelete =
        confirm("Bạn có chắc muốn xóa sinh viên này không?");

    if (!confirmDelete) {

        return;

    }


    try {

        const response =
            await fetch(`${API_URL}/${id}`, {

                method: "DELETE"

            });


        if (!response.ok) {

            const message = await response.text();

            throw new Error(message || "Xóa thất bại");

        }


        alert("Xóa sinh viên thành công!");

        await loadStudents();


    } catch (error) {

        console.error(error);

        alert("Có lỗi khi xóa sinh viên: " + error.message);

    }

}


// =====================================
// 8. TÌM KIẾM
// =====================================

function searchStudents() {

    const keyword =
        document.getElementById("searchInput")
            .value
            .trim()
            .toLowerCase();


    const filteredStudents =
        students.filter(student => {

            return (

                String(student.studentCode ?? "")
                    .toLowerCase()
                    .includes(keyword)

                ||

                String(student.fullName ?? "")
                    .toLowerCase()
                    .includes(keyword)

                ||

                String(student.email ?? "")
                    .toLowerCase()
                    .includes(keyword)

                ||

                String(student.phone ?? "")
                    .toLowerCase()
                    .includes(keyword)

                ||

                String(student.className ?? "")
                    .toLowerCase()
                    .includes(keyword)

            );

        });


    renderStudents(filteredStudents);

}


// =====================================
// 9. BẢO VỆ TEXT HTML
// =====================================

function escapeHtml(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}


// =====================================
// 10. TẢI DANH SÁCH KHI MỞ TRANG
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    loadStudents();

});
