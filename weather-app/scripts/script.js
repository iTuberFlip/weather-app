navigator.geolocation.getCurrentPosition(obtenerUbicacionYMostrar);

function obtenerUbicacionYMostrar(p) {
    obtenerTiempo("https://api.openweathermap.org/data/2.5/weather?lat=" +
        p.coords.latitude + "&lon=" + p.coords.longitude + "&appid=97b97ce52e504c871491546d8f9a509e&lang=es&units=metric");
}

async function obtenerTiempo(url) {
    let peticion = await fetch(url);
    let prevision = await peticion.json();


    console.log(prevision);

    document.getElementById("zona").innerHTML =
        prevision.name;

    document.getElementById("descripcion").innerHTML =
        prevision.weather[0].description;

    document.getElementById("temperatura").innerHTML =
        prevision.main.temp + "&degC";

    document.getElementById("icon").src =
        "https://openweathermap.org/img/wn/" + prevision.weather[0].icon + "@2x.png";

    document.getElementById("presion").innerHTML =
        "PRESION ATM: " + prevision.main.pressure + " hPa";

    document.getElementById("humedad").innerHTML =
        "HUMEDAD: " + prevision.main.humidity + "%";

    document.getElementById("minmax").innerHTML =
        prevision.main.temp_min + "&degC" + " - " + prevision.main.temp_max + "&degC";

    document.getElementById("mapa").innerHTML =
        "<a href='https://maps.google.com/maps?&z=15&t=k&q=" + prevision.coord.lat + " " + prevision.coord.lon + "' target='_blank'>Mapa</a>";

}