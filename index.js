// Wow this took way too long to make ngl, I had a lot of fun making it tho, 
// I learned a lot about APIs and how to use them,
//  I also learned a lot about how to use EJS and Express to create a web application. 
// I also learned a lot about how to use CSS to style the application
//  I also learned a lot about how to use Bootstrap to make the application look nice. 
// Overall, I'm pretty happy with how it turned out, and I'm glad I was able to learn so much in the process.
//TBH, I don't even know where to start with this code, it's a mess ngl, but it works, and that's all that matters.
// Kind of ashamed to admit but halfway through I got fed up and helped myself with ALOT of advice from chatgpt and copilot
// They didn't flat out write the code for me but I did ask them advice on why sometimes my code didn't work instead of figuring it out myself
// Co-pilot did write the first 6 lines of these comments lol
// I still wrote a lot of the code myself tho, and I still learned a lot from it, so I don't feel too bad about it


// Funhub website testing out implementing a bunch of different APIs to create a fun and entertaining website for users to enjoy,
// the website will have a random quote generator, a random joke generator, a random meme generator, and a random movie genre generator, all of which will be implemented using different APIs, and the website will be styled using CSS and Bootstrap to make it look nice and appealing to users.


import express from "express"
import axios from "axios";
import bodyParser from "body-parser";

// getting all the dependencies and setting up the express app, also defining all the api urls and parameters that will be used in the app, and also defining some variables that will be used to store the data from the APIs, these variables are initialized to 429 to indicate that the data has not been fetched yet, and will be updated with the actual data once it is fetched from the APIs, if there is an error fetching the data, these variables will remain 429 and will be used to display an error message on the website
const app = express();
const port = 3000;
const KANYE_QOUTES_API = "https://api.kanye.rest/";
const INSULT_API = "https://evilinsult.com/generate_insult.php";
const ANIME_QUOTES = "https://api.animechan.io/v1/quotes/random";
const RANDOM_QUOTE_API = "https://api.api-ninjas.com/v2/randomquotes";
const REDDIT_MEME_API = "https://meme-api.com/gimme";
const JOKE_API = "https://v2.jokeapi.dev/joke/Any?type=single";
const BACKGROUND_IMAGE_API = "https://picsum.photos/500/300";
const MOVIE_DATABASE_API = "https://movie-database-alternative.p.rapidapi.com/";

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));

const movieHeader = { // parameters for movie database api
    "X-RapidAPI-Key": "e654a3bcbfmsh572fc862e308c4fp129d53jsn6fc10338ddb9",
    "X-RapidAPI-Host": "movie-database-alternative.p.rapidapi.com",
    'Content-Type': "application/json"
}

const quoteHeader = {"X-Api-Key": "h5WgqIqhxrXaPGdgEU7xWrpGvajnnUXYMrS26itG"}; // parameters for random quote api

    

//const insultResponse = await axios.get(INSULT_API, {params: {lang: "en", type: "json"}});
//const animeResponse = await axios.get(ANIME_QUOTES);




// maade the variables to store the data from the APIs, these variables are initialized to 429 to indicate that the data has not been fetched yet, and will be updated with the actual data once it is fetched from the APIs, if there is an error fetching the data, these variables will remain 429 and will be used to display an error message on the website
let content = 429;
let joke = 429;
let meme = 429;
let genre = 0; // kept as 0 to avoid undefined error when defining value of movie database api, will be changed to 429 if api fails
let image = 429; 

app.get("/", async (req, res) => {
    const movieTitle = req.query.movieName;
  //  console.log(movieTitle + " (movieTitle log)");
    try {
        const redditMemeResponse = await axios.get(REDDIT_MEME_API);
        const jokeResponse = await axios.get(JOKE_API);

        const kanyeResponse = await axios.get(KANYE_QOUTES_API);
        const insultResponse = await axios.get(INSULT_API, {params: {lang: "en", type: "json"}});
        const quotesResponse = await axios.get(RANDOM_QUOTE_API, {headers: quoteHeader});

    //      console.log("Image:", BACKGROUND_IMAGE_API);
    //     // console.log("Insult:", insultResponse.data);
     //   console.log("Quote:", quotesResponse.data[0].quote);


     // I wanted to have a random quote generator that generates a random quote from a random quote API, 
     // so I decided to use three different quote APIs and combine their results into one array, 
     // and then select a random quote from that array to display on the website, 
     // this way, the user will get a different quote every time they refresh the page, a
     // nd it will be more likely to get a quote from a different API each time, 
     // rather than just getting a quote from the same API every time, which would be less interesting and less fun for the user.
        const quoteArray = [kanyeResponse.data.quote, insultResponse.data.insult, quotesResponse.data[0].quote];
        const randomIndex = Math.floor(Math.random() * quoteArray.length);
        let randomQuote = quoteArray[randomIndex];

  
// I also wanted to have a movie search bar that lets the user search for a movie and its details via IMDb, so I decided to use the movie database API to fetch the movie details based on the user's search query,
      if (movieTitle) {
        const url = MOVIE_DATABASE_API + "?s=" + movieTitle;
        const movieResponse = await axios.get(url, {headers: movieHeader});
        genre = (typeof movieResponse.data.Search !== "undefined") ? movieResponse.data.Search : 429; // if the search query is valid, genre will be an array of movie objects, if not it will be 429
      }


        console.log(randomQuote + " (quote array log)");

        // after fetching the data from the APIs, we check if the data is defined, if it is, we update the variables with the actual data,
        //  if not, we keep them as 429 to indicate that there was an error fetching the data, and we will use these variables to display the data on the website, or an error message if the data is not available
        content = (typeof randomQuote !== "undefined") ? randomQuote : 429;
        joke = (typeof jokeResponse.data.joke !== "undefined") ? jokeResponse.data.joke : 429;
        meme = (typeof redditMemeResponse.data !== "undefined") ? redditMemeResponse.data : 429;
         image = (typeof BACKGROUND_IMAGE_API !== "undefined") ? BACKGROUND_IMAGE_API : 429; // there is no need for a backgroundImageResponse since the background image api is just a url that generates a random image, it will always be defined, so this check is somewhat redundant, but it is included for consistency with the other api checks


// Finally, we render the index.ejs file and pass the variables to the template, so that we can display the data on the website,
//  if there was an error fetching the data, these variables will be 429 and we can use that to display an error message on the website instead of the actual data
    res.render("index.ejs", {content: content, joke: joke, meme: meme, genre: genre, image: image});
    } catch (error) {
        

        console.log(error.message + " (catch error)");
        if (error.response) {
        console.log(error.response.status + " (status error)");
        console.log(JSON.stringify(error.response.data) + " (data error)");
        }

        res.render( "index.ejs", {content: 429, joke: 429, 
                                    meme: 429, genre: 429, image: 429});

    }
})


app.listen(port, () => {
    console.log (`Listening on port ${port}`);
})
