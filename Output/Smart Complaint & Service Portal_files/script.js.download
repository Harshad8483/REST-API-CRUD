const API = "http://localhost:3000/api/complaints";

const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const descriptionInput = document.getElementById("description");
const list = document.getElementById("list");

function createComplaint() {
  if (!nameInput.value || !descriptionInput.value) {
    alert("Please fill all fields");
    return;
  }

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: nameInput.value,
      category: categoryInput.value,
      description: descriptionInput.value
    })
  }).then(() => {
    nameInput.value = "";
    descriptionInput.value = "";
    loadComplaints();
  });
}

function loadComplaints() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      list.innerHTML = "";

      if (data.length === 0) {
        list.innerHTML = "<p>No complaints registered yet.</p>";
        return;
      }

      data.forEach(c => {
        list.innerHTML += `
          <div class="card">
            <h4>${c.name}</h4>
            <div class="category">${c.category}</div>
            <p>${c.description}</p>
            <span class="badge">${c.status}</span>
            <button class="delete-btn" onclick="deleteComplaint(${c.id})">
              Delete Complaint
            </button>
          </div>
        `;
      });
    });
}

function deleteComplaint(id) {
  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => loadComplaints());
}

loadComplaints();
