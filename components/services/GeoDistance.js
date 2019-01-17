export default {
    earthRadius: 6371,
    rad: Math.PI / 180,

    haverSin(theta) {
        var s = Math.sin(theta / 2);
        return s * s;
    },

    haverSinDistPartial(haverSinDLon, cosLat1, lat1, lat2) {
        return cosLat1 * Math.cos(lat2 * this.rad) * haverSinDLon + this.haverSin((lat1 - lat2) * this.rad);
    },

    haverSinDist(lon1, lat1, lon2, lat2, cosLat1) {
        var haverSinDLon = this.haverSin((lon1 - lon2) * this.rad);
        return this.haverSinDistPartial(haverSinDLon, cosLat1, lat1, lat2);
    },

    distance(lat1, lon1, lat2, lon2) {
        var h = this.haverSinDist(lon1, lat1, lon2, lat2, Math.cos(lat1 * this.rad));
        return 2 * this.earthRadius * Math.asin(Math.sqrt(h));
    },
};