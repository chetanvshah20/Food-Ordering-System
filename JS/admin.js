const adminUser = 'Admin'
const adminPass = 'Admin'

function  login()
{
    let username = document.getElementById("username").value
    let userpass = document.getElementById("password").value

    if(username === adminUser && userpass === adminPass)
    {
        localStorage.setItem("adminLogin","true");
        window.location.href = "src/Admindashboard.html"
    }
    else
    {
        alert("Invalid login")
    }
}