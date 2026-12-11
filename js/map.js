
// ==================================
// MAP.JS
// Makes the real maps on the frontpage
// and the place pages with Leaflet
// (leafletjs.com). The map tiles come
// from OpenStreetMap.
//
// Leaflet is loaded in the <head> from
// unpkg.com, like we loaded PocketBase
// in our kiosk project.
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    // ==================================
    // ELEMENTS
    // ==================================

    const mapBoxes = document.querySelectorAll(".map-box");

    // Stop if the page has no map, or if Leaflet did not load (L is Leaflet)
    if (mapBoxes.length === 0 || typeof L === "undefined") {
        return;
    }


    // ==================================
    // PLACE DATA
    // Latitude and longitude from OpenStreetMap
    // ==================================

    const places = {

        toldi: {
            name: "Toldi Klub",
            position: [47.50391, 19.05458],
            colour: "#FF2E88",
            page: "toldi-klub.html"
        },

        turbina: {
            name: "Turbina",
            position: [47.48887, 19.07335],
            colour: "#00F0FF",
            page: "turbina.html"
        },

        golya: {
            name: "Gólya",
            position: [47.48782, 19.09278],
            colour: "#8B5CF6",
            page: "golya.html"
        }

    };


    // ==================================
    // MAKE EVERY MAP
    // ==================================

    mapBoxes.forEach(mapBox => {

        // data-places="toldi turbina golya" on the frontpage,
        // data-places="toldi" on the Toldi Klub page
        const placeKeys = mapBox.dataset.places.split(" ");
        const isFrontpage = placeKeys.length > 1;

        // Remove the "map could not load" text
        mapBox.innerHTML = "";

        const map = L.map(mapBox, {
            scrollWheelZoom: false,        // scrolling the page does not zoom the map
            dragging: !L.Browser.mobile    // on phones one finger scrolls the page
        });

        // Map tiles from OpenStreetMap (the credit line is required)
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(map);


        // ==================================
        // PINS
        // ==================================

        placeKeys.forEach(key => {

            const place = places[key];

            // A neon dot. The class gives it the glow from style.css
            const pin = L.circleMarker(place.position, {
                radius: 9,
                color: "#F5F5F7",
                weight: 2,
                fillColor: place.colour,
                fillOpacity: 1,
                className: "map-pin " + key
            }).addTo(map);

            // The name next to the dot
            pin.bindTooltip(place.name, {
                permanent: true,
                direction: "right",
                offset: [12, 0],
                interactive: isFrontpage,
                className: "map-label " + key
            });

            // On the frontpage, clicking a pin opens the place page
            if (isFrontpage) {

                pin.on("click", () => {
                    window.location.href = place.page;
                });

            }

        });


        // ==================================
        // ZOOM
        // ==================================

        if (isFrontpage) {

            // Zoom out until all three places fit (extra space on the right for the names)
            const allPositions = placeKeys.map(key => places[key].position);

            map.fitBounds(allPositions, {
                paddingTopLeft: [50, 50],
                paddingBottomRight: [130, 50]
            });

        } else {

            // Zoom in on the one place
            map.setView(places[placeKeys[0]].position, 15);

        }

    });

});
