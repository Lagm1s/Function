let btn=document.getElementById("btn")
btn.addEventListener("click",()=>{
    let name=document.getElementById("name")
    name.value="Name"
    let phone=document.getElementById("phone")
    phone.value="8-888-888-88-88"
    let Email=document.getElementById("Email")
    Email.value="Email"
    let Age=document.getElementById("Age")
    Age.value="19"
    let Sex=document.getElementById("Sex")
    Sex.value="Men"
    let list=document.getElementById("list")
    list.value="vse rabotaet horosho"
   let horns = document.querySelectorAll("#horns")
for(let i of horns){
    i.checked = true
}
})