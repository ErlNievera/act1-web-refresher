function changeText() {
    document.getElementById("text").innerText = "Hello JavaScript!";
}

let counter = 0;

function increment() {
    counter++;
    document.getElementById("count").innerText = counter;
}

document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("formMessage");

    if (name === "" || email === "") {
        message.style.color = "red";
        message.innerText = "Please fill in all fields.";
    } else {
        message.style.color = "green";
        message.innerText = "Form submitted successfully!";
    }
});