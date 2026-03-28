
document.getElementById("searchBtn").addEventListener("click", function () {
    let value = document.getElementById("searchInput").value;

    if (value === "") {
        alert("Please enter something to search");
    } else {
        alert("You searched for: " + value);
    }
});


document.querySelector(".btnn").addEventListener("click", function () {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please enter email and password");
    } else {
        alert("Login successful (Demo)");
    }
});