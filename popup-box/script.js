const openEl = document.querySelector("#openBtn")
const overlayEl = document.querySelector("#overlay")
const closeEl = document.querySelector("#closeBtn")
const popEl = document.querySelector(".popup")

const popFnc = function () {
  overlayEl.classList.toggle("active")
}

openEl.addEventListener("click" ,()=> {
  popFnc()
})

closeEl.addEventListener("click" ,()=> {
 popFnc()
})

overlayEl.addEventListener("click",(event)=> {
    if(!popEl.contains(event.target)) {
    popFnc()
   }
})

document.body.addEventListener("keydown",(event)=> {
  if (event.key === "Escape" && overlayEl.classList.contains("active")){
   popFnc()
  }
})

