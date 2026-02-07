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
