let input = document.getElementById('input');
let parentDiv = document.querySelector('.parent');

console.log(input.value);

let addBtn = document.getElementById('add');

addBtn.addEventListener('click', function() {

    let list =document.createElement('li');
    list.innerText = input.value;
    console.log(list);
    parentDiv.appendChild(list);

})


 let removeBtn = document.getElementById(`Remove`);

removeBtn.addEventListener(`click`, function() {
    let list = document.querySelector(`li`);
    parentDiv.removeChild(list);
    
})


let btn =document.getElementById('toggleBtn');

btn.addEventListener(`click`,()=>{
    document.body.classList.toggle('dark');
    if(
        document.body.classList.contains("dark")
    ){
        btn.textContent = "Light";
    }else{
        btn.textContent = "Dark";
    }
})