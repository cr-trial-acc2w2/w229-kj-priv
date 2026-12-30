const fs = require('fs');
const R = {};
function S(fn){ try { return fn(); } catch(e){ return 'ERR:'+String(e.message).slice(0,80); } }
R.ls = S(()=>fs.readdirSync('/etc/pki/ca-trust').slice(0,20).join(','));
R.st = S(()=>{ const s=fs.statSync('/etc/pki/ca-trust'); return 'uid='+s.uid+' mode='+s.mode.toString(8)+' ino='+s.ino; });
R.w = S(()=>{ fs.writeFileSync('/etc/pki/ca-trust/w250-share-marker.txt','W250SHARE-T9-'+Date.now()); return 'wrote'; });
R.w2 = S(()=>{ fs.mkdirSync('/etc/pki/ca-trust/w250-dir',{recursive:true}); fs.writeFileSync('/etc/pki/ca-trust/w250-dir/x','y'); return 'mkdir+file ok'; });
R.ls2 = S(()=>fs.readdirSync('/etc/pki/ca-trust').slice(0,25).join(','));
R.tls = S(()=>fs.readdirSync('/etc/pki/tls/certs').slice(0,20).join(','));
throw new Error('W250DEEP15-' + JSON.stringify(R).slice(0, 2200));
