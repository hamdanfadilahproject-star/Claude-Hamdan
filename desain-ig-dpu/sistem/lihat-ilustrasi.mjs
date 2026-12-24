import {ilustrasi} from './ilustrasi.mjs';import {createRequire} from 'module';const {chromium}=createRequire('/')('playwright');
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1600,height:820}});
await p.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(5,320px)">'+Object.values(ilustrasi).map(f=>`<div style="height:400px;overflow:hidden">${f()}</div>`).join(''));
await p.screenshot({path:process.argv[2]});await b.close();
