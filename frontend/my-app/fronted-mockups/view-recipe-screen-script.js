/* Set the width of the side navigation to 250px */
function openNav() {
    document.getElementById("menu-side-nav").style.width = "250px";
}
  
  /* Set the width of the side navigation to 0 */
  function closeNav() {
    document.getElementById("menu-side-nav").style.width = "0";
}

document.getElementById("submit").addEventListener("click", function () {
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  const signupData = {
      username: username,
      email: email,
      password: password
  };

  console.log(signupData);

  if (password !== confirmPassword) {
      console.error("Passwords do not match!");
      return;
  }
  else {
      window.location.href='login_screen.html';
  }
});

