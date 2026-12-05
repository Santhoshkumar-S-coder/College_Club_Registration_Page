const form = document.getElementById("registrationForm");

const studentList = document.getElementById("studentList");

const total = document.getElementById("total");

const message = document.getElementById("message");

const search = document.getElementById("search");

// Load students from Local Storage

let students = JSON.parse(localStorage.getItem("students")) || [];

// Register student

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();

  let department = document.getElementById("department").value.trim();

  let email = document.getElementById("email").value.trim();

  let club = document.getElementById("club").value;

  // Email validation

  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!pattern.test(email)) {
    message.style.color = "red";

    message.textContent = "Please enter a valid email!";

    return;
  }

  // Duplicate email check

  let duplicate = students.some(
    (student) => student.email.toLowerCase() === email.toLowerCase(),
  );

  if (duplicate) {
    message.style.color = "red";

    message.textContent = "Email already registered!";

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

  students.push(student);

  // Save data

  localStorage.setItem("students", JSON.stringify(students));

  message.style.color = "green";

  message.textContent = "🎉 Registration successful!";

  form.reset();

  displayStudents();
});

// Display students

function displayStudents() {
  studentList.innerHTML = "";

  let searchValue = search.value.toLowerCase();

  let filtered = students.filter((student) =>
    student.name.toLowerCase().includes(searchValue),
  );

  total.textContent = students.length;

  if (filtered.length === 0) {
    studentList.textContent = "No students found.";

    return;
  }

  filtered.forEach(function (student) {
    let div = document.createElement("div");

    div.className = "student";

    let heading = document.createElement("h3");
    heading.textContent = "👤 " + student.name;

    let department = document.createElement("p");
    department.textContent = "Department: " + student.department;

    let email = document.createElement("p");
    email.textContent = "Email: " + student.email;

    let club = document.createElement("p");
    club.textContent = "Club: " + student.club;

    let button = document.createElement("button");

    button.className = "delete";
    button.textContent = "Delete";

    button.onclick = function () {
      students = students.filter((s) => s.id !== student.id);

      localStorage.setItem("students", JSON.stringify(students));

      displayStudents();
    };

    div.appendChild(heading);
    div.appendChild(department);
    div.appendChild(email);
    div.appendChild(club);
    div.appendChild(button);

    studentList.appendChild(div);
  });
}
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

emailInput.addEventListener("input", function () {
  let email = emailInput.value.trim();

  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    emailError.textContent = "";
  } else if (!pattern.test(email)) {
    emailError.textContent = "❌ Please enter a valid email address!";
  } else {
    emailError.textContent = "✅ Valid email address!";
    emailError.style.color = "green";
  }
});

// Search students

search.addEventListener("input", displayStudents);

// Show saved students when page opens

displayStudents();
