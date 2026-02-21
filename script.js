// script.js
const API_URL = 'http://localhost:3000/api/students';

// ================= READ - Data Load करणे =================
async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        const students = await response.json();
        displayStudents(students);
    } catch (error) {
        console.error('Error loading students:', error);
    }
}

function displayStudents(students) {
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';

    students.forEach((student, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>${student.course}</td>
                <td>₹${student.fees}</td>
                <td>
                    <button class="btn-edit" onclick="editStudent('${student._id}')">✏️ Edit</button>
                    <button class="btn-delete" onclick="deleteStudent('${student._id}')">🗑️ Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// ================= CREATE - नवीन विद्यार्थी जोडणे =================
document.getElementById('studentForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const studentData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        course: document.getElementById('course').value,
        fees: document.getElementById('fees').value
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(studentData)
        });

        if (response.ok) {
            alert('✅ विद्यार्थी यशस्वीपणे जोडला गेला!');
            document.getElementById('studentForm').reset();
            loadStudents(); // पुन्हा data load करा
        } else {
            alert('❌ Error: ईमेल आधीपासून उपलब्ध आहे');
        }
    } catch (error) {
        console.error('Error adding student:', error);
        alert('❌ विद्यार्थी जोडण्यात अशुद्ध झाली');
    }
});

// ================= DELETE - विद्यार्थी काढणे =================
async function deleteStudent(id) {
    if (confirm('तुम्हाला हा विद्यार्थी काढायचा आहे का?')) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            alert('✅ विद्यार्थी काढला गेला!');
            loadStudents();
        } catch (error) {
            console.error('Error deleting student:', error);
        }
    }
}

// ================= EDIT - विद्यार्थी अपडेट करणे =================
async function editStudent(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const student = await response.json();

        document.getElementById('name').value = student.name;
        document.getElementById('email').value = student.email;
        document.getElementById('phone').value = student.phone;
        document.getElementById('course').value = student.course;
        document.getElementById('fees').value = student.fees;

        // Form मध्ये hidden field जोडा ID साठी
        document.getElementById('studentForm').dataset.editId = id;
        
        alert('✏️ फॉर्म अपडेटणि प करा आुन्हा सबमिट करा');
    } catch (error) {
        console.error('Error fetching student:', error);
    }
}

// Update functionality जोडणे
document.getElementById('studentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const editId = document.getElementById('studentForm').dataset.editId;
    
    if (editId) {
        // Update करणे
        const studentData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            course: document.getElementById('course').value,
            fees: document.getElementById('fees').value
        };

        try {
            await fetch(`${API_URL}/${editId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(studentData)
            });

            alert('✅ विद्यार्थी अपडेट झाला!');
            delete document.getElementById('studentForm').dataset.editId;
            document.getElementById('studentForm').reset();
            loadStudents();
        } catch (error) {
            console.error('Error updating student:', error);
        }
    }
});

// Page load होताच data load करा
loadStudents();