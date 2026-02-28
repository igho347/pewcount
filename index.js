// 1. Grab the save-el paragrah and store it in a variable called saveEl
saveEl = document.getElementById("save-el")

let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.innerText = count
}

function save() {
   if (count === 0) return
    let total = count + "-"
    saveEl.innerText += total 
    count = 0
    countEl.innerText = count
    console.log(count)
}