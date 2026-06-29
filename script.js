const search = document.getElementById("search");
const movieCards = document.querySelectorAll(".movie-card");

search.addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    movieCards.forEach(card => {

        let title = card.dataset.title.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


document.getElementById("watchBtn").onclick = function () {

    document.getElementById("movies").scrollIntoView({

        behavior: "smooth"

    });

};


const darkBtn = document.getElementById("darkBtn");

darkBtn.onclick = function () {

    document.body.classList.toggle("light");

};


const hero = document.querySelector(".hero");

const backgrounds = [

"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80",

"https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1600&q=80",

"https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1600&q=80"

];

let current = 0;

setInterval(() => {

    current++;

    if (current >= backgrounds.length) {

        current = 0;

    }

    hero.style.backgroundImage = `url(${backgrounds[current]})`;

}, 5000);


const modal = document.getElementById("movieModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalRating = document.getElementById("modalRating");
const modalGenre = document.getElementById("modalGenre");
const modalYear = document.getElementById("modalYear");
const modalDuration = document.getElementById("modalDuration");
const modalDescription = document.getElementById("modalDescription");
const modalTrailer = document.getElementById("modalTrailer");

movieCards.forEach(card => {

    card.addEventListener("click", function () {

        modal.style.display = "flex";

        modalImage.src = card.querySelector("img").src;

        modalTitle.innerText = card.dataset.title;

        modalRating.innerText = card.dataset.rating;

        modalGenre.innerText = card.dataset.genre;

        modalYear.innerText = card.dataset.year;

        modalDuration.innerText = card.dataset.duration;

        modalDescription.innerText = card.dataset.description;

        modalTrailer.href = card.dataset.trailer;

    });

});


document.querySelector(".close").onclick = function () {

    modal.style.display = "none";

};

window.onclick = function (e) {

    if (e.target == modal) {

        modal.style.display = "none";

    }

};


const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#e50914";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.fontSize = "20px";
topBtn.style.zIndex = "999";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

console.log("MovieFlix Ready 🚀");