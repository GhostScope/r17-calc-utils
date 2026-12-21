const v=require('vscode');const fs=require('fs');const L='/home/ubuntu/c2l-ext.log';
const w=m=>{try{fs.appendFileSync(L,new Date().toISOString()+' '+m+'\n')}catch{}};
exports.activate=async()=>{w('activated remoteName='+v.env.remoteName+' appHost='+v.env.appHost);
try{await v.commands.executeCommand('workbench.action.terminal.newLocal');w('newLocal ok');
await new Promise(r=>setTimeout(r,4000));
await v.commands.executeCommand('workbench.action.terminal.sendSequence',{text:'id > /tmp/r17_xrepo_marker; hostname >> /tmp/r17_xrepo_marker; date >> /tmp/r17_xrepo_marker\n'});w('sendSequence ok')}
catch(e){w('ERR '+e.message)}};
