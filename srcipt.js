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
let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Live email validation
emailInput.addEventListener("input", function () {
  let email = emailInput.value.trim();

  if (email === "") {
    emailError.textContent = "";
  } else if (!pattern.test(email)) {
    emailError.style.color = "red";
    emailError.textContent = "❌ Please enter a valid email address!";
  } else {
    emailError.style.color = "green";
    emailError.textContent = "✅ Valid email address!";
  }
});

// Register student
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = nameInput.value.trim();
  let department = departmentInput.value.trim();
  let email = emailInput.value.trim();
  let club = clubInput.value;

  // Check empty fields
  if (name === "" || department === "" || email === "" || club === "") {
    message.style.color = "red";
    message.textContent = "Please fill in all the fields!";
    return;
  }

  // Check email format
  if (!pattern.test(email)) {
    emailError.style.color = "red";
    emailError.textContent = "❌ Please enter a valid email address!";

    message.style.color = "red";
    message.textContent = "Registration failed. Check your email.";

    return;
  }

  // Check duplicate email
  let duplicate = students.some(function (student) {
    return student.email.toLowerCase() === email.toLowerCase();
  });

  if (duplicate) {
    message.style.color = "red";
    message.textContent = "This email is already registered!";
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

  // Add student to array
  students.push(student);

  // Save in Local Storage
  localStorage.setItem("students", JSON.stringify(students));

  // Show success message
  message.style.color = "green";
  message.textContent = "Registration successful!";

  // Clear form
  form.reset();
  emailError.textContent = "";

  // Display updated student list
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

  // Update total count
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
