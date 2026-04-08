var container=document.querySelector("#container")
var btn=document.querySelector("#btn")
var count=1
btn.addEventListener('click',()=>{
    let btnobj=document.createElement("button")
    btnobj.innerHTML="Button"+count++
    container.appendChild(btnobj)
    btnobj.addEventListener('click',()=>{
        btnobj.remove()
    })

})