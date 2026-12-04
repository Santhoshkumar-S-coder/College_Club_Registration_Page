// Get HTML elements

const form = document.getElementById("registrationForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

const emailInput = document.getElementById("email");
const emailFeedback = document.getElementById("emailFeedback");

const searchInput = document.getElementById("searchInput");
const filterClub = document.getElementById("filterClub");

const totalStudents = document.getElementById("totalStudents");
const totalClubs = document.getElementById("totalClubs");

// Load saved students from Local Storage

let students = [];

try {
  students = JSON.parse(localStorage.getItem("clubStudents")) || [];
  if (!Array.isArray(students)) students = [];
} catch {
  students = [];
}

// Save students to Local Storage

function saveStudents() {
  localStorage.setItem("clubStudents", JSON.stringify(students));
}

// Email validation while typing

emailInput.addEventListener("input", function () {
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    emailFeedback.textContent = "";
  } else if (emailPattern.test(email)) {
    emailFeedback.textContent = "✓ Valid email address";
    emailFeedback.style.color = "green";
  } else {
    emailFeedback.textContent = "✗ Please enter a valid email";
    emailFeedback.style.color = "red";
  }
});

// Registration form submission

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const department = document.getElementById("department").value.trim();
  const email = emailInput.value.trim();
  const club = document.getElementById("club").value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validate name

  if (name.length < 2) {
    showMessage("Please enter a valid name!", "red");
    return;
  }

  // Validate department

  if (department === "") {
    showMessage("Please enter your department!", "red");
    return;
  }

  // Validate email

  if (!emailPattern.test(email)) {
    showMessage("Please enter a valid email address!", "red");
    return;
  }

  // Validate club selection

  if (club === "") {
    showMessage("Please select a club!", "red");
    return;
  }

  // Check duplicate email

  const duplicate = students.some(
    (student) => student.email.toLowerCase() === email.toLowerCase(),
  );

  if (duplicate) {
    showMessage("This email is already registered!", "red");
    return;
  }

  // Create student object

  const student = {
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    name: name,
    department: department,
    email: email,
    club: club,
  };

  // Add student

  students.push(student);

  // Save and update page

  saveStudents();
  displayStudents();

  showMessage("🎉 Registration successful!", "green");

  // Reset form

  form.reset();
  emailFeedback.textContent = "";
});

// Display messages

function showMessage(text, color) {
  message.textContent = text;
  message.style.color = color;
}

// Display registered students

function displayStudents() {
  studentList.innerHTML = "";

  // Search and filter

  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedClub = filterClub.value;

  const filteredStudents = students.filter((student) => {
    const matchesName = student.name.toLowerCase().includes(searchValue);

    const matchesClub = selectedClub === "" || student.club === selectedClub;

    return matchesName && matchesClub;
  });

  // Update statistics

  totalStudents.textContent = students.length;

  totalClubs.textContent = new Set(
    students.map((student) => student.club),
  ).size;

  // Empty list message

  if (filteredStudents.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-message";

    empty.textContent =
      students.length === 0
        ? "No registrations yet. Be the first to join! 🎓"
        : "No matching students found.";

    studentList.appendChild(empty);
    return;
  }

  filteredStudents.forEach((student) => {
    const card = document.createElement("div");
    card.className = "student-card";

    const heading = document.createElement("h3");
    heading.textContent = "👤 " + student.name;

    const department = document.createElement("p");
    department.textContent = "Department: " + student.department;

    const email = document.createElement("p");
    email.textContent = "Email: " + student.email;

    const club = document.createElement("span");
    club.className = "club-tag";
    club.textContent = "🎯 " + student.club;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete Registration";

    deleteButton.addEventListener("click", function () {
      const confirmDelete = confirm(
        "Are you sure you want to delete this registration?",
      );

      if (confirmDelete) {
        students = students.filter((s) => s.id !== student.id);

        saveStudents();
        displayStudents();

        showMessage("Registration deleted successfully!", "green");
      }
    });

    // Add elements to card

    card.appendChild(heading);
    card.appendChild(department);
    card.appendChild(email);
    card.appendChild(club);
    card.appendChild(deleteButton);

    studentList.appendChild(card);
  });
}

searchInput.addEventListener("input", displayStudents);

filterClub.addEventListener("change", displayStudents);

displayStudents();
