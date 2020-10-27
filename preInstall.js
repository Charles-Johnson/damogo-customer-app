var path = require('path')
var fs = require('fs')

function createGeneratedFile() {
  var FOLDER_PATH = path.join(__dirname, 'src', 'apollo', 'generated.ts')
  if (!fs.existsSync(FOLDER_PATH)) {
    fs.writeFileSync(FOLDER_PATH, '')
  }
}

createGeneratedFile()
