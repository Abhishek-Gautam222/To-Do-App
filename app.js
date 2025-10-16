
let btn = document.querySelector("button");     //button access
let ul = document.querySelector("ul");          // ul access
let inp = document.querySelector("input");      // input access

btn.addEventListener("click", function () {      // mouse trigor function definition
    let item = document.createElement("li");    // li ko new value me acces 
    item.innerText = inp.value;                 // li ki value me input value assgined


    let delBtn = document.createElement("button");  // button ke liye new element create
    delBtn.innerText = "delete";                   // new button ki value creat element me assigned 
    delBtn.classList.add("delete");               // delbtn ko class list me add karna tab

    item.appendChild(delBtn);                   // item ki value ko appendchild property me dalana
    ul.appendChild(item);
    inp.value = "";                             //input me value empty assgined
});

ul.addEventListener("click", function(event){   // jo new and old value add ko delete karne ke liye properties
    if(event.target.nodeName == "BUTTON"){      // li ki value yad BUTTON ke value ke equal compaire
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("deleted.");
    }
});




