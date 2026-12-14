# City Weather

![JavaScript](https://img.shields.io/badge/JavaScript-263447?style=flat&logo=javascript&logoColor=F7DF1E)
![Fetch API](https://img.shields.io/badge/Fetch_API-315064?style=flat)
![Open-Meteo](https://img.shields.io/badge/Open--Meteo-315064?style=flat)

Type a city and press Enter to see the weather there now. Search again to compare the temperature, humidity and wind speed in another city.

[Open the weather app](https://weather-applicat0n.netlify.app/)

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory and open http://127.0.0.1:8000. No build step or API key is required.

The app sends the city to [Open-Meteo geocoding](https://open-meteo.com/en/docs/geocoding-api) and requests temperature, relative humidity, wind speed in km/h and a condition code from the [forecast API](https://open-meteo.com/en/docs). A new search cancels the preceding request. The free endpoint is intended for [non-commercial use](https://open-meteo.com/en/terms).

Weather data by [Open-Meteo](https://open-meteo.com/) and location data by [GeoNames](https://www.geonames.org/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
