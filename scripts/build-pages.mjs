import {copyFile,mkdir,readFile,rm,writeFile} from "node:fs/promises";
const files=['index.html','gallery.css','frost-signal-ui.js','llms.txt','llm.txt','LICENSE','docs/API.md','PHASES.md','README.md','ACCESSIBILITY.md','CONTRIBUTING.md','SUPPORT.md','SECURITY.md','NOTICE.md','AUTHORS.md','MAINTAINERS.md','PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md','CODE_OF_CONDUCT.md','QUICKSTART.md','RELEASE.md','CHANGELOG.md','docs/README.md','docs/INSTALLATION.md','docs/INTEGRATION.md','docs/ARCHITECTURE.md','docs/MOTION.md','docs/DISTRIBUTION.md','docs/VERIFICATION.md','docs/ASSET_PIPELINE.md','docs/TROUBLESHOOTING.md','docs/DEPENDENCY_POLICY.md','docs/PROJECT-CHECKLIST.md','docs/visuals/hero.svg','docs/visuals/motion.svg','examples/cabin-panel/index.html',...["flap","dial","marker","band","tally","clock","window","trim"].flatMap(k=>[k+'/index.html',k+'/'+k+'.js',k+'/README.md',k+'/LICENSE'])];
const pkg=JSON.parse(await readFile('package.json','utf8'));
const sha=process.env.GITHUB_SHA||null;
if(sha!==null&&!/^[a-f0-9]{40}$/.test(sha))throw Error("Invalid hosted source SHA");
await rm('site',{recursive:true,force:true});
for(const p of files){await mkdir('site/'+(p.includes('/')?p.slice(0,p.lastIndexOf('/')):''),{recursive:true});await copyFile(p,'site/'+p)}
await writeFile('site/version.json',JSON.stringify({sha,version:pkg.version})+'\n');
