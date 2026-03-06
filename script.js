// Button interaction
document.getElementById("hireBtn").addEventListener("click", function(){
alert("Thank you for your interest! Contact me below.");
});

// jQuery Form Validation
$(document).ready(function(){

$("#contactForm").submit(function(e){
e.preventDefault();

let name = $("#name").val();
let email = $("#email").val();
let message = $("#message").val();

if(name === "" || email === "" || message === ""){
$("#formMessage").text("Please fill all fields.").css("color","red");
}else{
$("#formMessage").text("Message sent successfully!").css("color","green");
}

});

});