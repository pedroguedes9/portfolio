import { mkdir, readdir, stat } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const inputDir = "source-images/journey"
const outputDir = "public/images/journey"
const maxSize = 1200
const quality = 75

await mkdir(outputDir, { recursive: true })

const files = (await readdir(inputDir)).filter(file => /\.(jpe?g|png)$/i.test(file))

for (const file of files) {
    const output = path.join(outputDir, `${path.parse(file).name}.webp`)

    await sharp(path.join(inputDir, file))
        .rotate()
        .resize({ width: maxSize, height: maxSize, fit: "inside", withoutEnlargement: true })
        .webp({ quality })
        .toFile(output)

    const { size } = await stat(output)
    console.log(`${output}: ${Math.round(size / 1024)} KB`)
}
