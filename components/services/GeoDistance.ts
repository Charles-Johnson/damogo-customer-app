const earthRadius = 6371;
const rad = Math.PI / 180;

const haverSin = (theta: number) => {
    var s = Math.sin(theta / 2);
    return s * s;
};

const haverSinDistPartial = (haverSinDLon: number, cosLat1: number, lat1: number, lat2: number) => {
    return cosLat1 * Math.cos(lat2 * rad) * haverSinDLon + haverSin((lat1 - lat2) * rad);
}

const haverSinDist = (lon1: number, lat1: number, lon2: number, lat2: number, cosLat1: number) => {
    var haverSinDLon = haverSin((lon1 - lon2) * rad);
    return haverSinDistPartial(haverSinDLon, cosLat1, lat1, lat2);
};

export const distance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    var h = haverSinDist(lon1, lat1, lon2, lat2, Math.cos(lat1 * rad));
    return 2 * earthRadius * Math.asin(Math.sqrt(h));
};