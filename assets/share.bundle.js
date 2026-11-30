(()=>{/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Te=([l,s,m])=>{let a=document.createElementNS("http://www.w3.org/2000/svg",l);return Object.keys(s).forEach(f=>{a.setAttribute(f,String(s[f]))}),m!=null&&m.length&&m.forEach(f=>{let n=Te(f);a.appendChild(n)}),a},V=(l,s={})=>{let a={..._,...s};return Te(["svg",a,l])};/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var be=(...l)=>{let s=new Set;for(let m of l)if(typeof m=="string")for(let a of m.split(/\s+/))a&&s.add(a);return[...s].join(" ")};/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fe=l=>{if(l==null||typeof l!="object")return!1;for(let s in l)if(Object.prototype.hasOwnProperty.call(l,s)&&(s.startsWith("aria-")||s==="role"||s==="title")&&l[s]!=null)return!0;return!1};/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Re=l=>{let s="",m=!1;for(let a of l){if(a==="-"||a==="_"||a<=" "){m=s.length>0;continue}s.length===0?s+=a.toLowerCase():s+=m?a.toUpperCase():a,m=!1}return s};/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qe=l=>{let s=Re(l);return s.charAt(0).toUpperCase()+s.slice(1)};/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var We=l=>Array.from(l.attributes).reduce((s,m)=>(s[m.name]=m.value,s),{}),ve=l=>typeof l=="string"?l.split(" ").filter(Boolean):!l||!l.class?[]:l.class&&typeof l.class=="string"?l.class.split(" ").filter(Boolean):l.class&&Array.isArray(l.class)?l.class.filter(Boolean):[],Z=(l,{nameAttr:s,icons:m,attrs:a})=>{var y;let f=l.getAttribute(s);if(f==null)return;let n=qe(f),t=m[n];if(!t)return console.warn(`${l.outerHTML} icon name was not found in the provided icons object.`);let e=We(l),x=Fe(e)?{}:{"aria-hidden":"true"},C={..._,"data-lucide":f,...x,...a,...e},g=ve(e),c=ve(a),i=be("lucide",`lucide-${f}`,...g,...c);i&&Object.assign(C,{class:i});let A=V(t,C);return(y=l.parentNode)==null?void 0:y.replaceChild(A,l)};/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Q=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var J=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var j=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Y=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 12a9 3 0 0 0 5 2.69"}],["path",{d:"M21 9.3V5"}],["path",{d:"M3 5v14a9 3 0 0 0 6.47 2.88"}],["path",{d:"M12 12v4h4"}],["path",{d:"M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ee=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var te=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ae=[["path",{d:"M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 12v-1"}],["path",{d:"M8 18v-2"}],["path",{d:"M8 7V6"}],["circle",{cx:"8",cy:"20",r:"2"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var re=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["circle",{cx:"10",cy:"12",r:"2"}],["path",{d:"m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var oe=[["path",{d:"M11.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v10.35"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M8 20v-7l3 1.474"}],["circle",{cx:"6",cy:"20",r:"2"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fe=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var W=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var le=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var se=[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{d:"M12 10v6"}],["path",{d:"m9 13 3-3 3 3"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ue=[["path",{d:"M10 16h.01"}],["path",{d:"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["path",{d:"M21.946 12.013H2.054"}],["path",{d:"M6 16h.01"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var de=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var z=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pe=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M12 8v6"}],["path",{d:"M9 11h6"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var me=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xe=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ne=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"}],["path",{d:"M12 22V12"}],["polyline",{points:"3.29 7 12 12 20.71 7"}],["path",{d:"m7.5 4.27 9 5.15"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ie=[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ce=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var he=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3"}],["path",{d:"M21 21v.01"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7"}],["path",{d:"M3 12h.01"}],["path",{d:"M12 3h.01"}],["path",{d:"M12 16v.01"}],["path",{d:"M16 12h1"}],["path",{d:"M21 12v.01"}],["path",{d:"M12 21v-1"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ce=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ge=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"}],["path",{d:"m21.854 2.147-10.94 10.939"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Se=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var we=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ae=[["path",{d:"m2 2 20 20"}],["path",{d:"M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71"}],["path",{d:"M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Me=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ke=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var X=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var I=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Pe=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Le=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.79.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Be=({icons:l={},nameAttr:s="data-lucide",attrs:m={},root:a=document,inTemplates:f}={})=>{if(!Object.values(l).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof a=="undefined")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(a.querySelectorAll(`[${s}]`)).forEach(t=>Z(t,{nameAttr:s,icons:l,attrs:m})),f&&Array.from(a.querySelectorAll("template")).forEach(e=>Be({icons:l,nameAttr:s,attrs:m,root:e.content,inTemplates:f})),s==="data-lucide"){let t=a.querySelectorAll("[icon-name]");t.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(t).forEach(e=>Z(e,{nameAttr:"icon-name",icons:l,attrs:m})))}};var U=function(l,s){let f=l,n=G[s],t=null,e=0,x=null,C=[],g={},c=function(o,p){e=f*4+17,t=(function(r){let d=new Array(r);for(let u=0;u<r;u+=1){d[u]=new Array(r);for(let h=0;h<r;h+=1)d[u][h]=null}return d})(e),i(0,0),i(e-7,0),i(0,e-7),B(),y(),R(o,p),f>=7&&T(o),x==null&&(x=Ne(f,n,C)),F(x,p)},i=function(o,p){for(let r=-1;r<=7;r+=1)if(!(o+r<=-1||e<=o+r))for(let d=-1;d<=7;d+=1)p+d<=-1||e<=p+d||(0<=r&&r<=6&&(d==0||d==6)||0<=d&&d<=6&&(r==0||r==6)||2<=r&&r<=4&&2<=d&&d<=4?t[o+r][p+d]=!0:t[o+r][p+d]=!1)},A=function(){let o=0,p=0;for(let r=0;r<8;r+=1){c(!0,r);let d=H.getLostPoint(g);(r==0||o>d)&&(o=d,p=r)}return p},y=function(){for(let o=8;o<e-8;o+=1)t[o][6]==null&&(t[o][6]=o%2==0);for(let o=8;o<e-8;o+=1)t[6][o]==null&&(t[6][o]=o%2==0)},B=function(){let o=H.getPatternPosition(f);for(let p=0;p<o.length;p+=1)for(let r=0;r<o.length;r+=1){let d=o[p],u=o[r];if(t[d][u]==null)for(let h=-2;h<=2;h+=1)for(let S=-2;S<=2;S+=1)h==-2||h==2||S==-2||S==2||h==0&&S==0?t[d+h][u+S]=!0:t[d+h][u+S]=!1}},T=function(o){let p=H.getBCHTypeNumber(f);for(let r=0;r<18;r+=1){let d=!o&&(p>>r&1)==1;t[Math.floor(r/3)][r%3+e-8-3]=d}for(let r=0;r<18;r+=1){let d=!o&&(p>>r&1)==1;t[r%3+e-8-3][Math.floor(r/3)]=d}},R=function(o,p){let r=n<<3|p,d=H.getBCHTypeInfo(r);for(let u=0;u<15;u+=1){let h=!o&&(d>>u&1)==1;u<6?t[u][8]=h:u<8?t[u+1][8]=h:t[e-15+u][8]=h}for(let u=0;u<15;u+=1){let h=!o&&(d>>u&1)==1;u<8?t[8][e-u-1]=h:u<9?t[8][15-u-1+1]=h:t[8][15-u-1]=h}t[e-8][8]=!o},F=function(o,p){let r=-1,d=e-1,u=7,h=0,S=H.getMaskFunction(p);for(let M=e-1;M>0;M-=2)for(M==6&&(M-=1);;){for(let k=0;k<2;k+=1)if(t[d][M-k]==null){let L=!1;h<o.length&&(L=(o[h]>>>u&1)==1),S(d,M-k)&&(L=!L),t[d][M-k]=L,u-=1,u==-1&&(h+=1,u=7)}if(d+=r,d<0||e<=d){d-=r,r=-r;break}}},Ge=function(o,p){let r=0,d=0,u=0,h=new Array(p.length),S=new Array(p.length);for(let w=0;w<p.length;w+=1){let P=p[w].dataCount,b=p[w].totalCount-P;d=Math.max(d,P),u=Math.max(u,b),h[w]=new Array(P);for(let q=0;q<h[w].length;q+=1)h[w][q]=255&o.getBuffer()[q+r];r+=P;let K=H.getErrorCorrectPolynomial(b),De=N(h[w],K.getLength()-1).mod(K);S[w]=new Array(K.getLength()-1);for(let q=0;q<S[w].length;q+=1){let ye=q+De.getLength()-S[w].length;S[w][q]=ye>=0?De.getAt(ye):0}}let M=0;for(let w=0;w<p.length;w+=1)M+=p[w].totalCount;let k=new Array(M),L=0;for(let w=0;w<d;w+=1)for(let P=0;P<p.length;P+=1)w<h[P].length&&(k[L]=h[P][w],L+=1);for(let w=0;w<u;w+=1)for(let P=0;P<p.length;P+=1)w<S[P].length&&(k[L]=S[P][w],L+=1);return k},Ne=function(o,p,r){let d=He.getRSBlocks(o,p),u=Ee();for(let S=0;S<r.length;S+=1){let M=r[S];u.put(M.getMode(),4),u.put(M.getLength(),H.getLengthInBits(M.getMode(),o)),M.write(u)}let h=0;for(let S=0;S<d.length;S+=1)h+=d[S].dataCount;if(u.getLengthInBits()>h*8)throw"code length overflow. ("+u.getLengthInBits()+">"+h*8+")";for(u.getLengthInBits()+4<=h*8&&u.put(0,4);u.getLengthInBits()%8!=0;)u.putBit(!1);for(;!(u.getLengthInBits()>=h*8||(u.put(236,8),u.getLengthInBits()>=h*8));)u.put(17,8);return Ge(u,d)};g.addData=function(o,p){p=p||"Byte";let r=null;switch(p){case"Numeric":r=ze(o);break;case"Alphanumeric":r=Xe(o);break;case"Byte":r=Ke(o);break;case"Kanji":r=Ze(o);break;default:throw"mode:"+p}C.push(r),x=null},g.isDark=function(o,p){if(o<0||e<=o||p<0||e<=p)throw o+","+p;return t[o][p]},g.getModuleCount=function(){return e},g.make=function(){if(f<1){let o=1;for(;o<40;o++){let p=He.getRSBlocks(o,n),r=Ee();for(let u=0;u<C.length;u++){let h=C[u];r.put(h.getMode(),4),r.put(h.getLength(),H.getLengthInBits(h.getMode(),o)),h.write(r)}let d=0;for(let u=0;u<p.length;u++)d+=p[u].dataCount;if(r.getLengthInBits()<=d*8)break}f=o}c(!1,A())},g.createTableTag=function(o,p){o=o||2,p=typeof p=="undefined"?o*4:p;let r="";r+='<table style="',r+=" border-width: 0px; border-style: none;",r+=" border-collapse: collapse;",r+=" padding: 0px; margin: "+p+"px;",r+='">',r+="<tbody>";for(let d=0;d<g.getModuleCount();d+=1){r+="<tr>";for(let u=0;u<g.getModuleCount();u+=1)r+='<td style="',r+=" border-width: 0px; border-style: none;",r+=" border-collapse: collapse;",r+=" padding: 0px; margin: 0px;",r+=" width: "+o+"px;",r+=" height: "+o+"px;",r+=" background-color: ",r+=g.isDark(d,u)?"#000000":"#ffffff",r+=";",r+='"/>';r+="</tr>"}return r+="</tbody>",r+="</table>",r},g.createSvgTag=function(o,p,r,d){let u={};typeof arguments[0]=="object"&&(u=arguments[0],o=u.cellSize,p=u.margin,r=u.alt,d=u.title),o=o||2,p=typeof p=="undefined"?o*4:p,r=typeof r=="string"?{text:r}:r||{},r.text=r.text||null,r.id=r.text?r.id||"qrcode-description":null,d=typeof d=="string"?{text:d}:d||{},d.text=d.text||null,d.id=d.text?d.id||"qrcode-title":null;let h=g.getModuleCount()*o+p*2,S,M,k,L,w="",P;for(P="l"+o+",0 0,"+o+" -"+o+",0 0,-"+o+"z ",w+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',w+=u.scalable?"":' width="'+h+'px" height="'+h+'px"',w+=' viewBox="0 0 '+h+" "+h+'" ',w+=' preserveAspectRatio="xMinYMin meet"',w+=d.text||r.text?' role="img" aria-labelledby="'+O([d.id,r.id].join(" ").trim())+'"':"",w+=">",w+=d.text?'<title id="'+O(d.id)+'">'+O(d.text)+"</title>":"",w+=r.text?'<description id="'+O(r.id)+'">'+O(r.text)+"</description>":"",w+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',w+='<path d="',k=0;k<g.getModuleCount();k+=1)for(L=k*o+p,S=0;S<g.getModuleCount();S+=1)g.isDark(k,S)&&(M=S*o+p,w+="M"+M+","+L+P);return w+='" stroke="transparent" fill="black"/>',w+="</svg>",w},g.createDataURL=function(o,p){o=o||2,p=typeof p=="undefined"?o*4:p;let r=g.getModuleCount()*o+p*2,d=p,u=r-p;return Ye(r,r,function(h,S){if(d<=h&&h<u&&d<=S&&S<u){let M=Math.floor((h-d)/o),k=Math.floor((S-d)/o);return g.isDark(k,M)?0:1}else return 1})},g.createImgTag=function(o,p,r){o=o||2,p=typeof p=="undefined"?o*4:p;let d=g.getModuleCount()*o+p*2,u="";return u+="<img",u+=' src="',u+=g.createDataURL(o,p),u+='"',u+=' width="',u+=d,u+='"',u+=' height="',u+=d,u+='"',r&&(u+=' alt="',u+=O(r),u+='"'),u+="/>",u};let O=function(o){let p="";for(let r=0;r<o.length;r+=1){let d=o.charAt(r);switch(d){case"<":p+="&lt;";break;case">":p+="&gt;";break;case"&":p+="&amp;";break;case'"':p+="&quot;";break;default:p+=d;break}}return p},_e=function(o){o=typeof o=="undefined"?2:o;let r=g.getModuleCount()*1+o*2,d=o,u=r-o,h,S,M,k,L,w={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},P={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},b="";for(h=0;h<r;h+=2){for(M=Math.floor((h-d)/1),k=Math.floor((h+1-d)/1),S=0;S<r;S+=1)L="\u2588",d<=S&&S<u&&d<=h&&h<u&&g.isDark(M,Math.floor((S-d)/1))&&(L=" "),d<=S&&S<u&&d<=h+1&&h+1<u&&g.isDark(k,Math.floor((S-d)/1))?L+=" ":L+="\u2588",b+=o<1&&h+1>=u?P[L]:w[L];b+=`
`}return r%2&&o>0?b.substring(0,b.length-r-1)+Array(r+1).join("\u2580"):b.substring(0,b.length-1)};return g.createASCII=function(o,p){if(o=o||1,o<2)return _e(p);o-=1,p=typeof p=="undefined"?o*2:p;let r=g.getModuleCount()*o+p*2,d=p,u=r-p,h,S,M,k,L=Array(o+1).join("\u2588\u2588"),w=Array(o+1).join("  "),P="",b="";for(h=0;h<r;h+=1){for(M=Math.floor((h-d)/o),b="",S=0;S<r;S+=1)k=1,d<=S&&S<u&&d<=h&&h<u&&g.isDark(M,Math.floor((S-d)/o))&&(k=0),b+=k?L:w;for(M=0;M<o;M+=1)P+=b+`
`}return P.substring(0,P.length-1)},g.renderTo2dContext=function(o,p){p=p||2;let r=g.getModuleCount();for(let d=0;d<r;d++)for(let u=0;u<r;u++)o.fillStyle=g.isDark(d,u)?"black":"white",o.fillRect(u*p,d*p,p,p)},g};U.stringToBytes=function(l){let s=[];for(let m=0;m<l.length;m+=1){let a=l.charCodeAt(m);s.push(a&255)}return s};U.createStringToBytes=function(l,s){let m=(function(){let f=Je(l),n=function(){let x=f.read();if(x==-1)throw"eof";return x},t=0,e={};for(;;){let x=f.read();if(x==-1)break;let C=n(),g=n(),c=n(),i=String.fromCharCode(x<<8|C),A=g<<8|c;e[i]=A,t+=1}if(t!=s)throw t+" != "+s;return e})(),a=63;return function(f){let n=[];for(let t=0;t<f.length;t+=1){let e=f.charCodeAt(t);if(e<128)n.push(e);else{let x=m[f.charAt(t)];typeof x=="number"?(x&255)==x?n.push(x):(n.push(x>>>8),n.push(x&255)):n.push(a)}}return n}};var D={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},G={L:1,M:0,Q:3,H:2},v={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},H=(function(){let l=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],s=1335,m=7973,a=21522,f={},n=function(t){let e=0;for(;t!=0;)e+=1,t>>>=1;return e};return f.getBCHTypeInfo=function(t){let e=t<<10;for(;n(e)-n(s)>=0;)e^=s<<n(e)-n(s);return(t<<10|e)^a},f.getBCHTypeNumber=function(t){let e=t<<12;for(;n(e)-n(m)>=0;)e^=m<<n(e)-n(m);return t<<12|e},f.getPatternPosition=function(t){return l[t-1]},f.getMaskFunction=function(t){switch(t){case v.PATTERN000:return function(e,x){return(e+x)%2==0};case v.PATTERN001:return function(e,x){return e%2==0};case v.PATTERN010:return function(e,x){return x%3==0};case v.PATTERN011:return function(e,x){return(e+x)%3==0};case v.PATTERN100:return function(e,x){return(Math.floor(e/2)+Math.floor(x/3))%2==0};case v.PATTERN101:return function(e,x){return e*x%2+e*x%3==0};case v.PATTERN110:return function(e,x){return(e*x%2+e*x%3)%2==0};case v.PATTERN111:return function(e,x){return(e*x%3+(e+x)%2)%2==0};default:throw"bad maskPattern:"+t}},f.getErrorCorrectPolynomial=function(t){let e=N([1],0);for(let x=0;x<t;x+=1)e=e.multiply(N([1,E.gexp(x)],0));return e},f.getLengthInBits=function(t,e){if(1<=e&&e<10)switch(t){case D.MODE_NUMBER:return 10;case D.MODE_ALPHA_NUM:return 9;case D.MODE_8BIT_BYTE:return 8;case D.MODE_KANJI:return 8;default:throw"mode:"+t}else if(e<27)switch(t){case D.MODE_NUMBER:return 12;case D.MODE_ALPHA_NUM:return 11;case D.MODE_8BIT_BYTE:return 16;case D.MODE_KANJI:return 10;default:throw"mode:"+t}else if(e<41)switch(t){case D.MODE_NUMBER:return 14;case D.MODE_ALPHA_NUM:return 13;case D.MODE_8BIT_BYTE:return 16;case D.MODE_KANJI:return 12;default:throw"mode:"+t}else throw"type:"+e},f.getLostPoint=function(t){let e=t.getModuleCount(),x=0;for(let c=0;c<e;c+=1)for(let i=0;i<e;i+=1){let A=0,y=t.isDark(c,i);for(let B=-1;B<=1;B+=1)if(!(c+B<0||e<=c+B))for(let T=-1;T<=1;T+=1)i+T<0||e<=i+T||B==0&&T==0||y==t.isDark(c+B,i+T)&&(A+=1);A>5&&(x+=3+A-5)}for(let c=0;c<e-1;c+=1)for(let i=0;i<e-1;i+=1){let A=0;t.isDark(c,i)&&(A+=1),t.isDark(c+1,i)&&(A+=1),t.isDark(c,i+1)&&(A+=1),t.isDark(c+1,i+1)&&(A+=1),(A==0||A==4)&&(x+=3)}for(let c=0;c<e;c+=1)for(let i=0;i<e-6;i+=1)t.isDark(c,i)&&!t.isDark(c,i+1)&&t.isDark(c,i+2)&&t.isDark(c,i+3)&&t.isDark(c,i+4)&&!t.isDark(c,i+5)&&t.isDark(c,i+6)&&(x+=40);for(let c=0;c<e;c+=1)for(let i=0;i<e-6;i+=1)t.isDark(i,c)&&!t.isDark(i+1,c)&&t.isDark(i+2,c)&&t.isDark(i+3,c)&&t.isDark(i+4,c)&&!t.isDark(i+5,c)&&t.isDark(i+6,c)&&(x+=40);let C=0;for(let c=0;c<e;c+=1)for(let i=0;i<e;i+=1)t.isDark(i,c)&&(C+=1);let g=Math.abs(100*C/e/e-50)/5;return x+=g*10,x},f})(),E=(function(){let l=new Array(256),s=new Array(256);for(let a=0;a<8;a+=1)l[a]=1<<a;for(let a=8;a<256;a+=1)l[a]=l[a-4]^l[a-5]^l[a-6]^l[a-8];for(let a=0;a<255;a+=1)s[l[a]]=a;let m={};return m.glog=function(a){if(a<1)throw"glog("+a+")";return s[a]},m.gexp=function(a){for(;a<0;)a+=255;for(;a>=256;)a-=255;return l[a]},m})(),N=function(l,s){if(typeof l.length=="undefined")throw l.length+"/"+s;let m=(function(){let f=0;for(;f<l.length&&l[f]==0;)f+=1;let n=new Array(l.length-f+s);for(let t=0;t<l.length-f;t+=1)n[t]=l[t+f];return n})(),a={};return a.getAt=function(f){return m[f]},a.getLength=function(){return m.length},a.multiply=function(f){let n=new Array(a.getLength()+f.getLength()-1);for(let t=0;t<a.getLength();t+=1)for(let e=0;e<f.getLength();e+=1)n[t+e]^=E.gexp(E.glog(a.getAt(t))+E.glog(f.getAt(e)));return N(n,0)},a.mod=function(f){if(a.getLength()-f.getLength()<0)return a;let n=E.glog(a.getAt(0))-E.glog(f.getAt(0)),t=new Array(a.getLength());for(let e=0;e<a.getLength();e+=1)t[e]=a.getAt(e);for(let e=0;e<f.getLength();e+=1)t[e]^=E.gexp(E.glog(f.getAt(e))+n);return N(t,0).mod(f)},a},He=(function(){let l=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],s=function(f,n){let t={};return t.totalCount=f,t.dataCount=n,t},m={},a=function(f,n){switch(n){case G.L:return l[(f-1)*4+0];case G.M:return l[(f-1)*4+1];case G.Q:return l[(f-1)*4+2];case G.H:return l[(f-1)*4+3];default:return}};return m.getRSBlocks=function(f,n){let t=a(f,n);if(typeof t=="undefined")throw"bad rs block @ typeNumber:"+f+"/errorCorrectionLevel:"+n;let e=t.length/3,x=[];for(let C=0;C<e;C+=1){let g=t[C*3+0],c=t[C*3+1],i=t[C*3+2];for(let A=0;A<g;A+=1)x.push(s(c,i))}return x},m})(),Ee=function(){let l=[],s=0,m={};return m.getBuffer=function(){return l},m.getAt=function(a){let f=Math.floor(a/8);return(l[f]>>>7-a%8&1)==1},m.put=function(a,f){for(let n=0;n<f;n+=1)m.putBit((a>>>f-n-1&1)==1)},m.getLengthInBits=function(){return s},m.putBit=function(a){let f=Math.floor(s/8);l.length<=f&&l.push(0),a&&(l[f]|=128>>>s%8),s+=1},m},ze=function(l){let s=D.MODE_NUMBER,m=l,a={};a.getMode=function(){return s},a.getLength=function(t){return m.length},a.write=function(t){let e=m,x=0;for(;x+2<e.length;)t.put(f(e.substring(x,x+3)),10),x+=3;x<e.length&&(e.length-x==1?t.put(f(e.substring(x,x+1)),4):e.length-x==2&&t.put(f(e.substring(x,x+2)),7))};let f=function(t){let e=0;for(let x=0;x<t.length;x+=1)e=e*10+n(t.charAt(x));return e},n=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-48;throw"illegal char :"+t};return a},Xe=function(l){let s=D.MODE_ALPHA_NUM,m=l,a={};a.getMode=function(){return s},a.getLength=function(n){return m.length},a.write=function(n){let t=m,e=0;for(;e+1<t.length;)n.put(f(t.charAt(e))*45+f(t.charAt(e+1)),11),e+=2;e<t.length&&n.put(f(t.charAt(e)),6)};let f=function(n){if("0"<=n&&n<="9")return n.charCodeAt(0)-48;if("A"<=n&&n<="Z")return n.charCodeAt(0)-65+10;switch(n){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+n}};return a},Ke=function(l){let s=D.MODE_8BIT_BYTE,m=l,a=U.stringToBytes(l),f={};return f.getMode=function(){return s},f.getLength=function(n){return a.length},f.write=function(n){for(let t=0;t<a.length;t+=1)n.put(a[t],8)},f},Ze=function(l){let s=D.MODE_KANJI,m=l,a=U.stringToBytes;(function(t,e){let x=a(t);if(x.length!=2||(x[0]<<8|x[1])!=e)throw"sjis not supported."})("\u53CB",38726);let f=a(l),n={};return n.getMode=function(){return s},n.getLength=function(t){return~~(f.length/2)},n.write=function(t){let e=f,x=0;for(;x+1<e.length;){let C=(255&e[x])<<8|255&e[x+1];if(33088<=C&&C<=40956)C-=33088;else if(57408<=C&&C<=60351)C-=49472;else throw"illegal char at "+(x+1)+"/"+C;C=(C>>>8&255)*192+(C&255),t.put(C,13),x+=2}if(x<e.length)throw"illegal char at "+(x+1)},n},Oe=function(){let l=[],s={};return s.writeByte=function(m){l.push(m&255)},s.writeShort=function(m){s.writeByte(m),s.writeByte(m>>>8)},s.writeBytes=function(m,a,f){a=a||0,f=f||m.length;for(let n=0;n<f;n+=1)s.writeByte(m[n+a])},s.writeString=function(m){for(let a=0;a<m.length;a+=1)s.writeByte(m.charCodeAt(a))},s.toByteArray=function(){return l},s.toString=function(){let m="";m+="[";for(let a=0;a<l.length;a+=1)a>0&&(m+=","),m+=l[a];return m+="]",m},s},Qe=function(){let l=0,s=0,m=0,a="",f={},n=function(e){a+=String.fromCharCode(t(e&63))},t=function(e){if(e<0)throw"n:"+e;if(e<26)return 65+e;if(e<52)return 97+(e-26);if(e<62)return 48+(e-52);if(e==62)return 43;if(e==63)return 47;throw"n:"+e};return f.writeByte=function(e){for(l=l<<8|e&255,s+=8,m+=1;s>=6;)n(l>>>s-6),s-=6},f.flush=function(){if(s>0&&(n(l<<6-s),l=0,s=0),m%3!=0){let e=3-m%3;for(let x=0;x<e;x+=1)a+="="}},f.toString=function(){return a},f},Je=function(l){let s=l,m=0,a=0,f=0,n={};n.read=function(){for(;f<8;){if(m>=s.length){if(f==0)return-1;throw"unexpected end of file./"+f}let x=s.charAt(m);if(m+=1,x=="=")return f=0,-1;if(x.match(/^\s$/))continue;a=a<<6|t(x.charCodeAt(0)),f+=6}let e=a>>>f-8&255;return f-=8,e};let t=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(e==43)return 62;if(e==47)return 63;throw"c:"+e};return n},je=function(l,s){let m=l,a=s,f=new Array(l*s),n={};n.setPixel=function(C,g,c){f[g*m+C]=c},n.write=function(C){C.writeString("GIF87a"),C.writeShort(m),C.writeShort(a),C.writeByte(128),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(255),C.writeByte(255),C.writeByte(255),C.writeString(","),C.writeShort(0),C.writeShort(0),C.writeShort(m),C.writeShort(a),C.writeByte(0);let g=2,c=e(g);C.writeByte(g);let i=0;for(;c.length-i>255;)C.writeByte(255),C.writeBytes(c,i,255),i+=255;C.writeByte(c.length-i),C.writeBytes(c,i,c.length-i),C.writeByte(0),C.writeString(";")};let t=function(C){let g=C,c=0,i=0,A={};return A.write=function(y,B){if(y>>>B)throw"length over";for(;c+B>=8;)g.writeByte(255&(y<<c|i)),B-=8-c,y>>>=8-c,i=0,c=0;i=y<<c|i,c=c+B},A.flush=function(){c>0&&g.writeByte(i)},A},e=function(C){let g=1<<C,c=(1<<C)+1,i=C+1,A=x();for(let F=0;F<g;F+=1)A.add(String.fromCharCode(F));A.add(String.fromCharCode(g)),A.add(String.fromCharCode(c));let y=Oe(),B=t(y);B.write(g,i);let T=0,R=String.fromCharCode(f[T]);for(T+=1;T<f.length;){let F=String.fromCharCode(f[T]);T+=1,A.contains(R+F)?R=R+F:(B.write(A.indexOf(R),i),A.size()<4095&&(A.size()==1<<i&&(i+=1),A.add(R+F)),R=F)}return B.write(A.indexOf(R),i),B.write(c,i),B.flush(),y.toByteArray()},x=function(){let C={},g=0,c={};return c.add=function(i){if(c.contains(i))throw"dup key:"+i;C[i]=g,g+=1},c.size=function(){return g},c.indexOf=function(i){return C[i]},c.contains=function(i){return typeof C[i]!="undefined"},c};return n},Ye=function(l,s,m){let a=je(l,s);for(let e=0;e<s;e+=1)for(let x=0;x<l;x+=1)a.setPixel(x,e,m(x,e));let f=Oe();a.write(f);let n=Qe(),t=f.toByteArray();for(let e=0;e<t.length;e+=1)n.writeByte(t[e]);return n.flush(),"data:image/gif;base64,"+n},Ue=U,va=U.stringToBytes;var Ve=[["path",{d:"M7 2h8.6a2 2 0 0 1 1.4.6l2.4 2.4a2 2 0 0 1 .6 1.4V20a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"}],["path",{d:"M9 6v3"}],["path",{d:"M12 6v3"}],["path",{d:"M15 6v3"}]];var Ie={ArrowLeft:Q,Check:J,Clipboard:j,Copy:Y,DatabaseBackup:$,Download:ee,Eye:te,File:W,FileArchive:ae,FileImage:re,FileMusic:oe,FileText:fe,Film:le,FolderUp:se,HardDrive:ue,Laptop:de,LoaderCircle:z,MessageSquarePlus:pe,MessagesSquare:me,Monitor:xe,Package:ne,Paperclip:ie,Pencil:ce,QrCode:he,Search:Ce,SdCard:Ve,Send:ge,Server:Se,ShieldCheck:we,ShieldOff:Ae,Smartphone:Me,Tag:ke,Trash:X,TriangleAlert:I,Upload:Pe,X:Le},$e=Object.fromEntries(Object.entries(Ie).map(([l,s])=>[l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),s]));window.shareIcon=(l,s="icon")=>{let m=V($e[l]||W);return m.setAttribute("class",s),m.setAttribute("aria-hidden","true"),m};window.shareQr=l=>{let s=Ue(0,"M");return s.addData(l),s.make(),s.createSvgTag({cellSize:4,margin:0,scalable:!0})};Be({icons:Ie});})();
