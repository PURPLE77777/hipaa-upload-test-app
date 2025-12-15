import * as dayjs from 'dayjs'
import * as utc from 'dayjs/plugin/utc'
import { addColors, createLogger, format, Logger, transports } from 'winston'
import 'winston-daily-rotate-file'
import {
  colorCodes,
  levelColorMap,
  nestLikeColorScheme,
  timestampFormat
} from '../consts'
import { LoggerOptions } from '../types/logger-options.type'

dayjs.extend(utc)
addColors(nestLikeColorScheme)

const lastLogTimes = new Map<string, dayjs.Dayjs>()

const calculateTimespan = (
  contextName: string,
  enableTimespan: boolean
): string => {
  if (!enableTimespan) {
    return ''
  }

  const now = dayjs().utc()
  const lastTime = lastLogTimes.get(contextName)

  if (lastTime) {
    const durationMs = now.diff(lastTime as dayjs.Dayjs)
    const durationSec = Math.floor(durationMs / 1000)
    const durationMin = Math.floor(durationSec / 60)

    if (durationMin > 0) {
      return ` +${durationMin}m${durationSec % 60}s`
    } else if (durationSec > 0) {
      return ` +${durationSec}s`
    } else {
      return ` +${durationMs}ms`
    }
  } else {
    lastLogTimes.set(contextName, now)
    return ' +0ms'
  }
}

const createFileFormat = (enableTimespan: boolean) => {
  return format.combine(
    format.timestamp({
      format: timestampFormat
    }),
    format.errors({ stack: true }),
    format.printf(
      ({ timestamp, level, message, service, context, ...meta }) => {
        const contextName =
          (context as string) || (service as string) || 'AppLogger'
        const timespanStr = calculateTimespan(contextName, enableTimespan)

        const metaString =
          Object.keys(meta).length && meta.trace
            ? `\n${meta.trace}`
            : Object.keys(meta).length
              ? ` ${JSON.stringify(meta)}`
              : ''

        return `${timestamp} [${contextName}] ${level}: ${message}${timespanStr}${metaString}`
      }
    )
  )
}

const createConsoleFormat = (
  enableTimespan: boolean,
  enableColors: boolean
) => {
  const formatters = [
    format.timestamp({
      format: timestampFormat
    }),
    format.printf(
      ({ timestamp, level, message, context, service, ...meta }) => {
        const contextName =
          (context as string) || (service as string) || 'AppLogger'
        const timespanStr = calculateTimespan(contextName, enableTimespan)

        const metaString =
          Object.keys(meta).length && meta.trace
            ? `\n${meta.trace}`
            : Object.keys(meta).length
              ? ` ${JSON.stringify(meta)}`
              : ''

        if (enableColors) {
          const coloredTimespanStr = enableTimespan
            ? ` ${colorCodes.yellow}${timespanStr.trim()}${colorCodes.reset}`
            : ''
          return `${colorCodes.yellow}${timestamp}${colorCodes.reset} ${colorCodes.cyan}[${contextName}${colorCodes.cyan}] ${level}: ${message}${coloredTimespanStr}${metaString}${colorCodes.reset}`
        } else {
          return `${timestamp} [${contextName}] ${level}: ${message}${timespanStr}${metaString}`
        }
      }
    )
  ]

  if (enableColors) {
    formatters.unshift(format.colorize())

    formatters.unshift(
      format(info => {
        const levelBase = info.level.replace(/\u001b\[\d+m/g, '')
        let levelColor = colorCodes.reset

        switch (levelBase) {
          case 'error':
            levelColor = levelColorMap.error
            break
          case 'warn':
            levelColor = levelColorMap.warn
            break
          case 'info':
            levelColor = levelColorMap.info
            break
          case 'log':
            levelColor = levelColorMap.log
            break
          case 'debug':
            levelColor = levelColorMap.debug
            break
          case 'verbose':
            levelColor = levelColorMap.verbose
            break
        }

        info.message = `${levelColor}${info.message}${colorCodes.reset}`

        return info
      })()
    )
  }

  return format.combine(...formatters)
}

const createCommonFormat = () => {
  return format.combine(
    format.timestamp({
      format: timestampFormat
    }),
    format.errors({ stack: true })
  )
}

export const createWinstonLogger = (options: LoggerOptions): Logger => {
  const {
    serviceName = 'AppLogger',
    enableConsole = true,
    enableFile = true,
    enableColors = true,
    logDirectory = 'logs',
    enableTimespan = true
  } = options

  const fileFormat = createFileFormat(enableTimespan)

  const transportsList: any[] = []

  if (enableConsole) {
    const consoleFormat = createConsoleFormat(enableTimespan, enableColors)

    transportsList.push(
      new transports.Console({
        format: consoleFormat,
        stderrLevels: ['error', 'warn', 'info', 'verbose', 'debug', 'log']
      })
    )
  }

  if (enableFile) {
    const datePattern = 'YYYY-MM-DD'

    const errorFileTransport = new transports.DailyRotateFile({
      filename: `${logDirectory}/errors/%DATE%.log`,
      datePattern: datePattern,
      maxSize: '20m',
      maxFiles: '30d',
      level: 'error',
      format: fileFormat
    })

    const warnFileTransport = new transports.DailyRotateFile({
      filename: `${logDirectory}/warnings/%DATE%.log`,
      datePattern: datePattern,
      maxSize: '20m',
      maxFiles: '14d',
      level: 'warn',
      format: fileFormat
    })

    const infoFileTransport = new transports.DailyRotateFile({
      filename: `${logDirectory}/info/%DATE%.log`,
      datePattern: datePattern,
      maxSize: '20m',
      maxFiles: '7d',
      level: 'info',
      format: fileFormat
    })

    const debugFileTransport = new transports.DailyRotateFile({
      filename: `${logDirectory}/debug/%DATE%.log`,
      datePattern: datePattern,
      maxSize: '20m',
      maxFiles: '3d',
      level: 'debug',
      format: fileFormat
    })

    transportsList.push(
      errorFileTransport,
      warnFileTransport,
      infoFileTransport,
      debugFileTransport
    )
  }

  const commonFormat = createCommonFormat()

  return createLogger({
    format: commonFormat,
    defaultMeta: { service: serviceName },
    transports: transportsList,
    exitOnError: false
  })
}
