
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;
      const role = document.getElementById("role").value;

      // Simple simulation
      if (role === "admin" && username === "admin" && password === "admin123") {
        window.location.href = "admin.html";
      } else if (role === "student" && username === "student" && password === "student123") {
        window.location.href = "student.html";
      } else {
        alert("Invalid credentials! Use admin/admin123 or student/student123");
      }
    });
  }

  const noticeForm = document.getElementById("noticeForm");
  if (noticeForm) {
    noticeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const noticeText = document.getElementById("noticeText").value;
      let notices = JSON.parse(localStorage.getItem("notices")) || [];
      notices.push(noticeText);
      localStorage.setItem("notices", JSON.stringify(notices));
      document.getElementById("noticeText").value = "";
      displayNotices("noticeList");
    });
    displayNotices("noticeList");
  }

  const feedbackForm = document.getElementById("feedbackForm");
  if (feedbackForm) {
    feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const feedbackText = document.getElementById("feedbackText").value;
      let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
      feedbacks.push(feedbackText);
      localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
      document.getElementById("feedbackText").value = "";
      displayFeedback();
    });
    displayFeedback();
  }

  if (document.getElementById("studentNoticeList")) {
    displayNotices("studentNoticeList");
  }

  const profileImageInput = document.getElementById("profileImage");
  if (profileImageInput) {
    profileImageInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          localStorage.setItem("profileImage", event.target.result);
          showProfileImage();
        };
        reader.readAsDataURL(file);
      }
    });
    showProfileImage();
  }
});

function showSection(sectionId) {
  document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
  document.getElementById(sectionId).style.display = "block";
}

function displayNotices(listId) {
  const notices = JSON.parse(localStorage.getItem("notices")) || [];
  const list = document.getElementById(listId);
  if (list) {
    list.innerHTML = "";
    notices.forEach((notice) => {
      const li = document.createElement("li");
      li.textContent = notice;
      list.appendChild(li);
    });
  }
}

function payFees() {
  document.getElementById("feesStatus").textContent = "Successful";
  document.getElementById("receipt").innerHTML = `
    <h4>Payment Receipt</h4>
    <p>Student Name: John Doe</p>
    <p>Amount Paid: ₹50,000</p>
    <p>Date: ${new Date().toLocaleDateString()}</p>
  `;
}

function displayFeedback() {
  const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
  const list = document.getElementById("feedbackList");
  if (list) {
    list.innerHTML = "";
    feedbacks.forEach((fb, i) => {
      const p = document.createElement("p");
      p.textContent = `Feedback ${i+1}: ${fb}`;
      list.appendChild(p);
    });
  }
}
function showProfileImage() {
  const imgData = localStorage.getItem("profileImage");
  const display = document.getElementById("profileDisplay");
  if (imgData && display) {
    display.innerHTML = `<img src="${imgData}" alt="Profile Image">`;
  }
}