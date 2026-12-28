/* fetches the photos Yajing adds on this website and keeps them on the device */
const API='https://script.google.com/macros/s/AKfycbxfcqgAcwUpOd8TXi80cyBOzqY7xI4fredcpkrIUz0smIaJiSLZhgyF-rCnnVpvdP2Y/exec';
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const m=new URL(e.request.url).pathname.match(/\/photos\/(g_[\w-]+)\.jpg$/);if(m&&e.request.method==='GET')e.respondWith(photo(m[1]))});
async function photo(id){const c=await caches.open('yw-photos'),k='photos/'+id+'.jpg',old=await c.match(k);if(old)return old;
 try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify({a:'photo',id})})).json();if(!r.data)return new Response('',{status:404});const s=atob(r.data),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const p=new Response(u,{headers:{'content-type':'image/jpeg'}});await c.put(k,p.clone());return p}catch{return new Response('',{status:503})}}
