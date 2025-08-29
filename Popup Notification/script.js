// script.js
// Get modal element
const modal = document.getElementById("myModal");

// Get open modal button
const openBtn = document.getElementById("openModalBtn");

// Get close button
const closeBtn = document.querySelector(".ok");

// Open modal on button click
openBtn.onclick = () => {
  modal.style.display = "block";
};

// Close modal on close (×) click
closeBtn.onclick = () => {
  modal.style.display = "none";
};

// Close modal if user clicks outside the modal content
window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};
