function validate() {
  const email = document.getElementById("email").value;
  if (email === "") {
    alert("Please enter email");
  } else {
    alert("Thank you!");
  }
}
