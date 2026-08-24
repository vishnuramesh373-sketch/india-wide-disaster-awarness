/* =========================================================
   INDIA DISASTERWATCH
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   CONFIGURATION
========================================================= */

const CONFIG = {

  /* -------------------------------------------------------
     WEATHER API

     Open-Meteo does not require an API key for this
     demonstration.

     For production/commercial usage, review the provider's
     current terms and usage requirements.
  ------------------------------------------------------- */

  weatherUrl:
    "https://api.open-meteo.com/v1/forecast",


  /* -------------------------------------------------------
     OFFICIAL ALERT API

     IMPORTANT:

     Do NOT assume a government website can be called directly
     from browser JavaScript.

     SACHET provides a CAP feed. In production, put a backend
     proxy between this website and the official feed.

     Example:

       /api/alerts

     Your backend can consume the official CAP feed and return
     normalized JSON to this frontend.
  ------------------------------------------------------- */

  alertApiUrl:
    "/api/alerts",


  /* -------------------------------------------------------
     STATE BOUNDARY GEOJSON

     Put your verified India state/UT GeoJSON file here.

     Example file:

       data/india-states.geojson

     Survey of India provides nationwide administrative
     boundary datasets.
  ------------------------------------------------------- */

  stateBoundaryUrl:
    "data/india-states.geojson",


  /* -------------------------------------------------------
     SEARCH RADIUS
  ------------------------------------------------------- */

  nearbyRadiusKm:
    100
};


/* =========================================================
   DEMONSTRATION HISTORICAL DATABASE
========================================================= */

/*
   IMPORTANT:

   These records are ONLY demonstration records.

   Do not present them as a complete official historical
   database.

   Replace this array with your verified backend database:

       GET /api/historical-disasters

   Example response:

       [
         {
           date: "2024-06-15",
           state: "Assam",
           district: "Dibrugarh",
           disaster: "Flood",
           latitude: 27.4728,
           longitude: 94.9120,
           source: "Official Government Dataset"
         }
       ]
*/

const historicalDisasters = [

  {
    date: "2017-07-15",
    state: "Assam",
    district: "Guwahati",
    disaster: "Flood",
    latitude: 26.1445,
    longitude: 91.7362,
    source: "DEMO DATA"
  },

  {
    date: "2020-07-20",
    state: "Assam",
    district: "Dibrugarh",
    disaster: "Flood",
    latitude: 27.4728,
    longitude: 94.9120,
    source: "DEMO DATA"
  },

  {
    date: "2022-06-20",
    state: "Assam",
    district: "Silchar",
    disaster: "Flood",
    latitude: 24.8333,
    longitude: 92.7789,
    source: "DEMO DATA"
  },

  {
    date: "2024-06-15",
    state: "Sikkim",
    district: "Gangtok",
    disaster: "Landslide",
    latitude: 27.3389,
    longitude: 88.6065,
    source: "DEMO DATA"
  },

  {
    date: "2023-10-04",
    state: "Sikkim",
    district: "North Sikkim",
    disaster: "Flood",
    latitude: 27.7380,
    longitude: 88.7130,
    source: "DEMO DATA"
  },

  {
    date: "2016-04-13",
    state: "Manipur",
    district: "Imphal",
    disaster: "Earthquake",
    latitude: 24.8170,
    longitude: 93.9368,
    source: "DEMO DATA"
  },

  {
    date: "2022-06-17",
    state: "Meghalaya",
    district: "Shillong",
    disaster: "Landslide",
    latitude: 25.5788,
    longitude: 91.8933,
    source: "DEMO DATA"
  },

  {
    date: "2024-06-19",
    state: "Arunachal Pradesh",
    district: "Itanagar",
    disaster: "Landslide",
    latitude: 27.0844,
    longitude: 93.6053,
    source: "DEMO DATA"
  },

  {
    date: "2023-07-12",
    state: "Nagaland",
    district: "Kohima",
    disaster: "Landslide",
    latitude: 25.6751,
    longitude: 94.1086,
    source: "DEMO DATA"
  },

  {
    date: "2020-08-20",
    state: "Tripura",
    district: "Agartala",
    disaster: "Flood",
    latitude: 23.8315,
    longitude: 91.2868,
    source: "DEMO DATA"
  },

  {
    date: "2024-05-28",
    state: "Mizoram",
    district: "Aizawl",
    disaster: "Landslide",
    latitude: 23.7271,
    longitude: 92.7176,
    source: "DEMO DATA"
  },

  {
    date: "2022-06-20",
    state: "Assam",
    district: "Barpeta",
    disaster: "Flood",
    latitude: 26.3226,
    longitude: 91.0045,
    source: "DEMO DATA"
  },

  {
    date: "2023-08-10",
    state: "Himachal Pradesh",
    district: "Shimla",
    disaster: "Landslide",
    latitude: 31.1048,
    longitude: 77.1734,
    source: "DEMO DATA"
  },

  {
    date: "2021-07-20",
    state: "Maharashtra",
    district: "Raigad",
    disaster: "Flood",
    latitude: 18.5158,
    longitude: 73.1822,
    source: "DEMO DATA"
  },

  {
    date: "2018-05-03",
    state: "Odisha",
    district: "Puri",
    disaster: "Cyclone",
    latitude: 19.8135,
    longitude: 85.8312,
    source: "DEMO DATA"
  },

  {
    date: "2023-10-24",
    state: "Tamil Nadu",
    district: "Chennai",
    disaster: "Extreme Rainfall",
    latitude: 13.0827,
    longitude: 80.2707,
    source: "DEMO DATA"
  },

  {
    date: "2020-11-25",
    state: "West Bengal",
    district: "Kolkata",
    disaster: "Cyclone",
    latitude: 22.5726,
    longitude: 88.3639,
    source: "DEMO DATA"
  }

];


