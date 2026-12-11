import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const folder = "src/imagen";
const files = await fs.readdir(folder);

for (const file of files) {
    if (!/\.jpe?g$/i.test(file)) continue;

    const input = path.join(folder, file);
    const output = input.replace(/\.jpe?g$/i, ".webp");

    await sharp(input)
        .resize({
            width: 1600,
            withoutEnlargement: true
        })
        .webp({ quality: 82 })
        .toFile(output);

    const original = (await fs.stat(input)).size;
    const optimized = (await fs.stat(output)).size;

    console.log(
        file + ": " +
        (original / 1024).toFixed(2) + " KB -> " +
        (optimized / 1024).toFixed(2) + " KB"
    );
}
