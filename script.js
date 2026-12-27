const $=id=>document.getElementById(id);
if($("moodForm")){
 const key="jieyou_moods_v1"; let records=[];
 try{records=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(records))records=[];}catch(e){records=[];}
 function save(){try{localStorage.setItem(key,JSON.stringify(records));return true;}catch(e){alert("瀏覽器無法儲存，請檢查儲存空間設定。");return false;}}
 function render(){const area=$("entries");area.replaceChildren();if(!records.length){area.textContent="目前還沒有心情紀錄。";return;}records.forEach((r,i)=>{const box=document.createElement("article");box.className="entry";const title=document.createElement("strong");title.textContent=r.feeling+" · "+r.date;const content=document.createElement("p");content.textContent=r.text;const del=document.createElement("button");del.textContent="刪除";del.onclick=()=>{if(confirm("確定刪除這筆紀錄？")){records.splice(i,1);save();render();}};box.append(title,content,del);area.append(box);});}
 $("entry").addEventListener("input",()=>$("count").textContent=$("entry").value.length+" / 1000");
 $("moodForm").addEventListener("submit",e=>{e.preventDefault();const text=$("entry").value.trim();if(!text){alert("請先輸入想說的話。");return;}records.unshift({feeling:$("feeling").value,text,date:new Date().toLocaleString("zh-TW")});if(!save()){records.shift();return;}$("entry").value="";$("count").textContent="0 / 1000";render();});render();
}
if($("target")){
 let hits=0;const messages=["煩惱退散！","壓力 -1！","不開心飛走了！","再接再厲！","今天也辛苦了！"];
 $("target").addEventListener("click",()=>{hits++;$("hits").textContent=hits;$("effect").textContent=messages[(hits-1)%messages.length];const t=$("target");t.classList.remove("shake");void t.offsetWidth;t.classList.add("shake");});
 $("reset").addEventListener("click",()=>{hits=0;$("hits").textContent=0;$("effect").textContent="準備好了嗎？";});
}