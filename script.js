const container = document.createElement("div")
container.setAttribute("style","height:289px; width:289px;display:flex;flex-wrap:wrap")
for (i = 0 ; i < 256 ; i++){
    const div = document.createElement("div")
    div.setAttribute("style","width:16px;height:16px;border:1px solid")
      div.addEventListener("mouseenter",(e) =>{
        div.style.background= "red"
    })
    container.appendChild(div)
}
document.body.appendChild(container)


