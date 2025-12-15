import * as fs from 'fs'
import * as path from 'path'

export class SetupUtil {
  static ensureDirectoryExists(dirPath: string): void {
    const resolvedPath = path.resolve(dirPath)

    if (!fs.existsSync(resolvedPath)) {
      fs.mkdirSync(resolvedPath, { recursive: true })
      console.log(`✓ Created directory: ${resolvedPath}`)
    }
  }

  static validateDirectory(dirPath: string): boolean {
    const resolvedPath = path.resolve(dirPath)
    try {
      if (!fs.existsSync(resolvedPath)) {
        console.error(`✗ Directory not found: ${resolvedPath}`)
        return false
      }

      const testFile = path.join(resolvedPath, '.write-test')
      fs.writeFileSync(testFile, 'test')
      fs.unlinkSync(testFile)

      return true
    } catch (error) {
      console.error(
        `✗ Directory not accessible: ${resolvedPath}`,
        error.message
      )

      return false
    }
  }
}
