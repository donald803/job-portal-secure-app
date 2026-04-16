/*
Student Name: Donald Attu
Student ID: 8991022
Activity: Secure Client-Server Application
File: app.js

Description:
Frontend JavaScript for handling user interactions,
including login, job search, file upload, and admin checks.
Communicates with backend API.
*/

const API_URL = "http://localhost:5000";

// LOGIN
async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    alert(data.message);

    window.location.href = "dashboard.html";
}

// SEARCH
async function searchJobs() {
    const query = document.getElementById("searchInput").value;

    const res = await fetch(`${API_URL}/search?query=${query}`);
    const data = await res.json();

    document.getElementById("results").innerHTML =
        data.results.map(r => `<div>${r}</div>`).join('');
}

// UPLOAD
async function uploadFile() {
    const file = document.getElementById("resume").files[0];
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData
    });

    const data = await res.json();
    alert(data.message);
}

// ADMIN
async function checkAdmin() {
    const res = await fetch("http://localhost:5000/admin", {
        headers: {
            role: "admin"
        }
    });

    const data = await res.json();
    alert(data.message);
}