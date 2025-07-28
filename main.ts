import fs from 'node:fs'
import path from 'node:path'

type FileItem = { type: 'file'; path: string }
type FolderItem = {
  type: 'folder'
  path: string
  items: (FileItem | FolderItem)[]
}

function readFolder(
  folderPath: string,
  blacklistedFolderNames: string[] = []
): (FileItem | FolderItem)[] {
  let result: (FileItem | FolderItem)[] = []

  // Read the contents of the folder
  fs.readdirSync(folderPath).forEach((item: string) => {
    const fullPath = path.join(folderPath, item)
    const stat = fs.statSync(fullPath)

    if (stat.isDirectory()) {
      // If it's a directory, create folder item
      const subFolder: FolderItem = {
        type: 'folder',
        path: fullPath,
        // Only read contents if not blacklisted
        items: blacklistedFolderNames.includes(item)
          ? []
          : readFolder(fullPath, blacklistedFolderNames)
      }
      result.push(subFolder)
    } else if (stat.isFile()) {
      // If it's a file, add it to the results
      const file: FileItem = { type: 'file', path: fullPath }
      result.push(file)
    }
  })

  return result
}

function folderToAsciiCodeTree(
  folderPath: string,
  blacklistedFolderNames: string[] = []
): string {
  const folderItems = readFolder(folderPath, blacklistedFolderNames)

  function buildAsciiTree(
    items: (FileItem | FolderItem)[],
    prefix: string = ''
  ): string {
    let tree = ''

    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      const itemName = item.path.split('/').pop()
      // Add '/' suffix for folders
      const displayName = item.type === 'folder' ? `${itemName}/` : itemName

      if (i === items.length - 1) {
        tree += `${prefix}└─ ${displayName}\n`
      } else {
        tree += `${prefix}├─ ${displayName}\n`
      }

      if (item.type === 'folder') {
        const nextPrefix = prefix + (i === items.length - 1 ? '   ' : '│  ')
        tree += buildAsciiTree(item.items, nextPrefix)
      }
    }

    return tree
  }

  return buildAsciiTree(folderItems)
}

// Example usage: npx tsx main.ts [folder] (defaults to the current folder)
const folderPath = process.argv[2] ?? '.'
const blacklistedFolderNames = [
  'node_modules',
  'dist',
  'build',
  '.next',
  '.git',
  'icons',
  'images',
  '.perso',
  '.cursor',
  '.vscode',
  'fonts'
]
const outputPath = 'result_folder_to_ascii_code_tree.txt'
fs.writeFileSync(
  outputPath,
  folderToAsciiCodeTree(folderPath, blacklistedFolderNames)
)
console.log(`Results written to ${outputPath}`)
