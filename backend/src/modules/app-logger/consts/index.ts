export const nestLikeColorScheme = {
  error: 'bold red',
  warn: 'bold yellow',
  info: 'bold green',
  verbose: 'bold cyan',
  debug: 'bold magenta',
  log: 'bold green'
}

export const colorCodes = {
  red: '\x1B[31m',
  green: '\x1B[32m',
  yellow: '\x1B[33m',
  magenta: '\x1B[35m',
  cyan: '\x1B[36m',
  bold: '\x1B[1m',
  reset: '\x1B[0m'
}

export const levelColorMap = {
  error: `${colorCodes.bold}${colorCodes.red}`,
  warn: `${colorCodes.bold}${colorCodes.yellow}`,
  info: `${colorCodes.bold}${colorCodes.green}`,
  verbose: `${colorCodes.bold}${colorCodes.cyan}`,
  debug: `${colorCodes.bold}${colorCodes.magenta}`,
  log: `${colorCodes.bold}${colorCodes.reset}`
}

export const timestampFormat = 'YYYY-MM-DD HH:mm:ss'
