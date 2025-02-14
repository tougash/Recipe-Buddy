document.getElementById("submit").addEventListener("click", function () {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const userData = {
        username: username,
        password: password
    };

    const realUserData = {
        username: "123",
        password: "pass123"
    }

    if (userData.username === realUserData.username && userData.password === realUserData.password) {
        console.log(userData);  
        window.location.href='home_screen.html';
    }
    else {
        console.log(userData);  
        console.error("Invalid Login");
    }
});