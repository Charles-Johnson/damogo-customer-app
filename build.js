const fs = require('fs');
const util = require('util');
const readFilePromise = util.promisify(fs.readFile);
const writeFilePromise = util.promisify(fs.writeFile);

console.log("Starting build process.");

const cliArgument = process.argv.length > 2 && process.argv[2].toLowerCase();

readFilePromise('build.json').then(async (content) => {
    const jsonObj = JSON.parse(content);

    const production = cliArgument === "production";
    const staging = cliArgument === "staging";
    const localhost = cliArgument === "localhost";
    if (!(production || staging || localhost)) {
        throw new Error("Please specify environment as first argument as either production, staging or localhost");
    } else {
        const allPromises = Promise.all([
            readFilePromise(`environment_config/${cliArgument}/google-services.json`),
            readFilePromise(`environment_config/${cliArgument}/GoogleService-Info.plist`)
        ]);
        jsonObj.version.maintenance += production ? 1 : 0;  // Bump up the version maintenance number.
        jsonObj.debug = production ? 0 : 5;
        jsonObj.apiUrl = localhost ? `http://localhost:8080` : `https://${production ? 'damogo' : 'staging'}api.damogo.co.kr/`;
        jsonObj.errorAlerts = !production;
        jsonObj.paymentMode = production ? "PROD" : "SKIP";
        const [androidGoogleService, iosGoogleService] = await allPromises;
        await Promise.all([
            writeFilePromise('build.json', JSON.stringify(jsonObj, undefined, 4)),
            writeFilePromise('android/app/google-services.json', androidGoogleService),
            writeFilePromise('ios/damogoCust/GoogleService-Info.plist', iosGoogleService),
        ]);
        console.log("Finished configuring", cliArgument, "environment");
    }
}).catch(console.error);
