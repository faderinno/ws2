// kysy onko opiskelija
const isStudent = confirm("Are you a student?");

// valitse viesti
const messageDiv = document.getElementById("message");

// kysy käyttäjän vastausta
if (isStudent) {
    messageDiv.textContent = "Welcome student";
} else {
    messageDiv.textContent = "Sorry, this page is for students only";
}