function sendMessage(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let people = document.getElementById("people").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    if(name==""){
        alert("Please enter your name.");
    }
    else if(email==""){
        alert("Please enter your email.");
    }
    else if(people==""){
        alert("Please enter number of people.");
    }
    else if(date==""){
        alert("Please enter the date.");
    }
    else if(time==""){
        alert("Please enter the time.");
    }
    else{
        alert("Thank you "+ name + "," + " your reservation is confirmed");
    }

}