// Get saved students from Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Get HTML elements
const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const departmentInput = document.getElementById("department");
const emailInput = document.getElementById("email");
const clubInput = document.getElementById("club");

const nameError = document.getElementById("nameError");
const departmentError = document.getElementById("departmentError");
const emailError = document.getElementById("emailError");

const message = document.getElementById("message");
const studentList = document.getElementById("studentList");
const total = document.getElementById("total");
const search = document.getElementById("search");

// Validation patterns
let namePattern = /^[A-Za-z ]+$/;
let departmentPattern = /^[A-Za-z ]+$/;
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Function to show error
function showError(element, text) {
  element.textContent = "❌ " + text;
  element.className = "error invalid";
}

// Function to show success
function showSuccess(element, text) {
  element.textContent = "✅ " + text;
  element.className = "error valid";
}

// NAME VALIDATION
nameInput.addEventListener("input", function () {
  let name = nameInput.value.trim();

  if (name === "") {
    showError(nameError, "Please enter your name.");
  } else if (!namePattern.test(name)) {
    showError(nameError, "Name should contain only letters and spaces.");
  } else {
    showSuccess(nameError, "Name is valid!");
  }
});

// DEPARTMENT VALIDATION
departmentInput.addEventListener("input", function () {
  let department = departmentInput.value.trim();

  if (department === "") {
    showError(departmentError, "Please enter your department.");
  } else if (!departmentPattern.test(department)) {
    showError(
      departmentError,
      "Department should contain only letters and spaces.",
    );
  } else {
    showSuccess(departmentError, "Department is valid!");
  }
});

// EMAIL VALIDATION
emailInput.addEventListener("input", function () {
  let email = emailInput.value.trim();

  if (email === "") {
    showError(emailError, "Please enter your email.");
  } else if (!emailPattern.test(email)) {
    showError(emailError, "Please enter a valid email address!");
  } else {
    showSuccess(emailError, "Email address is valid!");
  }
});

// FORM SUBMISSION
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = nameInput.value.trim();
  let department = departmentInput.value.trim();
  let email = emailInput.value.trim();
  let club = clubInput.value;

  // Clear previous general message
  message.textContent = "";

  // Check name
  if (name === "") {
    showError(nameError, "Please enter your name.");
    nameInput.focus();
    return;
  }

  if (!namePattern.test(name)) {
    showError(nameError, "Name should contain only letters and spaces.");
    nameInput.focus();
    return;
  }

  // Check department
  if (department === "") {
    showError(departmentError, "Please enter your department.");
    departmentInput.focus();
    return;
  }

  if (!departmentPattern.test(department)) {
    showError(
      departmentError,
      "Department should contain only letters and spaces.",
    );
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
    showError(emailError, "Please enter a valid email address!");
    emailInput.focus();
    return;
  }

  // Check duplicate email
  let duplicate = students.some(function (student) {
    return student.email.toLowerCase() === email.toLowerCase();
  });

  if (duplicate) {
    showError(emailError, "This email is already registered!");
    emailInput.focus();
    return;
  }

  // Check club
  if (club === "") {
    message.style.color = "red";
    message.textContent = "❌ Please select a club.";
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

  // Save student in Local Storage
  localStorage.setItem("students", JSON.stringify(students));

  // Show success message
  message.style.color = "green";
  message.textContent = "✅ Registration successful!";

  // Clear form and validation messages
  form.reset();

  nameError.textContent = "";
  departmentError.textContent = "";
  emailError.textContent = "";

  // Update student list
  displayStudents();
});

// DISPLAY REGISTERED STUDENTS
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

  // Update total registrations
  total.textContent = students.length;
}

// DELETE STUDENT
function deleteStudent(id) {
  students = students.filter(function (student) {
    return student.id !== id;
  });

  localStorage.setItem("students", JSON.stringify(students));

  displayStudents();
}

// SEARCH STUDENTS
search.addEventListener("input", function () {
  displayStudents();
});

// DISPLAY SAVED STUDENTS WHEN PAGE LOADS
displayStudents();
