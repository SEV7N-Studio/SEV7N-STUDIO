// ===============================
// HAMBURGER MENU TOGGLE
// ===============================
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// ===============================
// COMMENT SYSTEM
// ===============================
const commentForm = document.getElementById("commentForm");
const commentInput = document.getElementById("commentInput");
const commentList = document.getElementById("commentList");

// Load saved comments from localStorage when page loads
document.addEventListener("DOMContentLoaded", () => {
  const savedComments = JSON.parse(localStorage.getItem("comments")) || [];
  savedComments.forEach(addCommentToList);
});

// Add new comment
commentForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const text = commentInput.value.trim();
  if (text !== "") {
    addCommentToList(text);
    saveComment(text);
    commentInput.value = "";
  }
});

// Function to display a comment on the page
function addCommentToList(text) {
  const div = document.createElement("div");
  div.classList.add("comment");
  div.textContent = text;
  commentList.appendChild(div);
}

// Function to save comment in localStorage
function saveComment(text) {
  const savedComments = JSON.parse(localStorage.getItem("comments")) || [];
  savedComments.push(text);
  localStorage.setItem("comments", JSON.stringify(savedComments));
}
