const fs = require('fs')
const util = require('util')
const readFilePromise = util.promisify(fs.readFile)
const writeFilePromise = util.promisify(fs.writeFile)
const {exec} = require('child_process')
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
})
console.log('Starting build process.')

// process.argv [0] is location of node, [1] is location of build.js,
// arguments after node coming [2] as a first argument and [3] as a second argument
const cliEnvironment =
  process.argv.length > 2 ? process.argv[2].toLowerCase() : 'staging'
const cliVersion = process.argv.length > 3 && process.argv[3]

if (cliEnvironment === 'production') {
  if (!cliVersion) {
    throw new Error(
      'For production please specify the version you want to use.(Semantic Versioning)'
    )
  } else {
    let majorVersion
    let minorVersion
    let maintenanceVersion
    ;[majorVersion, minorVersion, maintenanceVersion] = splitVersion()
    if (majorVersion && minorVersion && maintenanceVersion) {
      editBuildJson(
        cliEnvironment,
        majorVersion,
        minorVersion,
        maintenanceVersion
      )
      editNativeSide(majorVersion, minorVersion)
    }
  }
} else {
  // staging or localhost:
  // Do not touch the build version
  // default to specific version to separate from production for analytics
  if (cliEnvironment !== 'staging' && cliEnvironment !== 'localhost') {
    throw new Error('Argument must be in [production|staging|localhost] range')
  }
  editBuildJson(cliEnvironment, 0, 777, 0)
  editNativeSide(0, 777)
  console.log('Finished configuring', cliEnvironment, 'environment')

  exec(
    'case "$OSTYPE" in solaris*) echo "SOLARIS" ;; darwin*)  echo "OSX" ;; linux*)   echo "LINUX" ;; bsd*)     echo "BSD" ;; msys*)    echo "WINDOWS" ;;*)        echo "unknown: $OSTYPE" ;;esac',
    (error, stdout, stderr) => {
      readline.question(
        'Do you want to build the app in: \n1) ios simulator?\n2) Android emulator?\n',
        number => {
          if (number === '1') {
            console.log('Running react-native run-ios...')
            exec('react-native run-ios', (error, stdout, stderr) => {
              console.log(stdout)
            })
            return
          } else if (number === '2') {
            console.log('Running react-native run-android...')
            exec('react-native run-android', (error, stdout, stderr) => {
              console.log(stdout)
            })
            return
          }
          console.log('Unknown command, bye~')
          readline.close()
        }
      )
    }
  )
}

/**
 * No arguments
 * tests if the version provided in arguments is following Semantic Versioning norms
 * @return {[number, number, number]} Array of numbers
 */
function splitVersion() {
  if (/^\d+\.\d+(\.\d+){0,1}(?!.+)/.test(cliVersion)) {
    let versionArray = cliVersion.split('.')
    var majorVersion = versionArray[0]
    var minorVersion = versionArray[1]
    var maintenanceVersion = versionArray[2] ? versionArray[2] : '0'
  } else {
    throw new Error(
      'Check if your version follows semantic versioning standarts'
    )
  }
  return [majorVersion, minorVersion, maintenanceVersion]
}

/**
 * Edits build.json depending on environment
 * @param {string} environment
 * @param {number} majorVersion
 * @param {number} minorVersion
 * @param {number} maintenanceVersion
 */
