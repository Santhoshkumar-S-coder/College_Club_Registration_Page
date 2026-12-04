const form = document.getElementById("registrationForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

let students = [];

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const department = document.getElementById("department").value.trim();
  const email = document.getElementById("email").value.trim();
  const club = document.getElementById("club").value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    message.style.color = "red";
    message.textContent = "Please enter a valid email address!";
    return;
  }

  if (club === "") {
    message.style.color = "red";
    message.textContent = "Please select a club!";
    return;
  }

  const student = {
    name: name,
    department: department,
    email: email,
    club: club,
  };

  students.push(student);

  displayStudents();

  message.style.color = "green";
  message.textContent = "Registration successful!";

  form.reset();
});

function displayStudents() {
  studentList.innerHTML = "";

  students.forEach(function (student) {
    const li = document.createElement("li");

    li.textContent =
      "Name: " +
      student.name +
      " | Department: " +
      student.department +
      " | Email: " +
      student.email +
      " | Club: " +
      student.club;

    studentList.appendChild(li);
  });
}
