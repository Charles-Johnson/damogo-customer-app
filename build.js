const fs = require('fs')
const util = require('util')
const readFilePromise = util.promisify(fs.readFile)
const writeFilePromise = util.promisify(fs.writeFile)
const {exec} = require('child_process')
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
})
console.log('\x1b[36m%s\x1b[0m', 'Starting build process.')

// process.argv [0] is location of node, [1] is location of build.js,
// arguments after node coming [2] as a first argument and [3] as a second argument
const cliEnvironment =
  process.argv.length > 2 ? process.argv[2].toLowerCase() : 'staging'
const cliVersion = process.argv.length > 3 && process.argv[3]

if (cliEnvironment === 'production') {
  if (!cliVersion) {
    console.log(
      '\x1b[31m%s\x1b[0m',
      'For production please specify the version you want to use.(Semantic Versioning)'
    )
    process.exit()
  } else {
    exec('git update-index --no-assume-unchanged build.json')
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
      // exits before editing mb chagne to promises. For now just a timeout
      setTimeout(() => {
        process.exit()
      }, 1000)
    }
  }
} else {
  exec('git update-index --assume-unchanged build.json')
  // staging or localhost:
  // Do not touch the build version
  // default to specific version to separate from production for analytics
  if (cliEnvironment !== 'staging' && cliEnvironment !== 'localhost') {
    // throw new Error('Argument must be in [production|staging|localhost] range')
    console.log(
      '\x1b[31m%s\x1b[0m',
      'Argument must be in [production|staging|localhost] range'
    )
    process.exit()
  }
  editBuildJson(cliEnvironment, 0, 777, 0)
  editNativeSide(0, 777)
  console.log(
    '\x1b[32m%s\x1b[0m',
    `Finished configuring ${cliEnvironment} environment`
  )

  exec(
    'case "$OSTYPE" in solaris*) echo "SOLARIS" ;; darwin*)  echo "OSX" ;; linux*)   echo "LINUX" ;; bsd*)     echo "BSD" ;; msys*)    echo "WINDOWS" ;;*)        echo "unknown: $OSTYPE" ;;esac',
    (error, stdout, stderr) => {
      readline.question(
        'Do you want to build the app in: \n(1) ios simulator?\n(2) Android emulator?\n(3) Exit\n',
        number => {
          if (number === '1') {
            console.log('\x1b[33m%s\x1b[0m', 'Running react-native run-ios...')
            exec('react-native run-ios', (error, stdout, stderr) => {
              console.log(stdout)
            })
            process.exit()
          } else if (number === '2') {
            console.log(
              '\x1b[33m%s\x1b[0m',
              'Running react-native run-android...'
            )
            exec('react-native run-android', (error, stdout, stderr) => {
              console.log(stdout)
            })
            process.exit()
          } else if (number === '3') {
            console.log('\x1b[33m%s\x1b[0m', 'Exiting, bye~')
            process.exit()
          }
          console.log('\x1b[33m%s\x1b[0m', 'Unknown command, bye~')
          process.exit()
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
    console.log(
      '\x1b[31m%s\x1b[0m',
      'Check if your version follows semantic versioning standards'
    )
    process.exit()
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
    '\x1b[36m%s\x1b[0m',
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
      jsonObj.midtransMerchantBackendUrl = jsonObj.apiUrl + 'midtrans/'
      await writeFilePromise(
        'build.json',
        JSON.stringify(jsonObj, undefined, 4)
      )
    })
    .catch(error => {
      console.log('\x1b[31m%s\x1b[0m', error)
    })
}

/**
 * Semantic Versioning. Also bumos up the build version if environment is production
 * @param {number} majorVersion
 * @param {number} minorVersion
 */
function editNativeSide(majorVersion, minorVersion) {
  console.log(
    '\x1b[36m%s\x1b[0m',
    `Editing project.pbxproj for ${cliEnvironment} v${majorVersion}.${minorVersion}. Maintenance isn't included in native versions. because its handled by CodePush`
  )
  readFilePromise('ios/damogoCust.xcodeproj/project.pbxproj', 'utf8')
    .then(async content => {
      let iosString = content
      let newIosString = iosString.replace(
        /MARKETING_VERSION = (\d+\.\d+);/g,
        `MARKETING_VERSION = ${majorVersion}.${minorVersion};`
      )
      await writeFilePromise(
        'ios/damogoCust.xcodeproj/project.pbxproj',
        newIosString
      )
    })
    .catch(error => {
      console.log('\x1b[31m%s\x1b[0m', error)
    })
  console.log(
    '\x1b[32m%s\x1b[0m',
    `Finished editing project.pbxproj for ${cliEnvironment} v${majorVersion}.${minorVersion}`
  )
  console.log(
    '\x1b[36m%s\x1b[0m',
    `Editing build.gradle for ${cliEnvironment} v${majorVersion}.${minorVersion}. Maintenance isn't included in native versions. because its handled by CodePush`
  )
  readFilePromise('android/app/build.gradle', 'utf8')
    .then(async content => {
      content = content.replace(
        /versionName \'\d+\.\d+\'/g,
        `versionName '${majorVersion}.${minorVersion}'`
      )
      await writeFilePromise('android/app/build.gradle', content)
    })
    .catch(error => {
      console.log('\x1b[31m%s\x1b[0m', error)
    })
  readFilePromise('react-native-midtrans/android/build.gradle', 'utf8')
    .then(async content => {
      let dependency =
        cliEnvironment === 'production'
          ? "implementation 'com.midtrans:uikit:1.23.1'"
          : "implementation 'com.midtrans:uikit:1.23.1-SANDBOX'"

      content = content.replace(
        /implementation \'com\.midtrans:uikit:1\.23\.1\'?(-SANDBOX\')?/g,
        dependency
      )
      await writeFilePromise(
        'react-native-midtrans/android/build.gradle',
        content
      )
    })
    .catch(error => {
      console.log('\x1b[31m%s\x1b[0m', error)
    })
  console.log(
    '\x1b[32m%s\x1b[0m',
    `Finished editing build.gradle for ${cliEnvironment} v${majorVersion}.${minorVersion}`
  )
}
