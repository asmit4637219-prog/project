const form = document.getElementById("form");

function updateResume() {
  document.querySelectorAll("[data-from]").forEach(function (output) {
    const input = document.getElementById(output.dataset.from);
    let value = input.value;

    // show "12 th pass" instead of "12"
    if (input.tagName === "SELECT") {
      value = value ? input.options[input.selectedIndex].text : "";
    }

    output.textContent = value;
  });
}

form.addEventListener("input", updateResume);

form.addEventListener("submit", function (e) {
  e.preventDefault();  // stops the page from reloading
  updateResume();
});

// wait until the fields are cleared, then update
form.addEventListener("reset", () => setTimeout(updateResume));