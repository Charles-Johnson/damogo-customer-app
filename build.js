var fs = require('fs');

console.log("Starting build process.")

fs.readFile('build.json', function (err, content) {
    if (err) throw err;

    var jsonObj = JSON.parse(content);

    if (process.argv.length > 2 && process.argv[2].toLowerCase() === "release") {
        console.log("Building RELEASE version.");

        console.log("Incrementing build number...");
        jsonObj.version.maintenance += 1;  // Bump up the version maintenance number.

        console.log("Setting LOG_LEVEL to 0...");
        jsonObj.debug = 0;

        console.log("API URL set to release endpoint...");
        // jsonObj.apiUrl = "https://damogoapi.wcoding.com:8844/";
        jsonObj.apiUrl = "https://damogoapi.damogo.co.kr/";

        console.log("Turning off STUBs...");
        jsonObj.stub = false;

        console.log("Turning off ERROR_ALERTs...");
        jsonObj.errorAlerts = false;

        console.log("Enable production PAYMENT GATEWAY...");
        jsonObj.paymentMode = "PROD";

        writeBuildScript(jsonObj);
    }
    else {
        // console.log("Incrementing build number...");
        // jsonObj.version.maintenance += 1;  // Bump up the version maintenance number.

        console.log("Setting LOG_LEVEL to 5...");
        jsonObj.debug = 5;

        console.log("Turning off STUBs...");
        jsonObj.stub = false;

        console.log("Turning on ERROR_ALERTs...");
        jsonObj.errorAlerts = true;

        console.log("Using test PAYMENT GATEWAY...");
        // jsonObj.paymentMode = "TEST";
        jsonObj.paymentMode = "SKIP";

        console.log("API URL set to debug endpoint...");
        // jsonObj.apiUrl = "http://192.168.1.101/";
        // jsonObj.apiUrl = "http://10.0.0.152/";
        // require('dns').lookup(require('os').hostname(), function (err, add, fam) {
        //     jsonObj.apiUrl = `http://${add}/`;

        //     writeBuildScript(jsonObj);
        // });
        jsonObj.apiUrl = "https://damogoapi.wcoding.com:8844/";
    }
});

function writeBuildScript(jsonObj) {
    fs.writeFile('build.json', JSON.stringify(jsonObj), function (err) {
        if (err) throw err;

        console.log(`Current build number: ${jsonObj.version.status}.${jsonObj.version.major}.${jsonObj.version.minor}.${jsonObj.version.maintenance}`);
    });
}