function editBuildJson(
  environment,
  majorVersion,
  minorVersion,
  maintenanceVersion
) {
  console.log(
    `Editing build.json for ${environment} v${majorVersion}.${minorVersion}.${maintenanceVersion}`
  )
  readFilePromise('build.json')
    .then(async content => {
      const jsonObj = JSON.parse(content)

      let productionUrl = 'https://damogoapi.damogo.co.kr/'
      let stagingUrl = 'https://stagingapi.damogo.co.kr/'
      let localhostUrl = 'http://localhost/'

      jsonObj.version.major = majorVersion
      jsonObj.version.minor = minorVersion
      jsonObj.version.maintenance = maintenanceVersion
      jsonObj.debug = environment === 'production' ? 0 : 5
      jsonObj.apiUrl =
        environment === 'production'
          ? productionUrl
          : environment === 'staging'
          ? stagingUrl
          : localhostUrl
      jsonObj.errorAlerts = environment === 'production' ? false : true
      jsonObj.paymentMode = environment === 'production' ? 'PROD' : 'SKIP'
      await writeFilePromise(
        'build.json',
        JSON.stringify(jsonObj, undefined, 4)
      )
    })
    .catch(console.error)
}

/**
 * Semantic Versioning. Also bumos up the build version if environment is production
 * @param {number} majorVersion
 * @param {number} minorVersion
 */
function editNativeSide(majorVersion, minorVersion) {
  console.log(
    `Editing project.pbxproj for ${cliEnvironment} v${majorVersion}.${minorVersion}. Maintenance isn't included in native versions. because its handled by CodePush`
  )
  readFilePromise('ios/damogoCust.xcodeproj/project.pbxproj', 'utf8')
    .then(async content => {
      let iosString = content
      let newIosString = iosString.replace(
        /MARKETING_VERSION = (\d+\.\d+);/g,
        `MARKETING_VERSION = ${majorVersion}.${minorVersion};`
      )
      if (cliEnvironment === 'production') {
        console.log('Bumping up CURRENT_PROJECT_VERSION for iOS')
        newIosString = newIosString.replace(
          /CURRENT_PROJECT_VERSION = (\d+);/g,
          (fullMatch, n) => 'CURRENT_PROJECT_VERSION = ' + (Number(n) + 1 + ';')
        )
      }
      await writeFilePromise(
        'ios/damogoCust.xcodeproj/project.pbxproj',
        newIosString
      )
    })
    .catch(console.error)

  console.log(
    `Editing build.gradle for ${cliEnvironment} v${majorVersion}.${minorVersion}. Minor isn't included in native versions. because its handled by CodePush`
  )
  readFilePromise('android/app/build.gradle', 'utf8')
    .then(async content => {
      let androidString = content
      let newandroidString = androidString.replace(
        /versionName \'\d+\.\d+\'/g,
        `versionName '${majorVersion}.${minorVersion}'`
      )
      if (cliEnvironment === 'production') {
        console.log('Bumping up versionCode for Android')
        newandroidString = newandroidString.replace(
          /versionCode (\d+)/g,
          (fullMatch, n) => 'versionCode ' + (Number(n) + 1)
        )
      }
      await writeFilePromise('android/app/build.gradle', newandroidString)
    })
    .catch(console.error)
}

function runApplication() {
  console.log()
}

// Color Reference for Console.log
// console.log('\x1b[36m%s\x1b[0m', 'I am cyan');
// WARNING Needs to be injected as %s to stop terminal from continuing to desplay certain color

// Reset = "\x1b[0m"
// Bright = "\x1b[1m"
// Dim = "\x1b[2m"
// Underscore = "\x1b[4m"
// Blink = "\x1b[5m"
// Reverse = "\x1b[7m"
// Hidden = "\x1b[8m"

// FgBlack = "\x1b[30m"
// FgRed = "\x1b[31m"
// FgGreen = "\x1b[32m"
// FgYellow = "\x1b[33m"
// FgBlue = "\x1b[34m"
// FgMagenta = "\x1b[35m"
// FgCyan = "\x1b[36m"
// FgWhite = "\x1b[37m"

// BgBlack = "\x1b[40m"
// BgRed = "\x1b[41m"
// BgGreen = "\x1b[42m"
// BgYellow = "\x1b[43m"
// BgBlue = "\x1b[44m"
// BgMagenta = "\x1b[45m"
// BgCyan = "\x1b[46m"
// BgWhite = "\x1b[47m"
