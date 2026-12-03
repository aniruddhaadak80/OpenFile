import{Is as e,Jr as t,Ls as n,et as r,nt as i,xo as a}from"./three.core-C3sDzZx_.js";var o=class{parse(o){let s=``,c=0,l=0,u=0,d=new n,f=new r,p=new n,m=new e,h=[];function g(e){let n=0,r=0,o=0,g=e.geometry,_=new t,v=g.getAttribute(`position`),y=g.getAttribute(`normal`),b=g.getAttribute(`uv`),x=g.getAttribute(`color`),S=g.getIndex();if(s+=`o `+e.name+`
`,e.material&&e.material.name&&(s+=`usemtl `+e.material.name+`
`),v!==void 0)for(let t=0,r=v.count;t<r;t++,n++)d.fromBufferAttribute(v,t),d.applyMatrix4(e.matrixWorld),s+=`v `+d.x+` `+d.y+` `+d.z,x!==void 0&&(f.fromBufferAttribute(x,t),i.workingToColorSpace(f,a),s+=` `+f.r+` `+f.g+` `+f.b),s+=`
`;if(b!==void 0)for(let e=0,t=b.count;e<t;e++,o++)m.fromBufferAttribute(b,e),s+=`vt `+m.x+` `+m.y+`
`;if(y!==void 0){_.getNormalMatrix(e.matrixWorld);for(let e=0,t=y.count;e<t;e++,r++)p.fromBufferAttribute(y,e),p.applyMatrix3(_).normalize(),s+=`vn `+p.x+` `+p.y+` `+p.z+`
`}if(S!==null)for(let e=0,t=S.count;e<t;e+=3){for(let t=0;t<3;t++){let n=S.getX(e+t)+1;h[t]=c+n+(y||b?`/`+(b?l+n:``)+(y?`/`+(u+n):``):``)}s+=`f `+h.join(` `)+`
`}else for(let e=0,t=v.count;e<t;e+=3){for(let t=0;t<3;t++){let n=e+t+1;h[t]=c+n+(y||b?`/`+(b?l+n:``)+(y?`/`+(u+n):``):``)}s+=`f `+h.join(` `)+`
`}c+=n,l+=o,u+=r}function _(e){let t=0,n=e.geometry,r=e.type,i=n.getAttribute(`position`),a=n.getIndex();if(s+=`o `+e.name+`
`,i!==void 0)for(let n=0,r=i.count;n<r;n++,t++)d.fromBufferAttribute(i,n),d.applyMatrix4(e.matrixWorld),s+=`v `+d.x+` `+d.y+` `+d.z+`
`;if(r===`Line`){if(s+=`l `,a!==null)for(let e=0,t=a.count;e<t;e++){let t=a.getX(e)+1;s+=c+t+` `}else for(let e=1,t=i.count;e<=t;e++)s+=c+e+` `;s+=`
`}if(r===`LineSegments`){if(a!==null)for(let e=0,t=a.count-1;e<t;e+=2){let t=a.getX(e)+1,n=a.getX(e+1)+1;s+=`l `+(c+t)+` `+(c+n)+`
`}else for(let e=1,t=e+1,n=i.count;e<n;e+=2,t=e+1)s+=`l `+(c+e)+` `+(c+t)+`
`}c+=t}function v(e){let t=0,n=e.geometry,r=n.getAttribute(`position`),o=n.getAttribute(`color`);if(s+=`o `+e.name+`
`,r!==void 0){for(let n=0,c=r.count;n<c;n++,t++)d.fromBufferAttribute(r,n),d.applyMatrix4(e.matrixWorld),s+=`v `+d.x+` `+d.y+` `+d.z,o!==void 0&&(f.fromBufferAttribute(o,n),i.workingToColorSpace(f,a),s+=` `+f.r+` `+f.g+` `+f.b),s+=`
`;s+=`p `;for(let e=1,t=r.count;e<=t;e++)s+=c+e+` `;s+=`
`}c+=t}return o.traverse(function(e){e.isMesh===!0&&g(e),e.isLine===!0&&_(e),e.isPoints===!0&&v(e)}),s}};export{o as OBJExporter};