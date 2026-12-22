const categories = [
  ["ryo","月云了"],
  ["pair","月云了和宇都木士郎"],
  ["manager","宇都木士郎和 ŹOOĻ"],
  ["zool","ŹOOĻ"],
  ["momo","momo？"]
];
// Keep empty until release. Each script needs a unique id, group, optional title and lines of [speaker, text].
const scripts = [];

const colors = {
  "月云了":"#65269d", "宇都木士郎":"#275491", "亥清悠":"#00685a",
  "狗丸透真":"#a72b48", "枣巳波":"#8a5000", "御堂虎於":"#604435", "百":"#b20b70"
};

const titles=new Map(categories);
const dice='<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01" stroke-width="3"/>';
const list='<path d="M9 6h12M9 12h12M9 18h12M3 6h.4M3 12h.4M3 18h.4"/>';
const restart='<path d="M3 11a9 9 0 1 1 2.6 7.2M3 4v7h7"/>';
const tick='<path d="m5 12 4.5 4.5L19 7"/>';
const arrow='<path d="m9 5 7 7-7 7"/>';
function icon(paths) {
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("aria-hidden","true");
  svg.setAttribute("viewBox","0 0 24 24");
  svg.innerHTML=paths;
  return svg;
}
let resetting=false;

export function showRecital({el,render,remember}){
  const area=document.querySelector("#recital");
  const heading=document.querySelector("#recital-title");
  const view=location.hash.split("/")[1];
  const requested=scripts.find(s=>s.id===location.hash.split("/")[2]);
  if((view==="read"&&!requested)||(view==="list"&&!scripts.length)){
    history.replaceState({groups:history.state?.groups||[]},"","#draw");
    return showRecital({el,render,remember});
  }
  const state=history.state||{};
  if(resetting&&location.hash==="#draw"){
    remember({groups:[],y:0});
    resetting=false;
  }
  let selected=categories.map(([key])=>key).filter(key=>history.state?.groups?.includes(key));
  const pool=()=>scripts.filter(s=>!selected.length||selected.includes(s.group));
  const button=(text,cls,handler,art)=>{
    const b=el("button",cls,text);
    b.type="button";
    if(art)b.prepend(icon(art));
    b.onclick=handler;
    return b;
  };
  const open=(suffix)=>{
    remember({y:scrollY});
    history.pushState({from:location.hash,groups:selected,roundDepth:(state.roundDepth||0)+1},"","#draw/"+suffix);
    render();
  };
  function startOver(){
    if(state.roundDepth&&state.from?.startsWith("#draw")){
      resetting=true;
      history.go(-state.roundDepth);
    }else{
      history.replaceState({},"","#draw");
      render();
    }
  }
  function drawFrom(choices){
    const script=choices[Math.floor(Math.random()*choices.length)];
    if(script)open("read/"+script.id);
  }
  function random(){
    if(selected.length<2)return drawFrom(pool());
    const dialog=el("dialog","recital-dialog");
    dialog.setAttribute("aria-labelledby","pick-group-title");
    const title=el("h3","","从哪一类抽取？");
    title.id="pick-group-title";
    dialog.append(title);
    for(const key of selected){
      const choices=scripts.filter(s=>s.group===key);
      if(choices.length)dialog.append(button(titles.get(key),"choose-one",()=>{
        dialog.close();
        drawFrom(choices);
      }));
    }
    dialog.append(button("取消","cancel-draw",()=>dialog.close()));
    dialog.onclose=()=>dialog.remove();
    area.append(dialog);
    dialog.showModal();
  }
  function scope(){
    heading.textContent="念台词小游戏";
    const head=el("div","recital-head");
    const scopeTitle=el("h3","","想读谁的台词？");
    const choices=el("div","recital-choices");
    choices.setAttribute("role","group");
    choices.setAttribute("aria-label","台词类别，可多选");
    const count=el("small","recital-count");
    count.id="recital-status";
    count.setAttribute("role","status");
    const clear=button("清空选择","recital-clear",()=>{
      selected=[];
      update();
      choices.firstElementChild?.focus({preventScroll:true});
    });
    head.append(scopeTitle,clear);
    for(const [key,name] of categories){
      const b=button(name,"recital-option",()=>{
        selected=selected.includes(key)?selected.filter(k=>k!==key):[...selected,key];
        update();
      });
      b.dataset.group=key;
      const check=el("span","recital-check");
      check.append(icon(tick));
      b.append(check);
      choices.append(b);
    }
    const actions=el("div","recital-actions");
    const pick=button("随机抽取","action",random,dice);
    const browse=button("自选台词","recital-manual",()=>open("list"),list);
    for(const b of [pick,browse])b.setAttribute("aria-describedby","recital-status");
    actions.append(pick,browse);
    function update(){
      remember({groups:selected});
      for(const b of choices.children){
        b.setAttribute("aria-pressed",String(selected.includes(b.dataset.group)));
      }
      const total=pool().length;
      clear.hidden=!selected.length;
      const range=selected.length?"已选 "+selected.length+" 类":"全部台词";
      count.textContent=total?range+" · "+total+" 段":(selected.length?range+" · ":"")+"台词准备中，暂未开放";
      pick.disabled=browse.disabled=!total;
    }
    update();
    area.append(head,el("p","recital-guide","不选类别就从全部台词里挑。\n随机抽取可选一类，自选台词可选多类。"),choices,count,actions);
  }
  function manual(){
    heading.textContent="自选台词";
    const choices=pool();
    area.append(el("p","recital-guide",(selected.length?"已选 "+selected.length+" 类":"全部台词")+" · "+choices.length+" 段"));
    for(const [key,name] of categories){
      const entries=choices.filter(s=>s.group===key);
      if(!entries.length)continue;
      area.append(el("h3","recital-group",name));
      for(const s of entries){
        const b=button("","recital-script",()=>open("read/"+s.id));
        const lead=el("span");
        if(s.title)lead.append(el("strong","",s.title));
        const [actor,line]=s.lines[0];
        lead.append(el("span","recital-teaser",actor+"　"+line));
        b.append(lead,icon(arrow));
        area.append(b);
      }
    }
    if(!choices.length)area.append(el("p","","这个范围的台词还在准备中"),button("重新开始","recital-restart",startOver,restart));
  }
  function readScript(script){
    heading.textContent=script.title||"台本";
    const names=[...new Set(script.lines.map(([who])=>who))];
    const scriptBody=el("article","recital-paper");
    scriptBody.setAttribute("aria-label","台本");
    const caption=el("div","recital-caption");
    caption.append(el("strong","",titles.get(script.group)),el("span","",script.lines.length+" 句"));
    scriptBody.append(caption);
    const turns=el("ol","recital-turns");
    for(const [speaker,line] of script.lines){
      const turn=el("li");
      const ink=colors[speaker]||"hsl("+((names.indexOf(speaker)*137+195)%360)+" 65% 30%)";
      turn.style.setProperty("--speaker",ink);
      turn.append(el("strong","recital-speaker",speaker),el("p","",line));
      turns.append(turn);
    }
    scriptBody.append(turns);
    area.append(scriptBody,button("重新开始","recital-restart",startOver,restart));
  }
  area.replaceChildren();
  if(view==="read"&&requested)readScript(requested);
  else if(view==="list")manual();
  else scope();
  document.title=heading.textContent+" · 叁U23 · CP33";
  window.scrollTo(0,history.state?.y||0);
  heading.focus({preventScroll:true});
}

