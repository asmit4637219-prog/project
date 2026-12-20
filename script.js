const content = document.getElementById("content");

async function loadHTML(file) {
    const response = await fetch(file);
    content.innerHTML = await response.text();
}

document.getElementById("temp1").addEventListener("click", function () {
    loadHTML("temp1.html");
});

document.getElementById("temp2").addEventListener("click", function () {
    loadHTML("temp2.html");
});
//form ka kaam chalu
const form=document.getElementById("form");
form.addEventListener("input", function () {
    const data = Object.fromEntries(new FormData(form));
    localStorage.setItem("formData", JSON.stringify(data));
});
    const saved = JSON.parse(localStorage.getItem("formData"));
if (saved) {
    for (const key in saved) {
    const field = form.elements[key];
    if (field) field.value = saved[key];
    }
}