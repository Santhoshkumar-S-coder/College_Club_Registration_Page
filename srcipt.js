let students = JSON.parse(localStorage.getItem("students")) || [];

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

// Check email while typing
emailInput.addEventListener("input", function () {
  let email = emailInput.value.trim();

  if (email === "") {
    emailError.textContent = "";
  } else if (!emailPattern.test(email)) {
    emailError.style.color = "red";
    emailError.textContent =
      "❌ Invalid email! Please enter a valid email address.";
  } else {
    emailError.style.color = "green";
    emailError.textContent = "✅ Email address is valid!";
  }
});

// Register student
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = nameInput.value.trim();
  let department = departmentInput.value.trim();
  let email = emailInput.value.trim();
  let club = clubInput.value;

  message.textContent = "";

  // Check empty fields
  if (name === "" || department === "" || email === "" || club === "") {
    message.style.color = "red";
    message.textContent = "Please fill in all the fields!";
    return;
  }

  // Check email format
  if (!emailPattern.test(email)) {
    emailError.style.color = "red";
    emailError.textContent =
      "❌ Invalid email! Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  // Check duplicate email
  let duplicate = students.some(function (student) {
    return student.email.toLowerCase() === email.toLowerCase();
  });

  if (duplicate) {
    emailError.style.color = "red";
    emailError.textContent = "This email is already registered!";
    return;
  }

  // Create student
  let student = {
    id: Date.now(),
    name: name,
    department: department,
    email: email,
    club: club,
  };

  students.push(student);

  // Save student
  localStorage.setItem("students", JSON.stringify(students));

  message.style.color = "green";
  message.textContent = "Registration successful!";

  form.reset();
  emailError.textContent = "";

  displayStudents();
});

// Display students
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
      students = students.filter(function (s) {
        return s.id !== student.id;
      });

      localStorage.setItem("students", JSON.stringify(students));
      displayStudents();
    });

    card.appendChild(details);
    card.appendChild(deleteButton);
    studentList.appendChild(card);
  });

  total.textContent = students.length;
}

// Search students
search.addEventListener("input", displayStudents);

// Load saved students
displayStudents();
