//const link =`http://www.omdbapi.com/?apikey=${res}`;
//const imgLink = `http://img.omdbapi.com/?apikey=${key}`;
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}

async function resechFilm(input) {
    try {
        const result = document.querySelector('#result');
        result.innerHTML = '';
        const inputFilm = input.trim() === '' ? 'Marvel' : input;
        const response = await fetch(`https://www.omdbapi.com/?apikey=a435af1f&s=${inputFilm}`);

        if (!response.ok) {
            throw new Error("Could not find any result");
        }
        const data = await response.json();
        if (data.Response === "True") {
            data.Search.forEach((film) => {
                const movieCard = document.createElement('div')
                movieCard.classList.add('movie-card');
                const poster = film.Poster !== 'N/A' ? film.Poster : 'https://via.placeholder.com/300x450?text=No+Poster';

                movieCard.innerHTML =   `
          <img class="img" src="${poster}" alt="${film.Title}">
           <div class="info">
           <h3 class="title">${film.Title}</h3>
           <p>${film.Year}</p>
           </div>
        `;
                result.append(movieCard);
            })
        }

    }catch(err) {
     console.log(err);
    }
}

const debounsReserh = debounce(resechFilm, 300)

const input = document.getElementById('nameFilm');
 input.addEventListener("input", (e) =>{
    debounsReserh(e.target.value);
});
resechFilm('Marvel');
resechFilm('Map');
resechFilm('Poster');
resechFilm('har');
resechFilm('Por');
resechFilm('Business');
