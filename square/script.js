
let div2 = document.getElementById("div2")
let div3 = document.getElementById("div3")
let width=prompt("Введите ширину")
let height=prompt("Введите высоту")
let squre=document.getElementById("div")
squre.style.width= width +"px"
squre.style.height= height+"px"
squre.style.background="red"
let ploshad=height*width
let perimetr= (Number(height)+Number(width))*2
div2.innerText="Площадь прямоугольника равна "+ploshad
div3.innerText="Периметр прямоугольника равен " + perimetr
