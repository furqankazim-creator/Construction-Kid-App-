const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(process.argv[2],'utf8');
const data={};
for(const name of ['ART','VEHICLES','QUIZ_ITEMS','WORDS','MATERIALS','PARTS_VEHICLES']){
 const start=html.indexOf('var '+name+' = '); const end=html.indexOf('\n  };',start);
 const tail=html.slice(start); const match=tail.match(name==='ART'?/var ART = [\s\S]*?\n  };/ :new RegExp('var '+name+' = [\\s\\S]*?\\n  \\];'));
 if(!match)throw Error(name); const ctx={};vm.runInNewContext(match[0],ctx);data[name]=ctx[name];
}
const imports=[];
for(const [key,value] of Object.entries(data.ART)){
 const m=value.match(/data:image\/(\w+);base64,([^"']+)/);if(!m)throw Error(key);
 fs.writeFileSync('assets/'+key+'.'+m[1],Buffer.from(m[2],'base64'));
 imports.push(`  ${key}: require('../assets/${key}.${m[1]}'),`);
}
delete data.ART;fs.writeFileSync('src/content.json',JSON.stringify(data,null,2));
fs.writeFileSync('src/art.ts','export const art: Record<string, number> = {\n'+imports.join('\n')+'\n};\n');
