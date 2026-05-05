const inputs = document.querySelectorAll("input");
const progress = document.getElementById("progress");
const generateBtn = document.getElementById("generateBtn");
const loading = document.getElementById("loading");
const preview = document.getElementById("preview");

inputs.forEach(input => {
  input.addEventListener("input", updateProgress);
});

function updateProgress() {
  let filled = 0;

  inputs.forEach(input => {
    if (input.value.trim() !== "") filled++;
  });

  progress.style.width = (filled / inputs.length) * 100 + "%";
}

generateBtn.addEventListener("click", () => {
  loading.style.display = "block";

  setTimeout(() => {
    loading.style.display = "none";

    const name = document.getElementById("name").value || "Your Name";

    document.getElementById("previewName").textContent = name;
    document.getElementById("previewRole").textContent =
      document.getElementById("role").value || "Your Role";

    document.getElementById("previewEmail").textContent =
      document.getElementById("email").value || "email@example.com";

    document.getElementById("previewLocation").textContent =
      document.getElementById("location").value || "Location";

    document.getElementById("previewExperience").textContent =
      document.getElementById("experience").value || "Experience";

    document.getElementById("avatar").textContent =
      name.charAt(0).toUpperCase();

    const score = Math.floor(Math.random() * 15) + 85;
    document.getElementById("score").textContent =
      "AI Score: " + score + "%";

    const skills = document.getElementById("skills").value.split(",");
    const skillsBox = document.getElementById("skillsBox");
    skillsBox.innerHTML = "";

    skills.forEach(skill => {
      if (skill.trim() !== "") {
        const tag = document.createElement("span");
        tag.textContent = skill.trim();
        skillsBox.appendChild(tag);
      }
    });

    preview.classList.add("generated");
  }, 2200);
});