import{r as c,j as f}from"./react-BR83dhEY.js";import{u as j}from"./usePageState-B-d6Bfcz.js";import{K as A}from"./KakaoNotice-uHO3F2Yq.js";import{h as z}from"./index-DJGfiqsc.js";const S=""+new URL("course-DgbdC3Yt.webp",import.meta.url).href,T=""+new URL("lunch-Cn9zMSJT.webp",import.meta.url).href,D=""+new URL("term-HG0iDuSh.webp",import.meta.url).href,P=""+new URL("walk-BEmOdWHa.webp",import.meta.url).href,L=""+new URL("wish-DVYVvQt8.webp",import.meta.url).href,E=""+new URL("s1_after_narrow-UMbboNGN.webp",import.meta.url).href,C=""+new URL("s1_after_wide-CCxysOHD.webp",import.meta.url).href,R=""+new URL("s1_before_narrow-CR5L0e4c.webp",import.meta.url).href,H=""+new URL("s1_before_wide-DPmUuPR7.webp",import.meta.url).href,G=""+new URL("s2_after_narrow-BMKAXykP.webp",import.meta.url).href,Y=""+new URL("s2_after_wide-CYgcIOhT.webp",import.meta.url).href,O=""+new URL("s2_before_narrow-c1e_zxtd.webp",import.meta.url).href,B=""+new URL("s2_before_wide-DFUFtomb.webp",import.meta.url).href,W=""+new URL("s3_after_narrow-CwZVemqm.webp",import.meta.url).href,Q=""+new URL("s3_after_wide-BR8cFPBh.webp",import.meta.url).href,J=""+new URL("s3_before_narrow-qpDVHJNZ.webp",import.meta.url).href,X=""+new URL("s3_before_wide-7hczeBQ9.webp",import.meta.url).href,F=""+new URL("s4_after_narrow-Bocm1-Cf.webp",import.meta.url).href,q=""+new URL("s4_after_wide-BWADOeKD.webp",import.meta.url).href,V=""+new URL("s4_before_narrow-3fooI07c.webp",import.meta.url).href,$=""+new URL("s4_before_wide-BMIVpQNP.webp",import.meta.url).href,K=`<!doctype html>
<html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0b1f4b"><link rel="icon" href="data:,">
<title>올리 · 입학부터 졸업까지</title>
<style>
@font-face{font-family:Plan;src:url(__PLAN_FONT__) format('woff2');font-weight:100 900;font-display:swap}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden;overscroll-behavior:none;background:#fff}
body{font:400 16px/1.55 Plan,sans-serif;color:#0f172a;word-break:keep-all;touch-action:pinch-zoom;--u:1px;--t:calc(1ms * var(--motion-scale,1));--out:cubic-bezier(.22,.8,.26,1)}
button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
:focus-visible{outline:3px solid #2563eb;outline-offset:3px}

/* 머리: 로고, 네 학생의 차례, 가상 학생 */
header{position:absolute;left:0;right:0;top:0;height:76px;z-index:3}
#home{position:absolute;left:40px;top:20px;display:flex;align-items:center;gap:8px;height:36px;white-space:nowrap}
#home img{width:32px;height:32px}
#home b{font-size:19px;font-weight:800;letter-spacing:-.02em}
#home span{font-size:13px;color:#64748b;margin-left:2px}
nav{position:absolute;left:50%;top:20px;transform:translateX(-50%);display:flex;gap:18px}
.step{display:grid;grid-template-columns:36px 36px;column-gap:3px;justify-items:stretch}
.step>span{grid-column:1/-1;font-size:13px;line-height:20px;color:#94a3b8;white-space:nowrap;transition:color calc(300 * var(--t))}
.step.on>span{color:#0f172a;font-weight:700}
.step:first-child,.step:last-child{grid-template-columns:36px}
.seg{position:relative;height:16px}
.seg::after{content:'';position:absolute;left:0;right:0;top:6px;height:3px;border-radius:2px;background:#e2e8f0;transition:background calc(300 * var(--t))}
.seg.done::after{background:#94a3b8}
.seg[aria-current]::after{background:#2563eb}
.seg[aria-disabled]{cursor:default}

/* 네 학생: 학생의 말과 그 대답이 한 덩어리, 옆에 똑바로 놓은 앱 화면 하나 */
main{position:absolute;inset:0}
.case{position:absolute;left:0;right:0;top:76px;bottom:0;display:grid;grid-template-columns:470px minmax(0,1fr);column-gap:48px;align-content:center;align-items:start;padding:0 max(56px,calc(50% - 640px)) 40px;visibility:hidden;opacity:0;transform:translateX(40px);
 transition:opacity calc(420 * var(--t)) var(--out),transform calc(520 * var(--t)) var(--out),visibility 0s calc(520 * var(--t))}
.case.past{transform:translateX(-40px)}
.case.on{visibility:visible;opacity:1;transform:none;transition:opacity calc(360 * var(--t)) var(--out),transform calc(520 * var(--t)) var(--out),visibility 0s}
.who{font-size:16px;color:#64748b;margin-bottom:14px}
.who b{color:#0f172a;font-weight:700;margin-right:8px}
.worry{display:inline-block;background:#f1f4f8;border-radius:24px 24px 24px 6px;padding:22px 26px;font-size:25px;line-height:1.5;font-weight:700;letter-spacing:-.022em;text-wrap:balance}
.worry span,.reply h2 span{display:block;text-wrap:balance}
/* 학생의 말이 먼저 나와 잠깐 머물고, 그다음에 화면이 올라온다. */
.case.on .worry{animation:say calc(480 * var(--t)) var(--out) calc(180 * var(--t)) both}
@keyframes say{from{opacity:0;transform:translateY(14px) scale(.96)}}
.reply{margin-top:28px}
.reply>div>*{opacity:0;transform:translateY(10px);transition:opacity calc(360 * var(--t)) var(--out),transform calc(460 * var(--t)) var(--out)}
.reply h2{font-size:22px;line-height:1.55;font-weight:750;letter-spacing:-.02em}
.reply h2 span+span{margin-top:4px}
.reply .by{margin-bottom:8px;font-size:14px;font-weight:600;color:#64748b}
.case.answer .reply>div>*{opacity:1;transform:none;transition-delay:calc(420 * var(--t))}
.case.answer .reply h2{transition-delay:calc(560 * var(--t))}
figure{display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);min-width:0;height:var(--tall);container-type:size}
.shot{grid-area:1/1;min-width:0;min-height:0;display:flex;justify-content:center;align-items:center;transition:opacity calc(420 * var(--t)) var(--out),transform calc(620 * var(--t)) var(--out)}
/* 화면 그림은 자르거나 늘리지 않는다. 틀은 그림 크기에 맞춘다. */
.frame{position:relative;flex:none;width:min(100cqw,calc(100cqh * var(--ratio)),var(--full));aspect-ratio:var(--ratio);border-radius:14px;background:#fff;box-shadow:0 0 0 1px #0f172a17,0 2px 6px #0f172a0a,0 24px 60px -20px #0f172a2e}
.frame img{display:block;width:100%;height:100%;border-radius:14px}
.after{opacity:0;transform:translateY(22px)}
.case.on .before{animation:rise calc(620 * var(--t)) var(--out) calc(1150 * var(--t)) both}
@keyframes rise{from{opacity:0;transform:translateY(28px)}}
.case.answer .before{opacity:0;transform:translateY(-10px);animation:none}
.case.answer .after{opacity:1;transform:none;transition-delay:calc(120 * var(--t))}
/* 여는 장면: 네 걱정이 차례로 쌓인다. */
.case.open{display:flex;flex-direction:column;justify-content:center;align-items:center;padding:0 20px 24px}
.stack{display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.open .who{margin-bottom:8px;font-size:15px}
.open .worry{font-size:23px;padding:14px 22px;border-radius:6px 20px 20px 20px}
.open .worry span{display:inline}
.case.open.on .worry{animation:none}
/* 유령이 먼저, 그다음 말풍선, 그 안에 물음이 한 글자씩 써진다(구글 Parisian Love youtu.be/nnsSUqgkDwU 0~4.4초, 43~45초). */
.open .say>*{opacity:0;transition:opacity .3s ease-out}
.open .say.in>.ghost{opacity:1}.open .say.in>p{opacity:1;transition-delay:.25s}
.stack.all .say>*{opacity:1}.open .note{opacity:0;transition:opacity .4s}.stack.all .note{opacity:1}
.rest{font-style:normal;opacity:0}
.caret{position:relative;font-style:normal}.caret::after{content:'';position:absolute;left:1px;top:.08em;width:2px;height:1.1em;border-radius:1px;background:currentColor;animation:caret 1.06s steps(1) infinite}
@keyframes caret{50%{opacity:0}}
#next{transition:opacity .4s}#next.wait{opacity:.3}#next.held{opacity:0;pointer-events:none}header{transition:opacity .4s}.boot header,.boot #next{opacity:0}.boot *{transition:none!important}
/* 걱정은 떠다니는 유령이 말한다. 움직임을 줄이면 멈춘 그림이다. */
.open .say{position:relative;padding-left:66px}
.open .ghost{position:absolute;left:0;bottom:0;width:58px;height:auto;animation:bob calc(2600 * var(--t)) ease-in-out calc(var(--d) * var(--t)) infinite alternate}
@keyframes bob{from{transform:translateY(-6px) rotate(-3deg)}to{transform:translateY(4px) rotate(3deg)}}
.olli-owl { display:block; width:100%; height:auto; }
.olli-owl * { transform-box:view-box; }
.o-all { transform-origin:90px 160px; animation:o-breathe 2.4s ease-in-out infinite alternate; }
@keyframes o-breathe { to { transform:translateY(-3px) scale(1.012,1.02); } }
.o-left { transform-origin:50px 96px; animation:o-wave 3.6s ease-in-out infinite; }
.o-right { transform-origin:130px 96px; animation:o-wave-r 3.6s ease-in-out .12s infinite; }
@keyframes o-wave { 0%,70%,100% { transform:none; } 78%,90% { transform:rotate(38deg); } 84% { transform:rotate(6deg); } }
@keyframes o-wave-r { 0%,70%,100% { transform:none; } 78%,90% { transform:rotate(-38deg); } 84% { transform:rotate(-6deg); } }
.o-eyes { transform-origin:90px 87px; animation:o-blink 3.9s linear infinite; }
@keyframes o-blink { 0%,94%,100% { transform:none; } 97% { transform:scaleY(.08); } }
.o-smile { opacity:0; }
.o-tassel { transform-origin:39px 6px; animation:o-swing 1.7s ease-in-out infinite alternate; }
@keyframes o-swing { from { transform:rotate(-16deg); } to { transform:rotate(16deg); } }
.o-scarf { transform-origin:112px 118px; animation:o-swing 2.1s ease-in-out infinite alternate; }
.olli-owl[data-act=fly] .o-left { animation:o-flap .2s ease-in-out infinite alternate; }
.olli-owl[data-act=fly] .o-right { animation:o-flap-r .2s ease-in-out infinite alternate; }
@keyframes o-flap { from { transform:rotate(-18deg); } to { transform:rotate(66deg); } }
@keyframes o-flap-r { from { transform:rotate(18deg); } to { transform:rotate(-66deg); } }
.olli-owl[data-act=fly] .o-all { animation:o-hover .4s ease-in-out infinite alternate; }
@keyframes o-hover { from { transform:translateY(3px) rotate(-5deg); } to { transform:translateY(-6px) rotate(4deg); } }
.olli-owl[data-act=glad] .o-all { animation:o-hop .62s cubic-bezier(.3,0,.5,1) infinite; }
@keyframes o-hop { 0%,100% { transform:scale(1.08,.9); } 45% { transform:translateY(-26px) scale(.96,1.06); } 88% { transform:none; } }
.olli-owl[data-act=glad] .o-left { animation:o-flap .16s ease-in-out infinite alternate; }
.olli-owl[data-act=glad] .o-right { animation:o-flap-r .16s ease-in-out infinite alternate; }
.olli-owl[data-act=glad] .o-eyes { opacity:0; } .olli-owl[data-act=glad] .o-smile { opacity:1; }
@media (prefers-reduced-motion:reduce) { .olli-owl * { animation:none !important; } }
/* 질문마다 그 학생의 유령이 떠다니고, 답할 때 올리가 제자리에서 나타나 말한다. */
.case:not(.open) .say{position:relative;padding-left:104px}
.case:not(.open) .ghost{position:absolute;left:0;top:14px;width:92px}
.spirit svg{display:block;width:100%;height:auto;overflow:visible}
.spirit .smile{opacity:0}
.answer .spirit .eyes{opacity:0}.answer .spirit .smile{opacity:1}
.case:not(.open) .ghost{animation:drift calc(5200 * var(--t)) ease-in-out infinite}
@keyframes drift{0%,100%{transform:translate(0,0) rotate(-4deg)}25%{transform:translate(8px,-13px) rotate(3deg)}50%{transform:translate(-2px,-20px) rotate(-2deg)}75%{transform:translate(-9px,-6px) rotate(4deg)}}
.case.answer:not(.open) .ghost{animation:joy calc(760 * var(--t)) ease-in-out 3,drift calc(5200 * var(--t)) ease-in-out calc(2280 * var(--t)) infinite}
@keyframes joy{0%,100%{transform:none}40%{transform:translateY(-24px) rotate(5deg)}80%{transform:scale(1.07,.92)}}
.reply>div{position:relative;padding-left:104px}
.reply>div>.olli{position:absolute;left:0;top:0;width:96px;opacity:0;transform:none;transition:none}
.case.answer .reply>div>.olli{animation:land calc(420 * var(--t)) cubic-bezier(.2,.9,.25,1.25) calc(260 * var(--t)) both}
@keyframes land{from{opacity:0;transform:translateY(16px) scale(.8)}to{opacity:1;transform:none}}
.answer-box{border:3px solid #ffc93c;border-radius:6px 22px 22px 22px;padding:16px 20px;background:#122a5e}
/* 답을 들은 유령은 사라지지 않고 옆에 모여, 마지막 단추 곁까지 함께 간다. */
#crew>*{position:absolute}
#cast{position:absolute;inset:0;pointer-events:none}
#cast .ghost{position:absolute;left:0;top:0;width:92px;transform-origin:0 0;opacity:0}
#cast svg{animation:bob calc(2600 * var(--t)) ease-in-out calc(var(--b) * 1ms) infinite alternate}
#cast .glad .eyes{opacity:0}#cast .glad .smile{opacity:1}
#cast .eyes{transition:transform .35s ease-out}#cast .look .eyes{transform:translate(var(--lx),var(--ly))}
.case.gone .ghost{visibility:hidden}
.case.led.on .worry{animation-delay:1s}.case.led.on:not(.answer) .before{animation-delay:2s}
#last.on #ask{animation:light .45s ease-out 1.6s both,pulse calc(1700 * var(--t)) ease-in-out 2s infinite}
/* 답에서 볼 줄만 잠깐 다가온다. */
.veil{position:absolute;inset:0;border-radius:14px;background:#fff}
.lens{position:absolute;border-radius:10px;overflow:hidden;box-shadow:0 0 0 2px #2563eb,0 14px 40px -10px #0f172a66}.lens img{position:absolute;max-width:none;border-radius:0}
/* 학교 서비스가 아니라는 말은 맨 아래 구석에만 둔다(12-30 사용자). */
.note{position:fixed;right:20px;bottom:12px;margin:0;font-size:11px;line-height:1.4;color:#64748b}
@media(max-width:600px){.note{bottom:1px;font-size:10px}}

/* 남색 판. 소개 영상과 같은 남색, 흰 말, 졸업 직전만 노랑. */
body.navy{background:#0b1f4b;color:#fff}
.navy #home span,.navy .who,.navy .note{color:#b9c6e6}
.navy .step>span{color:#8496c2}.navy .step.on>span,.navy .who b{color:#fff}
.seg::before{content:'';position:absolute;left:0;right:0;top:6px;height:3px;border-radius:2px;background:#ffcf3d;transform:scaleX(0);transform-origin:0 50%;z-index:1}
.seg.timing::before{animation:timing var(--read) linear both}.navy .seg.timing[aria-current]::after{background:#4a5d8f}
@keyframes timing{to{transform:none}}
.navy .seg::after{background:#2a3d6c}.navy .seg.done::after{background:#7182ad}.navy .seg[aria-current]::after{background:#ffcf3d}
.navy .worry{background:#fff;color:#0b1f4b}
.navy .grad .worry,.navy .say.grad .worry{background:#ffcf3d}
.navy .reply .by{color:#ffcf3d}
.navy .frame{box-shadow:0 2px 6px #0003,0 24px 60px -16px #0007}
.navy #next{background:#2563eb}
.navy .name,.navy .name.quiet,.navy #how{color:#fff}
.navy #mine,.navy #play{border-color:#fff}
.navy :focus-visible{outline-color:#ffcf3d}
/* 답에서 볼 줄 */
.mark{position:absolute;border:2px solid #2563eb;border-radius:10px;box-shadow:0 0 0 5px #2563eb1f;opacity:0;transform:scale(1.04);pointer-events:none;transition:opacity calc(200 * var(--t)),transform calc(420 * var(--t)) var(--out)}
.case.answer .mark{opacity:1;transform:none;transition-delay:calc(800 * var(--t))}
/* 화면 안의 누를 자리. 노랑은 누를 곳에만 쓴다. 누르면 답이 나온다(Arcade·Navattic 데모의 hotspot). */
.hot{position:absolute;z-index:2;border-radius:12px;box-shadow:0 0 0 3px #ffc93c;opacity:0;cursor:pointer}
.case.on:not(.answer) .hot{animation:light .3s ease-out calc(1700 * var(--t)) forwards,hot 1.3s ease-in-out calc(2000 * var(--t)) infinite}
.case.led.on:not(.answer) .hot{animation-delay:2.5s,2.8s}
.hot b{position:absolute;right:10px;top:-15px;padding:3px 10px;border-radius:99px;background:#ffc93c;color:#0b1f4b;font-size:13px;line-height:20px;font-weight:700;white-space:nowrap}
.hot:hover b,.hot:focus-visible b{background:#ffe08a}
.answer .hot{pointer-events:none;visibility:hidden}.shot.after{pointer-events:none}
.case[data-way="0"] .hot b,.case[data-way="3"] .hot b{top:auto;bottom:-15px}
@keyframes light{from{opacity:0}to{opacity:1}}
@keyframes hot{50%{box-shadow:0 0 0 3px #ffc93c,0 0 0 11px #ffc93c44}}
/* 답이 나오는 방식은 학생마다 다르다. 졸업 직전만 가운데에서 바뀌며 꽃가루가 터진다. */
.case[data-way="0"] .after{transform:none}
.case[data-way="0"].answer .before{transition-duration:.01s;transform:none}
.case[data-way="0"].answer .after{transition-duration:.01s;transition-delay:0s}
.case[data-way="0"].answer.on .after .frame{animation:rows calc(1000 * var(--t)) steps(5,end) both}
@keyframes rows{from{clip-path:inset(-60px -60px 62% -60px)}to{clip-path:inset(-60px)}}
.case[data-way="1"] .shot{transition:none}
.case[data-way="1"] .after{transform:none}
.case[data-way="1"].answer.on .before{animation:shut calc(260 * var(--t)) ease-in forwards}
.case[data-way="1"].answer.on .after{animation:unfold calc(420 * var(--t)) cubic-bezier(.2,.8,.3,1.2) calc(260 * var(--t)) both}
@keyframes shut{from{opacity:1;transform:perspective(1400px) rotateX(0)}99%{opacity:1}to{opacity:0;transform:perspective(1400px) rotateX(-90deg)}}
@keyframes unfold{from{opacity:0;transform:perspective(1400px) rotateX(90deg)}1%{opacity:1}to{opacity:1;transform:perspective(1400px) rotateX(0)}}
.case[data-way="2"] .after{transform:translateX(38%)}
.case[data-way="2"].answer .before{transform:translateX(-24%) rotate(-2deg)}
.case[data-way="2"].answer .after{transform:none}
/* 장마다 바탕빛이 그 학생 쪽으로 조금 옮겨 간다. */
body.navy{transition:background-color calc(700 * var(--t))}
body.navy[data-who="0"]{background:#0a2a5c}body.navy[data-who="1"]{background:#1c2059}body.navy[data-who="2"]{background:#2a2749}body.navy[data-who="3"]{background:#0a3446}
.navy .answer-box{background:#ffffff14}
.navy .seg::after{background:#ffffff2e}.navy .step>span{color:#b3bfdc}
/* 졸업 가능이 되는 두 답: 학점 막대가 파랑, 초록, 금빛으로 차오르고 꽃가루가 터진다. */
.fill{position:absolute;background:#fff}
.fill::after{content:'';position:absolute;left:0;right:0;top:14%;height:72%;border-radius:99px;background:linear-gradient(90deg,#2563eb,#14b8a6 48%,#ffc93c);box-shadow:0 2px 12px #14b8a655;clip-path:inset(-20px 100% -20px -20px)}
.case.answer .fill::after{clip-path:inset(-20px);transition:clip-path calc(1200 * var(--t)) cubic-bezier(.4,0,.2,1) calc(700 * var(--t))}
.case.answer .after .frame.win{animation:win calc(1500 * var(--t)) ease-out calc(1700 * var(--t)) both}
@keyframes win{0%{box-shadow:0 0 0 0 #ffc93c}30%{box-shadow:0 0 0 7px #ffc93c,0 0 90px 24px #ffc93c88}100%{box-shadow:0 0 0 4px #5fe0c4,0 0 50px 6px #5fe0c455}}
.pop{position:absolute;left:50%;top:22%;width:0;height:0;z-index:2;pointer-events:none}
.pop i{position:absolute;width:10px;height:15px;border-radius:2px;background:var(--c);opacity:0}
.pop i:nth-child(3n){border-radius:50%;height:10px}
.case.answer.on .pop i{animation:pop calc(2600 * var(--t)) cubic-bezier(.12,.75,.35,1) calc((1750 + var(--w)) * var(--t)) both}
@keyframes pop{0%{opacity:0;transform:none}4%{opacity:1}42%{opacity:1;transform:translate(var(--x),var(--y)) rotate(calc(var(--r) * .5))}100%{opacity:0;transform:translate(calc(var(--x) * 1.1),calc(var(--y) + 420px)) rotate(var(--r))}}
#next{position:absolute;z-index:2;height:50px;min-width:160px;padding:0 24px;border-radius:12px;background:#0f172a;color:#fff;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:10px}
#next svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}

@media (max-aspect-ratio:93/100){
 header{height:108px}
 #home{left:20px;top:14px}#home span{font-size:12px}
 nav{left:20px;right:20px;top:56px;transform:none;gap:8px}
 .step{flex:1;grid-template-columns:1fr 1fr}.step:first-child,.step:last-child{flex:0 0 28px;grid-template-columns:1fr}
 .step>span{font-size:12px}
 /* 말, 대답, 화면이 위에서부터 붙어 내려온다. */
 .case{top:108px;display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;padding:10px 18px 82px}
 .who{margin-bottom:8px;font-size:13px}
 .worry{font-size:19px;padding:12px 16px;border-radius:18px 18px 18px 5px}
 .case:not(.open) .say{padding-left:66px}.case:not(.open) .ghost{width:58px;top:10px}
 .reply>div{padding-left:66px}.reply>div>.olli{width:60px}.answer-box{padding:10px 13px;border-width:2px}
 .case.open{justify-content:center;padding:0 18px 60px}
 .stack{gap:14px}
 .open .say{padding-left:50px}.open .ghost{width:44px}
 .open .who{font-size:13px;margin-bottom:5px}
 .open .worry{font-size:16px;padding:11px 14px;border-radius:5px 16px 16px 16px}
 .open .worry span{display:block}
 .reply{display:grid;grid-template-rows:0fr;margin-top:0;transition:grid-template-rows calc(420 * var(--t)) var(--out),margin calc(420 * var(--t)) var(--out)}
 .reply>div{min-height:0;overflow:hidden}
 .case.answer .reply{grid-template-rows:1fr;margin-top:12px}
 .reply h2{font-size:17px}
 .reply h2 span+span{margin-top:2px}
 .reply .by{margin-bottom:4px;font-size:12px}
 figure{flex:none;margin-top:14px}
 .shot{align-items:flex-start}
 #next{left:18px;right:18px;bottom:18px}
}
@media (max-aspect-ratio:93/100) and (max-height:720px){.worry{font-size:17px}.reply h2{font-size:15px}}

/* 낮은 창(노트북 브라우저): 단추가 설 자리를 아래에 비우고 말풍선을 조금 줄인다. */
@media (min-aspect-ratio:93/100) and (max-height:740px){
 .case{align-content:safe center;padding-bottom:88px}
 .case.open{justify-content:safe center;padding-bottom:84px}
 .stack{gap:clamp(6px,1.9vh,14px)}
 .open .who{margin-bottom:clamp(2px,.8vh,6px);font-size:14px}.open .worry{font-size:clamp(17px,3.1vh,21px);padding:clamp(6px,1.4vh,10px) 20px}
 .open .ghost{width:48px}
 .worry{font-size:22px;padding:14px 22px}.who{margin-bottom:10px}
 .reply{margin-top:18px}.reply h2{font-size:19px}.answer-box{padding:12px 18px}
}
/* 가로로 눕힌 휴대폰: 머리를 얇게, 걱정 넷은 두 줄로. */
@media (min-aspect-ratio:93/100) and (max-height:480px){
 header{height:46px}#home{left:20px;top:4px}#home span{display:none}
 nav{top:3px;gap:10px}.step{grid-template-columns:26px 26px}.step:first-child,.step:last-child{grid-template-columns:28px}.step>span{font-size:11.5px}
 .case{top:46px;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);column-gap:24px;padding:0 max(24px,calc(50% - 420px)) 58px}
 .case.open{padding:0 24px 58px}
 .stack{display:grid;grid-template-columns:auto auto;gap:8px 22px}
 .open .say{padding-left:46px}.open .ghost{width:38px}
 .open .who,.who{margin-bottom:3px;font-size:12px}
 .open .worry{font-size:14.5px;padding:7px 13px;border-radius:5px 14px 14px 14px}.open .worry span{display:block}
 .worry{font-size:16px;line-height:1.4;padding:8px 14px;border-radius:14px 14px 14px 5px}
 .case:not(.open) .say,.reply>div{padding-left:56px}.case:not(.open) .ghost{width:46px;top:8px}.reply>div>.olli{width:50px}
 .reply{margin-top:9px}.reply .by{margin-bottom:2px;font-size:11.5px}.reply h2{font-size:14.5px;line-height:1.45}.answer-box{padding:7px 13px;border-width:2px;border-radius:5px 14px 14px 14px}
 #next{height:42px;min-width:140px;font-size:14.5px}
}
/* 주소창까지 있는 작은 휴대폰 */
@media (max-aspect-ratio:93/100) and (max-height:690px){.case.open{justify-content:safe center;padding-bottom:76px}.stack{gap:10px}}
@media (max-aspect-ratio:93/100) and (max-height:620px){
 .case.open{justify-content:safe center;padding-bottom:74px}
 .stack{gap:7px}.open .who{margin-bottom:2px;font-size:12px}.open .ghost{width:38px}
 .open .worry{font-size:14.5px;line-height:1.35;padding:7px 12px}
 .worry{font-size:16px;padding:9px 14px}.reply h2{font-size:14.5px}
}

/* 마지막 장면: 앱 화면 다섯 조각과 두 시작 단추. 1310x850(휴대폰 390x720) 판을 창에 맞춰 키운다. */
#last{position:absolute;left:0;top:0;transform-origin:0 0;transform:scale(var(--k));visibility:hidden;opacity:0;transition:opacity calc(420 * var(--t)) var(--out),visibility 0s calc(420 * var(--t))}
#last.on{visibility:visible;opacity:1;transition:opacity calc(600 * var(--t)) var(--out) calc(100 * var(--t)),visibility 0s}
.piece{position:absolute;border-radius:10px;background:#fff;box-shadow:0 6px 22px #0f172a14;display:flex;align-items:center;overflow:hidden;border:1px solid #dde1e8}
.piece img{display:block;width:100%;flex:none}
.name{position:absolute;text-align:center;font-weight:700;color:#0b2253;white-space:nowrap;line-height:1.4}
.name.quiet{font-weight:600;color:#475569}
#last.on .piece,#last.on .name{animation:rise calc(640 * var(--t)) var(--out) calc(var(--d) * var(--t)) both}
#how{position:absolute;text-align:center;font-weight:750;color:#0b2253;line-height:1.4}
.start{position:absolute;text-align:center;border-radius:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.3}
.start b{font-weight:800}.start small{font-weight:600}
#ask,#mine,#play{background:#ffc93c;color:#0b2253;border:4px solid #0b2253}
button[data-cue].start{outline:3px solid #ffc93c;outline-offset:2px}
#ask[data-cue]{animation:pulse calc(1700 * var(--t)) ease-in-out infinite}
/* 둘러보기를 누르면 마지막 장면을 덮고 네 학생 가운데 한 명을 고른다. */
#who{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#0b1f4b;z-index:2}
#who[hidden]{display:none}
#who h2{margin:0 0 8px;color:#fff;font-size:25px}
#who button{width:min(560px,calc(100% - 32px));min-height:76px;padding:11px 20px;border-radius:15px;background:#fff;color:#0b2253;text-align:left;line-height:1.4}
#who button b{display:block;font-weight:800;font-size:18px}#who button span{display:block;font-weight:600;font-size:15.5px;color:#334155}
#who button[data-cue]{outline:3px solid #ffc93c;outline-offset:2px}
#who #back{width:auto;min-height:44px;padding:6px 22px;background:transparent;color:#fff;font-weight:700;font-size:16px}
@keyframes pulse{50%{outline-offset:7px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}
</style>
<body class="navy">
<div class="sr"><h1>올리 · 입학부터 졸업까지</h1><p id="spoken" aria-live="polite"></p></div>
<header>
 <button type="button" id="home" aria-label="올리 · 입학부터 졸업까지"><img alt="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCIgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PHRpdGxlPuyYrOumrCDCtyDrgqDqsK/sp5M8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmM5M2MiIHN0cm9rZT0iIzEwMmQ2YyIgc3Ryb2tlLXdpZHRoPSIyLjE1IiBkPSJNMTQgMjVROCAyMyA0IDE2QzMgMTQgMS43IDE0LjMgMS43IDE4LjNRMS43IDMxIDE0IDM1WiBNMzQgMjVRNDAgMjMgNDQgMTZDNDUgMTQgNDYuMyAxNC4zIDQ2LjMgMTguM1E0Ni4zIDMxIDM0IDM1WiIvPjxwYXRoIGZpbGw9IiNmZmM5M2MiIHN0cm9rZT0iIzEwMmQ2YyIgc3Ryb2tlLXdpZHRoPSIyLjE1IiBkPSJNOS40IDI0QzkuNCA3LjUgMzguNiA3LjUgMzguNiAyNFYzMUMzOC42IDQ5IDkuNCA0OSA5LjQgMzFaIi8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIGQ9Ik0xMS42IDI1QzExLjYgMTcuNCAxOCAxNy4xIDI0IDIxQzMwIDE3LjEgMzYuNCAxNy40IDM2LjQgMjVDMzYuNCAzNy41IDExLjYgMzcuNSAxMS42IDI1WiIvPjxjaXJjbGUgZmlsbD0iIzEwMmQ2YyIgY3g9IjE4IiBjeT0iMjUiIHI9IjMuMiIvPjxjaXJjbGUgZmlsbD0iI2ZmZmZmZiIgY3g9IjE5IiBjeT0iMjMuOSIgcj0iMC44OSIvPjxjaXJjbGUgZmlsbD0iIzEwMmQ2YyIgY3g9IjMwIiBjeT0iMjUiIHI9IjMuMiIvPjxjaXJjbGUgZmlsbD0iI2ZmZmZmZiIgY3g9IjMxIiBjeT0iMjMuOSIgcj0iMC44OSIvPjxwYXRoIGZpbGw9IiMxMDJkNmMiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIwIiBkPSJNMjEuNCAyOCAyNCAyNi4xIDI2LjYgMjggMjQgMzEuNFoiLz48cGF0aCBmaWxsPSIjMjg1NWYzIiBzdHJva2U9IiMxMDJkNmMiIHN0cm9rZS13aWR0aD0iMS45IiBkPSJNMzEuNiAzNyAzNyAzMyA0NC4yIDM5LjUgMzkuOSA0MCAzOSA0NC41WiIvPjxwYXRoIGZpbGw9IiMyODU1ZjMiIHN0cm9rZT0iIzEwMmQ2YyIgc3Ryb2tlLXdpZHRoPSIxLjQiIGQ9Ik0xMC4zIDMyUTI0IDM4LjcgMzcuNyAzMkwzNi4yIDM4UTI0IDQ0LjEgMTEuOCAzOFoiLz48cGF0aCBmaWxsPSIjMTAyZDZjIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMCIgZD0iTTEwLjUgMTAgMzYgOCAzNiAxN1EyNCAxMy4yIDExIDE5WiIvPjxwYXRoIGZpbGw9IiMyODU1ZjMiIHN0cm9rZT0iIzEwMmQ2YyIgc3Ryb2tlLXdpZHRoPSIyLjEiIGQ9Ik0zLjUgMTAuNyAyMiAyIDQzLjUgNyAyNSAxNS43WiIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmYzkzYyIgc3Ryb2tlLXdpZHRoPSIxLjkiIGQ9Ik0yNCA4LjggMzkuNyAxMFYxNSIvPjxjaXJjbGUgZmlsbD0iI2ZmYzkzYyIgY3g9IjM5LjciIGN5PSIxNS42IiByPSIxLjY1Ii8+PC9zdmc+"><b>올리</b><span>졸업계획 앱</span></button>
 <nav aria-label="장면"></nav>
</header>
<main></main>
<div id="last">
 <button type="button" id="ask" class="start" aria-label="직접 해 보기" hidden><b>직접 해 보기</b><small>올리와 함께 학생들의 걱정을 풀어요</small></button>
 <button type="button" id="mine" class="start" aria-label="내 학과로 시작하기" hidden><b>내 학과로 시작하기</b><small>학과와 학번 직접 입력</small></button>
 <button type="button" id="play" class="start" aria-label="시작" hidden><b>시작</b></button>
 <div id="who" role="group" aria-labelledby="whoTitle" hidden><h2 id="whoTitle">누구로 해 볼까요?</h2><button type="button" id="back">뒤로</button></div>
</div>
<div id="cast" aria-hidden="true"></div>
<button type="button" id="next"><span></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></button>
<script>
'use strict'
// 네 학생은 모두 가상 학생이다. 과목과 숫자는 앱이 실제로 낸 답이다.
const cases = [
 { id: 's1', kind: '신입생', who: '경제학부 26학번 · 2026년 2월', worry: '첫 수강신청인데 나 뭐부터 들어야 해?',
  answer: '꼭 채워야 할 칸부터 보면 돼요. 외국어와 수학 칸에 하나씩 골라 담아 봐요.',
  alt: ['두 과목만 담긴 2026-1 학기', '일곱 줄 17학점이 담긴 2026-1 학기'] },
 { id: 's2', kind: '복학생', who: '원자핵공학과 23학번', worry: '복학했더니 공학물리 기초가 바뀌었대. 나 뭘 들어야 돼?',
  answer: '공학물리 기초는 핵공학 물리 기초로 바뀌었어요. 2027년 1학기에 이 과목을 들으면 돼요.',
  alt: ['공학물리 기초를 찾은 빠른 검색 결과', '핵공학 물리 기초로 바뀌었다는 과목 안내'] },
 { id: 's3', kind: '재학생', who: '기계공학부 22학번 · 수강신청 연습', worry: '응용열역학 정원 찼어. 나 이러면 졸업 밀려?',
  answer: '응용열역학을 못 잡아도 괜찮아요. 전공선택 2학점을 다른 과목으로 채우면 계획대로 졸업할 수 있어요.',
  alt: ['응용열역학 정원 초과라고 뜬 연습 신청 결과', '음향시스템공학개론을 담아 졸업 가능이 된 졸업요건'] },
 { id: 's4', kind: '졸업 직전', who: '경영학과 23학번', worry: '이번 학기면 130학점인데 왜 졸업이 안 된대?',
  answer: '학점은 이번 학기로 다 차요. 체육 실기 한 과목만 더 들으면 돼요.',
  alt: ['전체 130/130인데 체육 실기 1과목 부족으로 졸업 불가', '테니스초급을 넣어 전체 131/130, 졸업 가능'] },
]
// 마지막 장면: 가상 학생으로 찍은 앱 화면 다섯 조각.
const pieces = { wish: '__SHOT_s4_after_narrow__', course: '__SHOT_course__', term: '__SHOT_term__', walk: '__SHOT_walk__', lunch: '__SHOT_lunch__' }
const labels = { wish: '졸업 진단', course: '개설 이력', term: '로드맵', walk: '이동 시간', lunch: '시간표' }

// 학생마다 누를 자리(왼쪽, 위, 폭, 높이 %). 넓은 그림, 좁은 그림 차례.
const HOT = [[[29, 23.5, 69, 14.5], [29, 21.5, 68, 13]], [[1, 38, 98, 57], [1.5, 38, 97, 57]], [[3.5, 46, 77, 37], [5, 40, 90, 44]], [[8, 69, 30.4, 20], [10, 72, 41, 21]]]
// 화면 그림과 크기, 볼 곳. 네학생/앱장면/값넣기.mjs 가 이 한 줄을 다시 쓴다.
const art = {s1_after_narrow:['__SHOT_s1_after_narrow__',656,679],s1_after_wide:['__SHOT_s1_after_wide__',1116,595],s1_before_narrow:['__SHOT_s1_before_narrow__',656,436],s1_before_wide:['__SHOT_s1_before_wide__',1116,392],s2_after_narrow:['__SHOT_s2_after_narrow__',732,406,[28,265,676,132]],s2_after_wide:['__SHOT_s2_after_wide__',1120,406,[28,265,1064,132]],s2_before_narrow:['__SHOT_s2_before_narrow__',732,334],s2_before_wide:['__SHOT_s2_before_wide__',1120,334],s3_after_narrow:['__SHOT_s3_after_narrow__',810,634,[51,412,446,168]],s3_after_wide:['__SHOT_s3_after_wide__',1230,605,[63,410,446,132]],s3_before_narrow:['__SHOT_s3_before_narrow__',810,624],s3_before_wide:['__SHOT_s3_before_wide__',1230,540],s4_after_narrow:['__SHOT_s4_after_narrow__',900,532,[75,342,312,146]],s4_after_wide:['__SHOT_s4_after_wide__',1230,509,[87,344,312,108]],s4_before_narrow:['__SHOT_s4_before_narrow__',900,684],s4_before_wide:['__SHOT_s4_before_wide__',1230,522]}

const $ = id => document.getElementById(id)
const make = (tag, cls, parent, text) => {
  const el = document.createElement(tag)
  if (cls) el.className = cls
  if (text != null) el.textContent = text
  parent?.append(el)
  return el
}
// srcdoc has its own cascade. Run CSS from the host's duration multiplier.
const motionScale = parseFloat(parent.getComputedStyle(parent.document.documentElement).getPropertyValue('--motion-scale')) || 1
document.documentElement.style.setProperty('--motion-scale', String(motionScale))
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
// The sample student exists only in the public demo.
const sample = frameElement?.dataset.sample === 'true'
const narrow = matchMedia('(max-aspect-ratio:93/100)')
// 0은 여는 장면, 그 뒤로 학생마다 걱정과 답, 마지막이 시작 장면이다.
const FINAL = cases.length * 2 + 1
const who_ = i => Math.max(0, Math.floor((i - 1) / 2))
// 뜻이 한 덩어리인 말은 줄이 갈리지 않게 붙여 둔다.
const GLUE = ['공학물리 기초가', '공학물리 기초는', '핵공학 물리 기초로', '2027년 1학기에', '이 과목을 들으면 돼요.', '못 잡아도 괜찮아요.', '전공선택 2학점을', '다른 과목으로', '졸업할 수 있어요.', '수학 칸에', '하나씩 골라 담아 봐요.', '한 과목만', '더 들으면 돼요.', '뭘 들어야 돼?', '뭐부터 들어야 해?', '졸업이 안 된대?', '졸업 밀려?', '이번 학기면', '130학점인데', '이번 학기로', '다 차요.']
const lines = (el, text) => {
  for (const part of text.match(/[^.?!]+[.?!]+/g) ?? [text]) {
    make('span', '', el, GLUE.reduce((t, g) => t.replace(g, g.replaceAll(' ', '\\u00a0')), part.trim()))
    el.append(' ')
  }
}

const main = document.querySelector('main'), nav = document.querySelector('nav'), last = $('last'), next = $('next')
const segs = []
{
  const step = make('div', 'step', nav)
  make('span', '', step, '걱정')
  segs.push(segment(step, '네 학생의 걱정'))
}
cases.forEach(one => {
  const step = make('div', 'step', nav)
  make('span', '', step, one.kind)
  for (const label of [one.kind + ' 걱정', one.kind + ' 답']) segs.push(segment(step, label))
})
{
  const step = make('div', 'step', nav)
  make('span', '', step, '시작')
  segs.push(segment(step, '어떻게 시작할까요?'))
}
function segment(step, label) {
  const i = segs.length, el = make('button', 'seg', step)
  el.type = 'button'
  el.id = 'point' + i
  el.title = label
  el.setAttribute('aria-label', label)
  el.onclick = () => { if (allowed(i) === i) go(i) }
  return el
}

const ghosts = ['data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODAgMTgwIiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjE4MCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiByb2xlPSJpbWciPjx0aXRsZT7soITqs7Ug7ZWE7IiYIMK3IOuMgOq4sDwvdGl0bGU+PGRlc2M+7KCE7ZWEIOydtOqxsCDslrjsoJwg7Je066as7KeAPzwvZGVzYz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtNiA5MCA5MikiPjxwYXRoIGQ9Ik0zMCAxMzNWOTRDMzAgMTkgMTUwIDE5IDE1MCA5NFYxMzNDMTUwIDE2MiAxMTEgMTY0IDExMCAxMzVDMTEwIDE2NSA3MCAxNjUgNzAgMTM1QzY5IDE2NCAzMCAxNjIgMzAgMTMzWiIgZmlsbD0iI2E0ZTJmZiIgc3Ryb2tlPSIjMTAyZDZjIiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBmaWxsPSIjMTAyZDZjIiBvcGFjaXR5PSIuMTIiIGQ9Ik0zNSAxMjdRNTAgMTU0IDczIDEyNVE5MiAxNTEgMTExIDEyNVExMzIgMTQ5IDE0NyAxMTlRMTUxIDE2MCAxMTIgMTUzTDEwOCAxNDRRODcgMTcyIDcwIDE0M1E0NCAxNjggMzUgMTI3WiIvPjxwYXRoIGQ9Ik00MCA4NFE0NSA2MSA2NCA1NlE0OCA2OCA0NyA4NFoiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSI0Ii8+PGVsbGlwc2UgY3g9Ijc1IiBjeT0iODciIHJ4PSI4LjUiIHJ5PSIxMiIgZmlsbD0iIzEwMmQ2YyIvPjxlbGxpcHNlIGN4PSI3OCIgY3k9IjkwIiByeD0iMyIgcnk9IjMuOCIgZmlsbD0iI2ZmZmZmZiIvPjxlbGxpcHNlIGN4PSIxMDUiIGN5PSI4NyIgcng9IjguNSIgcnk9IjEyIiBmaWxsPSIjMTAyZDZjIi8+PGVsbGlwc2UgY3g9IjEwOCIgY3k9IjkwIiByeD0iMyIgcnk9IjMuOCIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik00OCAxMTZoMTZtLTE2IDhoMjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzI4NTVmMyIgc3Ryb2tlLXdpZHRoPSIzLjUiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MCA0NSkgcm90YXRlKC03KSI+PHJlY3QgeD0iLTI4IiB5PSItMiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjIxIiByeD0iMiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSIjMTAyZDZjIiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNLTE5IDJ2MTRNLTcgMnYxNE03IDJ2MTRNMTkgMnYxNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMjg1NWYzIiBzdHJva2Utd2lkdGg9IjYiLz48cGF0aCBkPSJNLTMyIDIwSDMyIiBmaWxsPSJub25lIiBzdHJva2U9IiMxMDJkNmMiIHN0cm9rZS13aWR0aD0iNSIvPjxnIHRyYW5zZm9ybT0iIj48cGF0aCBkPSJNLTM1IDAgMCAtMTggMzUgMFoiIGZpbGw9IiNmZmM5M2MiIHN0cm9rZT0iIzEwMmQ2YyIgc3Ryb2tlLXdpZHRoPSIzIi8+PGVsbGlwc2UgY3g9IjAiIGN5PSItNyIgcng9IjMiIHJ5PSIzIiBmaWxsPSIjMTAyZDZjIi8+PC9nPjwvZz48L2c+PC9zdmc+','data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODAgMTgwIiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjE4MCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiByb2xlPSJpbWciPjx0aXRsZT7tlZnquLAgwrcg64yA6riwPC90aXRsZT48ZGVzYz7sobjsl4Ug67CA66as66m0IOyViOuPvD88L2Rlc2M+PGcgdHJhbnNmb3JtPSJyb3RhdGUoNiA5MCA5MikiPjxwYXRoIGQ9Ik0zMCAxMzNWOTRDMzAgMTkgMTUwIDE5IDE1MCA5NFYxMzNDMTUwIDE2MiAxMTEgMTY0IDExMCAxMzVDMTEwIDE2NSA3MCAxNjUgNzAgMTM1QzY5IDE2NCAzMCAxNjIgMzAgMTMzWiIgZmlsbD0iI2Q5YzdmZiIgc3Ryb2tlPSIjMTAyZDZjIiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBmaWxsPSIjMTAyZDZjIiBvcGFjaXR5PSIuMTIiIGQ9Ik0zNSAxMjdRNTAgMTU0IDczIDEyNVE5MiAxNTEgMTExIDEyNVExMzIgMTQ5IDE0NyAxMTlRMTUxIDE2MCAxMTIgMTUzTDEwOCAxNDRRODcgMTcyIDcwIDE0M1E0NCAxNjggMzUgMTI3WiIvPjxwYXRoIGQ9Ik00MCA4NFE0NSA2MSA2NCA1NlE0OCA2OCA0NyA4NFoiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSI0Ii8+PGVsbGlwc2UgY3g9Ijc1IiBjeT0iODciIHJ4PSI4LjUiIHJ5PSIxMiIgZmlsbD0iIzEwMmQ2YyIvPjxlbGxpcHNlIGN4PSI3MiIgY3k9IjkwIiByeD0iMyIgcnk9IjMuOCIgZmlsbD0iI2ZmZmZmZiIvPjxlbGxpcHNlIGN4PSIxMDUiIGN5PSI4NyIgcng9IjguNSIgcnk9IjEyIiBmaWxsPSIjMTAyZDZjIi8+PGVsbGlwc2UgY3g9IjEwMiIgY3k9IjkwIiByeD0iMyIgcnk9IjMuOCIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik0xMDcgMTI2bDkgLTkgOSA5IDkgLTkiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzI4NTVmMyIgc3Ryb2tlLXdpZHRoPSIzLjUiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3OCA2Nikgcm90YXRlKC0xMykiPjxwYXRoIGQ9Ik0wIDBWLTQwIiBmaWxsPSJub25lIiBzdHJva2U9IiMxMDJkNmMiIHN0cm9rZS13aWR0aD0iNiIvPjxwYXRoIGQ9Ik0wIC0zOEg1MUw0MCAtMjUgNTEgLTEzSDBaIiBmaWxsPSIjZmZjOTNjIiBzdHJva2U9IiMxMDJkNmMiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0xMCAtMzBIMjciIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSI0Ii8+PGVsbGlwc2UgY3g9IjAiIGN5PSItNDEiIHJ4PSI0IiByeT0iNCIgZmlsbD0iI2ZmZmZmZiIvPjwvZz48L2c+PC9zdmc+','data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODAgMTgwIiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjE4MCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiByb2xlPSJpbWciPjx0aXRsZT7sobjsl4Ugwrcg64yA6riwPC90aXRsZT48ZGVzYz7sobjsl4XtlZjqs6Ag7Iu264ukLi4uLjwvZGVzYz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtNSA5MCA5MikiPjxwYXRoIGQ9Ik0zMCAxMzNWOTRDMzAgMTkgMTUwIDE5IDE1MCA5NFYxMzNDMTUwIDE2MiAxMTEgMTY0IDExMCAxMzVDMTEwIDE2NSA3MCAxNjUgNzAgMTM1QzY5IDE2NCAzMCAxNjIgMzAgMTMzWiIgZmlsbD0iI2ZmZTY5YSIgc3Ryb2tlPSIjMTAyZDZjIiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBmaWxsPSIjMTAyZDZjIiBvcGFjaXR5PSIuMTIiIGQ9Ik0zNSAxMjdRNTAgMTU0IDczIDEyNVE5MiAxNTEgMTExIDEyNVExMzIgMTQ5IDE0NyAxMTlRMTUxIDE2MCAxMTIgMTUzTDEwOCAxNDRRODcgMTcyIDcwIDE0M1E0NCAxNjggMzUgMTI3WiIvPjxwYXRoIGQ9Ik00MCA4NFE0NSA2MSA2NCA1NlE0OCA2OCA0NyA4NFoiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSI0Ii8+PGVsbGlwc2UgY3g9Ijc1IiBjeT0iODciIHJ4PSI4LjUiIHJ5PSIxMiIgZmlsbD0iIzEwMmQ2YyIvPjxlbGxpcHNlIGN4PSI3OCIgY3k9IjkwIiByeD0iMyIgcnk9IjMuOCIgZmlsbD0iI2ZmZmZmZiIvPjxlbGxpcHNlIGN4PSIxMDUiIGN5PSI4NyIgcng9IjguNSIgcnk9IjEyIiBmaWxsPSIjMTAyZDZjIi8+PGVsbGlwc2UgY3g9IjEwOCIgY3k9IjkwIiByeD0iMyIgcnk9IjMuOCIgZmlsbD0iI2ZmZmZmZiIvPjxwYXRoIGQ9Ik02NyAxMTIgOTAgMTIxIDExMyAxMTIgMTA4IDEyMiA5MCAxMzAgNzIgMTIyWiIgZmlsbD0iIzI4NTVmMyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjQiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5MCA0NSkgcm90YXRlKC03KSBzY2FsZSguODkpIj48cGF0aCBkPSJNLTI4IDBIMjhWMTdRMCAyNyAtMjggMTdaIiBmaWxsPSIjMTAyZDZjIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iNCIvPjxwYXRoIGQ9Ik0tNTIgMCAwIC0xNiA1MiAwIDAgMTVaIiBmaWxsPSIjMjg1NWYzIiBzdHJva2U9IiMxMDJkNmMiIHN0cm9rZS13aWR0aD0iMyIvPjxwYXRoIGQ9Ik0wIDAgMzkgNlYyMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZjOTNjIiBzdHJva2Utd2lkdGg9IjMiLz48cGF0aCBkPSJNMzkgMTcgNDUgMjlIMzNaIiBmaWxsPSIjZmZjOTNjIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iNCIvPjxlbGxpcHNlIGN4PSIwIiBjeT0iMCIgcng9IjMiIHJ5PSIzIiBmaWxsPSIjZmZmZmZmIi8+PC9nPjwvZz48L3N2Zz4=','data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxODAgMTgwIiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjE4MCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiByb2xlPSJpbWciPjx0aXRsZT7qsJXsnZjsi6Qgwrcg64yA6riwPC90aXRsZT48ZGVzYz7qsJXsnZjsi6Qg6rGw66as64qUIOyWtOuWoe2VmOyngD88L2Rlc2M+PGcgdHJhbnNmb3JtPSJyb3RhdGUoLTQgOTAgOTIpIj48cGF0aCBkPSJNMzAgMTMzVjk0QzMwIDE5IDE1MCAxOSAxNTAgOTRWMTMzQzE1MCAxNjIgMTExIDE2NCAxMTAgMTM1QzExMCAxNjUgNzAgMTY1IDcwIDEzNUM2OSAxNjQgMzAgMTYyIDMwIDEzM1oiIGZpbGw9IiNhNWYyZTQiIHN0cm9rZT0iIzEwMmQ2YyIgc3Ryb2tlLXdpZHRoPSI0Ii8+PHBhdGggZmlsbD0iIzEwMmQ2YyIgb3BhY2l0eT0iLjEyIiBkPSJNMzUgMTI3UTUwIDE1NCA3MyAxMjVROTIgMTUxIDExMSAxMjVRMTMyIDE0OSAxNDcgMTE5UTE1MSAxNjAgMTEyIDE1M0wxMDggMTQ0UTg3IDE3MiA3MCAxNDNRNDQgMTY4IDM1IDEyN1oiLz48cGF0aCBkPSJNNDAgODRRNDUgNjEgNjQgNTZRNDggNjggNDcgODRaIiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iNCIvPjxlbGxpcHNlIGN4PSI3NSIgY3k9Ijg3IiByeD0iOC41IiByeT0iMTIiIGZpbGw9IiMxMDJkNmMiLz48ZWxsaXBzZSBjeD0iNzIiIGN5PSI5MCIgcng9IjMiIHJ5PSIzLjgiIGZpbGw9IiNmZmZmZmYiLz48ZWxsaXBzZSBjeD0iMTA1IiBjeT0iODciIHJ4PSI4LjUiIHJ5PSIxMiIgZmlsbD0iIzEwMmQ2YyIvPjxlbGxpcHNlIGN4PSIxMDIiIGN5PSI5MCIgcng9IjMiIHJ5PSIzLjgiIGZpbGw9IiNmZmZmZmYiLz48cGF0aCBkPSJNNDYgMTI3cTE3IC0xNiAzNyAtN3Q0OCAtNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMjg1NWYzIiBzdHJva2Utd2lkdGg9IjMuNSIgc3Ryb2tlLWRhc2hhcnJheT0iMyA3Ii8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoOTAgNDUpIHJvdGF0ZSgtNykiPjxwYXRoIGQ9Ik0wIDE4Qy00IDEyIC0yMSAtMyAtMjEgLTE0QTIxIDIxIDAgMSAxIDIxIC0xNFEyMSAtMyAwIDE4WiIgZmlsbD0iI2ZmYzkzYyIgc3Ryb2tlPSIjMTAyZDZjIiBzdHJva2Utd2lkdGg9IjMuNSIvPjxlbGxpcHNlIGN4PSIwIiBjeT0iLTE0IiByeD0iOSIgcnk9IjkiIGZpbGw9IiMyODU1ZjMiLz48ZWxsaXBzZSBjeD0iLTMiIGN5PSItMTciIHJ4PSIyIiByeT0iMiIgZmlsbD0iI2ZmZmZmZiIvPjwvZz48L2c+PC9zdmc+']
/** 유령을 눈과 웃는 눈으로 나눠 그린다. 답을 들으면 웃는다. */
const spirit = (i, parent) => {
  const el = make('div', 'ghost spirit', parent)
  const bytes = Uint8Array.from(atob(ghosts[i].split(',')[1]), c => c.charCodeAt(0))
  el.innerHTML = new TextDecoder().decode(bytes).replace(/<title>.*?<\\/desc>/, '').replace(/((?:<ellipse c[^>]*cy="(?:87|90)"[^>]*>){4})/, '<g class="eyes">$1</g><path class="smile" d="M66 90q9 -15 18 0M96 90q9 -15 18 0M83 102q7 8 14 0" fill="none" stroke="#102d6c" stroke-width="5"/>')
  el.setAttribute('aria-hidden', 'true')
  return el
}
const OWL = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" class="olli-owl" overflow="visible"><g class="o-all"><path class="o-left" d="M49 89Q16 71 19 94Q20 120 46 129L55 112" fill="#ffc93c" stroke="#102d6c" stroke-width="4"/><path class="o-right" d="M131 89Q164 71 161 94Q160 120 134 129L125 112" fill="#ffc93c" stroke="#102d6c" stroke-width="4"/><path d="M42 59Q90 26 138 59L141 109Q145 160 90 161Q35 160 39 109Z" fill="#ffc93c" stroke="#102d6c" stroke-width="4"/><path d="M48 72Q54 49 90 71Q126 49 132 72Q140 107 90 117Q40 107 48 72M64 129Q90 137 116 129L106 152H74Z" fill="#ffffff" stroke="none" stroke-width="4"/><g class="o-eyes"><ellipse cx="70" cy="86" rx="7.3" ry="10" fill="#102d6c"/><ellipse cx="73" cy="89" rx="3" ry="3.8" fill="#ffffff"/><ellipse cx="110" cy="86" rx="7.3" ry="10" fill="#102d6c"/><ellipse cx="113" cy="89" rx="3" ry="3.8" fill="#ffffff"/></g><path class="o-smile" d="M61 89q9 -14 18 0M101 89q9 -14 18 0" fill="none" stroke="#102d6c" stroke-width="5"/><path d="M81 93 90 87 99 93 90 104Z" fill="#102d6c" stroke="none" stroke-width="4"/><path d="M44 102Q90 127 136 102L130 119Q90 140 50 119Z" fill="#2855f3" stroke="none" stroke-width="4"/><path class="o-scarf" d="M105 120L122 114 148 136 135 137 131 146Z" fill="#2855f3" stroke="none" stroke-width="4"/><path d="M62 157h13m30 0h13" fill="none" stroke="#102d6c" stroke-width="7"/><g transform="translate(88 38) rotate(-5) scale(1.26)"><path d="M-28 0H28V17Q0 27 -28 17Z" fill="#102d6c" stroke="none" stroke-width="4"/><path d="M-52 0 0 -16 52 0 0 15Z" fill="#2855f3" stroke="#102d6c" stroke-width="3"/><path d="M0 0 39 6V22" fill="none" stroke="#ffc93c" stroke-width="3"/><path d="M39 17 45 29H33Z" fill="#ffc93c" stroke="none" stroke-width="4"/><ellipse cx="0" cy="0" rx="3" ry="3" fill="#ffffff"/></g></g></svg>'
const owlet = (parent, act) => {
  const el = make('div', 'olli', parent)
  el.innerHTML = OWL
  if (act) el.firstElementChild.dataset.act = act
  return el
}
const mates = cases.map((_, i) => { const el = spirit(i, $('cast')); el.style.setProperty('--b', i * -900); return el })
const opening = make('section', 'case open', main), stack = make('div', 'stack', opening)
cases.forEach((one, i) => {
  const say = make('div', i === cases.length - 1 ? 'say grad' : 'say', stack)
  say.style.setProperty('--d', 80 + i * 380)
  spirit(i, say)
  const who = make('p', 'who', say)
  make('b', '', who, one.kind)
  who.append(' ' + one.who.split(' · ')[0])
  lines(make('p', 'worry', say), one.worry)
})
make('p', 'note', stack, '학교 공식 서비스가 아니에요')
const sections = cases.map((one, i) => {
  const section = make('section', i === cases.length - 1 ? 'case grad' : 'case', main)
  const talk = make('div', 'talk', section), say = make('div', 'say', talk)
  spirit(i, say)
  const who = make('p', 'who', say)
  make('b', '', who, one.kind)
  who.append(one.who)
  lines(make('p', 'worry', say), one.worry)
  const reply = make('div', '', make('div', 'reply', talk))
  const bird = owlet(reply), box = make('div', 'answer-box', reply)
  make('p', 'by', box, '올리로 확인한 답')
  lines(make('h2', '', box), one.answer)
  const figure = make('figure', '', section)
  const shots = ['before', 'after'].map(kind => {
    const holder = make('div', 'shot ' + kind, figure), frame = make('div', 'frame', holder), img = make('img', '', frame)
    img.alt = one.alt[kind === 'before' ? 0 : 1]
    return { frame, img, kind }
  })
  section.dataset.way = i
  const hot = make('button', 'hot', shots[0].frame)
  hot.type = 'button'
  hot.setAttribute('aria-label', '답 보기')
  make('b', '', hot, '눌러 보기')
  hot.onclick = () => step(1)
  if (i > 1) {
    shots[1].frame.classList.add('win')
    const pop = make('div', 'pop', shots[1].frame), many = i === 3 ? 70 : 0
    pop.setAttribute('aria-hidden', 'true')
    for (let n = 0; n < many; n++) {
      const turn = n * 2.399, far = 80 + n * 47 % (i === 3 ? 330 : 210), bit = make('i', '', pop)
      for (const [key, value] of [['--x', Math.cos(turn) * far * 1.4 + 'px'], ['--y', Math.sin(turn) * far * .8 - 110 + 'px'], ['--r', n * 97 % 900 + 'deg'], ['--c', ['#ffc93c', '#5b8dff', '#5fe0c4', '#ff8fb3', '#c3a6ff', '#fff'][n % 6]], ['--w', n % 9 * 14]]) bit.style.setProperty(key, value)
    }
  }
  return { section, shots, talk, reply, bird }
})
// 그림 속 학점 막대의 자리. 숫자는 그림 그대로이고 막대의 색만 바꾼다.
const BARS = { s3_wide: [474, 196, 736, 46], s3_narrow: [24, 187, 760, 46], s4_wide: [474, 196, 742, 46], s4_narrow: [24, 187, 862, 46] }
/** 창 모양에 맞는 화면 그림을 건다. 앞뒤 학생 것만 받는다. */
function load(index) {
  const wide = narrow.matches ? 'narrow' : 'wide'
  return Promise.all(sections.map(({ shots }, i) => {
    if (Math.abs(i - index) > 1) return
    return Promise.all(shots.map(({ frame, img, kind }) => {
      const [src, width, height, mark] = art[cases[i].id + '_' + kind + '_' + wide]
      if (img.dataset.wide === wide) return
      img.dataset.wide = wide
      img.src = new URL(src, parent.document.baseURI).href
      frame.style.setProperty('--ratio', width / height)
      frame.style.setProperty('--full', width / 2 * grow(wide) + 'px')
      frame.querySelector('.mark')?.remove()
      frame.querySelector('.fill')?.remove()
      const bar = kind === 'after' && BARS[cases[i].id + '_' + wide]
      if (bar) Object.assign(make('i', 'fill', frame).style, { left: bar[0] / width * 100 + '%', top: bar[1] / height * 100 + '%', width: bar[2] / width * 100 + '%', height: bar[3] / height * 100 + '%' })
      if (kind === 'before') { const [x, y, w, h] = HOT[i][wide === 'wide' ? 0 : 1]; Object.assign(frame.querySelector('.hot').style, { left: x + '%', top: y + '%', width: w + '%', height: h + '%' }) }
      if (mark) Object.assign(make('i', 'mark', frame).style, { left: mark[0] / width * 100 + '%', top: mark[1] / height * 100 + '%', width: mark[2] / width * 100 + '%', height: mark[3] / height * 100 + '%' })
      return img.decode().catch(() => {})
    }))
  }))
}
// 화면은 두 배 크기로 찍었다. 글자가 흐려지지 않는 만큼만 키운다.
const grow = wide => wide === 'wide' ? 1.34 : 1.16
/** 화면이 차지할 높이를 정한다. 전후 그림이 모두 온전히 들어가고, 남는 높이는 글과 함께 가운데로 모인다. */
function fit() {
  const mob = narrow.matches, wide = mob ? 'narrow' : 'wide'
  sections.forEach(({ section, talk, reply }, i) => {
    const figure = section.querySelector('figure')
    const across = mob ? section.clientWidth - 36 : figure.clientWidth
    // 휴대폰에서 대답 칸은 접혀 있어도 펼친 높이를 빼 둔다. 그래야 답이 나올 때 화면 크기가 바뀌지 않는다.
    const room = mob ? section.clientHeight - 92 - talk.firstElementChild.offsetHeight - reply.scrollHeight - 26 : section.clientHeight - parseFloat(getComputedStyle(section).paddingBottom) - 24
    const tall = Math.max(...['before', 'after'].map(kind => {
      const [, width, height] = art[cases[i].id + '_' + kind + '_' + wide]
      return Math.min(across, width / 2 * grow(wide)) * height / width
    }))
    // 읽을 수 없을 만큼 작아지면 그림을 빼고 글만 둔다.
    figure.style.visibility = mob && room < 120 ? 'hidden' : ''
    figure.style.setProperty('--tall', Math.max(0, Math.min(tall, room)) + 'px')
  })
}
/** 넓은 화면에서는 다음 단추가 대답 바로 아래에 선다. */
function seat() {
  if (phase === FINAL) return
  if (narrow.matches) { next.style.top = next.style.left = ''; return }
  if (phase === 0) {
    next.style.left = stack.offsetLeft + 'px'
    next.style.top = Math.min(opening.offsetTop + stack.offsetTop + stack.offsetHeight + (innerHeight > 480 ? 24 : 8), innerHeight - (innerHeight > 480 ? 66 : 50)) + 'px'
    return
  }
  const { section, talk } = sections[who_(phase)]
  next.style.left = talk.offsetLeft + 'px'
  next.style.top = Math.min(section.offsetTop + talk.offsetTop + talk.offsetHeight + (innerHeight > 740 ? 32 : innerHeight > 480 ? 20 : 8), innerHeight - (innerHeight > 740 ? 74 : innerHeight > 480 ? 66 : 50)) + 'px'
}

// 마지막 장면의 판. 좌표는 판 위의 값이다.
let board, loadPieces = false, crewSpots = []
function layout() {
  const mob = narrow.matches
  const k = mob ? Math.min(innerWidth / 390, innerHeight / 720) : Math.min(innerWidth / 1310, innerHeight / 850)
  const w = innerWidth / k, h = innerHeight / k, mid = w / 2
  document.body.style.setProperty('--k', k)
  Object.assign(last.style, { width: w + 'px', height: h + 'px' })
  if (board) board.remove()
  board = make('div', '', null)
  last.prepend(board)
  const place = (el, x, y, wide, tall) => Object.assign(el.style, { left: x + 'px', top: y + 'px', width: wide + 'px', ...(tall && { height: tall + 'px' }) })
  const name = (key, x, y, wide, size, delay, quiet) => {
    const el = make('p', quiet ? 'name quiet' : 'name', board, labels[key])
    place(el, x, y - size * .7, wide)
    el.style.fontSize = size + 'px'
    el.style.setProperty('--d', delay)
  }
  const piece = (key, x, y, wide, tall, size, pad, delay) => {
    const el = make('div', 'piece', board)
    el.dataset.key = key
    place(el, x, y, wide, tall)
    el.style.padding = '0 ' + pad + 'px'
    el.style.setProperty('--d', delay)
    if (key === 'lunch') el.style.background = '#eff6ff'
    const img = make('img', '', el)
    img.alt = ''
    if (loadPieces) img.src = new URL(pieces[key], parent.document.baseURI).href
    name(key, x, y + tall + size * 1.25, wide, size, delay)
  }
  if (mob) {
    const wide = Math.min(330, w - 60), tall = wide * .591, y = (h - 85 - tall - 78) / 2
    piece('wish', mid - wide / 2, y, wide, tall, 17, 0, 160)
    // 그림 없이 이름만 늘어놓으면 탭처럼 보인다. 한 줄로 말한다.
    const more = make('p', 'name quiet', board, '로드맵과 시간표, 강의실 이동까지 한 번에')
    place(more, mid - wide / 2, y + tall + 62, wide)
    more.style.fontSize = '16px'
    more.style.setProperty('--d', 300)
  } else {
    const wide = 270, big = 480, gap = 56, top = 202, low = 264, label = 32, row = 22, y = (h - 54 - top - low - 2 * label - row) / 2
    ;[[-1, ['course', 'term']], [1, ['walk', 'lunch']]].forEach(([side, [a, b]], i) => {
      const x = mid + side * (big / 2 + gap + wide / 2) - wide / 2
      piece(a, x, y, wide, top, 17, 8, 260 + i * 80)
      piece(b, x, y + top + label + row, wide, low, 17, 8, 340 + i * 80)
    })
    const tall = big * .591
    piece('wish', mid - big / 2, y + (top + low + 2 * label + row - tall - label) / 2, big, tall, 21, 0, 160)
  }
  if (h > (mob ? 715 : 820)) {
    const how = make('p', '', board, sample ? '이제 같이 풀어 볼까요?' : '올리와 캠퍼스로')
    how.id = 'how'
    if (sample) how.className = 'sr'
    const size = mob ? 16 : 22
    how.style.fontSize = size + 'px'
    place(how, 0, h - (sample ? mob ? 119 : 125 : mob ? 133 : 143) - size * .7, w)
  }
  const a = mob ? 172 : 250, g = mob ? 14 : 16, b = mob ? 64 : 74
  if (sample) {
    // 올리와 네 유령이 단추 곁에 모인다. 휴대폰에서는 화면 위쪽에 선다.
    const crew = make('div', '', board), size = mob ? 52 : 92
    crew.id = 'crew'
    crew.setAttribute('aria-hidden', 'true')
    const spots = mob ? [-150, -92, 36, 94] : [-372, -274, 182, 280], y = mob ? 110 : h - 118
    crewSpots = spots.map(x => ({ x: (mid + x) * k, y: y * k, w: size * k }))
    const bird = owlet(crew); place(bird, mid + (mob ? -31 : -56), mob ? 100 : h - 222, mob ? 62 : 112)
  }
  place($('ask'), mid - (mob ? 130 : 160), h - (mob ? 92 : 100), mob ? 260 : 320, b)
  place($('mine'), mid + g / 2, h - (mob ? 92 : 100), a, b)
  place($('who'), 0, 0, w, h)
  place($('play'), mid - (mob ? 93 : 123), h - (mob ? 99 : 112), mob ? 186 : 246, mob ? 57 : 66)
  for (const el of document.querySelectorAll('.start b')) el.style.fontSize = (mob ? 16 : 21) + 'px'
  for (const el of document.querySelectorAll('.start small')) el.style.fontSize = (mob ? 13 : 15.5) + 'px'
  $('play').firstElementChild.style.fontSize = (mob ? 23 : 29) + 'px'
}

// The public story is watched in order: a scene opens the next one only after it has arrived.
const birds = []
let seen = 0, phase = 0, playing = 0, ready = false, cue
const allowed = i => sample ? Math.min(i, seen + 1) : i
const tell = message => parent.postMessage('olli:' + message, parent.location.origin)

/** 판 위에서의 자리. 옮기는 중인 몸짓은 세지 않는다. */
function rectOf(el) {
  let x = 0, y = 0
  for (let at = el; at && at !== document.body; at = at.offsetParent) { x += at.offsetLeft; y += at.offsetTop }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}
const hits = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
/** 답을 들은 유령이 모이는 자리: 화면 아래 가운데. 글이나 화면과 겹치면 서지 않는다. */
function gather(index) {
  const mob = narrow.matches, w = mob ? 46 : Math.max(58, Math.min(84, innerHeight * .095)), gap = w * 1.3
  const { section, talk } = sections[index], taken = [...section.querySelectorAll('.frame')].map(rectOf).concat(rectOf(talk), mob ? [] : rectOf(next))
  const y = mob ? innerHeight - 84 - w : innerHeight - w * 1.3
  return Array.from({ length: index }, (_, i) => ({ x: innerWidth / 2 + (i - (index - 1) / 2) * gap - w / 2, y, w, h: w }))
    .map((r, _, row) => ({ ...r, o: row.every(q => !taken.some(b => hits({ ...q, y: q.y - 8 }, b))) ? 1 : 0 }))
}
const at = ({ x, y, w }) => \`translate(\${x}px,\${y}px) scale(\${w / 92})\`
let looking = 0
/** 유령들을 제자리에 세운다. 방금 답을 들은 유령은 있던 자리에서 걸어 나온다. */
function stand(forward) {
  const final = phase === FINAL, index = who_(phase), many = !sample ? 0 : final ? crewSpots.length : phase ? index : 0, spots = final ? crewSpots : many ? gather(index) : []
  clearTimeout(looking)
  mates.forEach((el, i) => {
    const old = sections[i].section, to = spots[i], now = getComputedStyle(el), first = !old.classList.contains('gone'), box = first && old.querySelector('.ghost').getBoundingClientRect()
    const start = first ? { transform: at({ x: box.left, y: box.top, w: box.width }), opacity: 1 } : { transform: now.transform, opacity: now.opacity }
    el.getAnimations().forEach(a => a.cancel())
    old.classList.toggle('gone', i < many)
    el.classList.add('glad'); el.classList.remove('look')
    if (i >= many) { el.style.opacity = 0; return }
    Object.assign(el.style, { transform: at(to), opacity: to.o ?? 1 })
    if (!forward) return
    // 먼저 내려가고 그다음 옆으로 간다. 글 앞을 가로지르지 않는다.
    const from = new DOMMatrix(start.transform), low = \`translate(\${from.e + (to.x - from.e) * .3}px,\${from.f + (to.y - from.f) * .8}px) scale(\${from.a + (to.w / 92 - from.a) * .6})\`
    // 휴대폰의 마지막 화면은 가운데가 카드다. 가로지르지 않고 아래에서 옅어졌다가 카드 위에서 나타난다.
    if (final && narrow.matches) { el.animate([start, { transform: start.transform, opacity: 0, offset: .25 }, { transform: at({ ...to, y: to.y + 14 }), opacity: 0, offset: .26, easing: 'cubic-bezier(.2,.7,.3,1)' }, { transform: at(to), opacity: 1 }], { duration: 1300, delay: i * 90, fill: 'backwards' }); return }
    if (to.o === 0) { el.animate([start, { ...start, opacity: 0 }], { duration: 300 }); return }
    el.animate(first ? [{ ...start, easing: 'cubic-bezier(.5,0,.6,.7)' }, { transform: low, offset: .5, easing: 'cubic-bezier(.3,.5,.3,1)' }, { transform: at(to), opacity: 1 }] : [start, { transform: at(to), opacity: 1 }],
      { duration: 1000, delay: final ? i * 70 : 0, easing: first ? 'linear' : 'cubic-bezier(.45,0,.2,1)', fill: 'backwards' })
  })
  if (!final || !sample) return
  // 단추가 켜질 때 넷이 단추를 쳐다본다(신뢰의 진화 ncase.me/trust).
  looking = setTimeout(() => mates.forEach((el, i) => {
    el.style.setProperty('--lx', narrow.matches ? '0px' : (i < 2 ? 5 : -5) + 'px'); el.style.setProperty('--ly', narrow.matches ? '5px' : '0px')
    el.classList.remove('glad'); requestAnimationFrame(() => el.classList.add('look'))
  }), reduce.matches ? 0 : 1600)
}
/** 답 화면이 뜨고 1.2초 뒤, 표시한 줄만 카드 안에서 커져 1초 머문다(Parisian Love 6.4~7.5초). */
let nearing = 0
function near(index) {
  document.querySelectorAll('.veil,.lens').forEach(el => el.remove()); clearTimeout(nearing)
  if (index !== 1) return
  nearing = setTimeout(() => {
    const { frame, img } = sections[index].shots[1], mark = frame.querySelector('.mark')
    if (!mark) return
    const W = frame.offsetWidth, x = mark.offsetLeft, y = mark.offsetTop, w = mark.offsetWidth, h = mark.offsetHeight
    const room = Math.min(40, rectOf(frame).x - (narrow.matches ? 6 : rectOf(sections[index].talk).x + rectOf(sections[index].talk).w + 8)), big = Math.min(1.25, (W + 2 * room) / w)
    const veil = make('i', 'veil', frame), lens = make('i', 'lens', frame), copy = make('img', '', lens)
    copy.alt = ''; copy.src = img.src
    Object.assign(lens.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' })
    Object.assign(copy.style, { left: -x + 'px', top: -y + 'px', width: W + 'px', height: frame.offsetHeight + 'px' })
    const time = { duration: 2600, easing: 'linear', fill: 'both' }, ease = 'cubic-bezier(.45,0,.2,1)'
    veil.animate([{ opacity: 0, easing: ease }, { opacity: .45, offset: .3 }, { opacity: .45, offset: .7, easing: ease }, { opacity: 0 }], time)
    lens.animate([{ transform: 'none', easing: ease }, { transform: \`scale(\${big})\`, offset: .3 }, { transform: \`scale(\${big})\`, offset: .7, easing: ease }, { transform: 'none' }], time).finished.then(() => { veil.remove(); lens.remove() }, () => {})
  }, 1500)
}
// 여는 장면의 네 물음. 앞의 셋은 잇고, 이야기를 뒤집는 넷째 앞에서만 숨을 멈춘다.
let writing = false, run = 0
const wait = n => new Promise(done => setTimeout(done, n))
function write(span, text, n) {
  span.replaceChildren(text.slice(0, n)); make('i', 'caret', span); make('i', 'rest', span, text.slice(n))
}
const words = [...stack.querySelectorAll('.say')].map(say => [...say.querySelectorAll('.worry span')].map(span => [span, span.textContent]))
/** 누르면 기다리지 않고 네 물음이 다 보인다. */
function written() {
  if (!writing) return false
  writing = false; run++
  words.flat().forEach(([span, text]) => { span.textContent = text })
  stack.classList.add('all'); next.classList.remove('wait')
  return true
}
async function begin(open) {
  const me = ++run, says = [...stack.querySelectorAll('.say')]
  writing = true; next.classList.add('wait')
  words.flat().forEach(([span, text]) => { span.replaceChildren(); make('i', 'rest', span, text) })
  write(...words[0][0], 0)
  if (open) says[0].classList.add('in')
  for (const [i, spans] of words.entries()) {
    if (i === words.length - 1) await wait(900)
    if (me !== run) return
    says[i].classList.add('in')
    await wait(open && !i ? 250 : 650)
    for (const [span, text] of spans) {
      for (let n = 0; n <= text.length; n++) { if (me !== run) return; write(span, text, n); await wait(42) }
      if (me !== run) return
      span.textContent = text
    }
    await wait(350)
  }
  if (me === run) written()
}

function show() {
  const final = phase === FINAL, start = phase === 0, index = who_(phase), answered = !start && phase % 2 === 0
  if (start || final) delete document.body.dataset.who; else document.body.dataset.who = index
  opening.classList.toggle('on', start)
  opening.classList.toggle('past', !start)
  sections.forEach(({ section }, i) => {
    section.classList.toggle('on', !final && !start && i === index)
    section.classList.toggle('past', final || i < index)
    section.classList.toggle('answer', i < index || final || (i === index && answered))
    // 날아올 때는 날갯짓, 앉으면 기뻐한 뒤 쉰다.
    clearTimeout(birds[i])
    const wing = sections[i].bird.firstElementChild
    if (i === index && answered && !reduce.matches) { wing.dataset.act = 'glad'; birds[i] = setTimeout(() => { wing.dataset.act = 'idle' }, 1500 * motionScale) }
  })
  last.classList.toggle('on', final)
  nav.querySelectorAll('.step').forEach((step, i) => step.classList.toggle('on', i === (start ? 0 : final ? cases.length + 1 : index + 1)))
  segs.forEach((el, i) => {
    el.classList.toggle('done', i < phase)
    if (i === phase) el.setAttribute('aria-current', 'step'); else el.removeAttribute('aria-current')
    if (allowed(i) !== i) el.setAttribute('aria-disabled', 'true'); else el.removeAttribute('aria-disabled')
  })
  if (!final) $('who').hidden = true
  $('ask').hidden = !(final && sample)
  $('play').hidden = !(final && !sample)
  next.hidden = final
  if (!final) {
    const label = start ? '한 명씩 보기' : !answered ? '답 보기' : index === cases.length - 1 ? '시작하기' : '다음 학생'
    next.firstElementChild.textContent = label
    next.setAttribute('aria-label', label)
  }
  const target = final ? $(sample ? 'ask' : 'play') : next
  if (cue !== target) {
    cue?.removeAttribute('data-cue')
    cue = target
    cue.dataset.cue = 'true'
  }
  seat()
  const one = cases[index]
  $('spoken').textContent = final ? '이제 같이 풀어 볼까요?' : start ? '네 학생의 걱정 · ' + cases.map(c => c.kind + ' · ' + c.worry).join(' ') : answered ? one.kind + ', 올리로 확인한 답 · ' + one.answer : one.kind + ' 걱정 · ' + one.who + ' · ' + one.worry
}
function go(i) {
  i = allowed(Math.max(0, Math.min(FINAL, i)))
  if (!ready || i === phase) return
  written()
  if (i > 0 && phase === 0) tell('warm')
  const jump = Math.abs(i - phase) > 1, forward = i === phase + 1 && !reduce.matches
  phase = i
  const first = i > seen
  seen = Math.max(seen, i)
  load(who_(Math.min(i, FINAL - 1)))
  if (i >= FINAL - 2 && !loadPieces) { loadPieces = true; layout() }
  sections.forEach(({ section }, n) => section.classList.toggle('led', forward && i > 1 && i % 2 === 1 && n === who_(i)))
  show()
  stand(forward)
  near(forward && i % 2 === 0 ? who_(i) : -1)
  if (i === FINAL && forward) {
    // 마지막 답의 카드가 그대로 다섯 조각의 가운데로 간다.
    const piece = last.querySelector('[data-key=wish]'), card = rectOf(sections[cases.length - 1].shots[1].frame), k = parseFloat(document.body.style.getPropertyValue('--k')), to = { x: piece.offsetLeft, y: piece.offsetTop, w: piece.offsetWidth }
    piece.style.zIndex = 1
    piece.animate([{ transform: \`translate(\${card.x / k - to.x}px,\${card.y / k - to.y}px) scale(\${card.w / k / to.w})\`, transformOrigin: '0 0', opacity: 1 }, { transform: 'none', transformOrigin: '0 0', opacity: 1 }], { duration: 1000, easing: 'cubic-bezier(.45,0,.2,1)' })
  }
  readThen(first)
  clearTimeout(playing)
  // 움직이는 동안의 손짓은 버린다. 한 번에 한 장면이다.
  playing = reduce.matches || jump ? 0 : setTimeout(() => playing = 0, (i % 2 ? 800 : 900) * motionScale)
  // 뒤에서 앱을 미리 그리는 일은 유령과 카드가 다 선 뒤에 시킨다. 함께 하면 움직임이 걸린다.
  if (i === FINAL) setTimeout(() => tell('hand'), forward ? 2100 : 0)
}
// 물음을 읽을 만큼 두었다가 답이 저절로 나온다. 위 막대가 그 시간만큼 찬다. 되돌아와 볼 때와 움직임을 줄인 화면에서는 누를 때까지 기다린다.
const READ = [4800, 5200, 4800, 5600]
let reading, offering
function readThen(first) {
  clearTimeout(reading); clearTimeout(offering); next.classList.remove('held')
  segs.forEach(el => el.classList.remove('timing'))
  if (!first || !sample || reduce.matches || phase % 2 === 0 || phase === FINAL) return
  const at = phase, ms = READ[who_(phase)] * motionScale
  segs[at].style.setProperty('--read', ms + 'ms')
  segs[at].classList.add('timing')
  reading = setTimeout(() => {
    if (phase !== at) return
    if (document.hidden) return readThen(true)
    go(at + 1)
    // '답 보기'를 누르려던 손이 같은 자리에 바뀌어 선 '다음 학생'을 눌러 답을 지나치지 않게, 답이 다 나온 뒤에 단추를 내놓는다.
    next.classList.add('held')
    offering = setTimeout(() => next.classList.remove('held'), 2400 * motionScale)
  }, ms)
}
const step = dir => { if (!playing && !(phase === 0 && written())) go(phase + dir) }

let departing = false
function enterApp(way = 'enter') {
  if (departing) return
  departing = true
  tell(way)
}
$('play').onclick = () => enterApp()
// 네 학생의 걱정하던 상태를 그대로 연다(lib/tryStudents.ts). 고르는 것은 마지막 장면에서만 한다.
const TRY = ['freshman', 'returning', 'studying', 'finishing']
const choices = cases.map((one, i) => {
  const button = document.createElement('button')
  button.type = 'button'
  make('b', '', button, one.kind + (i ? '' : ' · 2026년 2월'))
  make('span', '', button, one.worry)
  button.onclick = () => enterApp('try-' + TRY[i])
  button.onpointerenter = () => tell('warm')
  $('who').insertBefore(button, $('back'))
  return button
})
function choosing(open) {
  $('who').hidden = !open
  cue?.removeAttribute('data-cue')
  cue = open ? choices[0] : $('mine')
  cue.dataset.cue = 'true'
  ;(open ? choices[0] : $('ask')).focus({ preventScroll: true })
}
// 고르게 하지 않는다. 앱에서 유령이 끝까지 데려간다(owl/TryCoach.tsx).
$('ask').onclick = () => enterApp('try-tour')
$('back').onclick = () => choosing(false)
$('mine').onclick = () => enterApp()
for (const id of ['ask', 'mine']) $(id).onpointerenter = () => tell('warm')
$('home').onclick = () => go(0)
next.onclick = () => next.classList.contains('held') || step(1)

let lastWheel = -1000, wheelSum = 0, touch = null, lockedWheel = false
addEventListener('wheel', e => {
  if (e.ctrlKey || e.metaKey) return
  e.preventDefault()
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
  const t = e.timeStamp
  if (t - lastWheel > 440) { lockedWheel = false; wheelSum = 0 }
  lastWheel = t
  // A stream starting during playback is spent, even when its inertial tail
  // continues past the last frame. Only a quiet gap starts a new gesture.
  if (playing) lockedWheel = true
  if (lockedWheel) return
  wheelSum += e.deltaY * (e.deltaMode ? 16 : 1)
  if (Math.abs(wheelSum) >= 7) { lockedWheel = true; step(Math.sign(wheelSum)) }
}, { passive: false })
addEventListener('touchstart', e => { touch = !playing && e.touches.length === 1 ? e.touches[0] : null }, { passive: true })
addEventListener('touchmove', e => { if (e.touches.length > 1) touch = null }, { passive: true })
addEventListener('touchcancel', () => touch = null)
addEventListener('touchend', e => {
  if (!touch) return
  const end = e.changedTouches[0], dy = touch.clientY - end.clientY, dx = touch.clientX - end.clientX
  touch = null
  const far = Math.abs(dy) > Math.abs(dx) ? dy : dx
  if (Math.abs(far) > 24) {
    if (e.cancelable) e.preventDefault()
    step(Math.sign(far))
  }
}, { passive: false })
onkeydown = e => {
  if (e.key === 'Escape' && !$('who').hidden) { choosing(false); return }
  if (e.key === 'Escape') { if (!sample) enterApp('skip'); else if (phase === FINAL) enterApp('try-tour'); return }
  if (e.key === 'Enter' && (e.target === document.body || e.target.hidden || (phase === FINAL && e.target === segs[FINAL]))) { e.preventDefault(); if (!e.repeat) cue?.click(); return }
  if (e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key === ' ' && e.target.matches('#who button:focus-visible,#play:focus-visible,#ask:focus-visible,#mine:focus-visible')) return
  if (['ArrowDown', 'PageDown', 'ArrowRight', 'ArrowUp', 'PageUp', 'ArrowLeft', 'End', 'Home', ' '].includes(e.key)) {
    e.preventDefault()
    if (e.repeat) return
    if (e.key === 'End') { if (!sample || !playing) go(FINAL) } else if (e.key === 'Home') go(0); else step(/Up|Left/.test(e.key) || e.shiftKey ? -1 : 1)
  }
}
onresize = () => { layout(); fit(); seat(); stand(false); load(who_(Math.min(phase, FINAL - 1))) }

layout()
Promise.all([document.fonts.load('400 16px Plan', '올'), document.fonts.load('800 26px Plan', '올'), document.querySelector('#home img').decode().catch(() => {})]).then(() => {
  ready = true
  fit()
  if (!reduce.matches) next.classList.add('wait')
  show()
  // index.html이 먼저 그려 둔 빈 말풍선을 그대로 이어받아 첫 물음을 쓴다.
  const boot = parent.document.querySelector('#boot-story .ghost')
  if (reduce.matches) stack.classList.add('all')
  else {
    begin(!!boot)
    if (boot) { stack.querySelector('.ghost').getAnimations().forEach(a => { a.currentTime = boot.getAnimations()[0]?.currentTime ?? 0 }); document.body.classList.add('boot'); requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('boot'))) }
  }
  tell('ready')
  load(0)
  window.rendered = true
})
<\/script></body></html>
`,ee=""+new URL("PretendardVariable-CJuje-Rk.woff2",import.meta.url).href,te=""+new URL("plan-landing-VbVHpnng.woff2",import.meta.url).href,Z="U+20-7e, U+a0, U+a7, U+a9, U+ab, U+b0, U+b7, U+bb, U+d7, U+e9, U+f7, U+2011, U+2013-2014, U+2018-2019, U+201c-201d, U+2022, U+2024, U+2026-2027, U+2039-203b, U+2060, U+2160-2163, U+2192-2193, U+2197, U+21ba-21bb, U+2212, U+2248, U+22ef, U+2318, U+2460-2466, U+24c7, U+25a0-25a1, U+25b3, U+25cb, U+25cf, U+2605, U+26a0, U+2713, U+3008-3009, U+300c-300d, U+30fb, U+3131, U+3147, U+314e, U+318d, U+ac00-ac01, U+ac04, U+ac08, U+ac12, U+ac15, U+ac19, U+ac1c, U+ac2f, U+ac70-ac71, U+ac74, U+ac78, U+ac80, U+ac83, U+ac8c, U+aca8, U+acb0, U+acb9, U+acbd, U+acc1, U+acc4, U+ace0, U+ace8, U+acf1, U+acf3, U+acf5, U+acfc, U+ad1c, U+ad50, U+ad6c-ad6d, U+adf8, U+ae00, U+ae08-ae09, U+ae30, U+ae34, U+ae4c, U+ae50, U+aed8, U+af2d, U+af43, U+afbc, U+b00c, U+b05d, U+b098, U+b09c, U+b0a0, U+b0a8, U+b0ae, U+b0b4, U+b0b8, U+b113, U+b123-b124, U+b137, U+b144, U+b178, U+b192-b193, U+b204, U+b208, U+b20c, U+b215, U+b220, U+b294, U+b298, U+b2a5, U+b2c8, U+b2e4, U+b2e8, U+b2f4-b2f5, U+b300, U+b354, U+b358, U+b369, U+b36e, U+b370, U+b3c4, U+b3cc, U+b3d9, U+b3fc, U+b418, U+b41c, U+b450, U+b454, U+b458, U+b4a4, U+b4dc, U+b4e4, U+b54c, U+b5a0, U+b5bb, U+b611, U+b728, U+b72c, U+b73b, U+b77c, U+b791, U+b798, U+b7ec, U+b7fc, U+b824-b825, U+b839, U+b840, U+b85c-b85d, U+b860, U+b8b0, U+b8e8, U+b974, U+b978, U+b97c, U+b984, U+b9ac, U+b9b0, U+b9bc, U+b9c8-b9c9, U+b9cc, U+b9d0, U+b9de, U+b9e8, U+b9f5, U+ba38, U+ba3c, U+ba48, U+ba70, U+ba74, U+ba85, U+baa8-baa9, U+bab8, U+babb, U+bb38, U+bb3c, U+bb50, U+bb58, U+bbf8, U+bc00, U+bc14, U+bc1b, U+bc29, U+bc30, U+bc84, U+bc88, U+bcf4-bcf5, U+bcf8, U+bcfc, U+bd10, U+bd80-bd81, U+bd88, U+bd99, U+be0c, U+be44, U+be48, U+be5b, U+be60, U+be7c, U+bed0, U+c0ac, U+c0c1, U+c0c9, U+c0dd, U+c11c-c11d, U+c120, U+c124, U+c12f, U+c138, U+c14b, U+c18c-c18d, U+c190, U+c218, U+c228, U+c22b, U+c270, U+c2a4, U+c2b5, U+c2dc-c2dd, U+c2e0, U+c2e4, U+c313, U+c368, U+c4f4, U+c529, U+c544, U+c548-c54a, U+c55e, U+c571, U+c57c, U+c587, U+c591, U+c5b4, U+c5c5-c5c6, U+c5c8, U+c5d0, U+c5ec-c5ed, U+c5f0, U+c5f4, U+c601, U+c605-c606, U+c624, U+c628, U+c62c, U+c62e, U+c640, U+c65c, U+c678, U+c67c, U+c694, U+c6a9, U+c6b0, U+c6b4, U+c6c0, U+c6c3, U+c6cc, U+c6d0, U+c6d4, U+c704, U+c720-c721, U+c73c, U+c740, U+c744, U+c74c, U+c751, U+c758, U+c774, U+c778, U+c77c-c77d, U+c784-c785, U+c787-c788, U+c790-c791, U+c7a0-c7a1, U+c7a5, U+c7ac, U+c800, U+c804, U+c808, U+c810-c811, U+c815, U+c81c, U+c838, U+c84c, U+c870-c871, U+c878, U+c881, U+c88c, U+c8fc, U+c904, U+c911, U+c9c0-c9c1, U+c9c4, U+c9c8, U+c9d1, U+c9d3, U+c9f8, U+cabd, U+cc0d, U+cc28, U+cc2c, U+cc2e, U+cc3c-cc3e, U+cc44, U+cc98, U+ccab, U+ccad, U+ccb4, U+ccd0, U+cd08, U+cd94, U+cd98, U+cdb0, U+ce58, U+ce5c, U+ce74, U+ce78, U+cea0, U+cee4, U+cf1c, U+d06c, U+d07c, U+d0a4, U+d0a8, U+d0c0, U+d0d5, U+d0dc-d0dd, U+d0ed, U+d130, U+d14c, U+d15c, U+d2b8, U+d2c0, U+d30c, U+d310, U+d37c, U+d3bc, U+d3ed, U+d3f0, U+d45c, U+d480, U+d48d, U+d558-d559, U+d55c, U+d560, U+d568, U+d574-d575, U+d588, U+d5a5, U+d600, U+d654-d655, U+d68d, U+d6c4, U+d734, U+d750, U+d770, U+d788, U+d78c, U+ff08-ff09, U+ff0b-ff0d, U+ff1a-ff1b, U+ff5e",N=(a,t)=>"@font-face{font-family:Plan;src:url("+new URL(a,document.baseURI).href+") format('woff2');font-weight:100 900;font-display:swap;unicode-range:"+t+"}",ne=N(ee,ae())+N(te,Z);function ae(){const a=[];let t=44032;for(const[,o,b=o]of Z.matchAll(/U\+(\w+)(?:-(\w+))?/g)){const r=parseInt(o,16);r<t||r>55203||(r>t&&a.push("U+"+t.toString(16)+"-"+(r-1).toString(16)),t=parseInt(b,16)+1)}return[...a,"U+"+t.toString(16)+"-d7a3"].join(",")}function ie(){var t;const a=document.querySelector(".workspace-tabs");a&&a.getBoundingClientRect().top<0&&((t=document.querySelector(".studio-workspace"))==null||t.scrollTo({top:0,behavior:"instant"}),window.scrollTo({top:0,behavior:"instant"}))}function oe(a,t,o){const b=a.contentWindow;let r=0,l=!1;const p=()=>{l||(l=!0,cancelAnimationFrame(r),o())},g=e=>{e.preventDefault(),e.stopImmediatePropagation(),t=!0,document.querySelector("#planner-main")&&p()},m=new AbortController,x={capture:!0,signal:m.signal};window.addEventListener("keydown",g,x),b.addEventListener("keydown",g,x),window.addEventListener("click",g,x),window.addEventListener("wheel",e=>e.preventDefault(),{passive:!1,signal:m.signal});function i(){if(ie(),t){p();return}const e=a.animate([{opacity:1},{opacity:0}],{duration:400,easing:"ease-in-out",fill:"forwards"});e.startTime=performance.now(),e.finished.then(p,p)}const y=()=>{const e=document.querySelector("#planner-main");return!e||!t&&!!e.querySelector(".shell-loading")},h=performance.now();let d=h;function s(){const e=performance.now();y()&&(d=e),e-h<2e3&&(d===e||!t&&e-d<100)?r=requestAnimationFrame(s):i()}return s(),()=>{l=!0,m.abort(),cancelAnimationFrame(r)}}const re=Object.fromEntries(Object.entries(Object.assign({"./hand/course.webp":S,"./hand/lunch.webp":T,"./hand/term.webp":D,"./hand/walk.webp":P,"./hand/wish.webp":L,"./story/s1_after_narrow.webp":E,"./story/s1_after_wide.webp":C,"./story/s1_before_narrow.webp":R,"./story/s1_before_wide.webp":H,"./story/s2_after_narrow.webp":G,"./story/s2_after_wide.webp":Y,"./story/s2_before_narrow.webp":O,"./story/s2_before_wide.webp":B,"./story/s3_after_narrow.webp":W,"./story/s3_after_wide.webp":Q,"./story/s3_before_narrow.webp":J,"./story/s3_before_wide.webp":X,"./story/s4_after_narrow.webp":F,"./story/s4_after_wide.webp":q,"./story/s4_before_narrow.webp":V,"./story/s4_before_wide.webp":$})).map(([a,t])=>[a.slice(a.lastIndexOf("/")+1,-5),t])),se=K.replace(/@font-face\{[^}]*__PLAN_FONT__[^}]*\}/,()=>ne).replace(/__SHOT_(\w+?)__/g,(a,t)=>new URL(re[t],document.baseURI).href);function me({enter:a,warm:t,ready:o=!0,failed:b=!1,approaching:r}){const l=c.useRef(null),[p,g]=c.useState(!1),[m,x]=c.useState(!1),[i,y]=c.useState(),[h]=c.useState(z),d=i==="audit"||i==="plan"||i!=null&&i.startsWith("try-")?i:void 0,s=c.useRef({enter:a,warm:t,approaching:r});return s.current={enter:a,warm:t,approaching:r},j("gateHand",m?"true":void 0),j("gateEnter",String(!!i&&o)),c.useLayoutEffect(()=>{function e(n){var u,I,M,U,k,v,_;if(n.source!==((u=l.current)==null?void 0:u.contentWindow)||n.origin!==location.origin)return;n.data==="olli:ready"&&(g(!0),(I=l.current)==null||I.focus()),n.data==="olli:warm"&&((U=(M=s.current).warm)==null||U.call(M)),n.data==="olli:hand"&&x(!0);const w=(k=/^olli:(enter|skip|audit|try-[a-z]+)$/.exec(String(n.data)))==null?void 0:k[1];w&&((_=(v=s.current).warm)==null||_.call(v),y(w==="enter"?"play":w))}return window.addEventListener("message",e),()=>window.removeEventListener("message",e)},[]),c.useLayoutEffect(()=>{if(!p)return;let e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>{var n;return(n=document.getElementById("boot-story"))==null?void 0:n.remove()})});return()=>{var n;cancelAnimationFrame(e),(n=document.getElementById("boot-story"))==null||n.remove()}},[p]),c.useLayoutEffect(()=>{var e,n;o&&(m||i)&&((n=(e=s.current).approaching)==null||n.call(e,d))},[o,m,i,d]),c.useLayoutEffect(()=>{if(!(!o||!i||!l.current))return oe(l.current,i==="skip"||i==="plan",()=>{if(d){s.current.enter(d);return}const e=document.querySelector(".ob-panel[data-state=open]");e==null||e.setAttribute("data-from-hand",""),s.current.enter(),requestAnimationFrame(()=>requestAnimationFrame(()=>{var n;return(n=(e==null?void 0:e.querySelector("[data-open-focus]"))??(e==null?void 0:e.querySelector("h2")))==null?void 0:n.focus({preventScroll:!0})}))})},[i,o,d]),f.jsxs("div",{className:"olli-gate","data-enter":!!i&&o,"data-hand":m||void 0,"data-radix-aria-hidden-exclude":"",children:[!p&&f.jsx("div",{className:"olli-loading",role:"status",children:"올리 · 입학부터 졸업까지"}),f.jsx(A,{}),f.jsx("iframe",{title:"올리 · 입학부터 졸업까지",srcDoc:se,"data-sample":!0,ref:l}),h&&p&&!i&&f.jsx("button",{type:"button",className:"gate-own",onClick:()=>{var e,n;(n=(e=s.current).warm)==null||n.call(e),y("plan")},children:"내 계획 열기"}),b&&f.jsx("button",{onClick:()=>location.reload(),children:"홈 다시 열기"})]})}export{me as Gate};