/* =========================================================
   INDIA STATES / UTs
========================================================= */

const INDIA_REGIONS = [

  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",

  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"

];


/* =========================================================
   STATE
========================================================= */

let map;

let boundaryLayer;

let historicalMarkerLayer;

let userMarker;

let userCircle;

let currentPosition = null;

let currentWeather = null;


/* =========================================================
   DOM
========================================================= */

const $ = id =>
  document.getElementById(id);


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    initializeMap();

    initializeFilters();

    initializeHistory();

    initializeChart();

    initializeMobileMenu();

    initializeLocationButtons();

    loadStateBoundaries();

    loadOfficialAlerts();

    updateDashboardCount();

  }
);


/* =========================================================
   MAP INITIALIZATION
========================================================= */

function initializeMap() {

  map = L.map("map", {

    zoomControl: true,

    minZoom: 4,

    maxZoom: 18

  }).setView(
    [22.5, 80.0],
    5
  );


  L.tileLayer(

    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

    {

      maxZoom: 19,

      attribution:
        "&copy; OpenStreetMap contributors"

    }

  ).addTo(map);


  historicalMarkerLayer =
    L.layerGroup().addTo(map);


  renderHistoricalMarkers();

}


/* =========================================================
   STATE BOUNDARIES
========================================================= */

async function loadStateBoundaries() {

  try {

    const response =
      await fetch(
        CONFIG.stateBoundaryUrl
      );


    if (!response.ok) {

      throw new Error(
        "Boundary file not found"
      );

    }


    const geojson =
      await response.json();


    boundaryLayer =
      L.geoJSON(
        geojson,
        {

          style: {

            color:
              "#38bdf8",

            weight:
              1.3,

            fillColor:
              "#0ea5e9",

            fillOpacity:
              0.04

          },

          onEachFeature:
            (feature, layer) => {

              const name =
                getFeatureStateName(
                  feature
                );


              if (name) {

                layer.bindTooltip(
                  name,
                  {
                    sticky: true
                  }
                );

              }


              layer.on(
                "mouseover",
                () => {

                  layer.setStyle({
                    fillOpacity:
                      0.12
                  });

                }
              );


              layer.on(
                "mouseout",
                () => {

                  boundaryLayer.resetStyle(
                    layer
                  );

                }
              );

            }

        }

      ).addTo(map);


  } catch (error) {

    console.warn(
      "India boundary GeoJSON could not be loaded:",
      error
    );

  }

}


