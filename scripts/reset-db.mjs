import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

function getUserDataDirs(appName) {
  if (process.platform === 'win32') {
    const appData = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming')
    return [path.join(appData, appName), path.join(appData, 'Electron')]
  }

  if (process.platform === 'darwin') {
    const appSupport = path.join(os.homedir(), 'Library', 'Application Support')
    return [path.join(appSupport, appName), path.join(appSupport, 'Electron')]
  }

  const configDir = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config')
  return [path.join(configDir, appName), path.join(configDir, 'Electron')]
}

const dbFileName = 'speachyy-db.json'
const dirs = getUserDataDirs('speachyy')

let removedCount = 0

for (const dir of dirs) {
  const dbPath = path.join(dir, dbFileName)
  if (fs.existsSync(dbPath)) {
    fs.rmSync(dbPath, { force: true })
    console.log(`Removed database: ${dbPath}`)
    removedCount += 1
  }
}

if (removedCount === 0) {
  console.log('Database is already clean (no speachyy-db.json found).')
}
