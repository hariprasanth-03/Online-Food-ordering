
function playVideo()
{
    window.open(
        "https://www.youtube.com/watch?v=Y7f98aduVJ8",
        "_blank"
    );
}

let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(){

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");
}

setInterval(showSlide, 3000);


function counter(id, target){

    let count = 0;

    let speed = target / 100;

    let interval = setInterval(function(){

        count += Math.ceil(speed);

        if(count >= target){
            count = target;
            clearInterval(interval);
        }

        document.getElementById(id).innerHTML = count;

    },20);
}

window.onload = function(){

    counter("clients",232);
    counter("projects",521);
    counter("support",1453);
    counter("workers",32);

};

let total = 0;

function addToCart(name, price){

    let cartItems =
        document.getElementById("cart-items");

    let li = document.createElement("li");

    li.innerHTML =
        name + " - $" + price.toFixed(2);

    cartItems.appendChild(li);

    total += price;

    document.getElementById("total")
        .innerHTML = total.toFixed(2);
}


 function filterMenu(category){

    let items = document.querySelectorAll(".menu-item");
    let buttons = document.querySelectorAll(".tab-btn");

    buttons.forEach(btn=>{
        btn.classList.remove("active");
    });

    event.target.classList.add("active");

    items.forEach(item=>{

        if(item.classList.contains(category)){
            item.style.display="block";
        }
        else{
            item.style.display="none";
        }

    });

}

document.getElementById("tableForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value;

    alert(
        "Table booked successfully for "
        + name + "!"
    );

    this.reset();

});
