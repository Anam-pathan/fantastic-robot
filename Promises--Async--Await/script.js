// async function getData() {
//     let response = await fetch("https://fakestoreapi.com/products");
//     let data = await response.json();

//     console.log(data);

//     data.map(function (el) {
//         appendData(el);
//     });
// }

// getData();

// function appendData(el) {
//     let card = document.createElement("div");
//     card.className = "card";

//     let title = document.createElement("h3");
//     title.innerText = el.title;

//     let price = document.createElement("h2");
//     price.innerText = "$" + el.price;

//     let img = document.createElement("img");
//     img.src = el.image;
//     img.className = "product-img";

//     card.appendChild(title);
//     card.appendChild(img);
//     card.appendChild(price);

//     document.body.appendChild(card);
// }


async function getData() {
    let response = await fetch("https://fakestoreapi.com/products");
    let data = await response.json();

    console.log(data);

    data.forEach(function (el) {
        appendData(el);
    });
}

getData();

function appendData(el) {
    let card = document.createElement("div");
    card.setAttribute("class", "card");

    let title = document.createElement("h3");
    title.innerText = el.title;

    let price = document.createElement("h2");
    price.innerText = "$" + el.price;

    let img = document.createElement("img");
    img.setAttribute("src", el.image);
    img.setAttribute("class", "product-img");

    card.appendChild(title);
    card.appendChild(img);
    card.appendChild(price);

    document.getElementById("container").appendChild(card);
}