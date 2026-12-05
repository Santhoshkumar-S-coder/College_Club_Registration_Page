let students = JSON.parse(localStorage.getItem("students")) || [];

// Get HTML elements
const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const departmentInput = document.getElementById("department");
const emailInput = document.getElementById("email");
const clubInput = document.getElementById("club");

const emailError = document.getElementById("emailError");
const message = document.getElementById("message");
const studentList = document.getElementById("studentList");
const total = document.getElementById("total");
const search = document.getElementById("search");

// Email validation pattern
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Name validation pattern
let namePattern = /^[A-Za-z ]+$/;

// Department validation pattern
let departmentPattern = /^[A-Za-z ]+$/;

// Show error message
function showError(element, text) {
  element.textContent = text;
  element.style.color = "red";
}

// Clear error message
function clearError(element) {
  element.textContent = "";
}

// Live email validation
emailInput.addEventListener("input", function () {
  let email = emailInput.value.trim();

  if (email === "") {
    showError(emailError, "Please enter your email.");
  } else if (!emailPattern.test(email)) {
    showError(emailError, "❌ Please enter a valid email address!");
  } else {
    emailError.style.color = "green";
    emailError.textContent = "✅ Valid email address!";
  }
});

// Registration form validation
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = nameInput.value.trim();
  let department = departmentInput.value.trim();
  let email = emailInput.value.trim();
  let club = clubInput.value;

  // Clear previous messages
  clearError(message);

  // Check student name
  if (name === "") {
    showError(message, "Please enter your name.");
    nameInput.focus();
    return;
  }

  if (!namePattern.test(name)) {
    showError(message, "Name should contain only letters and spaces.");
    nameInput.focus();
    return;
  }

  // Check department
  if (department === "") {
    showError(message, "Please enter your department.");
    departmentInput.focus();
    return;
  }

  if (!departmentPattern.test(department)) {
    showError(message, "Department should contain only letters and spaces.");
    departmentInput.focus();
    return;
  }

  // Check email
  if (email === "") {
    showError(emailError, "Please enter your email.");
    emailInput.focus();
    return;
  }

  if (!emailPattern.test(email)) {
    showError(emailError, "❌ Please enter a valid email address!");
    emailInput.focus();
    return;
  }

  clearError(emailError);

  // Check duplicate email
  let duplicate = students.some(function (student) {
    return student.email.toLowerCase() === email.toLowerCase();
  });

  if (duplicate) {
    showError(message, "This email is already registered!");
    emailInput.focus();
    return;
  }

  // Check club selection
  if (club === "") {
    showError(message, "Please select a club.");
    clubInput.focus();
    return;
  }

  // Create student object
  let student = {
    id: Date.now(),
    name: name,
    department: department,
    email: email,
    club: club,
  };

  // Add student
  students.push(student);

  // Save in Local Storage
  localStorage.setItem("students", JSON.stringify(students));

  // Success message
  message.style.color = "green";
  message.textContent = "✅ Registration successful!";

  // Clear form
  form.reset();
  clearError(emailError);

  // Display students
  displayStudents();
});

// Display registered students
function displayStudents() {
  studentList.innerHTML = "";

  let searchText = search.value.toLowerCase();

  let filteredStudents = students.filter(function (student) {
    return student.name.toLowerCase().includes(searchText);
  });

  filteredStudents.forEach(function (student) {
    let card = document.createElement("div");
    card.className = "student-card";

    let details = document.createElement("p");

    details.textContent =
      "Name: " +
      student.name +
      " | Department: " +
      student.department +
      " | Email: " +
      student.email +
      " | Club: " +
      student.club;

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function () {
      deleteStudent(student.id);
    });

    card.appendChild(details);
    card.appendChild(deleteButton);

    studentList.appendChild(card);
  });

  total.textContent = students.length;
}

// Delete student
function deleteStudent(id) {
  students = students.filter(function (student) {
    return student.id !== id;
  });

  localStorage.setItem("students", JSON.stringify(students));

  displayStudents();
}

// Search students
search.addEventListener("input", function () {
  displayStudents();
});

// Display saved students when page loads
displayStudents();
