// Navigation
const startBtn = document.getElementById("startBtn");
const landing = document.getElementById("landing");
const dashboard = document.getElementById("dashboard");

startBtn.addEventListener("click", () => {
    landing.classList.add("hidden");
    dashboard.classList.remove("hidden");
});

// Switch Sections
document.querySelectorAll("nav button[data-section]").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
        document.getElementById(btn.dataset.section).classList.remove("hidden");
    });
});

// Dark Mode
document.getElementById("darkToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// ================= NOTES =================

document.getElementById("addNoteBtn").addEventListener("click", () => {
    const input = document.getElementById("noteInput");
    if (input.value.trim() === "") return;

    const li = document.createElement("li");
    li.className = "note-item";
    li.innerHTML = `
        <span>${input.value}</span>
        <button onclick="this.parentElement.remove()">Delete</button>
    `;

    document.getElementById("notesList").appendChild(li);
    input.value = "";
});

// ================= TODO =================

document.getElementById("addTaskBtn").addEventListener("click", () => {
    const taskInput = document.getElementById("todoInput");
    if (taskInput.value.trim() === "") return;

    const li = document.createElement("li");
    li.className = "todo-item";
    li.innerHTML = `
        <span>${taskInput.value}</span>
        <div>
            <input type="checkbox">
            <button onclick="this.parentElement.parentElement.remove()">X</button>
        </div>
    `;

    li.querySelector("input").addEventListener("change", function() {
        li.classList.toggle("completed");
    });

    document.getElementById("todoList").appendChild(li);
    taskInput.value = "";
});

// ================= IMAGES =================

document.getElementById("imageInput").addEventListener("change", function(e){
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function() {
        const img = document.createElement("img");
        img.src = reader.result;
        document.getElementById("gallery").appendChild(img);
    }

    reader.readAsDataURL(file);
});

// ================= REVIEWS =================

document.getElementById("reviewsBtn").addEventListener("click", () => {
    document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById("reviews").classList.remove("hidden");

    fetch("https://jsonplaceholder.typicode.com/comments")
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById("reviewsContainer");
            container.innerHTML = "";

            data.slice(0, 5).forEach(review => {
                const div = document.createElement("div");
                div.className = "note-item";
                div.innerHTML = `
                    <strong>${review.name}</strong>
                    <p>${review.body}</p>
                `;
                container.appendChild(div);
            });
        });
});