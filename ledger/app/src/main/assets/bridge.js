(function(){
 if(!window.AndroidApp)return;
 const b64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]||'');r.onerror=no;r.readAsDataURL(blob)});
 window.triggerDownload=async(blob,name)=>AndroidApp.saveFile(await b64(blob),name,blob.type||'application/octet-stream');
 document.getElementById('exportBtn').onclick=()=>window.triggerDownload(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),'expense-ledger-backup.json');
 Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true});
 Object.defineProperty(navigator,'share',{configurable:true,value:async d=>{const f=d.files[0];AndroidApp.shareFile(await b64(f),f.name,f.type,d.text||'')}});
})();
