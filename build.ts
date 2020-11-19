import fs from 'fs'
import util from 'util'
import {version} from './build.json'
import {spawn} from 'child_process'
import YAML from 'yaml'
import {env} from 'process'

const readFilePromise = util.promisify(fs.readFile)
const writeFilePromise = util.promisify(fs.writeFile)
console.log('\x1b[36m%s\x1b[0m', 'Starting build process.')

// process.argv [0] is location of ts-node, [1] is location of build.ts,
// arguments after node coming [2] as a first argument and [3] as a second argument
const cliEnvironment =
  process.argv.length > 2
    ? process.argv[2].toLowerCase()
    : env.SERVER || 'staging'
const cliVersion = process.argv.length > 3 && process.argv[3]
const [majorVersion, minorVersion, maintenanceVersion] = splitVersion()

if (!['production', 'staging', 'localhost'].includes(cliEnvironment)) {
  console.log(
    '\x1b[31m%s\x1b[0m',
    `Argument ${cliEnvironment} must be in [production|staging|localhost] range`
  )
  process.exit()
}

if (majorVersion && minorVersion && maintenanceVersion) {
  editFiles()
  const child = spawn('npm', ['run', 'codegen'])
  const log_output = async () => {
    for await (const output of child.stdout) {
      console.log('\x1b[36m%s\x1b[0m', output)
    }
  }
  log_output()
}

/**
 * tests if the version provided in arguments is following Semantic Versioning norms
 */
function splitVersion(): [string, string, string] {
  if (!cliVersion) {
    return [version.major, version.minor, version.maintenance]
  } else if (/^\d+\.\d+(\.\d+){0,1}(?!.+)/.test(cliVersion)) {
    let versionArray = cliVersion.split('.')
    return [versionArray[0], versionArray[1], versionArray[2] || '0']
  } else {
    console.log(
      '\x1b[31m%s\x1b[0m',
      'Check if your version follows semantic versioning standards'
    )
    process.exit()
  }
}

/**
 * Semantic Versioning. Also bumps up the build version if environment is production
 */
async function editFiles() {
  const updateIosVersion = replaceStringInFile(
    'ios/damogoCust.xcodeproj/project.pbxproj',
    /MARKETING_VERSION = (\d+\.\d+);/g,
    `MARKETING_VERSION = ${majorVersion}.${minorVersion};`
  )
  const updateAndroidVersion = replaceStringInFile(
    'android/app/build.gradle',
    /versionName \'\d+\.\d+\'/g,
    `versionName '${majorVersion}.${minorVersion}'`
  )
  const {midtransSandbox, graphQLUrl} = await editBuildJson()
  await Promise.all([
    updateIosVersion,
    replaceStringInFile(
      'react-native-midtrans/ios/Midtrans.m',
      /MidtransServerEnvironment(Sandbox|Production)/g,
      midtransSandbox
        ? 'MidtransServerEnvironmentSandbox'
        : 'MidtransServerEnvironmentProduction'
    ),
    updateAndroidVersion,
    replaceStringInFile(
      'react-native-midtrans/android/build.gradle',
      /implementation \'com\.midtrans:uikit:1\.23\.1\'?(-SANDBOX\')?/g,
      midtransSandbox
        ? "implementation 'com.midtrans:uikit:1.23.1-SANDBOX'"
        : "implementation 'com.midtrans:uikit:1.23.1'"
    ),
    createOrUpdateEnvJson(),
    createOrUpdateCodegenYaml(graphQLUrl)
  ]).then(() =>
    console.log(
      "You may now run 'react-native run-ios' or 'react-native run-android'"
    )
  )
}

async function replaceStringInFile(
  fileName: string,
  searchValue: RegExp,
  replaceValue: string
) {
  console.log(
    '\x1b[36m%s\x1b[0m',
    `Editing ${fileName} for ${cliEnvironment} v${majorVersion}.${minorVersion}. Maintenance isn't included in native versions. because its handled by CodePush`
  )
  try {
    const content = await readFilePromise(fileName, 'utf8')
    await writeFilePromise(fileName, content.replace(searchValue, replaceValue))
    console.log(
      '\x1b[32m%s\x1b[0m',
      `Finished editing ${fileName} for ${cliEnvironment} v${majorVersion}.${minorVersion}`
    )
  } catch (error) {
    console.log('\x1b[31m%s\x1b[0m', error)
  }
}

async function createOrUpdateEnvJson() {
  try {
    const content = await readFilePromise('env.json', 'utf8')
    const contentObj = JSON.parse(content)
    contentObj.server = cliEnvironment
    await writeFilePromise('env.json', JSON.stringify(contentObj, undefined, 4))
  } catch (_) {
    await writeFilePromise(
      'env.json',
      JSON.stringify(
        {
          server: cliEnvironment,
          midtransClientTokenSandbox: env.MIDTRANSCLIENTTOKENSANDBOX || '',
          midtransClientTokenProduction: env.MIDTRANSCLIENTTOKENPRODUCTION || ''
        },
        undefined,
        4
      )
    )
  }
}

async function createOrUpdateCodegenYaml(graphQLUrl: string) {
  try {
    const content = await readFilePromise('codegen.yml', 'utf8')
    const contentObj = YAML.parse(content)
    contentObj.schema = graphQLUrl
    await writeFilePromise('codegen.yml', YAML.stringify(contentObj))
  } catch (_) {
    await writeFilePromise(
      'codegen.yml',
      YAML.stringify({
        schema: graphQLUrl,
        overwrite: true,
        generates: {
          'src/apollo/generated.ts': {
            config: {
              withHooks: true
            },
            plugins: [
              'typescript',
              'typescript-operations',
              'typescript-react-apollo'
            ]
          }
        },
        documents: ['src/**/*.graphql']
      })
    )
  }
}

/**
 * Edits build.json depending on environment
 * returns the object that the JSON file for the corresponding environment represents
 */
async function editBuildJson() {
  console.log(
    '\x1b[36m%s\x1b[0m',
    `Editing build.json for ${cliEnvironment} v${majorVersion}.${minorVersion}.${maintenanceVersion}`
  )
  try {
    return await Promise.all([
      readFilePromise(`${cliEnvironment}_build.json`, 'utf8'),
      writeFilePromise(
        'build.json',
        JSON.stringify(
          {
            version: {
              ...version,
              major: majorVersion,
              minor: minorVersion,
              maintenance: maintenanceVersion
            }
          },
          undefined,
          4
        )
      )
    ]).then(([environmentBuild]) => JSON.parse(environmentBuild))
  } catch (error) {
    console.log('\x1b[31m%s\x1b[0m', error)
  }
}
