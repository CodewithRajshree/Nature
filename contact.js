
let form = document.getElementById("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    let valid = true;

    name.classList.remove("is-invalid");
    email.classList.remove("is-invalid");
    message.classList.remove("is-invalid");

    if (name.value.trim().length < 2) {
        name.classList.add("is-invalid");
        valid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
        email.classList.add("is-invalid");
        valid = false;
    }

    if (message.value.trim().length < 10) {
        message.classList.add("is-invalid");
        valid = false;
    }

    if (valid) {

        let receiver = "rajshree.sept24@gmail.com";

        let subject = encodeURIComponent("NatureVerse Contact Message");

        let body = encodeURIComponent(
            "Name: " + name.value +
            "\nEmail: " + email.value +
            "\n\nMessage: " + message.value
        );

        let gmailLink =
            "https://mail.google.com/mail/?view=cm&fs=1" +
            "&to=" + receiver +
            "&su=" + subject +
            "&body=" + body;

        window.open(gmailLink, "_blank");
    }
});
