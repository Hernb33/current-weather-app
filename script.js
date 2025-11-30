const weatherForm = document.querySelector(".weatherForm"); //returns element in class
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "4d95c3f18cb936b0b490fda1e0bafbeb";

weatherForm.addEventListener("submit", async event => {
    event.preventDefault(); //prevent form from refreshing

    const city = cityInput.value;

    if(city) {
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }
        catch(error){//if there's an error
            console.error(error);
            displayError(error); //then call displayError function and display error
        }
    }
    else {
        displayError("Please enter a city");
    }
});

async function getWeatherData(city) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const response = await fetch(apiURL);
    
    if(!response.ok) {//if response is not ok throw a new error
        throw new Error("Unable to fetch weather. Please enter a valid city.")
    }

    return await response.json(); //return object in json format
}

function displayWeatherInfo(data) {
    const {
        name: city, 
        main: {temp, humidity}, 
        weather: [{description, id}]} = data //array and object destructuring. data is the object that contains nested objects and arrays

    card.textContent= ""; //reset card
    card.style.display = "flex"; //after city is typed display card

    const cityDisplay = document.createElement("h1"); //create element
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descriptionDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city; //display element
    tempDisplay.textContent = `${((temp - 273)* (9/5) + 32).toFixed(0)}°F`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descriptionDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay"); //apply css styling
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descriptionDisplay.classList.add("descriptionDisplay");
    weatherEmoji.classList.add("weatherEmoji");


    card.append(cityDisplay, tempDisplay, descriptionDisplay, humidityDisplay, weatherEmoji);
}

function getWeatherEmoji(weatherId) {
    switch(true){
        case (weatherId >= 200 && weatherId < 300):
            return "⛈";
        case (weatherId >= 300 && weatherId < 400):
            return "🌧";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧";
        case (weatherId >= 600 && weatherId < 700):
            return "❄";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫";
        case (weatherId === 800):
            return "☀";
        case (weatherId >= 801 && weatherId < 810):
            return "☁";
        default:
            return "❓";
    }
}

function displayError(message) {
    const errorDisplay = document.createElement("p"); //creates paragraph
    errorDisplay.textContent = message; //gets text content
    errorDisplay.classList.add("errorDisplay"); //displays css style to error message

    card.textContent = ""; //reset text content to empty string if something is there
    card.style.display = "flex"; //displays flex
    card.appendChild(errorDisplay);
}