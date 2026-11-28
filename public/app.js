
document.addEventListener("DOMContentLoaded", () => {
  const imageInput = document.getElementById("image");
  const preview = document.getElementById("preview");
  const status = document.getElementById("status");

  if (imageInput && preview) {
    imageInput.addEventListener("change", () => {
      const file = imageInput.files[0];

      if (file) {
        preview.src = URL.createObjectURL(file);
        preview.hidden = false;
      }
    });
  }

  window.generate = function () {
    const prompt = document.getElementById("prompt").value.trim();

    if (!prompt) {
      alert("Please describe your video first.");
      return;
    }

    status.textContent =
      "Demo only: AI generation API is not connected yet.";
  };
});
