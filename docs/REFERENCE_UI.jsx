import { useState } from "react";

const T = {
  white: "#FFFFFF", g50: "#F7F9FA", g100: "#EFF3F4", g200: "#E1E8ED",
  g300: "#CFD9DE", g400: "#AAB8C2", g500: "#6E767D", g600: "#536471",
  g900: "#0F1419", b50: "#E8F5FD", b400: "#1D9BF0", b500: "#1A8CD8",
  gn50: "#E6F9ED", gn400: "#00BA7C", gn700: "#006A46",
  r50: "#FDE8EC", r400: "#F91880", r700: "#9A0C35",
  o50: "#FFF3E0", o500: "#FF9800", o700: "#F57C00",
  p50: "#F3E8FD", p400: "#A855F7", p700: "#6B21A8",
};

const Icon = {
  Home: ({s=24,f}) => <svg width={s} height={s} viewBox="0 0 24 24" fill={f?"currentColor":"none"} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>{!f&&<polyline points="9 22 9 12 15 12 15 22"/>}</svg>,
  Search: ({s=24}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
  Bell: ({s=24}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  Bookmark: ({s=24}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>,
  User: ({s=24}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Heart: ({s=18}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  ThumbDown: ({s=18}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>,
  Share: ({s=18}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>,
  More: ({s=18}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/><circle cx="5" cy="12" r="1.3"/></svg>,
  Check: ({s=14}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  Receipt: ({s=14}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 8h8M8 12h8"/></svg>,
  File: ({s=14}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
};

function Av({name, sz=40}) {
  const c = ["#1D9BF0","#A855F7","#00BA7C","#FF9800","#F91880"];
  const h = name.split("").reduce((a,b) => a + b.charCodeAt(0), 0);
  const bg = c[h % c.length];
  const ini = name.split(" ").map(n=>n[0]).slice(0,2).join("").toUpperCase();
  return <div style={{width:sz,height:sz,borderRadius:"50%",background:`linear-gradient(135deg, ${bg}dd, ${bg})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:sz*0.36,fontWeight:700,color:"#fff",flexShrink:0,letterSpacing:"-0.02em"}}>{ini}</div>;
}

function Badge({children, v="default", dot}) {
  const m = {voto:[T.p50,T.p700],gasto:[T.o50,T.o700],projeto:[T.b50,T.b400],success:[T.gn50,T.gn700],error:[T.r50,T.r700],default:[T.g100,T.g600]};
  const [bg,fg] = m[v]||m.default;
  return <span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"2px 10px",borderRadius:9999,backgroundColor:bg,color:fg,fontSize:12,fontWeight:600,lineHeight:1.4,whiteSpace:"nowrap"}}>{dot&&<span style={{width:6,height:6,borderRadius:"50%",backgroundColor:fg}}/>}{children}</span>;
}

function RxBtn({icon, count, hBg, hFg}) {
  const [h,setH] = useState(false);
  return <button onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{display:"inline-flex",alignItems:"center",gap:6,padding:"6px 10px",borderRadius:9999,border:"none",background:h?(hBg||"rgba(29,155,240,0.08)"):"transparent",color:h?(hFg||T.b400):T.g500,cursor:"pointer",fontSize:13,transition:"all 120ms",lineHeight:1}}>{icon}{count>0&&<span>{count>=1000?(count/1000).toFixed(1)+"K":count}</span>}</button>;
}

function PostCard({d}) {
  const [h,setH] = useState(false);
  const cats = {
    voto:{icon:<Icon.Check s={13}/>,label:"Votação",v:"voto",c:T.p400},
    gasto:{icon:<Icon.Receipt s={13}/>,label:"Gasto Público",v:"gasto",c:T.o500},
    projeto:{icon:<Icon.File s={13}/>,label:"Projeto de Lei",v:"projeto",c:T.b400},
  };
  const cat = cats[d.type];
  return (
    <article onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{padding:"12px 16px",borderBottom:`1px solid ${T.g100}`,backgroundColor:h?"rgba(0,0,0,0.015)":"transparent",transition:"background-color 100ms",cursor:"pointer"}}>
      <div style={{display:"flex",gap:12}}>
        <Av name={d.name} sz={40}/>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"baseline",gap:4,flexWrap:"wrap",lineHeight:1.3}}>
            <span style={{fontWeight:700,fontSize:15,color:T.g900}}>{d.name}</span>
            <span style={{fontSize:13,color:T.g500}}>@{d.slug}</span>
            <span style={{color:T.g400,fontSize:13}}>·</span>
            <span style={{fontSize:13,color:T.g500}}>{d.party}–{d.uf}</span>
            <span style={{color:T.g400,fontSize:13}}>·</span>
            <span style={{fontSize:13,color:T.g500}}>{d.time}</span>
          </div>
          <p style={{fontSize:15,lineHeight:1.5,color:T.g900,margin:"6px 0 10px"}}>{d.title}</p>
          
          {/* FactBox */}
          <div style={{border:`1px solid ${T.g100}`,borderRadius:16,overflow:"hidden"}}>
            <div style={{padding:"10px 14px",display:"flex",alignItems:"center",gap:8,backgroundColor:T.g50,borderBottom:`1px solid ${T.g100}`}}>
              <span style={{width:24,height:24,borderRadius:"50%",display:"inline-flex",alignItems:"center",justifyContent:"center",color:cat.c,backgroundColor:cat.c+"14"}}>{cat.icon}</span>
              <Badge v={cat.v}>{cat.label}</Badge>
              {d.result&&<Badge v={d.result==="Aprovado"?"success":"error"} dot>{d.result}</Badge>}
            </div>
            <div style={{padding:"12px 14px"}}>
              <p style={{fontSize:14,color:T.g600,lineHeight:1.55,margin:0}}>{d.summary}</p>
              {d.votes&&(
                <div style={{marginTop:12}}>
                  <div style={{display:"flex",gap:16,fontSize:12,fontWeight:600,marginBottom:6}}>
                    <span style={{color:T.gn700}}>SIM {d.votes.s}</span>
                    <span style={{color:T.r700}}>NÃO {d.votes.n}</span>
                    <span style={{color:T.g500}}>ABS {d.votes.a}</span>
                  </div>
                  <div style={{height:8,borderRadius:99,overflow:"hidden",display:"flex",gap:2}}>
                    <div style={{width:`${(d.votes.s/(d.votes.s+d.votes.n+d.votes.a))*100}%`,background:`linear-gradient(90deg, ${T.gn400}, #34d399)`,borderRadius:99,transition:"width 500ms"}}/>
                    <div style={{width:`${(d.votes.n/(d.votes.s+d.votes.n+d.votes.a))*100}%`,background:`linear-gradient(90deg, ${T.r400}, #f472b6)`,borderRadius:99,transition:"width 500ms"}}/>
                    <div style={{flex:1,backgroundColor:T.g100,borderRadius:99}}/>
                  </div>
                </div>
              )}
              {d.val&&(
                <div style={{marginTop:12,padding:"10px 14px",borderRadius:12,backgroundColor:T.g50,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:13,color:T.g500}}>{d.valLabel}</span>
                  <span style={{fontSize:16,fontWeight:700,color:d.valColor||T.g900,letterSpacing:"-0.01em"}}>{d.val}</span>
                </div>
              )}
            </div>
            <div style={{padding:"6px 14px 10px",fontSize:12,color:T.g400}}>Fonte: {d.source}</div>
          </div>

          <div style={{display:"flex",gap:0,marginTop:6,marginLeft:-10}}>
            <RxBtn icon={<Icon.Heart s={17}/>} count={d.likes} hBg="rgba(249,24,128,0.08)" hFg={T.r400}/>
            <RxBtn icon={<Icon.ThumbDown s={17}/>} count={d.dislikes} hBg="rgba(29,155,240,0.08)" hFg={T.b400}/>
            <RxBtn icon={<Icon.Bookmark s={17}/>} count={0}/>
            <RxBtn icon={<Icon.Share s={17}/>} count={0} hBg="rgba(0,186,124,0.08)" hFg={T.gn400}/>
          </div>
        </div>
      </div>
    </article>
  );
}

function NavItem({icon, label, active, onClick}) {
  const [h,setH] = useState(false);
  return <button onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{display:"flex",alignItems:"center",gap:20,padding:"12px 14px",borderRadius:9999,border:"none",background:h?"rgba(15,20,25,0.05)":"transparent",cursor:"pointer",transition:"background-color 120ms",fontSize:20,fontWeight:active?700:400,color:T.g900,width:"fit-content",lineHeight:1}}>
    <span style={{color:active?T.b400:T.g900,display:"flex"}}>{icon}</span>
    <span style={{letterSpacing:"-0.01em"}}>{label}</span>
  </button>;
}

function FeedTab({label, active, onClick}) {
  const [h,setH] = useState(false);
  return <button onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{flex:1,padding:"16px 0",border:"none",background:h&&!active?"rgba(0,0,0,0.03)":"transparent",fontSize:15,fontWeight:active?700:500,color:active?T.g900:T.g500,cursor:"pointer",position:"relative",transition:"background-color 120ms"}}>
    {label}
    {active&&<span style={{position:"absolute",bottom:0,left:"50%",transform:"translateX(-50%)",width:56,height:4,borderRadius:99,backgroundColor:T.b400}}/>}
  </button>;
}

function TrendItem({rank, topic, count}) {
  const [h,setH] = useState(false);
  return <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{padding:"12px 16px",backgroundColor:h?"rgba(0,0,0,0.03)":"transparent",cursor:"pointer",transition:"background-color 100ms"}}>
    <div style={{fontSize:13,color:T.g500}}>{rank} · Congresso Nacional</div>
    <div style={{fontSize:15,fontWeight:700,color:T.g900,lineHeight:1.35,marginTop:2}}>{topic}</div>
    <div style={{fontSize:13,color:T.g500,marginTop:2}}>{count} publicações</div>
  </div>;
}

function FollowCard({name, party, uf, role}) {
  const [h,setH] = useState(false);
  return <div style={{padding:"12px 16px",display:"flex",alignItems:"center",gap:12}}>
    <Av name={name} sz={40}/>
    <div style={{flex:1,minWidth:0}}>
      <div style={{fontWeight:700,fontSize:15,color:T.g900,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{name}</div>
      <div style={{fontSize:13,color:T.g500}}>{party} · {uf} · {role}</div>
    </div>
    <button onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{padding:"8px 20px",borderRadius:9999,border:"none",backgroundColor:T.g900,color:T.white,fontSize:14,fontWeight:700,cursor:"pointer",transition:"opacity 120ms",opacity:h?0.8:1,whiteSpace:"nowrap"}}>Seguir</button>
  </div>;
}

export default function Politrack() {
  const [nav, setNav] = useState("feed");
  const [tab, setTab] = useState("tudo");

  const posts = [
    {name:"Nikolas Ferreira",slug:"nikolas.ferreira",party:"PL",uf:"MG",time:"2h",type:"voto",title:"Votou SIM na PEC 65/2023 — Autonomia do Banco Central",summary:"Deputado votou favoravelmente à PEC que transforma o Banco Central em empresa pública de natureza especial, conferindo autonomia financeira e orçamentária à instituição.",result:"Aprovado",votes:{s:344,n:89,a:12},source:"Câmara dos Deputados",likes:1243,dislikes:89},
    {name:"Tabata Amaral",slug:"tabata.amaral",party:"PSB",uf:"SP",time:"5h",type:"gasto",title:"Registrou gasto de R$ 4.280,00 em divulgação de atividade parlamentar",summary:"Despesa com cota parlamentar (CEAP) referente a serviços gráficos para divulgação de atividade em São Paulo.",val:"R$ 4.280,00",valLabel:"Valor da despesa",valColor:T.o500,source:"CEAP — Câmara dos Deputados",likes:56,dislikes:234},
    {name:"Guilherme Boulos",slug:"guilherme.boulos",party:"PSOL",uf:"SP",time:"8h",type:"projeto",title:"Apresentou PL 4521/2025 — Regulamentação do Trabalho por Aplicativo",summary:"Projeto estabelece direitos mínimos para motoristas e entregadores de plataformas digitais, incluindo remuneração mínima por hora e cobertura previdenciária obrigatória.",val:"Tramitando",valLabel:"Situação",source:"Câmara dos Deputados",likes:892,dislikes:341},
    {name:"Erika Hilton",slug:"erika.hilton",party:"PSOL",uf:"SP",time:"12h",type:"voto",title:"Votou NÃO na PEC 6/2025 — Redução da Maioridade Penal",summary:"Deputada votou contrariamente à proposta que reduz a maioridade penal de 18 para 16 anos para crimes hediondos.",result:"Rejeitado",votes:{s:198,n:267,a:8},source:"Câmara dos Deputados",likes:2100,dislikes:450},
  ];

  return (
    <div style={{fontFamily:"'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",backgroundColor:T.white,minHeight:"100vh",color:T.g900,WebkitFontSmoothing:"antialiased",fontSize:15,lineHeight:1.5}}>
      
      {/* SIDEBAR */}
      <nav style={{position:"fixed",left:0,top:0,bottom:0,width:275,borderRight:`1px solid ${T.g100}`,backgroundColor:T.white,display:"flex",flexDirection:"column",padding:"8px 12px",zIndex:20,overflowY:"auto"}}>
        <div style={{padding:"12px 14px 24px"}}>
          <span style={{fontSize:26,fontWeight:800,color:T.b400,letterSpacing:"-0.04em"}}>Politrack</span>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:4}}>
          <NavItem icon={<Icon.Home s={26} f={nav==="feed"}/>} label="Feed" active={nav==="feed"} onClick={()=>setNav("feed")}/>
          <NavItem icon={<Icon.Search s={26}/>} label="Explorar" active={nav==="explorar"} onClick={()=>setNav("explorar")}/>
          <NavItem icon={<Icon.Bell s={26}/>} label="Notificações" active={nav==="notificacoes"} onClick={()=>setNav("notificacoes")}/>
          <NavItem icon={<Icon.Bookmark s={26}/>} label="Salvos" active={nav==="salvos"} onClick={()=>setNav("salvos")}/>
          <NavItem icon={<Icon.User s={26}/>} label="Conta" active={nav==="conta"} onClick={()=>setNav("conta")}/>
        </div>
        <div style={{marginTop:"auto"}}>
          <div style={{padding:"12px 14px",borderRadius:9999,display:"flex",alignItems:"center",gap:12,cursor:"pointer",transition:"background-color 120ms"}} onMouseEnter={e=>e.currentTarget.style.backgroundColor="rgba(0,0,0,0.04)"} onMouseLeave={e=>e.currentTarget.style.backgroundColor="transparent"}>
            <Av name="Doug Santos" sz={40}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:15}}>Doug Santos</div>
              <div style={{fontSize:13,color:T.g500}}>@doug.santos</div>
            </div>
            <Icon.More s={18}/>
          </div>
        </div>
      </nav>

      {/* CENTER */}
      <main style={{marginLeft:275,marginRight:350,borderRight:`1px solid ${T.g100}`,minHeight:"100vh"}}>
        <div style={{position:"sticky",top:0,zIndex:10,backgroundColor:"rgba(255,255,255,0.85)",backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)"}}>
          <div style={{padding:"14px 16px 0"}}>
            <h1 style={{fontSize:20,fontWeight:800,margin:0,letterSpacing:"-0.02em"}}>Feed</h1>
          </div>
          <div style={{display:"flex",borderBottom:`1px solid ${T.g100}`,marginTop:4}}>
            <FeedTab label="Tudo" active={tab==="tudo"} onClick={()=>setTab("tudo")}/>
            <FeedTab label="Seguindo" active={tab==="seguindo"} onClick={()=>setTab("seguindo")}/>
            <FeedTab label="Notícias" active={tab==="noticias"} onClick={()=>setTab("noticias")}/>
          </div>
        </div>
        {posts.map((p,i)=><PostCard key={i} d={p}/>)}
        <div style={{padding:32,textAlign:"center"}}>
          <div style={{width:28,height:28,border:`3px solid ${T.g100}`,borderTopColor:T.b400,borderRadius:"50%",margin:"0 auto",animation:"spin 0.8s linear infinite"}}/>
        </div>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </main>

      {/* ASIDE */}
      <aside style={{position:"fixed",right:0,top:0,bottom:0,width:350,padding:"8px 24px",overflowY:"auto",backgroundColor:T.white,zIndex:20}}>
        <div style={{display:"flex",alignItems:"center",gap:12,backgroundColor:T.g50,borderRadius:9999,padding:"12px 16px",marginTop:8,marginBottom:20}} tabIndex={0} onFocus={e=>{e.currentTarget.style.backgroundColor=T.white;e.currentTarget.style.boxShadow=`0 0 0 2px ${T.b400}`;}} onBlur={e=>{e.currentTarget.style.backgroundColor=T.g50;e.currentTarget.style.boxShadow="none";}}>
          <span style={{color:T.g500,display:"flex"}}><Icon.Search s={20}/></span>
          <span style={{color:T.g400,fontSize:15}}>Buscar parlamentares, partidos...</span>
        </div>

        <div style={{borderRadius:16,border:`1px solid ${T.g100}`,overflow:"hidden",marginBottom:16}}>
          <div style={{padding:"14px 16px"}}><h2 style={{fontSize:20,fontWeight:800,margin:0,letterSpacing:"-0.02em"}}>Tendências</h2></div>
          <TrendItem rank="1" topic="PEC 65/2023 — Autonomia do BC" count="2.847"/>
          <TrendItem rank="2" topic="Reforma Tributária — Regulamentação" count="1.523"/>
          <TrendItem rank="3" topic="Cota Parlamentar — Gastos Nov/2025" count="986"/>
          <TrendItem rank="4" topic="Marco da IA — Votação em Plenário" count="741"/>
          <TrendItem rank="5" topic="CPMI das Bets — Relatório Final" count="634"/>
          <div style={{padding:"14px 16px"}}><span style={{color:T.b400,fontSize:15,cursor:"pointer",fontWeight:500}}>Ver todas as 50 tendências</span></div>
        </div>

        <div style={{borderRadius:16,border:`1px solid ${T.g100}`,overflow:"hidden"}}>
          <div style={{padding:"14px 16px"}}><h2 style={{fontSize:20,fontWeight:800,margin:0,letterSpacing:"-0.02em"}}>Quem seguir</h2></div>
          <FollowCard name="Marcel van Hattem" party="NOVO" uf="RS" role="Deputado"/>
          <FollowCard name="Simone Tebet" party="MDB" uf="MS" role="Senadora"/>
          <FollowCard name="Randolfe Rodrigues" party="PT" uf="AP" role="Senador"/>
          <div style={{padding:"14px 16px"}}><span style={{color:T.b400,fontSize:15,cursor:"pointer",fontWeight:500}}>Ver mais sugestões</span></div>
        </div>

        <div style={{padding:"16px 4px",fontSize:12,color:T.g400,lineHeight:2}}>
          Termos · Privacidade · Sobre · Acessibilidade<br/>© 2026 Politrack
        </div>
      </aside>
    </div>
  );
}