/* =========================================================
   GEOJSON NAME HANDLER
========================================================= */

function getFeatureStateName(
  feature
) {

  const properties =
    feature.properties || {};


  return (
    properties.ST_NM ||
    properties.STATE ||
    properties.state ||
    properties.name ||
    properties.NAME_1 ||
    properties.st_nm ||
    null
  );
}


/* =========================================================
   MARKER COLORS
========================================================= */

function getDisasterColor(
  disaster
) {

  const type =
    disaster.toLowerCase();


  if (
    type.includes("flood")
  ) {
    return "#0ea5e9";
  }


  if (
    type.includes("earthquake")
  ) {
    return "#ef4444";
  }


  if (
    type.includes("landslide")
  ) {
    return "#eab308";
  }


  if (
    type.includes("cyclone")
  ) {
    return "#a855f7";
  }


  if (
    type.includes("fire")
  ) {
    return "#f97316";
  }


  if (
    type.includes("lightning")
  ) {
    return "#facc15";
  }


  return "#22c55e";
}


/* =========================================================
   HISTORICAL MARKERS
========================================================= */

function renderHistoricalMarkers() {

  if (!historicalMarkerLayer) {
    return;
  }


  historicalMarkerLayer.clearLayers();


  const state =
    $("stateFilter").value;


  const disaster =
    $("disasterFilter").value;


  const year =
    $("yearFilterMap").value;


  historicalDisasters.forEach(
    event => {

      const stateMatch =
        state === "all" ||
        event.state === state;


      const disasterMatch =
        disaster === "all" ||
        event.disaster === disaster;


      const yearMatch =
        year === "all" ||
        getYear(event.date).toString() === year;


      if (
        stateMatch &&
        disasterMatch &&
        yearMatch
      ) {

        const color =
          getDisasterColor(
            event.disaster
          );


        const marker =
          L.circleMarker(

            [
              event.latitude,
              event.longitude
            ],

            {
              radius: 8,

              color,

              fillColor: color,

              fillOpacity: 0.75,

              weight: 2
            }

          );


        marker.bindPopup(`

          <div>

            <strong>
              ${escapeHtml(event.disaster)}
            </strong>

            <br><br>

            <b>State:</b>
            ${escapeHtml(event.state)}

            <br>

            <b>District:</b>
            ${escapeHtml(event.district)}

            <br>

            <b>Date:</b>
            ${escapeHtml(event.date)}

            <br>

            <b>Source:</b>
            ${escapeHtml(event.source)}

          </div>

        `);


        marker.addTo(
          historicalMarkerLayer
        );

      }

    }
  );

}


/* =========================================================
   FILTER INITIALIZATION
========================================================= */

function initializeFilters() {

  populateSelect(
    $("stateFilter"),
    INDIA_REGIONS
  );


  const types =
    [
      ...new Set(
        historicalDisasters.map(
          event => event.disaster
        )
      )
    ].sort();


  populateSelect(
    $("disasterFilter"),
    types
  );


  const years =
    [
      ...new Set(
        historicalDisasters.map(
          event =>
            getYear(event.date)
        )
      )
    ].sort(
      (a, b) => b - a
    );


  populateSelect(
    $("yearFilterMap"),
    years
  );


  populateSelect(
    $("historyStateFilter"),
    INDIA_REGIONS
  );


  populateSelect(
    $("historyTypeFilter"),
    types
  );


  populateSelect(
    $("historyYearFilter"),
    years
  );


  $("stateFilter")
    .addEventListener(
      "change",
      renderHistoricalMarkers
    );


  $("disasterFilter")
    .addEventListener(
      "change",
      renderHistoricalMarkers
    );


  $("yearFilterMap")
    .addEventListener(
      "change",
      renderHistoricalMarkers
    );


  $("resetMapButton")
    .addEventListener(
      "click",
      resetMap
    );

}


/* =========================================================
   SELECT POPULATION
========================================================= */

function populateSelect(
  select,
  values
) {

  values.forEach(
    value => {

      const option =
        document.createElement(
          "option"
        );


      option.value =
        value;

      option.textContent =
        value;

      select.appendChild(
        option
      );

    }
  );

}


