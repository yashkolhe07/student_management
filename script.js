const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");

studentForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;
  const course = document.getElementById("course").value;

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${name}</td>
    <td>${roll}</td>
    <td>${course}</td>
    <td><button onclick="deleteRow(this)">Delete</button></td>
  `;

  studentTableBody.appendChild(row);

  studentForm.reset();
});

function deleteRow(button) {
  const row = button.parentNode.parentNode;
  studentTableBody.removeChild(row);
}
