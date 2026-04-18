var app = angular.module("weatherApp", []);

app.controller("WeatherController", function ($scope, $http) {

    $scope.cities = [
        { name: "Karachi", lat: 24.86, lon: 67.01 },
        { name: "Lahore", lat: 31.55, lon: 74.34 },
        { name: "Islamabad", lat: 33.69, lon: 73.06 }
    ];

    function getWeatherCondition(code) {
        if (code === 0) return "Sunny";
        else if (code <= 3) return "Cloudy";
        else return "Rainy";
    }

    $scope.loadWeather = function () {
        $scope.weatherData = [];
        $scope.errorMsg = "";

        $scope.cities.forEach(function (city) {
            $http.get(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`)
                .then(function (response) {
                    const weather = response.data.current_weather;

                    $scope.weatherData.push({
                        name: city.name,
                        temperature: weather.temperature,
                        condition: getWeatherCondition(weather.weathercode)
                    });
                })
                .catch(function () {
                    $scope.errorMsg = "Unable to load weather data";
                });
        });
    };

    $scope.loadWeather();
});