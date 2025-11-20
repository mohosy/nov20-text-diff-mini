const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="a">alpha\nbeta\ngamma</textarea><textarea id="b">alpha\nbeta2\ngamma\ndelta</textarea><button id="run">Compare</button>';
function run(){const a=document.getElementById('a').value.split('\n');const b=document.getElementById('b').value.split('\n');const n=Math.max(a.length,b.length);const lines=[];for(let i=0;i<n;i++){const x=a[i]??'';const y=b[i]??'';if(x===y)lines.push(`  ${x}`);else{if(x)lines.push(`- ${x}`);if(y)lines.push(`+ ${y}`);}}out.textContent=lines.join('\n');}
ui.onclick=e=>{if(e.target.id==='run')run()};run();
