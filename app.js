let inp = document.querySelector("input")
let btn = document.querySelector("button")
let ul = document.querySelector("ul")
let del = document.querySelector(".delete")

btn.addEventListener("click" , function(){
    let item = document.createElement("li")
    item.innerText = inp.value
    ul.append(item)


    let del = document.createElement("button")
    del.innerText = "Delete";
    del.classList.add("delete")
    ul.append(del)
    
})
del.addEventListener("click" , function(){
    item.remove()
})
