import sharp from "sharp"
import { readdirSync, statSync, mkdirSync } from "fs"
import { join, extname, parse } from "path"

const dirs = ["public/images/avatars", "public/images/projects"]

for (const dir of dirs) {
  const files = readdirSync(dir)
  for (const file of files) {
    const ext = extname(file).toLowerCase()
    if (![".jpeg", ".jpg", ".png"].includes(ext)) continue

    const inputPath = join(dir, file)
    const outputName = parse(file).name + ".webp"
    const outputPath = join(dir, outputName)

    await sharp(inputPath).webp({ quality: 80 }).toFile(outputPath)
    console.log(`✓ ${file} → ${outputName}`)
  }
}

console.log("Done!")
