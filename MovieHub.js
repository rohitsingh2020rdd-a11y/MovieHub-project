//API = "http://www.omdbapi.com/?apikey=7af2b830&t=avengers"
const movieForm = document.querySelector("#movieForm")
const movieInput = document.querySelector("#movieInput")
const movieHub = document.querySelector("#movieHub")
const hamburger = document.querySelector("#hamburger")
const options = document.querySelector("#options")

const NO_POSTER = "https://placehold.co/300x450/18181b/a1a1aa?text=No+Poster";
movieForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let query = movieInput.value.trim()
    if (!query) {
        return;
    }
// console.log(query)
    searchMovies(query);
});
async function searchMovies(movieName) {

    movieHub.innerHTML = `<div class="col-span-full flex justify-center py-20"><span class="loader"></span></div>`;
    try{
    let response = await fetch(`http://www.omdbapi.com/?apikey=7af2b830&s=${encodeURIComponent(movieName)}`);//fetch promise return krta es liye hme await use krna pada and &ke bad s parameter is use so that array of movie miljaye jisse relted search kiye ho
    let data = await response.json();
    console.log(data);
    if (data.Response === "True") {
        displayMovies(data.Search);//yha data mt bhejo kyki vo object hae uspe forEach loop nhi lag payega data.Search bhejo console me dekhoge to search section array pdi rhti hae api ke
    }
    else {
        movieHub.innerHTML = `<p class="col-span-full text-center text-red-400 py-16 text-lg">${data.Error || 'No movies found.'}</p>`;
    }
 } catch(error){
    movieHub.innerHTML = `<p class="col-span-full text-center text-red-400 py-16 text-lg">Error loading movies. Please try again.</p>`;
    
  }
 
}
function displayMovies(movies) {
    movieHub.innerHTML = "";
    movies.forEach(movie => {
        const div = document.createElement("div")
        div.dataset.imdbID = movie.imdbID//when kisi element ko extra information deni hoti hae tab..
        div.className = "movie-card bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-red-500 hover:scale-105 cursor-pointer transition flex flex-col group";
         const poster = (movie.Poster && movie.Poster !== "N/A") ? movie.Poster : NO_POSTER;
        div.innerHTML = `
    <img width="200px" height="200px" src="${poster}" class="w-full h-80 object-cover" alt="">
  <div class="p-4 flex-1 flex flex-col justify-between">
     <h3 class="font-semibold text-white text-base group-hover:text-red-500 transition-colors">${movie.Title}</h3>
     <p class="text-sm text-red-500 font-medium mt-2">${movie.Year}</p>
  </div>
 `;
        movieHub.append(div);
    });

}
movieHub.addEventListener("click", (e) => {
    e.stopPropagation();
    const movieCard = e.target.closest(".movie-card");
    if(movieCard && movieCard.dataset.imdbID){
      const imdbID = movieCard.dataset.imdbID//uper set ki thi id same ab get kr li id usi syntax se
    location.href = `movie-details.html?id=${imdbID}`//means when we click on movie card it transfers you another page or location
    }
});
//ye ek movie ka naam search krke poora object console se copy krke yha paste kr diya so that user jb aye to by default kuch movies dikhe
let data = [

    {
        "Title": "Italian Spiderman",
        "Year": "2007",
        "imdbID": "tt2705436",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYWNiMmNlNmQtZTI2MS00MzAxLTgxM2QtNDY3ZGQxNDMwZDgzXkEyXkFqcGc@._V1_QL75_UY562_CR9,0,380,562_.jpg"
    },
    {
        "Title": "Superman, Spiderman or Batman",
        "Year": "2011",
        "imdbID": "tt2084949",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjQ4MzcxNDU3N15BMl5BanBnXkFtZTgwOTE1MzMxNzE@._V1_QL75_UY562_CR21,0,380,562_.jpg"
    },
    {
        "Title": "Spiderman",
        "Year": "1990",
        "imdbID": "tt0100669",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BOTA5NDYxNTg0OV5BMl5BanBnXkFtZTgwODE5NzU1MTE@._V1_QL75_UX280_CR0,0,280,414_.jpg"
    },
    {
        "Title": "The Amazing Spiderman 2 Webb Cut",
        "Year": "2021",
        "imdbID": "tt18351128",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNzI0MmQyMzYtZDAzNi00ZWZiLWFjMTgtNzQwOTRjYTFlM2Y3XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Spiderman the Verse",
        "Year": "2019–",
        "imdbID": "tt12122034",
        "Type": "series",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNDBjNWY3OWYtMjk2ZS00NjA2LWE0NzAtOWQxNzBhNjZlMGYyXkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Spiderman in Cannes",
        "Year": "2016",
        "imdbID": "tt5978586",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZjc4MDYyMWQtNjM5MS00NzQxLTg5MTktMjI1MTVmNDNmNTA4XkEyXkFqcGc@._V1_SX300.jpg"
    },
    {
        "Title": "Spiderman and Grandma",
        "Year": "2009",
        "imdbID": "tt1433184",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjE3Mzg0MjAxMl5BMl5BanBnXkFtZTcwNjIyODg5Mg@@._V1_QL75_UY562_CR185,0,380,562_.jpg"
    },
    {
        "Title": "Spiderman",
        "Year": "2010",
        "imdbID": "tt1785572",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNjA0Yzk5MzAtYTc4ZS00MGVjLTliZmItMTU3MTY2MjIzZGUxXkEyXkFqcGc@._V1_QL75_UX1000_CR0,92,1000,563_.jpg"
    },
    {
        "Title": "SpiderMan Aetherian Rise Film",
        "Year": "2025",
        "imdbID": "tt36455931",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZDY5NjQ3Y2ItYzBhMS00ZTU4LTlhODQtODBkM2QzZTM4ZThlXkEyXkFqcGc@._V1_QL75_UY562_CR34,0,380,562_.jpg"
    },
    {
        "Title": "Fighting, Flying and Driving: The Stunts of Spiderman 3",
        "Year": "2007",
        "imdbID": "tt1132238",
        "Type": "movie",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNTI3NDE1ZmEtMTRiMS00YTY4LTk0OGItNjY4YmI0MDM4OGM4XkEyXkFqcGdeQXVyODE2NDgwMzM@._V1_SX300.jpg"
    }
]

displayMovies(data);
if(hamburger && options){
   hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    options.classList.toggle("hidden");
    options.classList.toggle("flex");
});

}


