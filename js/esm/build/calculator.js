import{useEffect as w,useId as v,useRef as o,useState as A}from"react";import{jsx as u}from"react/jsx-runtime";var d=window,h=500,i=null,B=t=>d.GGBApplet?Promise.resolve():(i||(i=new Promise((n,l)=>{let e=document.createElement("script");e.src=t,e.onload=()=>n(),e.onerror=()=>{i=null,l(new Error(`Could not load ${t}`))},document.head.appendChild(e)})),i);function E({deployUrl:t,language:n,loadError:l}){let e=`block_ggbcalculator_${v().replace(/:/g,"")}`,a=o(null),s=o(null),p=o(!1),c=o(null),[G,b]=A(!1);return w(()=>{B(t).then(()=>{p.current||!s.current||!d.GGBApplet||(p.current=!0,new d.GGBApplet({appName:"suite",featureSet:"bayern_gr",vendor:"bycs",language:n,width:s.current.clientWidth,height:h,showToolBar:!0,showAlgebraInput:!0,showMenuBar:!1,showZoomButtons:!0,showFullscreenButton:!0,enableFileFeatures:!1,disableJavaScript:!0,appletOnLoad:r=>{c.current=r}},!0).inject(e))}).catch(()=>b(!0))},[t,n,e]),w(()=>{if(!a.current)return;let r=0,m=new ResizeObserver(([g])=>{cancelAnimationFrame(r),r=requestAnimationFrame(()=>{let f=Math.floor(g.contentRect.width);c.current&&f>0&&c.current.setSize(f,h)})});return m.observe(a.current),()=>{cancelAnimationFrame(r),m.disconnect()}},[]),G?u("div",{className:"alert alert-danger mb-0",role:"alert",children:l}):u("div",{className:"block_ggbcalculator_applet w-100 overflow-hidden",ref:a,children:u("div",{id:e,ref:s})})}export{E as default};
/**
 * GeoGebra graphing calculator with the Bavarian exam feature set (bayern_gr).
 *
 * @module     block_ggbcalculator/calculator
 * @copyright  2026, ISB Bayern
 * @author     Dr. Peter Mayer
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
//# sourceMappingURL=calculator.js.map