/* =========================================================
   RESET MAP
========================================================= */

function resetMap() {

  $("stateFilter").value =
    "all";

  $("disasterFilter").value =
    "all";

  $("yearFilterMap").value =
    "all";


  map.setView(
    [22.5, 80],
    5
  );


  renderHistoricalMarkers();

}


/* =========================================================
   LOCATION
========================================================= */

function initializeLocationButtons() {

  $("locateButton")
    .addEventListener(
      "click",
      detectLocation
    );


  $("locateHeroButton")
    .addEventListener(
      "click",
      detectLocation
    );

}


function detectLocation() {

  if (
    !navigator.geolocation
  ) {

    updateLocationStatus(
      "Geolocation is not supported by this browser."
    );

    return;
  }


  updateLocationStatus(
    "Requesting your location..."
  );


  navigator.geolocation.getCurrentPosition(

    async position => {

      currentPosition =
        {
          latitude:
            position.coords.latitude,

          longitude:
            position.coords.longitude
        };


      updateLocationUI();

      addUserMarker();

      findNearbyHistoricalEvents();

      await loadWeather();

      await reverseGeocodeLocation();

    },

    error => {

      let message =
        "Unable to detect your location.";


      if (
        error.code ===
        error.PERMISSION_DENIED
      ) {

        message =
          "Location permission was denied.";

      }


      if (
        error.code ===
        error.POSITION_UNAVAILABLE
      ) {

        message =
          "Your location is currently unavailable.";

      }


      if (
        error.code ===
        error.TIMEOUT
      ) {

        message =
          "Location request timed out.";

      }


      updateLocationStatus(
        message
      );

    },

    {
      enableHighAccuracy: true,

      timeout: 15000,

      maximumAge: 60000

    }

  );

}


/* =========================================================
   LOCATION UI
========================================================= */

function updateLocationUI() {

  const lat =
    currentPosition.latitude;

  const lng =
    currentPosition.longitude;


  $("locationStatus").textContent =
    "Location detected";


  $("coordinates").textContent =
    `${lat.toFixed(5)}, ${lng.toFixed(5)}`;

}


function updateLocationStatus(
  message
) {

  $("locationStatus").textContent =
    message;

}


/* =========================================================
   USER MARKER
========================================================= */

function addUserMarker() {

  if (userMarker) {

    map.removeLayer(
      userMarker
    );

  }


  if (userCircle) {

    map.removeLayer(
      userCircle
    );

  }


  const lat =
    currentPosition.latitude;

  const lng =
    currentPosition.longitude;


  userMarker =
    L.marker(
      [lat, lng]
    ).addTo(map);


  userMarker.bindPopup(
    "<strong>📍 Your Current Location</strong>"
  );


  userCircle =
    L.circle(
      [lat, lng],
      {

        radius: 1000,

        color:
          "#ffffff",

        fillColor:
          "#38bdf8",

        fillOpacity:
          0.08,

        weight:
          1

      }
    ).addTo(map);


  map.setView(
    [lat, lng],
    9
  );

}


/* =========================================================
   REVERSE GEOCODING
========================================================= */

/*
   Nominatim is used here for demonstration.

   For a production system, consider using your own backend
   proxy and follow the provider's current usage policy.
*/

