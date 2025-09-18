


const changeText =()=>{
    let fpara = document.getElementById('fpara');
    fpara.textContent = "Welcome Everyone"
}



let fpara = document.getElementById('fpara');

fpara.addEventListener('click', changeText)





// Code 1
// for(let i = 1; i<=100; i++){
//     let p = document.createElement('p');
//     p.textContent = 'para'+i;
//     document.body.appendChild(p);
// }


//code 2
let myDiv = document.createElement('div');

for(let i = 1; i<=100; i++){
    let para = document.createElement('p');
    para.textContent="Para-> "+ i;
    myDiv.appendChild(para);
}
document.body.appendChild(myDiv);
