import{Ac as e,Dt as t,Ft as n,Or as r,Rt as i,Wt as a,jt as o,kt as s,wc as c}from"./index-Bu6XNqYu.js";import{C as l,D as u,F as d,I as f,O as p,P as m,T as h,a as g,d as _}from"./study-BeXYYdTl.js";import{i as v,t as y}from"./ui-DbveHHxD.js";var b=e(c(),1),x=r(),S=`@article{verma2024,
  author = {Verma, Rahul and Chen, Li},
  title = {Fast {PDF} rendering on low end phones},
  journal = {Mobile Systems Review},
  year = {2024}, volume = {8}, number = {2}, pages = {101--117},
  doi = {10.5555/msr.2024.101}
}
@book{knuth1997,
  author = {Knuth, Donald E.},
  title = {The Art of Computer Programming},
  publisher = {Addison-Wesley}, address = {Boston}, year = {1997}, edition = {3}
}`;function C(){let[e,r]=(0,b.useState)(S),[c,C]=(0,b.useState)(`ris`),w=(0,b.useMemo)(()=>{let t=_(e);try{if(!t)return{refs:[],f:t,e:e.trim()?`Could not tell the format. Paste BibTeX (@article{...}), RIS (TY  - JOUR) or CSL JSON.`:null};let n=t===`bibtex`?l(e):t===`ris`?u(e):h(e);return{refs:n,f:t,e:n.length?null:`No references found.`}}catch(e){return{refs:[],f:t,e:e.message}}},[e]),T=c===`ris`?f(w.refs):c===`bibtex`?m(w.refs):c===`csl`?d(w.refs):w.refs.map((e,t)=>p(g(e,c,t+1))).join(`

`),E=c===`ris`?`ris`:c===`bibtex`?`bib`:c===`csl`?`json`:`txt`;return(0,x.jsxs)(`div`,{className:`space-y-4`,children:[(0,x.jsxs)(`div`,{className:`grid gap-3 lg:grid-cols-[1fr_260px]`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(n,{hint:w.f?`${w.f.toUpperCase()}, ${w.refs.length} references`:``,children:`Paste BibTeX, RIS or CSL JSON`}),(0,x.jsx)(a,{"aria-label":`Paste BibTeX, RIS or CSL JSON`,value:e,onChange:e=>r(e.target.value),className:`min-h-56`})]}),(0,x.jsx)(s,{compact:!0,multiple:!0,accept:`.bib,.ris,.json,.txt,.enw`,onFiles:async e=>r((await Promise.all(e.map(e=>e.text()))).join(`

`)),label:`Or drop .bib, .ris or .json files`,sub:`From Zotero, Mendeley, EndNote, Google Scholar`})]}),(0,x.jsx)(o,{error:w.e}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(n,{children:`Convert to`}),(0,x.jsx)(i,{value:c,onChange:C,options:[{value:`ris`,label:`RIS`},{value:`bibtex`,label:`BibTeX`},{value:`csl`,label:`CSL JSON`},{value:`apa`,label:`APA list`},{value:`mla`,label:`MLA list`},{value:`chicago`,label:`Chicago list`},{value:`harvard`,label:`Harvard list`},{value:`ieee`,label:`IEEE list`}]})]}),(0,x.jsx)(v,{title:`${w.refs.length} references`,text:T,filename:`references.${E}`}),[`apa`,`mla`,`chicago`,`harvard`,`ieee`,`vancouver`].includes(c)&&w.refs.length>0&&(0,x.jsx)(t,{className:`space-y-2 font-serif text-[15px]`,children:w.refs.map((e,t)=>(0,x.jsx)(`p`,{className:`pl-8 -indent-8`,children:(0,x.jsx)(y,{text:g(e,c,t+1)})},t))})]})}export{C as default};