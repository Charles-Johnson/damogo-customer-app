export default {
    earthRadius: 6371,
    rad: Math.PI / 180,

    haverSin(theta) {
        var s = Math.sin(theta / 2);
        return s * s;
    },

    haverSinDistPartial(haverSinDLng, cosLat1, lat1, lat2) {
        return cosLat1 * Math.cos(lat2 * this.rad) * haverSinDLng + this.haverSin((lat1 - lat2) * this.rad);
    },

    haverSinDist(lng1, lat1, lng2, lat2, cosLat1) {
        var haverSinDLng = this.haverSin((lng1 - lng2) * this.rad);
        return this.haverSinDistPartial(haverSinDLng, cosLat1, lat1, lat2);
    },

    distance(lat1, lng1, lat2, lng2) {
        var h = this.haverSinDist(lng1, lat1, lng2, lat2, Math.cos(lat1 * this.rad));
        return 2 * this.earthRadius * Math.asin(Math.sqrt(h));
    },
};