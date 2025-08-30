async function sendMessage() {
  let input = document.getElementById("user-input").value;
  if (!input) return;

  document.getElementById("chat-box").innerHTML += `<p><b>You:</b> ${input}</p>`;

  let res = await fetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: input })
  });

  let data = await res.json();
  document.getElementById("chat-box").innerHTML += `<p><b>Bot:</b> I suggest you explore <b>${data.career}</b>.</p>`;

  // Update dashboard
  document.getElementById("career").innerText = data.career;

  let skillsList = document.getElementById("skills");
  skillsList.innerHTML = "";
  data.skills.forEach(s => skillsList.innerHTML += `<li>${s}</li>`);

  let coursesList = document.getElementById("courses");
  coursesList.innerHTML = "";
  data.courses.forEach(c => coursesList.innerHTML += `<li>${c}</li>`);

  let mentorsList = document.getElementById("mentors");
  mentorsList.innerHTML = "";
  data.mentors.forEach(m => mentorsList.innerHTML += `<li>${m.name} – ${m.job}</li>`);
}
