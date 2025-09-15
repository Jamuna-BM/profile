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

fetch("https://jsonplaceholder.typicode.com/posts/1")
.then(response => response.json())
.then(data => console.log("Fetched Data:",data))
.catch(error => console.error("Eroor:",error));

fetch("https://jsonplaceholder.typicode.com/posts/")
.then(response => response.json())
.then(data => console.log("Fetched Data:",data))
.catch(error => console.error("Eroor:",error));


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
  
const fetchBtn = document.getElementById("fetchBtn");
const cityInput = document.getElementById("cityInput");
const weatherDiv = document.getElementById("Weather");

// Add click event
fetchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (!city) {
        weatherDiv.innerHTML = "<p>Please enter a city name!</p>";
        return;
    }

    // Using placeholder API for demonstration (no API key needed)
    fetch(`https://jsonplaceholder.typicode.com/users`) // For demo, replace with actual weather API
        .then(res => res.json())
        .then(users => {
            // Example output similar to weather info
            let output = `<h3>Users List</h3><ul>`;
            users.forEach(user => {
                output += `<li>${user.name} - ${user.email}</li>`;
            });
            output += "</ul>";

            weatherDiv.innerHTML = output;
        })
        .catch(err => {
            weatherDiv.innerHTML = `<p style="color:red">Error: ${err.message}</p>`;
        });
});

