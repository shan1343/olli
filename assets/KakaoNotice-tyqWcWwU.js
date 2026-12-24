import{r,j as c}from"./react-BR83dhEY.js";/**
 * @license lucide-react v0.552.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),b=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,o,a)=>a?a.toUpperCase():o.toLowerCase()),p=e=>{const t=b(e);return t.charAt(0).toUpperCase()+t.slice(1)},m=(...e)=>e.filter((t,o,a)=>!!t&&t.trim()!==""&&a.indexOf(t)===o).join(" ").trim(),x=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.552.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.552.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=r.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:o=2,absoluteStrokeWidth:a,className:l="",children:i,iconNode:s,...u},n)=>r.createElement("svg",{ref:n,...y,width:t,height:t,stroke:e,strokeWidth:a?Number(o)*24/Number(t):o,className:m("lucide",l),...!i&&!x(u)&&{"aria-hidden":"true"},...u},[...s.map(([k,f])=>r.createElement(k,f)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.552.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=(e,t)=>{const o=r.forwardRef(({className:a,...l},i)=>r.createElement(C,{ref:i,iconNode:t,className:m(`lucide-${v(p(e))}`,`lucide-${e}`,a),...l}));return o.displayName=p(e),o};/**
 * @license lucide-react v0.552.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],j=g("x",w);async function A(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}const E=/KAKAOTALK/i.test(navigator.userAgent),L=e=>"kakaotalk://web/openExternal?url="+encodeURIComponent(e);function K(e,t){const o=()=>{clearTimeout(l),document.removeEventListener("visibilitychange",a),removeEventListener("pagehide",o)},a=()=>{document.hidden&&o()},l=setTimeout(()=>{o(),t()},1500);return document.addEventListener("visibilitychange",a),addEventListener("pagehide",o),location.href=L(e),o}const h="olli.kakao-closed";let d=!1;try{d=sessionStorage.getItem(h)==="1"}catch{}function S(){const[e,t]=r.useState(d),[o,a]=r.useState(),[l,i]=r.useState(!1),s=r.useRef(void 0);if(r.useEffect(()=>()=>{var n;return(n=s.current)==null?void 0:n.call(s)},[]),!E||e||d)return null;const u=location.origin+location.pathname;return c.jsxs("div",{className:"kakao-notice",role:"note",children:[c.jsx("p",{"aria-live":"polite",children:o?"주소를 복사했어요. 크롬이나 사파리 주소창에 붙여 주세요.":o===!1?"아래 주소를 길게 눌러 복사한 뒤 크롬이나 사파리에 붙여 주세요.":l?"열리지 않으면 주소를 복사해 크롬이나 사파리에 붙여 주세요.":"크롬이나 사파리에서 열면 계획이 계속 남아요."}),c.jsx("button",{type:"button",className:"kakao-close","aria-label":"안내 닫기",onClick:()=>{d=!0,t(!0);try{sessionStorage.setItem(h,"1")}catch{}},children:c.jsx(j,{size:18,"aria-hidden":!0})}),o===!1&&c.jsx("input",{readOnly:!0,value:u,"aria-label":"이 앱의 주소",autoFocus:!0,onFocus:n=>n.currentTarget.select()}),c.jsxs("div",{children:[c.jsx("button",{type:"button",className:"kakao-open",onClick:()=>{var n;a(void 0),(n=s.current)==null||n.call(s),s.current=K(u,()=>i(!0))},children:"다른 브라우저로 열기"}),c.jsx("button",{type:"button",onClick:async()=>a(await A(u)),children:o?"다시 복사":"주소 복사"})]})]})}export{S as K,j as X,A as a,g as c,E as i};
