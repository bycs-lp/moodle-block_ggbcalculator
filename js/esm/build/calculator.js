import{useEffect as d,useId as g,useRef as c,useState as f}from"react";import{jsx as a}from"react/jsx-runtime";var s=window,m=500,n=null,w=t=>s.GGBApplet?Promise.resolve():(n||(n=new Promise((r,o)=>{let e=document.createElement("script");e.src=t,e.onload=()=>r(),e.onerror=()=>{n=null,o(new Error(`Could not load ${t}`))},document.head.appendChild(e)})),n);function b({deployUrl:t,language:r,loadError:o}){let e=`block_ggbcalculator_${g().replace(/:/g,"")}`,l=c(null),i=c(!1),[u,p]=f(!1);return d(()=>{w(t).then(()=>{i.current||!l.current||!s.GGBApplet||(i.current=!0,new s.GGBApplet({appName:"suite",featureSet:"bayern_gr",vendor:"bycs",language:r,width:l.current.clientWidth,height:m,showToolBar:!0,showAlgebraInput:!0,showMenuBar:!1,showZoomButtons:!0,showFullscreenButton:!0,enableFileFeatures:!1,disableJavaScript:!0,scaleContainerClass:"block_ggbcalculator_applet"},!0).inject(e))}).catch(()=>p(!0))},[t,r,e]),u?a("div",{className:"alert alert-danger mb-0",role:"alert",children:o}):a("div",{className:"block_ggbcalculator_applet w-100",children:a("div",{id:e,ref:l})})}export{b as default};
/**
 * GeoGebra graphing calculator with the Bavarian exam feature set (bayern_gr).
 *
 * @module     block_ggbcalculator/calculator
 * @copyright  2026, ISB Bayern
 * @author     Dr. Peter Mayer
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
//# sourceMappingURL=calculator.js.map