async function reverseGeocodeLocation() {

  if (!currentPosition) {
    return;
  }


  const {
    latitude,
    longitude
  } = currentPosition;


  try {

    const url =
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`;


    const response =
      await fetch(url);


    if (!response.ok) {
      throw new Error(
        "Reverse geocoding failed"
      );
    }


    const data =
      await response.json();


    const address =
      data.address || {};


    const state =
      address.state ||
      address.state_district ||
      "Unknown";


    const district =
      address.county ||
      address.state_district ||
      address.city_district ||
      address.city ||
      "Unknown";


    $("currentState").textContent =
      state;


    $("currentDistrict").textContent =
      district;


    $("weatherLocation").textContent =
      `${district}, ${state}`;


  } catch (error) {

    console.warn(
      "Reverse geocoding error:",
      error
    );

  }

}


/* =========================================================
   WEATHER
========================================================= */

async function loadWeather() {

  if (!currentPosition) {
    return;
  }


  const {
    latitude,
    longitude
  } = currentPosition;


  try {

    const params =
      new URLSearchParams({

        latitude,

        longitude,

        current:
          "temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m",

        hourly:
          "temperature_2m,precipitation_probability,weather_code",

        forecast_days:
          "3",

        timezone:
          "auto"

      });


    const response =
      await fetch(
        `${CONFIG.weatherUrl}?${params}`
      );


    if (!response.ok) {

      throw new Error(
        "Weather request failed"
      );

    }


    const data =
      await response.json();


    currentWeather =
      data.current;


    const temperature =
      currentWeather.temperature_2m;


    const humidity =
      currentWeather.relative_humidity_2m;


    const precipitation =
      currentWeather.precipitation;


    const wind =
      currentWeather.wind_speed_10m;


    const code =
      currentWeather.weather_code;


    $("weatherTemperature").textContent =
      `${Math.round(temperature)}°C`;


    $("temperatureLarge").textContent =
      `${Math.round(temperature)}°C`;


    $("humidity").textContent =
      `${humidity}%`;


    $("precipitation").textContent =
      `${precipitation} mm`;


    $("windSpeed").textContent =
      `${wind} km/h`;


    $("weatherDescription").textContent =
      weatherCodeToText(code);


    $("weatherIcon").textContent =
      weatherCodeToEmoji(code);


    updateForecastRisk(
      data
    );


  } catch (error) {

    console.error(
      "Weather error:",
      error
    );


    $("weatherDescription").textContent =
      "Weather unavailable";

  }

}


/* =========================================================
   WEATHER CODE
========================================================= */

function weatherCodeToText(
  code
) {

  const map =
    {

      0:
        "Clear sky",

      1:
        "Mainly clear",

      2:
        "Partly cloudy",

      3:
        "Overcast",

      45:
        "Fog",

      48:
        "Rime fog",

      51:
        "Light drizzle",

      53:
        "Drizzle",

      55:
        "Heavy drizzle",

      61:
        "Light rain",

      63:
        "Rain",

      65:
        "Heavy rain",

      71:
        "Light snow",

      73:
        "Snow",

      75:
        "Heavy snow",

      80:
        "Rain showers",

      81:
        "Rain showers",

      82:
        "Heavy rain showers",

      95:
        "Thunderstorm",

      96:
        "Thunderstorm with hail",

      99:
        "Severe thunderstorm"

    };


  return (
    map[code] ||
    "Unknown weather"
  );

}


function weatherCodeToEmoji(
  code
) {

  if (code === 0) {
    return "☀️";
  }


  if (
    code === 1 ||
    code === 2
  ) {
    return "🌤️";
  }


  if (code === 3) {
    return "☁️";
  }


  if (
    code >= 45 &&
    code <= 48
  ) {
    return "🌫️";
  }


  if (
    code >= 51 &&
    code <= 67
  ) {
    return "🌧️";
  }


  if (
    code >= 71 &&
    code <= 77
  ) {
    return "❄️";
  }


  if (
    code >= 80 &&
    code <= 82
  ) {
    return "🌧️";
  }


  if (
    code >= 95
  ) {
    return "⛈️";
  }


  return "🌤️";

}


/* =========================================================
   FORECAST RISK
========================================================= */

function updateForecastRisk(
  weatherData
) {

  const hourly =
    weatherData.hourly;


  if (
    !hourly ||
    !hourly.weather_code
  ) {

    return;

  }


  const severeCodes =
    hourly.weather_code.filter(
      code =>
        code >= 95
    );


  const heavyRainCodes =
    hourly.weather_code.filter(
      code =>
        code === 65 ||
        code === 82
    );


  let text;


  if (
    severeCodes.length > 0
  ) {

    text =
      "Thunderstorm conditions appear in the available forecast. Check official IMD warnings for your location.";

  } else if (
    heavyRainCodes.length > 0
  ) {

    text =
      "Heavy-rain conditions appear in the available forecast. Check official rainfall and disaster warnings.";

  } else {

    text =
      "No severe weather code was detected in the loaded forecast. This is not a guarantee that no disaster will occur.";

  }


  $("forecastRiskText").textContent =
    text;

}


/* =========================================================
   NEARBY HISTORICAL EVENTS
========================================================= */

function findNearbyHistoricalEvents() {

  if (!currentPosition) {
    return;
  }


  const nearby =
    historicalDisasters

      .map(
        event => {

          const distance =
            distanceKm(

              currentPosition.latitude,

              currentPosition.longitude,

              event.latitude,

              event.longitude

            );


          return {
            ...event,
            distance
          };

        }
      )

      .filter(
        event =>
          event.distance <=
          CONFIG.nearbyRadiusKm
      )

      .sort(
        (a, b) =>
          a.distance -
          b.distance
      );


  $("nearbyEventsCount")
    .textContent =
    nearby.length;


  renderNearbyEvents(
    nearby
  );


  updateHistoricalRisk(
    nearby
  );

}


/* =========================================================
   NEARBY RENDER
========================================================= */

function renderNearbyEvents(
  events
) {

  const container =
    $("nearbyEvents");


  if (!events.length) {

    container.innerHTML = `

      <div class="empty-state">

        No historical records were found within
        ${CONFIG.nearbyRadiusKm} km in the currently loaded dataset.

      </div>

    `;

    return;

  }


  container.innerHTML =
    events
      .slice(0, 12)
      .map(
        event => `

          <article class="nearby-card">

            <h3>
              ${escapeHtml(event.disaster)}
            </h3>

            <p>
              ${escapeHtml(event.district)},
              ${escapeHtml(event.state)}
            </p>

            <p>
              Date:
              ${escapeHtml(event.date)}
            </p>

            <span class="distance">
              ${event.distance.toFixed(1)} km away
            </span>

          </article>

        `
      )
      .join("");

}


/* =========================================================
   HISTORICAL RISK
========================================================= */

function updateHistoricalRisk(
  nearby
) {

  if (!nearby.length) {

    $("historicalRiskText")
      .textContent =
      "No matching historical records were found in the currently loaded dataset.";

    return;

  }


  const disasterTypes =
    [
      ...new Set(
        nearby.map(
          event =>
            event.disaster
        )
      )
    ];


  $("historicalRiskText")
    .textContent =

    `${nearby.length} historical record(s) are within ${CONFIG.nearbyRadiusKm} km in the current dataset. Recorded types include: ${disasterTypes.join(", ")}. This is historical information, not a prediction.`;

}


/* =========================================================
   DISTANCE
========================================================= */

function distanceKm(
  lat1,
  lon1,
  lat2,
  lon2
) {

  const earthRadius =
    6371;


  const dLat =
    degreesToRadians(
      lat2 - lat1
    );


  const dLon =
    degreesToRadians(
      lon2 - lon1
    );


  const a =

    Math.sin(dLat / 2) ** 2 +

    Math.cos(
      degreesToRadians(lat1)
    ) *

    Math.cos(
      degreesToRadians(lat2)
    ) *

    Math.sin(dLon / 2) ** 2;


  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );


  return (
    earthRadius * c
  );

}


function degreesToRadians(
  degrees
) {

  return (
    degrees *
    Math.PI /
    180
  );

}


/* =========================================================
   HISTORY TABLE
========================================================= */

function initializeHistory() {

  $("historySearch")
    .addEventListener(
      "input",
      renderHistory
    );


  $("historyStateFilter")
    .addEventListener(
      "change",
      renderHistory
    );


  $("historyTypeFilter")
    .addEventListener(
      "change",
      renderHistory
    );


  $("historyYearFilter")
    .addEventListener(
      "change",
      renderHistory
    );


  renderHistory();

}


function renderHistory() {

  const search =
    $("historySearch")
      .value
      .trim()
      .toLowerCase();


  const state =
    $("historyStateFilter")
      .value;


  const type =
    $("historyTypeFilter")
      .value;


  const year =
    $("historyYearFilter")
      .value;


  const filtered =
    historicalDisasters.filter(
      event => {

        const searchable =
          [

            event.state,

            event.district,

            event.disaster,

            event.date

          ]
            .join(" ")
            .toLowerCase();


        const searchMatch =
          !search ||
          searchable.includes(
            search
          );


        const stateMatch =
          state === "all" ||
          event.state === state;


        const typeMatch =
          type === "all" ||
          event.disaster === type;


        const yearMatch =
          year === "all" ||
          getYear(event.date).toString() === year;


        return (
          searchMatch &&
          stateMatch &&
          typeMatch &&
          yearMatch
        );

      }
    );


  const table =
    $("historyTable");


  if (!filtered.length) {

    table.innerHTML = `

      <tr>

        <td colspan="5">

          <div class="empty-state">

            No matching records found.

          </div>

        </td>

      </tr>

    `;

    return;

  }


  table.innerHTML =
    filtered
      .map(
        event => `

          <tr>

            <td>
              ${escapeHtml(event.date)}
            </td>

            <td>
              ${escapeHtml(event.state)}
            </td>

            <td>
              ${escapeHtml(event.district)}
            </td>

            <td>
              ${escapeHtml(event.disaster)}
            </td>

            <td class="source-label">
              ${escapeHtml(event.source)}
            </td>

          </tr>

        `
      )
      .join("");

}


/* =========================================================
   DASHBOARD
========================================================= */

function updateDashboardCount() {

  $("eventCount")
    .textContent =
    historicalDisasters.length;

}


/* =========================================================
   OFFICIAL ALERTS
========================================================= */

/*
   Production architecture:

   Browser
       ↓
   Your backend
       ↓
   NDMA/SACHET CAP feed
       ↓
   Backend converts CAP XML → JSON
       ↓
   Browser receives /api/alerts

   Do not put private server credentials/API keys into
   frontend JavaScript.
*/

async function loadOfficialAlerts() {

  setAlertStatus(
    "🔄",
    "Checking official alert service...",
    "Attempting to load configured alert endpoint."
  );


  try {

    const response =
      await fetch(
        CONFIG.alertApiUrl,
        {
          headers: {
            "Accept":
              "application/json"
          }
        }
      );


    if (!response.ok) {

      throw new Error(
        `Alert API returned ${response.status}`
      );

    }


    const data =
      await response.json();


    const alerts =
      Array.isArray(data)
        ? data
        : data.alerts || [];


    renderOfficialAlerts(
      alerts
    );


  } catch (error) {

    console.warn(
      "Official alert API is not configured:",
      error
    );


    setAlertStatus(

      "ℹ️",

      "Official alert service not connected",

      "Connect your backend to the NDMA/SACHET CAP feed to display live official alerts."

    );


    $("alertCount")
      .textContent =
      "—";


    $("alertsList")
      .innerHTML = `

        <div class="empty-state">

          Live official alerts are not being fetched by
          this frontend yet.

          <br><br>

          Use the official NDMA SACHET portal for current
          emergency information.

        </div>

      `;

  }

}


/* =========================================================
   ALERT RENDERING
========================================================= */

function renderOfficialAlerts(
  alerts
) {

  $("alertCount")
    .textContent =
    alerts.length;


  if (!alerts.length) {

    setAlertStatus(

      "✅",

      "No alerts returned by the connected feed",

      "No alert records were received from the configured endpoint."

    );


    $("alertsList")
      .innerHTML = `

        <div class="empty-state">

          No current alert records were returned.

        </div>

      `;

    return;

  }


  setAlertStatus(

    "🚨",

    `${alerts.length} official alert(s) received`,

    "Review the details and follow the issuing authority's instructions."

  );


  $("alertsList")
    .innerHTML =

    alerts
      .slice(0, 50)
      .map(
        alert => `

          <article class="alert-item">

            <strong>
              ${escapeHtml(
                alert.title ||
                alert.event ||
                "Official Disaster Alert"
              )}
            </strong>

            <p>
              ${escapeHtml(
                alert.description ||
                alert.summary ||
                "Official alert information received."
              )}
            </p>

          </article>

        `
      )
      .join("");

}


function setAlertStatus(
  icon,
  title,
  message
) {

  $("alertStatusIcon")
    .textContent =
    icon;


  $("alertStatusTitle")
    .textContent =
    title;


  $("alertStatusMessage")
    .textContent =
    message;


  $("alertLastUpdated")
    .textContent =
    `Checked: ${new Date().toLocaleString()}`;

}


/* =========================================================
   CHART
========================================================= */

function initializeChart() {

  drawChart();


  window.addEventListener(
    "resize",
    drawChart
  );

}


function drawChart() {

  const canvas =
    $("disasterChart");


  if (!canvas) {
    return;
  }


  const ctx =
    canvas.getContext("2d");


  const rect =
    canvas.getBoundingClientRect();


  const width =
    Math.max(
      rect.width,
      320
    );


  const height =
    400;


  const ratio =
    window.devicePixelRatio ||
    1;


  canvas.width =
    width * ratio;


  canvas.height =
    height * ratio;


  ctx.setTransform(
    ratio,
    0,
    0,
    ratio,
    0,
    0
  );


  ctx.clearRect(
    0,
    0,
    width,
    height
  );


  const yearlyCounts =
    {};


  historicalDisasters.forEach(
    event => {

      const year =
        getYear(event.date);


      yearlyCounts[year] =
        (
          yearlyCounts[year] ||
          0
        ) + 1;

    }
  );


  const years =
    Object.keys(
      yearlyCounts
    )
      .map(Number)
      .sort(
        (a, b) => a - b
      );


  if (!years.length) {
    return;
  }


  const counts =
    years.map(
      year =>
        yearlyCounts[year]
    );


  const padding =
    55;


  const chartWidth =
    width -
    padding * 2;


  const chartHeight =
    height -
    padding * 2;


  const max =
    Math.max(
      ...counts,
      1
    );


  /* Axis */

  ctx.strokeStyle =
    "rgba(255,255,255,0.2)";

  ctx.lineWidth =
    1;


  ctx.beginPath();

  ctx.moveTo(
    padding,
    padding
  );

  ctx.lineTo(
    padding,
    height - padding
  );

  ctx.lineTo(
    width - padding,
    height - padding
  );

  ctx.stroke();


  const gap =
    18;


  const barWidth =
    (
      chartWidth -
      gap *
      (years.length - 1)
    ) /
    years.length;


  years.forEach(
    (year, index) => {

      const value =
        counts[index];


      const barHeight =
        (
          value / max
        ) *
        (
          chartHeight - 30
        );


      const x =
        padding +
        index *
        (
          barWidth + gap
        );


      const y =
        height -
        padding -
        barHeight;


      ctx.fillStyle =
        "#38bdf8";


      ctx.fillRect(
        x,
        y,
        barWidth,
        barHeight
      );


      ctx.fillStyle =
        "#dbeafe";


      ctx.font =
        "12px Arial";


      ctx.textAlign =
        "center";


      ctx.fillText(

        year,

        x +
          barWidth / 2,

        height - 22

      );


      ctx.fillText(

        value,

        x +
          barWidth / 2,

        y - 8

      );

    }
  );

}


/* =========================================================
   MOBILE MENU
========================================================= */

function initializeMobileMenu() {

  const button =
    $("mobileMenuButton");


  const links =
    $("navLinks");


  button.addEventListener(
    "click",
    () => {

      links.classList.toggle(
        "open"
      );

    }
  );


  links
    .querySelectorAll("a")
    .forEach(
      link => {

        link.addEventListener(
          "click",
          () => {

            links.classList.remove(
              "open"
            );

          }
        );

      }
    );

}


/* =========================================================
   HELPERS
========================================================= */

function getYear(
  date
) {

  return new Date(
    date
  ).getFullYear();

}


/*
   Prevent HTML injection when displaying external/API data.
*/

function escapeHtml(
  value
) {

  return String(
    value ?? ""
  )

    .replace(
      /&/g,
      "&amp;"
    )

    .replace(
      /</g,
      "&lt;"
    )

    .replace(
      />/g,
      "&gt;"
    )

    .replace(
      /"/g,
      "&quot;"
    )

    .replace(
      /'/g,
      "&#039;"
    );

}