// Fetch projects from backend
fetch("http://localhost:5000/projects")
  .then(res => res.json())
  .then(data => {
    const projectList = document.getElementById("projectList");

    data.forEach(p => {
      const div = document.createElement("div");
      div.className = "project";

      div.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <button onclick="window.open('${p.demo || "#"}')">Live Demo</button>
        <button onclick="window.open('${p.source || "#"}')">View Source</button>
      `;

      projectList.appendChild(div);
    });
  });