function adam() {
    let hesham = document.getElementById("adam")
    console.log(hesham.value)
    let password = document.getElementById("adam2")
    console.log(password.value)
    if (hesham.value == "01032372886" && password.value == "Adam@17516") {
        console.log("successful login")
    } else {
        console.log("you don't have account")
    }
}
function adam() {
  let phoneInput = document.getElementById("adam");
  let passInput = document.getElementById("adam2");

  // remove old red lines
  phoneInput.classList.remove("error-line");
  passInput.classList.remove("error-line");

  if (phoneInput.value !== "" && passInput.value !== "") {
    window.location.href = "guess.html";
  } else {
    // add red line if empty
    if (phoneInput.value === "") {
      phoneInput.classList.add("error-line");
    }
    if (passInput.value === "") {
      passInput.classList.add("error-line");
    }
    // show alert
    alert("Please enter phone and password");
  }
}



