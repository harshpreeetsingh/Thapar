import {cpSync,existsSync,mkdirSync,writeFileSync} from 'node:fs'

mkdirSync('docs',{recursive:true})
for (const file of ['index.html','sw.js','site.webmanifest','thapar.png']) {
  cpSync(`dist/${file}`,`docs/${file}`)
}
if (!existsSync('docs/.nojekyll')) writeFileSync('docs/.nojekyll','')
