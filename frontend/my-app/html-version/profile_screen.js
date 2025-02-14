var editButton = document.getElementById("edit");
var bio = document.getElementById("bio");
var user = document.getElementById("username");
var email = document.getElementById("email");

const userProfileData = {
    username: user.textContent.trim(), 
    bio: bio.textContent.trim(),
    email: email.value,
    password: "pass123"
};

console.log(userProfileData); // Log before changing

// Handle username or bio editing
editButton.addEventListener("click", function () {
    if (editButton.textContent === "Save") {
        // User wants to save their changes
        const usernameInput = document.querySelector(".username-input");
        const bioTextarea = document.querySelector(".bio-textarea");

        // Update DTO with entereed values
        userProfileData.username = usernameInput.value;
        userProfileData.bio = bioTextarea.value;

        // Update the page with the new values
        user.textContent = userProfileData.username;
        bio.textContent = userProfileData.bio;

        editButton.textContent = "Edit Profile";
        console.log("Profile updated:", userProfileData); // Log to show changes
    } 
    else {
        // User wants to edit
        // Convert username to an input field
        const usernameInput = document.createElement("input");
        usernameInput.classList.add("username-input");
        usernameInput.type = "text";
        usernameInput.value = userProfileData.username; // pre-fill with previously entered value
        user.innerHTML = "";
        user.appendChild(usernameInput);

        // Convert bio to textarea
        const bioTextarea = document.createElement("textarea");
        bioTextarea.classList.add("bio-textarea");
        bioTextarea.value = userProfileData.bio.trim(); // pre-fill with previously entered value
        bio.innerHTML = "";
        bio.appendChild(bioTextarea);
        editButton.textContent = "Save";
    }
});

// Handle email change
var emailButton = document.getElementById("submit_email_change");

emailButton.addEventListener("click", function () {
    if (emailButton.textContent === "Save Email") {
        userProfileData.email = email.value;
        email.setAttribute("readonly", true);
        emailButton.textContent = "Change email address";
        console.log("Email updated:", userProfileData); // Log to show changes
    } else {
        email.removeAttribute("readonly");
        email.focus();
        emailButton.textContent = "Save Email";
    }
});

// Handle password change
var pwButton = document.getElementById("submit_pw_change");

pwButton.addEventListener("click", function () {
    var prevPw = document.getElementById("prev_pw").value;
    var newPw = document.getElementById("new_pw").value;

    const newPwData = {
        prevPw: prevPw,
        newPw: newPw
    };
    userProfileData.password = newPw;

    console.log(newPwData);
    console.log("Password updated:", userProfileData); // Log to show changes

    document.getElementById("prev_pw").value = "";
    document.getElementById("new_pw").value = "";
});