
const url = "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json"


// try {

// const resp = await fetch(url)
// const stations = await resp.json();

// console.log(stations);
// }catch (err) {
//     console.log(err);
// }

axios.get(url).then((resp) => {
    console.log(resp.data);
    
})






// ?????????????????????????
// const ul = document.createElement("ul")

// for (let i = 0; i <=10; i++) {
//     const li = document.createElement("li");
//     li.textContent = i
//     ul.appendChild(li)
// }?????????????????????????
    
const d = document.createElement("h2");
d.id = "cc";
d.className = "ccc"
d.textContent = "Hello World!"
// d.classList.add("fff");
// d.classList.add("ggg");
// d.classList.remove("ccc");
// d.classList.remove("ggg");

addBtn.addEventListener("click", () => {
    const b = document.querySelector("body");
    b.appendChild(d);

})

// const b = document.querySelector("body");
// b.appendChild(d);

// console.log(d.classList);


// console.log(d);
// const title = document.querySelector("#title");
// const btn = document.querySelector("#btn");

// btn.addEventListener("clicks", () = > {
//     console.log(title);
    
// })

// const title = document.querySelector("#title");
// const btn = document.querySelector("#btn");

// btn.addEventListener("click", () => {
//   if (title.className == "red") {
//     title.classList.remove("red");
//     title.classList.add("blue");
//   } else {
//     title.classList.remove("blue");
//     title.classList.add("red");
//   }
// });


// const title = document.querySelector("#title");
// const btn = document.querySelector("#btn");

// btn.addEventListener("click", () => {
//   title.classList.toggle("hidden");

//   // if (title.classList.contains("hidden")) {
//   //   title.classList.remove("hidden");
//   // } else {
//   //   title.classList.add("hidden");
//   // }
// });