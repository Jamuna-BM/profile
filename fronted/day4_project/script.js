// console.log("== Hour 1: JSON Basics ===");
// let student ={
//     name:"asha",
//     age:21,
//     marks:[85,90,78]
// };

// convert object->JSON string
// let jsonString = JSON.stringify(student);
// console.log("JSON String:", jsonString);

// //convert
// let parsedObj = JSON.parse(jsonString0);
// console.log("parsed Object:",parsedObj);

// let books={
//     title:{"the story of man"; "the river";"the boy"};
//     author:{"jhon";"jhony";"thiny_girl"};
//     price:{"60";"70";"80"}
//     }

// console.log(title)
// console.log(author)
// console.log(price)

// fetch("https://jsonplaceholder.typicode.com/posts/1")
// .then(response => response.json())
// .then(data => console.log("Fetched Data:",data))
// .catch(error => console.error("Eroor:",error));

// fetch("https://jsonplaceholder.typicode.com/posts/")
// .then(response => response.json())
// .then(data => console.log("Fetched Data:",data))
// .catch(error => console.error("Eroor:",error));


//hour 3: Display JSON data on Webpages
//Fetch all users and show in console + page
// fetch("https://jsonplaceholder.typicode.com/posts/")
// .then(res => res.json())
// .then(users => {
//     let output = "<h3>Users List</h3><ul>";
//     users.forEach(user => {
//         output+= `<li>${user.name} - ${user.email}</li>`;
//     });
//     output += "</ul>";
//     // Append result to page
//     document.body.innerHTML += output;
// }); 


    // fetch("https://jsonplaceholder.typicode.com/users")
    //   .then(res => res.json())
    //   .then(users => {
    //     let output = "<h3>Users List</h3><ul>";
    //     users.forEach(user => {
    //       output += `<li>${user.name} - ${user.email}</li>`;
    //     });
    //     output += "</ul>";
    //     document.body.innerHTML += output;
    //   })
    //   .catch(err => console.error(err));
  


//  console.log("=== Hour 4: Weather App using OpenWeatherMap API ===");

// const cityCoords = {
//     "bangalore": { lat: 12.97, lon: 77.59 },
//     "delhi": { lat: 28.61, lon: 77.23 },
//     "mumbai": { lat: 19.07, lon: 72.87 },
//     "london": { lat: 51.51, lon: -0.13 },
//     "newyork": { lat: 40.71, lon: -74.01 }
// };

// //Event Listener for button
// document.getElementById("fetchBtn").addEventListener("click", () => {
//     let city = document.getElementById("cityInput").value.toLowerCase();
//         if (!cityCoords[city]) {
//         document.getElementById("weather").innerText = " City not in list!"; 
//         return;
//     }
//     let coords = cityCoords[city];
//     let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;
    
// fetch(url)
//     .then(res => res.json())
//     .then(data => {
//         if (data.current_weather) {
//             document.getElementById("weather").innerHTML = `
//                 <h3>Weather in ${city}</h3>
//                 <p>Temp: ${data.current_weather.temperature}°C</p>
//                 <p>Wind: ${data.current_weather.windspeed} km/h</p>
//                 <p>Time: ${data.current_weather.time}</p>
//             `;
//         } else {
//             document.getElementById("weather").innerHTML = "No data available.";
//         }
//     })
//     .catch(error => {
//         console.error(error);
//         document.getElementById("weather").innerText = "Error fetching weather data.";
//     });
// });

//<!-- Make sure you include jQuery -->
//<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

// 
// const cityCoords = {
//     delhi: { lat: 28.7041, lon: 77.1025 },
//     mumbai: { lat: 19.0760, lon: 72.8777 },
//     chennai: { lat: 13.0827, lon: 80.2707 },
//     kolkata: { lat: 22.5726, lon: 88.3639 }
// };

// $("#fetchBtn").on("click", () => {
//     let city = $("#cityInput").val().toLowerCase();

//     if (!cityCoords[city]) {
//         $("#weather").text("City not in list!");
//         return;
//     }

//     let coords = cityCoords[city];
//     let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

//     $.getJSON(url, (data) => {
//         if (data.current_weather) {
//             $("#weather").html(`
//                 <h3>Weather in ${city}</h3>
//                 <p>Temp: ${data.current_weather.temperature}°C</p>
//                 <p>Wind: ${data.current_weather.windspeed} km/h</p>
//                 <p>Time: ${data.current_weather.time}</p>
//             `);
//         } else {
//             $("#weather").html("No data available.");
//         }
//     }).fail(() => {
//         $("#weather").text("Error fetching weather data.");
//     });
// });