// The portfolio is the authoring project. Export only public product modules and referenced media.
import {existsSync, readFileSync, mkdirSync, writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname, resolve, basename} from 'node:path'
import {fileURLToPath} from 'node:url'
import {compile} from 'sass'

const root = fileURLToPath(new URL('../', import.meta.url))
const args = process.argv.slice(2)
const check = args.includes('--check')
const explicit = args.indexOf('--to')
const paired = resolve(root, '../VMNorth')
const destinations = explicit >= 0 ? [resolve(args[explicit+1])] : [paired]
// When the reviewed pair and the local working copy coexist, keep both in step.
const workingCopy = resolve(root, '../../../VMNorth.com')
if (explicit < 0 && basename(dirname(resolve(root))) === 'VMNorth-Documentation'
    && existsSync(resolve(workingCopy, 'scripts/products.mjs'))) destinations.push(workingCopy)
if (explicit < 0 && !existsSync(resolve(paired, 'scripts/products.mjs'))) {
    if (check) throw Error('Pass --to <VMNorth directory> to compare both sites')
    console.log('Building standalone portfolio from the product source')
    process.exit(0)
}
const read = name => readFileSync(resolve(root, name))
const output = new Map()
const moduleDir = 'src/products/'
const generated = '// Generated from Portfolio/src/products. Edit the source, then run npm run products:sync.\n'
for (const name of ['catalog.ts','clockCopy.ts','storyCopy.ts','ProductStory.tsx']) {
    const body = read(moduleDir+name).toString().replaceAll('../pages/product/ProductPage.module.scss','./ProductPage.module.css')
        .replaceAll('../pages/vmOne/VmOnePage.module.scss','./VmOnePage.module.css')
    output.set(moduleDir+name, generated+body)
}
for (const name of ['product/ProductPage', 'vmOne/VmOnePage']) {
    const css = compile(resolve(root,'src/pages/'+name+'.module.scss')).css
    // Portfolio uses a 10px root. Preserve the scale without resetting VMNorth's root.
    output.set(moduleDir+basename(name)+'.module.css', css.replace(/(\d*\.?\d+)rem\b/g, (_,n)=> Number((Number(n)*10).toFixed(4))+'px')+'\n')
}
const aliases = {clockIcon:'icon.png', imgRain:'banff-rain.jpg', imgDusk:'banff-dusk.jpg', imgSnow:'banff-snow.jpg',
    imgSchedule120:'schedule-120.jpg',imgBackground120:'background-120.jpg',imgMint:'mint.jpg',imgPreview:'preview.mp4'}
let media = generated
for (const line of read(moduleDir+'media.ts').toString().trim().split(/\r?\n/)) {
    const match = line.match(/^export \{default as (\w+)\} from "\.\.\/assets\/img\/projects\/([\w.-]+)"$/)
    if (!match) throw Error('Unexpected product asset declaration: '+line)
    const [,key,file] = match
    const url = (file.startsWith('vm-one-') ? '/vm-one-media/' : '/flipclock-media/') + (aliases[key] || file)
    if (output.has('public'+url)) throw Error('Duplicate media destination '+url)
    output.set('public'+url, read('src/assets/img/projects/'+file))
    media += 'export const '+key+' = '+JSON.stringify(url)+'\n'
}
output.set(moduleDir+'media.ts', media)
const hashes = Object.fromEntries(Array.from(output, ([name,data])=>[name,createHash('sha256').update(data).digest('hex')]))
output.set(moduleDir+'snapshot.json',JSON.stringify(hashes,null,2)+'\n')
for (const dest of destinations) {
    if (JSON.parse(readFileSync(resolve(dest,'package.json'))).name !== 'vmnorth') throw Error('Expected VMNorth project')
    const changed = []
    for (const [name,data] of output) {
        const path = resolve(dest,name)
        if (existsSync(path) && readFileSync(path).equals(Buffer.from(data))) continue
        changed.push(name)
        if (!check) {
            mkdirSync(dirname(path),{recursive:true})
            writeFileSync(path,data)
        }
    }
    if (check && changed.length) throw Error('Out of sync: '+changed.join(', '))
    console.log(dest+': '+output.size+' shared files, '+changed.length+' changed')
}
