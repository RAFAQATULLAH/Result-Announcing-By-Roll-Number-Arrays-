let a=[,"Name : ALI </br> Roll No : 1 </br> Marks : 76","Name : SAAD </br> Roll No : 2 </br> Marks : 54","Name : Hamza </br> Roll No : 3 </br> Marks : 86","Name : Umer </br> Roll No : 4 </br> Marks : 81", "Name : Karim </br> Roll No : 5 </br> Marks : 68" ]
let b=+prompt("Enter Your Roll Number From 1 to 5");
if(b===0){
  alert("Invalid Roll Number");
  b=+prompt("Enter Your Roll Number Between 1 and 5");
}
document.write("<h1> Your Maths Result </h1> </br>"+a[b])
