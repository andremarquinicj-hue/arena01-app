import { useState, useEffect } from "react";
import crestUrl from "./assets/crest.png";
import fullUrl from "./assets/full.png";

// =====================================================================
//  ARENA 01 — App v1
//  Módulos: Núcleo (alunos/aulas/quadras/planos) · Bar (PDV/cozinha/estoque)
//           Social · Replay (integração central de câmeras)
//  Login: matrícula + senha (padrão arena01) · admin reseta senha
//  Persistência: localStorage (próxima fase: Firebase + Asaas + central)
// =====================================================================

const CREST = crestUrl;
const FULL = fullUrl;
const DB_KEY = "arena01_db_v1";

/* ------------------------------- estilos ------------------------------ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Mono:wght@700&display=swap');
.a01 *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;font-family:inherit;}
.a01{--preto:#0A0B0A;--p2:#121512;--p3:#191D17;--verde:#0FA23B;--verdeC:#2BD05A;--verdeE:#00671F;--amarelo:#F2DE00;--linha:#262B21;--ink:#fff;--ink2:#98A096;--ink3:#6B7268;
 font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:var(--ink);min-height:100vh;display:flex;flex-direction:column;align-items:center;
 padding:20px 14px 40px;background:radial-gradient(130% 70% at 50% -10%,#0d1f12 0%,#0A0B0A 52%);}
.a01 .mono{font-family:'Space Mono';} .a01 h1,.a01 h2,.a01 h3{font-family:'Outfit';letter-spacing:-.015em;}
.a01 .topnote{font-size:12px;color:var(--ink2);text-align:center;max-width:820px;margin-bottom:14px;line-height:1.5;}
.a01 .topnote b{color:var(--amarelo);} .a01 .topnote .rst{color:var(--ink3);cursor:pointer;text-decoration:underline;}
.a01 .btn{border:none;cursor:pointer;font-family:'Outfit';font-weight:700;font-size:13px;color:#fff;background:var(--verde);padding:11px 16px;border-radius:12px;transition:.15s;}
.a01 .btn:active{transform:translateY(1px);} .a01 .btn.amar{background:var(--amarelo);color:#0A0B0A;}
.a01 .btn.ghost{background:transparent;border:1px solid var(--linha);color:var(--ink2);} .a01 .btn.red{background:#3a1206;color:#ff8a4a;border:1px solid #5a2410;}
.a01 .btn.sm{padding:8px 12px;font-size:12px;border-radius:10px;} .a01 .btn.xs{padding:6px 10px;font-size:11px;border-radius:9px;}
.a01 .btn.full{width:100%;display:flex;justify-content:center;padding:14px;border-radius:14px;font-size:14px;}
.a01 input,.a01 select,.a01 textarea{width:100%;background:var(--p2);border:1.5px solid var(--linha);color:var(--ink);border-radius:12px;padding:12px 13px;font-size:14px;outline:none;}
.a01 input:focus,.a01 select:focus,.a01 textarea:focus{border-color:var(--verde);}
.a01 label{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2);margin-bottom:6px;display:block;}
.a01 .field{margin-bottom:13px;}
.a01 .pill{font-size:10px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;padding:3px 8px;border-radius:6px;white-space:nowrap;}
.a01 .pill.ok{background:#0e2a16;color:var(--verdeC);}.a01 .pill.warn{background:#2a2706;color:var(--amarelo);}.a01 .pill.bad{background:#2a1206;color:#ff8a4a;}.a01 .pill.info{background:#101c2a;color:#6db3ff;}
.a01 .ava{border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Outfit';font-weight:800;flex-shrink:0;color:#fff;}

/* phone */
.a01 .phone{width:392px;max-width:100%;height:792px;background:var(--preto);border-radius:46px;position:relative;overflow:hidden;display:flex;flex-direction:column;
 box-shadow:0 50px 90px -34px rgba(0,0,0,.8),0 0 0 10px #16190F,0 0 0 12px #2c3320;}
.a01 .notch{position:absolute;top:0;left:50%;transform:translateX(-50%);width:126px;height:23px;background:#16190F;border-radius:0 0 15px 15px;z-index:60;}
.a01 .screen{flex:1;overflow-y:auto;}.a01 .screen::-webkit-scrollbar{display:none;}
.a01 .brand{display:flex;align-items:center;gap:10px;padding:40px 18px 10px;}
.a01 .brand img{height:38px;filter:drop-shadow(0 4px 10px rgba(15,162,59,.35));}
.a01 .brand .wm{font-family:'Outfit';font-weight:800;font-size:16px;}.a01 .brand .wm b{color:var(--amarelo);}
.a01 .brand .sub{font-size:9px;letter-spacing:.22em;color:var(--verde);font-weight:700;}
.a01 .brand .geo{margin-left:auto;font-size:11.5px;color:var(--ink2);font-weight:600;cursor:pointer;}
.a01 .pad{padding:12px 18px;} .a01 .eye{font-size:11px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:var(--verdeC);}
.a01 .h1{font-family:'Outfit';font-weight:800;font-size:23px;line-height:1.06;margin-top:5px;}
.a01 .sec{display:flex;align-items:center;margin:12px 0 9px;}.a01 .sec h2{font-size:15px;}.a01 .sec .lk{margin-left:auto;font-size:12px;font-weight:700;color:var(--amarelo);cursor:pointer;}
.a01 .card{background:var(--p2);border:1px solid var(--linha);border-radius:18px;}
.a01 .row{display:flex;align-items:center;gap:12px;padding:13px 14px;margin:0 18px 10px;}
.a01 .micon{width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;}
.a01 .nm{font-family:'Outfit';font-weight:700;font-size:14px;}.a01 .mt{font-size:11.5px;color:var(--ink2);margin-top:1px;}
.a01 .qa{display:flex;gap:10px;padding:4px 18px;}
.a01 .qbtn{flex:1;border:1px solid var(--linha);background:var(--p2);border-radius:16px;padding:13px;cursor:pointer;}
.a01 .qbtn:active{transform:scale(.98);}.a01 .qbtn .ic{width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:17px;margin-bottom:8px;}
.a01 .qbtn .t{font-family:'Outfit';font-weight:700;font-size:13.5px;}.a01 .qbtn .s{font-size:10.5px;color:var(--ink2);margin-top:2px;}
.a01 .chips{display:flex;gap:8px;flex-wrap:wrap;padding:0 18px;}
.a01 .chip{font-size:13px;font-weight:700;font-family:'Outfit';padding:9px 14px;border-radius:11px;border:1.5px solid var(--linha);background:var(--p2);color:var(--ink2);cursor:pointer;transition:.15s;}
.a01 .chip.on{border-color:var(--verde);background:#0c160e;color:var(--verdeC);}
.a01 .nav{margin:0 12px 12px;background:var(--p2);border:1px solid var(--linha);border-radius:20px;display:flex;padding:6px;}
.a01 .nav button{flex:1;border:none;background:transparent;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:9px;font-weight:600;color:var(--ink3);padding:7px 0;border-radius:14px;}
.a01 .nav button .ni{font-size:16px;}.a01 .nav button.on{color:#fff;background:var(--verde);}
.a01 .subtabs{display:flex;gap:6px;background:#15180F;padding:4px;border-radius:12px;margin:4px 18px 12px;}
.a01 .subtabs button{flex:1;border:none;background:transparent;color:var(--ink2);font-family:'Outfit';font-weight:700;font-size:12.5px;padding:9px;border-radius:9px;cursor:pointer;}
.a01 .subtabs button.on{background:var(--verde);color:#fff;}
.a01 .banner{margin:8px 18px 4px;background:#1a1804;border:1px solid #3a3a14;border-radius:14px;padding:11px 13px;font-size:12px;color:var(--amarelo);display:flex;gap:9px;align-items:center;}

/* auth */
.a01 .auth{width:392px;max-width:100%;background:var(--p2);border:1px solid var(--linha);border-radius:28px;padding:26px 22px;text-align:center;}
.a01 .auth img.full{height:118px;margin:0 auto 4px;}
.a01 .auth .lft{text-align:left;}
.a01 .auth .demo{margin-top:14px;padding-top:13px;border-top:1px solid var(--linha);font-size:11.5px;color:var(--ink3);line-height:1.7;text-align:left;}
.a01 .auth .demo b{color:var(--ink2);}

/* modal */
.a01 .ovl{position:fixed;inset:0;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;z-index:200;padding:16px;}
.a01 .modal{width:400px;max-width:100%;max-height:88vh;overflow-y:auto;background:var(--p3);border:1px solid var(--linha);border-radius:22px;padding:20px;}
.a01 .modal h3{font-size:17px;margin-bottom:4px;} .a01 .modal .ms{font-size:12px;color:var(--ink2);margin-bottom:14px;}
.a01 .payopt{display:flex;gap:9px;margin-bottom:13px;}
.a01 .payopt button{flex:1;border:1.5px solid var(--linha);background:var(--p2);color:var(--ink2);border-radius:12px;padding:12px;font-family:'Outfit';font-weight:700;font-size:13px;cursor:pointer;}
.a01 .payopt button.on{border-color:var(--verde);color:var(--verdeC);background:#0c160e;}
.a01 .qr{width:150px;height:150px;margin:6px auto 10px;background:repeating-conic-gradient(#fff 0 25%,#0A0B0A 0 50%) 0 0/22px 22px;border-radius:10px;border:6px solid #fff;}

/* desktop */
.a01 .desk{width:100%;max-width:1160px;height:730px;background:var(--preto);border:1px solid var(--linha);border-radius:20px;overflow:hidden;display:flex;box-shadow:0 50px 90px -40px rgba(0,0,0,.8);}
.a01 .side{width:210px;background:#0c0e0b;border-right:1px solid var(--linha);padding:16px 11px;flex-shrink:0;display:flex;flex-direction:column;}
.a01 .side .lg{display:flex;align-items:center;gap:9px;padding:6px 8px 14px;}
.a01 .side .lg img{height:32px;}.a01 .side .lg .wm{font-family:'Outfit';font-weight:800;font-size:14px;}.a01 .side .lg .wm b{color:var(--amarelo);}
.a01 .side nav button{width:100%;display:flex;align-items:center;gap:10px;border:none;background:transparent;color:var(--ink2);font-weight:600;font-size:13px;padding:10px 11px;border-radius:11px;cursor:pointer;text-align:left;margin-bottom:2px;}
.a01 .side nav button .ic{font-size:15px;width:18px;text-align:center;}
.a01 .side nav button.on{background:#13261a;color:var(--verdeC);}
.a01 .side .out{margin-top:auto;}
.a01 .main{flex:1;overflow-y:auto;padding:22px 24px;}.a01 .main::-webkit-scrollbar{width:8px;}.a01 .main::-webkit-scrollbar-thumb{background:#222;border-radius:4px;}
.a01 .mh{display:flex;align-items:flex-end;margin-bottom:18px;}.a01 .mh h2{font-size:23px;font-weight:800;}.a01 .mh .ms{font-size:12.5px;color:var(--ink2);margin-top:3px;}
.a01 .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px;}
.a01 .kpi{background:var(--p2);border:1px solid var(--linha);border-radius:16px;padding:14px;}
.a01 .kpi .l{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--ink2);}
.a01 .kpi .v{font-family:'Space Mono';font-size:25px;margin-top:7px;}.a01 .kpi .d{font-size:11px;margin-top:5px;color:var(--ink3);}
.a01 .panel{background:var(--p2);border:1px solid var(--linha);border-radius:18px;padding:17px;margin-bottom:15px;}
.a01 .panel h3{font-size:14.5px;margin-bottom:13px;display:flex;align-items:center;gap:8px;}.a01 .panel h3 .lk{margin-left:auto;font-size:12px;color:var(--amarelo);font-weight:700;}
.a01 table{width:100%;border-collapse:collapse;}
.a01 th{text-align:left;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink3);padding:0 9px 9px;border-bottom:1px solid var(--linha);}
.a01 td{padding:11px 9px;font-size:13px;border-bottom:1px solid #1a1e16;vertical-align:middle;}.a01 tr:last-child td{border-bottom:none;}
.a01 .formline{display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;}
.a01 .formline .field{margin-bottom:0;min-width:120px;}
.a01 .stepper{display:inline-flex;align-items:center;border:1px solid var(--linha);border-radius:9px;overflow:hidden;}
.a01 .stepper button{border:none;background:#15180F;color:var(--ink);width:29px;height:29px;cursor:pointer;font-size:15px;}
.a01 .stepper span{min-width:34px;text-align:center;font-family:'Space Mono';font-size:13px;}
.a01 .heat{display:grid;gap:5px;}
.a01 .heat .hcell{height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;}
.a01 .heat .hl{font-size:10px;color:var(--ink3);display:flex;align-items:center;}
.a01 .kgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:11px;}
.a01 .kcard{background:var(--p3);border:1px solid var(--linha);border-radius:14px;padding:13px;}
.a01 .kcard .kh{display:flex;align-items:center;margin-bottom:8px;}
.a01 .kcard .kn{font-family:'Space Mono';font-size:12px;color:var(--amarelo);}
.a01 .kcard ul{list-style:none;font-size:12.5px;color:var(--ink2);margin-bottom:10px;}
.a01 .kcard li{padding:2px 0;}
@media(max-width:920px){.a01 .desk{flex-direction:column;height:auto;}.a01 .side{width:100%;flex-direction:row;flex-wrap:wrap;border-right:none;border-bottom:1px solid var(--linha);}.a01 .side nav{display:flex;flex-wrap:wrap;}.a01 .kpis{grid-template-columns:1fr 1fr;}}
`;

/* ------------------------------ dados seed ---------------------------- */
const HORARIOS = ["17:00", "18:00", "19:00", "20:00", "21:00"];
const QUADRAS = ["Quadra 01", "Quadra 02", "Quadra 03", "Quadra 04", "Quadra 05", "Quadra 06", "Quadra 07"];
const MODS = ["Futevôlei", "Vôlei", "Beach Tennis"];

const seed = () => ({
  usuarios: [
    { mat: "ADM", nome: "Guilherme (Dono)", tipo: "admin", senha: "arena01", mustChange: false },
    { mat: "P001", nome: "Léo Santana", tipo: "professor", modalidade: "Futevôlei", ativo: true, senha: "arena01", mustChange: false },
    { mat: "P002", nome: "Bia Torres", tipo: "professor", modalidade: "Beach Tennis", ativo: false, senha: "arena01", mustChange: true },
    { mat: "G001", nome: "Rafa Garçom", tipo: "garcom", ativo: true, senha: "arena01", mustChange: false },
    { mat: "0042", nome: "André Marquini", tipo: "aluno", tel: "(16) 99999-0042", planoId: "p2", pag: "em_dia", senha: "arena01", mustChange: false },
    { mat: "0043", nome: "Carlos Rocha", tipo: "aluno", tel: "(16) 99999-0043", planoId: "p3", pag: "em_dia", senha: "arena01", mustChange: true },
    { mat: "0044", nome: "Ana Paula Lima", tipo: "aluno", tel: "(16) 99999-0044", planoId: "p2", pag: "vence", senha: "arena01", mustChange: true },
    { mat: "0045", nome: "Rodrigo Mendes", tipo: "aluno", tel: "(16) 99999-0045", planoId: "p3", pag: "atrasado", senha: "arena01", mustChange: true },
    { mat: "0046", nome: "Marina Gomes", tipo: "aluno", tel: "(16) 99999-0046", planoId: "p1", pag: "em_dia", senha: "arena01", mustChange: true },
  ],
  planos: [
    { id: "p1", freq: "1x/semana", valor: 260 },
    { id: "p2", freq: "2x/semana", valor: 480 },
    { id: "p3", freq: "3x/semana", valor: 650 },
    { id: "p4", freq: "4x/semana", valor: 800 },
    { id: "p5", freq: "5x/semana (todos os dias)", valor: 920 },
  ],
  reposicao: { "0044": 1 },
  agendamentos: [
    { id: "a1", mat: "0042", hora: "19:00", quadra: "Quadra 03", status: "confirmado" },
    { id: "a2", mat: "0043", hora: "19:00", quadra: "Quadra 03", status: "confirmado" },
    { id: "a3", mat: "0044", hora: "19:00", quadra: "Quadra 03", status: "agendado" },
    { id: "a4", mat: "0046", hora: "19:00", quadra: "Quadra 03", status: "confirmado" },
    { id: "a5", mat: "0045", hora: "18:00", quadra: "Quadra 02", status: "agendado" },
  ],
  reservas: [
    { id: "r1", mat: "0042", quadra: "Quadra 01", hora: "20:00", valor: 80 },
    { id: "r2", mat: "0046", quadra: "Quadra 05", hora: "19:00", valor: 80 },
  ],
  produtos: [
    { id: "b1", nome: "Água", preco: 5, custo: 1.5, estoque: 24, min: 6 },
    { id: "b2", nome: "Coca-Cola", preco: 7, custo: 3, estoque: 9, min: 8 },
    { id: "b3", nome: "Cerveja Long Neck", preco: 10, custo: 4.5, estoque: 40, min: 12 },
    { id: "b4", nome: "Isotônico", preco: 8, custo: 3.8, estoque: 4, min: 6 },
    { id: "b5", nome: "Açaí 300ml", preco: 15, custo: 7, estoque: 12, min: 5 },
    { id: "b6", nome: "Porção Batata", preco: 25, custo: 9, estoque: 18, min: 4 },
  ],
  comandas: [
    { id: "c1", mat: "0042", nome: null, itens: [{ produtoId: "b3", qtd: 2 }, { produtoId: "b1", qtd: 1 }], status: "aberta" },
    { id: "c2", mat: null, nome: "Visitante — Paulo", itens: [{ produtoId: "b2", qtd: 1 }], status: "aberta" },
  ],
  pedidos: [
    { id: "k1", comandaId: "c1", itens: [{ produtoId: "b6", qtd: 1 }], status: "preparo", hora: "19:12" },
  ],
  faturas: [],
  posts: [
    { id: "s1", mat: "0043", texto: "Sábado tem racha às 16h, quem topa? 🔥", likes: ["0042"], tipo: "post" },
  ],
  clipes: [
    { id: "v1", quadra: "Quadra 01", hora: "20:14", data: "hoje", status: "novo", mat: null },
    { id: "v2", quadra: "Quadra 03", hora: "19:32", data: "hoje", status: "novo", mat: null },
    { id: "v3", quadra: "Quadra 05", hora: "18:47", data: "ontem", status: "enviado", mat: "0046" },
  ],
  patrocinadores: "Açaí do Vale · Suplementos JB",
  caixa: [
    { valor: 57, custo: 22, forma: "pix" },
    { valor: 84, custo: 31, forma: "cartão" },
  ],
});

/* ------------------------------ helpers ------------------------------- */
const ini = n => n.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase();
const brl = n => "R$ " + (+n).toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const AVC = ["#0FA23B", "#d4a017", "#2BD05A", "#37b24d", "#1b9e4b", "#F2DE00"];
const avc = m => AVC[(parseInt(m, 36) || 0) % AVC.length];
const uid = p => p + Math.random().toString(36).slice(2, 7);
const load = () => { try { const s = localStorage.getItem(DB_KEY); if (s) return JSON.parse(s); } catch (e) { } return seed(); };

const totalComanda = (db, c) => c.itens.reduce((s, i) => { const p = db.produtos.find(x => x.id === i.produtoId); return s + (p ? p.preco * i.qtd : 0); }, 0);
const custoItens = (db, itens) => itens.reduce((s, i) => { const p = db.produtos.find(x => x.id === i.produtoId); return s + (p ? p.custo * i.qtd : 0); }, 0);

/* -------------------------------- App --------------------------------- */
export default function App() {
  const [db, setDb] = useState(load);
  const [session, setSession] = useState(null);
  useEffect(() => { try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) { } }, [db]);
  const up = fn => setDb(d => { const n = structuredClone(d); fn(n); return n; });
  const reset = () => { localStorage.removeItem(DB_KEY); setDb(seed()); setSession(null); };

  const user = session ? db.usuarios.find(u => u.mat === session) : null;

  return <div className="a01">
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <div className="topnote">
      <b>Arena 01 · v1</b> — núcleo + bar + social + replay. Dados salvos neste dispositivo (próxima fase: Firebase/Asaas/central de câmeras). <span className="rst" onClick={reset}>reiniciar demo</span>
    </div>
    {!user && <Auth db={db} onLogin={setSession} />}
    {user && user.tipo === "aluno" && <Aluno db={db} up={up} me={user} logout={() => setSession(null)} />}
    {user && user.tipo === "professor" && <Professor db={db} up={up} me={user} logout={() => setSession(null)} />}
    {user && user.tipo === "garcom" && <Garcom db={db} up={up} me={user} logout={() => setSession(null)} />}
    {user && user.tipo === "admin" && <Admin db={db} up={up} logout={() => setSession(null)} />}
  </div>;
}

/* -------------------------------- Auth -------------------------------- */
function Auth({ db, onLogin }) {
  const [mat, setMat] = useState("");
  const [senha, setSenha] = useState("");
  const [err, setErr] = useState("");
  const entrar = () => {
    const u = db.usuarios.find(x => x.mat.toLowerCase() === mat.trim().toLowerCase());
    if (!u) return setErr("Matrícula não encontrada. Fale com a recepção da arena.");
    if (u.senha !== senha) return setErr("Senha incorreta.");
    if (u.tipo === "professor" && !u.ativo) return setErr("Acesso de professor ainda não liberado pelo administrador.");
    if (u.tipo === "garcom" && u.ativo === false) return setErr("Acesso não liberado pelo administrador.");
    onLogin(u.mat);
  };
  return <div className="auth">
    <img className="full" src={FULL} alt="Arena 01" />
    <div className="lft" style={{ marginTop: 8 }}>
      <div className="field"><label>Matrícula</label><input value={mat} onChange={e => setMat(e.target.value)} placeholder="ex: 0042" onKeyDown={e => e.key === "Enter" && entrar()} /></div>
      <div className="field"><label>Senha</label><input type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder="senha padrão: arena01" onKeyDown={e => e.key === "Enter" && entrar()} /></div>
      <button className="btn full" onClick={entrar}>Entrar</button>
      {err && <div style={{ color: "#ff8a4a", fontSize: 12, marginTop: 10 }}>{err}</div>}
    </div>
    <div className="demo">
      <b>Primeiro acesso?</b> Sua matrícula é criada pela arena e a senha padrão é <b>arena01</b> — altere no seu perfil.<br />
      <b>Demo:</b> Aluno <b>0042</b> · Professor <b>P001</b> · Garçom <b>G001</b> · Dono <b>ADM</b> (senha arena01)
    </div>
  </div>;
}

/* ---------------------------- shared: Modal --------------------------- */
function Modal({ title, sub, onClose, children }) {
  return <div className="ovl" onClick={onClose}>
    <div className="modal" onClick={e => e.stopPropagation()}>
      <h3>{title}</h3>{sub && <div className="ms">{sub}</div>}
      {children}
      <button className="btn ghost full" style={{ marginTop: 12 }} onClick={onClose}>Fechar</button>
    </div>
  </div>;
}

function Checkout({ valor, desc, onPay, onClose }) {
  const [via, setVia] = useState("pix");
  return <Modal title={"Pagamento — " + brl(valor)} sub={desc} onClose={onClose}>
    <div className="payopt">
      <button className={via === "pix" ? "on" : ""} onClick={() => setVia("pix")}>Pix</button>
      <button className={via === "cartao" ? "on" : ""} onClick={() => setVia("cartao")}>Cartão</button>
    </div>
    {via === "pix" ? <>
      <div className="qr" />
      <div style={{ fontSize: 11.5, color: "var(--ink2)", textAlign: "center", marginBottom: 10 }}>Escaneie o QR ou use o copia-e-cola</div>
      <button className="btn ghost full" style={{ marginBottom: 10 }}>Copiar código Pix</button>
    </> : <>
      <div className="field"><label>Número do cartão</label><input placeholder="0000 0000 0000 0000" /></div>
      <div style={{ display: "flex", gap: 9 }}>
        <div className="field" style={{ flex: 1 }}><label>Validade</label><input placeholder="MM/AA" /></div>
        <div className="field" style={{ flex: 1 }}><label>CVV</label><input placeholder="123" /></div>
      </div>
    </>}
    <button className="btn amar full" onClick={() => onPay(via)}>Confirmar pagamento</button>
    <div style={{ fontSize: 10.5, color: "var(--ink3)", marginTop: 8, textAlign: "center" }}>pagamento simulado — integração Asaas na próxima fase</div>
  </Modal>;
}

/* -------------------------------- ALUNO ------------------------------- */
function Aluno({ db, up, me, logout }) {
  const [tab, setTab] = useState("inicio");
  const plano = db.planos.find(p => p.id === me.planoId);
  const Brand = ({ t, s }) => <div className="brand"><img src={CREST} alt="" />
    <div><div className="wm">{t || <>ARENA<b>01</b></>}</div><div className="sub">{s || "FUTEVÔLEI"}</div></div>
    <div className="geo" onClick={logout}>sair</div></div>;

  return <div className="phone"><div className="notch" />
    <div className="screen">
      {me.mustChange && <div className="banner" style={{ marginTop: 40 }}>⚠️ Você está com a senha padrão. Altere no Perfil.</div>}
      {tab === "inicio" && <AlunoInicio db={db} up={up} me={me} plano={plano} Brand={Brand} go={setTab} />}
      {tab === "agenda" && <AlunoAgenda db={db} up={up} me={me} Brand={Brand} />}
      {tab === "social" && <AlunoSocial db={db} up={up} me={me} Brand={Brand} />}
      {tab === "bar" && <AlunoBar db={db} up={up} me={me} Brand={Brand} />}
      {tab === "perfil" && <AlunoPerfil db={db} up={up} me={me} plano={plano} logout={logout} />}
    </div>
    <nav className="nav">
      {[["inicio", "🏠", "Início"], ["agenda", "📅", "Agendar"], ["social", "💬", "Social"], ["bar", "🍻", "Bar"], ["perfil", "🦅", "Perfil"]].map(([id, ic, lb]) =>
        <button key={id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}><span className="ni">{ic}</span>{lb}</button>)}
    </nav>
  </div>;
}

function AlunoInicio({ db, up, me, plano, Brand, go }) {
  const minhaAula = db.agendamentos.find(a => a.mat === me.mat && (a.status === "agendado" || a.status === "confirmado"));
  const meusClipes = db.clipes.filter(c => c.mat === me.mat && c.status === "enviado");
  const [pay, setPay] = useState(false);
  const pagou = () => { up(d => { const u = d.usuarios.find(x => x.mat === me.mat); u.pag = "em_dia"; }); setPay(false); };
  return <>
    <Brand />
    <div className="pad" style={{ paddingTop: 4 }}><div className="eye">Olá, {me.nome.split(" ")[0]}</div><div className="h1">Bora pra quadra<br />hoje?</div></div>
    <div className="qa">
      <div className="qbtn" onClick={() => go("agenda")}><div className="ic" style={{ background: "#0c160e" }}>🎓</div><div className="t">Agendar aula</div><div className="s">futevôlei · vôlei · beach</div></div>
      <div className="qbtn" onClick={() => go("agenda")}><div className="ic" style={{ background: "#1a1804" }}>🏐</div><div className="t">Reservar quadra</div><div className="s">7 quadras</div></div>
    </div>
    {minhaAula && <>
      <div className="pad"><div className="sec"><h2>Sua próxima aula</h2></div></div>
      <div className="card" style={{ margin: "0 18px 10px", padding: 15, background: "#0c160e", borderColor: "var(--verde)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="micon" style={{ background: "var(--verde)", color: "#fff" }}>📅</div>
          <div style={{ flex: 1 }}><div className="nm">Hoje · {minhaAula.hora}</div><div className="mt">{minhaAula.quadra} · Prof. Léo</div></div>
        </div>
        <button className={"btn full " + (minhaAula.status === "confirmado" ? "ghost" : "amar")} style={{ marginTop: 13 }}
          onClick={() => up(d => { const a = d.agendamentos.find(x => x.id === minhaAula.id); a.status = a.status === "confirmado" ? "agendado" : "confirmado"; })}>
          {minhaAula.status === "confirmado" ? "Presença confirmada ✓" : "Cheguei — confirmar presença"}
        </button>
      </div>
    </>}
    <div className="pad"><div className="sec"><h2>Seu plano</h2></div></div>
    <div className="card row"><div className="micon" style={{ background: "#0c160e" }}>🎫</div>
      <div style={{ flex: 1 }}><div className="nm">{plano ? plano.freq : "Sem plano"}</div><div className="mt">{plano ? brl(plano.valor) + "/mês · renova automático" : "assine um plano de aulas"}</div></div>
      {me.pag !== "em_dia" || !plano
        ? <button className="btn amar sm" onClick={() => setPay(true)}>{plano ? "Renovar" : "Assinar"}</button>
        : <span className="pill ok">em dia</span>}
    </div>
    {meusClipes.length > 0 && <>
      <div className="pad"><div className="sec"><h2>Meus replays 🎥</h2></div></div>
      {meusClipes.map(c => <div className="card row" key={c.id}>
        <div className="micon" style={{ background: "linear-gradient(135deg,#0FA23B,#00671F)", color: "#fff" }}>▶</div>
        <div style={{ flex: 1 }}><div className="nm">{c.quadra} · {c.hora}</div><div className="mt">com logo Arena 01 + patrocinadores</div></div>
        <button className="btn sm">Baixar</button>
      </div>)}
    </>}
    {pay && <Checkout valor={plano ? plano.valor : db.planos[0].valor} desc={"Mensalidade — " + (plano ? plano.freq : db.planos[0].freq)} onPay={pagou} onClose={() => setPay(false)} />}
    <div style={{ height: 8 }} />
  </>;
}

function AlunoAgenda({ db, up, me, Brand }) {
  const [sub, setSub] = useState("aula");
  const [hora, setHora] = useState("19:00");
  const [quadra, setQuadra] = useState(QUADRAS[0]);
  const [okMsg, setOkMsg] = useState("");
  const creditos = db.reposicao[me.mat] || 0;
  const minhas = db.agendamentos.filter(a => a.mat === me.mat);

  const agendarAula = (usaCredito) => {
    up(d => {
      d.agendamentos.push({ id: uid("a"), mat: me.mat, hora, quadra: "Quadra 03", status: "agendado" });
      if (usaCredito) d.reposicao[me.mat] = Math.max(0, (d.reposicao[me.mat] || 0) - 1);
    });
    setOkMsg("Aula agendada às " + hora + " ✓"); setTimeout(() => setOkMsg(""), 2500);
  };
  const [payQ, setPayQ] = useState(false);
  const pagouQuadra = () => { up(d => d.reservas.push({ id: uid("r"), mat: me.mat, quadra, hora, valor: 80 })); setPayQ(false); setOkMsg("Quadra reservada ✓"); setTimeout(() => setOkMsg(""), 2500); };

  return <>
    <Brand t="Agendar" s="AULAS E QUADRAS" />
    <div className="subtabs">
      <button className={sub === "aula" ? "on" : ""} onClick={() => setSub("aula")}>Aula</button>
      <button className={sub === "quadra" ? "on" : ""} onClick={() => setSub("quadra")}>Quadra avulsa</button>
    </div>
    {sub === "aula" ? <>
      <div className="pad" style={{ paddingTop: 0, paddingBottom: 6 }}><div className="eye">Aulas · tarde e noite</div><div className="h1">Escolha o horário</div></div>
      <div className="chips">{HORARIOS.map(x => <button key={x} className={"chip" + (hora === x ? " on" : "")} onClick={() => setHora(x)}>{x}</button>)}</div>
      <div className="pad" style={{ paddingTop: 14, paddingBottom: 4 }}>
        <button className="btn full amar" onClick={() => agendarAula(false)}>Agendar aula às {hora}</button>
        {creditos > 0 && <button className="btn full ghost" style={{ marginTop: 9 }} onClick={() => agendarAula(true)}>Reagendar com crédito de reposição ({creditos})</button>}
        {okMsg && <div style={{ color: "var(--verdeC)", fontSize: 13, textAlign: "center", marginTop: 10, fontWeight: 700 }}>{okMsg}</div>}
      </div>
      <div className="pad" style={{ paddingBottom: 4 }}><div className="sec"><h2>Minhas aulas</h2></div></div>
      {minhas.length === 0 && <div className="pad" style={{ color: "var(--ink3)", fontSize: 13 }}>Nenhuma aula agendada.</div>}
      {minhas.map(a => <div className="card row" key={a.id}>
        <div className="micon" style={{ background: "#0c160e" }}>🎓</div>
        <div style={{ flex: 1 }}><div className="nm">{a.hora} · {a.quadra}</div><div className="mt">{a.status === "ausente" ? "faltou — use o crédito p/ reagendar" : a.status}</div></div>
        <span className={"pill " + (a.status === "presente" ? "ok" : a.status === "ausente" ? "bad" : a.status === "confirmado" ? "warn" : "info")}>{a.status}</span>
      </div>)}
    </> : <>
      <div className="pad" style={{ paddingTop: 0, paddingBottom: 6 }}><div className="eye">Reserva avulsa · R$ 80/h</div><div className="h1">Quadra e horário</div></div>
      <div className="chips" style={{ marginBottom: 10 }}>{QUADRAS.slice(0, 4).map(q => <button key={q} className={"chip" + (quadra === q ? " on" : "")} onClick={() => setQuadra(q)}>{q.replace("Quadra ", "Q")}</button>)}</div>
      <div className="chips">{HORARIOS.map(x => <button key={x} className={"chip" + (hora === x ? " on" : "")} onClick={() => setHora(x)}>{x}</button>)}</div>
      <div className="pad" style={{ paddingTop: 14 }}>
        <button className="btn full amar" onClick={() => setPayQ(true)}>Reservar {quadra} às {hora} — {brl(80)}</button>
        {okMsg && <div style={{ color: "var(--verdeC)", fontSize: 13, textAlign: "center", marginTop: 10, fontWeight: 700 }}>{okMsg}</div>}
      </div>
      {payQ && <Checkout valor={80} desc={quadra + " · " + hora + " · 1h"} onPay={pagouQuadra} onClose={() => setPayQ(false)} />}
    </>}
    <div style={{ height: 8 }} />
  </>;
}

function AlunoSocial({ db, up, me, Brand }) {
  const [texto, setTexto] = useState("");
  const postar = () => { if (!texto.trim()) return; up(d => d.posts.unshift({ id: uid("s"), mat: me.mat, texto: texto.trim(), likes: [], tipo: "post" })); setTexto(""); };
  const like = id => up(d => { const p = d.posts.find(x => x.id === id); if (!p) return; const i = p.likes.indexOf(me.mat); i >= 0 ? p.likes.splice(i, 1) : p.likes.push(me.mat); });
  const nomeDe = m => (db.usuarios.find(u => u.mat === m) || {}).nome || m;
  return <>
    <Brand t="Comunidade" s="MEMBROS ARENA 01" />
    <div className="card" style={{ margin: "4px 18px 14px", padding: 13 }}>
      <textarea rows={2} placeholder="Compartilhe sua resenha…" value={texto} onChange={e => setTexto(e.target.value)} style={{ marginBottom: 9, resize: "none" }} />
      <button className="btn amar sm" onClick={postar}>Publicar</button>
    </div>
    {db.posts.map(p => <div className="card" key={p.id} style={{ margin: "0 18px 12px", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px 9px" }}>
        <div className="ava" style={{ background: avc(p.mat), width: 34, height: 34, fontSize: 12 }}>{ini(nomeDe(p.mat))}</div>
        <div><div className="nm">{nomeDe(p.mat)}</div><div className="mt">{p.tipo === "replay" ? "replay · " : ""}membro</div></div>
      </div>
      {p.tipo === "replay" && <div style={{ height: 150, background: "linear-gradient(135deg,#0FA23B,#00671F)", position: "relative" }}>
        <img src={CREST} alt="" style={{ position: "absolute", top: 9, left: 9, height: 24 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(255,255,255,.92)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0A0B0A", paddingLeft: 4 }}>▶</span></div>
      </div>}
      <div style={{ padding: "0 14px 11px", fontSize: 13.5, lineHeight: 1.45 }}>{p.texto}</div>
      <div style={{ display: "flex", gap: 16, padding: "10px 14px", borderTop: "1px solid var(--linha)", fontSize: 12.5, color: "var(--ink2)" }}>
        <span style={{ cursor: "pointer", color: p.likes.includes(me.mat) ? "var(--amarelo)" : "inherit", fontWeight: 600 }} onClick={() => like(p.id)}>{p.likes.includes(me.mat) ? "★" : "☆"} {p.likes.length}</span>
        <span>💬 comentar</span>
      </div>
    </div>)}
    <div style={{ height: 8 }} />
  </>;
}

function AlunoBar({ db, up, me, Brand }) {
  const minha = db.comandas.find(c => c.mat === me.mat && c.status === "aberta");
  const itens = minha ? minha.itens.map(i => ({ ...i, p: db.produtos.find(x => x.id === i.produtoId) })).filter(i => i.p) : [];
  const total = minha ? totalComanda(db, minha) : 0;
  const [pay, setPay] = useState(false);
  const pagar = via => { up(d => { const c = d.comandas.find(x => x.id === minha.id); c.status = "paga"; c.forma = via; d.caixa.push({ valor: totalComanda(d, c), custo: custoItens(d, c.itens), forma: via }); }); setPay(false); };
  const noPlano = () => up(d => { const c = d.comandas.find(x => x.id === minha.id); c.status = "no_plano"; d.faturas.push({ mat: me.mat, valor: totalComanda(d, c), desc: "Consumo bar" }); });
  return <>
    <Brand t="Minha comanda" s="BAR ARENA 01" />
    <div className="pad" style={{ paddingTop: 4, paddingBottom: 6 }}><div className="eye">Matrícula {me.mat}</div><div className="h1">{brl(total)}</div>
      <div style={{ fontSize: 12.5, color: "var(--ink2)", marginTop: 6 }}>{minha ? "consumo aberto · lançado pelo garçom" : "nenhuma comanda aberta"}</div></div>
    {itens.map((i, k) => <div className="card row" key={k} style={{ justifyContent: "space-between" }}>
      <div><div className="nm">{i.p.nome}</div><div className="mt">{i.qtd} × {brl(i.p.preco)}</div></div>
      <div className="mono" style={{ fontSize: 14 }}>{brl(i.p.preco * i.qtd)}</div></div>)}
    {minha && <div className="pad" style={{ display: "flex", gap: 10 }}>
      <button className="btn full" style={{ flex: 1 }} onClick={() => setPay(true)}>Pagar agora</button>
      <button className="btn full amar" style={{ flex: 1 }} onClick={noPlano}>Lançar no plano</button>
    </div>}
    {pay && minha && <Checkout valor={total} desc="Consumo no bar" onPay={pagar} onClose={() => setPay(false)} />}
    <div style={{ height: 8 }} />
  </>;
}

function AlunoPerfil({ db, up, me, plano, logout }) {
  const [s1, setS1] = useState(""); const [s2, setS2] = useState(""); const [msg, setMsg] = useState("");
  const rep = db.reposicao[me.mat] || 0;
  const fatura = db.faturas.filter(f => f.mat === me.mat).reduce((s, f) => s + f.valor, 0);
  const trocar = () => {
    if (s1.length < 4) return setMsg("A senha precisa de pelo menos 4 caracteres.");
    if (s1 !== s2) return setMsg("As senhas não conferem.");
    up(d => { const u = d.usuarios.find(x => x.mat === me.mat); u.senha = s1; u.mustChange = false; });
    setS1(""); setS2(""); setMsg("Senha alterada ✓");
  };
  return <>
    <div style={{ textAlign: "center", padding: "22px 18px 2px" }}><img src={FULL} alt="" style={{ height: 104 }} /></div>
    <div style={{ textAlign: "center" }}>
      <div className="ava" style={{ background: avc(me.mat), width: 72, height: 72, fontSize: 23, margin: "2px auto 9px" }}>{ini(me.nome)}</div>
      <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 19 }}>{me.nome}</div>
      <div style={{ fontSize: 12.5, color: "var(--ink2)", marginTop: 2 }}>Matrícula <b style={{ color: "var(--amarelo)" }}>{me.mat}</b> · membro Arena 01</div>
    </div>
    <div className="pad" style={{ paddingTop: 14, paddingBottom: 4 }}><div className="sec"><h2>Conta</h2></div></div>
    <div className="card row"><div className="micon" style={{ background: "#0c160e" }}>🎫</div><div style={{ flex: 1 }}><div className="nm">{plano ? plano.freq : "Sem plano"}</div><div className="mt">{plano ? brl(plano.valor) + "/mês" : "—"}</div></div><span className={"pill " + (me.pag === "em_dia" ? "ok" : me.pag === "vence" ? "warn" : "bad")}>{me.pag === "em_dia" ? "em dia" : me.pag}</span></div>
    <div className="card row"><div className="micon" style={{ background: "#1a1804" }}>🔁</div><div style={{ flex: 1 }}><div className="nm">Créditos de reposição</div><div className="mt">aulas a repor</div></div><div className="mono" style={{ color: "var(--amarelo)", fontSize: 17 }}>{rep}</div></div>
    {fatura > 0 && <div className="card row"><div className="micon" style={{ background: "#101c2a" }}>🍻</div><div style={{ flex: 1 }}><div className="nm">Consumo no plano</div><div className="mt">entra na próxima mensalidade</div></div><div className="mono" style={{ fontSize: 14 }}>{brl(fatura)}</div></div>}
    <div className="pad" style={{ paddingBottom: 4 }}><div className="sec"><h2>Alterar senha</h2></div></div>
    <div className="card" style={{ margin: "0 18px 10px", padding: 14 }}>
      <div className="field"><label>Nova senha</label><input type="password" value={s1} onChange={e => setS1(e.target.value)} /></div>
      <div className="field"><label>Confirmar</label><input type="password" value={s2} onChange={e => setS2(e.target.value)} /></div>
      <button className="btn sm" onClick={trocar}>Salvar nova senha</button>
      {msg && <div style={{ fontSize: 12, marginTop: 8, color: msg.includes("✓") ? "var(--verdeC)" : "#ff8a4a" }}>{msg}</div>}
    </div>
    <div className="pad"><button className="btn ghost full" onClick={logout}>Sair</button></div>
    <div style={{ height: 8 }} />
  </>;
}

/* ------------------------------ PROFESSOR ----------------------------- */
function Professor({ db, up, me, logout }) {
  const lista = db.agendamentos.filter(a => a.hora === "19:00");
  const aluno = m => db.usuarios.find(u => u.mat === m) || { nome: m };
  const marcar = (id, val) => up(d => {
    const a = d.agendamentos.find(x => x.id === id); if (!a) return;
    a.status = val;
    if (val === "ausente") d.reposicao[a.mat] = (d.reposicao[a.mat] || 0) + 1;
  });
  return <div className="phone"><div className="notch" />
    <div className="screen">
      <div className="brand"><img src={CREST} alt="" /><div><div className="wm" style={{ fontSize: 15 }}>Chamada</div><div className="sub">PROF. {me.nome.split(" ")[0].toUpperCase()} · {String(me.modalidade || "").toUpperCase()}</div></div><div className="geo" onClick={logout}>sair</div></div>
      <div className="card" style={{ margin: "6px 18px 14px", padding: 14, background: "#0c160e", borderColor: "var(--verde)" }}>
        <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 16 }}>Hoje · 19:00 · Quadra 03</div>
        <div style={{ fontSize: 12, color: "var(--ink2)", marginTop: 3 }}>{lista.filter(x => x.status === "confirmado").length} confirmaram presença · faça a chamada no fim da aula</div>
      </div>
      <div className="pad" style={{ paddingBottom: 4 }}><div className="sec"><h2>Lista de chamada</h2></div></div>
      {lista.map(a => { const u = aluno(a.mat); return <div className="card row" key={a.id} style={{ marginBottom: 9 }}>
        <div className="ava" style={{ background: avc(a.mat), width: 34, height: 34, fontSize: 12 }}>{ini(u.nome)}</div>
        <div style={{ flex: 1 }}><div className="nm">{u.nome}</div><div className="mt">{a.status === "ausente" ? "faltou → crédito de reposição gerado" : a.status === "presente" ? "presente ✓" : a.status === "confirmado" ? "confirmou chegada" : "agendou, não confirmou"}</div></div>
        <div style={{ display: "flex", gap: 6 }}>
          <button className="btn xs" style={{ background: a.status === "presente" ? "var(--verde)" : "#15180F", color: a.status === "presente" ? "#fff" : "var(--ink2)" }} onClick={() => marcar(a.id, "presente")}>Presente</button>
          <button className="btn xs" style={{ background: a.status === "ausente" ? "#2a1206" : "#15180F", color: a.status === "ausente" ? "#ff8a4a" : "var(--ink2)" }} onClick={() => marcar(a.id, "ausente")}>Faltou</button>
        </div>
      </div>; })}
      <div style={{ height: 8 }} />
    </div>
  </div>;
}

/* -------------------------------- GARÇOM ------------------------------ */
function Garcom({ db, up, me, logout }) {
  const [tab, setTab] = useState("comandas");
  const [nova, setNova] = useState(false);
  return <div className="phone"><div className="notch" />
    <div className="screen">
      <div className="brand"><img src={CREST} alt="" /><div><div className="wm" style={{ fontSize: 15 }}>Bar · PDV</div><div className="sub">{me.nome.toUpperCase()}</div></div><div className="geo" onClick={logout}>sair</div></div>
      <div className="subtabs">
        <button className={tab === "comandas" ? "on" : ""} onClick={() => setTab("comandas")}>Comandas</button>
        <button className={tab === "cozinha" ? "on" : ""} onClick={() => setTab("cozinha")}>Cozinha</button>
      </div>
      {tab === "comandas" && <>
        <div className="pad" style={{ paddingTop: 0 }}><button className="btn full amar" onClick={() => setNova(true)}>+ Nova comanda / pedido</button></div>
        {db.comandas.filter(c => c.status === "aberta").map(c => <ComandaCard key={c.id} db={db} up={up} c={c} />)}
        {db.comandas.filter(c => c.status === "aberta").length === 0 && <div className="pad" style={{ color: "var(--ink3)", fontSize: 13 }}>Nenhuma comanda aberta.</div>}
      </>}
      {tab === "cozinha" && <Cozinha db={db} up={up} phone />}
      {nova && <NovoPedido db={db} up={up} onClose={() => setNova(false)} />}
      <div style={{ height: 8 }} />
    </div>
  </div>;
}

function ComandaCard({ db, up, c }) {
  const nome = c.mat ? ((db.usuarios.find(u => u.mat === c.mat) || {}).nome || c.mat) : c.nome;
  const total = totalComanda(db, c);
  const [pay, setPay] = useState(false);
  const pagar = via => { up(d => { const x = d.comandas.find(y => y.id === c.id); x.status = "paga"; x.forma = via; d.caixa.push({ valor: totalComanda(d, x), custo: custoItens(d, x.itens), forma: via }); }); setPay(false); };
  const noPlano = () => up(d => { const x = d.comandas.find(y => y.id === c.id); x.status = "no_plano"; d.faturas.push({ mat: c.mat, valor: totalComanda(d, x), desc: "Consumo bar" }); });
  return <div className="card" style={{ margin: "0 18px 11px", padding: 13 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
      <div className="ava" style={{ background: c.mat ? avc(c.mat) : "#3a4030", width: 34, height: 34, fontSize: 12 }}>{ini(nome)}</div>
      <div style={{ flex: 1 }}><div className="nm">{nome}</div><div className="mt">{c.mat ? "matrícula " + c.mat : "visitante"}</div></div>
      <div className="mono" style={{ color: "var(--amarelo)", fontSize: 15 }}>{brl(total)}</div>
    </div>
    <div style={{ fontSize: 12, color: "var(--ink2)", marginBottom: 10 }}>
      {c.itens.map((i, k) => { const p = db.produtos.find(x => x.id === i.produtoId); return p ? <span key={k}>{i.qtd}× {p.nome}{k < c.itens.length - 1 ? " · " : ""}</span> : null; })}
    </div>
    <div style={{ display: "flex", gap: 8 }}>
      <button className="btn sm" style={{ flex: 1 }} onClick={() => setPay(true)}>Fechar (pagar)</button>
      {c.mat && <button className="btn sm amar" style={{ flex: 1 }} onClick={noPlano}>Lançar no plano</button>}
    </div>
    {pay && <Checkout valor={total} desc={"Comanda — " + nome} onPay={pagar} onClose={() => setPay(false)} />}
  </div>;
}

function NovoPedido({ db, up, onClose }) {
  const [matBusca, setMatBusca] = useState("");
  const [visitante, setVisitante] = useState("");
  const [sel, setSel] = useState({});
  const alunoAchado = db.usuarios.find(u => u.mat === matBusca.trim() && u.tipo === "aluno");
  const addQ = (id, n) => setSel(s => ({ ...s, [id]: Math.max(0, (s[id] || 0) + n) }));
  const itens = Object.entries(sel).filter(([, q]) => q > 0).map(([produtoId, qtd]) => ({ produtoId, qtd }));
  const total = itens.reduce((s, i) => { const p = db.produtos.find(x => x.id === i.produtoId); return s + p.preco * i.qtd; }, 0);
  const enviar = () => {
    if (itens.length === 0) return;
    up(d => {
      let c = d.comandas.find(x => x.status === "aberta" && (alunoAchado ? x.mat === alunoAchado.mat : x.nome === ("Visitante — " + visitante)));
      if (!c) { c = { id: uid("c"), mat: alunoAchado ? alunoAchado.mat : null, nome: alunoAchado ? null : ("Visitante — " + (visitante || "sem nome")), itens: [], status: "aberta" }; d.comandas.push(c); }
      itens.forEach(i => {
        const ex = c.itens.find(x => x.produtoId === i.produtoId);
        if (ex) { ex.qtd += i.qtd; } else { c.itens.push({ ...i }); }
        const p = d.produtos.find(x => x.id === i.produtoId); if (p) p.estoque = Math.max(0, p.estoque - i.qtd);
      });
      d.pedidos.push({ id: uid("k"), comandaId: c.id, itens, status: "preparo", hora: new Date().toTimeString().slice(0, 5) });
    });
    onClose();
  };
  return <Modal title="Novo pedido" sub="Lança na matrícula do aluno ou abre comanda de visitante. O pedido vai pra cozinha e o estoque baixa sozinho." onClose={onClose}>
    <div className="field"><label>Matrícula do aluno</label><input value={matBusca} onChange={e => setMatBusca(e.target.value)} placeholder="ex: 0042" />
      {matBusca && <div style={{ fontSize: 12, marginTop: 6, color: alunoAchado ? "var(--verdeC)" : "#ff8a4a" }}>{alunoAchado ? "✓ " + alunoAchado.nome : "matrícula não encontrada"}</div>}
    </div>
    {!alunoAchado && <div className="field"><label>Ou nome do visitante</label><input value={visitante} onChange={e => setVisitante(e.target.value)} placeholder="ex: Paulo" /></div>}
    <div className="field"><label>Itens</label>
      {db.produtos.map(p => <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 9, padding: "7px 0", borderBottom: "1px solid #1a1e16" }}>
        <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 600 }}>{p.nome}</div><div style={{ fontSize: 11, color: p.estoque <= p.min ? "#ff8a4a" : "var(--ink3)" }}>{brl(p.preco)} · estoque {p.estoque}</div></div>
        <div className="stepper"><button onClick={() => addQ(p.id, -1)}>−</button><span>{sel[p.id] || 0}</span><button onClick={() => addQ(p.id, 1)}>+</button></div>
      </div>)}
    </div>
    <button className="btn amar full" onClick={enviar}>Enviar pra cozinha — {brl(total)}</button>
  </Modal>;
}

function Cozinha({ db, up, phone }) {
  const nomeCom = c => c ? (c.mat ? ((db.usuarios.find(u => u.mat === c.mat) || {}).nome || c.mat) : c.nome) : "—";
  const fila = db.pedidos.filter(p => p.status !== "entregue");
  const next = { preparo: "pronto", pronto: "entregue" };
  const lbl = { preparo: "Marcar pronto", pronto: "Entregue ✓" };
  return <div style={phone ? { padding: "0 18px" } : {}}>
    {fila.length === 0 && <div style={{ color: "var(--ink3)", fontSize: 13, padding: phone ? 0 : 4 }}>Fila vazia — nenhum pedido em preparo.</div>}
    <div className={phone ? "" : "kgrid"}>
      {fila.map(p => { const c = db.comandas.find(x => x.id === p.comandaId); return <div className="kcard" key={p.id} style={phone ? { marginBottom: 10 } : {}}>
        <div className="kh"><span className="pill" style={{ background: p.status === "preparo" ? "#2a2706" : "#0e2a16", color: p.status === "preparo" ? "var(--amarelo)" : "var(--verdeC)" }}>{p.status}</span><span className="kn" style={{ marginLeft: "auto" }}>{p.hora}</span></div>
        <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>{nomeCom(c)}</div>
        <ul>{p.itens.map((i, k) => { const pr = db.produtos.find(x => x.id === i.produtoId); return <li key={k}>• {i.qtd}× {pr ? pr.nome : "?"}</li>; })}</ul>
        <button className="btn sm" style={{ width: "100%" }} onClick={() => up(d => { const x = d.pedidos.find(y => y.id === p.id); x.status = next[x.status]; })}>{lbl[p.status]}</button>
      </div>; })}
    </div>
  </div>;
}

/* -------------------------------- ADMIN ------------------------------- */
function Admin({ db, up, logout }) {
  const [view, setView] = useState("painel");
  const NAV = [["painel", "📊", "Painel"], ["alunos", "👥", "Alunos"], ["fin", "💳", "Mensalidades"], ["equipe", "🧑‍🏫", "Equipe"], ["aulas", "🎓", "Aulas"], ["quadras", "🏐", "Quadras"], ["bar", "🍻", "Bar / Estoque"], ["replay", "🎥", "Replay"]];
  return <div className="desk">
    <div className="side">
      <div className="lg"><img src={CREST} alt="" /><div className="wm">ARENA<b>01</b></div></div>
      <nav>{NAV.map(([id, ic, lb]) => <button key={id} className={view === id ? "on" : ""} onClick={() => setView(id)}><span className="ic">{ic}</span>{lb}</button>)}</nav>
      <div className="out"><button className="btn ghost sm" style={{ width: "100%" }} onClick={logout}>Sair</button></div>
    </div>
    <div className="main">
      {view === "painel" && <AdmPainel db={db} />}
      {view === "alunos" && <AdmAlunos db={db} up={up} />}
      {view === "fin" && <AdmFin db={db} up={up} />}
      {view === "equipe" && <AdmEquipe db={db} up={up} />}
      {view === "aulas" && <AdmAulas db={db} />}
      {view === "quadras" && <AdmQuadras db={db} />}
      {view === "bar" && <AdmBar db={db} up={up} />}
      {view === "replay" && <AdmReplay db={db} up={up} />}
    </div>
  </div>;
}

const alunosDe = db => db.usuarios.filter(u => u.tipo === "aluno");
const valorPlano = (db, u) => { const p = db.planos.find(x => x.id === u.planoId); return p ? p.valor : 0; };

function ocupacaoCell(db, quadra, hora) {
  const aula = db.agendamentos.some(a => a.quadra === quadra && a.hora === hora);
  const res = db.reservas.some(r => r.quadra === quadra && r.hora === hora);
  return aula ? "aula" : res ? "reserva" : "vaga";
}

function AdmPainel({ db }) {
  const als = alunosDe(db);
  const mrr = als.reduce((s, a) => s + valorPlano(db, a), 0);
  const emDia = als.length ? Math.round(100 * als.filter(a => a.pag === "em_dia").length / als.length) : 0;
  const receitaBar = db.caixa.reduce((s, v) => s + v.valor, 0);
  const lucroBar = db.caixa.reduce((s, v) => s + (v.valor - v.custo), 0);
  const cells = QUADRAS.flatMap(q => HORARIOS.map(h => ocupacaoCell(db, q, h)));
  const ocup = Math.round(100 * cells.filter(c => c !== "vaga").length / cells.length);
  const vagas = [];
  QUADRAS.forEach(q => HORARIOS.forEach(h => { if (ocupacaoCell(db, q, h) === "vaga") vagas.push(q.replace("Quadra ", "Q") + " " + h); }));
  return <>
    <div className="mh"><div><h2>Painel</h2><div className="ms">Arena 01 · visão geral de hoje</div></div></div>
    <div className="kpis">
      <div className="kpi"><div className="l">MRR mensalidades</div><div className="v">{brl(mrr)}</div><div className="d" style={{ color: "var(--verdeC)" }}>recorrente/mês</div></div>
      <div className="kpi"><div className="l">Bar hoje</div><div className="v">{brl(receitaBar)}</div><div className="d" style={{ color: "var(--verdeC)" }}>lucro {brl(lucroBar)}</div></div>
      <div className="kpi"><div className="l">Alunos em dia</div><div className="v" style={{ color: "var(--verdeC)" }}>{emDia}%</div><div className="d">{als.filter(a => a.pag === "atrasado").length} inadimplente(s)</div></div>
      <div className="kpi"><div className="l">Ocupação hoje</div><div className="v" style={{ color: "var(--amarelo)" }}>{ocup}%</div><div className="d">{vagas.length} horários vagos</div></div>
    </div>
    <div className="panel"><h3>Ocupação por quadra × horário <span className="lk">células escuras = vagas</span></h3>
      <Heat db={db} />
    </div>
    <div className="panel"><h3>Atenção agora</h3>
      {db.produtos.filter(p => p.estoque <= p.min).map(p => <div key={p.id} style={{ padding: "7px 0", fontSize: 13 }}>🍻 <b>Repor estoque:</b> {p.nome} — restam {p.estoque} (mín. {p.min})</div>)}
      {als.filter(a => a.pag === "atrasado").map(a => <div key={a.mat} style={{ padding: "7px 0", fontSize: 13 }}>💳 <b>Mensalidade atrasada:</b> {a.nome} (mat. {a.mat}) — cobrança reativando</div>)}
      {vagas.length > 0 && <div style={{ padding: "7px 0", fontSize: 13 }}>🏐 <b>Horários vagos hoje:</b> {vagas.slice(0, 6).join(" · ")}{vagas.length > 6 ? " · +" + (vagas.length - 6) : ""}</div>}
    </div>
  </>;
}

function Heat({ db }) {
  return <div className="heat" style={{ gridTemplateColumns: `70px repeat(${HORARIOS.length},1fr)` }}>
    <div />{HORARIOS.map(h => <div key={h} className="hl" style={{ justifyContent: "center" }}>{h}</div>)}
    {QUADRAS.map(q => [
      <div key={q} className="hl">{q}</div>,
      ...HORARIOS.map(h => { const s = ocupacaoCell(db, q, h); return <div key={q + h} className="hcell" style={{
        background: s === "aula" ? "var(--verde)" : s === "reserva" ? "var(--amarelo)" : "#171b14",
        color: s === "reserva" ? "#0A0B0A" : s === "aula" ? "#fff" : "var(--ink3)"
      }}>{s === "vaga" ? "—" : s}</div>; })
    ])}
  </div>;
}

function AdmAlunos({ db, up }) {
  const [nome, setNome] = useState(""); const [tel, setTel] = useState(""); const [planoId, setPlanoId] = useState("p2");
  const als = alunosDe(db);
  const add = () => {
    if (!nome.trim()) return;
    const mat = String(1 + Math.max(41, ...als.map(a => +a.mat || 0))).padStart(4, "0");
    up(d => d.usuarios.push({ mat, nome: nome.trim(), tel, tipo: "aluno", planoId, pag: "em_dia", senha: "arena01", mustChange: true }));
    setNome(""); setTel("");
  };
  const rm = mat => up(d => { d.usuarios = d.usuarios.filter(u => u.mat !== mat); });
  const resetSenha = mat => up(d => { const u = d.usuarios.find(x => x.mat === mat); u.senha = "arena01"; u.mustChange = true; });
  return <>
    <div className="mh"><div><h2>Alunos e membros</h2><div className="ms">{als.length} matrículas · senha padrão arena01 no cadastro</div></div></div>
    <div className="panel"><h3>Novo membro</h3>
      <div className="formline">
        <div className="field" style={{ flex: 2 }}><label>Nome</label><input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome completo" /></div>
        <div className="field" style={{ flex: 1.3 }}><label>WhatsApp</label><input value={tel} onChange={e => setTel(e.target.value)} placeholder="(16) 9..." /></div>
        <div className="field" style={{ flex: 1.5 }}><label>Plano</label><select value={planoId} onChange={e => setPlanoId(e.target.value)}>{db.planos.map(p => <option key={p.id} value={p.id}>{p.freq} — {brl(p.valor)}</option>)}</select></div>
        <button className="btn amar" onClick={add}>+ Cadastrar</button>
      </div>
      <div style={{ fontSize: 11.5, color: "var(--ink3)", marginTop: 9 }}>A matrícula é gerada automaticamente e o aluno entra com a senha padrão <b>arena01</b> (troca no primeiro acesso).</div>
    </div>
    <div className="panel" style={{ padding: 0 }}>
      <table><thead><tr><th>Matrícula</th><th>Nome</th><th>Plano</th><th>Status</th><th style={{ textAlign: "right" }}>Ações</th></tr></thead>
        <tbody>{als.map(a => { const p = db.planos.find(x => x.id === a.planoId); return <tr key={a.mat}>
          <td className="mono" style={{ color: "var(--amarelo)" }}>{a.mat}</td>
          <td><b>{a.nome}</b><div style={{ fontSize: 11, color: "var(--ink3)" }}>{a.tel}</div></td>
          <td>{p ? p.freq : "—"}</td>
          <td><span className={"pill " + (a.pag === "em_dia" ? "ok" : a.pag === "vence" ? "warn" : "bad")}>{a.pag === "em_dia" ? "em dia" : a.pag}</span></td>
          <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
            <button className="btn ghost xs" onClick={() => resetSenha(a.mat)} title="volta para arena01">resetar senha</button>{" "}
            <button className="btn red xs" onClick={() => rm(a.mat)}>excluir</button>
          </td>
        </tr>; })}</tbody></table>
    </div>
  </>;
}

function AdmFin({ db, up }) {
  const als = alunosDe(db);
  const mrr = als.reduce((s, a) => s + valorPlano(db, a), 0);
  const consumo = m => db.faturas.filter(f => f.mat === m).reduce((s, f) => s + f.valor, 0);
  const setPag = (mat, pag) => up(d => { const a = d.usuarios.find(x => x.mat === mat); a.pag = pag; });
  return <>
    <div className="mh"><div><h2>Mensalidades</h2><div className="ms">Cobrança recorrente (Pix/cartão) · MRR {brl(mrr)}</div></div></div>
    <div className="panel" style={{ padding: 0 }}>
      <table><thead><tr><th>Aluno</th><th>Plano</th><th>Mensalidade</th><th>+ Consumo bar</th><th>Status</th><th>Ação</th></tr></thead>
        <tbody>{als.map(a => { const p = db.planos.find(x => x.id === a.planoId); const cx = consumo(a.mat); return <tr key={a.mat}>
          <td><b>{a.nome}</b><div style={{ fontSize: 11, color: "var(--ink3)" }}>mat. {a.mat}</div></td>
          <td>{p ? p.freq : "—"}</td><td className="mono">{p ? brl(p.valor) : "—"}</td>
          <td className="mono" style={{ color: cx ? "var(--amarelo)" : "var(--ink3)" }}>{cx ? "+" + brl(cx) : "—"}</td>
          <td><span className={"pill " + (a.pag === "em_dia" ? "ok" : a.pag === "vence" ? "warn" : "bad")}>{a.pag === "em_dia" ? "em dia" : a.pag}</span></td>
          <td>{a.pag !== "em_dia" ? <button className="btn xs" onClick={() => setPag(a.mat, "em_dia")}>marcar pago</button> : <span style={{ color: "var(--ink3)", fontSize: 12 }}>—</span>}</td>
        </tr>; })}</tbody></table>
    </div>
    <div style={{ fontSize: 12, color: "var(--ink3)" }}>Na fase Asaas, o status atualiza sozinho via webhook (pagou/recusou), com retentativa automática de cartão e aviso ao aluno.</div>
  </>;
}

function AdmEquipe({ db, up }) {
  const [nome, setNome] = useState(""); const [tipo, setTipo] = useState("professor"); const [mod, setMod] = useState(MODS[0]);
  const equipe = db.usuarios.filter(u => u.tipo === "professor" || u.tipo === "garcom");
  const add = () => {
    if (!nome.trim()) return;
    const pref = tipo === "professor" ? "P" : "G";
    const seq = equipe.filter(e => e.tipo === tipo).length + 1;
    const mat = pref + String(seq).padStart(3, "0");
    up(d => d.usuarios.push({ mat, nome: nome.trim(), tipo, modalidade: tipo === "professor" ? mod : undefined, ativo: true, senha: "arena01", mustChange: true }));
    setNome("");
  };
  const tog = mat => up(d => { const u = d.usuarios.find(x => x.mat === mat); u.ativo = !u.ativo; });
  const resetSenha = mat => up(d => { const u = d.usuarios.find(x => x.mat === mat); u.senha = "arena01"; u.mustChange = true; });
  const rm = mat => up(d => { d.usuarios = d.usuarios.filter(u => u.mat !== mat); });
  return <>
    <div className="mh"><div><h2>Equipe</h2><div className="ms">Professores (futevôlei · vôlei · beach tennis) e garçons — você libera e bloqueia o acesso</div></div></div>
    <div className="panel"><h3>Liberar acesso</h3>
      <div className="formline">
        <div className="field" style={{ flex: 2 }}><label>Nome</label><input value={nome} onChange={e => setNome(e.target.value)} placeholder="Nome" /></div>
        <div className="field"><label>Função</label><select value={tipo} onChange={e => setTipo(e.target.value)}><option value="professor">Professor</option><option value="garcom">Garçom</option></select></div>
        {tipo === "professor" && <div className="field"><label>Modalidade</label><select value={mod} onChange={e => setMod(e.target.value)}>{MODS.map(m => <option key={m}>{m}</option>)}</select></div>}
        <button className="btn amar" onClick={add}>+ Liberar</button>
      </div>
      <div style={{ fontSize: 11.5, color: "var(--ink3)", marginTop: 9 }}>Gera o login (ex.: P002 / G002) com senha padrão <b>arena01</b>.</div>
    </div>
    <div className="panel" style={{ padding: 0 }}>
      <table><thead><tr><th>Login</th><th>Nome</th><th>Função</th><th>Acesso</th><th style={{ textAlign: "right" }}>Ações</th></tr></thead>
        <tbody>{equipe.map(e => <tr key={e.mat}>
          <td className="mono" style={{ color: "var(--amarelo)" }}>{e.mat}</td>
          <td><b>{e.nome}</b></td>
          <td>{e.tipo === "professor" ? "Professor · " + e.modalidade : "Garçom"}</td>
          <td><span className={"pill " + (e.ativo ? "ok" : "bad")}>{e.ativo ? "liberado" : "bloqueado"}</span></td>
          <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
            <button className="btn ghost xs" onClick={() => tog(e.mat)}>{e.ativo ? "bloquear" : "liberar"}</button>{" "}
            <button className="btn ghost xs" onClick={() => resetSenha(e.mat)}>resetar senha</button>{" "}
            <button className="btn red xs" onClick={() => rm(e.mat)}>excluir</button>
          </td>
        </tr>)}</tbody></table>
    </div>
  </>;
}

function AdmAulas({ db }) {
  const nomeDe = m => (db.usuarios.find(u => u.mat === m) || { nome: m }).nome;
  return <>
    <div className="mh"><div><h2>Aulas</h2><div className="ms">Chamada de hoje · 19:00 · Quadra 03 · Prof. Léo</div></div></div>
    <div className="panel" style={{ padding: 0 }}>
      <table><thead><tr><th>Aluno</th><th>Status da chamada</th></tr></thead><tbody>
        {db.agendamentos.filter(a => a.hora === "19:00").map(a => <tr key={a.id}><td><b>{nomeDe(a.mat)}</b><div style={{ fontSize: 11, color: "var(--ink3)" }}>mat. {a.mat}</div></td>
          <td><span className={"pill " + (a.status === "presente" ? "ok" : a.status === "ausente" ? "bad" : a.status === "confirmado" ? "warn" : "info")}>{a.status}</span></td></tr>)}
      </tbody></table>
    </div>
    <div className="panel"><h3>Grade (tarde/noite)</h3>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{HORARIOS.map(h => <span key={h} className="chip on" style={{ cursor: "default" }}>{h}</span>)}</div>
      <div style={{ fontSize: 12, color: "var(--ink3)", marginTop: 11 }}>Aluno que falta ganha crédito e reagenda pelo app. Professor faz a chamada no fim da aula pelo celular.</div>
    </div>
  </>;
}

function AdmQuadras({ db }) {
  const nomeDe = m => (db.usuarios.find(u => u.mat === m) || { nome: m }).nome;
  return <>
    <div className="mh"><div><h2>Quadras</h2><div className="ms">Reservas avulsas de hoje · R$ 80/h</div></div></div>
    <div className="panel"><h3>Mapa de ocupação</h3><Heat db={db} /></div>
    <div className="panel" style={{ padding: 0 }}>
      <table><thead><tr><th>Quadra</th><th>Horário</th><th>Cliente</th><th>Valor</th></tr></thead><tbody>
        {db.reservas.map(r => <tr key={r.id}><td><b>{r.quadra}</b></td><td className="mono">{r.hora}</td><td>{nomeDe(r.mat)} <span style={{ color: "var(--ink3)", fontSize: 11 }}>mat. {r.mat}</span></td><td className="mono">{brl(r.valor)}</td></tr>)}
      </tbody></table>
    </div>
  </>;
}

function AdmBar({ db, up }) {
  const [sub, setSub] = useState("produtos");
  return <>
    <div className="mh"><div><h2>Bar / Estoque</h2><div className="ms">PDV completo · pedidos → cozinha · baixa automática · relatório de lucro</div></div></div>
    <div className="subtabs" style={{ margin: "0 0 14px", maxWidth: 520 }}>
      {[["produtos", "Produtos"], ["pedidos", "Cozinha"], ["comandas", "Comandas"], ["rel", "Relatório"]].map(([id, lb]) =>
        <button key={id} className={sub === id ? "on" : ""} onClick={() => setSub(id)}>{lb}</button>)}
    </div>
    {sub === "produtos" && <AdmProdutos db={db} up={up} />}
    {sub === "pedidos" && <div className="panel"><h3>Fila da cozinha</h3><Cozinha db={db} up={up} /></div>}
    {sub === "comandas" && <AdmComandas db={db} />}
    {sub === "rel" && <AdmRel db={db} />}
  </>;
}

function AdmProdutos({ db, up }) {
  const [nome, setNome] = useState(""); const [preco, setPreco] = useState(""); const [custo, setCusto] = useState(""); const [est, setEst] = useState(""); const [min, setMin] = useState("");
  const add = () => { if (!nome.trim() || !preco) return; up(d => d.produtos.push({ id: uid("b"), nome: nome.trim(), preco: +preco, custo: +custo || 0, estoque: +est || 0, min: +min || 5 })); setNome(""); setPreco(""); setCusto(""); setEst(""); setMin(""); };
  const step = (id, n) => up(d => { const p = d.produtos.find(x => x.id === id); p.estoque = Math.max(0, p.estoque + n); });
  const rm = id => up(d => { d.produtos = d.produtos.filter(p => p.id !== id); });
  return <>
    <div className="panel"><h3>Novo item</h3>
      <div className="formline">
        <div className="field" style={{ flex: 2 }}><label>Produto</label><input value={nome} onChange={e => setNome(e.target.value)} placeholder="ex: Energético" /></div>
        <div className="field"><label>Preço</label><input value={preco} onChange={e => setPreco(e.target.value)} placeholder="8" /></div>
        <div className="field"><label>Custo</label><input value={custo} onChange={e => setCusto(e.target.value)} placeholder="3.5" /></div>
        <div className="field"><label>Estoque</label><input value={est} onChange={e => setEst(e.target.value)} placeholder="20" /></div>
        <div className="field"><label>Mínimo</label><input value={min} onChange={e => setMin(e.target.value)} placeholder="5" /></div>
        <button className="btn amar" onClick={add}>+ Adicionar</button>
      </div>
    </div>
    <div className="panel" style={{ padding: 0 }}>
      <table><thead><tr><th>Produto</th><th>Preço</th><th>Custo</th><th>Margem</th><th>Estoque</th><th>Situação</th><th></th></tr></thead>
        <tbody>{db.produtos.map(p => <tr key={p.id}>
          <td><b>{p.nome}</b></td><td className="mono">{brl(p.preco)}</td><td className="mono" style={{ color: "var(--ink3)" }}>{brl(p.custo)}</td>
          <td className="mono" style={{ color: "var(--verdeC)" }}>{p.preco ? Math.round(100 * (p.preco - p.custo) / p.preco) : 0}%</td>
          <td><div className="stepper"><button onClick={() => step(p.id, -1)}>−</button><span>{p.estoque}</span><button onClick={() => step(p.id, +1)}>+</button></div></td>
          <td>{p.estoque <= p.min ? <span className="pill bad">repor (mín {p.min})</span> : <span className="pill ok">ok</span>}</td>
          <td style={{ textAlign: "right" }}><button className="btn red xs" onClick={() => rm(p.id)}>excluir</button></td>
        </tr>)}</tbody></table>
    </div>
  </>;
}

function AdmComandas({ db }) {
  const nome = c => c.mat ? ((db.usuarios.find(u => u.mat === c.mat) || {}).nome || c.mat) : c.nome;
  return <div className="panel" style={{ padding: 0 }}>
    <table><thead><tr><th>Cliente</th><th>Itens</th><th>Total</th><th>Status</th></tr></thead><tbody>
      {db.comandas.map(c => <tr key={c.id}>
        <td><b>{nome(c)}</b><div style={{ fontSize: 11, color: "var(--ink3)" }}>{c.mat ? "mat. " + c.mat : "visitante"}</div></td>
        <td style={{ fontSize: 12, color: "var(--ink2)" }}>{c.itens.map((i, k) => { const p = db.produtos.find(x => x.id === i.produtoId); return p ? i.qtd + "× " + p.nome + (k < c.itens.length - 1 ? " · " : "") : ""; })}</td>
        <td className="mono">{brl(totalComanda(db, c))}</td>
        <td><span className={"pill " + (c.status === "aberta" ? "warn" : c.status === "paga" ? "ok" : "info")}>{c.status === "no_plano" ? "no plano" : c.status}</span></td>
      </tr>)}
    </tbody></table>
  </div>;
}

function AdmRel({ db }) {
  const receita = db.caixa.reduce((s, v) => s + v.valor, 0);
  const custo = db.caixa.reduce((s, v) => s + v.custo, 0);
  const lucro = receita - custo;
  const emAberto = db.comandas.filter(c => c.status === "aberta").reduce((s, c) => s + totalComanda(db, c), 0);
  const noPlano = db.faturas.reduce((s, f) => s + f.valor, 0);
  return <>
    <div className="kpis" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
      <div className="kpi"><div className="l">Receita (pago)</div><div className="v">{brl(receita)}</div></div>
      <div className="kpi"><div className="l">Custo</div><div className="v" style={{ color: "var(--ink2)" }}>{brl(custo)}</div></div>
      <div className="kpi"><div className="l">Lucro</div><div className="v" style={{ color: "var(--verdeC)" }}>{brl(lucro)}</div><div className="d">{receita ? Math.round(100 * lucro / receita) : 0}% de margem</div></div>
      <div className="kpi"><div className="l">A receber</div><div className="v" style={{ color: "var(--amarelo)" }}>{brl(emAberto + noPlano)}</div><div className="d">{brl(emAberto)} abertas · {brl(noPlano)} no plano</div></div>
    </div>
    <div className="panel"><h3>Como ler</h3>
      <div style={{ fontSize: 13, color: "var(--ink2)", lineHeight: 1.7 }}>
        Cada venda registra <b style={{ color: "var(--ink)" }}>preço e custo</b> do produto — o lucro sai na hora, sem planilha. Consumo "no plano" entra como a receber na mensalidade do aluno. Estoque baixa automático a cada pedido e alerta quando bate o mínimo.
      </div>
    </div>
  </>;
}

function AdmReplay({ db, up }) {
  const [dest, setDest] = useState({});
  const novos = db.clipes.filter(c => c.status === "novo");
  const enviados = db.clipes.filter(c => c.status === "enviado");
  const enviar = id => {
    const m = (dest[id] || "").trim();
    const alvo = db.usuarios.find(u => u.mat === m && u.tipo === "aluno");
    if (!alvo) { alert("Matrícula de aluno não encontrada: " + m); return; }
    up(d => {
      const c = d.clipes.find(x => x.id === id); c.status = "enviado"; c.mat = m;
      d.posts.unshift({ id: uid("s"), mat: m, texto: "🎥 Replay na " + c.quadra + " — direto do botão!", likes: [], tipo: "replay" });
    });
  };
  const nomeDe = m => (db.usuarios.find(u => u.mat === m) || { nome: m }).nome;
  return <>
    <div className="mh"><div><h2>Replay · Chama o VAR</h2><div className="ms">Clipes de 30s da central de câmeras → você envia pro aluno pela matrícula</div></div></div>
    <div className="kpis" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
      <div className="kpi"><div className="l">Novos clipes</div><div className="v" style={{ color: "var(--amarelo)" }}>{novos.length}</div><div className="d">aguardando envio</div></div>
      <div className="kpi"><div className="l">Enviados</div><div className="v" style={{ color: "var(--verdeC)" }}>{enviados.length}</div><div className="d">no app dos alunos</div></div>
      <div className="kpi"><div className="l">Backup</div><div className="v">7 dias</div><div className="d">apaga automático</div></div>
    </div>
    <div className="panel"><h3>Clipes recebidos da central</h3>
      <table><thead><tr><th>Clipe</th><th>Quadra · hora</th><th>Enviar para matrícula</th><th></th></tr></thead><tbody>
        {novos.map(c => <tr key={c.id}>
          <td>🎥 <b>{c.id.toUpperCase()}</b><div style={{ fontSize: 11, color: "var(--ink3)" }}>logo + patrocinadores aplicados</div></td>
          <td>{c.quadra} · {c.hora} ({c.data})</td>
          <td><input style={{ maxWidth: 130, padding: "8px 10px" }} placeholder="ex: 0042" value={dest[c.id] || ""} onChange={e => setDest(s => ({ ...s, [c.id]: e.target.value }))} /></td>
          <td style={{ textAlign: "right" }}><button className="btn xs amar" onClick={() => enviar(c.id)}>Enviar</button></td>
        </tr>)}
        {novos.length === 0 && <tr><td colSpan={4} style={{ color: "var(--ink3)" }}>Nenhum clipe novo. Quando a central estiver ligada, cada aperto de botão cria uma linha aqui.</td></tr>}
      </tbody></table>
    </div>
    <div className="panel"><h3>Enviados</h3>
      <table><tbody>{enviados.map(c => <tr key={c.id}><td>🎥 {c.quadra} · {c.hora}</td><td>→ <b>{nomeDe(c.mat)}</b> (mat. {c.mat})</td><td style={{ textAlign: "right" }}><span className="pill ok">no app do aluno</span></td></tr>)}</tbody></table>
    </div>
    <div className="panel"><h3>Patrocinadores no vídeo</h3>
      <div className="formline">
        <div className="field" style={{ flex: 1 }}><label>Marcas exibidas no overlay</label><input value={db.patrocinadores} onChange={e => up(d => { d.patrocinadores = e.target.value; })} /></div>
      </div>
      <div style={{ fontSize: 12, color: "var(--ink3)", marginTop: 9 }}>A central aplica a logo Arena 01 + estes patrocinadores em todo clipe, já em formato de rede social (9:16). Integração da central: os clipes chegam aqui via API quando o hardware estiver instalado.</div>
    </div>
  </>;
}
