// // const list = document.querySelector('#list');

// // function addItem(){
    
// //     const newItem = document.createElement('li');

// //     newItem.textContent = 'Item 3';

// //     list.appendChild(newItem);

// // }

// // function removeItem(){

// // list.removeChild(list.lastChild);
// // }

// function changeImage(){
//     const image = document.querySelector('#image');

//     const url = prompt ('Fadlan Soo gali URL-ka Sawirkaa Cusub');

//     image.setAttribute('src',url);

//     // Element.style.
//     image.style.border = '5px solid blue';
//     image.style.padding = '10px';
// }

// function changeContent(){

//     const header = document.querySelector('#header');
//     const text = document.querySelector('.text')

//     header.style.color = 'red';
//     text.style.border = '2px solid blue';
//     text.style.padding = '20px';


// }


// function darkMode() {
//     document.body.style.backgroundColor = "#18181A";
//     document.body.style.color = "#FFFFFF";
// }

// function lightMode() {
//     document.body.style.backgroundColor = "#FFFFFF";
//     document.body.style.color = "#000000";
// }


function changeImage() {
    const image = document.getElementById("myImage");

    const imageUrl = prompt("Enter new image URL:");
    const borderColor = prompt("Enter border color:");
    const width = prompt("Enter image width in pixels:");
    const height = prompt("Enter image height in pixels:");
    const borderRadius = prompt("Enter border radius in pixels:");

    if (imageUrl) {
        image.src = imageUrl;
    }

    image.style.border = "3px solid " + borderColor;
    image.style.width = width + "px";
    image.style.height = height + "px";
    image.style.borderRadius = borderRadius + "px";
}
