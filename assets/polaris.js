/* Utilitaires communs de la Station Polaris */
const PL = {
  enc: s => new TextEncoder().encode(s),
  async sha256hex(s){const b=await crypto.subtle.digest('SHA-256',PL.enc(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')},
  async unlock(b64,key){const k=new Uint8Array(await crypto.subtle.digest('SHA-256',PL.enc(key)));const d=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));return new TextDecoder().decode(d.map((b,i)=>b^k[i%32]))},
  getCookie(n){try{return document.cookie.split('; ').find(c=>c.startsWith(n+'='))?.split('=')[1]}catch(e){return undefined}},
  setCookie(n,v){try{document.cookie=n+'='+v+'; path=/; SameSite=Lax'}catch(e){}},
  esc: s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  ls:{get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}}
};
