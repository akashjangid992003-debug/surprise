const button = document.getElementById("btn");
const message = document.getElementById("message");

button.addEventListener("click", function () {

    button.style.display = "none";

    let text = "⏳ Loading your surprise...";
    message.innerHTML = text;

    setTimeout(() => {

        const loveMessage =
        "❤️ Dear My Love ❤️" +
        "Every moment with you makes my life more beautiful." +
        "Thank you for always making me smile. 😊" +
        "I feel lucky to have you in my life. 🌹" +
        "I Love You Forever ❤️";

        message.innerHTML = "";
        let i = 0;

        function typeWriter() {
            if (i < loveMessage.length) {
                message.innerHTML += loveMessage.charAt(i);
                i++;
                setTimeout(typeWriter, 35);
            }
        }

        typeWriter();

    }, 2000);

});