document.getElementById("searchBtn").addEventListener("click", function() { 
    const city = document.getElementById("cityInput").value.trim();
    if(city === "") {
        alert("Please enter a city name");
        return;
    }

    const apiKey = "b2a10fad92984144a6662139251008";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            const temp = data.current.temp_c;
            const condition = data.current.condition.text;
            const icon = data.current.condition.icon;

            document.getElementById("weatherResult").innerHTML = `
                <h2>${data.location.name}, ${data.location.country}</h2>
                <img src="${icon}" alt="${condition}">
                <p>Temperature: ${temp}°C</p>
                <p>Condition: ${condition}</p>
            `;
        })
        .catch(error => {
            document.getElementById("weatherResult").innerHTML = `<p style="color:red;">${error.message}</p>`;
        });
});
