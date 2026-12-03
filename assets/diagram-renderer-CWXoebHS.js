const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/mermaid.core-Cg9kJTYI.js","assets/index-Bu6XNqYu.js","assets/index-aA4mCu3e.css"])))=>i.map(i=>d[i]);
import{Ac as e,Et as t,Gt as n,Mt as r,Or as i,Ot as a,Rt as o,Wt as s,ao as c,as as l,hn as u,jn as d,un as f,wc as p,xn as m,zt as h}from"./index-Bu6XNqYu.js";import{t as g}from"./maximize-2-BPDJvOTm.js";import{n as _,s as v}from"./ui-Bw-M928f.js";var y=e(p(),1),b=i(),x={flow:{label:`Flowchart`,code:`flowchart TD
  A[Drop a file] --> B{Is it a PDF?}
  B -- Yes --> C[Open PDF tools]
  B -- No --> D[Pick a converter]
  C --> E[Download result]
  D --> E`},seq:{label:`Sequence`,code:`sequenceDiagram
  participant U as You
  participant B as Browser
  participant W as Worker
  U->>B: Drop file
  B->>W: Process on device
  W-->>B: Result
  B-->>U: Download
  Note over B,W: Nothing is uploaded`},class:{label:`Class`,code:`classDiagram
  class Tool {
    +string slug
    +string name
    +run(file) Blob
  }
  class Converter
  class Viewer
  Tool <|-- Converter
  Tool <|-- Viewer`},state:{label:`State`,code:`stateDiagram-v2
  [*] --> Idle
  Idle --> Working: file dropped
  Working --> Done: finished
  Working --> Error: failed
  Error --> Idle: try again
  Done --> [*]`},er:{label:`Database (ER)`,code:`erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ LINE_ITEM : contains
  PRODUCT ||--o{ LINE_ITEM : "is in"
  CUSTOMER {
    int id
    string name
  }`},gantt:{label:`Gantt`,code:`gantt
  title Launch plan
  dateFormat YYYY-MM-DD
  section Build
  Design      :a1, 2026-11-02, 5d
  Code        :a2, after a1, 10d
  section Ship
  Testing     :after a2, 4d
  Release     :milestone, 2026-11-23, 0d`},pie:{label:`Pie`,code:`pie title Where time goes
  "Meetings" : 30
  "Deep work" : 45
  "Email" : 15
  "Breaks" : 10`},mind:{label:`Mind map`,code:`mindmap
  root((OpenFile))
    PDF
      Merge
      Split
    Media
      Video
      Audio
    Data
      CSV
      JSON`},time:{label:`Timeline`,code:`timeline
  title Project history
  2024 : Idea : First tools
  2025 : 100 tools : Desktop app
  2026 : 400 tools : Mobile app`},git:{label:`Git graph`,code:`gitGraph
  commit
  branch feature
  checkout feature
  commit
  commit
  checkout main
  merge feature
  commit`},journey:{label:`User journey`,code:`journey
  title Converting a file
  section Find
    Search tool: 5: You
  section Use
    Drop file: 4: You
    Wait: 3: You
    Download: 5: You`},quad:{label:`Quadrant`,code:`quadrantChart
  title Effort vs value
  x-axis Low effort --> High effort
  y-axis Low value --> High value
  quadrant-1 Plan
  quadrant-2 Do now
  quadrant-3 Skip
  quadrant-4 Delegate
  Dark mode: [0.3, 0.8]
  Rewrite: [0.9, 0.6]
  Typos: [0.1, 0.2]`}},S={gold:{darkMode:!0,background:`#0B0D10`,primaryColor:`#1C2A2A`,primaryBorderColor:`#F5A524`,primaryTextColor:`#F5F3EE`,secondaryColor:`#10262C`,tertiaryColor:`#171A1F`,lineColor:`#9AA0A6`,textColor:`#F5F3EE`,mainBkg:`#1C2A2A`,nodeBorder:`#F5A524`,clusterBkg:`#14171C`,clusterBorder:`#2A2F37`,actorBkg:`#1C2A2A`,actorBorder:`#F5A524`,actorTextColor:`#F5F3EE`,signalColor:`#9AA0A6`,signalTextColor:`#F5F3EE`,noteBkgColor:`#10262C`,noteBorderColor:`#22D3EE`,noteTextColor:`#F5F3EE`,pie1:`#F5A524`,pie2:`#14B8A6`,pie3:`#38BDF8`,pie4:`#84CC16`,pie5:`#F97316`,pie6:`#22D3EE`,git0:`#F5A524`,git1:`#14B8A6`,git2:`#38BDF8`,git3:`#84CC16`,cScale0:`#F5A524`,cScale1:`#14B8A6`,cScale2:`#38BDF8`,cScale3:`#84CC16`,cScale4:`#F97316`,cScale5:`#22D3EE`},light:{darkMode:!1,background:`#FFFFFF`,primaryColor:`#CCFBF1`,primaryBorderColor:`#0F766E`,primaryTextColor:`#0B1D1C`,secondaryColor:`#E0F2FE`,tertiaryColor:`#FEF3C7`,lineColor:`#4B5563`,textColor:`#111827`,mainBkg:`#CCFBF1`,nodeBorder:`#0F766E`,clusterBkg:`#F8FAFC`,clusterBorder:`#CBD5E1`,actorBkg:`#CCFBF1`,actorBorder:`#0F766E`,noteBkgColor:`#FEF3C7`,noteBorderColor:`#F5A524`,pie1:`#F5A524`,pie2:`#14B8A6`,pie3:`#38BDF8`,pie4:`#84CC16`,pie5:`#F97316`,pie6:`#22D3EE`,git0:`#0F766E`,git1:`#F5A524`,git2:`#0284C7`,git3:`#65A30D`,cScale0:`#FDE68A`,cScale1:`#99F6E4`,cScale2:`#BAE6FD`,cScale3:`#D9F99D`,cScale4:`#FED7AA`,cScale5:`#A5F3FC`},mono:{darkMode:!1,background:`#FFFFFF`,primaryColor:`#F3F4F6`,primaryBorderColor:`#111827`,primaryTextColor:`#111827`,secondaryColor:`#E5E7EB`,tertiaryColor:`#F9FAFB`,lineColor:`#111827`,textColor:`#111827`,mainBkg:`#F3F4F6`,nodeBorder:`#111827`,pie1:`#111827`,pie2:`#4B5563`,pie3:`#9CA3AF`,pie4:`#D1D5DB`,pie5:`#6B7280`,pie6:`#E5E7EB`,cScale0:`#E5E7EB`,cScale1:`#D1D5DB`,cScale2:`#F3F4F6`,git0:`#111827`,git1:`#4B5563`,git2:`#9CA3AF`}},C=0;function w(){let[e,i]=(0,y.useState)(`flow`),[p,w]=(0,y.useState)(x.flow.code),[T,E]=(0,y.useState)(`gold`),[D,O]=(0,y.useState)(``),[k,A]=(0,y.useState)(null),[j,M]=(0,y.useState)(2),N=(0,y.useRef)(null);(0,y.useEffect)(()=>{let e=!1,t=setTimeout(async()=>{try{let t=(await u(async()=>{let{default:e}=await import(`./mermaid.core-Cg9kJTYI.js`);return{default:e}},__vite__mapDeps([0,1,2]))).default;t.initialize({startOnLoad:!1,securityLevel:`strict`,theme:`base`,htmlLabels:!1,flowchart:{htmlLabels:!1},fontFamily:`Inter, Arial, sans-serif`,themeVariables:{...S[T],fontFamily:`Inter, Arial, sans-serif`}}),await t.parse(p);let{svg:n}=await t.render(`of-diagram-${++C}`,p);e||(O(n),A(null))}catch(t){document.querySelectorAll(`[id^="dof-diagram-"]`).forEach(e=>e.remove()),e||A(String(t?.message||t).split(`
`).slice(0,4).join(`
`))}},350);return()=>{e=!0,clearTimeout(t)}},[p,T]);let P=(0,y.useMemo)(()=>D?new Blob([D],{type:`image/svg+xml`}):null,[D]),F=v(P),I=async e=>{if(!P)return;let t=URL.createObjectURL(P),n=new Image;try{n.src=t,await n.decode()}catch{URL.revokeObjectURL(t),f(`Could not draw the picture.`,`error`);return}let r=D.match(/viewBox="([-\d.\s]+)"/)?.[1]?.split(/\s+/).map(Number),i=r?.[2]||n.naturalWidth||800,a=r?.[3]||n.naturalHeight||600,o=document.createElement(`canvas`);o.width=Math.round(i*j),o.height=Math.round(a*j);let s=o.getContext(`2d`);(e===`image/jpeg`||T===`gold`)&&(s.fillStyle=S[T].background,s.fillRect(0,0,o.width,o.height)),s.drawImage(n,0,0,o.width,o.height),URL.revokeObjectURL(t),o.toBlob(t=>t?m(t,`diagram.${e===`image/png`?`png`:`jpg`}`):f(`Could not save the picture.`,`error`),e,.93)};return(0,b.jsx)(n,{main:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{ref:N,className:`grid min-h-80 place-items-center overflow-auto rounded-2xl border border-border p-4`,style:{background:S[T].background},children:[F&&(0,b.jsx)(`img`,{src:d(F),alt:`Diagram`,className:`max-h-[60vh] max-w-full`}),!F&&!k&&(0,b.jsx)(`span`,{className:`text-sm text-muted`,children:`Drawing`})]}),k&&(0,b.jsx)(`pre`,{className:`whitespace-pre-wrap rounded-xl border border-danger/40 bg-danger/5 p-3 text-xs text-danger`,children:k}),(0,b.jsx)(s,{value:p,onChange:e=>w(e.target.value),spellCheck:!1,"aria-label":`Diagram code`,className:`min-h-60`}),(0,b.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,b.jsx)(_,{accept:`.mmd,.mermaid,.md,.txt`,onFiles:async e=>{let t=await e[0].text();w(t.match(/```mermaid\n([\s\S]*?)```/)?.[1]??t)},label:`Open .mmd file`}),(0,b.jsx)(a,{text:p,label:`Copy code`})]})]}),side:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(r,{label:`Start from`,children:(0,b.jsx)(h,{value:e,onChange:e=>{i(e),w(x[e].code)},options:Object.entries(x).map(([e,t])=>({value:e,label:t.label}))})}),(0,b.jsx)(r,{label:`Colours`,children:(0,b.jsx)(o,{value:T,onChange:E,options:[{value:`gold`,label:`Dark`},{value:`light`,label:`Light`},{value:`mono`,label:`Print`}]})}),(0,b.jsx)(r,{label:`Picture size`,children:(0,b.jsx)(o,{value:String(j),onChange:e=>M(+e),options:[`1`,`2`,`3`,`4`].map(e=>({value:e,label:e+`x`}))})}),(0,b.jsx)(t,{size:`lg`,className:`w-full`,icon:(0,b.jsx)(c,{className:`size-5`}),disabled:!D,onClick:()=>I(`image/png`),children:`Download PNG`}),(0,b.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,b.jsx)(t,{size:`sm`,variant:`outline`,icon:(0,b.jsx)(l,{className:`size-4`}),disabled:!D,onClick:()=>m(new Blob([D],{type:`image/svg+xml`}),`diagram.svg`),children:`SVG`}),(0,b.jsx)(t,{size:`sm`,variant:`outline`,icon:(0,b.jsx)(l,{className:`size-4`}),disabled:!D,onClick:()=>I(`image/jpeg`),children:`JPG`}),(0,b.jsx)(t,{size:`sm`,variant:`outline`,icon:(0,b.jsx)(g,{className:`size-4`}),disabled:!F,onClick:()=>N.current?.requestFullscreen?.(),children:`Full screen`})]}),(0,b.jsx)(`p`,{className:`text-xs text-muted`,children:`Write diagrams as text with Mermaid syntax. The picture redraws as you type, and the same code works in GitHub, GitLab and Notion.`})]})})}export{w as default};