import log4js from 'log4js'
import fs from 'fs'
import path from 'path'

const LOG_DIR = path.resolve(process.cwd(), 'test-results', 'logs')
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true })
}

const config = {
  appenders: {
    console: {
      type: 'console',
      layout: { type: 'pattern', pattern: '%d{ISO8601} [%p] %c - %m' },
    },
    file: {
      type: 'file',
      filename: path.join(LOG_DIR, 'playwright.log'),
      maxLogSize: 5 * 1024 * 1024,
      backups: 5,
      layout: { type: 'pattern', pattern: '%d{ISO8601} [%p] %c - %m' },
    },
    fileErrors: {
      type: 'file',
      filename: path.join(LOG_DIR, 'errors.log'),
      layout: { type: 'pattern', pattern: '%d{ISO8601} [%p] %c - %m' },
    },
  },
  categories: {
    default: { appenders: ['console', 'file'], level: 'info' },
    tests: { appenders: ['console', 'file'], level: 'info' },
    pages: { appenders: ['console', 'file'], level: 'info' },
    fixtures: { appenders: ['console', 'file'], level: 'info' },
    errors: { appenders: ['console', 'file', 'fileErrors'], level: 'error' },
  },
}

log4js.configure(config)

export type LoggerCategory = 'default' | 'tests' | 'pages' | 'fixtures' | 'errors'

export function getLogger(category: LoggerCategory = 'default'): log4js.Logger {
  return log4js.getLogger(category)
}

export const log = getLogger('default')
export const testLogger = getLogger('tests')
export const pageLogger = getLogger('pages')
export const fixtureLogger = getLogger('fixtures')
export const errorLogger = getLogger('errors')
