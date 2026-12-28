(()=>{var tE=Object.create;var R_=Object.defineProperty;var nE=Object.getOwnPropertyDescriptor;var iE=Object.getOwnPropertyNames;var rE=Object.getPrototypeOf,aE=Object.prototype.hasOwnProperty;var D_=(t=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(t,{get:(e,n)=>(typeof require<"u"?require:e)[n]}):t)(function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')});var Ir=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var sE=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of iE(e))!aE.call(t,r)&&r!==n&&R_(t,r,{get:()=>e[r],enumerable:!(i=nE(e,r))||i.enumerable});return t};var ze=(t,e,n)=>(n=t!=null?tE(rE(t)):{},sE(e||!t||!t.__esModule?R_(n,"default",{value:t,enumerable:!0}):n,t));var q_=Ir(je=>{"use strict";var jl=Symbol.for("react.element"),oE=Symbol.for("react.portal"),lE=Symbol.for("react.fragment"),uE=Symbol.for("react.strict_mode"),cE=Symbol.for("react.profiler"),dE=Symbol.for("react.provider"),fE=Symbol.for("react.context"),hE=Symbol.for("react.forward_ref"),pE=Symbol.for("react.suspense"),mE=Symbol.for("react.memo"),gE=Symbol.for("react.lazy"),F_=Symbol.iterator;function xE(t){return t===null||typeof t!="object"?null:(t=F_&&t[F_]||t["@@iterator"],typeof t=="function"?t:null)}var U_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},B_=Object.assign,O_={};function lo(t,e,n){this.props=t,this.context=e,this.refs=O_,this.updater=n||U_}lo.prototype.isReactComponent={};lo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};lo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function V_(){}V_.prototype=lo.prototype;function sx(t,e,n){this.props=t,this.context=e,this.refs=O_,this.updater=n||U_}var ox=sx.prototype=new V_;ox.constructor=sx;B_(ox,lo.prototype);ox.isPureReactComponent=!0;var N_=Array.isArray,z_=Object.prototype.hasOwnProperty,lx={current:null},H_={key:!0,ref:!0,__self:!0,__source:!0};function G_(t,e,n){var i,r={},a=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(a=""+e.key),e)z_.call(e,i)&&!H_.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:jl,type:t,key:a,ref:s,props:r,_owner:lx.current}}function yE(t,e){return{$$typeof:jl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function ux(t){return typeof t=="object"&&t!==null&&t.$$typeof===jl}function vE(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var k_=/\/+/g;function ax(t,e){return typeof t=="object"&&t!==null&&t.key!=null?vE(""+t.key):e.toString(36)}function Xd(t,e,n,i,r){var a=typeof t;(a==="undefined"||a==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case jl:case oE:s=!0}}if(s)return s=t,r=r(s),t=i===""?"."+ax(s,0):i,N_(r)?(n="",t!=null&&(n=t.replace(k_,"$&/")+"/"),Xd(r,e,n,"",function(u){return u})):r!=null&&(ux(r)&&(r=yE(r,n+(!r.key||s&&s.key===r.key?"":(""+r.key).replace(k_,"$&/")+"/")+t)),e.push(r)),1;if(s=0,i=i===""?".":i+":",N_(t))for(var o=0;o<t.length;o++){a=t[o];var l=i+ax(a,o);s+=Xd(a,e,n,l,r)}else if(l=xE(t),typeof l=="function")for(t=l.call(t),o=0;!(a=t.next()).done;)a=a.value,l=i+ax(a,o++),s+=Xd(a,e,n,l,r);else if(a==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function qd(t,e,n){if(t==null)return t;var i=[],r=0;return Xd(t,i,"","",function(a){return e.call(n,a,r++)}),i}function SE(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var En={current:null},Yd={transition:null},_E={ReactCurrentDispatcher:En,ReactCurrentBatchConfig:Yd,ReactCurrentOwner:lx};function W_(){throw Error("act(...) is not supported in production builds of React.")}je.Children={map:qd,forEach:function(t,e,n){qd(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return qd(t,function(){e++}),e},toArray:function(t){return qd(t,function(e){return e})||[]},only:function(t){if(!ux(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};je.Component=lo;je.Fragment=lE;je.Profiler=cE;je.PureComponent=sx;je.StrictMode=uE;je.Suspense=pE;je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_E;je.act=W_;je.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=B_({},t.props),r=t.key,a=t.ref,s=t._owner;if(e!=null){if(e.ref!==void 0&&(a=e.ref,s=lx.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)z_.call(e,l)&&!H_.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:jl,type:t.type,key:r,ref:a,props:i,_owner:s}};je.createContext=function(t){return t={$$typeof:fE,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:dE,_context:t},t.Consumer=t};je.createElement=G_;je.createFactory=function(t){var e=G_.bind(null,t);return e.type=t,e};je.createRef=function(){return{current:null}};je.forwardRef=function(t){return{$$typeof:hE,render:t}};je.isValidElement=ux;je.lazy=function(t){return{$$typeof:gE,_payload:{_status:-1,_result:t},_init:SE}};je.memo=function(t,e){return{$$typeof:mE,type:t,compare:e===void 0?null:e}};je.startTransition=function(t){var e=Yd.transition;Yd.transition={};try{t()}finally{Yd.transition=e}};je.unstable_act=W_;je.useCallback=function(t,e){return En.current.useCallback(t,e)};je.useContext=function(t){return En.current.useContext(t)};je.useDebugValue=function(){};je.useDeferredValue=function(t){return En.current.useDeferredValue(t)};je.useEffect=function(t,e){return En.current.useEffect(t,e)};je.useId=function(){return En.current.useId()};je.useImperativeHandle=function(t,e,n){return En.current.useImperativeHandle(t,e,n)};je.useInsertionEffect=function(t,e){return En.current.useInsertionEffect(t,e)};je.useLayoutEffect=function(t,e){return En.current.useLayoutEffect(t,e)};je.useMemo=function(t,e){return En.current.useMemo(t,e)};je.useReducer=function(t,e,n){return En.current.useReducer(t,e,n)};je.useRef=function(t){return En.current.useRef(t)};je.useState=function(t){return En.current.useState(t)};je.useSyncExternalStore=function(t,e,n){return En.current.useSyncExternalStore(t,e,n)};je.useTransition=function(){return En.current.useTransition()};je.version="18.3.1"});var et=Ir((cO,X_)=>{"use strict";X_.exports=q_()});var nM=Ir(ht=>{"use strict";function hx(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<Kd(r,e))t[i]=e,t[n]=r,n=i;else break e}}function Fi(t){return t.length===0?null:t[0]}function jd(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,a=r>>>1;i<a;){var s=2*(i+1)-1,o=t[s],l=s+1,u=t[l];if(0>Kd(o,n))l<r&&0>Kd(u,o)?(t[i]=u,t[l]=n,i=l):(t[i]=o,t[s]=n,i=s);else if(l<r&&0>Kd(u,n))t[i]=u,t[l]=n,i=l;else break e}}return e}function Kd(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(Y_=performance,ht.unstable_now=function(){return Y_.now()}):(cx=Date,K_=cx.now(),ht.unstable_now=function(){return cx.now()-K_});var Y_,cx,K_,nr=[],sa=[],ME=1,pi=null,gn=3,Zd=!1,cs=!1,Jl=!1,Z_=typeof setTimeout=="function"?setTimeout:null,J_=typeof clearTimeout=="function"?clearTimeout:null,$_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function px(t){for(var e=Fi(sa);e!==null;){if(e.callback===null)jd(sa);else if(e.startTime<=t)jd(sa),e.sortIndex=e.expirationTime,hx(nr,e);else break;e=Fi(sa)}}function mx(t){if(Jl=!1,px(t),!cs)if(Fi(nr)!==null)cs=!0,xx(gx);else{var e=Fi(sa);e!==null&&yx(mx,e.startTime-t)}}function gx(t,e){cs=!1,Jl&&(Jl=!1,J_(Ql),Ql=-1),Zd=!0;var n=gn;try{for(px(e),pi=Fi(nr);pi!==null&&(!(pi.expirationTime>e)||t&&!tM());){var i=pi.callback;if(typeof i=="function"){pi.callback=null,gn=pi.priorityLevel;var r=i(pi.expirationTime<=e);e=ht.unstable_now(),typeof r=="function"?pi.callback=r:pi===Fi(nr)&&jd(nr),px(e)}else jd(nr);pi=Fi(nr)}if(pi!==null)var a=!0;else{var s=Fi(sa);s!==null&&yx(mx,s.startTime-e),a=!1}return a}finally{pi=null,gn=n,Zd=!1}}var Jd=!1,$d=null,Ql=-1,Q_=5,eM=-1;function tM(){return!(ht.unstable_now()-eM<Q_)}function dx(){if($d!==null){var t=ht.unstable_now();eM=t;var e=!0;try{e=$d(!0,t)}finally{e?Zl():(Jd=!1,$d=null)}}else Jd=!1}var Zl;typeof $_=="function"?Zl=function(){$_(dx)}:typeof MessageChannel<"u"?(fx=new MessageChannel,j_=fx.port2,fx.port1.onmessage=dx,Zl=function(){j_.postMessage(null)}):Zl=function(){Z_(dx,0)};var fx,j_;function xx(t){$d=t,Jd||(Jd=!0,Zl())}function yx(t,e){Ql=Z_(function(){t(ht.unstable_now())},e)}ht.unstable_IdlePriority=5;ht.unstable_ImmediatePriority=1;ht.unstable_LowPriority=4;ht.unstable_NormalPriority=3;ht.unstable_Profiling=null;ht.unstable_UserBlockingPriority=2;ht.unstable_cancelCallback=function(t){t.callback=null};ht.unstable_continueExecution=function(){cs||Zd||(cs=!0,xx(gx))};ht.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q_=0<t?Math.floor(1e3/t):5};ht.unstable_getCurrentPriorityLevel=function(){return gn};ht.unstable_getFirstCallbackNode=function(){return Fi(nr)};ht.unstable_next=function(t){switch(gn){case 1:case 2:case 3:var e=3;break;default:e=gn}var n=gn;gn=e;try{return t()}finally{gn=n}};ht.unstable_pauseExecution=function(){};ht.unstable_requestPaint=function(){};ht.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=gn;gn=t;try{return e()}finally{gn=n}};ht.unstable_scheduleCallback=function(t,e,n){var i=ht.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:ME++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,hx(sa,t),Fi(nr)===null&&t===Fi(sa)&&(Jl?(J_(Ql),Ql=-1):Jl=!0,yx(mx,n-i))):(t.sortIndex=r,hx(nr,t),cs||Zd||(cs=!0,xx(gx))),t};ht.unstable_shouldYield=tM;ht.unstable_wrapCallback=function(t){var e=gn;return function(){var n=gn;gn=e;try{return t.apply(this,arguments)}finally{gn=n}}}});var rM=Ir((fO,iM)=>{"use strict";iM.exports=nM()});var lT=Ir(ei=>{"use strict";var wE=et(),Jn=rM();function ie(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var dw=new Set,_u={};function ws(t,e){Eo(t,e),Eo(t+"Capture",e)}function Eo(t,e){for(_u[t]=e,t=0;t<e.length;t++)dw.add(e[t])}var Fr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zx=Object.prototype.hasOwnProperty,CE=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,aM={},sM={};function TE(t){return zx.call(sM,t)?!0:zx.call(aM,t)?!1:CE.test(t)?sM[t]=!0:(aM[t]=!0,!1)}function LE(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function AE(t,e,n,i){if(e===null||typeof e>"u"||LE(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Dn(t,e,n,i,r,a,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=a,this.removeEmptyString=s}var hn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){hn[t]=new Dn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];hn[e]=new Dn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){hn[t]=new Dn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){hn[t]=new Dn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){hn[t]=new Dn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){hn[t]=new Dn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){hn[t]=new Dn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){hn[t]=new Dn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){hn[t]=new Dn(t,5,!1,t.toLowerCase(),null,!1,!1)});var D0=/[\-:]([a-z])/g;function F0(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(D0,F0);hn[e]=new Dn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(D0,F0);hn[e]=new Dn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(D0,F0);hn[e]=new Dn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){hn[t]=new Dn(t,1,!1,t.toLowerCase(),null,!1,!1)});hn.xlinkHref=new Dn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){hn[t]=new Dn(t,1,!1,t.toLowerCase(),null,!0,!0)});function N0(t,e,n,i){var r=hn.hasOwnProperty(e)?hn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(AE(e,n,r,i)&&(n=null),i||r===null?TE(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Br=wE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Qd=Symbol.for("react.element"),fo=Symbol.for("react.portal"),ho=Symbol.for("react.fragment"),k0=Symbol.for("react.strict_mode"),Hx=Symbol.for("react.profiler"),fw=Symbol.for("react.provider"),hw=Symbol.for("react.context"),U0=Symbol.for("react.forward_ref"),Gx=Symbol.for("react.suspense"),Wx=Symbol.for("react.suspense_list"),B0=Symbol.for("react.memo"),la=Symbol.for("react.lazy");Symbol.for("react.scope");Symbol.for("react.debug_trace_mode");var pw=Symbol.for("react.offscreen");Symbol.for("react.legacy_hidden");Symbol.for("react.cache");Symbol.for("react.tracing_marker");var oM=Symbol.iterator;function eu(t){return t===null||typeof t!="object"?null:(t=oM&&t[oM]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Object.assign,vx;function lu(t){if(vx===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);vx=e&&e[1]||""}return`
`+vx+t}var Sx=!1;function _x(t,e){if(!t||Sx)return"";Sx=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),a=i.stack.split(`
`),s=r.length-1,o=a.length-1;1<=s&&0<=o&&r[s]!==a[o];)o--;for(;1<=s&&0<=o;s--,o--)if(r[s]!==a[o]){if(s!==1||o!==1)do if(s--,o--,0>o||r[s]!==a[o]){var l=`
`+r[s].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=s&&0<=o);break}}}finally{Sx=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?lu(t):""}function IE(t){switch(t.tag){case 5:return lu(t.type);case 16:return lu("Lazy");case 13:return lu("Suspense");case 19:return lu("SuspenseList");case 0:case 2:case 15:return t=_x(t.type,!1),t;case 11:return t=_x(t.type.render,!1),t;case 1:return t=_x(t.type,!0),t;default:return""}}function qx(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ho:return"Fragment";case fo:return"Portal";case Hx:return"Profiler";case k0:return"StrictMode";case Gx:return"Suspense";case Wx:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case hw:return(t.displayName||"Context")+".Consumer";case fw:return(t._context.displayName||"Context")+".Provider";case U0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case B0:return e=t.displayName||null,e!==null?e:qx(t.type)||"Memo";case la:e=t._payload,t=t._init;try{return qx(t(e))}catch{}}return null}function bE(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return qx(e);case 8:return e===k0?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ma(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function mw(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function EE(t){var e=mw(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,a=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(s){i=""+s,a.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ef(t){t._valueTracker||(t._valueTracker=EE(t))}function gw(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=mw(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function bf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Xx(t,e){var n=e.checked;return Rt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function lM(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Ma(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function xw(t,e){e=e.checked,e!=null&&N0(t,"checked",e,!1)}function Yx(t,e){xw(t,e);var n=Ma(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Kx(t,e.type,n):e.hasOwnProperty("defaultValue")&&Kx(t,e.type,Ma(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function uM(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Kx(t,e,n){(e!=="number"||bf(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var uu=Array.isArray;function Co(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Ma(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function $x(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ie(91));return Rt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function cM(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ie(92));if(uu(n)){if(1<n.length)throw Error(ie(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ma(n)}}function yw(t,e){var n=Ma(e.value),i=Ma(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function dM(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function vw(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jx(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?vw(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var tf,Sw=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(tf=tf||document.createElement("div"),tf.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=tf.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Mu(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var fu={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},PE=["Webkit","ms","Moz","O"];Object.keys(fu).forEach(function(t){PE.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),fu[e]=fu[t]})});function _w(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||fu.hasOwnProperty(t)&&fu[t]?(""+e).trim():e+"px"}function Mw(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=_w(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var RE=Rt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Zx(t,e){if(e){if(RE[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ie(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ie(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ie(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ie(62))}}function Jx(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Qx=null;function O0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var e0=null,To=null,Lo=null;function fM(t){if(t=Vu(t)){if(typeof e0!="function")throw Error(ie(280));var e=t.stateNode;e&&(e=ih(e),e0(t.stateNode,t.type,e))}}function ww(t){To?Lo?Lo.push(t):Lo=[t]:To=t}function Cw(){if(To){var t=To,e=Lo;if(Lo=To=null,fM(t),e)for(t=0;t<e.length;t++)fM(e[t])}}function Tw(t,e){return t(e)}function Lw(){}var Mx=!1;function Aw(t,e,n){if(Mx)return t(e,n);Mx=!0;try{return Tw(t,e,n)}finally{Mx=!1,(To!==null||Lo!==null)&&(Lw(),Cw())}}function wu(t,e){var n=t.stateNode;if(n===null)return null;var i=ih(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ie(231,e,typeof n));return n}var t0=!1;if(Fr)try{uo={},Object.defineProperty(uo,"passive",{get:function(){t0=!0}}),window.addEventListener("test",uo,uo),window.removeEventListener("test",uo,uo)}catch{t0=!1}var uo;function DE(t,e,n,i,r,a,s,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var hu=!1,Ef=null,Pf=!1,n0=null,FE={onError:function(t){hu=!0,Ef=t}};function NE(t,e,n,i,r,a,s,o,l){hu=!1,Ef=null,DE.apply(FE,arguments)}function kE(t,e,n,i,r,a,s,o,l){if(NE.apply(this,arguments),hu){if(hu){var u=Ef;hu=!1,Ef=null}else throw Error(ie(198));Pf||(Pf=!0,n0=u)}}function Cs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Iw(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function hM(t){if(Cs(t)!==t)throw Error(ie(188))}function UE(t){var e=t.alternate;if(!e){if(e=Cs(t),e===null)throw Error(ie(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var a=r.alternate;if(a===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===a.child){for(a=r.child;a;){if(a===n)return hM(r),t;if(a===i)return hM(r),e;a=a.sibling}throw Error(ie(188))}if(n.return!==i.return)n=r,i=a;else{for(var s=!1,o=r.child;o;){if(o===n){s=!0,n=r,i=a;break}if(o===i){s=!0,i=r,n=a;break}o=o.sibling}if(!s){for(o=a.child;o;){if(o===n){s=!0,n=a,i=r;break}if(o===i){s=!0,i=a,n=r;break}o=o.sibling}if(!s)throw Error(ie(189))}}if(n.alternate!==i)throw Error(ie(190))}if(n.tag!==3)throw Error(ie(188));return n.stateNode.current===n?t:e}function bw(t){return t=UE(t),t!==null?Ew(t):null}function Ew(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Ew(t);if(e!==null)return e;t=t.sibling}return null}var Pw=Jn.unstable_scheduleCallback,pM=Jn.unstable_cancelCallback,BE=Jn.unstable_shouldYield,OE=Jn.unstable_requestPaint,Vt=Jn.unstable_now,VE=Jn.unstable_getCurrentPriorityLevel,V0=Jn.unstable_ImmediatePriority,Rw=Jn.unstable_UserBlockingPriority,Rf=Jn.unstable_NormalPriority,zE=Jn.unstable_LowPriority,Dw=Jn.unstable_IdlePriority,Qf=null,sr=null;function HE(t){if(sr&&typeof sr.onCommitFiberRoot=="function")try{sr.onCommitFiberRoot(Qf,t,void 0,(t.current.flags&128)===128)}catch{}}var Oi=Math.clz32?Math.clz32:qE,GE=Math.log,WE=Math.LN2;function qE(t){return t>>>=0,t===0?32:31-(GE(t)/WE|0)|0}var nf=64,rf=4194304;function cu(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Df(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,a=t.pingedLanes,s=n&268435455;if(s!==0){var o=s&~r;o!==0?i=cu(o):(a&=s,a!==0&&(i=cu(a)))}else s=n&~r,s!==0?i=cu(s):a!==0&&(i=cu(a));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,a=e&-e,r>=a||r===16&&(a&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Oi(e),r=1<<n,i|=t[n],e&=~r;return i}function XE(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function YE(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,a=t.pendingLanes;0<a;){var s=31-Oi(a),o=1<<s,l=r[s];l===-1?((o&n)===0||(o&i)!==0)&&(r[s]=XE(o,e)):l<=e&&(t.expiredLanes|=o),a&=~o}}function i0(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Fw(){var t=nf;return nf<<=1,(nf&4194240)===0&&(nf=64),t}function wx(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Bu(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Oi(e),t[e]=n}function KE(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Oi(n),a=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~a}}function z0(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Oi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ut=0;function Nw(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var kw,H0,Uw,Bw,Ow,r0=!1,af=[],pa=null,ma=null,ga=null,Cu=new Map,Tu=new Map,ca=[],$E="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function mM(t,e){switch(t){case"focusin":case"focusout":pa=null;break;case"dragenter":case"dragleave":ma=null;break;case"mouseover":case"mouseout":ga=null;break;case"pointerover":case"pointerout":Cu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Tu.delete(e.pointerId)}}function tu(t,e,n,i,r,a){return t===null||t.nativeEvent!==a?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[r]},e!==null&&(e=Vu(e),e!==null&&H0(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function jE(t,e,n,i,r){switch(e){case"focusin":return pa=tu(pa,t,e,n,i,r),!0;case"dragenter":return ma=tu(ma,t,e,n,i,r),!0;case"mouseover":return ga=tu(ga,t,e,n,i,r),!0;case"pointerover":var a=r.pointerId;return Cu.set(a,tu(Cu.get(a)||null,t,e,n,i,r)),!0;case"gotpointercapture":return a=r.pointerId,Tu.set(a,tu(Tu.get(a)||null,t,e,n,i,r)),!0}return!1}function Vw(t){var e=hs(t.target);if(e!==null){var n=Cs(e);if(n!==null){if(e=n.tag,e===13){if(e=Iw(n),e!==null){t.blockedOn=e,Ow(t.priority,function(){Uw(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function vf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=a0(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Qx=i,n.target.dispatchEvent(i),Qx=null}else return e=Vu(n),e!==null&&H0(e),t.blockedOn=n,!1;e.shift()}return!0}function gM(t,e,n){vf(t)&&n.delete(e)}function ZE(){r0=!1,pa!==null&&vf(pa)&&(pa=null),ma!==null&&vf(ma)&&(ma=null),ga!==null&&vf(ga)&&(ga=null),Cu.forEach(gM),Tu.forEach(gM)}function nu(t,e){t.blockedOn===e&&(t.blockedOn=null,r0||(r0=!0,Jn.unstable_scheduleCallback(Jn.unstable_NormalPriority,ZE)))}function Lu(t){function e(r){return nu(r,t)}if(0<af.length){nu(af[0],t);for(var n=1;n<af.length;n++){var i=af[n];i.blockedOn===t&&(i.blockedOn=null)}}for(pa!==null&&nu(pa,t),ma!==null&&nu(ma,t),ga!==null&&nu(ga,t),Cu.forEach(e),Tu.forEach(e),n=0;n<ca.length;n++)i=ca[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ca.length&&(n=ca[0],n.blockedOn===null);)Vw(n),n.blockedOn===null&&ca.shift()}var Ao=Br.ReactCurrentBatchConfig,Ff=!0;function JE(t,e,n,i){var r=ut,a=Ao.transition;Ao.transition=null;try{ut=1,G0(t,e,n,i)}finally{ut=r,Ao.transition=a}}function QE(t,e,n,i){var r=ut,a=Ao.transition;Ao.transition=null;try{ut=4,G0(t,e,n,i)}finally{ut=r,Ao.transition=a}}function G0(t,e,n,i){if(Ff){var r=a0(t,e,n,i);if(r===null)Ex(t,e,i,Nf,n),mM(t,i);else if(jE(r,t,e,n,i))i.stopPropagation();else if(mM(t,i),e&4&&-1<$E.indexOf(t)){for(;r!==null;){var a=Vu(r);if(a!==null&&kw(a),a=a0(t,e,n,i),a===null&&Ex(t,e,i,Nf,n),a===r)break;r=a}r!==null&&i.stopPropagation()}else Ex(t,e,i,null,n)}}var Nf=null;function a0(t,e,n,i){if(Nf=null,t=O0(i),t=hs(t),t!==null)if(e=Cs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Iw(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Nf=t,null}function zw(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(VE()){case V0:return 1;case Rw:return 4;case Rf:case zE:return 16;case Dw:return 536870912;default:return 16}default:return 16}}var fa=null,W0=null,Sf=null;function Hw(){if(Sf)return Sf;var t,e=W0,n=e.length,i,r="value"in fa?fa.value:fa.textContent,a=r.length;for(t=0;t<n&&e[t]===r[t];t++);var s=n-t;for(i=1;i<=s&&e[n-i]===r[a-i];i++);return Sf=r.slice(t,1<i?1-i:void 0)}function _f(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function sf(){return!0}function xM(){return!1}function Qn(t){function e(n,i,r,a,s){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?sf:xM,this.isPropagationStopped=xM,this}return Rt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=sf)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=sf)},persist:function(){},isPersistent:sf}),e}var Uo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},q0=Qn(Uo),Ou=Rt({},Uo,{view:0,detail:0}),eP=Qn(Ou),Cx,Tx,iu,eh=Rt({},Ou,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:X0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==iu&&(iu&&t.type==="mousemove"?(Cx=t.screenX-iu.screenX,Tx=t.screenY-iu.screenY):Tx=Cx=0,iu=t),Cx)},movementY:function(t){return"movementY"in t?t.movementY:Tx}}),yM=Qn(eh),tP=Rt({},eh,{dataTransfer:0}),nP=Qn(tP),iP=Rt({},Ou,{relatedTarget:0}),Lx=Qn(iP),rP=Rt({},Uo,{animationName:0,elapsedTime:0,pseudoElement:0}),aP=Qn(rP),sP=Rt({},Uo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),oP=Qn(sP),lP=Rt({},Uo,{data:0}),vM=Qn(lP),uP={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cP={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dP={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fP(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=dP[t])?!!e[t]:!1}function X0(){return fP}var hP=Rt({},Ou,{key:function(t){if(t.key){var e=uP[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=_f(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?cP[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:X0,charCode:function(t){return t.type==="keypress"?_f(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?_f(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),pP=Qn(hP),mP=Rt({},eh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),SM=Qn(mP),gP=Rt({},Ou,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:X0}),xP=Qn(gP),yP=Rt({},Uo,{propertyName:0,elapsedTime:0,pseudoElement:0}),vP=Qn(yP),SP=Rt({},eh,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),_P=Qn(SP),MP=[9,13,27,32],Y0=Fr&&"CompositionEvent"in window,pu=null;Fr&&"documentMode"in document&&(pu=document.documentMode);var wP=Fr&&"TextEvent"in window&&!pu,Gw=Fr&&(!Y0||pu&&8<pu&&11>=pu),_M=" ",MM=!1;function Ww(t,e){switch(t){case"keyup":return MP.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qw(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var po=!1;function CP(t,e){switch(t){case"compositionend":return qw(e);case"keypress":return e.which!==32?null:(MM=!0,_M);case"textInput":return t=e.data,t===_M&&MM?null:t;default:return null}}function TP(t,e){if(po)return t==="compositionend"||!Y0&&Ww(t,e)?(t=Hw(),Sf=W0=fa=null,po=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Gw&&e.locale!=="ko"?null:e.data;default:return null}}var LP={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wM(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!LP[t.type]:e==="textarea"}function Xw(t,e,n,i){ww(i),e=kf(e,"onChange"),0<e.length&&(n=new q0("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var mu=null,Au=null;function AP(t){iC(t,0)}function th(t){var e=xo(t);if(gw(e))return t}function IP(t,e){if(t==="change")return e}var Yw=!1;Fr&&(Fr?(lf="oninput"in document,lf||(Ax=document.createElement("div"),Ax.setAttribute("oninput","return;"),lf=typeof Ax.oninput=="function"),of=lf):of=!1,Yw=of&&(!document.documentMode||9<document.documentMode));var of,lf,Ax;function CM(){mu&&(mu.detachEvent("onpropertychange",Kw),Au=mu=null)}function Kw(t){if(t.propertyName==="value"&&th(Au)){var e=[];Xw(e,Au,t,O0(t)),Aw(AP,e)}}function bP(t,e,n){t==="focusin"?(CM(),mu=e,Au=n,mu.attachEvent("onpropertychange",Kw)):t==="focusout"&&CM()}function EP(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return th(Au)}function PP(t,e){if(t==="click")return th(e)}function RP(t,e){if(t==="input"||t==="change")return th(e)}function DP(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var zi=typeof Object.is=="function"?Object.is:DP;function Iu(t,e){if(zi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!zx.call(e,r)||!zi(t[r],e[r]))return!1}return!0}function TM(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function LM(t,e){var n=TM(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=TM(n)}}function $w(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?$w(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function jw(){for(var t=window,e=bf();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=bf(t.document)}return e}function K0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function FP(t){var e=jw(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&$w(n.ownerDocument.documentElement,n)){if(i!==null&&K0(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,a=Math.min(i.start,r);i=i.end===void 0?a:Math.min(i.end,r),!t.extend&&a>i&&(r=i,i=a,a=r),r=LM(n,a);var s=LM(n,i);r&&s&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==s.node||t.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),a>i?(t.addRange(e),t.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var NP=Fr&&"documentMode"in document&&11>=document.documentMode,mo=null,s0=null,gu=null,o0=!1;function AM(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;o0||mo==null||mo!==bf(i)||(i=mo,"selectionStart"in i&&K0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),gu&&Iu(gu,i)||(gu=i,i=kf(s0,"onSelect"),0<i.length&&(e=new q0("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=mo)))}function uf(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var go={animationend:uf("Animation","AnimationEnd"),animationiteration:uf("Animation","AnimationIteration"),animationstart:uf("Animation","AnimationStart"),transitionend:uf("Transition","TransitionEnd")},Ix={},Zw={};Fr&&(Zw=document.createElement("div").style,"AnimationEvent"in window||(delete go.animationend.animation,delete go.animationiteration.animation,delete go.animationstart.animation),"TransitionEvent"in window||delete go.transitionend.transition);function nh(t){if(Ix[t])return Ix[t];if(!go[t])return t;var e=go[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Zw)return Ix[t]=e[n];return t}var Jw=nh("animationend"),Qw=nh("animationiteration"),eC=nh("animationstart"),tC=nh("transitionend"),nC=new Map,IM="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ca(t,e){nC.set(t,e),ws(e,[t])}for(cf=0;cf<IM.length;cf++)df=IM[cf],bM=df.toLowerCase(),EM=df[0].toUpperCase()+df.slice(1),Ca(bM,"on"+EM);var df,bM,EM,cf;Ca(Jw,"onAnimationEnd");Ca(Qw,"onAnimationIteration");Ca(eC,"onAnimationStart");Ca("dblclick","onDoubleClick");Ca("focusin","onFocus");Ca("focusout","onBlur");Ca(tC,"onTransitionEnd");Eo("onMouseEnter",["mouseout","mouseover"]);Eo("onMouseLeave",["mouseout","mouseover"]);Eo("onPointerEnter",["pointerout","pointerover"]);Eo("onPointerLeave",["pointerout","pointerover"]);ws("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ws("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ws("onBeforeInput",["compositionend","keypress","textInput","paste"]);ws("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var du="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kP=new Set("cancel close invalid load scroll toggle".split(" ").concat(du));function PM(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,kE(i,e,void 0,t),t.currentTarget=null}function iC(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var a=void 0;if(e)for(var s=i.length-1;0<=s;s--){var o=i[s],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==a&&r.isPropagationStopped())break e;PM(r,o,u),a=l}else for(s=0;s<i.length;s++){if(o=i[s],l=o.instance,u=o.currentTarget,o=o.listener,l!==a&&r.isPropagationStopped())break e;PM(r,o,u),a=l}}}if(Pf)throw t=n0,Pf=!1,n0=null,t}function yt(t,e){var n=e[f0];n===void 0&&(n=e[f0]=new Set);var i=t+"__bubble";n.has(i)||(rC(e,t,2,!1),n.add(i))}function bx(t,e,n){var i=0;e&&(i|=4),rC(n,t,i,e)}var ff="_reactListening"+Math.random().toString(36).slice(2);function bu(t){if(!t[ff]){t[ff]=!0,dw.forEach(function(n){n!=="selectionchange"&&(kP.has(n)||bx(n,!1,t),bx(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ff]||(e[ff]=!0,bx("selectionchange",!1,e))}}function rC(t,e,n,i){switch(zw(e)){case 1:var r=JE;break;case 4:r=QE;break;default:r=G0}n=r.bind(null,e,n,t),r=void 0,!t0||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Ex(t,e,n,i,r){var a=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;s=s.return}for(;o!==null;){if(s=hs(o),s===null)return;if(l=s.tag,l===5||l===6){i=a=s;continue e}o=o.parentNode}}i=i.return}Aw(function(){var u=a,c=O0(n),f=[];e:{var d=nC.get(t);if(d!==void 0){var p=q0,m=t;switch(t){case"keypress":if(_f(n)===0)break e;case"keydown":case"keyup":p=pP;break;case"focusin":m="focus",p=Lx;break;case"focusout":m="blur",p=Lx;break;case"beforeblur":case"afterblur":p=Lx;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=yM;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=nP;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=xP;break;case Jw:case Qw:case eC:p=aP;break;case tC:p=vP;break;case"scroll":p=eP;break;case"wheel":p=_P;break;case"copy":case"cut":case"paste":p=oP;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=SM}var v=(e&4)!==0,g=!v&&t==="scroll",h=v?d!==null?d+"Capture":null:d;v=[];for(var x=u,S;x!==null;){S=x;var _=S.stateNode;if(S.tag===5&&_!==null&&(S=_,h!==null&&(_=wu(x,h),_!=null&&v.push(Eu(x,_,S)))),g)break;x=x.return}0<v.length&&(d=new p(d,m,null,n,c),f.push({event:d,listeners:v}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==Qx&&(m=n.relatedTarget||n.fromElement)&&(hs(m)||m[Nr]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(m=n.relatedTarget||n.toElement,p=u,m=m?hs(m):null,m!==null&&(g=Cs(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(v=yM,_="onMouseLeave",h="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(v=SM,_="onPointerLeave",h="onPointerEnter",x="pointer"),g=p==null?d:xo(p),S=m==null?d:xo(m),d=new v(_,x+"leave",p,n,c),d.target=g,d.relatedTarget=S,_=null,hs(c)===u&&(v=new v(h,x+"enter",m,n,c),v.target=S,v.relatedTarget=g,_=v),g=_,p&&m)t:{for(v=p,h=m,x=0,S=v;S;S=co(S))x++;for(S=0,_=h;_;_=co(_))S++;for(;0<x-S;)v=co(v),x--;for(;0<S-x;)h=co(h),S--;for(;x--;){if(v===h||h!==null&&v===h.alternate)break t;v=co(v),h=co(h)}v=null}else v=null;p!==null&&RM(f,d,p,v,!1),m!==null&&g!==null&&RM(f,g,m,v,!0)}}e:{if(d=u?xo(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var L=IP;else if(wM(d))if(Yw)L=RP;else{L=EP;var C=bP}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(L=PP);if(L&&(L=L(t,u))){Xw(f,L,n,c);break e}C&&C(t,d,u),t==="focusout"&&(C=d._wrapperState)&&C.controlled&&d.type==="number"&&Kx(d,"number",d.value)}switch(C=u?xo(u):window,t){case"focusin":(wM(C)||C.contentEditable==="true")&&(mo=C,s0=u,gu=null);break;case"focusout":gu=s0=mo=null;break;case"mousedown":o0=!0;break;case"contextmenu":case"mouseup":case"dragend":o0=!1,AM(f,n,c);break;case"selectionchange":if(NP)break;case"keydown":case"keyup":AM(f,n,c)}var y;if(Y0)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else po?Ww(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Gw&&n.locale!=="ko"&&(po||M!=="onCompositionStart"?M==="onCompositionEnd"&&po&&(y=Hw()):(fa=c,W0="value"in fa?fa.value:fa.textContent,po=!0)),C=kf(u,M),0<C.length&&(M=new vM(M,t,null,n,c),f.push({event:M,listeners:C}),y?M.data=y:(y=qw(n),y!==null&&(M.data=y)))),(y=wP?CP(t,n):TP(t,n))&&(u=kf(u,"onBeforeInput"),0<u.length&&(c=new vM("onBeforeInput","beforeinput",null,n,c),f.push({event:c,listeners:u}),c.data=y))}iC(f,e)})}function Eu(t,e,n){return{instance:t,listener:e,currentTarget:n}}function kf(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,a=r.stateNode;r.tag===5&&a!==null&&(r=a,a=wu(t,n),a!=null&&i.unshift(Eu(t,a,r)),a=wu(t,e),a!=null&&i.push(Eu(t,a,r))),t=t.return}return i}function co(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function RM(t,e,n,i,r){for(var a=e._reactName,s=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=wu(n,a),l!=null&&s.unshift(Eu(n,l,o))):r||(l=wu(n,a),l!=null&&s.push(Eu(n,l,o)))),n=n.return}s.length!==0&&t.push({event:e,listeners:s})}var UP=/\r\n?/g,BP=/\u0000|\uFFFD/g;function DM(t){return(typeof t=="string"?t:""+t).replace(UP,`
`).replace(BP,"")}function hf(t,e,n){if(e=DM(e),DM(t)!==e&&n)throw Error(ie(425))}function Uf(){}var l0=null,u0=null;function c0(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var d0=typeof setTimeout=="function"?setTimeout:void 0,OP=typeof clearTimeout=="function"?clearTimeout:void 0,FM=typeof Promise=="function"?Promise:void 0,VP=typeof queueMicrotask=="function"?queueMicrotask:typeof FM<"u"?function(t){return FM.resolve(null).then(t).catch(zP)}:d0;function zP(t){setTimeout(function(){throw t})}function Px(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Lu(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Lu(e)}function xa(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function NM(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Bo=Math.random().toString(36).slice(2),ar="__reactFiber$"+Bo,Pu="__reactProps$"+Bo,Nr="__reactContainer$"+Bo,f0="__reactEvents$"+Bo,HP="__reactListeners$"+Bo,GP="__reactHandles$"+Bo;function hs(t){var e=t[ar];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Nr]||n[ar]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=NM(t);t!==null;){if(n=t[ar])return n;t=NM(t)}return e}t=n,n=t.parentNode}return null}function Vu(t){return t=t[ar]||t[Nr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function xo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ie(33))}function ih(t){return t[Pu]||null}var h0=[],yo=-1;function Ta(t){return{current:t}}function vt(t){0>yo||(t.current=h0[yo],h0[yo]=null,yo--)}function pt(t,e){yo++,h0[yo]=t.current,t.current=e}var wa={},Sn=Ta(wa),Hn=Ta(!1),ys=wa;function Po(t,e){var n=t.type.contextTypes;if(!n)return wa;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},a;for(a in n)r[a]=e[a];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(t){return t=t.childContextTypes,t!=null}function Bf(){vt(Hn),vt(Sn)}function kM(t,e,n){if(Sn.current!==wa)throw Error(ie(168));pt(Sn,e),pt(Hn,n)}function aC(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ie(108,bE(t)||"Unknown",r));return Rt({},n,i)}function Of(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||wa,ys=Sn.current,pt(Sn,t),pt(Hn,Hn.current),!0}function UM(t,e,n){var i=t.stateNode;if(!i)throw Error(ie(169));n?(t=aC(t,e,ys),i.__reactInternalMemoizedMergedChildContext=t,vt(Hn),vt(Sn),pt(Sn,t)):vt(Hn),pt(Hn,n)}var Er=null,rh=!1,Rx=!1;function sC(t){Er===null?Er=[t]:Er.push(t)}function WP(t){rh=!0,sC(t)}function La(){if(!Rx&&Er!==null){Rx=!0;var t=0,e=ut;try{var n=Er;for(ut=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Er=null,rh=!1}catch(r){throw Er!==null&&(Er=Er.slice(t+1)),Pw(V0,La),r}finally{ut=e,Rx=!1}}return null}var vo=[],So=0,Vf=null,zf=0,mi=[],gi=0,vs=null,Pr=1,Rr="";function ds(t,e){vo[So++]=zf,vo[So++]=Vf,Vf=t,zf=e}function oC(t,e,n){mi[gi++]=Pr,mi[gi++]=Rr,mi[gi++]=vs,vs=t;var i=Pr;t=Rr;var r=32-Oi(i)-1;i&=~(1<<r),n+=1;var a=32-Oi(e)+r;if(30<a){var s=r-r%5;a=(i&(1<<s)-1).toString(32),i>>=s,r-=s,Pr=1<<32-Oi(e)+r|n<<r|i,Rr=a+t}else Pr=1<<a|n<<r|i,Rr=t}function $0(t){t.return!==null&&(ds(t,1),oC(t,1,0))}function j0(t){for(;t===Vf;)Vf=vo[--So],vo[So]=null,zf=vo[--So],vo[So]=null;for(;t===vs;)vs=mi[--gi],mi[gi]=null,Rr=mi[--gi],mi[gi]=null,Pr=mi[--gi],mi[gi]=null}var Zn=null,jn=null,Tt=!1,Bi=null;function lC(t,e){var n=xi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function BM(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Zn=t,jn=xa(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Zn=t,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=vs!==null?{id:Pr,overflow:Rr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=xi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Zn=t,jn=null,!0):!1;default:return!1}}function p0(t){return(t.mode&1)!==0&&(t.flags&128)===0}function m0(t){if(Tt){var e=jn;if(e){var n=e;if(!BM(t,e)){if(p0(t))throw Error(ie(418));e=xa(n.nextSibling);var i=Zn;e&&BM(t,e)?lC(i,n):(t.flags=t.flags&-4097|2,Tt=!1,Zn=t)}}else{if(p0(t))throw Error(ie(418));t.flags=t.flags&-4097|2,Tt=!1,Zn=t}}}function OM(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Zn=t}function pf(t){if(t!==Zn)return!1;if(!Tt)return OM(t),Tt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!c0(t.type,t.memoizedProps)),e&&(e=jn)){if(p0(t))throw uC(),Error(ie(418));for(;e;)lC(t,e),e=xa(e.nextSibling)}if(OM(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ie(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){jn=xa(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}jn=null}}else jn=Zn?xa(t.stateNode.nextSibling):null;return!0}function uC(){for(var t=jn;t;)t=xa(t.nextSibling)}function Ro(){jn=Zn=null,Tt=!1}function Z0(t){Bi===null?Bi=[t]:Bi.push(t)}var qP=Br.ReactCurrentBatchConfig;function ru(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ie(309));var i=n.stateNode}if(!i)throw Error(ie(147,t));var r=i,a=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===a?e.ref:(e=function(s){var o=r.refs;s===null?delete o[a]:o[a]=s},e._stringRef=a,e)}if(typeof t!="string")throw Error(ie(284));if(!n._owner)throw Error(ie(290,t))}return t}function mf(t,e){throw t=Object.prototype.toString.call(e),Error(ie(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function VM(t){var e=t._init;return e(t._payload)}function cC(t){function e(h,x){if(t){var S=h.deletions;S===null?(h.deletions=[x],h.flags|=16):S.push(x)}}function n(h,x){if(!t)return null;for(;x!==null;)e(h,x),x=x.sibling;return null}function i(h,x){for(h=new Map;x!==null;)x.key!==null?h.set(x.key,x):h.set(x.index,x),x=x.sibling;return h}function r(h,x){return h=_a(h,x),h.index=0,h.sibling=null,h}function a(h,x,S){return h.index=S,t?(S=h.alternate,S!==null?(S=S.index,S<x?(h.flags|=2,x):S):(h.flags|=2,x)):(h.flags|=1048576,x)}function s(h){return t&&h.alternate===null&&(h.flags|=2),h}function o(h,x,S,_){return x===null||x.tag!==6?(x=Ox(S,h.mode,_),x.return=h,x):(x=r(x,S),x.return=h,x)}function l(h,x,S,_){var L=S.type;return L===ho?c(h,x,S.props.children,_,S.key):x!==null&&(x.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===la&&VM(L)===x.type)?(_=r(x,S.props),_.ref=ru(h,x,S),_.return=h,_):(_=If(S.type,S.key,S.props,null,h.mode,_),_.ref=ru(h,x,S),_.return=h,_)}function u(h,x,S,_){return x===null||x.tag!==4||x.stateNode.containerInfo!==S.containerInfo||x.stateNode.implementation!==S.implementation?(x=Vx(S,h.mode,_),x.return=h,x):(x=r(x,S.children||[]),x.return=h,x)}function c(h,x,S,_,L){return x===null||x.tag!==7?(x=xs(S,h.mode,_,L),x.return=h,x):(x=r(x,S),x.return=h,x)}function f(h,x,S){if(typeof x=="string"&&x!==""||typeof x=="number")return x=Ox(""+x,h.mode,S),x.return=h,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Qd:return S=If(x.type,x.key,x.props,null,h.mode,S),S.ref=ru(h,null,x),S.return=h,S;case fo:return x=Vx(x,h.mode,S),x.return=h,x;case la:var _=x._init;return f(h,_(x._payload),S)}if(uu(x)||eu(x))return x=xs(x,h.mode,S,null),x.return=h,x;mf(h,x)}return null}function d(h,x,S,_){var L=x!==null?x.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return L!==null?null:o(h,x,""+S,_);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Qd:return S.key===L?l(h,x,S,_):null;case fo:return S.key===L?u(h,x,S,_):null;case la:return L=S._init,d(h,x,L(S._payload),_)}if(uu(S)||eu(S))return L!==null?null:c(h,x,S,_,null);mf(h,S)}return null}function p(h,x,S,_,L){if(typeof _=="string"&&_!==""||typeof _=="number")return h=h.get(S)||null,o(x,h,""+_,L);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Qd:return h=h.get(_.key===null?S:_.key)||null,l(x,h,_,L);case fo:return h=h.get(_.key===null?S:_.key)||null,u(x,h,_,L);case la:var C=_._init;return p(h,x,S,C(_._payload),L)}if(uu(_)||eu(_))return h=h.get(S)||null,c(x,h,_,L,null);mf(x,_)}return null}function m(h,x,S,_){for(var L=null,C=null,y=x,M=x=0,E=null;y!==null&&M<S.length;M++){y.index>M?(E=y,y=null):E=y.sibling;var I=d(h,y,S[M],_);if(I===null){y===null&&(y=E);break}t&&y&&I.alternate===null&&e(h,y),x=a(I,x,M),C===null?L=I:C.sibling=I,C=I,y=E}if(M===S.length)return n(h,y),Tt&&ds(h,M),L;if(y===null){for(;M<S.length;M++)y=f(h,S[M],_),y!==null&&(x=a(y,x,M),C===null?L=y:C.sibling=y,C=y);return Tt&&ds(h,M),L}for(y=i(h,y);M<S.length;M++)E=p(y,h,M,S[M],_),E!==null&&(t&&E.alternate!==null&&y.delete(E.key===null?M:E.key),x=a(E,x,M),C===null?L=E:C.sibling=E,C=E);return t&&y.forEach(function(R){return e(h,R)}),Tt&&ds(h,M),L}function v(h,x,S,_){var L=eu(S);if(typeof L!="function")throw Error(ie(150));if(S=L.call(S),S==null)throw Error(ie(151));for(var C=L=null,y=x,M=x=0,E=null,I=S.next();y!==null&&!I.done;M++,I=S.next()){y.index>M?(E=y,y=null):E=y.sibling;var R=d(h,y,I.value,_);if(R===null){y===null&&(y=E);break}t&&y&&R.alternate===null&&e(h,y),x=a(R,x,M),C===null?L=R:C.sibling=R,C=R,y=E}if(I.done)return n(h,y),Tt&&ds(h,M),L;if(y===null){for(;!I.done;M++,I=S.next())I=f(h,I.value,_),I!==null&&(x=a(I,x,M),C===null?L=I:C.sibling=I,C=I);return Tt&&ds(h,M),L}for(y=i(h,y);!I.done;M++,I=S.next())I=p(y,h,M,I.value,_),I!==null&&(t&&I.alternate!==null&&y.delete(I.key===null?M:I.key),x=a(I,x,M),C===null?L=I:C.sibling=I,C=I);return t&&y.forEach(function(k){return e(h,k)}),Tt&&ds(h,M),L}function g(h,x,S,_){if(typeof S=="object"&&S!==null&&S.type===ho&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Qd:e:{for(var L=S.key,C=x;C!==null;){if(C.key===L){if(L=S.type,L===ho){if(C.tag===7){n(h,C.sibling),x=r(C,S.props.children),x.return=h,h=x;break e}}else if(C.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===la&&VM(L)===C.type){n(h,C.sibling),x=r(C,S.props),x.ref=ru(h,C,S),x.return=h,h=x;break e}n(h,C);break}else e(h,C);C=C.sibling}S.type===ho?(x=xs(S.props.children,h.mode,_,S.key),x.return=h,h=x):(_=If(S.type,S.key,S.props,null,h.mode,_),_.ref=ru(h,x,S),_.return=h,h=_)}return s(h);case fo:e:{for(C=S.key;x!==null;){if(x.key===C)if(x.tag===4&&x.stateNode.containerInfo===S.containerInfo&&x.stateNode.implementation===S.implementation){n(h,x.sibling),x=r(x,S.children||[]),x.return=h,h=x;break e}else{n(h,x);break}else e(h,x);x=x.sibling}x=Vx(S,h.mode,_),x.return=h,h=x}return s(h);case la:return C=S._init,g(h,x,C(S._payload),_)}if(uu(S))return m(h,x,S,_);if(eu(S))return v(h,x,S,_);mf(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,x!==null&&x.tag===6?(n(h,x.sibling),x=r(x,S),x.return=h,h=x):(n(h,x),x=Ox(S,h.mode,_),x.return=h,h=x),s(h)):n(h,x)}return g}var Do=cC(!0),dC=cC(!1),Hf=Ta(null),Gf=null,_o=null,J0=null;function Q0(){J0=_o=Gf=null}function ey(t){var e=Hf.current;vt(Hf),t._currentValue=e}function g0(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Io(t,e){Gf=t,J0=_o=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(zn=!0),t.firstContext=null)}function vi(t){var e=t._currentValue;if(J0!==t)if(t={context:t,memoizedValue:e,next:null},_o===null){if(Gf===null)throw Error(ie(308));_o=t,Gf.dependencies={lanes:0,firstContext:t}}else _o=_o.next=t;return e}var ps=null;function ty(t){ps===null?ps=[t]:ps.push(t)}function fC(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,ty(e)):(n.next=r.next,r.next=n),e.interleaved=n,kr(t,i)}function kr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var ua=!1;function ny(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hC(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Dr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ya(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(rt&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,kr(t,n)}return r=i.interleaved,r===null?(e.next=e,ty(i)):(e.next=r.next,r.next=e),i.interleaved=e,kr(t,n)}function Mf(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,z0(t,n)}}function zM(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?r=a=s:a=a.next=s,n=n.next}while(n!==null);a===null?r=a=e:a=a.next=e}else r=a=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:a,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Wf(t,e,n,i){var r=t.updateQueue;ua=!1;var a=r.firstBaseUpdate,s=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,s===null?a=u:s.next=u,s=l;var c=t.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==s&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(a!==null){var f=r.baseState;s=0,c=u=l=null,o=a;do{var d=o.lane,p=o.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,v=o;switch(d=e,p=n,v.tag){case 1:if(m=v.payload,typeof m=="function"){f=m.call(p,f,d);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=v.payload,d=typeof m=="function"?m.call(p,f,d):m,d==null)break e;f=Rt({},f,d);break e;case 2:ua=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else p={eventTime:p,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=p,l=f):c=c.next=p,s|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do s|=r.lane,r=r.next;while(r!==e)}else a===null&&(r.shared.lanes=0);_s|=s,t.lanes=s,t.memoizedState=f}}function HM(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ie(191,r));r.call(i)}}}var zu={},or=Ta(zu),Ru=Ta(zu),Du=Ta(zu);function ms(t){if(t===zu)throw Error(ie(174));return t}function iy(t,e){switch(pt(Du,e),pt(Ru,t),pt(or,zu),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:jx(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=jx(e,t)}vt(or),pt(or,e)}function Fo(){vt(or),vt(Ru),vt(Du)}function pC(t){ms(Du.current);var e=ms(or.current),n=jx(e,t.type);e!==n&&(pt(Ru,t),pt(or,n))}function ry(t){Ru.current===t&&(vt(or),vt(Ru))}var Et=Ta(0);function qf(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Dx=[];function ay(){for(var t=0;t<Dx.length;t++)Dx[t]._workInProgressVersionPrimary=null;Dx.length=0}var wf=Br.ReactCurrentDispatcher,Fx=Br.ReactCurrentBatchConfig,Ss=0,Pt=null,Zt=null,sn=null,Xf=!1,xu=!1,Fu=0,XP=0;function xn(){throw Error(ie(321))}function sy(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!zi(t[n],e[n]))return!1;return!0}function oy(t,e,n,i,r,a){if(Ss=a,Pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,wf.current=t===null||t.memoizedState===null?jP:ZP,t=n(i,r),xu){a=0;do{if(xu=!1,Fu=0,25<=a)throw Error(ie(301));a+=1,sn=Zt=null,e.updateQueue=null,wf.current=JP,t=n(i,r)}while(xu)}if(wf.current=Yf,e=Zt!==null&&Zt.next!==null,Ss=0,sn=Zt=Pt=null,Xf=!1,e)throw Error(ie(300));return t}function ly(){var t=Fu!==0;return Fu=0,t}function rr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?Pt.memoizedState=sn=t:sn=sn.next=t,sn}function Si(){if(Zt===null){var t=Pt.alternate;t=t!==null?t.memoizedState:null}else t=Zt.next;var e=sn===null?Pt.memoizedState:sn.next;if(e!==null)sn=e,Zt=t;else{if(t===null)throw Error(ie(310));Zt=t,t={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},sn===null?Pt.memoizedState=sn=t:sn=sn.next=t}return sn}function Nu(t,e){return typeof e=="function"?e(t):e}function Nx(t){var e=Si(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=Zt,r=i.baseQueue,a=n.pending;if(a!==null){if(r!==null){var s=r.next;r.next=a.next,a.next=s}i.baseQueue=r=a,n.pending=null}if(r!==null){a=r.next,i=i.baseState;var o=s=null,l=null,u=a;do{var c=u.lane;if((Ss&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=f,s=i):l=l.next=f,Pt.lanes|=c,_s|=c}u=u.next}while(u!==null&&u!==a);l===null?s=i:l.next=o,zi(i,e.memoizedState)||(zn=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do a=r.lane,Pt.lanes|=a,_s|=a,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function kx(t){var e=Si(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,a=e.memoizedState;if(r!==null){n.pending=null;var s=r=r.next;do a=t(a,s.action),s=s.next;while(s!==r);zi(a,e.memoizedState)||(zn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),n.lastRenderedState=a}return[a,i]}function mC(){}function gC(t,e){var n=Pt,i=Si(),r=e(),a=!zi(i.memoizedState,r);if(a&&(i.memoizedState=r,zn=!0),i=i.queue,uy(vC.bind(null,n,i,t),[t]),i.getSnapshot!==e||a||sn!==null&&sn.memoizedState.tag&1){if(n.flags|=2048,ku(9,yC.bind(null,n,i,r,e),void 0,null),on===null)throw Error(ie(349));(Ss&30)!==0||xC(n,e,r)}return r}function xC(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function yC(t,e,n,i){e.value=n,e.getSnapshot=i,SC(e)&&_C(t)}function vC(t,e,n){return n(function(){SC(e)&&_C(t)})}function SC(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!zi(t,n)}catch{return!0}}function _C(t){var e=kr(t,1);e!==null&&Vi(e,t,1,-1)}function GM(t){var e=rr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Nu,lastRenderedState:t},e.queue=t,t=t.dispatch=$P.bind(null,Pt,t),[e.memoizedState,t]}function ku(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function MC(){return Si().memoizedState}function Cf(t,e,n,i){var r=rr();Pt.flags|=t,r.memoizedState=ku(1|e,n,void 0,i===void 0?null:i)}function ah(t,e,n,i){var r=Si();i=i===void 0?null:i;var a=void 0;if(Zt!==null){var s=Zt.memoizedState;if(a=s.destroy,i!==null&&sy(i,s.deps)){r.memoizedState=ku(e,n,a,i);return}}Pt.flags|=t,r.memoizedState=ku(1|e,n,a,i)}function WM(t,e){return Cf(8390656,8,t,e)}function uy(t,e){return ah(2048,8,t,e)}function wC(t,e){return ah(4,2,t,e)}function CC(t,e){return ah(4,4,t,e)}function TC(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function LC(t,e,n){return n=n!=null?n.concat([t]):null,ah(4,4,TC.bind(null,e,t),n)}function cy(){}function AC(t,e){var n=Si();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&sy(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function IC(t,e){var n=Si();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&sy(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function bC(t,e,n){return(Ss&21)===0?(t.baseState&&(t.baseState=!1,zn=!0),t.memoizedState=n):(zi(n,e)||(n=Fw(),Pt.lanes|=n,_s|=n,t.baseState=!0),e)}function YP(t,e){var n=ut;ut=n!==0&&4>n?n:4,t(!0);var i=Fx.transition;Fx.transition={};try{t(!1),e()}finally{ut=n,Fx.transition=i}}function EC(){return Si().memoizedState}function KP(t,e,n){var i=Sa(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},PC(t))RC(e,n);else if(n=fC(t,e,n,i),n!==null){var r=Rn();Vi(n,t,i,r),DC(n,e,i)}}function $P(t,e,n){var i=Sa(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(PC(t))RC(e,r);else{var a=t.alternate;if(t.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var s=e.lastRenderedState,o=a(s,n);if(r.hasEagerState=!0,r.eagerState=o,zi(o,s)){var l=e.interleaved;l===null?(r.next=r,ty(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=fC(t,e,r,i),n!==null&&(r=Rn(),Vi(n,t,i,r),DC(n,e,i))}}function PC(t){var e=t.alternate;return t===Pt||e!==null&&e===Pt}function RC(t,e){xu=Xf=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function DC(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,z0(t,n)}}var Yf={readContext:vi,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},jP={readContext:vi,useCallback:function(t,e){return rr().memoizedState=[t,e===void 0?null:e],t},useContext:vi,useEffect:WM,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Cf(4194308,4,TC.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Cf(4194308,4,t,e)},useInsertionEffect:function(t,e){return Cf(4,2,t,e)},useMemo:function(t,e){var n=rr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=rr();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=KP.bind(null,Pt,t),[i.memoizedState,t]},useRef:function(t){var e=rr();return t={current:t},e.memoizedState=t},useState:GM,useDebugValue:cy,useDeferredValue:function(t){return rr().memoizedState=t},useTransition:function(){var t=GM(!1),e=t[0];return t=YP.bind(null,t[1]),rr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Pt,r=rr();if(Tt){if(n===void 0)throw Error(ie(407));n=n()}else{if(n=e(),on===null)throw Error(ie(349));(Ss&30)!==0||xC(i,e,n)}r.memoizedState=n;var a={value:n,getSnapshot:e};return r.queue=a,WM(vC.bind(null,i,a,t),[t]),i.flags|=2048,ku(9,yC.bind(null,i,a,n,e),void 0,null),n},useId:function(){var t=rr(),e=on.identifierPrefix;if(Tt){var n=Rr,i=Pr;n=(i&~(1<<32-Oi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Fu++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=XP++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},ZP={readContext:vi,useCallback:AC,useContext:vi,useEffect:uy,useImperativeHandle:LC,useInsertionEffect:wC,useLayoutEffect:CC,useMemo:IC,useReducer:Nx,useRef:MC,useState:function(){return Nx(Nu)},useDebugValue:cy,useDeferredValue:function(t){var e=Si();return bC(e,Zt.memoizedState,t)},useTransition:function(){var t=Nx(Nu)[0],e=Si().memoizedState;return[t,e]},useMutableSource:mC,useSyncExternalStore:gC,useId:EC,unstable_isNewReconciler:!1},JP={readContext:vi,useCallback:AC,useContext:vi,useEffect:uy,useImperativeHandle:LC,useInsertionEffect:wC,useLayoutEffect:CC,useMemo:IC,useReducer:kx,useRef:MC,useState:function(){return kx(Nu)},useDebugValue:cy,useDeferredValue:function(t){var e=Si();return Zt===null?e.memoizedState=t:bC(e,Zt.memoizedState,t)},useTransition:function(){var t=kx(Nu)[0],e=Si().memoizedState;return[t,e]},useMutableSource:mC,useSyncExternalStore:gC,useId:EC,unstable_isNewReconciler:!1};function ki(t,e){if(t&&t.defaultProps){e=Rt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function x0(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Rt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var sh={isMounted:function(t){return(t=t._reactInternals)?Cs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=Sa(t),a=Dr(i,r);a.payload=e,n!=null&&(a.callback=n),e=ya(t,a,r),e!==null&&(Vi(e,t,r,i),Mf(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=Sa(t),a=Dr(i,r);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=ya(t,a,r),e!==null&&(Vi(e,t,r,i),Mf(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Rn(),i=Sa(t),r=Dr(n,i);r.tag=2,e!=null&&(r.callback=e),e=ya(t,r,i),e!==null&&(Vi(e,t,i,n),Mf(e,t,i))}};function qM(t,e,n,i,r,a,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,a,s):e.prototype&&e.prototype.isPureReactComponent?!Iu(n,i)||!Iu(r,a):!0}function FC(t,e,n){var i=!1,r=wa,a=e.contextType;return typeof a=="object"&&a!==null?a=vi(a):(r=Gn(e)?ys:Sn.current,i=e.contextTypes,a=(i=i!=null)?Po(t,r):wa),e=new e(n,a),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=sh,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=a),e}function XM(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&sh.enqueueReplaceState(e,e.state,null)}function y0(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},ny(t);var a=e.contextType;typeof a=="object"&&a!==null?r.context=vi(a):(a=Gn(e)?ys:Sn.current,r.context=Po(t,a)),r.state=t.memoizedState,a=e.getDerivedStateFromProps,typeof a=="function"&&(x0(t,e,a,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&sh.enqueueReplaceState(r,r.state,null),Wf(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function No(t,e){try{var n="",i=e;do n+=IE(i),i=i.return;while(i);var r=n}catch(a){r=`
Error generating stack: `+a.message+`
`+a.stack}return{value:t,source:e,stack:r,digest:null}}function Ux(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function v0(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var QP=typeof WeakMap=="function"?WeakMap:Map;function NC(t,e,n){n=Dr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){$f||($f=!0,b0=i),v0(t,e)},n}function kC(t,e,n){n=Dr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){v0(t,e)}}var a=t.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){v0(t,e),typeof i!="function"&&(va===null?va=new Set([this]):va.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),n}function YM(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new QP;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=hR.bind(null,t,e,n),e.then(t,t))}function KM(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function $M(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Dr(-1,1),e.tag=2,ya(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var eR=Br.ReactCurrentOwner,zn=!1;function Pn(t,e,n,i){e.child=t===null?dC(e,null,n,i):Do(e,t.child,n,i)}function jM(t,e,n,i,r){n=n.render;var a=e.ref;return Io(e,r),i=oy(t,e,n,i,a,r),n=ly(),t!==null&&!zn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ur(t,e,r)):(Tt&&n&&$0(e),e.flags|=1,Pn(t,e,i,r),e.child)}function ZM(t,e,n,i,r){if(t===null){var a=n.type;return typeof a=="function"&&!yy(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=a,UC(t,e,a,i,r)):(t=If(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(a=t.child,(t.lanes&r)===0){var s=a.memoizedProps;if(n=n.compare,n=n!==null?n:Iu,n(s,i)&&t.ref===e.ref)return Ur(t,e,r)}return e.flags|=1,t=_a(a,i),t.ref=e.ref,t.return=e,e.child=t}function UC(t,e,n,i,r){if(t!==null){var a=t.memoizedProps;if(Iu(a,i)&&t.ref===e.ref)if(zn=!1,e.pendingProps=i=a,(t.lanes&r)!==0)(t.flags&131072)!==0&&(zn=!0);else return e.lanes=t.lanes,Ur(t,e,r)}return S0(t,e,n,i,r)}function BC(t,e,n){var i=e.pendingProps,r=i.children,a=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},pt(wo,$n),$n|=n;else{if((n&1073741824)===0)return t=a!==null?a.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,pt(wo,$n),$n|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=a!==null?a.baseLanes:n,pt(wo,$n),$n|=i}else a!==null?(i=a.baseLanes|n,e.memoizedState=null):i=n,pt(wo,$n),$n|=i;return Pn(t,e,r,n),e.child}function OC(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function S0(t,e,n,i,r){var a=Gn(n)?ys:Sn.current;return a=Po(e,a),Io(e,r),n=oy(t,e,n,i,a,r),i=ly(),t!==null&&!zn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ur(t,e,r)):(Tt&&i&&$0(e),e.flags|=1,Pn(t,e,n,r),e.child)}function JM(t,e,n,i,r){if(Gn(n)){var a=!0;Of(e)}else a=!1;if(Io(e,r),e.stateNode===null)Tf(t,e),FC(e,n,i),y0(e,n,i,r),i=!0;else if(t===null){var s=e.stateNode,o=e.memoizedProps;s.props=o;var l=s.context,u=n.contextType;typeof u=="object"&&u!==null?u=vi(u):(u=Gn(n)?ys:Sn.current,u=Po(e,u));var c=n.getDerivedStateFromProps,f=typeof c=="function"||typeof s.getSnapshotBeforeUpdate=="function";f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==i||l!==u)&&XM(e,s,i,u),ua=!1;var d=e.memoizedState;s.state=d,Wf(e,i,s,r),l=e.memoizedState,o!==i||d!==l||Hn.current||ua?(typeof c=="function"&&(x0(e,n,c,i),l=e.memoizedState),(o=ua||qM(e,n,o,i,d,l,u))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=u,i=o):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,hC(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:ki(e.type,o),s.props=u,f=e.pendingProps,d=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=vi(l):(l=Gn(n)?ys:Sn.current,l=Po(e,l));var p=n.getDerivedStateFromProps;(c=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==f||d!==l)&&XM(e,s,i,l),ua=!1,d=e.memoizedState,s.state=d,Wf(e,i,s,r);var m=e.memoizedState;o!==f||d!==m||Hn.current||ua?(typeof p=="function"&&(x0(e,n,p,i),m=e.memoizedState),(u=ua||qM(e,n,u,i,d,m,l)||!1)?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,m,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,m,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),s.props=i,s.state=m,s.context=l,i=u):(typeof s.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return _0(t,e,n,i,a,r)}function _0(t,e,n,i,r,a){OC(t,e);var s=(e.flags&128)!==0;if(!i&&!s)return r&&UM(e,n,!1),Ur(t,e,a);i=e.stateNode,eR.current=e;var o=s&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&s?(e.child=Do(e,t.child,null,a),e.child=Do(e,null,o,a)):Pn(t,e,o,a),e.memoizedState=i.state,r&&UM(e,n,!0),e.child}function VC(t){var e=t.stateNode;e.pendingContext?kM(t,e.pendingContext,e.pendingContext!==e.context):e.context&&kM(t,e.context,!1),iy(t,e.containerInfo)}function QM(t,e,n,i,r){return Ro(),Z0(r),e.flags|=256,Pn(t,e,n,i),e.child}var M0={dehydrated:null,treeContext:null,retryLane:0};function w0(t){return{baseLanes:t,cachePool:null,transitions:null}}function zC(t,e,n){var i=e.pendingProps,r=Et.current,a=!1,s=(e.flags&128)!==0,o;if((o=s)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(a=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),pt(Et,r&1),t===null)return m0(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(s=i.children,t=i.fallback,a?(i=e.mode,a=e.child,s={mode:"hidden",children:s},(i&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=s):a=uh(s,i,0,null),t=xs(t,i,n,null),a.return=e,t.return=e,a.sibling=t,e.child=a,e.child.memoizedState=w0(n),e.memoizedState=M0,t):dy(e,s));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return tR(t,e,s,i,o,r,n);if(a){a=i.fallback,s=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return(s&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=_a(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?a=_a(o,a):(a=xs(a,s,n,null),a.flags|=2),a.return=e,i.return=e,i.sibling=a,e.child=i,i=a,a=e.child,s=t.child.memoizedState,s=s===null?w0(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=t.childLanes&~n,e.memoizedState=M0,i}return a=t.child,t=a.sibling,i=_a(a,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function dy(t,e){return e=uh({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function gf(t,e,n,i){return i!==null&&Z0(i),Do(e,t.child,null,n),t=dy(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function tR(t,e,n,i,r,a,s){if(n)return e.flags&256?(e.flags&=-257,i=Ux(Error(ie(422))),gf(t,e,s,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(a=i.fallback,r=e.mode,i=uh({mode:"visible",children:i.children},r,0,null),a=xs(a,r,s,null),a.flags|=2,i.return=e,a.return=e,i.sibling=a,e.child=i,(e.mode&1)!==0&&Do(e,t.child,null,s),e.child.memoizedState=w0(s),e.memoizedState=M0,a);if((e.mode&1)===0)return gf(t,e,s,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,a=Error(ie(419)),i=Ux(a,i,void 0),gf(t,e,s,i)}if(o=(s&t.childLanes)!==0,zn||o){if(i=on,i!==null){switch(s&-s){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|s))!==0?0:r,r!==0&&r!==a.retryLane&&(a.retryLane=r,kr(t,r),Vi(i,t,r,-1))}return xy(),i=Ux(Error(ie(421))),gf(t,e,s,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=pR.bind(null,t),r._reactRetry=e,null):(t=a.treeContext,jn=xa(r.nextSibling),Zn=e,Tt=!0,Bi=null,t!==null&&(mi[gi++]=Pr,mi[gi++]=Rr,mi[gi++]=vs,Pr=t.id,Rr=t.overflow,vs=e),e=dy(e,i.children),e.flags|=4096,e)}function ew(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),g0(t.return,e,n)}function Bx(t,e,n,i,r){var a=t.memoizedState;a===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(a.isBackwards=e,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=r)}function HC(t,e,n){var i=e.pendingProps,r=i.revealOrder,a=i.tail;if(Pn(t,e,i.children,n),i=Et.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ew(t,n,e);else if(t.tag===19)ew(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(pt(Et,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&qf(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Bx(e,!1,r,n,a);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&qf(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Bx(e,!0,n,null,a);break;case"together":Bx(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Tf(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ur(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),_s|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(ie(153));if(e.child!==null){for(t=e.child,n=_a(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=_a(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function nR(t,e,n){switch(e.tag){case 3:VC(e),Ro();break;case 5:pC(e);break;case 1:Gn(e.type)&&Of(e);break;case 4:iy(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;pt(Hf,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(pt(Et,Et.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?zC(t,e,n):(pt(Et,Et.current&1),t=Ur(t,e,n),t!==null?t.sibling:null);pt(Et,Et.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return HC(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),pt(Et,Et.current),i)break;return null;case 22:case 23:return e.lanes=0,BC(t,e,n)}return Ur(t,e,n)}var GC,C0,WC,qC;GC=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};C0=function(){};WC=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ms(or.current);var a=null;switch(n){case"input":r=Xx(t,r),i=Xx(t,i),a=[];break;case"select":r=Rt({},r,{value:void 0}),i=Rt({},i,{value:void 0}),a=[];break;case"textarea":r=$x(t,r),i=$x(t,i),a=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Uf)}Zx(n,i);var s;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(s in o)o.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(_u.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in i){var l=i[u];if(o=r?.[u],i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(s in o)!o.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&o[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(a||(a=[]),a.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(a=a||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(_u.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&yt("scroll",t),a||o===l||(a=[])):(a=a||[]).push(u,l))}n&&(a=a||[]).push("style",n);var u=a;(e.updateQueue=u)&&(e.flags|=4)}};qC=function(t,e,n,i){n!==i&&(e.flags|=4)};function au(t,e){if(!Tt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function yn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function iR(t,e,n){var i=e.pendingProps;switch(j0(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Gn(e.type)&&Bf(),yn(e),null;case 3:return i=e.stateNode,Fo(),vt(Hn),vt(Sn),ay(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(pf(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Bi!==null&&(R0(Bi),Bi=null))),C0(t,e),yn(e),null;case 5:ry(e);var r=ms(Du.current);if(n=e.type,t!==null&&e.stateNode!=null)WC(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ie(166));return yn(e),null}if(t=ms(or.current),pf(e)){i=e.stateNode,n=e.type;var a=e.memoizedProps;switch(i[ar]=e,i[Pu]=a,t=(e.mode&1)!==0,n){case"dialog":yt("cancel",i),yt("close",i);break;case"iframe":case"object":case"embed":yt("load",i);break;case"video":case"audio":for(r=0;r<du.length;r++)yt(du[r],i);break;case"source":yt("error",i);break;case"img":case"image":case"link":yt("error",i),yt("load",i);break;case"details":yt("toggle",i);break;case"input":lM(i,a),yt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!a.multiple},yt("invalid",i);break;case"textarea":cM(i,a),yt("invalid",i)}Zx(n,a),r=null;for(var s in a)if(a.hasOwnProperty(s)){var o=a[s];s==="children"?typeof o=="string"?i.textContent!==o&&(a.suppressHydrationWarning!==!0&&hf(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&hf(i.textContent,o,t),r=["children",""+o]):_u.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&yt("scroll",i)}switch(n){case"input":ef(i),uM(i,a,!0);break;case"textarea":ef(i),dM(i);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(i.onclick=Uf)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=vw(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=s.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=s.createElement(n,{is:i.is}):(t=s.createElement(n),n==="select"&&(s=t,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):t=s.createElementNS(t,n),t[ar]=e,t[Pu]=i,GC(t,e,!1,!1),e.stateNode=t;e:{switch(s=Jx(n,i),n){case"dialog":yt("cancel",t),yt("close",t),r=i;break;case"iframe":case"object":case"embed":yt("load",t),r=i;break;case"video":case"audio":for(r=0;r<du.length;r++)yt(du[r],t);r=i;break;case"source":yt("error",t),r=i;break;case"img":case"image":case"link":yt("error",t),yt("load",t),r=i;break;case"details":yt("toggle",t),r=i;break;case"input":lM(t,i),r=Xx(t,i),yt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Rt({},i,{value:void 0}),yt("invalid",t);break;case"textarea":cM(t,i),r=$x(t,i),yt("invalid",t);break;default:r=i}Zx(n,r),o=r;for(a in o)if(o.hasOwnProperty(a)){var l=o[a];a==="style"?Mw(t,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Sw(t,l)):a==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Mu(t,l):typeof l=="number"&&Mu(t,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(_u.hasOwnProperty(a)?l!=null&&a==="onScroll"&&yt("scroll",t):l!=null&&N0(t,a,l,s))}switch(n){case"input":ef(t),uM(t,i,!1);break;case"textarea":ef(t),dM(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Ma(i.value));break;case"select":t.multiple=!!i.multiple,a=i.value,a!=null?Co(t,!!i.multiple,a,!1):i.defaultValue!=null&&Co(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Uf)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(t&&e.stateNode!=null)qC(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ie(166));if(n=ms(Du.current),ms(or.current),pf(e)){if(i=e.stateNode,n=e.memoizedProps,i[ar]=e,(a=i.nodeValue!==n)&&(t=Zn,t!==null))switch(t.tag){case 3:hf(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&hf(i.nodeValue,n,(t.mode&1)!==0)}a&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ar]=e,e.stateNode=i}return yn(e),null;case 13:if(vt(Et),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Tt&&jn!==null&&(e.mode&1)!==0&&(e.flags&128)===0)uC(),Ro(),e.flags|=98560,a=!1;else if(a=pf(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(ie(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(ie(317));a[ar]=e}else Ro(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;yn(e),a=!1}else Bi!==null&&(R0(Bi),Bi=null),a=!0;if(!a)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(Et.current&1)!==0?Jt===0&&(Jt=3):xy())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return Fo(),C0(t,e),t===null&&bu(e.stateNode.containerInfo),yn(e),null;case 10:return ey(e.type._context),yn(e),null;case 17:return Gn(e.type)&&Bf(),yn(e),null;case 19:if(vt(Et),a=e.memoizedState,a===null)return yn(e),null;if(i=(e.flags&128)!==0,s=a.rendering,s===null)if(i)au(a,!1);else{if(Jt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=qf(t),s!==null){for(e.flags|=128,au(a,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)a=n,t=i,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=t,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,t=s.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return pt(Et,Et.current&1|2),e.child}t=t.sibling}a.tail!==null&&Vt()>ko&&(e.flags|=128,i=!0,au(a,!1),e.lanes=4194304)}else{if(!i)if(t=qf(s),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),au(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!Tt)return yn(e),null}else 2*Vt()-a.renderingStartTime>ko&&n!==1073741824&&(e.flags|=128,i=!0,au(a,!1),e.lanes=4194304);a.isBackwards?(s.sibling=e.child,e.child=s):(n=a.last,n!==null?n.sibling=s:e.child=s,a.last=s)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Vt(),e.sibling=null,n=Et.current,pt(Et,i?n&1|2:n&1),e):(yn(e),null);case 22:case 23:return gy(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?($n&1073741824)!==0&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(ie(156,e.tag))}function rR(t,e){switch(j0(e),e.tag){case 1:return Gn(e.type)&&Bf(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Fo(),vt(Hn),vt(Sn),ay(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return ry(e),null;case 13:if(vt(Et),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ie(340));Ro()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return vt(Et),null;case 4:return Fo(),null;case 10:return ey(e.type._context),null;case 22:case 23:return gy(),null;case 24:return null;default:return null}}var xf=!1,vn=!1,aR=typeof WeakSet=="function"?WeakSet:Set,_e=null;function Mo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ot(t,e,i)}else n.current=null}function T0(t,e,n){try{n()}catch(i){Ot(t,e,i)}}var tw=!1;function sR(t,e){if(l0=Ff,t=jw(),K0(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var s=0,o=-1,l=-1,u=0,c=0,f=t,d=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(o=s+r),f!==a||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===t)break t;if(d===n&&++u===r&&(o=s),d===a&&++c===i&&(l=s),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(u0={focusedElem:t,selectionRange:n},Ff=!1,_e=e;_e!==null;)if(e=_e,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,_e=t;else for(;_e!==null;){e=_e;try{var m=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var v=m.memoizedProps,g=m.memoizedState,h=e.stateNode,x=h.getSnapshotBeforeUpdate(e.elementType===e.type?v:ki(e.type,v),g);h.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ie(163))}}catch(_){Ot(e,e.return,_)}if(t=e.sibling,t!==null){t.return=e.return,_e=t;break}_e=e.return}return m=tw,tw=!1,m}function yu(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var a=r.destroy;r.destroy=void 0,a!==void 0&&T0(e,n,a)}r=r.next}while(r!==i)}}function oh(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function L0(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function XC(t){var e=t.alternate;e!==null&&(t.alternate=null,XC(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ar],delete e[Pu],delete e[f0],delete e[HP],delete e[GP])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function YC(t){return t.tag===5||t.tag===3||t.tag===4}function nw(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||YC(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function A0(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Uf));else if(i!==4&&(t=t.child,t!==null))for(A0(t,e,n),t=t.sibling;t!==null;)A0(t,e,n),t=t.sibling}function I0(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(I0(t,e,n),t=t.sibling;t!==null;)I0(t,e,n),t=t.sibling}var dn=null,Ui=!1;function oa(t,e,n){for(n=n.child;n!==null;)KC(t,e,n),n=n.sibling}function KC(t,e,n){if(sr&&typeof sr.onCommitFiberUnmount=="function")try{sr.onCommitFiberUnmount(Qf,n)}catch{}switch(n.tag){case 5:vn||Mo(n,e);case 6:var i=dn,r=Ui;dn=null,oa(t,e,n),dn=i,Ui=r,dn!==null&&(Ui?(t=dn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):dn.removeChild(n.stateNode));break;case 18:dn!==null&&(Ui?(t=dn,n=n.stateNode,t.nodeType===8?Px(t.parentNode,n):t.nodeType===1&&Px(t,n),Lu(t)):Px(dn,n.stateNode));break;case 4:i=dn,r=Ui,dn=n.stateNode.containerInfo,Ui=!0,oa(t,e,n),dn=i,Ui=r;break;case 0:case 11:case 14:case 15:if(!vn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var a=r,s=a.destroy;a=a.tag,s!==void 0&&((a&2)!==0||(a&4)!==0)&&T0(n,e,s),r=r.next}while(r!==i)}oa(t,e,n);break;case 1:if(!vn&&(Mo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Ot(n,e,o)}oa(t,e,n);break;case 21:oa(t,e,n);break;case 22:n.mode&1?(vn=(i=vn)||n.memoizedState!==null,oa(t,e,n),vn=i):oa(t,e,n);break;default:oa(t,e,n)}}function iw(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new aR),e.forEach(function(i){var r=mR.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ni(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var a=t,s=e,o=s;e:for(;o!==null;){switch(o.tag){case 5:dn=o.stateNode,Ui=!1;break e;case 3:dn=o.stateNode.containerInfo,Ui=!0;break e;case 4:dn=o.stateNode.containerInfo,Ui=!0;break e}o=o.return}if(dn===null)throw Error(ie(160));KC(a,s,r),dn=null,Ui=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ot(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)$C(e,t),e=e.sibling}function $C(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ni(e,t),ir(t),i&4){try{yu(3,t,t.return),oh(3,t)}catch(v){Ot(t,t.return,v)}try{yu(5,t,t.return)}catch(v){Ot(t,t.return,v)}}break;case 1:Ni(e,t),ir(t),i&512&&n!==null&&Mo(n,n.return);break;case 5:if(Ni(e,t),ir(t),i&512&&n!==null&&Mo(n,n.return),t.flags&32){var r=t.stateNode;try{Mu(r,"")}catch(v){Ot(t,t.return,v)}}if(i&4&&(r=t.stateNode,r!=null)){var a=t.memoizedProps,s=n!==null?n.memoizedProps:a,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&xw(r,a),Jx(o,s);var u=Jx(o,a);for(s=0;s<l.length;s+=2){var c=l[s],f=l[s+1];c==="style"?Mw(r,f):c==="dangerouslySetInnerHTML"?Sw(r,f):c==="children"?Mu(r,f):N0(r,c,f,u)}switch(o){case"input":Yx(r,a);break;case"textarea":yw(r,a);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!a.multiple;var p=a.value;p!=null?Co(r,!!a.multiple,p,!1):d!==!!a.multiple&&(a.defaultValue!=null?Co(r,!!a.multiple,a.defaultValue,!0):Co(r,!!a.multiple,a.multiple?[]:"",!1))}r[Pu]=a}catch(v){Ot(t,t.return,v)}}break;case 6:if(Ni(e,t),ir(t),i&4){if(t.stateNode===null)throw Error(ie(162));r=t.stateNode,a=t.memoizedProps;try{r.nodeValue=a}catch(v){Ot(t,t.return,v)}}break;case 3:if(Ni(e,t),ir(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Lu(e.containerInfo)}catch(v){Ot(t,t.return,v)}break;case 4:Ni(e,t),ir(t);break;case 13:Ni(e,t),ir(t),r=t.child,r.flags&8192&&(a=r.memoizedState!==null,r.stateNode.isHidden=a,!a||r.alternate!==null&&r.alternate.memoizedState!==null||(py=Vt())),i&4&&iw(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(vn=(u=vn)||c,Ni(e,t),vn=u):Ni(e,t),ir(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&(t.mode&1)!==0)for(_e=t,c=t.child;c!==null;){for(f=_e=c;_e!==null;){switch(d=_e,p=d.child,d.tag){case 0:case 11:case 14:case 15:yu(4,d,d.return);break;case 1:Mo(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(v){Ot(i,n,v)}}break;case 5:Mo(d,d.return);break;case 22:if(d.memoizedState!==null){aw(f);continue}}p!==null?(p.return=d,_e=p):aw(f)}c=c.sibling}e:for(c=null,f=t;;){if(f.tag===5){if(c===null){c=f;try{r=f.stateNode,u?(a=r.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=_w("display",s))}catch(v){Ot(t,t.return,v)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(v){Ot(t,t.return,v)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ni(e,t),ir(t),i&4&&iw(t);break;case 21:break;default:Ni(e,t),ir(t)}}function ir(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(YC(n)){var i=n;break e}n=n.return}throw Error(ie(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Mu(r,""),i.flags&=-33);var a=nw(t);I0(t,a,r);break;case 3:case 4:var s=i.stateNode.containerInfo,o=nw(t);A0(t,o,s);break;default:throw Error(ie(161))}}catch(l){Ot(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function oR(t,e,n){_e=t,jC(t,e,n)}function jC(t,e,n){for(var i=(t.mode&1)!==0;_e!==null;){var r=_e,a=r.child;if(r.tag===22&&i){var s=r.memoizedState!==null||xf;if(!s){var o=r.alternate,l=o!==null&&o.memoizedState!==null||vn;o=xf;var u=vn;if(xf=s,(vn=l)&&!u)for(_e=r;_e!==null;)s=_e,l=s.child,s.tag===22&&s.memoizedState!==null?sw(r):l!==null?(l.return=s,_e=l):sw(r);for(;a!==null;)_e=a,jC(a,e,n),a=a.sibling;_e=r,xf=o,vn=u}rw(t,e,n)}else(r.subtreeFlags&8772)!==0&&a!==null?(a.return=r,_e=a):rw(t,e,n)}}function rw(t){for(;_e!==null;){var e=_e;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:vn||oh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!vn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ki(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var a=e.updateQueue;a!==null&&HM(e,a,i);break;case 3:var s=e.updateQueue;if(s!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}HM(e,s,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&Lu(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ie(163))}vn||e.flags&512&&L0(e)}catch(d){Ot(e,e.return,d)}}if(e===t){_e=null;break}if(n=e.sibling,n!==null){n.return=e.return,_e=n;break}_e=e.return}}function aw(t){for(;_e!==null;){var e=_e;if(e===t){_e=null;break}var n=e.sibling;if(n!==null){n.return=e.return,_e=n;break}_e=e.return}}function sw(t){for(;_e!==null;){var e=_e;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{oh(4,e)}catch(l){Ot(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ot(e,r,l)}}var a=e.return;try{L0(e)}catch(l){Ot(e,a,l)}break;case 5:var s=e.return;try{L0(e)}catch(l){Ot(e,s,l)}}}catch(l){Ot(e,e.return,l)}if(e===t){_e=null;break}var o=e.sibling;if(o!==null){o.return=e.return,_e=o;break}_e=e.return}}var lR=Math.ceil,Kf=Br.ReactCurrentDispatcher,fy=Br.ReactCurrentOwner,yi=Br.ReactCurrentBatchConfig,rt=0,on=null,Xt=null,fn=0,$n=0,wo=Ta(0),Jt=0,Uu=null,_s=0,lh=0,hy=0,vu=null,Vn=null,py=0,ko=1/0,br=null,$f=!1,b0=null,va=null,yf=!1,ha=null,jf=0,Su=0,E0=null,Lf=-1,Af=0;function Rn(){return(rt&6)!==0?Vt():Lf!==-1?Lf:Lf=Vt()}function Sa(t){return(t.mode&1)===0?1:(rt&2)!==0&&fn!==0?fn&-fn:qP.transition!==null?(Af===0&&(Af=Fw()),Af):(t=ut,t!==0||(t=window.event,t=t===void 0?16:zw(t.type)),t)}function Vi(t,e,n,i){if(50<Su)throw Su=0,E0=null,Error(ie(185));Bu(t,n,i),((rt&2)===0||t!==on)&&(t===on&&((rt&2)===0&&(lh|=n),Jt===4&&da(t,fn)),Wn(t,i),n===1&&rt===0&&(e.mode&1)===0&&(ko=Vt()+500,rh&&La()))}function Wn(t,e){var n=t.callbackNode;YE(t,e);var i=Df(t,t===on?fn:0);if(i===0)n!==null&&pM(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&pM(n),e===1)t.tag===0?WP(ow.bind(null,t)):sC(ow.bind(null,t)),VP(function(){(rt&6)===0&&La()}),n=null;else{switch(Nw(i)){case 1:n=V0;break;case 4:n=Rw;break;case 16:n=Rf;break;case 536870912:n=Dw;break;default:n=Rf}n=rT(n,ZC.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function ZC(t,e){if(Lf=-1,Af=0,(rt&6)!==0)throw Error(ie(327));var n=t.callbackNode;if(bo()&&t.callbackNode!==n)return null;var i=Df(t,t===on?fn:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=Zf(t,i);else{e=i;var r=rt;rt|=2;var a=QC();(on!==t||fn!==e)&&(br=null,ko=Vt()+500,gs(t,e));do try{dR();break}catch(o){JC(t,o)}while(!0);Q0(),Kf.current=a,rt=r,Xt!==null?e=0:(on=null,fn=0,e=Jt)}if(e!==0){if(e===2&&(r=i0(t),r!==0&&(i=r,e=P0(t,r))),e===1)throw n=Uu,gs(t,0),da(t,i),Wn(t,Vt()),n;if(e===6)da(t,i);else{if(r=t.current.alternate,(i&30)===0&&!uR(r)&&(e=Zf(t,i),e===2&&(a=i0(t),a!==0&&(i=a,e=P0(t,a))),e===1))throw n=Uu,gs(t,0),da(t,i),Wn(t,Vt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ie(345));case 2:fs(t,Vn,br);break;case 3:if(da(t,i),(i&130023424)===i&&(e=py+500-Vt(),10<e)){if(Df(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Rn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=d0(fs.bind(null,t,Vn,br),e);break}fs(t,Vn,br);break;case 4:if(da(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var s=31-Oi(i);a=1<<s,s=e[s],s>r&&(r=s),i&=~a}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*lR(i/1960))-i,10<i){t.timeoutHandle=d0(fs.bind(null,t,Vn,br),i);break}fs(t,Vn,br);break;case 5:fs(t,Vn,br);break;default:throw Error(ie(329))}}}return Wn(t,Vt()),t.callbackNode===n?ZC.bind(null,t):null}function P0(t,e){var n=vu;return t.current.memoizedState.isDehydrated&&(gs(t,e).flags|=256),t=Zf(t,e),t!==2&&(e=Vn,Vn=n,e!==null&&R0(e)),t}function R0(t){Vn===null?Vn=t:Vn.push.apply(Vn,t)}function uR(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],a=r.getSnapshot;r=r.value;try{if(!zi(a(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function da(t,e){for(e&=~hy,e&=~lh,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Oi(e),i=1<<n;t[n]=-1,e&=~i}}function ow(t){if((rt&6)!==0)throw Error(ie(327));bo();var e=Df(t,0);if((e&1)===0)return Wn(t,Vt()),null;var n=Zf(t,e);if(t.tag!==0&&n===2){var i=i0(t);i!==0&&(e=i,n=P0(t,i))}if(n===1)throw n=Uu,gs(t,0),da(t,e),Wn(t,Vt()),n;if(n===6)throw Error(ie(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,fs(t,Vn,br),Wn(t,Vt()),null}function my(t,e){var n=rt;rt|=1;try{return t(e)}finally{rt=n,rt===0&&(ko=Vt()+500,rh&&La())}}function Ms(t){ha!==null&&ha.tag===0&&(rt&6)===0&&bo();var e=rt;rt|=1;var n=yi.transition,i=ut;try{if(yi.transition=null,ut=1,t)return t()}finally{ut=i,yi.transition=n,rt=e,(rt&6)===0&&La()}}function gy(){$n=wo.current,vt(wo)}function gs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,OP(n)),Xt!==null)for(n=Xt.return;n!==null;){var i=n;switch(j0(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Bf();break;case 3:Fo(),vt(Hn),vt(Sn),ay();break;case 5:ry(i);break;case 4:Fo();break;case 13:vt(Et);break;case 19:vt(Et);break;case 10:ey(i.type._context);break;case 22:case 23:gy()}n=n.return}if(on=t,Xt=t=_a(t.current,null),fn=$n=e,Jt=0,Uu=null,hy=lh=_s=0,Vn=vu=null,ps!==null){for(e=0;e<ps.length;e++)if(n=ps[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,a=n.pending;if(a!==null){var s=a.next;a.next=r,i.next=s}n.pending=i}ps=null}return t}function JC(t,e){do{var n=Xt;try{if(Q0(),wf.current=Yf,Xf){for(var i=Pt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Xf=!1}if(Ss=0,sn=Zt=Pt=null,xu=!1,Fu=0,fy.current=null,n===null||n.return===null){Jt=1,Uu=e,Xt=null;break}e:{var a=t,s=n.return,o=n,l=e;if(e=fn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,f=c.tag;if((c.mode&1)===0&&(f===0||f===11||f===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=KM(s);if(p!==null){p.flags&=-257,$M(p,s,o,a,e),p.mode&1&&YM(a,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var v=new Set;v.add(l),e.updateQueue=v}else m.add(l);break e}else{if((e&1)===0){YM(a,u,e),xy();break e}l=Error(ie(426))}}else if(Tt&&o.mode&1){var g=KM(s);if(g!==null){(g.flags&65536)===0&&(g.flags|=256),$M(g,s,o,a,e),Z0(No(l,o));break e}}a=l=No(l,o),Jt!==4&&(Jt=2),vu===null?vu=[a]:vu.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,e&=-e,a.lanes|=e;var h=NC(a,l,e);zM(a,h);break e;case 1:o=l;var x=a.type,S=a.stateNode;if((a.flags&128)===0&&(typeof x.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(va===null||!va.has(S)))){a.flags|=65536,e&=-e,a.lanes|=e;var _=kC(a,o,e);zM(a,_);break e}}a=a.return}while(a!==null)}tT(n)}catch(L){e=L,Xt===n&&n!==null&&(Xt=n=n.return);continue}break}while(!0)}function QC(){var t=Kf.current;return Kf.current=Yf,t===null?Yf:t}function xy(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),on===null||(_s&268435455)===0&&(lh&268435455)===0||da(on,fn)}function Zf(t,e){var n=rt;rt|=2;var i=QC();(on!==t||fn!==e)&&(br=null,gs(t,e));do try{cR();break}catch(r){JC(t,r)}while(!0);if(Q0(),rt=n,Kf.current=i,Xt!==null)throw Error(ie(261));return on=null,fn=0,Jt}function cR(){for(;Xt!==null;)eT(Xt)}function dR(){for(;Xt!==null&&!BE();)eT(Xt)}function eT(t){var e=iT(t.alternate,t,$n);t.memoizedProps=t.pendingProps,e===null?tT(t):Xt=e,fy.current=null}function tT(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=iR(n,e,$n),n!==null){Xt=n;return}}else{if(n=rR(n,e),n!==null){n.flags&=32767,Xt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Jt=6,Xt=null;return}}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=t}while(e!==null);Jt===0&&(Jt=5)}function fs(t,e,n){var i=ut,r=yi.transition;try{yi.transition=null,ut=1,fR(t,e,n,i)}finally{yi.transition=r,ut=i}return null}function fR(t,e,n,i){do bo();while(ha!==null);if((rt&6)!==0)throw Error(ie(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ie(177));t.callbackNode=null,t.callbackPriority=0;var a=n.lanes|n.childLanes;if(KE(t,a),t===on&&(Xt=on=null,fn=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||yf||(yf=!0,rT(Rf,function(){return bo(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=yi.transition,yi.transition=null;var s=ut;ut=1;var o=rt;rt|=4,fy.current=null,sR(t,n),$C(n,t),FP(u0),Ff=!!l0,u0=l0=null,t.current=n,oR(n,t,r),OE(),rt=o,ut=s,yi.transition=a}else t.current=n;if(yf&&(yf=!1,ha=t,jf=r),a=t.pendingLanes,a===0&&(va=null),HE(n.stateNode,i),Wn(t,Vt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if($f)throw $f=!1,t=b0,b0=null,t;return(jf&1)!==0&&t.tag!==0&&bo(),a=t.pendingLanes,(a&1)!==0?t===E0?Su++:(Su=0,E0=t):Su=0,La(),null}function bo(){if(ha!==null){var t=Nw(jf),e=yi.transition,n=ut;try{if(yi.transition=null,ut=16>t?16:t,ha===null)var i=!1;else{if(t=ha,ha=null,jf=0,(rt&6)!==0)throw Error(ie(331));var r=rt;for(rt|=4,_e=t.current;_e!==null;){var a=_e,s=a.child;if((_e.flags&16)!==0){var o=a.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(_e=u;_e!==null;){var c=_e;switch(c.tag){case 0:case 11:case 15:yu(8,c,a)}var f=c.child;if(f!==null)f.return=c,_e=f;else for(;_e!==null;){c=_e;var d=c.sibling,p=c.return;if(XC(c),c===u){_e=null;break}if(d!==null){d.return=p,_e=d;break}_e=p}}}var m=a.alternate;if(m!==null){var v=m.child;if(v!==null){m.child=null;do{var g=v.sibling;v.sibling=null,v=g}while(v!==null)}}_e=a}}if((a.subtreeFlags&2064)!==0&&s!==null)s.return=a,_e=s;else e:for(;_e!==null;){if(a=_e,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:yu(9,a,a.return)}var h=a.sibling;if(h!==null){h.return=a.return,_e=h;break e}_e=a.return}}var x=t.current;for(_e=x;_e!==null;){s=_e;var S=s.child;if((s.subtreeFlags&2064)!==0&&S!==null)S.return=s,_e=S;else e:for(s=x;_e!==null;){if(o=_e,(o.flags&2048)!==0)try{switch(o.tag){case 0:case 11:case 15:oh(9,o)}}catch(L){Ot(o,o.return,L)}if(o===s){_e=null;break e}var _=o.sibling;if(_!==null){_.return=o.return,_e=_;break e}_e=o.return}}if(rt=r,La(),sr&&typeof sr.onPostCommitFiberRoot=="function")try{sr.onPostCommitFiberRoot(Qf,t)}catch{}i=!0}return i}finally{ut=n,yi.transition=e}}return!1}function lw(t,e,n){e=No(n,e),e=NC(t,e,1),t=ya(t,e,1),e=Rn(),t!==null&&(Bu(t,1,e),Wn(t,e))}function Ot(t,e,n){if(t.tag===3)lw(t,t,n);else for(;e!==null;){if(e.tag===3){lw(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(va===null||!va.has(i))){t=No(n,t),t=kC(e,t,1),e=ya(e,t,1),t=Rn(),e!==null&&(Bu(e,1,t),Wn(e,t));break}}e=e.return}}function hR(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Rn(),t.pingedLanes|=t.suspendedLanes&n,on===t&&(fn&n)===n&&(Jt===4||Jt===3&&(fn&130023424)===fn&&500>Vt()-py?gs(t,0):hy|=n),Wn(t,e)}function nT(t,e){e===0&&((t.mode&1)===0?e=1:(e=rf,rf<<=1,(rf&130023424)===0&&(rf=4194304)));var n=Rn();t=kr(t,e),t!==null&&(Bu(t,e,n),Wn(t,n))}function pR(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),nT(t,n)}function mR(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ie(314))}i!==null&&i.delete(e),nT(t,n)}var iT;iT=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Hn.current)zn=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return zn=!1,nR(t,e,n);zn=(t.flags&131072)!==0}else zn=!1,Tt&&(e.flags&1048576)!==0&&oC(e,zf,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Tf(t,e),t=e.pendingProps;var r=Po(e,Sn.current);Io(e,n),r=oy(null,e,i,t,r,n);var a=ly();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(a=!0,Of(e)):a=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,ny(e),r.updater=sh,e.stateNode=r,r._reactInternals=e,y0(e,i,t,n),e=_0(null,e,i,!0,a,n)):(e.tag=0,Tt&&a&&$0(e),Pn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Tf(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=xR(i),t=ki(i,t),r){case 0:e=S0(null,e,i,t,n);break e;case 1:e=JM(null,e,i,t,n);break e;case 11:e=jM(null,e,i,t,n);break e;case 14:e=ZM(null,e,i,ki(i.type,t),n);break e}throw Error(ie(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),S0(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),JM(t,e,i,r,n);case 3:e:{if(VC(e),t===null)throw Error(ie(387));i=e.pendingProps,a=e.memoizedState,r=a.element,hC(t,e),Wf(e,i,null,n);var s=e.memoizedState;if(i=s.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){r=No(Error(ie(423)),e),e=QM(t,e,i,n,r);break e}else if(i!==r){r=No(Error(ie(424)),e),e=QM(t,e,i,n,r);break e}else for(jn=xa(e.stateNode.containerInfo.firstChild),Zn=e,Tt=!0,Bi=null,n=dC(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ro(),i===r){e=Ur(t,e,n);break e}Pn(t,e,i,n)}e=e.child}return e;case 5:return pC(e),t===null&&m0(e),i=e.type,r=e.pendingProps,a=t!==null?t.memoizedProps:null,s=r.children,c0(i,r)?s=null:a!==null&&c0(i,a)&&(e.flags|=32),OC(t,e),Pn(t,e,s,n),e.child;case 6:return t===null&&m0(e),null;case 13:return zC(t,e,n);case 4:return iy(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Do(e,null,i,n):Pn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),jM(t,e,i,r,n);case 7:return Pn(t,e,e.pendingProps,n),e.child;case 8:return Pn(t,e,e.pendingProps.children,n),e.child;case 12:return Pn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,a=e.memoizedProps,s=r.value,pt(Hf,i._currentValue),i._currentValue=s,a!==null)if(zi(a.value,s)){if(a.children===r.children&&!Hn.current){e=Ur(t,e,n);break e}}else for(a=e.child,a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){s=a.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(a.tag===1){l=Dr(-1,n&-n),l.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),g0(a.return,n,e),o.lanes|=n;break}l=l.next}}else if(a.tag===10)s=a.type===e.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(ie(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),g0(s,n,e),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}Pn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Io(e,n),r=vi(r),i=i(r),e.flags|=1,Pn(t,e,i,n),e.child;case 14:return i=e.type,r=ki(i,e.pendingProps),r=ki(i.type,r),ZM(t,e,i,r,n);case 15:return UC(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ki(i,r),Tf(t,e),e.tag=1,Gn(i)?(t=!0,Of(e)):t=!1,Io(e,n),FC(e,i,r),y0(e,i,r,n),_0(null,e,i,!0,t,n);case 19:return HC(t,e,n);case 22:return BC(t,e,n)}throw Error(ie(156,e.tag))};function rT(t,e){return Pw(t,e)}function gR(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xi(t,e,n,i){return new gR(t,e,n,i)}function yy(t){return t=t.prototype,!(!t||!t.isReactComponent)}function xR(t){if(typeof t=="function")return yy(t)?1:0;if(t!=null){if(t=t.$$typeof,t===U0)return 11;if(t===B0)return 14}return 2}function _a(t,e){var n=t.alternate;return n===null?(n=xi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function If(t,e,n,i,r,a){var s=2;if(i=t,typeof t=="function")yy(t)&&(s=1);else if(typeof t=="string")s=5;else e:switch(t){case ho:return xs(n.children,r,a,e);case k0:s=8,r|=8;break;case Hx:return t=xi(12,n,e,r|2),t.elementType=Hx,t.lanes=a,t;case Gx:return t=xi(13,n,e,r),t.elementType=Gx,t.lanes=a,t;case Wx:return t=xi(19,n,e,r),t.elementType=Wx,t.lanes=a,t;case pw:return uh(n,r,a,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case fw:s=10;break e;case hw:s=9;break e;case U0:s=11;break e;case B0:s=14;break e;case la:s=16,i=null;break e}throw Error(ie(130,t==null?t:typeof t,""))}return e=xi(s,n,e,r),e.elementType=t,e.type=i,e.lanes=a,e}function xs(t,e,n,i){return t=xi(7,t,i,e),t.lanes=n,t}function uh(t,e,n,i){return t=xi(22,t,i,e),t.elementType=pw,t.lanes=n,t.stateNode={isHidden:!1},t}function Ox(t,e,n){return t=xi(6,t,null,e),t.lanes=n,t}function Vx(t,e,n){return e=xi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function yR(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wx(0),this.expirationTimes=wx(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wx(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function vy(t,e,n,i,r,a,s,o,l){return t=new yR(t,e,n,o,l),e===1?(e=1,a===!0&&(e|=8)):e=0,a=xi(3,null,null,e),t.current=a,a.stateNode=t,a.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ny(a),t}function vR(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function aT(t){if(!t)return wa;t=t._reactInternals;e:{if(Cs(t)!==t||t.tag!==1)throw Error(ie(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ie(171))}if(t.tag===1){var n=t.type;if(Gn(n))return aC(t,n,e)}return e}function sT(t,e,n,i,r,a,s,o,l){return t=vy(n,i,!0,t,r,a,s,o,l),t.context=aT(null),n=t.current,i=Rn(),r=Sa(n),a=Dr(i,r),a.callback=e??null,ya(n,a,r),t.current.lanes=r,Bu(t,r,i),Wn(t,i),t}function ch(t,e,n,i){var r=e.current,a=Rn(),s=Sa(r);return n=aT(n),e.context===null?e.context=n:e.pendingContext=n,e=Dr(a,s),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=ya(r,e,s),t!==null&&(Vi(t,r,s,a),Mf(t,r,s)),s}function Jf(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function uw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Sy(t,e){uw(t,e),(t=t.alternate)&&uw(t,e)}function SR(){return null}var oT=typeof reportError=="function"?reportError:function(t){console.error(t)};function _y(t){this._internalRoot=t}dh.prototype.render=_y.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ie(409));ch(t,e,null,null)};dh.prototype.unmount=_y.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ms(function(){ch(null,t,null,null)}),e[Nr]=null}};function dh(t){this._internalRoot=t}dh.prototype.unstable_scheduleHydration=function(t){if(t){var e=Bw();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ca.length&&e!==0&&e<ca[n].priority;n++);ca.splice(n,0,t),n===0&&Vw(t)}};function My(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function fh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function cw(){}function _R(t,e,n,i,r){if(r){if(typeof i=="function"){var a=i;i=function(){var u=Jf(s);a.call(u)}}var s=sT(e,i,t,0,null,!1,!1,"",cw);return t._reactRootContainer=s,t[Nr]=s.current,bu(t.nodeType===8?t.parentNode:t),Ms(),s}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=Jf(l);o.call(u)}}var l=vy(t,0,!1,null,null,!1,!1,"",cw);return t._reactRootContainer=l,t[Nr]=l.current,bu(t.nodeType===8?t.parentNode:t),Ms(function(){ch(e,l,n,i)}),l}function hh(t,e,n,i,r){var a=n._reactRootContainer;if(a){var s=a;if(typeof r=="function"){var o=r;r=function(){var l=Jf(s);o.call(l)}}ch(e,s,t,r)}else s=_R(n,e,t,r,i);return Jf(s)}kw=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=cu(e.pendingLanes);n!==0&&(z0(e,n|1),Wn(e,Vt()),(rt&6)===0&&(ko=Vt()+500,La()))}break;case 13:Ms(function(){var i=kr(t,1);if(i!==null){var r=Rn();Vi(i,t,1,r)}}),Sy(t,1)}};H0=function(t){if(t.tag===13){var e=kr(t,134217728);if(e!==null){var n=Rn();Vi(e,t,134217728,n)}Sy(t,134217728)}};Uw=function(t){if(t.tag===13){var e=Sa(t),n=kr(t,e);if(n!==null){var i=Rn();Vi(n,t,e,i)}Sy(t,e)}};Bw=function(){return ut};Ow=function(t,e){var n=ut;try{return ut=t,e()}finally{ut=n}};e0=function(t,e,n){switch(e){case"input":if(Yx(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=ih(i);if(!r)throw Error(ie(90));gw(i),Yx(i,r)}}}break;case"textarea":yw(t,n);break;case"select":e=n.value,e!=null&&Co(t,!!n.multiple,e,!1)}};Tw=my;Lw=Ms;var MR={usingClientEntryPoint:!1,Events:[Vu,xo,ih,ww,Cw,my]},su={findFiberByHostInstance:hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wR={bundleType:su.bundleType,version:su.version,rendererPackageName:su.rendererPackageName,rendererConfig:su.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Br.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=bw(t),t===null?null:t.stateNode},findFiberByHostInstance:su.findFiberByHostInstance||SR,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ou=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ou.isDisabled&&ou.supportsFiber))try{Qf=ou.inject(wR),sr=ou}catch{}var ou;ei.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=MR;ei.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!My(e))throw Error(ie(200));return vR(t,e,null,n)};ei.createRoot=function(t,e){if(!My(t))throw Error(ie(299));var n=!1,i="",r=oT;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=vy(t,1,!1,null,null,n,!1,i,r),t[Nr]=e.current,bu(t.nodeType===8?t.parentNode:t),new _y(e)};ei.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ie(188)):(t=Object.keys(t).join(","),Error(ie(268,t)));return t=bw(e),t=t===null?null:t.stateNode,t};ei.flushSync=function(t){return Ms(t)};ei.hydrate=function(t,e,n){if(!fh(e))throw Error(ie(200));return hh(null,t,e,!0,n)};ei.hydrateRoot=function(t,e,n){if(!My(t))throw Error(ie(405));var i=n!=null&&n.hydratedSources||null,r=!1,a="",s=oT;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),e=sT(e,null,t,1,n??null,r,!1,a,s),t[Nr]=e.current,bu(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new dh(e)};ei.render=function(t,e,n){if(!fh(e))throw Error(ie(200));return hh(null,t,e,!1,n)};ei.unmountComponentAtNode=function(t){if(!fh(t))throw Error(ie(40));return t._reactRootContainer?(Ms(function(){hh(null,null,t,!1,function(){t._reactRootContainer=null,t[Nr]=null})}),!0):!1};ei.unstable_batchedUpdates=my;ei.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!fh(n))throw Error(ie(200));if(t==null||t._reactInternals===void 0)throw Error(ie(38));return hh(t,e,n,!1,i)};ei.version="18.3.1-next-f1338f8080-20240426"});var dT=Ir((pO,cT)=>{"use strict";function uT(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uT)}catch(t){console.error(t)}}uT(),cT.exports=lT()});var hT=Ir(wy=>{"use strict";var fT=dT();wy.createRoot=fT.createRoot,wy.hydrateRoot=fT.hydrateRoot;var mO});var mT=Ir(ph=>{"use strict";var CR=et(),TR=Symbol.for("react.element"),LR=Symbol.for("react.fragment"),AR=Object.prototype.hasOwnProperty,IR=CR.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,bR={key:!0,ref:!0,__self:!0,__source:!0};function pT(t,e,n){var i,r={},a=null,s=null;n!==void 0&&(a=""+n),e.key!==void 0&&(a=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)AR.call(e,i)&&!bR.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:TR,type:t,key:a,ref:s,props:r,_owner:IR.current}}ph.Fragment=LR;ph.jsx=pT;ph.jsxs=pT});var Or=Ir((yO,gT)=>{"use strict";gT.exports=mT()});var In=ze(et(),1),$b=ze(hT(),1);var Rc=ze(Or(),1),qi=ze(et(),1);var xT=ze(et(),1),Oo=(0,xT.createContext)({});var yT=ze(et(),1);function _n(t){let e=(0,yT.useRef)(null);return e.current===null&&(e.current=t()),e.current}var mh=ze(et(),1);var vT=typeof window<"u";var Aa=vT?mh.useLayoutEffect:mh.useEffect;var Fv=ze(Or(),1),L1=ze(et(),1),Ec=ze(et(),1);var ST=ze(et(),1),Ia=(0,ST.createContext)(null);var C1=ze(Or(),1);function Ts(t,e){t.indexOf(e)===-1&&t.push(e)}function ba(t,e){let n=t.indexOf(e);n>-1&&t.splice(n,1)}var zt=(t,e,n)=>n>e?e:n<t?t:n;var Vr=()=>{},Fn=()=>{};var Nn={};var Hu=t=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);function Gu(t){return typeof t=="object"&&t!==null}var Wu=t=>/^0[^.\s]+$/u.test(t);function qu(t){let e;return()=>(e===void 0&&(e=t()),e)}var dt=t=>t;var ER=(t,e)=>n=>e(t(n)),Hi=(...t)=>t.reduce(ER);var _i=(t,e,n)=>{let i=e-t;return i===0?1:(n-t)/i};var zr=class{constructor(){this.subscriptions=[]}add(e){return Ts(this.subscriptions,e),()=>ba(this.subscriptions,e)}notify(e,n,i){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,n,i);else for(let a=0;a<r;a++){let s=this.subscriptions[a];s&&s(e,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var Ht=t=>t*1e3,ln=t=>t/1e3;function Ls(t,e){return e?t*(1e3/e):0}var _T=(t,e,n)=>(((1-3*n+3*e)*t+(3*n-6*e))*t+3*e)*t,PR=1e-7,RR=12;function DR(t,e,n,i,r){let a,s,o=0;do s=e+(n-e)/2,a=_T(s,i,r)-t,a>0?n=s:e=s;while(Math.abs(a)>PR&&++o<RR);return s}function Ea(t,e,n,i){if(t===e&&n===i)return dt;let r=a=>DR(a,0,1,t,n);return a=>a===0||a===1?a:_T(r(a),e,i)}var gh=t=>e=>e<=.5?t(2*e)/2:(2-t(2*(1-e)))/2;var xh=t=>e=>1-t(1-e);var yh=Ea(.33,1.53,.69,.99),Vo=xh(yh),Xu=gh(Vo);var Yu=t=>t>=1?1:(t*=2)<1?.5*Vo(t):.5*(2-Math.pow(2,-10*(t-1)));var Ku=t=>1-Math.sin(Math.acos(t)),$u=xh(Ku),ju=gh(Ku);var Cy=Ea(.42,0,1,1),Ty=Ea(0,0,.58,1),Zu=Ea(.42,0,.58,1);var Ly=t=>Array.isArray(t)&&typeof t[0]!="number";var Ju=t=>Array.isArray(t)&&typeof t[0]=="number";var MT={linear:dt,easeIn:Cy,easeInOut:Zu,easeOut:Ty,circIn:Ku,circInOut:ju,circOut:$u,backIn:Vo,backInOut:Xu,backOut:yh,anticipate:Yu},FR=t=>typeof t=="string",vh=t=>{if(Ju(t)){Fn(t.length===4,"Cubic bezier arrays must contain four numerical values.","cubic-bezier-length");let[e,n,i,r]=t;return Ea(e,n,i,r)}else if(FR(t))return Fn(MT[t]!==void 0,`Invalid easing type '${t}'`,"invalid-easing-type"),MT[t];return t};var Qu=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];var ti={value:null,addProjectionMetrics:null};function wT(t,e){let n=new Set,i=new Set,r=!1,a=!1,s=new WeakSet,o={delta:0,timestamp:0,isProcessing:!1},l=0;function u(f){s.has(f)&&(c.schedule(f),t()),l++,f(o)}let c={schedule:(f,d=!1,p=!1)=>{let v=p&&r?n:i;return d&&s.add(f),v.add(f),f},cancel:f=>{i.delete(f),s.delete(f)},process:f=>{if(o=f,r){a=!0;return}r=!0;let d=n;n=i,i=d,n.forEach(u),e&&ti.value&&ti.value.frameloop[e].push(l),l=0,n.clear(),r=!1,a&&(a=!1,c.process(f))}};return c}var NR=40;function Sh(t,e){let n=!1,i=!0,r={delta:0,timestamp:0,isProcessing:!1},a=()=>n=!0,s=Qu.reduce((S,_)=>(S[_]=wT(a,e?_:void 0),S),{}),{setup:o,read:l,resolveKeyframes:u,preUpdate:c,update:f,preRender:d,render:p,postRender:m}=s,v=()=>{let S=Nn.useManualTiming,_=S?r.timestamp:performance.now();n=!1,S||(r.delta=i?1e3/60:Math.max(Math.min(_-r.timestamp,NR),1)),r.timestamp=_,r.isProcessing=!0,o.process(r),l.process(r),u.process(r),c.process(r),f.process(r),d.process(r),p.process(r),m.process(r),r.isProcessing=!1,n&&e&&(i=!1,t(v))},g=()=>{n=!0,i=!0,r.isProcessing||t(v)};return{schedule:Qu.reduce((S,_)=>{let L=s[_];return S[_]=(C,y=!1,M=!1)=>(n||g(),L.schedule(C,y,M)),S},{}),cancel:S=>{for(let _=0;_<Qu.length;_++)s[Qu[_]].cancel(S)},state:r,steps:s}}var{schedule:be,cancel:Gt,state:Lt,steps:ec}=Sh(typeof requestAnimationFrame<"u"?requestAnimationFrame:dt,!0);var _h;function kR(){_h=void 0}var Dt={now:()=>(_h===void 0&&Dt.set(Lt.isProcessing||Nn.useManualTiming?Lt.timestamp:performance.now()),_h),set:t=>{_h=t,queueMicrotask(kR)}};var lr={layout:0,mainThread:0,waapi:0};var CT=t=>e=>typeof e=="string"&&e.startsWith(t),Mh=CT("--"),UR=CT("var(--"),zo=t=>UR(t)?BR.test(t.split("/*")[0].trim()):!1,BR=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Ay(t){return typeof t!="string"?!1:t.split("/*")[0].includes("var(--")}var ur={test:t=>typeof t=="number",parse:parseFloat,transform:t=>t},Hr={...ur,transform:t=>zt(0,1,t)},tc={...ur,default:1};var Pa=t=>Math.round(t*1e5)/1e5;var Ho=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function TT(t){return t==null}var LT=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;var Go=(t,e)=>n=>!!(typeof n=="string"&&LT.test(n)&&n.startsWith(t)||e&&!TT(n)&&Object.prototype.hasOwnProperty.call(n,e)),wh=(t,e,n)=>i=>{if(typeof i!="string")return i;let[r,a,s,o]=i.match(Ho);return{[t]:parseFloat(r),[e]:parseFloat(a),[n]:parseFloat(s),alpha:o!==void 0?parseFloat(o):1}};var OR=t=>zt(0,255,t),Iy={...ur,transform:t=>Math.round(OR(t))},cr={test:Go("rgb","red"),parse:wh("red","green","blue"),transform:({red:t,green:e,blue:n,alpha:i=1})=>"rgba("+Iy.transform(t)+", "+Iy.transform(e)+", "+Iy.transform(n)+", "+Pa(Hr.transform(i))+")"};function VR(t){let e="",n="",i="",r="";return t.length>5?(e=t.substring(1,3),n=t.substring(3,5),i=t.substring(5,7),r=t.substring(7,9)):(e=t.substring(1,2),n=t.substring(2,3),i=t.substring(3,4),r=t.substring(4,5),e+=e,n+=n,i+=i,r+=r),{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(i,16),alpha:r?parseInt(r,16)/255:1}}var nc={test:Go("#"),parse:VR,transform:cr.transform};var ic=t=>({test:e=>typeof e=="string"&&e.endsWith(t)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${t}`}),Gi=ic("deg"),Mn=ic("%"),ve=ic("px"),by=ic("vh"),Ey=ic("vw"),Ch={...Mn,parse:t=>Mn.parse(t)/100,transform:t=>Mn.transform(t*100)};var Ra={test:Go("hsl","hue"),parse:wh("hue","saturation","lightness"),transform:({hue:t,saturation:e,lightness:n,alpha:i=1})=>"hsla("+Math.round(t)+", "+Mn.transform(Pa(e))+", "+Mn.transform(Pa(n))+", "+Pa(Hr.transform(i))+")"};var At={test:t=>cr.test(t)||nc.test(t)||Ra.test(t),parse:t=>cr.test(t)?cr.parse(t):Ra.test(t)?Ra.parse(t):nc.parse(t),transform:t=>typeof t=="string"?t:t.hasOwnProperty("red")?cr.transform(t):Ra.transform(t),getAnimatableNone:t=>{let e=At.parse(t);return e.alpha=0,At.transform(e)}};var AT=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function zR(t){return isNaN(t)&&typeof t=="string"&&(t.match(Ho)?.length||0)+(t.match(AT)?.length||0)>0}var bT="number",ET="color",HR="var",GR="var(",IT="${}",WR=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Da(t){let e=t.toString(),n=[],i={color:[],number:[],var:[]},r=[],a=0,o=e.replace(WR,l=>(At.test(l)?(i.color.push(a),r.push(ET),n.push(At.parse(l))):l.startsWith(GR)?(i.var.push(a),r.push(HR),n.push(l)):(i.number.push(a),r.push(bT),n.push(parseFloat(l))),++a,IT)).split(IT);return{values:n,split:o,indexes:i,types:r}}function qR(t){return Da(t).values}function PT({split:t,types:e}){let n=t.length;return i=>{let r="";for(let a=0;a<n;a++)if(r+=t[a],i[a]!==void 0){let s=e[a];s===bT?r+=Pa(i[a]):s===ET?r+=At.transform(i[a]):r+=i[a]}return r}}function XR(t){return PT(Da(t))}var YR=t=>typeof t=="number"?0:At.test(t)?At.getAnimatableNone(t):t,KR=(t,e)=>typeof t=="number"?e?.trim().endsWith("/")?t:0:YR(t);function $R(t){let e=Da(t);return PT(e)(e.values.map((i,r)=>KR(i,e.split[r])))}var Qt={test:zR,parse:qR,createTransformer:XR,getAnimatableNone:$R};function Py(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*(2/3-n)*6:t}function RT({hue:t,saturation:e,lightness:n,alpha:i}){t/=360,e/=100,n/=100;let r=0,a=0,s=0;if(!e)r=a=s=n;else{let o=n<.5?n*(1+e):n+e-n*e,l=2*n-o;r=Py(l,o,t+1/3),a=Py(l,o,t),s=Py(l,o,t-1/3)}return{red:Math.round(r*255),green:Math.round(a*255),blue:Math.round(s*255),alpha:i}}function Wo(t,e){return n=>n>0?e:t}var $e=(t,e,n)=>t+(e-t)*n;var Ry=(t,e,n)=>{let i=t*t,r=n*(e*e-i)+i;return r<0?0:Math.sqrt(r)},jR=[nc,cr,Ra],ZR=t=>jR.find(e=>e.test(t));function DT(t){let e=ZR(t);if(Vr(!!e,`'${t}' is not an animatable color. Use the equivalent color code instead.`,"color-not-animatable"),!e)return!1;let n=e.parse(t);return e===Ra&&(n=RT(n)),n}var Dy=(t,e)=>{let n=DT(t),i=DT(e);if(!n||!i)return Wo(t,e);let r={...n};return a=>(r.red=Ry(n.red,i.red,a),r.green=Ry(n.green,i.green,a),r.blue=Ry(n.blue,i.blue,a),r.alpha=$e(n.alpha,i.alpha,a),cr.transform(r))};var Th=new Set(["none","hidden"]);function FT(t,e){return Th.has(t)?n=>n<=0?t:e:n=>n>=1?e:t}function JR(t,e){return n=>$e(t,e,n)}function Lh(t){return typeof t=="number"?JR:typeof t=="string"?zo(t)?Wo:At.test(t)?Dy:tD:Array.isArray(t)?NT:typeof t=="object"?At.test(t)?Dy:QR:Wo}function NT(t,e){let n=[...t],i=n.length,r=t.map((a,s)=>Lh(a)(a,e[s]));return a=>{for(let s=0;s<i;s++)n[s]=r[s](a);return n}}function QR(t,e){let n={...t,...e},i={};for(let r in n)t[r]!==void 0&&e[r]!==void 0&&(i[r]=Lh(t[r])(t[r],e[r]));return r=>{for(let a in i)n[a]=i[a](r);return n}}function eD(t,e){let n=[],i={color:0,var:0,number:0};for(let r=0;r<e.values.length;r++){let a=e.types[r],s=t.indexes[a][i[a]],o=t.values[s]??0;n[r]=o,i[a]++}return n}var tD=(t,e)=>{let n=Qt.createTransformer(e),i=Da(t),r=Da(e);return i.indexes.var.length===r.indexes.var.length&&i.indexes.color.length===r.indexes.color.length&&i.indexes.number.length>=r.indexes.number.length?Th.has(t)&&!r.values.length||Th.has(e)&&!i.values.length?FT(t,e):Hi(NT(eD(i,r),r.values),n):(Vr(!0,`Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,"complex-values-different"),Wo(t,e))};function Ah(t,e,n){return typeof t=="number"&&typeof e=="number"&&typeof n=="number"?$e(t,e,n):Lh(t)(t,e)}var kT=t=>{let e=({timestamp:n})=>t(n);return{start:(n=!0)=>be.update(e,n),stop:()=>Gt(e),now:()=>Lt.isProcessing?Lt.timestamp:Dt.now()}};var Ih=(t,e,n=10)=>{let i="",r=Math.max(Math.round(e/n),2);for(let a=0;a<r;a++)i+=Math.round(t(a/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function qo(t){let e=0,n=50,i=t.next(e);for(;!i.done&&e<2e4;)e+=n,i=t.next(e);return e>=2e4?1/0:e}function UT(t,e=100,n){let i=n({...t,keyframes:[0,e]}),r=Math.min(qo(i),2e4);return{type:"keyframes",ease:a=>i.next(r*a).value/e,duration:ln(r)}}var Ft={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function ky(t,e){return t*Math.sqrt(1-e*e)}var nD=12;function iD(t,e,n){let i=n;for(let r=1;r<nD;r++)i=i-t(i)/e(i);return i}var Ny=.001;function rD({duration:t=Ft.duration,bounce:e=Ft.bounce,velocity:n=Ft.velocity,mass:i=Ft.mass}){let r,a;Vr(t<=Ht(Ft.maxDuration),"Spring duration must be 10 seconds or less","spring-duration-limit");let s=1-e;s=zt(Ft.minDamping,Ft.maxDamping,s),t=zt(Ft.minDuration,Ft.maxDuration,ln(t)),s<1?(r=u=>{let c=u*s,f=c*t,d=c-n,p=ky(u,s),m=Math.exp(-f);return Ny-d/p*m},a=u=>{let f=u*s*t,d=f*n+n,p=Math.pow(s,2)*Math.pow(u,2)*t,m=Math.exp(-f),v=ky(Math.pow(u,2),s);return(-r(u)+Ny>0?-1:1)*((d-p)*m)/v}):(r=u=>{let c=Math.exp(-u*t),f=(u-n)*t+1;return-Ny+c*f},a=u=>{let c=Math.exp(-u*t),f=(n-u)*(t*t);return c*f});let o=5/t,l=iD(r,a,o);if(t=Ht(t),isNaN(l))return{stiffness:Ft.stiffness,damping:Ft.damping,duration:t};{let u=Math.pow(l,2)*i;return{stiffness:u,damping:s*2*Math.sqrt(i*u),duration:t}}}var aD=["duration","bounce"],sD=["stiffness","damping","mass"];function BT(t,e){return e.some(n=>t[n]!==void 0)}function oD(t){let e={velocity:Ft.velocity,stiffness:Ft.stiffness,damping:Ft.damping,mass:Ft.mass,isResolvedFromDuration:!1,...t};if(!BT(t,sD)&&BT(t,aD))if(e.velocity=0,t.visualDuration){let n=t.visualDuration,i=2*Math.PI/(n*1.2),r=i*i,a=2*zt(.05,1,1-(t.bounce||0))*Math.sqrt(r);e={...e,mass:Ft.mass,stiffness:r,damping:a}}else{let n=rD({...t,velocity:0});e={...e,...n,mass:Ft.mass},e.isResolvedFromDuration=!0}return e}function Xo(t=Ft.visualDuration,e=Ft.bounce){let n=typeof t!="object"?{visualDuration:t,keyframes:[0,1],bounce:e}:t,{restSpeed:i,restDelta:r}=n,a=n.keyframes[0],s=n.keyframes[n.keyframes.length-1],o={done:!1,value:a},{stiffness:l,damping:u,mass:c,duration:f,velocity:d,isResolvedFromDuration:p}=oD({...n,velocity:-ln(n.velocity||0)}),m=d||0,v=u/(2*Math.sqrt(l*c)),g=s-a,h=ln(Math.sqrt(l/c)),x=Math.abs(g)<5;i||(i=x?Ft.restSpeed.granular:Ft.restSpeed.default),r||(r=x?Ft.restDelta.granular:Ft.restDelta.default);let S,_,L,C,y,M;if(v<1)L=ky(h,v),C=(m+v*h*g)/L,S=I=>{let R=Math.exp(-v*h*I);return s-R*(C*Math.sin(L*I)+g*Math.cos(L*I))},y=v*h*C+g*L,M=v*h*g-C*L,_=I=>Math.exp(-v*h*I)*(y*Math.sin(L*I)+M*Math.cos(L*I));else if(v===1){S=R=>s-Math.exp(-h*R)*(g+(m+h*g)*R);let I=m+h*g;_=R=>Math.exp(-h*R)*(h*I*R-m)}else{let I=h*Math.sqrt(v*v-1);S=U=>{let W=Math.exp(-v*h*U),B=Math.min(I*U,300);return s-W*((m+v*h*g)*Math.sinh(B)+I*g*Math.cosh(B))/I};let R=(m+v*h*g)/I,k=v*h*R-g*I,F=v*h*g-R*I;_=U=>{let W=Math.exp(-v*h*U),B=Math.min(I*U,300);return W*(k*Math.sinh(B)+F*Math.cosh(B))}}let E={calculatedDuration:p&&f||null,velocity:I=>Ht(_(I)),next:I=>{if(!p&&v<1){let k=Math.exp(-v*h*I),F=Math.sin(L*I),U=Math.cos(L*I),W=s-k*(C*F+g*U),B=Ht(k*(y*F+M*U));return o.done=Math.abs(B)<=i&&Math.abs(s-W)<=r,o.value=o.done?s:W,o}let R=S(I);if(p)o.done=I>=f;else{let k=Ht(_(I));o.done=Math.abs(k)<=i&&Math.abs(s-R)<=r}return o.value=o.done?s:R,o},toString:()=>{let I=Math.min(qo(E),2e4),R=Ih(k=>E.next(I*k).value,I,30);return I+"ms "+R},toTransition:()=>{}};return E}Xo.applyToOptions=t=>{let e=UT(t,100,Xo);return t.ease=e.ease,t.duration=Ht(e.duration),t.type="keyframes",t};var lD=5;function bh(t,e,n){let i=Math.max(e-lD,0);return Ls(n-t(i),e-i)}function rc({keyframes:t,velocity:e=0,power:n=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:a=500,modifyTarget:s,min:o,max:l,restDelta:u=.5,restSpeed:c}){let f=t[0],d={done:!1,value:f},p=M=>o!==void 0&&M<o||l!==void 0&&M>l,m=M=>o===void 0?l:l===void 0||Math.abs(o-M)<Math.abs(l-M)?o:l,v=n*e,g=f+v,h=s===void 0?g:s(g);h!==g&&(v=h-f);let x=M=>-v*Math.exp(-M/i),S=M=>h+x(M),_=M=>{let E=x(M),I=S(M);d.done=Math.abs(E)<=u,d.value=d.done?h:I},L,C,y=M=>{p(d.value)&&(L=M,C=Xo({keyframes:[d.value,m(d.value)],velocity:bh(S,M,d.value),damping:r,stiffness:a,restDelta:u,restSpeed:c}))};return y(0),{calculatedDuration:null,next:M=>{let E=!1;return!C&&L===void 0&&(E=!0,_(M),y(M)),L!==void 0&&M>=L?C.next(M-L):(!E&&_(M),d)}}}function uD(t,e,n){let i=[],r=n||Nn.mix||Ah,a=t.length-1;for(let s=0;s<a;s++){let o=r(t[s],t[s+1]);if(e){let l=Array.isArray(e)?e[s]||dt:e;o=Hi(l,o)}i.push(o)}return i}function As(t,e,{clamp:n=!0,ease:i,mixer:r}={}){let a=t.length;if(Fn(a===e.length,"Both input and output ranges must be the same length","range-length"),a===1)return()=>e[0];if(a===2&&e[0]===e[1])return()=>e[1];let s=t[0]===t[1];t[0]>t[a-1]&&(t=[...t].reverse(),e=[...e].reverse());let o=uD(e,i,r),l=o.length,u=c=>{if(s&&c<t[0])return e[0];let f=0;if(l>1)for(;f<t.length-2&&!(c<t[f+1]);f++);let d=_i(t[f],t[f+1],c);return o[f](d)};return n?c=>u(zt(t[0],t[a-1],c)):u}function OT(t,e){let n=t[t.length-1];for(let i=1;i<=e;i++){let r=_i(0,e,i);t.push($e(n,1,r))}}function ac(t){let e=[0];return OT(e,t.length-1),e}function VT(t,e){return t.map(n=>n*e)}function cD(t,e){return t.map(()=>e||Zu).splice(0,t.length-1)}function Is({duration:t=300,keyframes:e,times:n,ease:i="easeInOut"}){let r=Ly(i)?i.map(vh):vh(i),a={done:!1,value:e[0]},s=VT(n&&n.length===e.length?n:ac(e),t),o=As(s,e,{ease:Array.isArray(r)?r:cD(e,r)});return{calculatedDuration:t,next:l=>(a.value=o(l),a.done=l>=t,a)}}var dD=t=>t!==null;function Fa(t,{repeat:e,repeatType:n="loop"},i,r=1){let a=t.filter(dD),o=r<0||e&&n!=="loop"&&e%2===1?0:a.length-1;return!o||i===void 0?a[o]:i}var fD={decay:rc,inertia:rc,tween:Is,keyframes:Is,spring:Xo};function Eh(t){typeof t.type=="string"&&(t.type=fD[t.type])}var Na=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,n){return this.finished.then(e,n)}};var hD=t=>t/100,Wi=class extends Na{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:n}=this.options;n&&n.updatedAt!==Dt.now()&&this.tick(Dt.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},lr.mainThread++,this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){let{options:e}=this;Eh(e);let{type:n=Is,repeat:i=0,repeatDelay:r=0,repeatType:a,velocity:s=0}=e,{keyframes:o}=e,l=n||Is;l!==Is&&typeof o[0]!="number"&&(this.mixKeyframes=Hi(hD,Ah(o[0],o[1])),o=[0,100]);let u=l({...e,keyframes:o});a==="mirror"&&(this.mirroredGenerator=l({...e,keyframes:[...o].reverse(),velocity:-s})),u.calculatedDuration===null&&(u.calculatedDuration=qo(u));let{calculatedDuration:c}=u;this.calculatedDuration=c,this.resolvedDuration=c+r,this.totalDuration=this.resolvedDuration*(i+1)-r,this.generator=u}updateTime(e){let n=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(e,n=!1){let{generator:i,totalDuration:r,mixKeyframes:a,mirroredGenerator:s,resolvedDuration:o,calculatedDuration:l}=this;if(this.startTime===null)return i.next(0);let{delay:u=0,keyframes:c,repeat:f,repeatType:d,repeatDelay:p,type:m,onUpdate:v,finalKeyframe:g}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-r/this.speed,this.startTime)),n?this.currentTime=e:this.updateTime(e);let h=this.currentTime-u*(this.playbackSpeed>=0?1:-1),x=this.playbackSpeed>=0?h<0:h>r;this.currentTime=Math.max(h,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=r);let S=this.currentTime,_=i;if(f){let M=Math.min(this.currentTime,r)/o,E=Math.floor(M),I=M%1;!I&&M>=1&&(I=1),I===1&&E--,E=Math.min(E,f+1),!!(E%2)&&(d==="reverse"?(I=1-I,p&&(I-=p/o)):d==="mirror"&&(_=s)),S=zt(0,1,I)*o}let L;x?(this.delayState.value=c[0],L=this.delayState):L=_.next(S),a&&!x&&(L.value=a(L.value));let{done:C}=L;!x&&l!==null&&(C=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);let y=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&C);return y&&m!==rc&&(L.value=Fa(c,this.options,g,this.speed)),v&&v(L.value),y&&this.finish(),L}then(e,n){return this.finished.then(e,n)}get duration(){return ln(this.calculatedDuration)}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ln(e)}get time(){return ln(this.currentTime)}set time(e){e=Ht(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){let e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);let n=this.generator.next(e).value;return bh(i=>this.generator.next(i).value,e,n)}get speed(){return this.playbackSpeed}set speed(e){let n=this.playbackSpeed!==e;n&&this.driver&&this.updateTime(Dt.now()),this.playbackSpeed=e,n&&this.driver&&(this.time=ln(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=kT,startTime:n}=this.options;this.driver||(this.driver=e(r=>this.tick(r))),this.options.onPlay?.();let i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=n??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Dt.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null,lr.mainThread--}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),e.observe(this)}};function zT(t){for(let e=1;e<t.length;e++)t[e]??(t[e]=t[e-1])}var bs=t=>t*180/Math.PI,Uy=t=>{let e=bs(Math.atan2(t[1],t[0]));return By(e)},pD={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:t=>(Math.abs(t[0])+Math.abs(t[3]))/2,rotate:Uy,rotateZ:Uy,skewX:t=>bs(Math.atan(t[1])),skewY:t=>bs(Math.atan(t[2])),skew:t=>(Math.abs(t[1])+Math.abs(t[2]))/2},By=t=>(t=t%360,t<0&&(t+=360),t),HT=Uy,GT=t=>Math.sqrt(t[0]*t[0]+t[1]*t[1]),WT=t=>Math.sqrt(t[4]*t[4]+t[5]*t[5]),mD={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:GT,scaleY:WT,scale:t=>(GT(t)+WT(t))/2,rotateX:t=>By(bs(Math.atan2(t[6],t[5]))),rotateY:t=>By(bs(Math.atan2(-t[2],t[0]))),rotateZ:HT,rotate:HT,skewX:t=>bs(Math.atan(t[4])),skewY:t=>bs(Math.atan(t[1])),skew:t=>(Math.abs(t[1])+Math.abs(t[4]))/2};function Ph(t){return t.includes("scale")?1:0}function Rh(t,e){if(!t||t==="none")return Ph(e);let n=t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),i,r;if(n)i=mD,r=n;else{let o=t.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=pD,r=o}if(!r)return Ph(e);let a=i[e],s=r[1].split(",").map(gD);return typeof a=="function"?a(s):s[a]}var qT=(t,e)=>{let{transform:n="none"}=getComputedStyle(t);return Rh(n,e)};function gD(t){return parseFloat(t.trim())}var dr=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Mi=new Set(dr);var Oy=t=>t===ur||t===ve,xD=new Set(["x","y","z"]),yD=dr.filter(t=>!xD.has(t));function XT(t){let e=[];return yD.forEach(n=>{let i=t.getValue(n);i!==void 0&&(e.push([n,i.get()]),i.set(n.startsWith("scale")?1:0))}),e}var Gr={width:({x:t},{paddingLeft:e="0",paddingRight:n="0",boxSizing:i})=>{let r=t.max-t.min;return i==="border-box"?r:r-parseFloat(e)-parseFloat(n)},height:({y:t},{paddingTop:e="0",paddingBottom:n="0",boxSizing:i})=>{let r=t.max-t.min;return i==="border-box"?r:r-parseFloat(e)-parseFloat(n)},top:(t,{top:e})=>parseFloat(e),left:(t,{left:e})=>parseFloat(e),bottom:({y:t},{top:e})=>parseFloat(e)+(t.max-t.min),right:({x:t},{left:e})=>parseFloat(e)+(t.max-t.min),x:(t,{transform:e})=>Rh(e,"x"),y:(t,{transform:e})=>Rh(e,"y")};Gr.translateX=Gr.x;Gr.translateY=Gr.y;var Es=new Set,Vy=!1,zy=!1,Hy=!1;function YT(){if(zy){let t=Array.from(Es).filter(i=>i.needsMeasurement),e=new Set(t.map(i=>i.element)),n=new Map;e.forEach(i=>{let r=XT(i);r.length&&(n.set(i,r),i.render())}),t.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();let r=n.get(i);r&&r.forEach(([a,s])=>{i.getValue(a)?.set(s)})}),t.forEach(i=>i.measureEndState()),t.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}zy=!1,Vy=!1,Es.forEach(t=>t.complete(Hy)),Es.clear()}function KT(){Es.forEach(t=>{t.readKeyframes(),t.needsMeasurement&&(zy=!0)})}function $T(){Hy=!0,KT(),YT(),Hy=!1}var ka=class{constructor(e,n,i,r,a,s=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=n,this.name=i,this.motionValue=r,this.element=a,this.isAsync=s}scheduleResolve(){this.state="scheduled",this.isAsync?(Es.add(this),Vy||(Vy=!0,be.read(KT),be.resolveKeyframes(YT))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:n,element:i,motionValue:r}=this;if(e[0]===null){let a=r?.get(),s=e[e.length-1];if(a!==void 0)e[0]=a;else if(i&&n){let o=i.readValue(n,s);o!=null&&(e[0]=o)}e[0]===void 0&&(e[0]=s),r&&a===void 0&&r.set(e[0])}zT(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Es.delete(this)}cancel(){this.state==="scheduled"&&(Es.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};var jT=t=>t.startsWith("--");function Dh(t,e,n){jT(e)?t.style.setProperty(e,n):t.style[e]=n}var ZT={};function sc(t,e){let n=qu(t);return()=>ZT[e]??n()}var Ps=sc(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),oc=sc(()=>window.ViewTimeline!==void 0,"viewTimeline");var Fh=sc(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Rs=([t,e,n,i])=>`cubic-bezier(${t}, ${e}, ${n}, ${i})`;var Gy={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Rs([0,.65,.55,1]),circOut:Rs([.55,0,1,.45]),backIn:Rs([.31,.01,.66,-.59]),backOut:Rs([.33,1.53,.69,.99])};function Wy(t,e){if(t)return typeof t=="function"?Fh()?Ih(t,e):"ease-out":Ju(t)?Rs(t):Array.isArray(t)?t.map(n=>Wy(n,e)||Gy.easeOut):Gy[t]}function JT(t,e,n,{delay:i=0,duration:r=300,repeat:a=0,repeatType:s="loop",ease:o="easeOut",times:l}={},u=void 0){let c={[e]:n};l&&(c.offset=l);let f=Wy(o,r);Array.isArray(f)&&(c.easing=f),ti.value&&lr.waapi++;let d={delay:i,duration:r,easing:Array.isArray(f)?"linear":f,fill:"both",iterations:a+1,direction:s==="reverse"?"alternate":"normal"};u&&(d.pseudoElement=u);let p=t.animate(c,d);return ti.value&&p.finished.finally(()=>{lr.waapi--}),p}function Nh(t){return typeof t=="function"&&"applyToOptions"in t}function QT({type:t,...e}){return Nh(t)&&Fh()?t.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}var Yo=class extends Na{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:n,name:i,keyframes:r,pseudoElement:a,allowFlatten:s=!1,finalKeyframe:o,onComplete:l}=e;this.isPseudoElement=!!a,this.allowFlatten=s,this.options=e,Fn(typeof e.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let u=QT(e);this.animation=JT(n,i,r,u,a),u.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!a){let c=Fa(r,this.options,o,this.speed);this.updateMotionValue&&this.updateMotionValue(c),Dh(n,i,c),this.animation.cancel()}l?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return ln(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ln(e)}get time(){return ln(Number(this.animation.currentTime)||0)}set time(e){let n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Ht(e),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:n,rangeEnd:i,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,e&&Ps()?(this.animation.timeline=e,n&&(this.animation.rangeStart=n),i&&(this.animation.rangeEnd=i),dt):r(this)}};var eL={anticipate:Yu,backInOut:Xu,circInOut:ju};function vD(t){return t in eL}function tL(t){typeof t.ease=="string"&&vD(t.ease)&&(t.ease=eL[t.ease])}var qy=10,kh=class extends Yo{constructor(e){tL(e),Eh(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){let{motionValue:n,onUpdate:i,onComplete:r,element:a,...s}=this.options;if(!n)return;if(e!==void 0){n.set(e);return}let o=new Wi({...s,autoplay:!1}),l=Math.max(qy,Dt.now()-this.startTime),u=zt(0,qy,l-qy),c=o.sample(l).value,{name:f}=this.options;a&&f&&Dh(a,f,c),n.setWithVelocity(o.sample(Math.max(0,l-u)).value,c,u),o.stop()}};var Xy=(t,e)=>e==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&(Qt.test(t)||t==="0")&&!t.startsWith("url("));function SD(t){let e=t[0];if(t.length===1)return!0;for(let n=0;n<t.length;n++)if(t[n]!==e)return!0}function nL(t,e,n,i){let r=t[0];if(r===null)return!1;if(e==="display"||e==="visibility")return!0;let a=t[t.length-1],s=Xy(r,e),o=Xy(a,e);return Vr(s===o,`You are trying to animate ${e} from "${r}" to "${a}". "${s?a:r}" is not an animatable value.`,"value-not-animatable"),!s||!o?!1:SD(t)||(n==="spring"||Nh(n))&&i}function lc(t){t.duration=0,t.type="keyframes"}var Uh=new Set(["opacity","clipPath","filter","transform"]);var _D=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function iL(t){for(let e=0;e<t.length;e++)if(typeof t[e]=="string"&&_D.test(t[e]))return!0;return!1}var MD=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),wD=qu(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function rL(t){let{motionValue:e,name:n,repeatDelay:i,repeatType:r,damping:a,type:s,keyframes:o}=t;if(!(e?.owner?.current instanceof HTMLElement))return!1;let{onUpdate:u,transformTemplate:c}=e.owner.getProps();return wD()&&n&&(Uh.has(n)||MD.has(n)&&iL(o))&&(n!=="transform"||!c)&&!u&&!i&&r!=="mirror"&&a!==0&&s!=="inertia"}var CD=40,Bh=class extends Na{constructor({autoplay:e=!0,delay:n=0,type:i="keyframes",repeat:r=0,repeatDelay:a=0,repeatType:s="loop",keyframes:o,name:l,motionValue:u,element:c,...f}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=Dt.now();let d={autoplay:e,delay:n,type:i,repeat:r,repeatDelay:a,repeatType:s,name:l,motionValue:u,element:c,...f},p=c?.KeyframeResolver||ka;this.keyframeResolver=new p(o,(m,v,g)=>this.onKeyframesResolved(m,v,d,!g),l,u,c),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,n,i,r){this.keyframeResolver=void 0;let{name:a,type:s,velocity:o,delay:l,isHandoff:u,onUpdate:c}=i;this.resolvedAt=Dt.now();let f=!0;nL(e,a,s,o)||(f=!1,(Nn.instantAnimations||!l)&&c?.(Fa(e,i,n)),e[0]=e[e.length-1],lc(i),i.repeat=0);let p={startTime:r?this.resolvedAt?this.resolvedAt-this.createdAt>CD?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...i,keyframes:e},m=f&&!u&&rL(p),v=p.motionValue?.owner?.current,g;if(m)try{g=new kh({...p,element:v})}catch{g=new Wi(p)}else g=new Wi(p);g.finished.then(()=>{this.notifyFinished()}).catch(dt),this.pendingTimeline&&(this.stopTimeline=g.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=g}get finished(){return this._animation?this.animation.finished:this._finished}then(e,n){return this.finished.finally(e).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),$T()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};function Oh(t,e,n,i=0,r=1){let a=Array.from(t).sort((u,c)=>u.sortNodePosition(c)).indexOf(e),s=t.size,o=(s-1)*i;return typeof n=="function"?n(a,s):r===1?a*i:o-a*i}var TD=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function LD(t){let e=TD.exec(t);if(!e)return[,];let[,n,i,r]=e;return[`--${n??i}`,r]}var AD=4;function Yy(t,e,n=1){Fn(n<=AD,`Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`,"max-css-var-depth");let[i,r]=LD(t);if(!i)return;let a=window.getComputedStyle(e).getPropertyValue(i);if(a){let s=a.trim();return Hu(s)?parseFloat(s):s}return zo(r)?Yy(r,e,n+1):r}var ID={type:"spring",stiffness:500,damping:25,restSpeed:10},bD=t=>({type:"spring",stiffness:550,damping:t===0?2*Math.sqrt(550):30,restSpeed:10}),ED={type:"keyframes",duration:.8},PD={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},aL=(t,{keyframes:e})=>e.length>2?ED:Mi.has(t)?t.startsWith("scale")?bD(e[1]):ID:PD;function Ds(t,e){if(t?.inherit&&e){let{inherit:n,...i}=t;return{...e,...i}}return t}function Ko(t,e){let n=t?.[e]??t?.default??t;return n!==t?Ds(n,t):n}var RD=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function sL(t){for(let e in t)if(!RD.has(e))return!0;return!1}var Fs=(t,e,n,i={},r,a)=>s=>{let o=Ko(i,t)||{},l=o.delay||i.delay||0,{elapsed:u=0}=i;u=u-Ht(l);let c={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:e.getVelocity(),...o,delay:-u,onUpdate:d=>{e.set(d),o.onUpdate&&o.onUpdate(d)},onComplete:()=>{s(),o.onComplete&&o.onComplete()},name:t,motionValue:e,element:a?void 0:r};sL(o)||Object.assign(c,aL(t,c)),c.duration&&(c.duration=Ht(c.duration)),c.repeatDelay&&(c.repeatDelay=Ht(c.repeatDelay)),c.from!==void 0&&(c.keyframes[0]=c.from);let f=!1;if((c.type===!1||c.duration===0&&!c.repeatDelay)&&(lc(c),c.delay===0&&(f=!0)),(Nn.instantAnimations||Nn.skipAnimations||r?.shouldSkipAnimations)&&(f=!0,lc(c),c.delay=0),c.allowFlatten=!o.type&&!o.ease,f&&!a&&e.get()!==void 0){let d=Fa(c.keyframes,o);if(d!==void 0){be.update(()=>{c.onUpdate(d),c.onComplete()});return}}return o.isSync?new Wi(c):new Bh(c)};function oL(t){let e=[{},{}];return t?.values.forEach((n,i)=>{e[0][i]=n.get(),e[1][i]=n.getVelocity()}),e}function Ns(t,e,n,i){if(typeof e=="function"){let[r,a]=oL(i);e=e(n!==void 0?n:t.custom,r,a)}if(typeof e=="string"&&(e=t.variants&&t.variants[e]),typeof e=="function"){let[r,a]=oL(i);e=e(n!==void 0?n:t.custom,r,a)}return e}function ni(t,e,n){let i=t.getProps();return Ns(i,e,n!==void 0?n:i.custom,t)}var Vh=new Set(["width","height","top","left","right","bottom",...dr]);var lL=30,DD=t=>!isNaN(parseFloat(t)),ks={current:void 0},zh=class{constructor(e,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{let r=Dt.now();if(this.updatedAt!==r&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let a of this.dependents)a.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=n.owner}setCurrent(e){this.current=e,this.updatedAt=Dt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=DD(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,n){this.events[e]||(this.events[e]=new zr);let i=this.events[e].add(n);return e==="change"?()=>{i(),be.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,n){this.passiveEffect=e,this.stopPassiveEffect=n}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,n,i){this.set(n),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,n=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return ks.current&&ks.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=Dt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>lL)return 0;let n=Math.min(this.updatedAt-this.prevUpdatedAt,lL);return Ls(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(e){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=e(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function en(t,e){return new zh(t,e)}var uc=t=>Array.isArray(t);function FD(t,e,n){t.hasValue(e)?t.getValue(e).set(n):t.addValue(e,en(n))}function ND(t){return uc(t)?t[t.length-1]||0:t}function uL(t,e){let n=ni(t,e),{transitionEnd:i={},transition:r={},...a}=n||{};a={...a,...i};for(let s in a){let o=ND(a[s]);FD(t,s,o)}}var at=t=>!!(t&&t.getVelocity);function cL(t){return!!(at(t)&&t.add)}function $o(t,e){let n=t.getValue("willChange");if(cL(n))return n.add(e);if(!n&&Nn.WillChange){let i=new Nn.WillChange("auto");t.addValue("willChange",i),i.add(e)}}function jo(t){return t.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var dL="framerAppearId",cc="data-"+jo(dL);function Hh(t){return t.props[cc]}function kD({protectedKeys:t,needsAnimating:e},n){let i=t.hasOwnProperty(n)&&e[n]!==!0;return e[n]=!1,i}function Gh(t,e,{delay:n=0,transitionOverride:i,type:r}={}){let{transition:a,transitionEnd:s,...o}=e,l=t.getDefaultTransition();a=a?Ds(a,l):l;let u=a?.reduceMotion;i&&(a=i);let c=[],f=r&&t.animationState&&t.animationState.getState()[r];for(let d in o){let p=t.getValue(d,t.latestValues[d]??null),m=o[d];if(m===void 0||f&&kD(f,d))continue;let v={delay:n,...Ko(a||{},d)},g=p.get();if(g!==void 0&&!p.isAnimating()&&!Array.isArray(m)&&m===g&&!v.velocity){be.update(()=>p.set(m));continue}let h=!1;if(window.MotionHandoffAnimation){let _=Hh(t);if(_){let L=window.MotionHandoffAnimation(_,d,be);L!==null&&(v.startTime=L,h=!0)}}$o(t,d);let x=u??t.shouldReduceMotion;p.start(Fs(d,p,m,x&&Vh.has(d)?{type:!1}:v,t,h));let S=p.animation;S&&c.push(S)}if(s){let d=()=>be.update(()=>{s&&uL(t,s)});c.length?Promise.all(c).then(d):d()}return c}function Wh(t,e,n={}){let i=ni(t,e,n.type==="exit"?t.presenceContext?.custom:void 0),{transition:r=t.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(r=n.transitionOverride);let a=i?()=>Promise.all(Gh(t,i,n)):()=>Promise.resolve(),s=t.variantChildren&&t.variantChildren.size?(l=0)=>{let{delayChildren:u=0,staggerChildren:c,staggerDirection:f}=r;return UD(t,e,l,u,c,f,n)}:()=>Promise.resolve(),{when:o}=r;if(o){let[l,u]=o==="beforeChildren"?[a,s]:[s,a];return l().then(()=>u())}else return Promise.all([a(),s(n.delay)])}function UD(t,e,n=0,i=0,r=0,a=1,s){let o=[];for(let l of t.variantChildren)l.notify("AnimationStart",e),o.push(Wh(l,e,{...s,delay:n+(typeof i=="function"?0:i)+Oh(t.variantChildren,l,i,r,a)}).then(()=>l.notify("AnimationComplete",e)));return Promise.all(o)}function fL(t,e,n={}){t.notify("AnimationStart",e);let i;if(Array.isArray(e)){let r=e.map(a=>Wh(t,a,n));i=Promise.all(r)}else if(typeof e=="string")i=Wh(t,e,n);else{let r=typeof e=="function"?ni(t,e,n.custom):e;i=Promise.all(Gh(t,r,n))}return i.then(()=>{t.notify("AnimationComplete",e)})}var hL={test:t=>t==="auto",parse:t=>t};var qh=t=>e=>e.test(t);var Ky=[ur,ve,Mn,Gi,Ey,by,hL],$y=t=>Ky.find(qh(t));function pL(t){return typeof t=="number"?t===0:t!==null?t==="none"||t==="0"||Wu(t):!0}var BD=new Set(["brightness","contrast","saturate","opacity"]);function OD(t){let[e,n]=t.slice(0,-1).split("(");if(e==="drop-shadow")return t;let[i]=n.match(Ho)||[];if(!i)return t;let r=n.replace(i,""),a=BD.has(e)?1:0;return i!==n&&(a*=100),e+"("+a+r+")"}var VD=/\b([a-z-]*)\(.*?\)/gu,dc={...Qt,getAnimatableNone:t=>{let e=t.match(VD);return e?e.map(OD).join(" "):t}};var fc={...Qt,getAnimatableNone:t=>{let e=Qt.parse(t);return Qt.createTransformer(t)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}};var jy={...ur,transform:Math.round};var mL={rotate:Gi,rotateX:Gi,rotateY:Gi,rotateZ:Gi,scale:tc,scaleX:tc,scaleY:tc,scaleZ:tc,skew:Gi,skewX:Gi,skewY:Gi,distance:ve,translateX:ve,translateY:ve,translateZ:ve,x:ve,y:ve,z:ve,perspective:ve,transformPerspective:ve,opacity:Hr,originX:Ch,originY:Ch,originZ:ve};var Zo={borderWidth:ve,borderTopWidth:ve,borderRightWidth:ve,borderBottomWidth:ve,borderLeftWidth:ve,borderRadius:ve,borderTopLeftRadius:ve,borderTopRightRadius:ve,borderBottomRightRadius:ve,borderBottomLeftRadius:ve,width:ve,maxWidth:ve,height:ve,maxHeight:ve,top:ve,right:ve,bottom:ve,left:ve,inset:ve,insetBlock:ve,insetBlockStart:ve,insetBlockEnd:ve,insetInline:ve,insetInlineStart:ve,insetInlineEnd:ve,padding:ve,paddingTop:ve,paddingRight:ve,paddingBottom:ve,paddingLeft:ve,paddingBlock:ve,paddingBlockStart:ve,paddingBlockEnd:ve,paddingInline:ve,paddingInlineStart:ve,paddingInlineEnd:ve,margin:ve,marginTop:ve,marginRight:ve,marginBottom:ve,marginLeft:ve,marginBlock:ve,marginBlockStart:ve,marginBlockEnd:ve,marginInline:ve,marginInlineStart:ve,marginInlineEnd:ve,fontSize:ve,backgroundPositionX:ve,backgroundPositionY:ve,...mL,zIndex:jy,fillOpacity:Hr,strokeOpacity:Hr,numOctaves:jy};var zD={...Zo,color:At,backgroundColor:At,outlineColor:At,fill:At,stroke:At,borderColor:At,borderTopColor:At,borderRightColor:At,borderBottomColor:At,borderLeftColor:At,filter:dc,WebkitFilter:dc,mask:fc,WebkitMask:fc},Xh=t=>zD[t];var HD=new Set([dc,fc]);function Yh(t,e){let n=Xh(t);return HD.has(n)||(n=Qt),n.getAnimatableNone?n.getAnimatableNone(e):void 0}var GD=new Set(["auto","none","0"]);function gL(t,e,n){let i=0,r;for(;i<t.length&&!r;){let a=t[i];typeof a=="string"&&!GD.has(a)&&Da(a).values.length&&(r=t[i]),i++}if(r&&n)for(let a of e)t[a]=Yh(n,r)}var Kh=class extends ka{constructor(e,n,i,r,a){super(e,n,i,r,a,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:n,name:i}=this;if(!n||!n.current)return;super.readKeyframes();for(let c=0;c<e.length;c++){let f=e[c];if(typeof f=="string"&&(f=f.trim(),zo(f))){let d=Yy(f,n.current);d!==void 0&&(e[c]=d),c===e.length-1&&(this.finalKeyframe=f)}}if(this.resolveNoneKeyframes(),!Vh.has(i)||e.length!==2)return;let[r,a]=e,s=$y(r),o=$y(a),l=Ay(r),u=Ay(a);if(l!==u&&Gr[i]){this.needsMeasurement=!0;return}if(s!==o)if(Oy(s)&&Oy(o))for(let c=0;c<e.length;c++){let f=e[c];typeof f=="string"&&(e[c]=parseFloat(f))}else Gr[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:n}=this,i=[];for(let r=0;r<e.length;r++)(e[r]===null||pL(e[r]))&&i.push(r);i.length&&gL(e,i,n)}measureInitialState(){let{element:e,unresolvedKeyframes:n,name:i}=this;if(!e||!e.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Gr[i](e.measureViewportBox(),window.getComputedStyle(e.current)),n[0]=this.measuredOrigin;let r=n[n.length-1];r!==void 0&&e.getValue(i,r).jump(r,!1)}measureEndState(){let{element:e,name:n,unresolvedKeyframes:i}=this;if(!e||!e.current)return;let r=e.getValue(n);r&&r.jump(this.measuredOrigin,!1);let a=i.length-1,s=i[a];i[a]=Gr[n](e.measureViewportBox(),window.getComputedStyle(e.current)),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.removedTransforms?.length&&this.removedTransforms.forEach(([o,l])=>{e.getValue(o).set(l)}),this.resolveNoneKeyframes()}};function $h(t,e,n){if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let i=document;e&&(i=e.current);let r=n?.[t]??i.querySelectorAll(t);return r?Array.from(r):[]}return Array.from(t).filter(i=>i!=null)}var jh=(t,e)=>e&&typeof t=="number"?e.transform(t):t;function Wr(t){return Gu(t)&&"offsetHeight"in t&&!("ownerSVGElement"in t)}var{schedule:Us,cancel:WD}=Sh(queueMicrotask,!1);var wi={x:!1,y:!1};function Zh(){return wi.x||wi.y}function Zy(t){return t==="x"||t==="y"?wi[t]?null:(wi[t]=!0,()=>{wi[t]=!1}):wi.x||wi.y?null:(wi.x=wi.y=!0,()=>{wi.x=wi.y=!1})}function Jh(t,e){let n=$h(t),i=new AbortController,r={passive:!0,...e,signal:i.signal};return[n,r,()=>i.abort()]}function qD(t){return!(t.pointerType==="touch"||Zh())}function Jy(t,e,n={}){let[i,r,a]=Jh(t,n);return i.forEach(s=>{let o=!1,l=!1,u,c=()=>{s.removeEventListener("pointerleave",m)},f=g=>{u&&(u(g),u=void 0),c()},d=g=>{o=!1,window.removeEventListener("pointerup",d),window.removeEventListener("pointercancel",d),l&&(l=!1,f(g))},p=()=>{o=!0,window.addEventListener("pointerup",d,r),window.addEventListener("pointercancel",d,r)},m=g=>{if(g.pointerType!=="touch"){if(o){l=!0;return}f(g)}},v=g=>{if(!qD(g))return;l=!1;let h=e(s,g);typeof h=="function"&&(u=h,s.addEventListener("pointerleave",m,r))};s.addEventListener("pointerenter",v,r),s.addEventListener("pointerdown",p,r)}),a}var Qy=(t,e)=>e?t===e?!0:Qy(t,e.parentElement):!1;var Bs=t=>t.pointerType==="mouse"?typeof t.button!="number"||t.button<=0:t.isPrimary!==!1;var XD=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function ev(t){return XD.has(t.tagName)||t.isContentEditable===!0}var YD=new Set(["INPUT","SELECT","TEXTAREA"]);function tv(t){return YD.has(t.tagName)||t.isContentEditable===!0}var Jo=new WeakSet;function xL(t){return e=>{e.key==="Enter"&&t(e)}}function nv(t,e){t.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}var yL=(t,e)=>{let n=t.currentTarget;if(!n)return;let i=xL(()=>{if(Jo.has(n))return;nv(n,"down");let r=xL(()=>{nv(n,"up")}),a=()=>nv(n,"cancel");n.addEventListener("keyup",r,e),n.addEventListener("blur",a,e)});n.addEventListener("keydown",i,e),n.addEventListener("blur",()=>n.removeEventListener("keydown",i),e)};function vL(t){return Bs(t)&&!Zh()}var SL=new WeakSet;function iv(t,e,n={}){let[i,r,a]=Jh(t,n),s=o=>{let l=o.currentTarget;if(!vL(o)||SL.has(o))return;Jo.add(l),n.stopPropagation&&SL.add(o);let u=e(l,o),c=(p,m)=>{window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",d),Jo.has(l)&&Jo.delete(l),vL(p)&&typeof u=="function"&&u(p,{success:m})},f=p=>{c(p,l===window||l===document||n.useGlobalTarget||Qy(l,p.target))},d=p=>{c(p,!1)};window.addEventListener("pointerup",f,r),window.addEventListener("pointercancel",d,r)};return i.forEach(o=>{(n.useGlobalTarget?window:o).addEventListener("pointerdown",s,r),Wr(o)&&(o.addEventListener("focus",u=>yL(u,r)),!ev(o)&&!o.hasAttribute("tabindex")&&(o.tabIndex=0))}),a}function Qo(t){return Gu(t)&&"ownerSVGElement"in t}var Qh=new WeakMap,ep,_L=(t,e,n)=>(i,r)=>r&&r[0]?r[0][t+"Size"]:Qo(i)&&"getBBox"in i?i.getBBox()[e]:i[n],KD=_L("inline","width","offsetWidth"),$D=_L("block","height","offsetHeight");function jD({target:t,borderBoxSize:e}){Qh.get(t)?.forEach(n=>{n(t,{get width(){return KD(t,e)},get height(){return $D(t,e)}})})}function ZD(t){t.forEach(jD)}function JD(){typeof ResizeObserver>"u"||(ep=new ResizeObserver(ZD))}function ML(t,e){ep||JD();let n=$h(t);return n.forEach(i=>{let r=Qh.get(i);r||(r=new Set,Qh.set(i,r)),r.add(e),ep?.observe(i)}),()=>{n.forEach(i=>{let r=Qh.get(i);r?.delete(e),r?.size||ep?.unobserve(i)})}}var tp=new Set,el;function QD(){el=()=>{let t={get width(){return window.innerWidth},get height(){return window.innerHeight}};tp.forEach(e=>e(t))},window.addEventListener("resize",el)}function wL(t){return tp.add(t),el||QD(),()=>{tp.delete(t),!tp.size&&typeof el=="function"&&(window.removeEventListener("resize",el),el=void 0)}}function tl(t,e){return typeof t=="function"?wL(t):ML(t,e)}function hc(t,e){let n,i=()=>{let{currentTime:r}=e,s=(r===null?0:r.value)/100;n!==s&&t(s),n=s};return be.preUpdate(i,!0),()=>Gt(i)}function CL(t){return Qo(t)&&t.tagName==="svg"}function rv(...t){let e=!Array.isArray(t[0]),n=e?0:-1,i=t[0+n],r=t[1+n],a=t[2+n],s=t[3+n],o=As(r,a,s);return e?o(i):o}function sv(t,e,n={}){let i=t.get(),r=null,a=i,s,o=typeof i=="string"?i.replace(/[\d.-]/g,""):void 0,l=()=>{r&&(r.stop(),r=null),t.animation=void 0},u=()=>{let f=TL(t.get()),d=TL(a);if(f===d){l();return}let p=r?r.getGeneratorVelocity():t.getVelocity();l(),r=new Wi({keyframes:[f,d],velocity:p,type:"spring",restDelta:.001,restSpeed:.01,...n,onUpdate:s})},c=()=>{u(),t.animation=r??void 0,t.events.animationStart?.notify(),r?.then(()=>{t.animation=void 0,t.events.animationComplete?.notify()})};if(t.attach((f,d)=>{a=f,s=p=>d(av(p,o)),be.postRender(c)},l),at(e)){let f=n.skipInitialAnimation===!0,d=e.on("change",m=>{f?(f=!1,t.jump(av(m,o),!1)):t.set(av(m,o))}),p=t.on("destroy",d);return()=>{d(),p()}}return l}function av(t,e){return e?t+e:t}function TL(t){return typeof t=="number"?t:parseFloat(t)}var e2=[...Ky,At,Qt],LL=t=>e2.find(qh(t));var ov=()=>({translate:0,scale:1,origin:0,originPoint:0}),Ua=()=>({x:ov(),y:ov()}),lv=()=>({min:0,max:0}),It=()=>({x:lv(),y:lv()});var AL=new WeakMap;function qr(t){return t!==null&&typeof t=="object"&&typeof t.start=="function"}function fr(t){return typeof t=="string"||Array.isArray(t)}var np=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],pc=["initial",...np];function Ba(t){return qr(t.animate)||pc.some(e=>fr(t[e]))}function mc(t){return!!(Ba(t)||t.variants)}function IL(t,e,n){for(let i in e){let r=e[i],a=n[i];if(at(r))t.addValue(i,r);else if(at(a))t.addValue(i,en(r,{owner:t}));else if(a!==r)if(t.hasValue(i)){let s=t.getValue(i);s.liveStyle===!0?s.jump(r):s.hasAnimated||s.set(r)}else{let s=t.getStaticValue(i);t.addValue(i,en(s!==void 0?s:r,{owner:t}))}}for(let i in n)e[i]===void 0&&t.removeValue(i);return e}var gc={current:null},ip={current:!1};var t2=typeof window<"u";function bL(){if(ip.current=!0,!!t2)if(window.matchMedia){let t=window.matchMedia("(prefers-reduced-motion)"),e=()=>gc.current=t.matches;t.addEventListener("change",e),e()}else gc.current=!1}var EL=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],rp={};function yc(t){rp=t}function uv(){return rp}var xc=class{scrapeMotionValuesFromProps(e,n,i){return{}}constructor({parent:e,props:n,presenceContext:i,reducedMotionConfig:r,skipAnimations:a,blockInitialAnimation:s,visualState:o},l={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=ka,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let p=Dt.now();this.renderScheduledAt<p&&(this.renderScheduledAt=p,be.render(this.render,!1,!0))};let{latestValues:u,renderState:c}=o;this.latestValues=u,this.baseTarget={...u},this.initialValues=n.initial?{...u}:{},this.renderState=c,this.parent=e,this.props=n,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=a,this.options=l,this.blockInitialAnimation=!!s,this.isControllingVariants=Ba(n),this.isVariantNode=mc(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:f,...d}=this.scrapeMotionValuesFromProps(n,{},this);for(let p in d){let m=d[p];u[p]!==void 0&&at(m)&&m.set(u[p])}}mount(e){if(this.hasBeenMounted)for(let n in this.initialValues)this.values.get(n)?.jump(this.initialValues[n]),this.latestValues[n]=this.initialValues[n];this.current=e,AL.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((n,i)=>this.bindToMotionValue(i,n)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(ip.current||bL(),this.shouldReduceMotion=gc.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),Gt(this.notifyUpdate),Gt(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let n=this.features[e];n&&(n.unmount(),n.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,n){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),n.accelerate&&Uh.has(e)&&this.current instanceof HTMLElement){let{factory:s,keyframes:o,times:l,ease:u,duration:c}=n.accelerate,f=new Yo({element:this.current,name:e,keyframes:o,times:l,ease:u,duration:Ht(c)}),d=s(f);this.valueSubscriptions.set(e,()=>{d(),f.cancel()});return}let i=Mi.has(e);i&&this.onBindTransform&&this.onBindTransform();let r=n.on("change",s=>{this.latestValues[e]=s,this.props.onUpdate&&be.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),a;typeof window<"u"&&window.MotionCheckAppearSync&&(a=window.MotionCheckAppearSync(this,e,n)),this.valueSubscriptions.set(e,()=>{r(),a&&a(),n.owner&&n.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in rp){let n=rp[e];if(!n)continue;let{isEnabled:i,Feature:r}=n;if(!this.features[e]&&r&&i(this.props)&&(this.features[e]=new r(this)),this.features[e]){let a=this.features[e];a.isMounted?a.update():(a.mount(),a.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):It()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,n){this.latestValues[e]=n}update(e,n){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let i=0;i<EL.length;i++){let r=EL[i];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);let a="on"+r,s=e[a];s&&(this.propEventSubscriptions[r]=this.on(r,s))}this.prevMotionValues=IL(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(e),()=>n.variantChildren.delete(e)}addValue(e,n){let i=this.values.get(e);n!==i&&(i&&this.removeValue(e),this.bindToMotionValue(e,n),this.values.set(e,n),this.latestValues[e]=n.get())}removeValue(e){this.values.delete(e);let n=this.valueSubscriptions.get(e);n&&(n(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,n){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return i===void 0&&n!==void 0&&(i=en(n===null?void 0:n,{owner:this}),this.addValue(e,i)),i}readValue(e,n){let i=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return i!=null&&(typeof i=="string"&&(Hu(i)||Wu(i))?i=parseFloat(i):!LL(i)&&Qt.test(n)&&(i=Yh(e,n)),this.setBaseTarget(e,at(i)?i.get():i)),at(i)?i.get():i}setBaseTarget(e,n){this.baseTarget[e]=n}getBaseTarget(e){let{initial:n}=this.props,i;if(typeof n=="string"||typeof n=="object"){let a=Ns(this.props,n,this.presenceContext?.custom);a&&(i=a[e])}if(n&&i!==void 0)return i;let r=this.getBaseTargetFromProps(this.props,e);return r!==void 0&&!at(r)?r:this.initialValues[e]!==void 0&&i===void 0?void 0:this.baseTarget[e]}on(e,n){return this.events[e]||(this.events[e]=new zr),this.events[e].add(n)}notify(e,...n){this.events[e]&&this.events[e].notify(...n)}scheduleRenderMicrotask(){Us.render(this.render)}};var nl=class extends xc{constructor(){super(...arguments),this.KeyframeResolver=Kh}sortInstanceNodePosition(e,n){return e.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(e,n){let i=e.style;return i?i[n]:void 0}removeValueFromRenderState(e,{vars:n,style:i}){delete n[e],delete i[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;at(e)&&(this.childSubscription=e.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}};var tn=class{constructor(e){this.isMounted=!1,this.node=e}update(){}};function vc({top:t,left:e,right:n,bottom:i}){return{x:{min:e,max:n},y:{min:t,max:i}}}function cv({x:t,y:e}){return{top:e.min,right:t.max,bottom:e.max,left:t.min}}function dv(t,e){if(!e)return t;let n=e({x:t.left,y:t.top}),i=e({x:t.right,y:t.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}function fv(t){return t===void 0||t===1}function ap({scale:t,scaleX:e,scaleY:n}){return!fv(t)||!fv(e)||!fv(n)}function Xr(t){return ap(t)||hv(t)||t.z||t.rotate||t.rotateX||t.rotateY||t.skewX||t.skewY}function hv(t){return PL(t.x)||PL(t.y)}function PL(t){return t&&t!=="0%"}function Sc(t,e,n){let i=t-n,r=e*i;return n+r}function RL(t,e,n,i,r){return r!==void 0&&(t=Sc(t,r,i)),Sc(t,n,i)+e}function pv(t,e=0,n=1,i,r){t.min=RL(t.min,e,n,i,r),t.max=RL(t.max,e,n,i,r)}function mv(t,{x:e,y:n}){pv(t.x,e.translate,e.scale,e.originPoint),pv(t.y,n.translate,n.scale,n.originPoint)}var DL=.999999999999,FL=1.0000000000001;function UL(t,e,n,i=!1){let r=n.length;if(!r)return;e.x=e.y=1;let a,s;for(let o=0;o<r;o++){a=n[o],s=a.projectionDelta;let{visualElement:l}=a.options;l&&l.props.style&&l.props.style.display==="contents"||(i&&a.options.layoutScroll&&a.scroll&&a!==a.root&&(Ci(t.x,-a.scroll.offset.x),Ci(t.y,-a.scroll.offset.y)),s&&(e.x*=s.x.scale,e.y*=s.y.scale,mv(t,s)),i&&Xr(a.latestValues)&&_c(t,a.latestValues,a.layout?.layoutBox))}e.x<FL&&e.x>DL&&(e.x=1),e.y<FL&&e.y>DL&&(e.y=1)}function Ci(t,e){t.min+=e,t.max+=e}function NL(t,e,n,i,r=.5){let a=$e(t.min,t.max,r);pv(t,e,n,a,i)}function kL(t,e){return typeof t=="string"?parseFloat(t)/100*(e.max-e.min):t}function _c(t,e,n){let i=n??t;NL(t.x,kL(e.x,i.x),e.scaleX,e.scale,e.originX),NL(t.y,kL(e.y,i.y),e.scaleY,e.scale,e.originY)}function sp(t,e){return vc(dv(t.getBoundingClientRect(),e))}function gv(t,e,n){let i=sp(t,n),{scroll:r}=e;return r&&(Ci(i.x,r.offset.x),Ci(i.y,r.offset.y)),i}var n2={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},i2=dr.length;function BL(t,e,n){let i="",r=!0;for(let a=0;a<i2;a++){let s=dr[a],o=t[s];if(o===void 0)continue;let l=!0;if(typeof o=="number")l=o===(s.startsWith("scale")?1:0);else{let u=parseFloat(o);l=s.startsWith("scale")?u===1:u===0}if(!l||n){let u=jh(o,Zo[s]);if(!l){r=!1;let c=n2[s]||s;i+=`${c}(${u}) `}n&&(e[s]=u)}}return i=i.trim(),n?i=n(e,r?"":i):r&&(i="none"),i}function Os(t,e,n){let{style:i,vars:r,transformOrigin:a}=t,s=!1,o=!1;for(let l in e){let u=e[l];if(Mi.has(l)){s=!0;continue}else if(Mh(l)){r[l]=u;continue}else{let c=jh(u,Zo[l]);l.startsWith("origin")?(o=!0,a[l]=c):i[l]=c}}if(e.transform||(s||n?i.transform=BL(e,t.transform,n):i.transform&&(i.transform="none")),o){let{originX:l="50%",originY:u="50%",originZ:c=0}=a;i.transformOrigin=`${l} ${u} ${c}`}}function op(t,{style:e,vars:n},i,r){let a=t.style,s;for(s in e)a[s]=e[s];r?.applyProjectionStyles(a,i);for(s in n)a.setProperty(s,n[s])}function OL(t,e){return e.max===e.min?0:t/(e.max-e.min)*100}var il={correct:(t,e)=>{if(!e.target)return t;if(typeof t=="string")if(ve.test(t))t=parseFloat(t);else return t;let n=OL(t,e.target.x),i=OL(t,e.target.y);return`${n}% ${i}%`}};var VL={correct:(t,{treeScale:e,projectionDelta:n})=>{let i=t,r=Qt.parse(t);if(r.length>5)return i;let a=Qt.createTransformer(t),s=typeof r[0]!="number"?1:0,o=n.x.scale*e.x,l=n.y.scale*e.y;r[0+s]/=o,r[1+s]/=l;let u=$e(o,l,.5);return typeof r[2+s]=="number"&&(r[2+s]/=u),typeof r[3+s]=="number"&&(r[3+s]/=u),a(r)}};var Mc={borderRadius:{...il,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:il,borderTopRightRadius:il,borderBottomLeftRadius:il,borderBottomRightRadius:il,boxShadow:VL};function wc(t,{layout:e,layoutId:n}){return Mi.has(t)||t.startsWith("origin")||(e||n!==void 0)&&(!!Mc[t]||t==="opacity")}function Vs(t,e,n){let i=t.style,r=e?.style,a={};if(!i)return a;for(let s in i)(at(i[s])||r&&at(r[s])||wc(s,t)||n?.getValue(s)?.liveStyle!==void 0)&&(a[s]=i[s]);return a}function r2(t){return window.getComputedStyle(t)}var Cc=class extends nl{constructor(){super(...arguments),this.type="html",this.renderInstance=op}readValueFromInstance(e,n){if(Mi.has(n))return this.projection?.isProjecting?Ph(n):qT(e,n);{let i=r2(e),r=(Mh(n)?i.getPropertyValue(n):i[n])||0;return typeof r=="string"?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:n}){return sp(e,n)}build(e,n,i){Os(e,n,i.transformTemplate)}scrapeMotionValuesFromProps(e,n,i){return Vs(e,n,i)}};var a2={offset:"stroke-dashoffset",array:"stroke-dasharray"},s2={offset:"strokeDashoffset",array:"strokeDasharray"};function zL(t,e,n=1,i=0,r=!0){t.pathLength=1;let a=r?a2:s2;t[a.offset]=`${-i}`,t[a.array]=`${e} ${n}`}var o2=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Tc(t,{attrX:e,attrY:n,attrScale:i,pathLength:r,pathSpacing:a=1,pathOffset:s=0,...o},l,u,c){if(Os(t,o,u),l){t.style.viewBox&&(t.attrs.viewBox=t.style.viewBox);return}t.attrs=t.style,t.style={};let{attrs:f,style:d}=t;f.transform&&(d.transform=f.transform,delete f.transform),(d.transform||f.transformOrigin)&&(d.transformOrigin=f.transformOrigin??"50% 50%",delete f.transformOrigin),d.transform&&(d.transformBox=c?.transformBox??"fill-box",delete f.transformBox);for(let p of o2)f[p]!==void 0&&(d[p]=f[p],delete f[p]);e!==void 0&&(f.x=e),n!==void 0&&(f.y=n),i!==void 0&&(f.scale=i),r!==void 0&&zL(f,r,a,s,!1)}var lp=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);var Lc=t=>typeof t=="string"&&t.toLowerCase()==="svg";function HL(t,e,n,i){op(t,e,void 0,i);for(let r in e.attrs)t.setAttribute(lp.has(r)?r:jo(r),e.attrs[r])}function Ac(t,e,n){let i=Vs(t,e,n);for(let r in t)if(at(t[r])||at(e[r])){let a=dr.indexOf(r)!==-1?"attr"+r.charAt(0).toUpperCase()+r.substring(1):r;i[a]=t[r]}return i}var Ic=class extends nl{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=It}getBaseTargetFromProps(e,n){return e[n]}readValueFromInstance(e,n){if(Mi.has(n)){let i=Xh(n);return i&&i.default||0}return n=lp.has(n)?n:jo(n),e.getAttribute(n)}scrapeMotionValuesFromProps(e,n,i){return Ac(e,n,i)}build(e,n,i){Tc(e,n,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(e,n,i,r){HL(e,n,i,r)}mount(e){this.isSVGTag=Lc(e.tagName),super.mount(e)}};var l2=pc.length;function xv(t){if(!t)return;if(!t.isControllingVariants){let n=t.parent?xv(t.parent)||{}:{};return t.props.initial!==void 0&&(n.initial=t.props.initial),n}let e={};for(let n=0;n<l2;n++){let i=pc[n],r=t.props[i];(fr(r)||r===!1)&&(e[i]=r)}return e}function yv(t,e){if(!Array.isArray(e))return!1;let n=e.length;if(n!==t.length)return!1;for(let i=0;i<n;i++)if(e[i]!==t[i])return!1;return!0}var u2=[...np].reverse(),c2=np.length;function d2(t){return e=>Promise.all(e.map(({animation:n,options:i})=>fL(t,n,i)))}function vv(t){let e=d2(t),n=GL(),i=!0,r=!1,a=u=>(c,f)=>{let d=ni(t,f,u==="exit"?t.presenceContext?.custom:void 0);if(d){let{transition:p,transitionEnd:m,...v}=d;c={...c,...v,...m}}return c};function s(u){e=u(t)}function o(u){let{props:c}=t,f=xv(t.parent)||{},d=[],p=new Set,m={},v=1/0;for(let h=0;h<c2;h++){let x=u2[h],S=n[x],_=c[x]!==void 0?c[x]:f[x],L=fr(_),C=x===u?S.isActive:null;C===!1&&(v=h);let y=_===f[x]&&_!==c[x]&&L;if(y&&(i||r)&&t.manuallyAnimateOnMount&&(y=!1),S.protectedKeys={...m},!S.isActive&&C===null||!_&&!S.prevProp||qr(_)||typeof _=="boolean")continue;if(x==="exit"&&S.isActive&&C!==!0){S.prevResolvedValues&&(m={...m,...S.prevResolvedValues});continue}let M=WL(S.prevProp,_),E=M||x===u&&S.isActive&&!y&&L||h>v&&L,I=!1,R=Array.isArray(_)?_:[_],k=R.reduce(a(x),{});C===!1&&(k={});let{prevResolvedValues:F={}}=S,U={...F,...k},W=Y=>{E=!0,p.has(Y)&&(I=!0,p.delete(Y)),S.needsAnimating[Y]=!0;let q=t.getValue(Y);q&&(q.liveStyle=!1)};for(let Y in U){let q=k[Y],Q=F[Y];if(m.hasOwnProperty(Y))continue;let oe=!1;uc(q)&&uc(Q)?oe=!yv(q,Q):oe=q!==Q,oe?q!=null?W(Y):p.add(Y):q!==void 0&&p.has(Y)?W(Y):S.protectedKeys[Y]=!0}S.prevProp=_,S.prevResolvedValues=k,S.isActive&&(m={...m,...k}),(i||r)&&t.blockInitialAnimation&&(E=!1);let B=y&&M;E&&(!B||I)&&d.push(...R.map(Y=>{let q={type:x};if(typeof Y=="string"&&(i||r)&&!B&&t.manuallyAnimateOnMount&&t.parent){let{parent:Q}=t,oe=ni(Q,Y);if(Q.enteringChildren&&oe){let{delayChildren:Se}=oe.transition||{};q.delay=Oh(Q.enteringChildren,t,Se)}}return{animation:Y,options:q}}))}if(p.size){let h={};if(typeof c.initial!="boolean"){let x=ni(t,Array.isArray(c.initial)?c.initial[0]:c.initial);x&&x.transition&&(h.transition=x.transition)}p.forEach(x=>{let S=t.getBaseTarget(x),_=t.getValue(x);_&&(_.liveStyle=!0),h[x]=S??null}),d.push({animation:h})}let g=!!d.length;return i&&(c.initial===!1||c.initial===c.animate)&&!t.manuallyAnimateOnMount&&(g=!1),i=!1,r=!1,g?e(d):Promise.resolve()}function l(u,c){if(n[u].isActive===c)return Promise.resolve();t.variantChildren?.forEach(d=>d.animationState?.setActive(u,c)),n[u].isActive=c;let f=o(u);for(let d in n)n[d].protectedKeys={};return f}return{animateChanges:o,setActive:l,setAnimateFunction:s,getState:()=>n,reset:()=>{n=GL(),r=!0}}}function WL(t,e){return typeof e=="string"?e!==t:Array.isArray(e)?!yv(e,t):!1}function zs(t=!1){return{isActive:t,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function GL(){return{animate:zs(!0),whileInView:zs(),whileHover:zs(),whileTap:zs(),whileDrag:zs(),whileFocus:zs(),exit:zs()}}function up(t,e){t.min=e.min,t.max=e.max}function Ti(t,e){up(t.x,e.x),up(t.y,e.y)}function Sv(t,e){t.translate=e.translate,t.scale=e.scale,t.originPoint=e.originPoint,t.origin=e.origin}var qL=1e-4,f2=1-qL,h2=1+qL,XL=.01,p2=0-XL,m2=0+XL;function Yt(t){return t.max-t.min}function Cv(t,e,n){return Math.abs(t-e)<=n}function _v(t,e,n,i=.5){t.origin=i,t.originPoint=$e(e.min,e.max,t.origin),t.scale=Yt(n)/Yt(e),t.translate=$e(n.min,n.max,t.origin)-t.originPoint,(t.scale>=f2&&t.scale<=h2||isNaN(t.scale))&&(t.scale=1),(t.translate>=p2&&t.translate<=m2||isNaN(t.translate))&&(t.translate=0)}function Hs(t,e,n,i){_v(t.x,e.x,n.x,i?i.originX:void 0),_v(t.y,e.y,n.y,i?i.originY:void 0)}function Mv(t,e,n,i=0){let r=i?$e(n.min,n.max,i):n.min;t.min=r+e.min,t.max=t.min+Yt(e)}function Tv(t,e,n,i){Mv(t.x,e.x,n.x,i?.x),Mv(t.y,e.y,n.y,i?.y)}function wv(t,e,n,i=0){let r=i?$e(n.min,n.max,i):n.min;t.min=e.min-r,t.max=t.min+Yt(e)}function rl(t,e,n,i){wv(t.x,e.x,n.x,i?.x),wv(t.y,e.y,n.y,i?.y)}function YL(t,e,n,i,r){return t-=e,t=Sc(t,1/n,i),r!==void 0&&(t=Sc(t,1/r,i)),t}function g2(t,e=0,n=1,i=.5,r,a=t,s=t){if(Mn.test(e)&&(e=parseFloat(e),e=$e(s.min,s.max,e/100)-s.min),typeof e!="number")return;let o=$e(a.min,a.max,i);t===a&&(o-=e),t.min=YL(t.min,e,n,o,r),t.max=YL(t.max,e,n,o,r)}function KL(t,e,[n,i,r],a,s){g2(t,e[n],e[i],e[r],e.scale,a,s)}var x2=["x","scaleX","originX"],y2=["y","scaleY","originY"];function Lv(t,e,n,i){KL(t.x,e,x2,n?n.x:void 0,i?i.x:void 0),KL(t.y,e,y2,n?n.y:void 0,i?i.y:void 0)}function $L(t){return t.translate===0&&t.scale===1}function Av(t){return $L(t.x)&&$L(t.y)}function jL(t,e){return t.min===e.min&&t.max===e.max}function JL(t,e){return jL(t.x,e.x)&&jL(t.y,e.y)}function ZL(t,e){return Math.round(t.min)===Math.round(e.min)&&Math.round(t.max)===Math.round(e.max)}function Iv(t,e){return ZL(t.x,e.x)&&ZL(t.y,e.y)}function bv(t){return Yt(t.x)/Yt(t.y)}function Ev(t,e){return t.translate===e.translate&&t.scale===e.scale&&t.originPoint===e.originPoint}function ii(t){return[t("x"),t("y")]}function QL(t,e,n){let i="",r=t.x.translate/e.x,a=t.y.translate/e.y,s=n?.z||0;if((r||a||s)&&(i=`translate3d(${r}px, ${a}px, ${s}px) `),(e.x!==1||e.y!==1)&&(i+=`scale(${1/e.x}, ${1/e.y}) `),n){let{transformPerspective:u,rotate:c,rotateX:f,rotateY:d,skewX:p,skewY:m}=n;u&&(i=`perspective(${u}px) ${i}`),c&&(i+=`rotate(${c}deg) `),f&&(i+=`rotateX(${f}deg) `),d&&(i+=`rotateY(${d}deg) `),p&&(i+=`skewX(${p}deg) `),m&&(i+=`skewY(${m}deg) `)}let o=t.x.scale*e.x,l=t.y.scale*e.y;return(o!==1||l!==1)&&(i+=`scale(${o}, ${l})`),i||"none"}var i1=["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"],v2=i1.length,e1=t=>typeof t=="string"?parseFloat(t):t,t1=t=>typeof t=="number"||ve.test(t);function r1(t,e,n,i,r,a){r?(t.opacity=$e(0,n.opacity??1,S2(i)),t.opacityExit=$e(e.opacity??1,0,_2(i))):a&&(t.opacity=$e(e.opacity??1,n.opacity??1,i));for(let s=0;s<v2;s++){let o=i1[s],l=n1(e,o),u=n1(n,o);if(l===void 0&&u===void 0)continue;l||(l=0),u||(u=0),l===0||u===0||t1(l)===t1(u)?(t[o]=Math.max($e(e1(l),e1(u),i),0),(Mn.test(u)||Mn.test(l))&&(t[o]+="%")):t[o]=u}(e.rotate||n.rotate)&&(t.rotate=$e(e.rotate||0,n.rotate||0,i))}function n1(t,e){return t[e]!==void 0?t[e]:t.borderRadius}var S2=a1(0,.5,$u),_2=a1(.5,.95,dt);function a1(t,e,n){return i=>i<t?0:i>e?1:n(_i(t,e,i))}function s1(t,e,n){let i=at(t)?t:en(t);return i.start(Fs("",i,e,n)),i.animation}function hr(t,e,n,i={passive:!0}){return t.addEventListener(e,n,i),()=>t.removeEventListener(e,n)}var o1=(t,e)=>t.depth-e.depth;var cp=class{constructor(){this.children=[],this.isDirty=!1}add(e){Ts(this.children,e),this.isDirty=!0}remove(e){ba(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(o1),this.isDirty=!1,this.children.forEach(e)}};function l1(t,e){let n=Dt.now(),i=({timestamp:r})=>{let a=r-n;a>=e&&(Gt(i),t(a-e))};return be.setup(i,!0),()=>Gt(i)}function Gs(t){return at(t)?t.get():t}var dp=class{constructor(){this.members=[]}add(e){Ts(this.members,e);for(let n=this.members.length-1;n>=0;n--){let i=this.members[n];if(i===e||i===this.lead||i===this.prevLead)continue;let r=i.instance;(!r||r.isConnected===!1)&&!i.snapshot&&(ba(this.members,i),i.unmount())}e.scheduleRender()}remove(e){if(ba(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(e){for(let n=this.members.indexOf(e)-1;n>=0;n--){let i=this.members[n];if(i.isPresent!==!1&&i.instance?.isConnected!==!1)return this.promote(i),!0}return!1}promote(e,n){let i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.updateSnapshot(),e.scheduleRender();let{layoutDependency:r}=i.options,{layoutDependency:a}=e.options;(r===void 0||r!==a)&&(e.resumeFrom=i,n&&(i.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),e.root?.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{e.options.onExitComplete?.(),e.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}};var Ws={hasAnimatedSinceResize:!0,hasEverUpdated:!1};var qs={nodes:0,calculatedTargetDeltas:0,calculatedProjections:0},Pv=["","X","Y","Z"],M2=1e3,w2=0;function Rv(t,e,n,i){let{latestValues:r}=e;r[t]&&(n[t]=r[t],e.setStaticValue(t,0),i&&(i[t]=0))}function x1(t){if(t.hasCheckedOptimisedAppear=!0,t.root===t)return;let{visualElement:e}=t.options;if(!e)return;let n=Hh(e);if(window.MotionHasOptimisedAnimation(n,"transform")){let{layout:r,layoutId:a}=t.options;window.MotionCancelOptimisedAnimation(n,"transform",be,!(r||a))}let{parent:i}=t;i&&!i.hasCheckedOptimisedAppear&&x1(i)}function fp({attachResizeListener:t,defaultParent:e,measureScroll:n,checkIsScrollRoot:i,resetTransform:r}){return class{constructor(s={},o=e?.()){this.id=w2++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,ti.value&&(qs.nodes=qs.calculatedTargetDeltas=qs.calculatedProjections=0),this.nodes.forEach(L2),this.nodes.forEach(R2),this.nodes.forEach(D2),this.nodes.forEach(A2),ti.addProjectionMetrics&&ti.addProjectionMetrics(qs)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=s,this.root=o?o.root||o:this,this.path=o?[...o.path,o]:[],this.parent=o,this.depth=o?o.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new cp)}addEventListener(s,o){return this.eventHandlers.has(s)||this.eventHandlers.set(s,new zr),this.eventHandlers.get(s).add(o)}notifyListeners(s,...o){let l=this.eventHandlers.get(s);l&&l.notify(...o)}hasListeners(s){return this.eventHandlers.has(s)}mount(s){if(this.instance)return;this.isSVG=Qo(s)&&!CL(s),this.instance=s;let{layoutId:o,layout:l,visualElement:u}=this.options;if(u&&!u.current&&u.mount(s),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(l||o)&&(this.isLayoutDirty=!0),t){let c,f=0,d=()=>this.root.updateBlockedByResize=!1;be.read(()=>{f=window.innerWidth}),t(s,()=>{let p=window.innerWidth;p!==f&&(f=p,this.root.updateBlockedByResize=!0,c&&c(),c=l1(d,250),Ws.hasAnimatedSinceResize&&(Ws.hasAnimatedSinceResize=!1,this.nodes.forEach(d1)))})}o&&this.root.registerSharedNode(o,this),this.options.animate!==!1&&u&&(o||l)&&this.addEventListener("didUpdate",({delta:c,hasLayoutChanged:f,hasRelativeLayoutChanged:d,layout:p})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let m=this.options.transition||u.getDefaultTransition()||B2,{onLayoutAnimationStart:v,onLayoutAnimationComplete:g}=u.getProps(),h=!this.targetLayout||!Iv(this.targetLayout,p),x=!f&&d;if(this.options.layoutRoot||this.resumeFrom||x||f&&(h||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let S={...Ko(m,"layout"),onPlay:v,onComplete:g};(u.shouldReduceMotion||this.options.layoutRoot)&&(S.delay=0,S.type=!1),this.startAnimation(S),this.setAnimationOrigin(c,x)}else f||d1(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=p})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let s=this.getStack();s&&s.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Gt(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(F2),this.animationId++)}getTransformTemplate(){let{visualElement:s}=this.options;return s&&s.getProps().transformTemplate}willUpdate(s=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&x1(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let c=0;c<this.path.length;c++){let f=this.path[c];f.shouldResetTransform=!0,(typeof f.latestValues.x=="string"||typeof f.latestValues.y=="string")&&(f.isLayoutDirty=!0),f.updateScroll("snapshot"),f.options.layoutRoot&&f.willUpdate(!1)}let{layoutId:o,layout:l}=this.options;if(o===void 0&&!l)return;let u=this.getTransformTemplate();this.prevTransformTemplateValue=u?u(this.latestValues,""):void 0,this.updateSnapshot(),s&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){let l=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),l&&this.nodes.forEach(b2),this.nodes.forEach(u1);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(c1);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(E2),this.nodes.forEach(P2),this.nodes.forEach(C2),this.nodes.forEach(T2)):this.nodes.forEach(c1),this.clearAllSnapshots();let o=Dt.now();Lt.delta=zt(0,1e3/60,o-Lt.timestamp),Lt.timestamp=o,Lt.isProcessing=!0,ec.update.process(Lt),ec.preRender.process(Lt),ec.render.process(Lt),Lt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Us.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(I2),this.sharedNodes.forEach(N2)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,be.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){be.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Yt(this.snapshot.measuredBox.x)&&!Yt(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();let s=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=It()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);let{visualElement:o}=this.options;o&&o.notify("LayoutMeasure",this.layout.layoutBox,s?s.layoutBox:void 0)}updateScroll(s="measure"){let o=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===s&&(o=!1),o&&this.instance){let l=i(this.instance);this.scroll={animationId:this.root.animationId,phase:s,isRoot:l,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:l}}}resetTransform(){if(!r)return;let s=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,o=this.projectionDelta&&!Av(this.projectionDelta),l=this.getTransformTemplate(),u=l?l(this.latestValues,""):void 0,c=u!==this.prevTransformTemplateValue;s&&this.instance&&(o||Xr(this.latestValues)||c)&&(r(this.instance,u),this.shouldResetTransform=!1,this.scheduleRender())}measure(s=!0){let o=this.measurePageBox(),l=this.removeElementScroll(o);return s&&(l=this.removeTransform(l)),O2(l),{animationId:this.root.animationId,measuredBox:o,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:s}=this.options;if(!s)return It();let o=s.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(V2))){let{scroll:u}=this.root;u&&(Ci(o.x,u.offset.x),Ci(o.y,u.offset.y))}return o}removeElementScroll(s){let o=It();if(Ti(o,s),this.scroll?.wasRoot)return o;for(let l=0;l<this.path.length;l++){let u=this.path[l],{scroll:c,options:f}=u;u!==this.root&&c&&f.layoutScroll&&(c.wasRoot&&Ti(o,s),Ci(o.x,c.offset.x),Ci(o.y,c.offset.y))}return o}applyTransform(s,o=!1,l){let u=l||It();Ti(u,s);for(let c=0;c<this.path.length;c++){let f=this.path[c];!o&&f.options.layoutScroll&&f.scroll&&f!==f.root&&(Ci(u.x,-f.scroll.offset.x),Ci(u.y,-f.scroll.offset.y)),Xr(f.latestValues)&&_c(u,f.latestValues,f.layout?.layoutBox)}return Xr(this.latestValues)&&_c(u,this.latestValues,this.layout?.layoutBox),u}removeTransform(s){let o=It();Ti(o,s);for(let l=0;l<this.path.length;l++){let u=this.path[l];if(!Xr(u.latestValues))continue;let c;u.instance&&(ap(u.latestValues)&&u.updateSnapshot(),c=It(),Ti(c,u.measurePageBox())),Lv(o,u.latestValues,u.snapshot?.layoutBox,c)}return Xr(this.latestValues)&&Lv(o,this.latestValues),o}setTargetDelta(s){this.targetDelta=s,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(s){this.options={...this.options,...s,crossfade:s.crossfade!==void 0?s.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Lt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(s=!1){let o=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=o.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=o.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=o.isSharedProjectionDirty);let l=!!this.resumingFrom||this!==o;if(!(s||l&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:c,layoutId:f}=this.options;if(!this.layout||!(c||f))return;this.resolvedRelativeTargetAt=Lt.timestamp;let d=this.getClosestProjectingParent();d&&this.linkedParentVersion!==d.layoutVersion&&!d.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&d&&d.layout?this.createRelativeTarget(d,this.layout.layoutBox,d.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=It(),this.targetWithTransforms=It()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),Tv(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Ti(this.target,this.layout.layoutBox),mv(this.target,this.targetDelta)):Ti(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&d&&!!d.resumingFrom==!!this.resumingFrom&&!d.options.layoutScroll&&d.target&&this.animationProgress!==1?this.createRelativeTarget(d,this.target,d.target):this.relativeParent=this.relativeTarget=void 0),ti.value&&qs.calculatedTargetDeltas++)}getClosestProjectingParent(){if(!(!this.parent||ap(this.parent.latestValues)||hv(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(s,o,l){this.relativeParent=s,this.linkedParentVersion=s.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=It(),this.relativeTargetOrigin=It(),rl(this.relativeTargetOrigin,o,l,this.options.layoutAnchor||void 0),Ti(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let s=this.getLead(),o=!!this.resumingFrom||this!==s,l=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(l=!1),o&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(l=!1),this.resolvedRelativeTargetAt===Lt.timestamp&&(l=!1),l)return;let{layout:u,layoutId:c}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(u||c))return;Ti(this.layoutCorrected,this.layout.layoutBox);let f=this.treeScale.x,d=this.treeScale.y;UL(this.layoutCorrected,this.treeScale,this.path,o),s.layout&&!s.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(s.target=s.layout.layoutBox,s.targetWithTransforms=It());let{target:p}=s;if(!p){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Sv(this.prevProjectionDelta.x,this.projectionDelta.x),Sv(this.prevProjectionDelta.y,this.projectionDelta.y)),Hs(this.projectionDelta,this.layoutCorrected,p,this.latestValues),(this.treeScale.x!==f||this.treeScale.y!==d||!Ev(this.projectionDelta.x,this.prevProjectionDelta.x)||!Ev(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",p)),ti.value&&qs.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(s=!0){if(this.options.visualElement?.scheduleRender(),s){let o=this.getStack();o&&o.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Ua(),this.projectionDelta=Ua(),this.projectionDeltaWithTransform=Ua()}setAnimationOrigin(s,o=!1){let l=this.snapshot,u=l?l.latestValues:{},c={...this.latestValues},f=Ua();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!o;let d=It(),p=l?l.source:void 0,m=this.layout?this.layout.source:void 0,v=p!==m,g=this.getStack(),h=!g||g.members.length<=1,x=!!(v&&!h&&this.options.crossfade===!0&&!this.path.some(U2));this.animationProgress=0;let S;this.mixTargetDelta=_=>{let L=_/1e3;f1(f.x,s.x,L),f1(f.y,s.y,L),this.setTargetDelta(f),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(rl(d,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),k2(this.relativeTarget,this.relativeTargetOrigin,d,L),S&&JL(this.relativeTarget,S)&&(this.isProjectionDirty=!1),S||(S=It()),Ti(S,this.relativeTarget)),v&&(this.animationValues=c,r1(c,u,this.latestValues,L,x,h)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=L},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(s){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(Gt(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=be.update(()=>{Ws.hasAnimatedSinceResize=!0,lr.layout++,this.motionValue||(this.motionValue=en(0)),this.motionValue.jump(0,!1),this.currentAnimation=s1(this.motionValue,[0,1e3],{...s,velocity:0,isSync:!0,onUpdate:o=>{this.mixTargetDelta(o),s.onUpdate&&s.onUpdate(o)},onStop:()=>{lr.layout--},onComplete:()=>{lr.layout--,s.onComplete&&s.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let s=this.getStack();s&&s.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(M2),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let s=this.getLead(),{targetWithTransforms:o,target:l,layout:u,latestValues:c}=s;if(!(!o||!l||!u)){if(this!==s&&this.layout&&u&&y1(this.options.animationType,this.layout.layoutBox,u.layoutBox)){l=this.target||It();let f=Yt(this.layout.layoutBox.x);l.x.min=s.target.x.min,l.x.max=l.x.min+f;let d=Yt(this.layout.layoutBox.y);l.y.min=s.target.y.min,l.y.max=l.y.min+d}Ti(o,l),_c(o,c),Hs(this.projectionDeltaWithTransform,this.layoutCorrected,o,c)}}registerSharedNode(s,o){this.sharedNodes.has(s)||this.sharedNodes.set(s,new dp),this.sharedNodes.get(s).add(o);let u=o.options.initialPromotionConfig;o.promote({transition:u?u.transition:void 0,preserveFollowOpacity:u&&u.shouldPreserveFollowOpacity?u.shouldPreserveFollowOpacity(o):void 0})}isLead(){let s=this.getStack();return s?s.lead===this:!0}getLead(){let{layoutId:s}=this.options;return s?this.getStack()?.lead||this:this}getPrevLead(){let{layoutId:s}=this.options;return s?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:s}=this.options;if(s)return this.root.sharedNodes.get(s)}promote({needsReset:s,transition:o,preserveFollowOpacity:l}={}){let u=this.getStack();u&&u.promote(this,l),s&&(this.projectionDelta=void 0,this.needsReset=!0),o&&this.setOptions({transition:o})}relegate(){let s=this.getStack();return s?s.relegate(this):!1}resetSkewAndRotation(){let{visualElement:s}=this.options;if(!s)return;let o=!1,{latestValues:l}=s;if((l.z||l.rotate||l.rotateX||l.rotateY||l.rotateZ||l.skewX||l.skewY)&&(o=!0),!o)return;let u={};l.z&&Rv("z",s,u,this.animationValues);for(let c=0;c<Pv.length;c++)Rv(`rotate${Pv[c]}`,s,u,this.animationValues),Rv(`skew${Pv[c]}`,s,u,this.animationValues);s.render();for(let c in u)s.setStaticValue(c,u[c]),this.animationValues&&(this.animationValues[c]=u[c]);s.scheduleRender()}applyProjectionStyles(s,o){if(!this.instance||this.isSVG)return;if(!this.isVisible){s.visibility="hidden";return}let l=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,s.visibility="",s.opacity="",s.pointerEvents=Gs(o?.pointerEvents)||"",s.transform=l?l(this.latestValues,""):"none";return}let u=this.getLead();if(!this.projectionDelta||!this.layout||!u.target){this.options.layoutId&&(s.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,s.pointerEvents=Gs(o?.pointerEvents)||""),this.hasProjected&&!Xr(this.latestValues)&&(s.transform=l?l({},""):"none",this.hasProjected=!1);return}s.visibility="";let c=u.animationValues||u.latestValues;this.applyTransformsToTarget();let f=QL(this.projectionDeltaWithTransform,this.treeScale,c);l&&(f=l(c,f)),s.transform=f;let{x:d,y:p}=this.projectionDelta;s.transformOrigin=`${d.origin*100}% ${p.origin*100}% 0`,u.animationValues?s.opacity=u===this?c.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:c.opacityExit:s.opacity=u===this?c.opacity!==void 0?c.opacity:"":c.opacityExit!==void 0?c.opacityExit:0;for(let m in Mc){if(c[m]===void 0)continue;let{correct:v,applyTo:g,isCSSVariable:h}=Mc[m],x=f==="none"?c[m]:v(c[m],u);if(g){let S=g.length;for(let _=0;_<S;_++)s[g[_]]=x}else h?this.options.visualElement.renderState.vars[m]=x:s[m]=x}this.options.layoutId&&(s.pointerEvents=u===this?Gs(o?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(s=>s.currentAnimation?.stop()),this.root.nodes.forEach(u1),this.root.sharedNodes.clear()}}}function C2(t){t.updateLayout()}function T2(t){let e=t.resumeFrom?.snapshot||t.snapshot;if(t.isLead()&&t.layout&&e&&t.hasListeners("didUpdate")){let{layoutBox:n,measuredBox:i}=t.layout,{animationType:r}=t.options,a=e.source!==t.layout.source;if(r==="size")ii(c=>{let f=a?e.measuredBox[c]:e.layoutBox[c],d=Yt(f);f.min=n[c].min,f.max=f.min+d});else if(r==="x"||r==="y"){let c=r==="x"?"y":"x";up(a?e.measuredBox[c]:e.layoutBox[c],n[c])}else y1(r,e.layoutBox,n)&&ii(c=>{let f=a?e.measuredBox[c]:e.layoutBox[c],d=Yt(n[c]);f.max=f.min+d,t.relativeTarget&&!t.currentAnimation&&(t.isProjectionDirty=!0,t.relativeTarget[c].max=t.relativeTarget[c].min+d)});let s=Ua();Hs(s,n,e.layoutBox);let o=Ua();a?Hs(o,t.applyTransform(i,!0),e.measuredBox):Hs(o,n,e.layoutBox);let l=!Av(s),u=!1;if(!t.resumeFrom){let c=t.getClosestProjectingParent();if(c&&!c.resumeFrom){let{snapshot:f,layout:d}=c;if(f&&d){let p=t.options.layoutAnchor||void 0,m=It();rl(m,e.layoutBox,f.layoutBox,p);let v=It();rl(v,n,d.layoutBox,p),Iv(m,v)||(u=!0),c.options.layoutRoot&&(t.relativeTarget=v,t.relativeTargetOrigin=m,t.relativeParent=c)}}}t.notifyListeners("didUpdate",{layout:n,snapshot:e,delta:o,layoutDelta:s,hasLayoutChanged:l,hasRelativeLayoutChanged:u})}else if(t.isLead()){let{onExitComplete:n}=t.options;n&&n()}t.options.transition=void 0}function L2(t){ti.value&&qs.nodes++,t.parent&&(t.isProjecting()||(t.isProjectionDirty=t.parent.isProjectionDirty),t.isSharedProjectionDirty||(t.isSharedProjectionDirty=!!(t.isProjectionDirty||t.parent.isProjectionDirty||t.parent.isSharedProjectionDirty)),t.isTransformDirty||(t.isTransformDirty=t.parent.isTransformDirty))}function A2(t){t.isProjectionDirty=t.isSharedProjectionDirty=t.isTransformDirty=!1}function I2(t){t.clearSnapshot()}function u1(t){t.clearMeasurements()}function b2(t){t.isLayoutDirty=!0,t.updateLayout()}function c1(t){t.isLayoutDirty=!1}function E2(t){t.isAnimationBlocked&&t.layout&&!t.isLayoutDirty&&(t.snapshot=t.layout,t.isLayoutDirty=!0)}function P2(t){let{visualElement:e}=t.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),t.resetTransform()}function d1(t){t.finishAnimation(),t.targetDelta=t.relativeTarget=t.target=void 0,t.isProjectionDirty=!0}function R2(t){t.resolveTargetDelta()}function D2(t){t.calcProjection()}function F2(t){t.resetSkewAndRotation()}function N2(t){t.removeLeadSnapshot()}function f1(t,e,n){t.translate=$e(e.translate,0,n),t.scale=$e(e.scale,1,n),t.origin=e.origin,t.originPoint=e.originPoint}function h1(t,e,n,i){t.min=$e(e.min,n.min,i),t.max=$e(e.max,n.max,i)}function k2(t,e,n,i){h1(t.x,e.x,n.x,i),h1(t.y,e.y,n.y,i)}function U2(t){return t.animationValues&&t.animationValues.opacityExit!==void 0}var B2={duration:.45,ease:[.4,0,.1,1]},p1=t=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(t),m1=p1("applewebkit/")&&!p1("chrome/")?Math.round:dt;function g1(t){t.min=m1(t.min),t.max=m1(t.max)}function O2(t){g1(t.x),g1(t.y)}function y1(t,e,n){return t==="position"||t==="preserve-aspect"&&!Cv(bv(e),bv(n),.2)}function V2(t){return t!==t.root&&t.scroll?.wasRoot}var v1=fp({attachResizeListener:(t,e)=>hr(t,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0});var hp={current:void 0},bc=fp({measureScroll:t=>({x:t.scrollLeft,y:t.scrollTop}),defaultParent:()=>{if(!hp.current){let t=new v1({});t.mount(window),t.setOptions({layoutScroll:!0}),hp.current=t}return hp.current},resetTransform:(t,e)=>{t.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:t=>window.getComputedStyle(t).position==="fixed"});var pp=ze(et(),1),Yr=ze(et(),1);var S1=ze(et(),1),ri=(0,S1.createContext)({transformPagePoint:t=>t,isStatic:!1,reducedMotion:"never"});var M1=ze(et(),1);function _1(t,e){if(typeof t=="function")return t(e);t!=null&&(t.current=e)}function z2(...t){return e=>{let n=!1,i=t.map(r=>{let a=_1(r,e);return!n&&typeof a=="function"&&(n=!0),a});if(n)return()=>{for(let r=0;r<i.length;r++){let a=i[r];typeof a=="function"?a():_1(t[r],null)}}}}function w1(...t){return M1.useCallback(z2(...t),t)}var Dv=class extends pp.Component{getSnapshotBeforeUpdate(e){let n=this.props.childRef.current;if(Wr(n)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let i=n.offsetParent,r=Wr(i)&&i.offsetWidth||0,a=Wr(i)&&i.offsetHeight||0,s=getComputedStyle(n),o=this.props.sizeRef.current;o.height=parseFloat(s.height),o.width=parseFloat(s.width),o.top=n.offsetTop,o.left=n.offsetLeft,o.right=r-o.width-o.left,o.bottom=a-o.height-o.top}return null}componentDidUpdate(){}render(){return this.props.children}};function T1({children:t,isPresent:e,anchorX:n,anchorY:i,root:r,pop:a}){let s=(0,Yr.useId)(),o=(0,Yr.useRef)(null),l=(0,Yr.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:u}=(0,Yr.useContext)(ri),c=t.props?.ref??t?.ref,f=w1(o,c);return(0,Yr.useInsertionEffect)(()=>{let{width:d,height:p,top:m,left:v,right:g,bottom:h}=l.current;if(e||a===!1||!o.current||!d||!p)return;let x=n==="left"?`left: ${v}`:`right: ${g}`,S=i==="bottom"?`bottom: ${h}`:`top: ${m}`;o.current.dataset.motionPopId=s;let _=document.createElement("style");u&&(_.nonce=u);let L=r??document.head;return L.appendChild(_),_.sheet&&_.sheet.insertRule(`
          [data-motion-pop-id="${s}"] {
            position: absolute !important;
            width: ${d}px !important;
            height: ${p}px !important;
            ${x}px !important;
            ${S}px !important;
          }
        `),()=>{o.current?.removeAttribute("data-motion-pop-id"),L.contains(_)&&L.removeChild(_)}},[e]),(0,C1.jsx)(Dv,{isPresent:e,childRef:o,sizeRef:l,pop:a,children:a===!1?t:pp.cloneElement(t,{ref:f})})}var A1=({children:t,initial:e,isPresent:n,onExitComplete:i,custom:r,presenceAffectsLayout:a,mode:s,anchorX:o,anchorY:l,root:u})=>{let c=_n(H2),f=(0,Ec.useId)(),d=!0,p=(0,Ec.useMemo)(()=>(d=!1,{id:f,initial:e,isPresent:n,custom:r,onExitComplete:m=>{c.set(m,!0);for(let v of c.values())if(!v)return;i&&i()},register:m=>(c.set(m,!1),()=>c.delete(m))}),[n,c,i]);return a&&d&&(p={...p}),(0,Ec.useMemo)(()=>{c.forEach((m,v)=>c.set(v,!1))},[n]),L1.useEffect(()=>{!n&&!c.size&&i&&i()},[n]),t=(0,Fv.jsx)(T1,{pop:s==="popLayout",isPresent:n,anchorX:o,anchorY:l,root:u,children:t}),(0,Fv.jsx)(Ia.Provider,{value:p,children:t})};function H2(){return new Map}var Oa=ze(et(),1);function mp(t=!0){let e=(0,Oa.useContext)(Ia);if(e===null)return[!0,null];let{isPresent:n,onExitComplete:i,register:r}=e,a=(0,Oa.useId)();(0,Oa.useEffect)(()=>{if(t)return r(a)},[t]);let s=(0,Oa.useCallback)(()=>t&&i&&i(a),[a,i,t]);return!n&&i?[!1,s]:[!0]}var gp=ze(et(),1),Pc=t=>t.key||"";function Nv(t){let e=[];return gp.Children.forEach(t,n=>{(0,gp.isValidElement)(n)&&e.push(n)}),e}var Va=({children:t,custom:e,initial:n=!0,onExitComplete:i,presenceAffectsLayout:r=!0,mode:a="sync",propagate:s=!1,anchorX:o="left",anchorY:l="top",root:u})=>{let[c,f]=mp(s),d=(0,qi.useMemo)(()=>Nv(t),[t]),p=s&&!c?[]:d.map(Pc),m=(0,qi.useRef)(!0),v=(0,qi.useRef)(d),g=_n(()=>new Map),h=(0,qi.useRef)(new Set),[x,S]=(0,qi.useState)(d),[_,L]=(0,qi.useState)(d);Aa(()=>{m.current=!1,v.current=d;for(let M=0;M<_.length;M++){let E=Pc(_[M]);p.includes(E)?(g.delete(E),h.current.delete(E)):g.get(E)!==!0&&g.set(E,!1)}},[_,p.length,p.join("-")]);let C=[];if(d!==x){let M=[...d];for(let E=0;E<_.length;E++){let I=_[E],R=Pc(I);p.includes(R)||(M.splice(E,0,I),C.push(I))}return a==="wait"&&C.length&&(M=C),L(Nv(M)),S(d),null}let{forceRender:y}=(0,qi.useContext)(Oo);return(0,Rc.jsx)(Rc.Fragment,{children:_.map(M=>{let E=Pc(M),I=s&&!c?!1:d===_||p.includes(E),R=()=>{if(h.current.has(E))return;if(g.has(E))h.current.add(E),g.set(E,!0);else return;let k=!0;g.forEach(F=>{F||(k=!1)}),k&&(y?.(),L(v.current),s&&f?.(),i&&i())};return(0,Rc.jsx)(A1,{isPresent:I,initial:!m.current||n?void 0:!1,custom:e,presenceAffectsLayout:r,mode:a,root:u,onExitComplete:I?void 0:R,anchorX:o,anchorY:l,children:M},E)})})};var I1=ze(et(),1),xp=(0,I1.createContext)({strict:!1});var b1={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},E1=!1;function G2(){if(E1)return;let t={};for(let e in b1)t[e]={isEnabled:n=>b1[e].some(i=>!!n[i])};yc(t),E1=!0}function yp(){return G2(),uv()}function P1(t){let e=yp();for(let n in t)e[n]={...e[n],...t[n]};yc(e)}var F1=ze(Or(),1),vp=ze(et(),1);var W2=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Dc(t){return t.startsWith("while")||t.startsWith("drag")&&t!=="draggable"||t.startsWith("layout")||t.startsWith("onTap")||t.startsWith("onPan")||t.startsWith("onLayout")||W2.has(t)}var R1=t=>!Dc(t);function kv(t){typeof t=="function"&&(R1=e=>e.startsWith("on")?!Dc(e):t(e))}try{kv(D_("@emotion/is-prop-valid").default)}catch{}function D1(t,e,n){let i={};for(let r in t)r==="values"&&typeof t.values=="object"||at(t[r])||(R1(r)||n===!0&&Dc(r)||!e&&!Dc(r)||t.draggable&&r.startsWith("onDrag"))&&(i[r]=t[r]);return i}function Uv({children:t,isValidProp:e,...n}){e&&kv(e);let i=(0,vp.useContext)(ri);n={...i,...n},n.transition=Ds(n.transition,i.transition),n.isStatic=_n(()=>n.isStatic);let r=(0,vp.useMemo)(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations]);return(0,F1.jsx)(ri.Provider,{value:r,children:t})}var Cp=ze(Or(),1);var ll=ze(et(),1);var N1=ze(et(),1),za=(0,N1.createContext)({});var Sp=ze(et(),1);function k1(t,e){if(Ba(t)){let{initial:n,animate:i}=t;return{initial:n===!1||fr(n)?n:void 0,animate:fr(i)?i:void 0}}return t.inherit!==!1?e:{}}function B1(t){let{initial:e,animate:n}=k1(t,(0,Sp.useContext)(za));return(0,Sp.useMemo)(()=>({initial:e,animate:n}),[U1(e),U1(n)])}function U1(t){return Array.isArray(t)?t.join(" "):t}var ol=ze(et(),1);var O1=ze(et(),1);var al=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Bv(t,e,n){for(let i in e)!at(e[i])&&!wc(i,n)&&(t[i]=e[i])}function q2({transformTemplate:t},e){return(0,O1.useMemo)(()=>{let n=al();return Os(n,e,t),Object.assign({},n.vars,n.style)},[e])}function X2(t,e){let n=t.style||{},i={};return Bv(i,n,t),Object.assign(i,q2(t,e)),i}function V1(t,e){let n={},i=X2(t,e);return t.drag&&t.dragListener!==!1&&(n.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=t.drag===!0?"none":`pan-${t.drag==="x"?"y":"x"}`),t.tabIndex===void 0&&(t.onTap||t.onTapStart||t.whileTap)&&(n.tabIndex=0),n.style=i,n}var z1=ze(et(),1);var _p=()=>({...al(),attrs:{}});function H1(t,e,n,i){let r=(0,z1.useMemo)(()=>{let a=_p();return Tc(a,e,Lc(i),t.transformTemplate,t.style),{...a.attrs,style:{...a.style}}},[e]);if(t.style){let a={};Bv(a,t.style,t),r.style={...a,...r.style}}return r}var G1=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function sl(t){return typeof t!="string"||t.includes("-")?!1:!!(G1.indexOf(t)>-1||/[A-Z]/u.test(t))}function W1(t,e,n,{latestValues:i},r,a=!1,s){let l=(s??sl(t)?H1:V1)(e,i,r,t),u=D1(e,typeof t=="string",a),c=t!==ol.Fragment?{...u,...l,ref:n}:{},{children:f}=e,d=(0,ol.useMemo)(()=>at(f)?f.get():f,[f]);return(0,ol.createElement)(t,{...c,children:d})}var Ov=ze(et(),1);function Y2({scrapeMotionValuesFromProps:t,createRenderState:e},n,i,r){return{latestValues:K2(n,i,r,t),renderState:e()}}function K2(t,e,n,i){let r={},a=i(t,{});for(let d in a)r[d]=Gs(a[d]);let{initial:s,animate:o}=t,l=Ba(t),u=mc(t);e&&u&&!l&&t.inherit!==!1&&(s===void 0&&(s=e.initial),o===void 0&&(o=e.animate));let c=n?n.initial===!1:!1;c=c||s===!1;let f=c?o:s;if(f&&typeof f!="boolean"&&!qr(f)){let d=Array.isArray(f)?f:[f];for(let p=0;p<d.length;p++){let m=Ns(t,d[p]);if(m){let{transitionEnd:v,transition:g,...h}=m;for(let x in h){let S=h[x];if(Array.isArray(S)){let _=c?S.length-1:0;S=S[_]}S!==null&&(r[x]=S)}for(let x in v)r[x]=v[x]}}}return r}var Mp=t=>(e,n)=>{let i=(0,Ov.useContext)(za),r=(0,Ov.useContext)(Ia),a=()=>Y2(t,e,i,r);return n?a():_n(a)};var q1=Mp({scrapeMotionValuesFromProps:Vs,createRenderState:al});var X1=Mp({scrapeMotionValuesFromProps:Ac,createRenderState:_p});var Y1=Symbol.for("motionComponentSymbol");var Xs=ze(et(),1);function K1(t,e,n){let i=(0,Xs.useRef)(n);(0,Xs.useInsertionEffect)(()=>{i.current=n});let r=(0,Xs.useRef)(null);return(0,Xs.useCallback)(a=>{a&&t.onMount?.(a);let s=i.current;if(typeof s=="function")if(a){let o=s(a);typeof o=="function"&&(r.current=o)}else r.current?(r.current(),r.current=null):s(a);else s&&(s.current=a);e&&(a?e.mount(a):e.unmount())},[e])}var kn=ze(et(),1);var $1=ze(et(),1),wp=(0,$1.createContext)({});function Ha(t){return t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"current")}function j1(t,e,n,i,r,a){let{visualElement:s}=(0,kn.useContext)(za),o=(0,kn.useContext)(xp),l=(0,kn.useContext)(Ia),u=(0,kn.useContext)(ri),c=u.reducedMotion,f=u.skipAnimations,d=(0,kn.useRef)(null),p=(0,kn.useRef)(!1);i=i||o.renderer,!d.current&&i&&(d.current=i(t,{visualState:e,parent:s,props:n,presenceContext:l,blockInitialAnimation:l?l.initial===!1:!1,reducedMotionConfig:c,skipAnimations:f,isSVG:a}),p.current&&d.current&&(d.current.manuallyAnimateOnMount=!0));let m=d.current,v=(0,kn.useContext)(wp);m&&!m.projection&&r&&(m.type==="html"||m.type==="svg")&&$2(d.current,n,r,v);let g=(0,kn.useRef)(!1);(0,kn.useInsertionEffect)(()=>{m&&g.current&&m.update(n,l)});let h=n[cc],x=(0,kn.useRef)(!!h&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(h)&&window.MotionHasOptimisedAnimation?.(h));return Aa(()=>{p.current=!0,m&&(g.current=!0,window.MotionIsMounted=!0,m.updateFeatures(),m.scheduleRenderMicrotask(),x.current&&m.animationState&&m.animationState.animateChanges())}),(0,kn.useEffect)(()=>{m&&(!x.current&&m.animationState&&m.animationState.animateChanges(),x.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(h)}),x.current=!1),m.enteringChildren=void 0)}),m}function $2(t,e,n,i){let{layoutId:r,layout:a,drag:s,dragConstraints:o,layoutScroll:l,layoutRoot:u,layoutAnchor:c,layoutCrossfade:f}=e;t.projection=new n(t.latestValues,e["data-framer-portal-id"]?void 0:Z1(t.parent)),t.projection.setOptions({layoutId:r,layout:a,alwaysMeasureLayout:!!s||o&&Ha(o),visualElement:t,animationType:typeof a=="string"?a:"both",initialPromotionConfig:i,crossfade:f,layoutScroll:l,layoutRoot:u,layoutAnchor:c})}function Z1(t){if(t)return t.options.allowProjection!==!1?t.projection:Z1(t.parent)}function Tp(t,{forwardMotionProps:e=!1,type:n}={},i,r){i&&P1(i);let a=n?n==="svg":sl(t),s=a?X1:q1;function o(u,c){let f,d={...(0,ll.useContext)(ri),...u,layoutId:j2(u)},{isStatic:p}=d,m=B1(u),v=s(u,p);if(!p&&typeof window<"u"){Z2(d,i);let g=J2(d);f=g.MeasureLayout,m.visualElement=j1(t,v,d,r,g.ProjectionNode,a)}return(0,Cp.jsxs)(za.Provider,{value:m,children:[f&&m.visualElement?(0,Cp.jsx)(f,{visualElement:m.visualElement,...d}):null,W1(t,u,K1(v,m.visualElement,c),v,p,e,a)]})}o.displayName=`motion.${typeof t=="string"?t:`create(${t.displayName??t.name??""})`}`;let l=(0,ll.forwardRef)(o);return l[Y1]=t,l}function j2({layoutId:t}){let e=(0,ll.useContext)(Oo).id;return e&&t!==void 0?e+"-"+t:t}function Z2(t,e){let n=(0,ll.useContext)(xp).strict}function J2(t){let e=yp(),{drag:n,layout:i}=e;if(!n&&!i)return{};let r={...n,...i};return{MeasureLayout:n?.isEnabled(t)||i?.isEnabled(t)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}function J1(t,e){if(typeof Proxy>"u")return Tp;let n=new Map,i=(a,s)=>Tp(a,s,t,e),r=(a,s)=>i(a,s);return new Proxy(r,{get:(a,s)=>s==="create"?i:(n.has(s)||n.set(s,Tp(s,void 0,t,e)),n.get(s))})}var Q1=ze(et(),1);var eA=(t,e)=>e.isSVG??sl(t)?new Ic(e):new Cc(e,{allowProjection:t!==Q1.Fragment});var Lp=class extends tn{constructor(e){super(e),e.animationState||(e.animationState=vv(e))}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();qr(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:e}=this.node.getProps(),{animate:n}=this.node.prevProps||{};e!==n&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}};var Q2=0,Ap=class extends tn{constructor(){super(...arguments),this.id=Q2++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;let{isPresent:e,onExitComplete:n}=this.node.presenceContext,{isPresent:i}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===i)return;if(e&&i===!1){if(this.isExitComplete){let{initial:a,custom:s}=this.node.getProps();if(typeof a=="string"){let o=ni(this.node,a,s);if(o){let{transition:l,transitionEnd:u,...c}=o;for(let f in c)this.node.getValue(f)?.jump(c[f])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}let r=this.node.animationState.setActive("exit",!e);n&&!e&&r.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){let{register:e,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),e&&(this.unmount=e(this.id))}unmount(){}};var tA={animation:{Feature:Lp},exit:{Feature:Ap}};function Kr(t){return{point:{x:t.pageX,y:t.pageY}}}var nA=t=>e=>Bs(e)&&t(e,Kr(e));function Ga(t,e,n,i){return hr(t,e,nA(n),i)}var Ip=({current:t})=>t?t.ownerDocument.defaultView:null;var iA=(t,e)=>Math.abs(t-e);function rA(t,e){let n=iA(t.x,e.x),i=iA(t.y,e.y);return Math.sqrt(n**2+i**2)}var aA=new Set(["auto","scroll"]),ul=class{constructor(e,n,{transformPagePoint:i,contextWindow:r=window,dragSnapToOrigin:a=!1,distanceThreshold:s=3,element:o}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=p=>{this.handleScroll(p.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=bp(this.lastRawMoveEventInfo,this.transformPagePoint));let p=Vv(this.lastMoveEventInfo,this.history),m=this.startEvent!==null,v=rA(p.offset,{x:0,y:0})>=this.distanceThreshold;if(!m&&!v)return;let{point:g}=p,{timestamp:h}=Lt;this.history.push({...g,timestamp:h});let{onStart:x,onMove:S}=this.handlers;m||(x&&x(this.lastMoveEvent,p),this.startEvent=this.lastMoveEvent),S&&S(this.lastMoveEvent,p)},this.handlePointerMove=(p,m)=>{this.lastMoveEvent=p,this.lastRawMoveEventInfo=m,this.lastMoveEventInfo=bp(m,this.transformPagePoint),be.update(this.updatePoint,!0)},this.handlePointerUp=(p,m)=>{this.end();let{onEnd:v,onSessionEnd:g,resumeAnimation:h}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&h&&h(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let x=Vv(p.type==="pointercancel"?this.lastMoveEventInfo:bp(m,this.transformPagePoint),this.history);this.startEvent&&v&&v(p,x),g&&g(p,x)},!Bs(e))return;this.dragSnapToOrigin=a,this.handlers=n,this.transformPagePoint=i,this.distanceThreshold=s,this.contextWindow=r||window;let l=Kr(e),u=bp(l,this.transformPagePoint),{point:c}=u,{timestamp:f}=Lt;this.history=[{...c,timestamp:f}];let{onSessionStart:d}=n;d&&d(e,Vv(u,this.history)),this.removeListeners=Hi(Ga(this.contextWindow,"pointermove",this.handlePointerMove),Ga(this.contextWindow,"pointerup",this.handlePointerUp),Ga(this.contextWindow,"pointercancel",this.handlePointerUp)),o&&this.startScrollTracking(o)}startScrollTracking(e){let n=e.parentElement;for(;n;){let i=getComputedStyle(n);(aA.has(i.overflowX)||aA.has(i.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){let n=this.scrollPositions.get(e);if(!n)return;let i=e===window,r=i?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},a={x:r.x-n.x,y:r.y-n.y};a.x===0&&a.y===0||(i?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=a.x,this.lastMoveEventInfo.point.y+=a.y):this.history.length>0&&(this.history[0].x-=a.x,this.history[0].y-=a.y),this.scrollPositions.set(e,r),be.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Gt(this.updatePoint)}};function bp(t,e){return e?{point:e(t.point)}:t}function sA(t,e){return{x:t.x-e.x,y:t.y-e.y}}function Vv({point:t},e){return{point:t,delta:sA(t,oA(e)),offset:sA(t,eF(e)),velocity:tF(e,.1)}}function eF(t){return t[0]}function oA(t){return t[t.length-1]}function tF(t,e){if(t.length<2)return{x:0,y:0};let n=t.length-1,i=null,r=oA(t);for(;n>=0&&(i=t[n],!(r.timestamp-i.timestamp>Ht(e)));)n--;if(!i)return{x:0,y:0};i===t[0]&&t.length>2&&r.timestamp-i.timestamp>Ht(e)*2&&(i=t[1]);let a=ln(r.timestamp-i.timestamp);if(a===0)return{x:0,y:0};let s={x:(r.x-i.x)/a,y:(r.y-i.y)/a};return s.x===1/0&&(s.x=0),s.y===1/0&&(s.y=0),s}function fA(t,{min:e,max:n},i){return e!==void 0&&t<e?t=i?$e(e,t,i.min):Math.max(t,e):n!==void 0&&t>n&&(t=i?$e(n,t,i.max):Math.min(t,n)),t}function lA(t,e,n){return{min:e!==void 0?t.min+e:void 0,max:n!==void 0?t.max+n-(t.max-t.min):void 0}}function hA(t,{top:e,left:n,bottom:i,right:r}){return{x:lA(t.x,n,r),y:lA(t.y,e,i)}}function uA(t,e){let n=e.min-t.min,i=e.max-t.max;return e.max-e.min<t.max-t.min&&([n,i]=[i,n]),{min:n,max:i}}function pA(t,e){return{x:uA(t.x,e.x),y:uA(t.y,e.y)}}function mA(t,e){let n=.5,i=Yt(t),r=Yt(e);return r>i?n=_i(e.min,e.max-i,t.min):i>r&&(n=_i(t.min,t.max-r,e.min)),zt(0,1,n)}function gA(t,e){let n={};return e.min!==void 0&&(n.min=e.min-t.min),e.max!==void 0&&(n.max=e.max-t.min),n}var Ep=.35;function xA(t=Ep){return t===!1?t=0:t===!0&&(t=Ep),{x:cA(t,"left","right"),y:cA(t,"top","bottom")}}function cA(t,e,n){return{min:dA(t,e),max:dA(t,n)}}function dA(t,e){return typeof t=="number"?t:t[e]||0}var nF=new WeakMap,Rp=class{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=It(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:n=!1,distanceThreshold:i}={}){let{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;let a=f=>{n&&this.snapToCursor(Kr(f).point),this.stopAnimation()},s=(f,d)=>{let{drag:p,dragPropagation:m,onDragStart:v}=this.getProps();if(p&&!m&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Zy(p),!this.openDragLock))return;this.latestPointerEvent=f,this.latestPanInfo=d,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ii(h=>{let x=this.getAxisMotionValue(h).get()||0;if(Mn.test(x)){let{projection:S}=this.visualElement;if(S&&S.layout){let _=S.layout.layoutBox[h];_&&(x=Yt(_)*(parseFloat(x)/100))}}this.originPoint[h]=x}),v&&be.update(()=>v(f,d),!1,!0),$o(this.visualElement,"transform");let{animationState:g}=this.visualElement;g&&g.setActive("whileDrag",!0)},o=(f,d)=>{this.latestPointerEvent=f,this.latestPanInfo=d;let{dragPropagation:p,dragDirectionLock:m,onDirectionLock:v,onDrag:g}=this.getProps();if(!p&&!this.openDragLock)return;let{offset:h}=d;if(m&&this.currentDirection===null){this.currentDirection=rF(h),this.currentDirection!==null&&v&&v(this.currentDirection);return}this.updateAxis("x",d.point,h),this.updateAxis("y",d.point,h),this.visualElement.render(),g&&be.update(()=>g(f,d),!1,!0)},l=(f,d)=>{this.latestPointerEvent=f,this.latestPanInfo=d,this.stop(f,d),this.latestPointerEvent=null,this.latestPanInfo=null},u=()=>{let{dragSnapToOrigin:f}=this.getProps();(f||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:c}=this.getProps();this.panSession=new ul(e,{onSessionStart:a,onStart:s,onMove:o,onSessionEnd:l,resumeAnimation:u},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:c,distanceThreshold:i,contextWindow:Ip(this.visualElement),element:this.visualElement.current})}stop(e,n){let i=e||this.latestPointerEvent,r=n||this.latestPanInfo,a=this.isDragging;if(this.cancel(),!a||!r||!i)return;let{velocity:s}=r;this.startAnimation(s);let{onDragEnd:o}=this.getProps();o&&be.postRender(()=>o(i,r))}cancel(){this.isDragging=!1;let{projection:e,animationState:n}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();let{dragPropagation:i}=this.getProps();!i&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,n,i){let{drag:r}=this.getProps();if(!i||!Pp(e,r,this.currentDirection))return;let a=this.getAxisMotionValue(e),s=this.originPoint[e]+i[e];this.constraints&&this.constraints[e]&&(s=fA(s,this.constraints[e],this.elastic[e])),a.set(s)}resolveConstraints(){let{dragConstraints:e,dragElastic:n}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,r=this.constraints;e&&Ha(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&i?this.constraints=hA(i.layoutBox,e):this.constraints=!1,this.elastic=xA(n),r!==this.constraints&&!Ha(e)&&i&&this.constraints&&!this.hasMutatedConstraints&&ii(a=>{this.constraints!==!1&&this.getAxisMotionValue(a)&&(this.constraints[a]=gA(i.layoutBox[a],this.constraints[a]))})}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:n}=this.getProps();if(!e||!Ha(e))return!1;let i=e.current;Fn(i!==null,"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.","drag-constraints-ref");let{projection:r}=this.visualElement;if(!r||!r.layout)return!1;let a=gv(i,r.root,this.visualElement.getTransformPagePoint()),s=pA(r.layout.layoutBox,a);if(n){let o=n(cv(s));this.hasMutatedConstraints=!!o,o&&(s=vc(o))}return s}startAnimation(e){let{drag:n,dragMomentum:i,dragElastic:r,dragTransition:a,dragSnapToOrigin:s,onDragTransitionEnd:o}=this.getProps(),l=this.constraints||{},u=ii(c=>{if(!Pp(c,n,this.currentDirection))return;let f=l&&l[c]||{};(s===!0||s===c)&&(f={min:0,max:0});let d=r?200:1e6,p=r?40:1e7,m={type:"inertia",velocity:i?e[c]:0,bounceStiffness:d,bounceDamping:p,timeConstant:750,restDelta:1,restSpeed:10,...a,...f};return this.startAxisValueAnimation(c,m)});return Promise.all(u).then(o)}startAxisValueAnimation(e,n){let i=this.getAxisMotionValue(e);return $o(this.visualElement,e),i.start(Fs(e,i,0,n,this.visualElement,!1))}stopAnimation(){ii(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){let n=`_drag${e.toUpperCase()}`,i=this.visualElement.getProps(),r=i[n];return r||this.visualElement.getValue(e,(i.initial?i.initial[e]:void 0)||0)}snapToCursor(e){ii(n=>{let{drag:i}=this.getProps();if(!Pp(n,i,this.currentDirection))return;let{projection:r}=this.visualElement,a=this.getAxisMotionValue(n);if(r&&r.layout){let{min:s,max:o}=r.layout.layoutBox[n],l=a.get()||0;a.set(e[n]-$e(s,o,.5)+l)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!Ha(n)||!i||!this.constraints)return;this.stopAnimation();let r={x:0,y:0};ii(s=>{let o=this.getAxisMotionValue(s);if(o&&this.constraints!==!1){let l=o.get();r[s]=mA({min:l,max:l},this.constraints[s])}});let{transformTemplate:a}=this.visualElement.getProps();this.visualElement.current.style.transform=a?a({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.constraints=!1,this.resolveConstraints(),ii(s=>{if(!Pp(s,e,null))return;let o=this.getAxisMotionValue(s),{min:l,max:u}=this.constraints[s];o.set($e(l,u,r[s]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;nF.set(this.visualElement,this);let e=this.visualElement.current,n=Ga(e,"pointerdown",u=>{let{drag:c,dragListener:f=!0}=this.getProps(),d=u.target,p=d!==e&&tv(d);c&&f&&!p&&this.start(u)}),i,r=()=>{let{dragConstraints:u}=this.getProps();Ha(u)&&u.current&&(this.constraints=this.resolveRefConstraints(),i||(i=iF(e,u.current,()=>this.scalePositionWithinConstraints())))},{projection:a}=this.visualElement,s=a.addEventListener("measure",r);a&&!a.layout&&(a.root&&a.root.updateScroll(),a.updateLayout()),be.read(r);let o=hr(window,"resize",()=>this.scalePositionWithinConstraints()),l=a.addEventListener("didUpdate",(({delta:u,hasLayoutChanged:c})=>{this.isDragging&&c&&(ii(f=>{let d=this.getAxisMotionValue(f);d&&(this.originPoint[f]+=u[f].translate,d.set(d.get()+u[f].translate))}),this.visualElement.render())}));return()=>{o(),n(),s(),l&&l(),i&&i()}}getProps(){let e=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:i=!1,dragPropagation:r=!1,dragConstraints:a=!1,dragElastic:s=Ep,dragMomentum:o=!0}=e;return{...e,drag:n,dragDirectionLock:i,dragPropagation:r,dragConstraints:a,dragElastic:s,dragMomentum:o}}};function yA(t){let e=!0;return()=>{if(e){e=!1;return}t()}}function iF(t,e,n){let i=tl(t,yA(n)),r=tl(e,yA(n));return()=>{i(),r()}}function Pp(t,e,n){return(e===!0||e===t)&&(n===null||n===t)}function rF(t,e=10){let n=null;return Math.abs(t.y)>e?n="y":Math.abs(t.x)>e&&(n="x"),n}var Dp=class extends tn{constructor(e){super(e),this.removeGroupControls=dt,this.removeListeners=dt,this.controls=new Rp(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||dt}update(){let{dragControls:e}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};e!==n&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}};var zv=t=>(e,n)=>{t&&be.update(()=>t(e,n),!1,!0)},Fp=class extends tn{constructor(){super(...arguments),this.removePointerDownListener=dt}onPointerDown(e){this.session=new ul(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Ip(this.node)})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:n,onPan:i,onPanEnd:r}=this.node.getProps();return{onSessionStart:zv(e),onStart:zv(n),onMove:zv(i),onEnd:(a,s)=>{delete this.session,r&&be.postRender(()=>r(a,s))}}}mount(){this.removePointerDownListener=Ga(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}};var vA=ze(Or(),1);var Fc=ze(et(),1);var Hv=!1,Gv=class extends Fc.Component{componentDidMount(){let{visualElement:e,layoutGroup:n,switchLayoutGroup:i,layoutId:r}=this.props,{projection:a}=e;a&&(n.group&&n.group.add(a),i&&i.register&&r&&i.register(a),Hv&&a.root.didUpdate(),a.addEventListener("animationComplete",()=>{this.safeToRemove()}),a.setOptions({...a.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Ws.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){let{layoutDependency:n,visualElement:i,drag:r,isPresent:a}=this.props,{projection:s}=i;return s&&(s.isPresent=a,e.layoutDependency!==n&&s.setOptions({...s.options,layoutDependency:n}),Hv=!0,r||e.layoutDependency!==n||n===void 0||e.isPresent!==a?s.willUpdate():this.safeToRemove(),e.isPresent!==a&&(a?s.promote():s.relegate()||be.postRender(()=>{let o=s.getStack();(!o||!o.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){let{visualElement:e,layoutAnchor:n}=this.props,{projection:i}=e;i&&(i.options.layoutAnchor=n,i.root.didUpdate(),Us.postRender(()=>{!i.currentAnimation&&i.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:e,layoutGroup:n,switchLayoutGroup:i}=this.props,{projection:r}=e;Hv=!0,r&&(r.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(r),i&&i.deregister&&i.deregister(r))}safeToRemove(){let{safeToRemove:e}=this.props;e&&e()}render(){return null}};function Np(t){let[e,n]=mp(),i=(0,Fc.useContext)(Oo);return(0,vA.jsx)(Gv,{...t,layoutGroup:i,switchLayoutGroup:(0,Fc.useContext)(wp),isPresent:e,safeToRemove:n})}var SA={pan:{Feature:Fp},drag:{Feature:Dp,ProjectionNode:bc,MeasureLayout:Np}};function _A(t,e,n){let{props:i}=t;t.animationState&&i.whileHover&&t.animationState.setActive("whileHover",n==="Start");let r="onHover"+n,a=i[r];a&&be.postRender(()=>a(e,Kr(e)))}var kp=class extends tn{mount(){let{current:e}=this.node;e&&(this.unmount=Jy(e,(n,i)=>(_A(this.node,i,"Start"),r=>_A(this.node,r,"End"))))}unmount(){}};var Up=class extends tn{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Hi(hr(this.node.current,"focus",()=>this.onFocus()),hr(this.node.current,"blur",()=>this.onBlur()))}unmount(){}};function MA(t,e,n){let{props:i}=t;if(t.current instanceof HTMLButtonElement&&t.current.disabled)return;t.animationState&&i.whileTap&&t.animationState.setActive("whileTap",n==="Start");let r="onTap"+(n==="End"?"":n),a=i[r];a&&be.postRender(()=>a(e,Kr(e)))}var Bp=class extends tn{mount(){let{current:e}=this.node;if(!e)return;let{globalTapTarget:n,propagate:i}=this.node.props;this.unmount=iv(e,(r,a)=>(MA(this.node,a,"Start"),(s,{success:o})=>MA(this.node,s,o?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:i?.tap===!1})}unmount(){}};var qv=new WeakMap,Wv=new WeakMap,aF=t=>{let e=qv.get(t.target);e&&e(t)},sF=t=>{t.forEach(aF)};function oF({root:t,...e}){let n=t||document;Wv.has(n)||Wv.set(n,{});let i=Wv.get(n),r=JSON.stringify(e);return i[r]||(i[r]=new IntersectionObserver(sF,{root:t,...e})),i[r]}function wA(t,e,n){let i=oF(e);return qv.set(t,n),i.observe(t),()=>{qv.delete(t),i.unobserve(t)}}var lF={some:0,all:1},Op=class extends tn{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:n,margin:i,amount:r="some",once:a}=e,s={root:n?n.current:void 0,rootMargin:i,threshold:typeof r=="number"?r:lF[r]},o=l=>{let{isIntersecting:u}=l;if(this.isInView===u||(this.isInView=u,a&&!u&&this.hasEnteredView))return;u&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",u);let{onViewportEnter:c,onViewportLeave:f}=this.node.getProps(),d=u?c:f;d&&d(l)};this.stopObserver=wA(this.node.current,s,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;let{props:e,prevProps:n}=this.node;["amount","margin","root"].some(uF(e,n))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function uF({viewport:t={}},{viewport:e={}}={}){return n=>t[n]!==e[n]}var CA={inView:{Feature:Op},tap:{Feature:Bp},focus:{Feature:Up},hover:{Feature:kp}};var TA={layout:{ProjectionNode:bc,MeasureLayout:Np}};var LA={...tA,...CA,...SA,...TA};var tt=J1(LA,eA);var Ks=ze(et(),1);function cl(t){return typeof window>"u"?!1:t?oc():Ps()}var cF=50,AA=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),bA=()=>({time:0,x:AA(),y:AA()}),dF={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function IA(t,e,n,i){let r=n[e],{length:a,position:s}=dF[e],o=r.current,l=n.time;r.current=Math.abs(t[`scroll${s}`]),r.scrollLength=t[`scroll${a}`]-t[`client${a}`],r.offset.length=0,r.offset[0]=0,r.offset[1]=r.scrollLength,r.progress=_i(0,r.scrollLength,r.current);let u=i-l;r.velocity=u>cF?0:Ls(r.current-o,u)}function EA(t,e,n){IA(t,"x",e,n),IA(t,"y",e,n),e.time=n}function PA(t,e){let n={x:0,y:0},i=t;for(;i&&i!==e;)if(Wr(i))n.x+=i.offsetLeft,n.y+=i.offsetTop,i=i.offsetParent;else if(i.tagName==="svg"){let r=i.getBoundingClientRect();i=i.parentElement;let a=i.getBoundingClientRect();n.x+=r.left-a.left,n.y+=r.top-a.top}else if(i instanceof SVGGraphicsElement){let{x:r,y:a}=i.getBBox();n.x+=r,n.y+=a;let s=null,o=i.parentNode;for(;!s;)o.tagName==="svg"&&(s=o),o=i.parentNode;i=s}else break;return n}var Vp={start:0,center:.5,end:1};function Xv(t,e,n=0){let i=0;if(t in Vp&&(t=Vp[t]),typeof t=="string"){let r=parseFloat(t);t.endsWith("px")?i=r:t.endsWith("%")?t=r/100:t.endsWith("vw")?i=r/100*document.documentElement.clientWidth:t.endsWith("vh")?i=r/100*document.documentElement.clientHeight:t=r}return typeof t=="number"&&(i=e*t),n+i}var fF=[0,0];function RA(t,e,n,i){let r=Array.isArray(t)?t:fF,a=0,s=0;return typeof t=="number"?r=[t,t]:typeof t=="string"&&(t=t.trim(),t.includes(" ")?r=t.split(" "):r=[t,Vp[t]?t:"0"]),a=Xv(r[0],n,i),s=Xv(r[1],e),a-s}var Ys={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]};var hF={x:0,y:0};function pF(t){return"getBBox"in t&&t.tagName!=="svg"?t.getBBox():{width:t.clientWidth,height:t.clientHeight}}function DA(t,e,n){let{offset:i=Ys.All}=n,{target:r=t,axis:a="y"}=n,s=a==="y"?"height":"width",o=r!==t?PA(r,t):hF,l=r===t?{width:t.scrollWidth,height:t.scrollHeight}:pF(r),u={width:t.clientWidth,height:t.clientHeight};e[a].offset.length=0;let c=!e[a].interpolate,f=i.length;for(let d=0;d<f;d++){let p=RA(i[d],u[s],l[s],o[a]);!c&&p!==e[a].interpolatorOffsets[d]&&(c=!0),e[a].offset[d]=p}c&&(e[a].interpolate=As(e[a].offset,ac(i),{clamp:!1}),e[a].interpolatorOffsets=[...e[a].offset]),e[a].progress=zt(0,1,e[a].interpolate(e[a].current))}function mF(t,e=t,n){if(n.x.targetOffset=0,n.y.targetOffset=0,e!==t){let i=e;for(;i&&i!==t;)n.x.targetOffset+=i.offsetLeft,n.y.targetOffset+=i.offsetTop,i=i.offsetParent}n.x.targetLength=e===t?e.scrollWidth:e.clientWidth,n.y.targetLength=e===t?e.scrollHeight:e.clientHeight,n.x.containerLength=t.clientWidth,n.y.containerLength=t.clientHeight}function FA(t,e,n,i={}){return{measure:r=>{mF(t,i.target,n),EA(t,n,r),(i.offset||i.target)&&DA(t,n,i)},notify:()=>e(n)}}var dl=new WeakMap,NA=new WeakMap,Yv=new WeakMap,kA=new WeakMap,zp=new WeakMap,UA=t=>t===document.scrollingElement?window:t;function Hp(t,{container:e=document.scrollingElement,trackContentSize:n=!1,...i}={}){if(!e)return dt;let r=Yv.get(e);r||(r=new Set,Yv.set(e,r));let a=bA(),s=FA(e,t,a,i);if(r.add(s),!dl.has(e)){let l=()=>{for(let d of r)d.measure(Lt.timestamp);be.preUpdate(u)},u=()=>{for(let d of r)d.notify()},c=()=>be.read(l);dl.set(e,c);let f=UA(e);window.addEventListener("resize",c),e!==document.documentElement&&NA.set(e,tl(e,c)),f.addEventListener("scroll",c),c()}if(n&&!zp.has(e)){let l=dl.get(e),u={width:e.scrollWidth,height:e.scrollHeight};kA.set(e,u);let c=()=>{let d=e.scrollWidth,p=e.scrollHeight;(u.width!==d||u.height!==p)&&(l(),u.width=d,u.height=p)},f=be.read(c,!0);zp.set(e,f)}let o=dl.get(e);return be.read(o,!1,!0),()=>{Gt(o);let l=Yv.get(e);if(!l||(l.delete(s),l.size))return;let u=dl.get(e);dl.delete(e),u&&(UA(e).removeEventListener("scroll",u),NA.get(e)?.(),window.removeEventListener("resize",u));let c=zp.get(e);c&&(Gt(c),zp.delete(e)),kA.delete(e)}}var gF=[[Ys.Enter,"entry"],[Ys.Exit,"exit"],[Ys.Any,"cover"],[Ys.All,"contain"]],BA={start:0,end:1};function xF(t){let e=t.trim().split(/\s+/);if(e.length!==2)return;let n=BA[e[0]],i=BA[e[1]];if(!(n===void 0||i===void 0))return[n,i]}function yF(t){if(t.length!==2)return;let e=[];for(let n of t)if(Array.isArray(n))e.push(n);else if(typeof n=="string"){let i=xF(n);if(!i)return;e.push(i)}else return;return e}function vF(t,e){let n=yF(t);if(!n)return!1;for(let i=0;i<2;i++){let r=n[i],a=e[i];if(r[0]!==a[0]||r[1]!==a[1])return!1}return!0}function fl(t){if(!t)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(let[e,n]of gF)if(vF(t,e))return{rangeStart:`${n} 0%`,rangeEnd:`${n} 100%`}}var OA=new Map;function VA(t){let e={value:0},n=Hp(i=>{e.value=i[t.axis].progress*100},t);return{currentTime:e,cancel:n}}function Gp({source:t,container:e,...n}){let{axis:i}=n;t&&(e=t);let r=OA.get(e);r||(r=new Map,OA.set(e,r));let a=n.target??"self",s=r.get(a);s||(s={},r.set(a,s));let o=i+(n.offset??[]).join(",");return s[o]||(n.target&&cl(n.target)?fl(n.offset)?s[o]=new ViewTimeline({subject:n.target,axis:i}):s[o]=VA({container:e,...n}):cl()?s[o]=new ScrollTimeline({source:e,axis:i}):s[o]=VA({container:e,...n})),s[o]}function zA(t,e){let n=Gp(e),i=e.target?fl(e.offset):void 0,r=e.target?cl(e.target)&&!!i:cl();return t.attachTimeline({timeline:r?n:void 0,...i&&r&&{rangeStart:i.rangeStart,rangeEnd:i.rangeEnd},observe:a=>(a.pause(),hc(s=>{a.time=a.iterationDuration*s},n))})}function SF(t){return t.length===2}function HA(t,e){return SF(t)?Hp(n=>{t(n[e.axis].progress,n)},e):hc(t,Gp(e))}function Kv(t,{axis:e="y",container:n=document.scrollingElement,...i}={}){if(!n)return dt;let r={axis:e,container:n,...i};return typeof t=="function"?HA(t,r):zA(t,r)}var _F=()=>({scrollX:en(0),scrollY:en(0),scrollXProgress:en(0),scrollYProgress:en(0)}),Wp=t=>t?!t.current:!1;function GA(t,e,n,i){return{factory:r=>Kv(r,{...e,axis:t,container:n?.current||void 0,target:i?.current||void 0}),times:[0,1],keyframes:[0,1],ease:r=>r,duration:1}}function MF(t,e){return typeof window>"u"?!1:t?oc()&&!!fl(e):Ps()}function $v({container:t,target:e,...n}={}){let i=_n(_F);MF(e,n.offset)&&(i.scrollXProgress.accelerate=GA("x",n,t,e),i.scrollYProgress.accelerate=GA("y",n,t,e));let r=(0,Ks.useRef)(null),a=(0,Ks.useRef)(!1),s=(0,Ks.useCallback)(()=>(r.current=Kv((o,{x:l,y:u})=>{i.scrollX.set(l.current),i.scrollXProgress.set(l.progress),i.scrollY.set(u.current),i.scrollYProgress.set(u.progress)},{...n,container:t?.current||void 0,target:e?.current||void 0}),()=>{r.current?.()}),[t,e,JSON.stringify(n.offset)]);return Aa(()=>{if(a.current=!1,Wp(t)||Wp(e)){a.current=!0;return}else return s()},[s]),(0,Ks.useEffect)(()=>{if(a.current)return Fn(!Wp(t),"Container ref is defined but not hydrated","use-scroll-ref"),Fn(!Wp(e),"Target ref is defined but not hydrated","use-scroll-ref"),s()},[s]),i}var hl=ze(et(),1);function Wa(t){let e=_n(()=>en(t)),{isStatic:n}=(0,hl.useContext)(ri);if(n){let[,i]=(0,hl.useState)(t);(0,hl.useEffect)(()=>e.on("change",i),[])}return e}function qp(t,e){let n=Wa(e()),i=()=>n.set(e());return i(),Aa(()=>{let r=()=>be.preRender(i,!1,!0),a=t.map(s=>s.on("change",r));return()=>{a.forEach(s=>s()),Gt(i)}}),n}var Xp=ze(et(),1);function WA(t){ks.current=[],t();let e=qp(ks.current,t);return ks.current=void 0,e}function $s(t,e,n,i){if(typeof t=="function")return WA(t);if(n!==void 0&&!Array.isArray(n)&&typeof e!="function")return wF(t,e,n,i);let s=typeof e=="function"?e:rv(e,n,i),o=Array.isArray(t)?qA(t,s):qA([t],([u])=>s(u)),l=Array.isArray(t)?void 0:t.accelerate;return l&&!l.isTransformed&&typeof e!="function"&&Array.isArray(n)&&i?.clamp!==!1&&(o.accelerate={...l,times:e,keyframes:n,isTransformed:!0,...i?.ease?{ease:i.ease}:{}}),o}function qA(t,e){let n=_n(()=>[]);return qp(t,()=>{n.length=0;let i=t.length;for(let r=0;r<i;r++)n[r]=t[r].get();return e(n)})}function wF(t,e,n,i){let r=_n(()=>Object.keys(n)),a=_n(()=>({}));for(let s of r)a[s]=$s(t,e,n[s],i);return a}function XA(t,e={}){let{isStatic:n}=(0,Xp.useContext)(ri),i=()=>at(t)?t.get():t;if(n)return $s(i);let r=Wa(i());return(0,Xp.useInsertionEffect)(()=>sv(r,t,e),[r,JSON.stringify(e)]),r}function Nc(t,e={}){return XA(t,{type:"spring",...e})}var TI=0,ES=1,LI=2;var hd=1,AI=2,Hl=3,ns=0,On=1,Mr=2,no=0,Gl=1,PS=2,RS=3,DS=4,II=5;var io=100,bI=101,EI=102,PI=103,RI=104,DI=200,FI=201,NI=202,kI=203,FS=204,NS=205,UI=206,BI=207,OI=208,VI=209,zI=210,HI=211,GI=212,WI=213,qI=214,Im=0,bm=1,Em=2,Il=3,Pm=4,Rm=5,Dm=6,Fm=7,kS=0,XI=1,YI=2,wr=0,US=1,BS=2,OS=3,VS=4,zS=5,HS=6,GS=7;var WS=300,ia=301,is=302,pd=303,md=304,Nm=1e3,gr=1001,km=1002,kt=1003,og=1004;var qS=1005;var Un=1006,KI=1007;var ro=1008;var Yn=1009,XS=1010,YS=1011,Wl=1012,lg=1013,Ji=1014,Ei=1015,Qi=1016,ug=1017,cg=1018,ao=1020,KS=35902,$S=35899,jS=1021,ZS=1022,er=1023,xr=1026,Cr=1027,JS=1028,dg=1029,rs=1030,fg=1031;var hg=1033,gd=33776,xd=33777,yd=33778,vd=33779,pg=35840,mg=35841,gg=35842,xg=35843,yg=36196,vg=37492,Sg=37496,_g=37488,Mg=37489,Sd=37490,wg=37491,Cg=37808,Tg=37809,Lg=37810,Ag=37811,Ig=37812,bg=37813,Eg=37814,Pg=37815,Rg=37816,Dg=37817,Fg=37818,Ng=37819,kg=37820,Ug=37821,Bg=36492,Og=36494,Vg=36495,zg=36283,Hg=36284,_d=36285,Gg=36286;var zc=2300,Um=2301,Tm=2302,_S=2303,MS=2400,wS=2401,CS=2402;var $I=3200;var Wg=0,jI=1,ra="",oi="srgb",Hc="srgb-linear",Gc="linear",ot="srgb";var Lm=7680;var ZI=519,JI=512,QI=513,eb=514,QS=515,tb=516,nb=517,e_=518,t_=519,ib=35044;var n_="300 es",Ai=2e3,bl=2001;function CF(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var TF={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(TF.Float16Array=Float16Array);function LF(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Wc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function rb(){let t=Wc("canvas");return t.style.display="block",t}var YA={},El=null;function i_(...t){let e="THREE."+t.shift();El?El("log",e,...t):console.log(e,...t)}function ab(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Pe(...t){t=ab(t);let e="THREE."+t.shift();if(El)El("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Ne(...t){t=ab(t);let e="THREE."+t.shift();if(El)El("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ii(...t){let e=t.join(" ");e in YA||(YA[e]=!0,Pe(...t))}function sb(t,e,n){return new Promise(function(i,r){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var ob={[Im]:Im,[Em]:Dm,[Pm]:Pm,[Il]:Rm,[bm]:bm,[Dm]:Em,[Fm]:Fm,[Rm]:Il},yr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(n);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Am=Math.PI/180,Bm=180/Math.PI;function Md(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[t&255]+wn[t>>8&255]+wn[t>>16&255]+wn[t>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[n&63|128]+wn[n>>8&255]+"-"+wn[n>>16&255]+wn[n>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Ze(t,e,n){return Math.max(e,Math.min(n,t))}function AF(t,e){return(t%e+e)%e}function jv(t,e,n){return(1-n)*t+n*e}function qg(t){return Math.pow(2,Math.floor(Math.log2(t)))}function r_(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function IF(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=r_(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function bF(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=r_(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vr=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,a,s,o){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3],d=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(f!==v||l!==d||u!==p||c!==m){let g=l*d+u*p+c*m+f*v;g<0&&(d=-d,p=-p,m=-m,v=-v,g=-g);let h=1-o;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);h=Math.sin(h*x)/S,o=Math.sin(o*x)/S,l=l*h+d*o,u=u*h+p*o,c=c*h+m*o,f=f*h+v*o}else{l=l*h+d*o,u=u*h+p*o,c=c*h+m*o,f=f*h+v*o;let x=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=x,u*=x,c*=x,f*=x}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,a,s){let o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=a[s],d=a[s+1],p=a[s+2],m=a[s+3];return e[n]=o*m+c*f+l*p-u*d,e[n+1]=l*m+c*d+u*f-o*p,e[n+2]=u*m+c*p+o*d-l*f,e[n+3]=c*m-o*f-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),f=o(a/2),d=l(i/2),p=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=d*c*f+u*p*m,this._y=u*p*f-d*c*m,this._z=u*c*m+d*p*f,this._w=u*c*f-d*p*m;break;case"YXZ":this._x=d*c*f+u*p*m,this._y=u*p*f-d*c*m,this._z=u*c*m-d*p*f,this._w=u*c*f+d*p*m;break;case"ZXY":this._x=d*c*f-u*p*m,this._y=u*p*f+d*c*m,this._z=u*c*m+d*p*f,this._w=u*c*f-d*p*m;break;case"ZYX":this._x=d*c*f-u*p*m,this._y=u*p*f+d*c*m,this._z=u*c*m-d*p*f,this._w=u*c*f+d*p*m;break;case"YZX":this._x=d*c*f+u*p*m,this._y=u*p*f+d*c*m,this._z=u*c*m-d*p*f,this._w=u*c*f-d*p*m;break;case"XZY":this._x=d*c*f-u*p*m,this._y=u*p*f-d*c*m,this._z=u*c*m+d*p*f,this._w=u*c*f+d*p*m;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],a=n[8],s=n[1],o=n[5],l=n[9],u=n[2],c=n[6],f=n[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(a-u)*p,this._z=(s-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(c-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+u)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-u)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-r)/p,this._x=(a+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,a=e._z,s=e._w,o=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+s*o+r*u-a*l,this._y=r*c+s*l+a*o-i*u,this._z=a*c+s*u+i*l-r*o,this._w=s*c-i*o-r*l-a*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-n;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+a*n,this._w=this._w*l+s*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+a*n,this._w=this._w*l+s*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(KA.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(KA.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6]*r,this.y=a[1]*n+a[4]*i+a[7]*r,this.z=a[2]*n+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*n+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*n+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*n+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,u=2*(s*r-o*i),c=2*(o*n-a*r),f=2*(a*i-s*n);return this.x=n+l*u+s*f-o*c,this.y=i+l*c+o*u-a*f,this.z=r+l*f+a*c-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r,this.y=a[1]*n+a[5]*i+a[9]*r,this.z=a[2]*n+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,a=e.z,s=n.x,o=n.y,l=n.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zv.copy(this).projectOnVector(e),this.sub(Zv)}reflect(e){return this.sub(Zv.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zv=new z,KA=new vr,Ue=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,a,s,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,s,o,l,u)}set(e,n,i,r,a,s,o,l,u){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=n,c[4]=a,c[5]=l,c[6]=i,c[7]=s,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,a=this.elements,s=i[0],o=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],p=i[5],m=i[8],v=r[0],g=r[3],h=r[6],x=r[1],S=r[4],_=r[7],L=r[2],C=r[5],y=r[8];return a[0]=s*v+o*x+l*L,a[3]=s*g+o*S+l*C,a[6]=s*h+o*_+l*y,a[1]=u*v+c*x+f*L,a[4]=u*g+c*S+f*C,a[7]=u*h+c*_+f*y,a[2]=d*v+p*x+m*L,a[5]=d*g+p*S+m*C,a[8]=d*h+p*_+m*y,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return n*s*c-n*o*u-i*a*c+i*o*l+r*a*u-r*s*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],u=e[7],c=e[8],f=c*s-o*u,d=o*l-c*a,p=u*a-s*l,m=n*f+i*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(r*u-c*i)*v,e[2]=(o*i-r*s)*v,e[3]=d*v,e[4]=(c*n-r*l)*v,e[5]=(r*a-o*n)*v,e[6]=p*v,e[7]=(i*l-u*n)*v,e[8]=(s*n-i*a)*v,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,a,s,o){let l=Math.cos(a),u=Math.sin(a);return this.set(i*l,i*u,-i*(l*s+u*o)+s+e,-r*u,r*l,-r*(-u*s+l*o)+o+n,0,0,1),this}scale(e,n){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jv.makeScale(e,n)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jv.makeRotation(-e)),this}translate(e,n){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jv.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jv=new Ue,$A=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jA=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function EF(){let t={enabled:!0,workingColorSpace:Hc,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ot&&(r.r=ea(r.r),r.g=ea(r.g),r.b=ea(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ot&&(r.r=Al(r.r),r.g=Al(r.g),r.b=Al(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ra?Gc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Hc]:{primaries:e,whitePoint:i,transfer:Gc,toXYZ:$A,fromXYZ:jA,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:$A,fromXYZ:jA,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),t}var nt=EF();function ea(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Al(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var pl,Om=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pl===void 0&&(pl=Wc("canvas")),pl.width=e.width,pl.height=e.height;let r=pl.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=pl}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Wc("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=ea(a[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ea(n[i]/255)*255):n[i]=ea(n[i]);return{data:n,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},PF=0,Pl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:PF++}),this.uuid=Md(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Qv(r[s].image)):a.push(Qv(r[s]))}else a=Qv(r);i.url=a}return n||(e.images[this.uuid]=i),i}};function Qv(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Om.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var RF=0,eS=new z,qn=class t extends yr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=gr,r=gr,a=Un,s=ro,o=er,l=Yn,u=t.DEFAULT_ANISOTROPY,c=ra){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RF++}),this.uuid=Md(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eS).x}get height(){return this.source.getSize(eS).y}get depth(){return this.source.getSize(eS).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){Pe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Pe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==WS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nm:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case km:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nm:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case km:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=WS;qn.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=Ze(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,a,l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],p=l[5],m=l[9],v=l[2],g=l[6],h=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(u+1)/2,_=(p+1)/2,L=(h+1)/2,C=(c+d)/4,y=(f+v)/4,M=(m+g)/4;return S>_&&S>L?S<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(S),r=C/i,a=y/i):_>L?_<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(_),i=C/r,a=M/r):L<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(L),i=y/a,r=M/a),this.set(i,r,a,n),this}let x=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-v)/x,this.z=(d-c)/x,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this.w=Ze(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this.w=Ze(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vm=class extends yr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new gt(0,0,e,n),this.scissorTest=!1,this.viewport=new gt(0,0,e,n),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new qn({width:e,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Pl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Vm{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},qc=class extends qn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zm=class extends qn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,a,s,o,l,u,c,f,d,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,s,o,l,u,c,f,d,p,m,v,g)}set(e,n,i,r,a,s,o,l,u,c,f,d,p,m,v,g){let h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=a,h[5]=s,h[9]=o,h[13]=l,h[2]=u,h[6]=c,h[10]=f,h[14]=d,h[3]=p,h[7]=m,h[11]=v,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/ml.setFromMatrixColumn(e,0).length(),a=1/ml.setFromMatrixColumn(e,1).length(),s=1/ml.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let d=s*c,p=s*f,m=o*c,v=o*f;n[0]=l*c,n[4]=-l*f,n[8]=u,n[1]=p+m*u,n[5]=d-v*u,n[9]=-o*l,n[2]=v-d*u,n[6]=m+p*u,n[10]=s*l}else if(e.order==="YXZ"){let d=l*c,p=l*f,m=u*c,v=u*f;n[0]=d+v*o,n[4]=m*o-p,n[8]=s*u,n[1]=s*f,n[5]=s*c,n[9]=-o,n[2]=p*o-m,n[6]=v+d*o,n[10]=s*l}else if(e.order==="ZXY"){let d=l*c,p=l*f,m=u*c,v=u*f;n[0]=d-v*o,n[4]=-s*f,n[8]=m+p*o,n[1]=p+m*o,n[5]=s*c,n[9]=v-d*o,n[2]=-s*u,n[6]=o,n[10]=s*l}else if(e.order==="ZYX"){let d=s*c,p=s*f,m=o*c,v=o*f;n[0]=l*c,n[4]=m*u-p,n[8]=d*u+v,n[1]=l*f,n[5]=v*u+d,n[9]=p*u-m,n[2]=-u,n[6]=o*l,n[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*u,m=o*l,v=o*u;n[0]=l*c,n[4]=v-d*f,n[8]=m*f+p,n[1]=f,n[5]=s*c,n[9]=-o*c,n[2]=-u*c,n[6]=p*f+m,n[10]=d-v*f}else if(e.order==="XZY"){let d=s*l,p=s*u,m=o*l,v=o*u;n[0]=l*c,n[4]=-f,n[8]=u*c,n[1]=d*f+v,n[5]=s*c,n[9]=p*f-m,n[2]=m*f-p,n[6]=o*c,n[10]=v*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(DF,e,FF)}lookAt(e,n,i){let r=this.elements;return ai.subVectors(e,n),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),qa.crossVectors(i,ai),qa.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),qa.crossVectors(i,ai)),qa.normalize(),Yp.crossVectors(ai,qa),r[0]=qa.x,r[4]=Yp.x,r[8]=ai.x,r[1]=qa.y,r[5]=Yp.y,r[9]=ai.y,r[2]=qa.z,r[6]=Yp.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,a=this.elements,s=i[0],o=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],p=i[13],m=i[2],v=i[6],g=i[10],h=i[14],x=i[3],S=i[7],_=i[11],L=i[15],C=r[0],y=r[4],M=r[8],E=r[12],I=r[1],R=r[5],k=r[9],F=r[13],U=r[2],W=r[6],B=r[10],G=r[14],Y=r[3],q=r[7],Q=r[11],oe=r[15];return a[0]=s*C+o*I+l*U+u*Y,a[4]=s*y+o*R+l*W+u*q,a[8]=s*M+o*k+l*B+u*Q,a[12]=s*E+o*F+l*G+u*oe,a[1]=c*C+f*I+d*U+p*Y,a[5]=c*y+f*R+d*W+p*q,a[9]=c*M+f*k+d*B+p*Q,a[13]=c*E+f*F+d*G+p*oe,a[2]=m*C+v*I+g*U+h*Y,a[6]=m*y+v*R+g*W+h*q,a[10]=m*M+v*k+g*B+h*Q,a[14]=m*E+v*F+g*G+h*oe,a[3]=x*C+S*I+_*U+L*Y,a[7]=x*y+S*R+_*W+L*q,a[11]=x*M+S*k+_*B+L*Q,a[15]=x*E+S*F+_*G+L*oe,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],p=e[14],m=e[3],v=e[7],g=e[11],h=e[15],x=l*p-u*d,S=o*p-u*f,_=o*d-l*f,L=s*p-u*c,C=s*d-l*c,y=s*f-o*c;return n*(v*x-g*S+h*_)-i*(m*x-g*L+h*C)+r*(m*S-v*L+h*y)-a*(m*_-v*C+g*y)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return n*(s*c-o*u)-i*(a*c-o*l)+r*(a*u-s*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],p=e[11],m=e[12],v=e[13],g=e[14],h=e[15],x=n*o-i*s,S=n*l-r*s,_=n*u-a*s,L=i*l-r*o,C=i*u-a*o,y=r*u-a*l,M=c*v-f*m,E=c*g-d*m,I=c*h-p*m,R=f*g-d*v,k=f*h-p*v,F=d*h-p*g,U=x*F-S*k+_*R+L*I-C*E+y*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return e[0]=(o*F-l*k+u*R)*W,e[1]=(r*k-i*F-a*R)*W,e[2]=(v*y-g*C+h*L)*W,e[3]=(d*C-f*y-p*L)*W,e[4]=(l*I-s*F-u*E)*W,e[5]=(n*F-r*I+a*E)*W,e[6]=(g*_-m*y-h*S)*W,e[7]=(c*y-d*_+p*S)*W,e[8]=(s*k-o*I+u*M)*W,e[9]=(i*I-n*k-a*M)*W,e[10]=(m*C-v*_+h*x)*W,e[11]=(f*_-c*C-p*x)*W,e[12]=(o*E-s*R-l*M)*W,e[13]=(n*R-i*E+r*M)*W,e[14]=(v*S-m*L-g*x)*W,e[15]=(c*L-f*S+d*x)*W,this}scale(e){let n=this.elements,i=e.x,r=e.y,a=e.z;return n[0]*=i,n[4]*=r,n[8]*=a,n[1]*=i,n[5]*=r,n[9]*=a,n[2]*=i,n[6]*=r,n[10]*=a,n[3]*=i,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),a=1-i,s=e.x,o=e.y,l=e.z,u=a*s,c=a*o;return this.set(u*s+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*s,0,u*l-r*o,c*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,a=n._x,s=n._y,o=n._z,l=n._w,u=a+a,c=s+s,f=o+o,d=a*u,p=a*c,m=a*f,v=s*c,g=s*f,h=o*f,x=l*u,S=l*c,_=l*f,L=i.x,C=i.y,y=i.z;return r[0]=(1-(v+h))*L,r[1]=(p+_)*L,r[2]=(m-S)*L,r[3]=0,r[4]=(p-_)*C,r[5]=(1-(d+h))*C,r[6]=(g+x)*C,r[7]=0,r[8]=(m+S)*y,r[9]=(g-x)*y,r[10]=(1-(d+v))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let s=ml.set(r[0],r[1],r[2]).length(),o=ml.set(r[4],r[5],r[6]).length(),l=ml.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Xi.copy(this);let u=1/s,c=1/o,f=1/l;return Xi.elements[0]*=u,Xi.elements[1]*=u,Xi.elements[2]*=u,Xi.elements[4]*=c,Xi.elements[5]*=c,Xi.elements[6]*=c,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,n.setFromRotationMatrix(Xi),i.x=s,i.y=o,i.z=l,this}makePerspective(e,n,i,r,a,s,o=Ai,l=!1){let u=this.elements,c=2*a/(n-e),f=2*a/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r),m,v;if(l)m=a/(s-a),v=s*a/(s-a);else if(o===Ai)m=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===bl)m=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,a,s,o=Ai,l=!1){let u=this.elements,c=2/(n-e),f=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r),m,v;if(l)m=1/(s-a),v=s/(s-a);else if(o===Ai)m=-2/(s-a),v=-(s+a)/(s-a);else if(o===bl)m=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ml=new z,Xi=new mt,DF=new z(0,0,0),FF=new z(1,1,1),qa=new z,Yp=new z,ai=new z,ZA=new mt,JA=new vr,ta=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],u=r[5],c=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return ZA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ZA,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return JA.setFromEuler(this),this.setFromQuaternion(JA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ta.DEFAULT_ORDER="XYZ";var Xc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},NF=0,QA=new z,gl=new vr,$r=new mt,Kp=new z,kc=new z,kF=new z,UF=new vr,eI=new z(1,0,0),tI=new z(0,1,0),nI=new z(0,0,1),iI={type:"added"},BF={type:"removed"},xl={type:"childadded",child:null},tS={type:"childremoved",child:null},nS=!0,iS=!0,Bn=class t extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:NF++}),this.uuid=Md(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,n=new ta,i=new vr,r=new z(1,1,1);function a(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ue}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=nS,this.matrixWorldAutoUpdate=iS,this.matrixWorldNeedsUpdate=!1,this.layers=new Xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return gl.setFromAxisAngle(e,n),this.quaternion.multiply(gl),this}rotateOnWorldAxis(e,n){return gl.setFromAxisAngle(e,n),this.quaternion.premultiply(gl),this}rotateX(e){return this.rotateOnAxis(eI,e)}rotateY(e){return this.rotateOnAxis(tI,e)}rotateZ(e){return this.rotateOnAxis(nI,e)}translateOnAxis(e,n){return QA.copy(e).applyQuaternion(this.quaternion),this.position.add(QA.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(eI,e)}translateY(e){return this.translateOnAxis(tI,e)}translateZ(e){return this.translateOnAxis(nI,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($r.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Kp.copy(e):Kp.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),kc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$r.lookAt(kc,Kp,this.up):$r.lookAt(Kp,kc,this.up),this.quaternion.setFromRotationMatrix($r),r&&($r.extractRotation(r.matrixWorld),gl.setFromRotationMatrix($r),this.quaternion.premultiply(gl.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iI),xl.child=e,this.dispatchEvent(xl),xl.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(BF),tS.child=e,this.dispatchEvent(tS),tS.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$r.multiply(e.parent.matrixWorld)),e.applyMatrix4($r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iI),xl.child=e,this.dispatchEvent(xl),xl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kc,e,kF),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kc,UF,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*r,a[13]+=i-a[1]*n-a[5]*i-a[9]*r,a[14]+=r-a[2]*n-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let f=l[u];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(n){let o=s(e.geometries),l=s(e.materials),u=s(e.textures),c=s(e.images),f=s(e.shapes),d=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nS}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nS=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iS}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),iS=e}};Bn.DEFAULT_UP=new z(0,1,0);var Zi=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},OF={type:"move"},Rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(let v of e.hand.values()){let g=n.getJointPose(v,i),h=this._getHandJoint(u,v);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),p=.02,m=.005;u.inputState.pinching&&d>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(OF)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},lb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},js={h:0,s:0,l:0};function rS(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ve=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=AF(e,1),n=Ze(n,0,1),i=Ze(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,s=2*i-a;this.r=rS(s,a,e+1/3),this.g=rS(s,a,e),this.b=rS(s,a,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,n=oi){function i(a){a!==void 0&&parseFloat(a)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Pe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(a,16),n);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=oi){let i=lb[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}copyLinearToSRGB(e){return this.r=Al(e.r),this.g=Al(e.g),this.b=Al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return nt.workingToColorSpace(Cn.copy(this),e),Math.round(Ze(Cn.r*255,0,255))*65536+Math.round(Ze(Cn.g*255,0,255))*256+Math.round(Ze(Cn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.workingToColorSpace(Cn.copy(this),n);let i=Cn.r,r=Cn.g,a=Cn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,u,c=(o+s)/2;if(o===s)l=0,u=0;else{let f=s-o;switch(u=c<=.5?f/(s+o):f/(2-s-o),s){case i:l=(r-a)/f+(r<a?6:0);break;case r:l=(a-i)/f+2;break;case a:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=nt.workingColorSpace){return nt.workingToColorSpace(Cn.copy(this),n),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=oi){nt.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,i=Cn.g,r=Cn.b;return e!==oi?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+n,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Yi),e.getHSL(js),Yi.s===0&&(Yi.h=js.h),js.s===0&&(js.h=Yi.h);let i=jv(Yi.h,js.h,n),r=jv(Yi.s,js.s,n),a=jv(Yi.l,js.l,n);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*n+a[3]*i+a[6]*r,this.g=a[1]*n+a[4]*i+a[7]*r,this.b=a[2]*n+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ve;Ve.NAMES=lb;var Yc=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ki=new z,jr=new z,aS=new z,Zr=new z,yl=new z,vl=new z,rI=new z,sS=new z,oS=new z,lS=new z,uS=new gt,cS=new gt,dS=new gt,Dl=class t{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ki.subVectors(e,n),r.cross(Ki);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,n,i,r,a){Ki.subVectors(r,n),jr.subVectors(i,n),aS.subVectors(e,n);let s=Ki.dot(Ki),o=Ki.dot(jr),l=Ki.dot(aS),u=jr.dot(jr),c=jr.dot(aS),f=s*u-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,p=(u*l-o*c)*d,m=(s*c-o*l)*d;return a.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Zr)===null?!1:Zr.x>=0&&Zr.y>=0&&Zr.x+Zr.y<=1}static getInterpolation(e,n,i,r,a,s,o,l){return this.getBarycoord(e,n,i,r,Zr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zr.x),l.addScaledVector(s,Zr.y),l.addScaledVector(o,Zr.z),l)}static getInterpolatedAttribute(e,n,i,r,a,s){return uS.setScalar(0),cS.setScalar(0),dS.setScalar(0),uS.fromBufferAttribute(e,n),cS.fromBufferAttribute(e,i),dS.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(uS,a.x),s.addScaledVector(cS,a.y),s.addScaledVector(dS,a.z),s}static isFrontFacing(e,n,i,r){return Ki.subVectors(i,n),jr.subVectors(e,n),Ki.cross(jr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),jr.subVectors(this.a,this.b),Ki.cross(jr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,a){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,a)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,a=this.c,s,o;yl.subVectors(r,i),vl.subVectors(a,i),sS.subVectors(e,i);let l=yl.dot(sS),u=vl.dot(sS);if(l<=0&&u<=0)return n.copy(i);oS.subVectors(e,r);let c=yl.dot(oS),f=vl.dot(oS);if(c>=0&&f<=c)return n.copy(r);let d=l*f-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),n.copy(i).addScaledVector(yl,s);lS.subVectors(e,a);let p=yl.dot(lS),m=vl.dot(lS);if(m>=0&&p<=m)return n.copy(a);let v=p*u-l*m;if(v<=0&&u>=0&&m<=0)return o=u/(u-m),n.copy(i).addScaledVector(vl,o);let g=c*m-p*f;if(g<=0&&f-c>=0&&p-m>=0)return rI.subVectors(a,r),o=(f-c)/(f-c+(p-m)),n.copy(r).addScaledVector(rI,o);let h=1/(g+v+d);return s=v*h,o=d*h,n.copy(i).addScaledVector(yl,s).addScaledVector(vl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$a=class{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint($i.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint($i.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=$i.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,$i):$i.fromBufferAttribute(a,s),$i.applyMatrix4(e.matrixWorld),this.expandByPoint($i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$p.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$p.copy(i.boundingBox)),$p.applyMatrix4(e.matrixWorld),this.union($p)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$i),$i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Uc),jp.subVectors(this.max,Uc),Sl.subVectors(e.a,Uc),_l.subVectors(e.b,Uc),Ml.subVectors(e.c,Uc),!fS(VF,Sl,_l,Ml,jp)))return!1;Xa.subVectors(_l,Sl),Ya.subVectors(Ml,_l),Zs.subVectors(Sl,Ml);let n=[0,-Xa.z,Xa.y,0,-Ya.z,Ya.y,0,-Zs.z,Zs.y,Xa.z,0,-Xa.x,Ya.z,0,-Ya.x,Zs.z,0,-Zs.x,-Xa.y,Xa.x,0,-Ya.y,Ya.x,0,-Zs.y,Zs.x,0];return fS(n,Sl,_l,Ml,jp)?(Zp.crossVectors(Xa,Ya),n=[Zp.x,Zp.y,Zp.z],fS(n,Sl,_l,Ml,jp)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jr=[new z,new z,new z,new z,new z,new z,new z,new z],$i=new z,$p=new $a,Sl=new z,_l=new z,Ml=new z,Xa=new z,Ya=new z,Zs=new z,Uc=new z,jp=new z,Zp=new z,Js=new z,VF=[1,0,0,0,1,0,0,0,1];function fS(t,e,n,i,r){for(let a=0,s=t.length-3;a<=s;a+=3){Js.fromArray(t,a);let o=r.x*Math.abs(Js.x)+r.y*Math.abs(Js.y)+r.z*Math.abs(Js.z),l=e.dot(Js),u=n.dot(Js),c=i.dot(Js);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var Kt=new z,Jp=new We,zF=0,bi=class extends yr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zF++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=ib,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?r_(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Jp.fromBufferAttribute(this,n),Jp.applyMatrix3(e),this.setXY(n,Jp.x,Jp.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix3(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix4(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyNormalMatrix(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.transformDirection(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):IF(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):bF(e,this.array)}};var Kc=class extends bi{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var $c=class extends bi{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Nt=class extends bi{constructor(e,n,i){super(new Float32Array(e),n,i)}},HF=new $a,Bc=new z,hS=new z,ja=class{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):HF.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bc.subVectors(e,this.center);let n=Bc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Bc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hS.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bc.copy(e.center).add(hS)),this.expandByPoint(Bc.copy(e.center).sub(hS))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},GF=0,Li=new mt,pS=new Bn,wl=new z,si=new $a,Oc=new $a,pr=new z,Qp=new z,em=new z,Ln=class t extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GF++}),this.uuid=Md(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(CF(e)?$c:Kc)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ue().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,n,i){return Li.makeTranslation(e,n,i),this.applyMatrix4(Li),this}scale(e,n,i){return Li.makeScale(e,n,i),this.applyMatrix4(Li),this}lookAt(e){return pS.lookAt(e),pS.updateMatrix(),this.applyMatrix4(pS.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wl).negate(),this.translate(wl.x,wl.y,wl.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let a=e[r];n.setXYZ(r,a.x,a.y,a.z||0)}e.length>n.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $a);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let a=n[i];si.setFromBufferAttribute(a),this.morphTargetsRelative?(Qp.addVectors(this.boundingBox.min,si.min),em.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Qp),this.boundingBox.expandByPoint(em)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),n)for(let a=0,s=n.length;a<s;a++){let o=n[a];Oc.setFromBufferAttribute(o),this.morphTargetsRelative?(Qp.addVectors(si.min,Oc.min),em.addVectors(si.max,Oc.max),si.expandByPoint(Qp),si.expandByPoint(em)):(si.expandByPoint(Oc.min),si.expandByPoint(Oc.max))}si.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)pr.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(pr));if(n)for(let a=0,s=n.length;a<s;a++){let o=n[a],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)pr.fromBufferAttribute(o,u),l&&(wl.fromBufferAttribute(e,u),pr.add(wl)),r=Math.max(r,i.distanceToSquared(pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,a=n.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],u=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new z,l[E]=new z;let c=new z,f=new z,d=new z,p=new We,m=new We,v=new We,g=new z,h=new z;function x(E,I,R){u[E]=u[I]=u[R]=1,c.fromBufferAttribute(i,E),f.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),p.fromBufferAttribute(a,E),m.fromBufferAttribute(a,I),v.fromBufferAttribute(a,R),f.sub(c),d.sub(c),m.sub(p),v.sub(p);let k=1/(m.x*v.y-v.x*m.y);isFinite(k)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(k),h.copy(d).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(k),o[E].add(g),o[I].add(g),o[R].add(g),l[E].add(h),l[I].add(h),l[R].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,I=S.length;E<I;++E){let R=S[E],k=R.start,F=R.count;for(let U=k,W=Math.min(e.count,k+F);U<W;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new z,L=new z,C=new z,y=new z;function M(E){C.fromBufferAttribute(r,E),y.copy(C);let I=o[E];_.copy(I),_.sub(C.multiplyScalar(C.dot(I))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),L.crossVectors(y,I);let k=L.dot(l[E])<0?-1:1;s.setXYZW(E,_.x,_.y,_.z,k)}for(let E=0,I=i.count;E<I;++E)u[E]&&M(E);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new bi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new z,a=new z,s=new z,o=new z,l=new z,u=new z,c=new z,f=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,v),s.fromBufferAttribute(n,g),c.subVectors(s,a),f.subVectors(r,a),c.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),u.fromBufferAttribute(i,g),o.add(c),l.add(c),u.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),a.fromBufferAttribute(n,d+1),s.fromBufferAttribute(n,d+2),c.subVectors(s,a),f.subVectors(r,a),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)pr.fromBufferAttribute(e,n),pr.normalize(),e.setXYZ(n,pr.x,pr.y,pr.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,f=o.normalized,d=new u.constructor(l.length*c),p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let h=0;h<c;h++)d[m++]=u[p++]}return new bi(d,c,f)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],u=e(l,i);n.setAttribute(o,u)}let a=this.morphAttributes;for(let o in a){let l=[],u=a[o];for(let c=0,f=u.length;c<f;c++){let d=u[c],p=e(d,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let u=s[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){let p=u[f];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let u in r){let c=r[u];this.setAttribute(u,c.clone(n))}let a=e.morphAttributes;for(let u in a){let c=[],f=a[u];for(let d=0,p=f.length;d<p;d++)c.push(f[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let u=0,c=s.length;u<c;u++){let f=s[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mS=new z,WF=new z,qF=new Ue,ji=class{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=mS.subVectors(i,n).cross(WF.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(mS),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:n.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||qF.getNormalMatrix(e),r=this.coplanarPoint(mS).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},XF=0,Sr=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:XF++}),this.uuid=Md(),this.name="",this.type="Material",this.blending=Gl,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=FS,this.blendDst=NS,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Il,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ZI,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lm,this.stencilZFail=Lm,this.stencilZPass=Lm,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){Pe(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){Pe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new We().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qr=new z,gS=new z,tm=new z,nm=new z,Fl=class{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Qr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Qr.copy(this.origin).addScaledVector(this.direction,n),Qr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){gS.copy(e).add(n).multiplyScalar(.5),tm.copy(n).sub(e).normalize(),nm.copy(this.origin).sub(gS);let a=e.distanceTo(n)*.5,s=-this.direction.dot(tm),o=nm.dot(this.direction),l=-nm.dot(tm),u=nm.lengthSq(),c=Math.abs(1-s*s),f,d,p,m;if(c>0)if(f=s*l-o,d=s*o-l,m=a*c,f>=0)if(d>=-m)if(d<=m){let v=1/c;f*=v,d*=v,p=f*(f+s*d+2*o)+d*(s*f+d+2*l)+u}else d=a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+u;else d=-a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+u;else d<=-m?(f=Math.max(0,-(-s*a+o)),d=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+d*(d+2*l)+u):d<=m?(f=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+u):(f=Math.max(0,-(s*a+o)),d=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+d*(d+2*l)+u);else d=s>0?-a:a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(gS).addScaledVector(tm,d),p}intersectSphere(e,n){if(e.radius<0)return null;Qr.subVectors(e.center,this.origin);let i=Qr.dot(this.direction),r=Qr.dot(Qr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,a,s,o,l,u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(a=(e.min.y-d.y)*c,s=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,s=(e.min.y-d.y)*c),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Qr)!==null}intersectTriangle(e,n,i,r,a){let s=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,f=e.x-s.x,d=e.y-s.y,p=e.z-s.z,m=n.x-s.x,v=n.y-s.y,g=n.z-s.z,h=i.x-s.x,x=i.y-s.y,S=i.z-s.z,_=Math.abs(l),L=Math.abs(u),C=Math.abs(c),y,M,E,I,R,k,F,U,W,B,G,Y;if(_>=L&&_>=C?(E=l,k=f,W=m,Y=h,l>=0?(y=u,M=c,I=d,R=p,F=v,U=g,B=x,G=S):(y=c,M=u,I=p,R=d,F=g,U=v,B=S,G=x)):L>=C?(E=u,k=d,W=v,Y=x,u>=0?(y=c,M=l,I=p,R=f,F=g,U=m,B=S,G=h):(y=l,M=c,I=f,R=p,F=m,U=g,B=h,G=S)):(E=c,k=p,W=g,Y=S,c>=0?(y=l,M=u,I=f,R=d,F=m,U=v,B=h,G=x):(y=u,M=l,I=d,R=f,F=v,U=m,B=x,G=h)),E===0)return null;let q=y/E,Q=M/E,oe=1/E,Se=I-q*k,Ye=R-Q*k,Z=F-q*W,ge=U-Q*W,we=B-q*Y,Ee=G-Q*Y,xe=we*ge-Ee*Z,Oe=Se*Ee-Ye*we,Wt=Z*Ye-ge*Se;if(r){if(xe<0||Oe<0||Wt<0)return null}else if((xe<0||Oe<0||Wt<0)&&(xe>0||Oe>0||Wt>0))return null;let Re=xe+Oe+Wt;if(Re===0)return null;let lt=oe*(xe*k+Oe*W+Wt*Y);return(Re>0?lt<0:lt>0)?null:this.at(lt/Re,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nl=class extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=kS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},aI=new mt,Qs=new Fl,im=new ja,sI=new z,rm=new z,am=new z,sm=new z,oI=new z,lI=new z,uI=new z,om=new We,lm=new We,um=new We,xS=new gt,cm=new gt,cI=new z,dm=new z,Xn=class extends Bn{constructor(e=new Ln,n=new Nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,n);let l=this.morphTargetInfluences;if(s&&l){cm.setScalar(0);for(let u=0,c=s.length;u<c;u++){let f=l[u];f!==0&&(xS.fromBufferAttribute(s[u],n),o?cm.addScaledVector(xS,f):cm.addScaledVector(xS.sub(i),f))}i.add(cm)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),im.copy(i.boundingSphere),im.applyMatrix4(a),Qs.copy(e.ray).recast(e.near),!(im.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(im,sI)===null||Qs.origin.distanceToSquared(sI)>(e.far-e.near)**2))&&(aI.copy(a).invert(),Qs.copy(e.ray).applyMatrix4(aI),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Qs)))}_computeIntersections(e,n,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,u=a.attributes.uv,c=a.attributes.uv1,f=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let g=d[m],h=s[g.materialIndex],x=Math.max(g.start,p.start),S=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=x,L=S;_<L;_+=3){let C=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);r=fm(this,h,e,i,u,c,f,C,y,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){let x=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);r=fm(this,s,e,i,u,c,f,x,S,_),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=d.length;m<v;m++){let g=d[m],h=s[g.materialIndex],x=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=x,L=S;_<L;_+=3){let C=_,y=_+1,M=_+2;r=fm(this,h,e,i,u,c,f,C,y,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,h=v;g<h;g+=3){let x=g,S=g+1,_=g+2;r=fm(this,s,e,i,u,c,f,x,S,_),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function YF(t,e,n,i,r,a,s,o){let l;if(e.side===On?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===ns,o),l===null)return null;dm.copy(o),dm.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(dm);return u<n.near||u>n.far?null:{distance:u,point:dm.clone(),object:t}}function fm(t,e,n,i,r,a,s,o,l,u){t.getVertexAttribute("position",o,rm),t.getVertexAttribute("position",l,am),t.getVertexAttribute("position",u,sm);let c=YF(t,e,n,i,rm,am,sm,cI);if(c){let f=new z;Dl.getBarycoord(cI,rm,am,sm,f),r&&(t.getVertexAttribute("uv",o,om),t.getVertexAttribute("uv",l,lm),t.getVertexAttribute("uv",u,um),c.uv=new We().addScaledVector(om,f.x).addScaledVector(lm,f.y).addScaledVector(um,f.z)),a&&(t.getVertexAttribute("uv1",o,om),t.getVertexAttribute("uv1",l,lm),t.getVertexAttribute("uv1",u,um),c.uv1=new We().addScaledVector(om,f.x).addScaledVector(lm,f.y).addScaledVector(um,f.z)),s&&(t.getVertexAttribute("normal",o,oI),t.getVertexAttribute("normal",l,lI),t.getVertexAttribute("normal",u,uI),c.normal=new z().addScaledVector(oI,f.x).addScaledVector(lI,f.y).addScaledVector(uI,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new z,materialIndex:0};Dl.getNormal(rm,am,sm,d.normal),c.face=d,c.barycoord=f}return c}var Hm=class extends qn{constructor(e=null,n=1,i=1,r,a,s,o,l,u=kt,c=kt,f,d){super(null,s,o,l,u,c,r,a,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var eo=new ja,KF=new We(.5,.5),hm=new z,Za=class{constructor(e=new ji,n=new ji,i=new ji,r=new ji,a=new ji,s=new ji){this.planes=[e,n,i,r,a,s]}set(e,n,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ai,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],u=a[3],c=a[4],f=a[5],d=a[6],p=a[7],m=a[8],v=a[9],g=a[10],h=a[11],x=a[12],S=a[13],_=a[14],L=a[15];if(r[0].setComponents(u-s,p-c,h-m,L-x).normalize(),r[1].setComponents(u+s,p+c,h+m,L+x).normalize(),r[2].setComponents(u+o,p+f,h+v,L+S).normalize(),r[3].setComponents(u-o,p-f,h-v,L-S).normalize(),i)r[4].setComponents(l,d,g,_).normalize(),r[5].setComponents(u-l,p-d,h-g,L-_).normalize();else if(r[4].setComponents(u-l,p-d,h-g,L-_).normalize(),n===Ai)r[5].setComponents(u+l,p+d,h+g,L+_).normalize();else if(n===bl)r[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(e){eo.center.set(0,0,0);let n=KF.distanceTo(e.center);return eo.radius=.7071067811865476+n,eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(hm.x=r.normal.x>0?e.max.x:e.min.x,hm.y=r.normal.y>0?e.max.y:e.min.y,hm.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hm)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dI=new mt,Gm=class t{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let a=n[r];dI.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new Za),i[r].setFromProjectionMatrix(dI,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Za),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new t().copy(this)}};var to=class extends Sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wm=new z,qm=new z,fI=new mt,Vc=new Fl,pm=new ja,yS=new z,hI=new z,Xm=class extends Bn{constructor(e=new Ln,n=new to){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,a=n.count;r<a;r++)Wm.fromBufferAttribute(n,r-1),qm.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Wm.distanceTo(qm);e.setAttribute("lineDistance",new Nt(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pm.copy(i.boundingSphere),pm.applyMatrix4(r),pm.radius+=a,e.ray.intersectsSphere(pm)===!1)return;fI.copy(r).invert(),Vc.copy(e.ray).applyMatrix4(fI);let o=a/r.getMaxScaleOnAxis(),l=o*o,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,s.start),m=Math.min(c.count,s.start+s.count);for(let v=p,g=m-1;v<g;v+=u){let h=c.getX(v),x=c.getX(v+1),S=mm(this,e,Vc,l,h,x,v);S&&n.push(S)}if(this.isLineLoop){let v=c.getX(m-1),g=c.getX(p),h=mm(this,e,Vc,l,v,g,m-1);h&&n.push(h)}}else{let p=Math.max(0,s.start),m=Math.min(d.count,s.start+s.count);for(let v=p,g=m-1;v<g;v+=u){let h=mm(this,e,Vc,l,v,v+1,v);h&&n.push(h)}if(this.isLineLoop){let v=mm(this,e,Vc,l,m-1,p,m-1);v&&n.push(v)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function mm(t,e,n,i,r,a,s){let o=t.geometry.attributes.position;if(Wm.fromBufferAttribute(o,r),qm.fromBufferAttribute(o,a),n.distanceSqToSegment(Wm,qm,yS,hI)>i)return;yS.applyMatrix4(t.matrixWorld);let u=e.ray.origin.distanceTo(yS);if(!(u<e.near||u>e.far))return{distance:u,point:hI.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}var pI=new z,mI=new z,kl=class extends Xm{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let r=0,a=n.count;r<a;r+=2)pI.fromBufferAttribute(n,r),mI.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+pI.distanceTo(mI);e.setAttribute("lineDistance",new Nt(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ul=class extends Sr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gI=new mt,TS=new Fl,gm=new ja,xm=new z,jc=class extends Bn{constructor(e=new Ln,n=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gm.copy(i.boundingSphere),gm.applyMatrix4(r),gm.radius+=a,e.ray.intersectsSphere(gm)===!1)return;gI.copy(r).invert(),TS.copy(e.ray).applyMatrix4(gI);let o=a/r.getMaxScaleOnAxis(),l=o*o,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let m=d,v=p;m<v;m++){let g=u.getX(m);xm.fromBufferAttribute(f,g),xI(xm,g,l,r,e,n,this)}}else{let d=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let m=d,v=p;m<v;m++)xm.fromBufferAttribute(f,m),xI(xm,m,l,r,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function xI(t,e,n,i,r,a,s){let o=TS.distanceSqToPoint(t);if(o<n){let l=new z;TS.closestPointToPoint(t,l),l.applyMatrix4(i);let u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;a.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Zc=class extends qn{constructor(e=[],n=ia,i,r,a,s,o,l,u,c){super(e,n,i,r,a,s,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var na=class extends qn{constructor(e,n,i=Ji,r,a,s,o=kt,l=kt,u,c=xr,f=1){if(c!==xr&&c!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:f};super(d,r,a,s,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},Jc=class extends na{constructor(e,n=Ji,i=ia,r,a,s=kt,o=kt,l,u=xr){let c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,n,i,r,a,s,o,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qc=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ja=class t extends Ln{constructor(e=1,n=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],u=[],c=[],f=[],d=0,p=0;m("z","y","x",-1,-1,i,n,e,s,a,0),m("z","y","x",1,-1,i,n,-e,s,a,1),m("x","z","y",1,1,e,i,n,r,s,2),m("x","z","y",1,-1,e,i,-n,r,s,3),m("x","y","z",1,-1,e,n,i,r,a,4),m("x","y","z",-1,-1,e,n,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(f,2));function m(v,g,h,x,S,_,L,C,y,M,E){let I=_/y,R=L/M,k=_/2,F=L/2,U=C/2,W=y+1,B=M+1,G=0,Y=0,q=new z;for(let Q=0;Q<B;Q++){let oe=Q*R-F;for(let Se=0;Se<W;Se++){let Ye=Se*I-k;q[v]=Ye*x,q[g]=oe*S,q[h]=U,u.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[h]=C>0?1:-1,c.push(q.x,q.y,q.z),f.push(Se/y),f.push(1-Q/M),G+=1}}for(let Q=0;Q<M;Q++)for(let oe=0;oe<y;oe++){let Se=d+oe+W*Q,Ye=d+oe+W*(Q+1),Z=d+(oe+1)+W*(Q+1),ge=d+(oe+1)+W*Q;l.push(Se,Ye,ge),l.push(Ye,Z,ge),Y+=6}o.addGroup(p,Y,E),p+=Y,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ed=class t extends Ln{constructor(e=1,n=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let u=this;r=Math.floor(r),a=Math.floor(a);let c=[],f=[],d=[],p=[],m=0,v=[],g=i/2,h=0;x(),s===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(p,2));function x(){let _=new z,L=new z,C=0,y=(n-e)/i;for(let M=0;M<=a;M++){let E=[],I=M/a,R=I*(n-e)+e;for(let k=0;k<=r;k++){let F=k/r,U=F*l+o,W=Math.sin(U),B=Math.cos(U);L.x=R*W,L.y=-I*i+g,L.z=R*B,f.push(L.x,L.y,L.z),_.set(W,y,B).normalize(),d.push(_.x,_.y,_.z),p.push(F,1-I),E.push(m++)}v.push(E)}for(let M=0;M<r;M++)for(let E=0;E<a;E++){let I=v[E][M],R=v[E+1][M],k=v[E+1][M+1],F=v[E][M+1];(e>0||E!==0)&&(c.push(I,R,F),C+=3),(n>0||E!==a-1)&&(c.push(R,k,F),C+=3)}u.addGroup(h,C,0),h+=C}function S(_){let L=m,C=new We,y=new z,M=0,E=_===!0?e:n,I=_===!0?1:-1;for(let k=1;k<=r;k++)f.push(0,g*I,0),d.push(0,I,0),p.push(.5,.5),m++;let R=m;for(let k=0;k<=r;k++){let U=k/r*l+o,W=Math.cos(U),B=Math.sin(U);y.x=E*B,y.y=g*I,y.z=E*W,f.push(y.x,y.y,y.z),d.push(0,I,0),C.x=W*.5+.5,C.y=B*.5*I+.5,p.push(C.x,C.y),m++}for(let k=0;k<r;k++){let F=L+k,U=R+k;_===!0?c.push(U,U+1,F):c.push(U+1,U,F),M+=3}u.addGroup(h,M,_===!0?1:2),h+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ym=new z,vm=new z,vS=new z,Sm=new Dl,td=class extends Ln{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),a=Math.cos(Am*n),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,u=[0,0,0],c=["a","b","c"],f=new Array(3),d=new Map,p=[];for(let m=0;m<l;m+=3){s?(u[0]=s.getX(m),u[1]=s.getX(m+1),u[2]=s.getX(m+2)):(u[0]=m,u[1]=m+1,u[2]=m+2);let{a:v,b:g,c:h}=Sm;if(v.fromBufferAttribute(o,u[0]),g.fromBufferAttribute(o,u[1]),h.fromBufferAttribute(o,u[2]),Sm.getNormal(vS),f[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,f[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,f[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){let S=(x+1)%3,_=f[x],L=f[S],C=Sm[c[x]],y=Sm[c[S]],M=`${_}_${L}`,E=`${L}_${_}`,I=d.get(E);I?(vS.dot(I.normal)<=a&&(p.push(C.x,C.y,C.z),p.push(y.x,y.y,y.z)),d.set(E,null)):d.has(M)||d.set(M,{index0:u[x],index1:u[S],normal:vS.clone()})}}for(let m of d.values())if(m){let{index0:v,index1:g}=m;ym.fromBufferAttribute(o,v),vm.fromBufferAttribute(o,g),p.push(ym.x,ym.y,ym.z),p.push(vm.x,vm.y,vm.z)}this.setAttribute("position",new Nt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var nd=class t extends Ln{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let a=e/2,s=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,f=e/o,d=n/l,p=[],m=[],v=[],g=[];for(let h=0;h<c;h++){let x=h*d-s;for(let S=0;S<u;S++){let _=S*f-a;m.push(_,-x,0),v.push(0,0,1),g.push(S/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<o;x++){let S=x+u*h,_=x+u*(h+1),L=x+1+u*(h+1),C=x+1+u*h;p.push(S,_,C),p.push(_,L,C)}this.setIndex(p),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var id=class t extends Ln{constructor(e=1,n=.4,i=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],u=[],c=[],f=[],d=new z,p=new z,m=new z;for(let v=0;v<=i;v++){let g=s+v/i*o;for(let h=0;h<=r;h++){let x=h/r*a;p.x=(e+n*Math.cos(g))*Math.cos(x),p.y=(e+n*Math.cos(g))*Math.sin(x),p.z=n*Math.sin(g),u.push(p.x,p.y,p.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(p,d).normalize(),c.push(m.x,m.y,m.z),f.push(h/r),f.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){let h=(r+1)*v+g-1,x=(r+1)*(v-1)+g-1,S=(r+1)*(v-1)+g,_=(r+1)*v+g;l.push(h,x,_),l.push(x,S,_)}this.setIndex(l),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function so(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(yI(r))r.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(yI(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[n][i]=a}else e[n][i]=r.slice();else e[n][i]=r}}return e}function An(t){let e={};for(let n=0;n<t.length;n++){let i=so(t[n]);for(let r in i)e[r]=i[r]}return e}function yI(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function $F(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function a_(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var ub={clone:so,merge:An},jF=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ZF=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_r=class extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jF,this.fragmentShader=ZF,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=$F(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(r.value);break;case"v2":this.uniforms[i].value=new We().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ue().fromArray(r.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ym=class extends _r{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bl=class extends Sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wg,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rd=class extends Bl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Km=class extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$I,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$m=class extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cl(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function _m(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Qa=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],a=n[i-1];e:{t:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=n[++i],e<r)break t}s=n.length;break n}if(!(e>=a)){let o=n[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=n[--i-1],e>=a)break t}s=i,i=0;break n}break e}for(;i<s;){let o=i+s>>>1;e<n[o]?s=o:i=o+1}if(r=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)n[s]=i[a+s];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jm=class extends Qa{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:MS,endingEnd:MS}}intervalChanged_(e,n,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case wS:a=e,o=2*n-i;break;case CS:a=r.length-2,o=n+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wS:s=e,l=2*i-n;break;case CS:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=n}let u=(i-n)*.5,c=this.valueSize;this._weightPrev=u/(n-o),this._weightNext=u/(l-i),this._offsetPrev=a*c,this._offsetNext=s*c}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-n)/(r-n),v=m*m,g=v*m,h=-d*g+2*d*v-d*m,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,S=(-1-p)*g+(1.5+p)*v+.5*m,_=p*g-p*v;for(let L=0;L!==o;++L)a[L]=h*s[c+L]+x*s[u+L]+S*s[l+L]+_*s[f+L];return a}},Zm=class extends Qa{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-n)/(r-n),f=1-c;for(let d=0;d!==o;++d)a[d]=s[u+d]*f+s[l+d]*c;return a}},Jm=class extends Qa{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qm=class extends Qa{interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this.inTangents,f=this.outTangents;if(!c||!f){let m=(i-n)/(r-n),v=1-m;for(let g=0;g!==o;++g)a[g]=s[u+g]*v+s[l+g]*m;return a}let d=o*2,p=e-1;for(let m=0;m!==o;++m){let v=s[u+m],g=s[l+m],h=p*d+m*2,x=f[h],S=f[h+1],_=e*d+m*2,L=c[_],C=c[_+1],y=QF(i,n,x,L,r);a[m]=cb(y,v,S,C,g)}return a}};function cb(t,e,n,i,r){let a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*r}function JF(t,e,n,i,r){let a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(r-i)}function QF(t,e,n,i,r){let a=(t-e)/(r-e);for(let s=0;s<8;s++){let o=cb(a,e,n,i,r)-t;if(Math.abs(o)<1e-10)break;let l=JF(a,e,n,i,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var ui=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cl(n,this.TimeBufferType),this.values=Cl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Cl(e.times,Array),values:Cl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),_m(e.settings)&&(i.settings={inTangents:Cl(e.settings.inTangents,Array),outTangents:Cl(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new Qm(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case zc:n=this.InterpolantFactoryMethodDiscrete;break;case Um:n=this.InterpolantFactoryMethodLinear;break;case Tm:n=this.InterpolantFactoryMethodSmooth;break;case _S:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zc;case this.InterpolantFactoryMethodLinear:return Um;case this.InterpolantFactoryMethodSmooth:return Tm;case this.InterpolantFactoryMethodBezier:return _S}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;_m(this.settings)&&(vI(this.settings.inTangents,e),vI(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;_m(this.settings)&&(SI(this.settings.inTangents,e),SI(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>n;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ne("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&LF(r))for(let o=0,l=r.length;o!==l;++o){let u=r[o];if(isNaN(u)){Ne("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Tm,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(r)l=!0;else{let f=o*i,d=f-i,p=f+i;for(let m=0;m!==i;++m){let v=n[f+m];if(v!==n[d+m]||v!==n[p+m]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let f=o*i,d=s*i;for(let p=0;p!==i;++p)n[d+p]=n[f+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,u=0;u!==i;++u)n[l+u]=n[o+u];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=n.slice(0,s*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,_m(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function vI(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function SI(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Um;var es=class extends ui{constructor(e,n,i){super(e,n,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=zc;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var eg=class extends ui{constructor(e,n,i,r){super(e,n,i,r)}};eg.prototype.ValueTypeName="color";var tg=class extends ui{constructor(e,n,i,r){super(e,n,i,r)}};tg.prototype.ValueTypeName="number";var ng=class extends Qa{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),u=e*o;for(let c=u+o;u!==c;u+=4)vr.slerpFlat(a,0,s,u-o,s,u,l);return a}},ad=class extends ui{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new ng(this.times,this.values,this.getValueSize(),e)}};ad.prototype.ValueTypeName="quaternion";ad.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends ui{constructor(e,n,i){super(e,n,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=zc;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ig=class extends ui{constructor(e,n,i,r){super(e,n,i,r)}};ig.prototype.ValueTypeName="vector";var rg=class{constructor(e,n,i){let r=this,a=!1,s=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,a===!1&&r.onStart!==void 0&&r.onStart(c,s,o),a=!0},this.itemEnd=function(c){s++,r.onProgress!==void 0&&r.onProgress(c,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return u.push(c,f),this},this.removeHandler=function(c){let f=u.indexOf(c);return f!==-1&&u.splice(f,2),this},this.getHandler=function(c){for(let f=0,d=u.length;f<d;f+=2){let p=u[f],m=u[f+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},db=new rg,ag=class{constructor(e){this.manager=e!==void 0?e:db,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,a){i.load(e,r,n,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ag.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ol=class extends Bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var SS=new mt,_I=new z,MI=new z,sd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;_I.setFromMatrixPosition(e.matrixWorld),n.position.copy(_I),MI.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(MI),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){SS.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(SS,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,u=r?r.y/a.y:0;e.coordinateSystem===bl||e.reversedDepth?n.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(SS)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mm=new z,wm=new vr,mr=new z,od=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mm,wm,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mm,wm,mr.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Mm,wm,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mm,wm,mr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ka=new z,wI=new We,CI=new We,Tn=class extends od{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Bm*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Am*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bm*2*Math.atan(Math.tan(Am*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ka.x,Ka.y).multiplyScalar(-e/Ka.z),Ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ka.x,Ka.y).multiplyScalar(-e/Ka.z)}getViewSize(e,n){return this.getViewBounds(e,wI,CI),n.subVectors(CI,wI)}setViewOffset(e,n,i,r,a,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Am*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,u=s.fullHeight;a+=s.offsetX*r/l,n-=s.offsetY*i/u,r*=s.width/l,i*=s.height/u}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var LS=class extends sd{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Vl=class extends Ol{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new LS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},ld=class extends od{constructor(e=-1,n=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,s=a+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},AS=class extends sd{constructor(){super(new ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ud=class extends Ol{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new AS}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},cd=class extends Ol{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Tl=-90,Ll=1,zl=class extends Bn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(Tl,Ll,e,n);r.layers=this.layers,this.add(r);let a=new Tn(Tl,Ll,e,n);a.layers=this.layers,this.add(a);let s=new Tn(Tl,Ll,e,n);s.layers=this.layers,this.add(s);let o=new Tn(Tl,Ll,e,n);o.layers=this.layers,this.add(o);let l=new Tn(Tl,Ll,e,n);l.layers=this.layers,this.add(l);let u=new Tn(Tl,Ll,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,a,s,o,l]=n;for(let u of n)this.remove(u);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(f,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},sg=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var s_="\\[\\]\\.:\\/",e3=new RegExp("["+s_+"]","g"),o_="[^"+s_+"]",t3="[^"+s_.replace("\\.","")+"]",n3=/((?:WC+[\/:])*)/.source.replace("WC",o_),i3=/(WCOD+)?/.source.replace("WCOD",t3),r3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",o_),a3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",o_),s3=new RegExp("^"+n3+i3+r3+a3+"$"),o3=["material","materials","bones","map"],Cm=["__proto__","constructor","prototype"],IS=class{constructor(e,n,i){let r=i||St.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},St=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e3,"")}static parseTrackName(e){let n=s3.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);o3.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,a=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cm.includes(i)||Cm.includes(n.objectIndex)||Cm.includes(r)||Cm.includes(a)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let s=e[r];if(s===void 0){let u=n.nodeName;Ne("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(s[a]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=IS;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tZ=new Float32Array(1);var dd=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Pe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};var bS=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let a=this.elements;return a[0]=e,a[2]=n,a[1]=i,a[3]=r,this}};var fd=class extends kl{constructor(e=10,n=10,i=4473924,r=8947848){i=new Ve(i),r=new Ve(r);let a=n/2,s=e/n,o=e/2,l=[],u=[];for(let d=0,p=0,m=-o;d<=n;d++,m+=s){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let v=d===a?i:r;v.toArray(u,p),p+=3,v.toArray(u,p),p+=3,v.toArray(u,p),p+=3,v.toArray(u,p),p+=3}let c=new Ln;c.setAttribute("position",new Nt(l,3)),c.setAttribute("color",new Nt(u,3));let f=new to({vertexColors:!0,toneMapped:!1});super(c,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function l_(t,e,n,i){let r=l3(i);switch(n){case jS:return t*e;case JS:return t*e/r.components*r.byteLength;case dg:return t*e/r.components*r.byteLength;case rs:return t*e*2/r.components*r.byteLength;case fg:return t*e*2/r.components*r.byteLength;case ZS:return t*e*3/r.components*r.byteLength;case er:return t*e*4/r.components*r.byteLength;case hg:return t*e*4/r.components*r.byteLength;case gd:case xd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case yd:case vd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case mg:case xg:return Math.max(t,16)*Math.max(e,8)/4;case pg:case gg:return Math.max(t,8)*Math.max(e,8)/2;case yg:case vg:case _g:case Mg:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Sg:case Sd:case wg:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Cg:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Tg:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Lg:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ag:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ig:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case bg:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Eg:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Pg:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Rg:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Dg:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Fg:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ng:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case kg:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Ug:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Bg:case Og:case Vg:return Math.ceil(t/4)*Math.ceil(e/4)*16;case zg:case Hg:return Math.ceil(t/4)*Math.ceil(e/4)*8;case _d:case Gg:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function l3(t){switch(t){case Yn:case XS:return{byteLength:1,components:1};case Wl:case YS:case Qi:return{byteLength:2,components:1};case ug:case cg:return{byteLength:2,components:4};case Ji:case lg:case Ei:return{byteLength:4,components:1};case KS:case $S:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Db(){let t=null,e=!1,n=null,i=null;function r(a,s){i=t.requestAnimationFrame(r),n(a,s)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function c3(t){let e=new WeakMap;function n(l,u){let c=l.array,f=l.usage,d=c.byteLength,p=t.createBuffer();t.bindBuffer(u,p),t.bufferData(u,c,f),l.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=t.HALF_FLOAT;else if(c instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,u,c){let f=u.array,d=u.updateRanges;if(t.bindBuffer(c,l),d.length===0)t.bufferSubData(c,0,f);else{d.sort(r);let p=0;for(let m=1;m<d.length;m++){let v=d[p],g=d[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,v=d.length;m<v;m++){let g=d[m];t.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l,u){return l.start-u.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(t.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,n(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:a,remove:s,update:o}}var d3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,h3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,y3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,S3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,C3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,T3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,L3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,A3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,F3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,k3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V3="gl_FragColor = linearToOutputTexel( gl_FragColor );",z3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,G3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,q3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Y3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eN=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tN=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,nN=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,iN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rN=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sN=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oN=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lN=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,uN=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cN=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fN=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,hN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,SN=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_N=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CN=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,TN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LN=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,AN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bN=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,EN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DN=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,FN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ON=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,VN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XN=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,YN=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,KN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$N=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZN=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,JN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QN=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ek=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tk=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nk=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ik=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rk=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ak=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ok=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lk=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uk=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ck=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dk=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hk=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mk=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gk=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xk=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yk=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vk=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sk=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_k=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mk=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wk=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ck=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Tk=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lk=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ak=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ik=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bk=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ek=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pk=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rk=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dk=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fk=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nk=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kk=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uk=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bk=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ok=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vk=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zk=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hk=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gk=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:d3,alphahash_pars_fragment:f3,alphamap_fragment:h3,alphamap_pars_fragment:p3,alphatest_fragment:m3,alphatest_pars_fragment:g3,aomap_fragment:x3,aomap_pars_fragment:y3,batching_pars_vertex:v3,batching_vertex:S3,begin_vertex:_3,beginnormal_vertex:M3,bsdfs:w3,iridescence_fragment:C3,bumpmap_pars_fragment:T3,clipping_planes_fragment:L3,clipping_planes_pars_fragment:A3,clipping_planes_pars_vertex:I3,clipping_planes_vertex:b3,color_fragment:E3,color_pars_fragment:P3,color_pars_vertex:R3,color_vertex:D3,common:F3,defaultnormal_vertex:N3,displacementmap_pars_vertex:k3,displacementmap_vertex:U3,emissivemap_fragment:B3,emissivemap_pars_fragment:O3,colorspace_fragment:V3,colorspace_pars_fragment:z3,envmap_fragment:H3,envmap_common_pars_fragment:G3,envmap_pars_fragment:W3,envmap_pars_vertex:q3,envmap_physical_pars_fragment:nN,envmap_vertex:X3,fog_vertex:Y3,fog_pars_vertex:K3,fog_fragment:$3,fog_pars_fragment:j3,gradientmap_pars_fragment:Z3,lightmap_pars_fragment:J3,lights_lambert_fragment:Q3,lights_lambert_pars_fragment:eN,lights_pars_begin:tN,lights_toon_fragment:iN,lights_toon_pars_fragment:rN,lights_phong_fragment:aN,lights_phong_pars_fragment:sN,lights_physical_fragment:oN,lights_physical_pars_fragment:lN,lights_fragment_begin:uN,lights_fragment_maps:cN,lights_fragment_end:dN,lightprobes_pars_fragment:fN,logdepthbuf_fragment:hN,logdepthbuf_pars_fragment:pN,logdepthbuf_pars_vertex:mN,logdepthbuf_vertex:gN,map_fragment:xN,map_pars_fragment:yN,map_particle_fragment:vN,map_particle_pars_fragment:SN,metalnessmap_fragment:_N,metalnessmap_pars_fragment:MN,morphinstance_vertex:wN,morphcolor_vertex:CN,morphnormal_vertex:TN,morphtarget_pars_vertex:LN,morphtarget_vertex:AN,normal_fragment_begin:IN,normal_fragment_maps:bN,normal_pars_fragment:EN,normal_pars_vertex:PN,normal_vertex:RN,normalmap_pars_fragment:DN,clearcoat_normal_fragment_begin:FN,clearcoat_normal_fragment_maps:NN,clearcoat_pars_fragment:kN,iridescence_pars_fragment:UN,opaque_fragment:BN,packing:ON,premultiplied_alpha_fragment:VN,project_vertex:zN,dithering_fragment:HN,dithering_pars_fragment:GN,roughnessmap_fragment:WN,roughnessmap_pars_fragment:qN,shadowmap_pars_fragment:XN,shadowmap_pars_vertex:YN,shadowmap_vertex:KN,shadowmask_pars_fragment:$N,skinbase_vertex:jN,skinning_pars_vertex:ZN,skinning_vertex:JN,skinnormal_vertex:QN,specularmap_fragment:ek,specularmap_pars_fragment:tk,tonemapping_fragment:nk,tonemapping_pars_fragment:ik,transmission_fragment:rk,transmission_pars_fragment:ak,uv_pars_fragment:sk,uv_pars_vertex:ok,uv_vertex:lk,worldpos_vertex:uk,background_vert:ck,background_frag:dk,backgroundCube_vert:fk,backgroundCube_frag:hk,cube_vert:pk,cube_frag:mk,depth_vert:gk,depth_frag:xk,distance_vert:yk,distance_frag:vk,equirect_vert:Sk,equirect_frag:_k,linedashed_vert:Mk,linedashed_frag:wk,meshbasic_vert:Ck,meshbasic_frag:Tk,meshlambert_vert:Lk,meshlambert_frag:Ak,meshmatcap_vert:Ik,meshmatcap_frag:bk,meshnormal_vert:Ek,meshnormal_frag:Pk,meshphong_vert:Rk,meshphong_frag:Dk,meshphysical_vert:Fk,meshphysical_frag:Nk,meshtoon_vert:kk,meshtoon_frag:Uk,points_vert:Bk,points_frag:Ok,shadow_vert:Vk,shadow_frag:zk,sprite_vert:Hk,sprite_frag:Gk},Td=class extends li{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Zc(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ja(5,5,5),a=new _r({name:"CubemapFromEquirect",uniforms:so(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:no});a.uniforms.tEquirect.value=n;let s=new Xn(r,a),o=n.minFilter;return n.minFilter===ro&&(n.minFilter=Un),new zl(1,10,this).update(e,s),n.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(a)}},Kg=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new zl(1,10,null),this._boxMesh=new Xn(new Ja(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===ia||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=hb(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fb(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=n;let s=e.width>>n;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hb(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fb(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $g(t,e,n){return new Td(t,{minFilter:ro,generateMipmaps:e,type:Qi,colorSpace:Hc,depthBuffer:n})}function Xl(t,e,n){return new _r({name:t,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:n,side:On,blending:no,depthTest:!1,depthWrite:!1})}function fb(t){return Xl(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hb(t){return Xl(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wk=256,pb=256,qk=512,d_=class{constructor(e){this._cubeMapGenerator=new Kg(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let r=n*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(qg(6/a),16),Wk),o=Math.min(2*s,pb),l=2/o,u=2/s,c=Math.max(Math.sqrt(Math.max(a*a-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=$g(s,!1,!1),i.texture.minFilter=Un);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Xk());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=s>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,r=e.mapping===ia||e.mapping===is?n[0].width||n[0].image.width:n.width/8,a=Math.min(Math.max(qg(r),pb),qk);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$g(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Xk(){return Xl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var me={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Lr={basic:{uniforms:An([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:An([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:An([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:An([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:An([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ve(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:An([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:An([me.points,me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:An([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:An([me.common,me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:An([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:An([me.sprite,me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:An([me.common,me.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:An([me.lights,me.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Lr.physical={uniforms:An([Lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Xg={r:0,b:0,g:0},Yk=new mt,Fb=new Ue;Fb.set(-1,0,0,0,1,0,0,0,1);function Kk(t,e,n,i,r,a){let s=new Ve(0),o=r===!0?0:1,l,u,c=null,f=0,d=null,p=new WeakMap,m=null;function v(L){let C=L.isScene===!0?L.background:null;if(C&&C.isTexture){let y=C.mapping;(y===ia||y===is||y===pd||y===md)&&L.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=g(L):C=e.get(C)}return C}function g(L){let C=L.background,y=p.get(L);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(L,y));let M=L.backgroundBlurriness;if(y.texture!==C||y.version!==C.pmremVersion||y.blurriness!==M){let E=C.image;if(!(E&&(C.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new d_(t)),y.renderTarget=m.fromTexture(C,M,y.renderTarget),y.texture!==C&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),C.addEventListener("dispose",y.onTextureDispose),y.texture=C),y.version=C.pmremVersion,y.blurriness=M}return y.renderTarget.texture}function h(L){let C=!1,y=v(L);y===null?S(s,o):y&&y.isColor&&(S(y,1),C=!0);let M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(t.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(L,C){let y=v(C);y&&y.isCubeTexture?(u===void 0&&(u=new Xn(new Ja(1,1,1),new _r({name:"BackgroundCubeMaterial",uniforms:so(Lr.backgroundCube.uniforms),vertexShader:Lr.backgroundCube.vertexShader,fragmentShader:Lr.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yk.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Fb),u.material.toneMapped=nt.getTransfer(y.colorSpace)!==ot,(c!==y||f!==y.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=y,f=y.version,d=t.toneMapping),u.layers.enableAll(),L.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xn(new nd(2,2),new _r({name:"BackgroundMaterial",uniforms:so(Lr.background.uniforms),vertexShader:Lr.background.vertexShader,fragmentShader:Lr.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=nt.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||f!==y.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=y,f=y.version,d=t.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function S(L,C){L.getRGB(Xg,a_(t)),n.buffers.color.setClear(Xg.r,Xg.g,Xg.b,C,a)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return s},setClearColor:function(L,C=1){s.set(L),o=C,S(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,S(s,o)},render:h,addToRenderList:x,dispose:_}}function $k(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),a=r,s=!1;function o(R,k,F,U,W){let B=!1,G=f(R,U,F,k);a!==G&&(a=G,u(a.object)),B=p(R,U,F,W),B&&m(R,U,F,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(B||s)&&(s=!1,_(R,k,F,U),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function u(R){return t.bindVertexArray(R)}function c(R){return t.deleteVertexArray(R)}function f(R,k,F,U){let W=U.wireframe===!0,B=i[k.id];B===void 0&&(B={},i[k.id]=B);let G=R.isInstancedMesh===!0?R.id:0,Y=B[G];Y===void 0&&(Y={},B[G]=Y);let q=Y[F.id];q===void 0&&(q={},Y[F.id]=q);let Q=q[W];return Q===void 0&&(Q=d(l()),q[W]=Q),Q}function d(R){let k=[],F=[],U=[];for(let W=0;W<n;W++)k[W]=0,F[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:U,object:R,attributes:{},index:null}}function p(R,k,F,U){let W=a.attributes,B=k.attributes,G=0,Y=F.getAttributes();for(let q in Y)if(Y[q].location>=0){let oe=W[q],Se=B[q];if(Se===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Se=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Se=R.instanceColor)),oe===void 0||oe.attribute!==Se||Se&&oe.data!==Se.data)return!0;G++}return a.attributesNum!==G||a.index!==U}function m(R,k,F,U){let W={},B=k.attributes,G=0,Y=F.getAttributes();for(let q in Y)if(Y[q].location>=0){let oe=B[q];oe===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor));let Se={};Se.attribute=oe,oe&&oe.data&&(Se.data=oe.data),W[q]=Se,G++}a.attributes=W,a.attributesNum=G,a.index=U}function v(){let R=a.newAttributes;for(let k=0,F=R.length;k<F;k++)R[k]=0}function g(R){h(R,0)}function h(R,k){let F=a.newAttributes,U=a.enabledAttributes,W=a.attributeDivisors;F[R]=1,U[R]===0&&(t.enableVertexAttribArray(R),U[R]=1),W[R]!==k&&(t.vertexAttribDivisor(R,k),W[R]=k)}function x(){let R=a.newAttributes,k=a.enabledAttributes;for(let F=0,U=k.length;F<U;F++)k[F]!==R[F]&&(t.disableVertexAttribArray(F),k[F]=0)}function S(R,k,F,U,W,B,G){G===!0?t.vertexAttribIPointer(R,k,F,W,B):t.vertexAttribPointer(R,k,F,U,W,B)}function _(R,k,F,U){v();let W=U.attributes,B=F.getAttributes(),G=k.defaultAttributeValues;for(let Y in B){let q=B[Y];if(q.location>=0){let Q=W[Y];if(Q===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let oe=Q.normalized,Se=Q.itemSize,Ye=e.get(Q);if(Ye===void 0)continue;let Z=Ye.buffer,ge=Ye.type,we=Ye.bytesPerElement,Ee=ge===t.INT||ge===t.UNSIGNED_INT||Q.gpuType===lg;if(Q.isInterleavedBufferAttribute){let xe=Q.data,Oe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Wt=Q.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Re=0;Re<q.locationSize;Re++)h(q.location+Re,xe.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Re=0;Re<q.locationSize;Re++)g(q.location+Re);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let Re=0;Re<q.locationSize;Re++)S(q.location+Re,Se/q.locationSize,ge,oe,Oe*we,(Wt+Se/q.locationSize*Re)*we,Ee)}else{if(Q.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)h(q.location+xe,Q.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xe=0;xe<q.locationSize;xe++)g(q.location+xe);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let xe=0;xe<q.locationSize;xe++)S(q.location+xe,Se/q.locationSize,ge,oe,Se*we,Se/q.locationSize*xe*we,Ee)}}else if(G!==void 0){let oe=G[Y];if(oe!==void 0)switch(oe.length){case 2:t.vertexAttrib2fv(q.location,oe);break;case 3:t.vertexAttrib3fv(q.location,oe);break;case 4:t.vertexAttrib4fv(q.location,oe);break;default:t.vertexAttrib1fv(q.location,oe)}}}}x()}function L(){E();for(let R in i){let k=i[R];for(let F in k){let U=k[F];for(let W in U){let B=U[W];for(let G in B)c(B[G].object),delete B[G];delete U[W]}}delete i[R]}}function C(R){if(i[R.id]===void 0)return;let k=i[R.id];for(let F in k){let U=k[F];for(let W in U){let B=U[W];for(let G in B)c(B[G].object),delete B[G];delete U[W]}}delete i[R.id]}function y(R){for(let k in i){let F=i[k];for(let U in F){let W=F[U];if(W[R.id]===void 0)continue;let B=W[R.id];for(let G in B)c(B[G].object),delete B[G];delete W[R.id]}}}function M(R){for(let k in i){let F=i[k],U=R.isInstancedMesh===!0?R.id:0,W=F[U];if(W!==void 0){for(let B in W){let G=W[B];for(let Y in G)c(G[Y].object),delete G[Y];delete W[B]}delete F[U],Object.keys(F).length===0&&delete i[k]}}}function E(){I(),s=!0,a!==r&&(a=r,u(a.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:I,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function jk(t,e,n){let i;function r(l){i=l}function a(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function s(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];n.update(d,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Zk(t,e,n,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(y){return!(y!==er&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Yn&&y!==Ei&&!M&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp",c=l(u);c!==u&&(Pe("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),L=t.getParameter(t.MAX_SAMPLES),C=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:L,samples:C}}function Jk(t){let e=this,n=null,i=0,r=!1,a=!1,s=new ji,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){n=c(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,h=t.get(f);if(!r||m===null||m.length===0||a&&!g)a?c(null):u();else{let x=a?0:i,S=x*4,_=h.clippingState||null;l.value=_,_=c(m,d,S,p);for(let L=0;L!==S;++L)_[L]=n[L];h.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,p,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let h=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<h)&&(g=new Float32Array(h));for(let S=0,_=p;S!==v;++S,_+=4)s.copy(f[S]).applyMatrix4(x,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var mb=256,Qk=3,eU=20,Nb=256,kb=16,tU=3,nU=new z,iU=new Ve,jg=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kg(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,a={}){let{size:s=256,position:o=nU}=a,l=this._renderer;this._setSize(s);let u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(iU));let g=new zl(i,r,c);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,e.background=v,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(mb,qg(e))}_fromTexture(e,n){e.mapping===ia||e.mapping===is?this._setSize(e.image.length===0?mb:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=$g(e,!1,!1),i=Math.log2(e)-Qk;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$g(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rU(),this._integrationMaterial=aU());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/kb);for(let s=0;s<=i;s++){let o=t.lodToRoughness(s,i);if(s>i-tU)a.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(Nb*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=sU());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function rU(){return Xl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nb}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function aU(){return Xl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kb}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sU(){return Xl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eU}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function oU(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?s(d):a(d)}function a(d){if(d&&d.isTexture){let p=d.mapping;if(p===pd||p===md)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Td(m.height);return v.fromEquirectangularTexture(t,d),e.set(d,v),d.addEventListener("dispose",u),o(v.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===pd||p===md,v=p===ia||p===is;if(m||v){let g=n.get(d),h=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return i===null&&(i=new jg(t)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new jg(t)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function o(d,p){return p===pd?d.mapping=ia:p===md&&(d.mapping=is),d}function l(d){let p=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=n.get(p);m!==void 0&&(n.delete(p),m.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function lU(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Ii("WebGLRenderer: "+i+" extension not supported."),r}}}function uU(t,e,n,i){let r={},a=new WeakMap,s=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],s.unregister(m);let v=a.get(m);v&&(e.remove(v),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function u(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),s.register(v,v.id,v),n.memory.geometries++),v}function c(m){let v=m.attributes;for(let g in v)e.update(v[g],t.ARRAY_BUFFER)}function f(m){let v=m.index,g=m.attributes.position,h=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,S=g.count>=65535?$c:Kc,_=new S(Math.ceil(x/3)*6,1),L=_.array;if(v!==null){let y=v.array;h=v.version;for(let M=0,E=0;M<x;M+=3){let I=y[M+0],R=y[M+1],k=y[M+2];L[E++]=I,L[E++]=R,L[E++]=R,L[E++]=k,L[E++]=k,L[E++]=I}}else{h=g.version;for(let y=0,M=0;y<x;y+=3){let E=y+0,I=y+1,R=y+2;L[M++]=E,L[M++]=I,L[M++]=I,L[M++]=R,L[M++]=R,L[M++]=E}}_.version=h;let C=a.get(m);C&&e.remove(C),a.set(m,_)}function d(m){let v=a.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&f(m)}else f(m);return a.get(m)}function p(){for(let m in r){let v=r[m].deref();v!==void 0&&l(v)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function cU(t,e,n){let i;function r(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,d){t.drawElements(i,d,a,f*s),n.update(d,i,1)}function u(f,d,p){p!==0&&(t.drawElementsInstanced(i,d,a,f*s,p),n.update(d,i,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,f,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];n.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function dU(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:Ne("WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function fU(t,e,n){let i=new WeakMap,r=new gt;function a(s,o,l){let u=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==f){let E=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,L=1;_>e.maxTextureSize&&(L=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*L*4*f),y=new qc(C,_,L,f);y.type=Ei,y.needsUpdate=!0;let M=S*4;for(let I=0;I<f;I++){let R=g[I],k=h[I],F=x[I],U=_*L*4*I;for(let W=0;W<R.count;W++){let B=W*M;p===!0&&(r.fromBufferAttribute(R,W),C[U+B+0]=r.x,C[U+B+1]=r.y,C[U+B+2]=r.z,C[U+B+3]=0),m===!0&&(r.fromBufferAttribute(k,W),C[U+B+4]=r.x,C[U+B+5]=r.y,C[U+B+6]=r.z,C[U+B+7]=0),v===!0&&(r.fromBufferAttribute(F,W),C[U+B+8]=r.x,C[U+B+9]=r.y,C[U+B+10]=r.z,C[U+B+11]=F.itemSize===4?r.w:1)}}d={count:f,texture:y,size:new We(_,L)},i.set(o,d),o.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let p=0;for(let v=0;v<u.length;v++)p+=u[v];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:a}}function hU(t,e,n,i,r){let a=new WeakMap;function s(u){let c=r.render.frame,f=u.geometry,d=e.get(u,f);if(a.get(d)!==c&&(e.update(d),a.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),a.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),a.set(u,c))),u.isSkinnedMesh){let p=u.skeleton;a.get(p)!==c&&(p.update(),a.set(p,c))}return d}function o(){a=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var pU={[US]:"LINEAR_TONE_MAPPING",[BS]:"REINHARD_TONE_MAPPING",[OS]:"CINEON_TONE_MAPPING",[VS]:"ACES_FILMIC_TONE_MAPPING",[HS]:"AGX_TONE_MAPPING",[GS]:"NEUTRAL_TONE_MAPPING",[zS]:"CUSTOM_TONE_MAPPING"};function mU(t,e,n,i,r,a){let s=new li(e,n,{type:t,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Ln;c.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new Ym({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Xn(c,f),p=new ld(-1,1,1,-1,0,1),m=null,v=null,g=!1,h,x=null,S=[],_=!1,L=performance.now();this.setSize=function(C,y){s.setSize(C,y),o!==null&&o.setSize(C,y),l!==null&&l.setSize(C,y);for(let M=0;M<S.length;M++){let E=S[M];E.setSize&&E.setSize(C,y)}},this.setEffects=function(C){S=C,_=S.length>0&&S[0].isRenderPass===!0;let y=s.width,M=s.height;S.length>0&&o===null&&(o=new li(y,M,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new li(y,M,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&S.some(I=>I.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&u===null&&(u=new na(y,M),a===!0&&(u.format=Cr,u.type=ao)),s.dispose(),s.depthTexture=E?u:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(y,M),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(C,y){if(g||C.toneMapping===wr&&S.length===0)return!1;if(x=y,y!==null){let M=y.width,E=y.height;(s.width!==M||s.height!==E)&&this.setSize(M,E)}return _===!1&&C.setRenderTarget(s),h=C.toneMapping,C.toneMapping=wr,!0},this.hasRenderPass=function(){return _},this.end=function(C){C.toneMapping=h,g=!0;let y=performance.now(),M=(y-L)/1e3;L=y;let E=s,I=o;for(let R=0;R<S.length;R++){let k=S[R];k.enabled!==!1&&(k.render(C,I,E,M),k.needsSwap!==!1&&(E=I,I=I===o?l:o))}if(m!==C.outputColorSpace||v!==C.toneMapping){m=C.outputColorSpace,v=C.toneMapping,f.defines={},nt.getTransfer(m)===ot&&(f.defines.SRGB_TRANSFER="");let R=pU[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,C.setRenderTarget(x),C.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),f.dispose()}}var Ub=new qn,Bb=new na(1,1),Ob=new Jc(1),Vb=new qc,zb=new zm,Hb=new Zc,gb=[],xb=[],yb=new Float32Array(16),vb=new Float32Array(9),Sb=new Float32Array(4);function Yl(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,a=gb[r];if(a===void 0&&(a=new Float32Array(r),gb[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=n,t[s].toArray(a,o)}return a}function nn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Jg(t,e){let n=xb[e];n===void 0&&(n=new Int32Array(e),xb[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gU(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function xU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function yU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function vU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function SU(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;Sb.set(i),t.uniformMatrix2fv(this.addr,!1,Sb),rn(n,i)}}function _U(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;vb.set(i),t.uniformMatrix3fv(this.addr,!1,vb),rn(n,i)}}function MU(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;yb.set(i),t.uniformMatrix4fv(this.addr,!1,yb),rn(n,i)}}function wU(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function CU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function TU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function LU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function AU(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function IU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function bU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function EU(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function Qg(t){return t.version===0&&(t.compareFunction=t_,t.needsUpdate=!0),t}function PU(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let a;this.type===t.SAMPLER_2D_SHADOW?a=Qg(Bb):a=Ub,n.setTexture2D(e||a,r)}function RU(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||zb,r)}function DU(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Qg(Ob):a=Hb,n.setTextureCube(e||a,r)}function FU(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Vb,r)}function NU(t){switch(t){case 5126:return gU;case 35664:return xU;case 35665:return yU;case 35666:return vU;case 35674:return SU;case 35675:return _U;case 35676:return MU;case 5124:case 35670:return wU;case 35667:case 35671:return CU;case 35668:case 35672:return TU;case 35669:case 35673:return LU;case 5125:return AU;case 36294:return IU;case 36295:return bU;case 36296:return EU;case 35678:case 36198:case 36298:case 36306:case 35682:return PU;case 35679:case 36299:case 36307:return RU;case 35680:case 36300:case 36308:case 36293:return DU;case 36289:case 36303:case 36311:case 36292:return FU}}function kU(t,e){t.uniform1fv(this.addr,e)}function UU(t,e){let n=Yl(e,this.size,2);t.uniform2fv(this.addr,n)}function BU(t,e){let n=Yl(e,this.size,3);t.uniform3fv(this.addr,n)}function OU(t,e){let n=Yl(e,this.size,4);t.uniform4fv(this.addr,n)}function VU(t,e){let n=Yl(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function zU(t,e){let n=Yl(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function HU(t,e){let n=Yl(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function GU(t,e){t.uniform1iv(this.addr,e)}function WU(t,e){t.uniform2iv(this.addr,e)}function qU(t,e){t.uniform3iv(this.addr,e)}function XU(t,e){t.uniform4iv(this.addr,e)}function YU(t,e){t.uniform1uiv(this.addr,e)}function KU(t,e){t.uniform2uiv(this.addr,e)}function $U(t,e){t.uniform3uiv(this.addr,e)}function jU(t,e){t.uniform4uiv(this.addr,e)}function ZU(t,e,n){let i=this.cache,r=e.length,a=Jg(n,r);nn(i,a)||(t.uniform1iv(this.addr,a),rn(i,a));let s;this.type===t.SAMPLER_2D_SHADOW?s=Qg(Bb):s=Ub;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||s,a[o])}function JU(t,e,n){let i=this.cache,r=e.length,a=Jg(n,r);nn(i,a)||(t.uniform1iv(this.addr,a),rn(i,a));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||zb,a[s])}function QU(t,e,n){let i=this.cache,r=e.length,a=Jg(n,r);nn(i,a)||(t.uniform1iv(this.addr,a),rn(i,a));let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Qg(Ob):s=Hb;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||s,a[o])}function eB(t,e,n){let i=this.cache,r=e.length,a=Jg(n,r);nn(i,a)||(t.uniform1iv(this.addr,a),rn(i,a));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||Vb,a[s])}function tB(t){switch(t){case 5126:return kU;case 35664:return UU;case 35665:return BU;case 35666:return OU;case 35674:return VU;case 35675:return zU;case 35676:return HU;case 5124:case 35670:return GU;case 35667:case 35671:return WU;case 35668:case 35672:return qU;case 35669:case 35673:return XU;case 5125:return YU;case 36294:return KU;case 36295:return $U;case 36296:return jU;case 35678:case 36198:case 36298:case 36306:case 35682:return ZU;case 35679:case 36299:case 36307:return JU;case 35680:case 36300:case 36308:case 36293:return QU;case 36289:case 36303:case 36311:case 36292:return eB}}var f_=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=NU(n.type)}},h_=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tB(n.type)}},p_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,n[o.id],i)}}},u_=/(\w+)(\])?(\[|\.)?/g;function _b(t,e){t.seq.push(e),t.map[e.id]=e}function nB(t,e,n){let i=t.name,r=i.length;for(u_.lastIndex=0;;){let a=u_.exec(i),s=u_.lastIndex,o=a[1],l=a[2]==="]",u=a[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===r){_b(n,u===void 0?new f_(o,t,e):new h_(o,t,e));break}else{let f=n.map[o];f===void 0&&(f=new p_(o),_b(n,f)),n=f}}}var ql=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(n,s),l=e.getUniformLocation(n,o.name);nB(o,l,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,n,i,r){let a=this.map[n];a!==void 0&&a.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let a=0,s=n.length;a!==s;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in n&&i.push(s)}return i}};function Mb(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var iB=37297,rB=0;function aB(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${n[s]}`)}return i.join(`
`)}var wb=new Ue;function sB(t){nt._getMatrix(wb,nt.workingColorSpace,t);let e=`mat3( ${wb.elements.map(n=>n.toFixed(4))} )`;switch(nt.getTransfer(t)){case Gc:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Cb(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return n.toUpperCase()+`

`+a+`

`+aB(t.getShaderSource(e),o)}else return a}function oB(t,e){let n=sB(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lB={[US]:"Linear",[BS]:"Reinhard",[OS]:"Cineon",[VS]:"ACESFilmic",[HS]:"AgX",[GS]:"Neutral",[zS]:"Custom"};function uB(t,e){let n=lB[e];return n===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Yg=new z;function cB(){nt.getLuminanceCoefficients(Yg);let t=Yg.x.toFixed(4),e=Yg.y.toFixed(4),n=Yg.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dB(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cd).join(`
`)}function fB(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function hB(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=t.getActiveAttrib(e,r),s=a.name,o=1;a.type===t.FLOAT_MAT2&&(o=2),a.type===t.FLOAT_MAT3&&(o=3),a.type===t.FLOAT_MAT4&&(o=4),n[s]={type:a.type,location:t.getAttribLocation(e,s),locationSize:o}}return n}function Cd(t){return t!==""}function Tb(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lb(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pB=/^[ \t]*#include +<([\w\d./]+)>/gm;function m_(t){return t.replace(pB,mB)}function mB(t,e){let n=qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return m_(n)}var gB=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ab(t){return t.replace(gB,xB)}function xB(t,e,n,i){let r="";for(let a=parseInt(e);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ib(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yB={[hd]:"SHADOWMAP_TYPE_PCF",[Hl]:"SHADOWMAP_TYPE_VSM"};function vB(t){return yB[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SB={[is]:"ENVMAP_MODE_REFRACTION"};function _B(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":SB[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var MB={[kS]:"ENVMAP_BLENDING_MULTIPLY",[XI]:"ENVMAP_BLENDING_MIX",[YI]:"ENVMAP_BLENDING_ADD"};function wB(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":MB[t.combine]||"ENVMAP_BLENDING_NONE"}function CB(t,e,n,i){let r=t.getContext(),a=n.defines,s=n.vertexShader,o=n.fragmentShader,l=vB(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=_B(n),f=wB(n),d=dB(n),p=fB(a),m=r.createProgram(),v,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Cd).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Cd).join(`
`),g.length>0&&(g+=`
`)):(v=[Ib(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cd).join(`
`),g=[Ib(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wr?"#define TONE_MAPPING":"",n.toneMapping!==wr?qe.tonemapping_pars_fragment:"",n.toneMapping!==wr?uB("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,oB("linearToOutputTexel",n.outputColorSpace),cB(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Cd).join(`
`)),s=m_(s),s=Tb(s,n),s=Lb(s,n),o=m_(o),o=Tb(o,n),o=Lb(o,n),s=Ab(s),o=Ab(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===n_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===n_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=h+v+s,S=h+g+o,_=Mb(r,r.VERTEX_SHADER,x),L=Mb(r,r.FRAGMENT_SHADER,S);r.attachShader(m,_),r.attachShader(m,L),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function C(I){if(t.debug.checkShaderErrors){let R=r.getProgramInfoLog(m)||"",k=r.getShaderInfoLog(_)||"",F=r.getShaderInfoLog(L)||"",U=R.trim(),W=k.trim(),B=F.trim(),G=!0,Y=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,_,L);else{let q=Cb(r,_,"vertex"),Q=Cb(r,L,"fragment");Ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+q+`
`+Q)}else U!==""?Pe("WebGLProgram: Program Info Log:",U):(W===""||B==="")&&(Y=!1);Y&&(I.diagnostics={runnable:G,programLog:U,vertexShader:{log:W,prefix:v},fragmentShader:{log:B,prefix:g}})}r.deleteShader(_),r.deleteShader(L),y=new ql(r,m),M=hB(r,m)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(m,iB)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rB++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=L,this}var TB=0,g_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new x_(e),n.set(e,i)),i}},x_=class{constructor(e){this.id=TB++,this.code=e,this.usedTimes=0}};function LB(t){return t===rs||t===Sd||t===_d}function AB(t,e,n,i,r,a){let s=new Xc,o=new g_,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,E,I,R,k){let F=I.fog,U=R.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||W,B),Y=d[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&Pe("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,oe=Q!==void 0?Q.length:0,Se=0;U.morphAttributes.position!==void 0&&(Se=1),U.morphAttributes.normal!==void 0&&(Se=2),U.morphAttributes.color!==void 0&&(Se=3);let Ye,Z,ge,we;if(Y){let pe=Lr[Y];Ye=pe.vertexShader,Z=pe.fragmentShader}else{Ye=y.vertexShader,Z=y.fragmentShader;let pe=o.getVertexShaderStage(y),Ge=o.getFragmentShaderStage(y);o.update(y,pe,Ge),ge=pe.id,we=Ge.id}let Ee=t.getRenderTarget(),xe=t.state.buffers.depth.getReversed(),Oe=R.isInstancedMesh===!0,Wt=R.isBatchedMesh===!0,Re=!!y.map,lt=!!y.matcap,_t=!!G,Je=_t&&G.isPMREMTexture===!0,un=!!y.aoMap,Ut=!!y.lightMap,ci=!!y.bumpMap&&y.wireframe===!1,Mt=!!y.normalMap,Pi=!!y.displacementMap,cn=!!y.emissiveMap,Kn=!!y.metalnessMap,di=!!y.roughnessMap,fi=y.anisotropy>0,N=y.clearcoat>0,hi=y.diffuseRoughness>0,wt=y.dispersion>0,Ct=y.retroreflectivity>0,le=y.iridescence>0,$t=y.sheen>0,De=y.transmission>0,Be=fi&&!!y.anisotropyMap,b=N&&!!y.clearcoatMap,w=N&&!!y.clearcoatNormalMap,O=N&&!!y.clearcoatRoughnessMap,ee=hi&&!!y.diffuseRoughnessMap,J=le&&!!y.iridescenceMap,ae=le&&!!y.iridescenceThicknessMap,ue=$t&&!!y.sheenColorMap,$=$t&&!!y.sheenRoughnessMap,j=!!y.specularMap,se=!!y.specularColorMap,Me=!!y.specularIntensityMap,P=De&&!!y.transmissionMap,K=De&&!!y.thicknessMap,te=!!y.gradientMap,re=!!y.alphaMap,fe=y.alphaTest>0,he=!!y.alphaHash,Fe=!!y.extensions,ne=wr;y.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ne=t.toneMapping);let He=Je?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ae={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:Ye,fragmentShader:Z,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:Wt,batchingColor:Wt&&R._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&R.instanceColor!==null,instancingMorph:Oe&&R.morphTexture!==null,outputColorSpace:Ee===null?t.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Re,matcap:lt,envMap:_t,envMapMode:_t&&G.mapping,envMapPMREM:Je,envMapMaxLod:Je?He.length-1:null,envMapSize:Je?He[0].width:null,aoMap:un,lightMap:Ut,bumpMap:ci,normalMap:Mt,displacementMap:Pi,emissiveMap:cn,normalMapObjectSpace:Mt&&y.normalMapType===jI,normalMapTangentSpace:Mt&&y.normalMapType===Wg,packedNormalMap:Mt&&y.normalMapType===Wg&&LB(y.normalMap.format),metalnessMap:Kn,roughnessMap:di,anisotropy:fi,anisotropyMap:Be,clearcoat:N,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:O,diffuseRoughness:hi,diffuseRoughnessMap:ee,dispersion:wt,retroreflection:Ct,iridescence:le,iridescenceMap:J,iridescenceThicknessMap:ae,sheen:$t,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:j,specularColorMap:se,specularIntensityMap:Me,transmission:De,transmissionMap:P,thicknessMap:K,gradientMap:te,opaque:y.transparent===!1&&y.blending===Gl&&y.alphaToCoverage===!1,alphaMap:re,alphaTest:fe,alphaHash:he,combine:y.combine,mapUv:Re&&p(y.map.channel),aoMapUv:un&&p(y.aoMap.channel),lightMapUv:Ut&&p(y.lightMap.channel),bumpMapUv:ci&&p(y.bumpMap.channel),normalMapUv:Mt&&p(y.normalMap.channel),displacementMapUv:Pi&&p(y.displacementMap.channel),emissiveMapUv:cn&&p(y.emissiveMap.channel),metalnessMapUv:Kn&&p(y.metalnessMap.channel),roughnessMapUv:di&&p(y.roughnessMap.channel),anisotropyMapUv:Be&&p(y.anisotropyMap.channel),clearcoatMapUv:b&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(y.sheenRoughnessMap.channel),specularMapUv:j&&p(y.specularMap.channel),specularColorMapUv:se&&p(y.specularColorMap.channel),specularIntensityMapUv:Me&&p(y.specularIntensityMap.channel),transmissionMapUv:P&&p(y.transmissionMap.channel),thicknessMapUv:K&&p(y.thicknessMap.channel),alphaMapUv:re&&p(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Mt||fi),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Re||re),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&Mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(pe=>pe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&E.length>0,shadowMapType:t.shadowMap.type,toneMapping:ne,decodeVideoTexture:Re&&y.map.isVideoTexture===!0&&nt.getTransfer(y.map.colorSpace)===ot,decodeVideoTextureEmissive:cn&&y.emissiveMap.isVideoTexture===!0&&nt.getTransfer(y.emissiveMap.colorSpace)===ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Mr,flipSided:y.side===On,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Fe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&y.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function v(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)M.push(E),M.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(g(M,y),h(M,y)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function h(y,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function x(y){let M=d[y.type],E;if(M){let I=Lr[M];E=ub.clone(I.uniforms)}else E=y.uniforms;return E}function S(y,M){let E=c.get(M);return E!==void 0?++E.usedTimes:(E=new CB(t,M,y,r),u.push(E),c.set(M,E)),E}function _(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),c.delete(y.cacheKey),y.destroy()}}function L(y){o.remove(y)}function C(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:_,releaseShaderCache:L,programs:u,dispose:C}}function IB(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function i(s){t.delete(s)}function r(s,o,l){t.get(s)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:a}}function bB(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function bb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Eb(){let t=[],e=0,n=[],i=[],r=[];function a(){e=0,n.length=0,i.length=0,r.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,v,g,h){let x=t[e];return x===void 0?(x={id:d.id,object:d,geometry:p,material:m,materialVariant:s(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:h},t[e]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=m,x.materialVariant=s(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=h),e++,x}function l(d,p,m,v,g,h,x){x.reversedDepth===!0&&(g=-g);let S=o(d,p,m,v,g,h);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):n.push(S)}function u(d,p,m,v,g,h){let x=o(d,p,m,v,g,h);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):n.unshift(x)}function c(d,p){n.length>1&&n.sort(d||bB),i.length>1&&i.sort(p||bb),r.length>1&&r.sort(p||bb)}function f(){for(let d=e,p=t.length;d<p;d++){let m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:l,unshift:u,finish:f,sort:c}}function EB(){let t=new WeakMap;function e(i,r){let a=t.get(i),s;return a===void 0?(s=new Eb,t.set(i,[s])):r>=a.length?(s=new Eb,a.push(s)):s=a[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function PB(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Ve};break;case"SpotLight":n={position:new z,direction:new z,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":n={color:new Ve,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function RB(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var DB=0;function FB(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function NB(t){let e=new PB,n=RB(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,a=new mt,s=new mt;function o(u){let c=0,f=0,d=0,p=0,m=0,v=0,g=0,h=0,x=0,S=0,_=0,L=0,C=0,y=0,M=0,E=0;u.sort(FB);for(let R=0,k=u.length;R<k;R++){let F=u[R],U=F.color,W=F.intensity,B=F.distance,G=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===rs?G=F.shadow.map.texture:G=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=U.r*W,f+=U.g*W,d+=U.b*W;else if(F.isSunLight){let Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,Q=n.get(F);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=G;let oe=q.getViewportCount();for(let Se=0;Se<oe;Se++)i.sunShadowMatrix[v+Se]=q.getMatrix(Se),i.sunShadowCascade[v+Se]=q._cascadeData[Se];v+=oe,m++}i.sun[p]=Y,p++}else if(F.isDirectionalLight){let Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,Q=n.get(F);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=F.shadow.matrix,L++}i.directional[g]=Y,g++}else if(F.isSpotLight){let Y=e.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(U).multiplyScalar(W),Y.distance=B,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,i.spot[x]=Y;let q=F.shadow;if(F.map&&(i.spotLightMap[M]=F.map,M++,q.updateMatrices(F),F.castShadow&&E++),i.spotLightMatrix[x]=q.matrix,F.castShadow){let Q=n.get(F);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=G,y++}x++}else if(F.isRectAreaLight){let Y=e.get(F);Y.color.copy(U).multiplyScalar(W),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),i.rectArea[S]=Y,S++}else if(F.isPointLight){let Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let q=F.shadow,Q=n.get(F);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[h]=Q,i.pointShadowMap[h]=G,i.pointShadowMatrix[h]=F.shadow.matrix,C++}i.point[h]=Y,h++}else if(F.isHemisphereLight){let Y=e.get(F);Y.skyColor.copy(F.color).multiplyScalar(W),Y.groundColor.copy(F.groundColor).multiplyScalar(W),i.hemi[_]=Y,_++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;let I=i.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==h||I.spotLength!==x||I.rectAreaLength!==S||I.hemiLength!==_||I.numSunShadows!==m||I.numDirectionalShadows!==L||I.numPointShadows!==C||I.numSpotShadows!==y||I.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=g,i.spot.length=x,i.rectArea.length=S,i.point.length=h,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,I.sunLength=p,I.directionalLength=g,I.pointLength=h,I.spotLength=x,I.rectAreaLength=S,I.hemiLength=_,I.numSunShadows=m,I.numDirectionalShadows=L,I.numPointShadows=C,I.numSpotShadows=y,I.numSpotMaps=M,i.version=DB++)}function l(u,c){let f=0,d=0,p=0,m=0,v=0,g=0,h=c.matrixWorldInverse;for(let x=0,S=u.length;x<S;x++){let _=u[x];if(_.isSunLight){let L=i.sun[f];L.direction.setFromMatrixPosition(_.matrixWorld),L.direction.transformDirection(h),f++}else if(_.isDirectionalLight){let L=i.directional[d];L.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(h),d++}else if(_.isSpotLight){let L=i.spot[m];L.position.setFromMatrixPosition(_.matrixWorld),L.position.applyMatrix4(h),L.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(h),m++}else if(_.isRectAreaLight){let L=i.rectArea[v];L.position.setFromMatrixPosition(_.matrixWorld),L.position.applyMatrix4(h),s.identity(),a.copy(_.matrixWorld),a.premultiply(h),s.extractRotation(a),L.halfWidth.set(_.width*.5,0,0),L.halfHeight.set(0,_.height*.5,0),L.halfWidth.applyMatrix4(s),L.halfHeight.applyMatrix4(s),v++}else if(_.isPointLight){let L=i.point[p];L.position.setFromMatrixPosition(_.matrixWorld),L.position.applyMatrix4(h),p++}else if(_.isHemisphereLight){let L=i.hemi[g];L.direction.setFromMatrixPosition(_.matrixWorld),L.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function Pb(t){let e=new NB(t),n=[],i=[],r=[];function a(f){c.camera=f,n.length=0,i.length=0,r.length=0}function s(f){f.isLightProbeGrid?r.push(f):n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function u(f){e.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:o}}function kB(t){let e=new WeakMap;function n(r,a=0){let s=e.get(r),o;return s===void 0?(o=new Pb(t),e.set(r,[o])):a>=s.length?(o=new Pb(t),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var UB=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BB=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,OB=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],VB=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Rb=new mt,wd=new z,c_=new z;function zB(t,e,n){let i=new Za,r=new We,a=new We,s=new gt,o=new Km,l=new $m,u={},c=n.maxTextureSize,f={[ns]:On,[On]:ns,[Mr]:Mr},d=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:UB,fragmentShader:BB}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ln;m.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xn(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hd;let h=this.type;this.render=function(C,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===AI&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hd);let E=t.getRenderTarget(),I=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),k=t.state;k.setBlending(no),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=h!==this.type;F&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=C.length;U<W;U++){let B=C[U],G=B.shadow;if(G===void 0){Pe("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let Y=G.getFrameExtents();r.multiply(Y),a.copy(G.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(a.x=Math.floor(c/Y.x),r.x=a.x*Y.x,G.mapSize.x=a.x),r.y>c&&(a.y=Math.floor(c/Y.y),r.y=a.y*Y.y,G.mapSize.y=a.y));let q=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Hl){if(B.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new li(r.x,r.y,{format:rs,type:Qi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new na(r.x,r.y,Ei),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=xr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=kt,G.map.depthTexture.magFilter=kt}else B.isPointLight?(G.map=new Td(r.x),G.map.depthTexture=new Jc(r.x,Ji)):(G.map=new li(r.x,r.y),G.map.depthTexture=new na(r.x,r.y,Ji)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=xr,this.type===hd?(G.map.depthTexture.compareFunction=q?e_:QS,G.map.depthTexture.minFilter=Un,G.map.depthTexture.magFilter=Un):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=kt,G.map.depthTexture.magFilter=kt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,M);let oe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Se=0;Se<Q;Se++){let Ye=G.getCamera(Se);if(B.isPointLight){let Z=G.camera,ge=G.matrix,we=B.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),wd.setFromMatrixPosition(B.matrixWorld),Z.position.copy(wd),c_.copy(Z.position),c_.add(OB[Se]),Z.up.copy(VB[Se]),Z.lookAt(c_),Z.updateMatrixWorld(),ge.makeTranslation(-wd.x,-wd.y,-wd.z),Rb.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Rb,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,Se),t.clear();else{Se===0&&(t.setRenderTarget(G.map),t.clear());let Z=G.getViewport(Se);s.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),k.viewport(s)}i=G.getFrustum(Se),_(y,M,Ye,B,oe,this.type)}G.isPointLightShadow!==!0&&this.type===Hl&&x(G,M),G.needsUpdate=!1}h=this.type,g.needsUpdate=!1,t.setRenderTarget(E,I,R)};function x(C,y){let M=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new li(r.x,r.y,{format:rs,type:Qi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(y,null,M,d,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(y,null,M,p,v,null)}function S(C,y,M,E){let I=null,R=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)I=R;else if(I=M.isPointLight===!0?l:o,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=I.uuid,F=y.uuid,U=u[k];U===void 0&&(U={},u[k]=U);let W=U[F];W===void 0&&(W=I.clone(),U[F]=W,y.addEventListener("dispose",L)),I=W}if(I.visible=y.visible,I.wireframe=y.wireframe,E===Hl?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:f[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=t.properties.get(I);k.light=M}return I}function _(C,y,M,E,I,R){if(C.visible===!1)return;if(C.layers.test(I)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&R===Hl)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let U=e.update(C),W=C.material;if(Array.isArray(W)){let B=U.groups;for(let G=0,Y=B.length;G<Y;G++){let q=B[G],Q=W[q.materialIndex];if(Q&&Q.visible){let oe=S(C,Q,E,R);C.onBeforeShadow(t,C,y,M,U,oe,q),t.renderBufferDirect(M,null,U,oe,C,q),C.onAfterShadow(t,C,y,M,U,oe,q)}}}else if(W.visible){let B=S(C,W,E,R);C.onBeforeShadow(t,C,y,M,U,B,null),t.renderBufferDirect(M,null,U,B,C,null),C.onAfterShadow(t,C,y,M,U,B,null)}}let F=C.children;for(let U=0,W=F.length;U<W;U++)_(F[U],y,M,E,I,R)}function L(C){C.target.removeEventListener("dispose",L);for(let M in u){let E=u[M],I=C.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function HB(t,e){function n(){let P=!1,K=new gt,te=null,re=new gt(0,0,0,0);return{setMask:function(fe){te!==fe&&!P&&(t.colorMask(fe,fe,fe,fe),te=fe)},setLocked:function(fe){P=fe},setClear:function(fe,he,Fe,ne,He){He===!0&&(fe*=ne,he*=ne,Fe*=ne),K.set(fe,he,Fe,ne),re.equals(K)===!1&&(t.clearColor(fe,he,Fe,ne),re.copy(K))},reset:function(){P=!1,te=null,re.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,te=null,re=null,fe=null;return{setReversed:function(he){if(K!==he){let Fe=e.get("EXT_clip_control");he?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),K=he;let ne=fe;fe=null,this.setClear(ne)}},getReversed:function(){return K},setTest:function(he){he?xe(t.DEPTH_TEST):Oe(t.DEPTH_TEST)},setMask:function(he){te!==he&&!P&&(t.depthMask(he),te=he)},setFunc:function(he){if(K&&(he=ob[he]),re!==he){switch(he){case Im:t.depthFunc(t.NEVER);break;case bm:t.depthFunc(t.ALWAYS);break;case Em:t.depthFunc(t.LESS);break;case Il:t.depthFunc(t.LEQUAL);break;case Pm:t.depthFunc(t.EQUAL);break;case Rm:t.depthFunc(t.GEQUAL);break;case Dm:t.depthFunc(t.GREATER);break;case Fm:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}re=he}},setLocked:function(he){P=he},setClear:function(he){fe!==he&&(fe=he,K&&(he=1-he),t.clearDepth(he))},reset:function(){P=!1,te=null,re=null,fe=null,K=!1}}}function r(){let P=!1,K=null,te=null,re=null,fe=null,he=null,Fe=null,ne=null,He=null;return{setTest:function(Ae){P||(Ae?xe(t.STENCIL_TEST):Oe(t.STENCIL_TEST))},setMask:function(Ae){K!==Ae&&!P&&(t.stencilMask(Ae),K=Ae)},setFunc:function(Ae,pe,Ge){(te!==Ae||re!==pe||fe!==Ge)&&(t.stencilFunc(Ae,pe,Ge),te=Ae,re=pe,fe=Ge)},setOp:function(Ae,pe,Ge){(he!==Ae||Fe!==pe||ne!==Ge)&&(t.stencilOp(Ae,pe,Ge),he=Ae,Fe=pe,ne=Ge)},setLocked:function(Ae){P=Ae},setClear:function(Ae){He!==Ae&&(t.clearStencil(Ae),He=Ae)},reset:function(){P=!1,K=null,te=null,re=null,fe=null,he=null,Fe=null,ne=null,He=null}}}let a=new n,s=new i,o=new r,l={},u=new WeakMap,c={},f={},d={},p=new WeakMap,m=[],v=null,g=!1,h=null,x=null,S=null,_=null,L=null,C=null,y=null,M=new Ve(0,0,0),E=0,I=!1,R=null,k=null,F=null,U=null,W=null,B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Y=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=Y>=2);let Q=null,oe={},Se=t.getParameter(t.SCISSOR_BOX),Ye=t.getParameter(t.VIEWPORT),Z=new gt().fromArray(Se),ge=new gt().fromArray(Ye);function we(P,K,te,re){let fe=new Uint8Array(4),he=t.createTexture();t.bindTexture(P,he),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Fe=0;Fe<te;Fe++)P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY?t.texImage3D(K,0,t.RGBA,1,1,re,0,t.RGBA,t.UNSIGNED_BYTE,fe):t.texImage2D(K+Fe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,fe);return he}let Ee={};Ee[t.TEXTURE_2D]=we(t.TEXTURE_2D,t.TEXTURE_2D,1),Ee[t.TEXTURE_CUBE_MAP]=we(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[t.TEXTURE_2D_ARRAY]=we(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ee[t.TEXTURE_3D]=we(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),xe(t.DEPTH_TEST),s.setFunc(Il),Mt(!1),Pi(ES),xe(t.CULL_FACE),Ut(no);function xe(P){c[P]!==!0&&(t.enable(P),c[P]=!0)}function Oe(P){c[P]!==!1&&(t.disable(P),c[P]=!1)}function Wt(P,K){return P===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===K&&d[t.READ_FRAMEBUFFER]===K?!1:(t.bindFramebuffer(t.FRAMEBUFFER,K),d[t.DRAW_FRAMEBUFFER]=K,d[t.READ_FRAMEBUFFER]=K,!0):d[P]===K?!1:(t.bindFramebuffer(P,K),d[P]=K,!0)}function Re(P){return P===t.FRAMEBUFFER&&(P=t.DRAW_FRAMEBUFFER),d[P]||null}function lt(P,K){let te=m,re=!1;if(P){te=p.get(K),te===void 0&&(te=[],p.set(K,te));let fe=P.textures;if(te.length!==fe.length||te[0]!==t.COLOR_ATTACHMENT0){for(let he=0,Fe=fe.length;he<Fe;he++)te[he]=t.COLOR_ATTACHMENT0+he;te.length=fe.length,re=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,re=!0);re&&t.drawBuffers(te)}function _t(P){return v!==P?(t.useProgram(P),v=P,!0):!1}let Je={[io]:t.FUNC_ADD,[bI]:t.FUNC_SUBTRACT,[EI]:t.FUNC_REVERSE_SUBTRACT};Je[PI]=t.MIN,Je[RI]=t.MAX;let un={[DI]:t.ZERO,[FI]:t.ONE,[NI]:t.SRC_COLOR,[FS]:t.SRC_ALPHA,[zI]:t.SRC_ALPHA_SATURATE,[OI]:t.DST_COLOR,[UI]:t.DST_ALPHA,[kI]:t.ONE_MINUS_SRC_COLOR,[NS]:t.ONE_MINUS_SRC_ALPHA,[VI]:t.ONE_MINUS_DST_COLOR,[BI]:t.ONE_MINUS_DST_ALPHA,[HI]:t.CONSTANT_COLOR,[GI]:t.ONE_MINUS_CONSTANT_COLOR,[WI]:t.CONSTANT_ALPHA,[qI]:t.ONE_MINUS_CONSTANT_ALPHA};function Ut(P,K,te,re,fe,he,Fe,ne,He,Ae){if(P===no){g===!0&&(Oe(t.BLEND),g=!1);return}if(g===!1&&(xe(t.BLEND),g=!0),P!==II){if(P!==h||Ae!==I){if((x!==io||L!==io)&&(t.blendEquation(t.FUNC_ADD),x=io,L=io),Ae)switch(P){case Gl:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case PS:t.blendFunc(t.ONE,t.ONE);break;case RS:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case DS:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ne("WebGLState: Invalid blending: ",P);break}else switch(P){case Gl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case PS:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case RS:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case DS:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",P);break}S=null,_=null,C=null,y=null,M.set(0,0,0),E=0,h=P,I=Ae}return}fe=fe||K,he=he||te,Fe=Fe||re,(K!==x||fe!==L)&&(t.blendEquationSeparate(Je[K],Je[fe]),x=K,L=fe),(te!==S||re!==_||he!==C||Fe!==y)&&(t.blendFuncSeparate(un[te],un[re],un[he],un[Fe]),S=te,_=re,C=he,y=Fe),(ne.equals(M)===!1||He!==E)&&(t.blendColor(ne.r,ne.g,ne.b,He),M.copy(ne),E=He),h=P,I=!1}function ci(P,K){P.side===Mr?Oe(t.CULL_FACE):xe(t.CULL_FACE);let te=P.side===On;K&&(te=!te),Mt(te),P.blending===Gl&&P.transparent===!1?Ut(no):Ut(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),a.setMask(P.colorWrite);let re=P.stencilWrite;o.setTest(re),re&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Kn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xe(t.SAMPLE_ALPHA_TO_COVERAGE):Oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(P){R!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),R=P)}function Pi(P){P!==TI?(xe(t.CULL_FACE),P!==k&&(P===ES?t.cullFace(t.BACK):P===LI?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Oe(t.CULL_FACE),k=P}function cn(P){P!==F&&(G&&t.lineWidth(P),F=P)}function Kn(P,K,te){P?(xe(t.POLYGON_OFFSET_FILL),(U!==K||W!==te)&&(U=K,W=te,s.getReversed()&&(K=-K,te=-te),t.polygonOffset(K,te))):Oe(t.POLYGON_OFFSET_FILL)}function di(P){P?xe(t.SCISSOR_TEST):Oe(t.SCISSOR_TEST)}function fi(P){P===void 0&&(P=t.TEXTURE0+B-1),Q!==P&&(t.activeTexture(P),Q=P)}function N(P,K,te){te===void 0&&(Q===null?te=t.TEXTURE0+B-1:te=Q);let re=oe[te];re===void 0&&(re={type:void 0,texture:void 0},oe[te]=re),(re.type!==P||re.texture!==K)&&(Q!==te&&(t.activeTexture(te),Q=te),t.bindTexture(P,K||Ee[P]),re.type=P,re.texture=K)}function hi(){let P=oe[Q];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function wt(){try{t.compressedTexImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function Ct(){try{t.compressedTexImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function le(){try{t.texSubImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function $t(){try{t.texSubImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function De(){try{t.compressedTexSubImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function Be(){try{t.compressedTexSubImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function b(){try{t.texStorage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function w(){try{t.texStorage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function O(){try{t.texImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function ee(){try{t.texImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function J(P){return f[P]!==void 0?f[P]:t.getParameter(P)}function ae(P,K){f[P]!==K&&(t.pixelStorei(P,K),f[P]=K)}function ue(P){Z.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function $(P){ge.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),ge.copy(P))}function j(P,K){let te=u.get(K);te===void 0&&(te=new WeakMap,u.set(K,te));let re=te.get(P);re===void 0&&(re=t.getUniformBlockIndex(K,P.name),t.uniformBlockBinding(K,re,re),te.set(P,re))}function se(P,K,te){let fe=u.get(K).get(P);l[fe]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,fe,te),l[fe]=te)}function Me(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},f={},Q=null,oe={},d={},l={},p=new WeakMap,m=[],v=null,g=!1,h=null,x=null,S=null,_=null,L=null,C=null,y=null,M=new Ve(0,0,0),E=0,I=!1,R=null,k=null,F=null,U=null,W=null,Z.set(0,0,t.canvas.width,t.canvas.height),ge.set(0,0,t.canvas.width,t.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:xe,disable:Oe,bindFramebuffer:Wt,getBoundFramebuffer:Re,drawBuffers:lt,useProgram:_t,setBlending:Ut,setMaterial:ci,setFlipSided:Mt,setCullFace:Pi,setLineWidth:cn,setPolygonOffset:Kn,setScissorTest:di,activeTexture:fi,bindTexture:N,unbindTexture:hi,compressedTexImage2D:wt,compressedTexImage3D:Ct,texImage2D:O,texImage3D:ee,pixelStorei:ae,getParameter:J,updateUBOMapping:j,uniformBlockBinding:se,texStorage2D:b,texStorage3D:w,texSubImage2D:le,texSubImage3D:$t,compressedTexSubImage2D:De,compressedTexSubImage3D:Be,scissor:ue,viewport:$,reset:Me}}function GB(t,e,n,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new We,c=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry(b=>m.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(b,w){return g?new OffscreenCanvas(b,w):Wc("canvas")}function x(b,w,O){let ee=1,J=Be(b);if((J.width>O||J.height>O)&&(ee=O/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ae=Math.floor(ee*J.width),ue=Math.floor(ee*J.height);d===void 0&&(d=h(ae,ue));let $=w?h(ae,ue):d;return $.width=ae,$.height=ue,$.getContext("2d").drawImage(b,0,0,ae,ue),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ae+"x"+ue+")."),$}else return"data"in b&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function S(b){return b.type===Ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function _(b){t.generateMipmap(b)}function L(b){return b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?t.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function C(b,w,O,ee,J,ae=!1){if(b!==null){if(t[b]!==void 0)return t[b];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===t.RED&&(O===t.FLOAT&&($=t.R32F),O===t.HALF_FLOAT&&($=t.R16F),O===t.UNSIGNED_BYTE&&($=t.R8),O===t.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),O===t.SHORT&&ue&&($=ue.R16_SNORM_EXT)),w===t.RED_INTEGER&&(O===t.UNSIGNED_BYTE&&($=t.R8UI),O===t.UNSIGNED_SHORT&&($=t.R16UI),O===t.UNSIGNED_INT&&($=t.R32UI),O===t.BYTE&&($=t.R8I),O===t.SHORT&&($=t.R16I),O===t.INT&&($=t.R32I)),w===t.RG&&(O===t.FLOAT&&($=t.RG32F),O===t.HALF_FLOAT&&($=t.RG16F),O===t.UNSIGNED_BYTE&&($=t.RG8),O===t.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),O===t.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(O===t.UNSIGNED_BYTE&&($=t.RG8UI),O===t.UNSIGNED_SHORT&&($=t.RG16UI),O===t.UNSIGNED_INT&&($=t.RG32UI),O===t.BYTE&&($=t.RG8I),O===t.SHORT&&($=t.RG16I),O===t.INT&&($=t.RG32I)),w===t.RGB_INTEGER&&(O===t.UNSIGNED_BYTE&&($=t.RGB8UI),O===t.UNSIGNED_SHORT&&($=t.RGB16UI),O===t.UNSIGNED_INT&&($=t.RGB32UI),O===t.BYTE&&($=t.RGB8I),O===t.SHORT&&($=t.RGB16I),O===t.INT&&($=t.RGB32I)),w===t.RGBA_INTEGER&&(O===t.UNSIGNED_BYTE&&($=t.RGBA8UI),O===t.UNSIGNED_SHORT&&($=t.RGBA16UI),O===t.UNSIGNED_INT&&($=t.RGBA32UI),O===t.BYTE&&($=t.RGBA8I),O===t.SHORT&&($=t.RGBA16I),O===t.INT&&($=t.RGBA32I)),w===t.RGB&&(O===t.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),O===t.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),O===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),O===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),w===t.RGBA){let j=ae?Gc:nt.getTransfer(J);O===t.FLOAT&&($=t.RGBA32F),O===t.HALF_FLOAT&&($=t.RGBA16F),O===t.UNSIGNED_BYTE&&($=j===ot?t.SRGB8_ALPHA8:t.RGBA8),O===t.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),O===t.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),O===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),O===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(b,w){let O;return b?w===null||w===Ji||w===ao?O=t.DEPTH24_STENCIL8:w===Ei?O=t.DEPTH32F_STENCIL8:w===Wl&&(O=t.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ji||w===ao?O=t.DEPTH_COMPONENT24:w===Ei?O=t.DEPTH_COMPONENT32F:w===Wl&&(O=t.DEPTH_COMPONENT16),O}function M(b,w){return S(b)===!0||b.isFramebufferTexture&&b.minFilter!==kt&&b.minFilter!==Un?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function E(b){let w=new WeakRef(b);i.get(b).__ref=w,m.add(w),v.register(b,w,w)}function I(b){let w=i.get(b).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function R(b){F(b.target)}function k(b){U(b.target)}function F(b){b.removeEventListener("dispose",R),I(b),B(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&f.delete(b)}function U(b){b.removeEventListener("dispose",k),I(b),Y(b)}function W(){for(let b of m){let w=b.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):F(w))}m.clear(),f.clear()}function B(b){let w=i.get(b);if(w.__webglInit===void 0)return;let O=b.source,ee=p.get(O);if(ee){let J=ee[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(b),Object.keys(ee).length===0&&p.delete(O)}i.remove(b)}function G(b){let w=i.get(b);t.deleteTexture(w.__webglTexture);let O=b.source,ee=p.get(O);delete ee[w.__cacheKey],s.memory.textures--}function Y(b){let w=i.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();let O=b.depthTexture;if(O&&O.renderTarget===b&&F(O),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ae=0;ae<w.__webglFramebuffer[J].length;ae++)t.deleteFramebuffer(w.__webglFramebuffer[J][ae]);else t.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)t.deleteFramebuffer(w.__webglFramebuffer[J]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ee=b.textures;for(let J=0,ae=ee.length;J<ae;J++){let ue=i.get(ee[J]);ue.__webglTexture&&(t.deleteTexture(ue.__webglTexture),s.memory.textures--),i.remove(ee[J])}i.remove(b)}let q=0;function Q(){q=0}function oe(){return q}function Se(b){q=b}function Ye(){let b=q;return b>=r.maxTextures&&Pe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,b}function Z(b){let w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function ge(b,w){let O=i.get(b);if(b.isVideoTexture&&$t(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){let ee=b.image;if(ee===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(O,b,w);return}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+w)}function we(b,w){let O=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Ut(O,b,w);return}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+w)}function Ee(b,w){let O=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Ut(O,b,w);return}n.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+w)}function xe(b,w){let O=i.get(b);if(b.version>0&&O.__version!==b.version){ci(O,b,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+w)}let Oe={[Nm]:t.REPEAT,[gr]:t.CLAMP_TO_EDGE,[km]:t.MIRRORED_REPEAT},Wt={[kt]:t.NEAREST,[og]:t.NEAREST_MIPMAP_NEAREST,[qS]:t.NEAREST_MIPMAP_LINEAR,[Un]:t.LINEAR,[KI]:t.LINEAR_MIPMAP_NEAREST,[ro]:t.LINEAR_MIPMAP_LINEAR},Re={[JI]:t.NEVER,[t_]:t.ALWAYS,[QI]:t.LESS,[QS]:t.LEQUAL,[eb]:t.EQUAL,[e_]:t.GEQUAL,[tb]:t.GREATER,[nb]:t.NOTEQUAL};function lt(b,w){let O=w.magFilter,ee=w.minFilter;if(w.type===Ei&&w.format!==xr&&w.format!==Cr&&e.has("OES_texture_float_linear")===!1&&((O!==kt||ee!==kt&&ee!==og)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=kt,ee=ee!==kt&&ee!==Un&&w.mipmaps.length>0?og:kt),t.texParameteri(b,t.TEXTURE_WRAP_S,Oe[w.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,Oe[w.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,Oe[w.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,Wt[O]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,Wt[ee]),w.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,Re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kt||w.minFilter!==qS&&w.minFilter!==ro||w.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(b,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _t(b,w){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",R),E(w));let ee=w.source,J=p.get(ee);J===void 0&&(J={},p.set(ee,J));let ae=Z(w);if(ae!==b.__cacheKey){J[ae]===void 0&&(J[ae]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,O=!0),J[ae].usedTimes++;let ue=J[b.__cacheKey];ue!==void 0&&(J[b.__cacheKey].usedTimes--,ue.usedTimes===0&&G(w)),b.__cacheKey=ae,b.__webglTexture=J[ae].texture}return O}function Je(b,w,O){return Math.floor(Math.floor(b/O)/w)}function un(b,w,O,ee){let ae=b.updateRanges;if(ae.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,O,ee,w.data);else{ae.sort((Me,P)=>Me.start-P.start);let ue=0;for(let Me=1;Me<ae.length;Me++){let P=ae[ue],K=ae[Me],te=P.start+P.count,re=Je(K.start,w.width,4),fe=Je(P.start,w.width,4);K.start<=te+1&&re===fe&&Je(K.start+K.count-1,w.width,4)===re?P.count=Math.max(P.count,K.start+K.count-P.start):(++ue,ae[ue]=K)}ae.length=ue+1;let $=n.getParameter(t.UNPACK_ROW_LENGTH),j=n.getParameter(t.UNPACK_SKIP_PIXELS),se=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let Me=0,P=ae.length;Me<P;Me++){let K=ae[Me],te=Math.floor(K.start/4),re=Math.ceil(K.count/4),fe=te%w.width,he=Math.floor(te/w.width),Fe=re,ne=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,fe),n.pixelStorei(t.UNPACK_SKIP_ROWS,he),n.texSubImage2D(t.TEXTURE_2D,0,fe,he,Fe,ne,O,ee,w.data)}b.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,$),n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,se)}}function Ut(b,w,O){let ee=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=t.TEXTURE_3D);let J=_t(b,w),ae=w.source;n.bindTexture(ee,b.__webglTexture,t.TEXTURE0+O);let ue=i.get(ae);if(ae.version!==ue.__version||J===!0){if(n.activeTexture(t.TEXTURE0+O),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ne=nt.getPrimaries(nt.workingColorSpace),He=w.colorSpace===ra?null:nt.getPrimaries(w.colorSpace),Ae=w.colorSpace===ra||ne===He?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let j=x(w.image,!1,r.maxTextureSize);j=De(w,j);let se=a.convert(w.format,w.colorSpace),Me=a.convert(w.type),P=C(w.internalFormat,se,Me,w.normalized,w.colorSpace,w.isVideoTexture);lt(ee,w);let K,te=w.mipmaps,re=w.isVideoTexture!==!0,fe=ue.__version===void 0||J===!0,he=ae.dataReady,Fe=M(w,j);if(w.isDepthTexture)P=y(w.format===Cr,w.type),fe&&(re?n.texStorage2D(t.TEXTURE_2D,1,P,j.width,j.height):n.texImage2D(t.TEXTURE_2D,0,P,j.width,j.height,0,se,Me,null));else if(w.isDataTexture)if(te.length>0){re&&fe&&n.texStorage2D(t.TEXTURE_2D,Fe,P,te[0].width,te[0].height);for(let ne=0,He=te.length;ne<He;ne++)K=te[ne],re?he&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,K.width,K.height,se,Me,K.data):n.texImage2D(t.TEXTURE_2D,ne,P,K.width,K.height,0,se,Me,K.data);w.generateMipmaps=!1}else re?(fe&&n.texStorage2D(t.TEXTURE_2D,Fe,P,j.width,j.height),he&&un(w,j,se,Me)):n.texImage2D(t.TEXTURE_2D,0,P,j.width,j.height,0,se,Me,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){re&&fe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Fe,P,te[0].width,te[0].height,j.depth);for(let ne=0,He=te.length;ne<He;ne++)if(K=te[ne],w.format!==er)if(se!==null)if(re){if(he)if(w.layerUpdates.size>0){let Ae=l_(K.width,K.height,w.format,w.type);for(let pe of w.layerUpdates){let Ge=K.data.subarray(pe*Ae/K.data.BYTES_PER_ELEMENT,(pe+1)*Ae/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,pe,K.width,K.height,1,se,Ge)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,j.depth,se,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ne,P,K.width,K.height,j.depth,0,K.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?he&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,j.depth,se,Me,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ne,P,K.width,K.height,j.depth,0,se,Me,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{re&&fe&&n.texStorage2D(t.TEXTURE_2D,Fe,P,te[0].width,te[0].height);for(let ne=0,He=te.length;ne<He;ne++)K=te[ne],w.format!==er?se!==null?re?he&&n.compressedTexSubImage2D(t.TEXTURE_2D,ne,0,0,K.width,K.height,se,K.data):n.compressedTexImage2D(t.TEXTURE_2D,ne,P,K.width,K.height,0,K.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?he&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,K.width,K.height,se,Me,K.data):n.texImage2D(t.TEXTURE_2D,ne,P,K.width,K.height,0,se,Me,K.data)}else if(w.isDataArrayTexture)if(re){if(fe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Fe,P,j.width,j.height,j.depth),he)if(w.layerUpdates.size>0){let ne=l_(j.width,j.height,w.format,w.type);for(let He of w.layerUpdates){let Ae=j.data.subarray(He*ne/j.data.BYTES_PER_ELEMENT,(He+1)*ne/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,He,j.width,j.height,1,se,Me,Ae)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,se,Me,j.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,P,j.width,j.height,j.depth,0,se,Me,j.data);else if(w.isData3DTexture)re?(fe&&n.texStorage3D(t.TEXTURE_3D,Fe,P,j.width,j.height,j.depth),he&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,se,Me,j.data)):n.texImage3D(t.TEXTURE_3D,0,P,j.width,j.height,j.depth,0,se,Me,j.data);else if(w.isFramebufferTexture){if(fe)if(re)n.texStorage2D(t.TEXTURE_2D,Fe,P,j.width,j.height);else{let ne=j.width,He=j.height;for(let Ae=0;Ae<Fe;Ae++)n.texImage2D(t.TEXTURE_2D,Ae,P,ne,He,0,se,Me,null),ne>>=1,He>>=1}}else if(w.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ne=t.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ne){ne.appendChild(j),f.add(w),ne.onpaint=Ge=>{let qt=Ge.changedElements;for(let Ri of f)qt.includes(Ri.image)&&(Ri.needsUpdate=!0)},ne.requestPaint();return}let He;try{He=ne.getElementImageDefaultSize(j)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;ne.requestPaint();return}let Ae=Math.ceil(He.width),pe=Math.ceil(He.height);if(Ae===0||pe===0)return;(fe||b.__width!==Ae||b.__height!==pe)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ae,pe,0,t.RGBA,t.UNSIGNED_BYTE,null),b.__width=Ae,b.__height=pe),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,j,{width:Ae,height:pe}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&fe){let ne=Be(te[0]);n.texStorage2D(t.TEXTURE_2D,Fe,P,ne.width,ne.height)}for(let ne=0,He=te.length;ne<He;ne++)K=te[ne],re?he&&n.texSubImage2D(t.TEXTURE_2D,ne,0,0,se,Me,K):n.texImage2D(t.TEXTURE_2D,ne,P,se,Me,K);w.generateMipmaps=!1}else if(re){if(fe){let ne=Be(j);n.texStorage2D(t.TEXTURE_2D,Fe,P,ne.width,ne.height)}he&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,se,Me,j)}else n.texImage2D(t.TEXTURE_2D,0,P,se,Me,j);S(w)&&w.mipmapsAutoUpdate===!0&&_(ee),ue.__version=ae.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function ci(b,w,O){if(w.image.length!==6)return;let ee=_t(b,w),J=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+O);let ae=i.get(J);if(J.version!==ae.__version||ee===!0){n.activeTexture(t.TEXTURE0+O);let ue=nt.getPrimaries(nt.workingColorSpace),$=w.colorSpace===ra?null:nt.getPrimaries(w.colorSpace),j=w.colorSpace===ra||ue===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let se=w.isCompressedTexture||w.image[0].isCompressedTexture,Me=w.image[0]&&w.image[0].isDataTexture,P=[];for(let pe=0;pe<6;pe++)!se&&!Me?P[pe]=x(w.image[pe],!0,r.maxCubemapSize):P[pe]=Me?w.image[pe].image:w.image[pe],P[pe]=De(w,P[pe]);let K=P[0],te=a.convert(w.format,w.colorSpace),re=a.convert(w.type),fe=C(w.internalFormat,te,re,w.normalized,w.colorSpace),he=w.isVideoTexture!==!0,Fe=ae.__version===void 0||ee===!0,ne=J.dataReady,He=M(w,K);lt(t.TEXTURE_CUBE_MAP,w);let Ae;if(w.isDepthTexture){if(fe=y(w.format===Cr,w.type),Fe)if(he)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,fe,K.width,K.height);else for(let pe=0;pe<6;pe++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,fe,K.width,K.height,0,te,re,null)}else if(se){he&&Fe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,He,fe,K.width,K.height);for(let pe=0;pe<6;pe++){Ae=P[pe].mipmaps;for(let Ge=0;Ge<Ae.length;Ge++){let qt=Ae[Ge];w.format!==er?te!==null?he?ne&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,0,0,qt.width,qt.height,te,qt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,fe,qt.width,qt.height,0,qt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,0,0,qt.width,qt.height,te,re,qt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,fe,qt.width,qt.height,0,te,re,qt.data)}}}else{if(Ae=w.mipmaps,he&&Fe){Ae.length>0&&He++;let pe=Be(P[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,He,fe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){he?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,P[pe].width,P[pe].height,te,re,P[pe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,fe,P[pe].width,P[pe].height,0,te,re,P[pe].data);for(let Ge=0;Ge<Ae.length;Ge++){let Ri=Ae[Ge].image[pe].image;he?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,0,0,Ri.width,Ri.height,te,re,Ri.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,fe,Ri.width,Ri.height,0,te,re,Ri.data)}}else{he?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,te,re,P[pe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,fe,te,re,P[pe]);for(let Ge=0;Ge<Ae.length;Ge++){let qt=Ae[Ge];he?ne&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,0,0,te,re,qt.image[pe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,fe,te,re,qt.image[pe])}}}S(w)&&w.mipmapsAutoUpdate===!0&&_(t.TEXTURE_CUBE_MAP),ae.__version=J.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function Mt(b,w,O,ee,J,ae){let ue=a.convert(O.format,O.colorSpace),$=a.convert(O.type),j=C(O.internalFormat,ue,$,O.normalized,O.colorSpace),se=i.get(w),Me=i.get(O);if(Me.__renderTarget=w,!se.__hasExternalTextures){let P=Math.max(1,w.width>>ae),K=Math.max(1,w.height>>ae);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?n.texImage3D(J,ae,j,P,K,w.depth,0,ue,$,null):n.texImage2D(J,ae,j,P,K,0,ue,$,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),le(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,J,Me.__webglTexture,0,Ct(w)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,J,Me.__webglTexture,ae),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Pi(b,w,O){if(t.bindRenderbuffer(t.RENDERBUFFER,b),w.depthBuffer){let ee=w.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,ae=y(w.stencilBuffer,J),ue=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;le(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ct(w),ae,w.width,w.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ct(w),ae,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,ae,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,b)}else{let ee=w.textures;for(let J=0;J<ee.length;J++){let ae=ee[J],ue=a.convert(ae.format,ae.colorSpace),$=a.convert(ae.type),j=C(ae.internalFormat,ue,$,ae.normalized,ae.colorSpace);le(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ct(w),j,w.width,w.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ct(w),j,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,j,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function cn(b,w,O){let ee=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(w.depthTexture);J.__renderTarget=w;let ae=ee?w.depthTexture.image[0]:w.depthTexture.image;(!J.__webglTexture||ae.width!==w.width||ae.height!==w.height)&&(ae.width=w.width,ae.height=w.height,w.depthTexture.needsUpdate=!0),ee?xe(w.depthTexture,0):ge(w.depthTexture,0);let ue=J.__webglTexture,$=Ct(w),j=ee?t.TEXTURE_CUBE_MAP_POSITIVE_X+O:t.TEXTURE_2D,se=w.depthTexture.format===Cr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===xr)le(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,j,ue,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,se,j,ue,0);else if(w.depthTexture.format===Cr)le(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,j,ue,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,se,j,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kn(b){let w=i.get(b),O=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){let ee=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=ee}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if(O)for(let ee=0;ee<6;ee++)cn(w.__webglFramebuffer[ee],b,ee);else b.texture.mipmaps.length>0?cn(w.__webglFramebuffer[0],b,0):cn(w.__webglFramebuffer,b,0);else if(O){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=t.createRenderbuffer(),Pi(w.__webglDepthbuffer[ee],b,!1);else{let J=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,ae)}}else if(b.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Pi(w.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ae),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,ae)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function di(b,w,O){let ee=i.get(b);w!==void 0&&Mt(ee.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),O!==void 0&&Kn(b)}function fi(b){let w=b.texture,O=i.get(b),ee=i.get(w);b.addEventListener("dispose",k),E(b);let J=b.textures,ae=b.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=w.version,s.memory.textures++),ae){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let j=0;j<w.mipmaps.length;j++)O.__webglFramebuffer[$][j]=t.createFramebuffer()}else O.__webglFramebuffer[$]=t.createFramebuffer()}else{if(w.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)O.__webglFramebuffer[$]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(ue)for(let $=0,j=J.length;$<j;$++){let se=i.get(J[$]);se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture(),s.memory.textures++)}if(b.samples>0&&le(b)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let j=J[$];O.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let se=a.convert(j.format,j.colorSpace),Me=a.convert(j.type),P=C(j.internalFormat,se,Me,j.normalized,j.colorSpace,b.isXRRenderTarget===!0),K=Ct(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,K,P,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,O.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=t.createRenderbuffer(),Pi(O.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ae){n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),lt(t.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Mt(O.__webglFramebuffer[$][j],b,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Mt(O.__webglFramebuffer[$],b,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(w)?_(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(ue){for(let $=0,j=J.length;$<j;$++){let se=J[$],Me=i.get(se),P=t.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(P=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(P,Me.__webglTexture),lt(P,se),Mt(O.__webglFramebuffer,b,se,t.COLOR_ATTACHMENT0+$,P,0),S(se)&&_(P)}n.unbindTexture()}else{let $=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&($=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,ee.__webglTexture),lt($,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Mt(O.__webglFramebuffer[j],b,w,t.COLOR_ATTACHMENT0,$,j);else Mt(O.__webglFramebuffer,b,w,t.COLOR_ATTACHMENT0,$,0);S(w)?_($):w.mipmaps.length>0&&t.texParameteri($,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}b.depthBuffer&&Kn(b)}function N(b){let w=b.textures;for(let O=0,ee=w.length;O<ee;O++){let J=w[O];if(S(J)&&J.mipmapsAutoUpdate===!0){let ae=L(b),ue=i.get(J).__webglTexture;n.bindTexture(ae,ue),_(ae),n.unbindTexture()}}}let hi=[];function wt(b){if(b.samples>0){if(le(b)===!1){let w=b.textures,O=b.width,ee=b.height,J=t.COLOR_BUFFER_BIT,ae=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=i.get(b),$=w.length>1;if($)for(let se=0;se<w.length;se++)n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let se=0;se<w.length;se++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),$){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ue.__webglColorRenderbuffer[se]);let Me=i.get(w[se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Me,0)}t.blitFramebuffer(0,0,O,ee,0,0,O,ee,J,t.NEAREST),l===!0&&(hi.length=0,hi.push(t.COLOR_ATTACHMENT0+se),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&hi.push(ae),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,hi))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let se=0;se<w.length;se++){n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,ue.__webglColorRenderbuffer[se]);let Me=i.get(w[se]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.TEXTURE_2D,Me,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let w=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function Ct(b){return Math.min(r.maxSamples,b.samples)}function le(b){let w=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $t(b){let w=s.render.frame;c.get(b)!==w&&(c.set(b,w),b.update())}function De(b,w){let O=b.colorSpace,ee=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Hc&&O!==ra&&(nt.getTransfer(O)===ot?(ee!==er||J!==Yn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",O)),w}function Be(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=Ye,this.resetTextureUnits=Q,this.getTextureUnits=oe,this.setTextureUnits=Se,this.setTexture2D=ge,this.setTexture2DArray=we,this.setTexture3D=Ee,this.setTextureCube=xe,this.rebindTextures=di,this.setupRenderTarget=fi,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Kn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=le,this.dispose=W}function WB(t,e){function n(i,r=ra){let a,s=nt.getTransfer(r);if(i===Yn)return t.UNSIGNED_BYTE;if(i===ug)return t.UNSIGNED_SHORT_4_4_4_4;if(i===cg)return t.UNSIGNED_SHORT_5_5_5_1;if(i===KS)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===$S)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===XS)return t.BYTE;if(i===YS)return t.SHORT;if(i===Wl)return t.UNSIGNED_SHORT;if(i===lg)return t.INT;if(i===Ji)return t.UNSIGNED_INT;if(i===Ei)return t.FLOAT;if(i===Qi)return t.HALF_FLOAT;if(i===jS)return t.ALPHA;if(i===ZS)return t.RGB;if(i===er)return t.RGBA;if(i===xr)return t.DEPTH_COMPONENT;if(i===Cr)return t.DEPTH_STENCIL;if(i===JS)return t.RED;if(i===dg)return t.RED_INTEGER;if(i===rs)return t.RG;if(i===fg)return t.RG_INTEGER;if(i===hg)return t.RGBA_INTEGER;if(i===gd||i===xd||i===yd||i===vd)if(s===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===gd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===gd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xd)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pg||i===mg||i===gg||i===xg)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===pg)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mg)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gg)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xg)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yg||i===vg||i===Sg||i===_g||i===Mg||i===Sd||i===wg)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===yg||i===vg)return s===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Sg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===_g)return a.COMPRESSED_R11_EAC;if(i===Mg)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Sd)return a.COMPRESSED_RG11_EAC;if(i===wg)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cg||i===Tg||i===Lg||i===Ag||i===Ig||i===bg||i===Eg||i===Pg||i===Rg||i===Dg||i===Fg||i===Ng||i===kg||i===Ug)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Cg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ag)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ig)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ng)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kg)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ug)return s===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bg||i===Og||i===Vg)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Bg)return s===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Og)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vg)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zg||i===Hg||i===_d||i===Gg)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===zg)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Hg)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_d)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gg)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var qB=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XB=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,y_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Qc(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new _r({vertexShader:qB,fragmentShader:XB,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Xn(new nd(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v_=class extends yr{constructor(e,n){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,u=null,c=null,f=null,d=null,p=null,m=null,v=typeof XRWebGLBinding<"u",g=new y_,h={},x=n.getContextAttributes(),S=null,_=null,L=[],C=[],y=new We,M=null,E=null,I=new Tn;I.viewport=new gt;let R=new Tn;R.viewport=new gt;let k=[I,R],F=new sg,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=L[Z];return ge===void 0&&(ge=new Rl,L[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=L[Z];return ge===void 0&&(ge=new Rl,L[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=L[Z];return ge===void 0&&(ge=new Rl,L[Z]=ge),ge.getHandSpace()};function B(Z){let ge=C.indexOf(Z.inputSource);if(ge===-1)return;let we=L[ge];we!==void 0&&(we.update(Z.inputSource,Z.frame,u||s),we.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<L.length;Z++){let ge=C[Z];ge!==null&&(C[Z]=null,L[Z].disconnect(ge))}U=null,W=null,g.reset();for(let Z in h)delete h[Z];if(e.setRenderTarget(S),p=null,d=null,f=null,r=null,_=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",G),r.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ee=null,xe=null;x.depth&&(xe=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,we=x.stencil?Cr:xr,Ee=x.stencil?ao:Ji);let Oe={colorFormat:n.RGBA8,depthFormat:xe,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new li(d.textureWidth,d.textureHeight,{format:er,type:Yn,depthTexture:new na(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,n,we),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new li(p.framebufferWidth,p.framebufferHeight,{format:er,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await r.requestReferenceSpace(o),Ye.setContext(r),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Z){for(let ge=0;ge<Z.removed.length;ge++){let we=Z.removed[ge],Ee=C.indexOf(we);Ee>=0&&(C[Ee]=null,L[Ee].disconnect(we))}for(let ge=0;ge<Z.added.length;ge++){let we=Z.added[ge],Ee=C.indexOf(we);if(Ee===-1){for(let Oe=0;Oe<L.length;Oe++)if(Oe>=C.length){C.push(we),Ee=Oe;break}else if(C[Oe]===null){C[Oe]=we,Ee=Oe;break}if(Ee===-1)break}let xe=L[Ee];xe&&xe.connect(we)}}function q(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ge=Z.near,we=Z.far;g.texture!==null&&(g.depthNear>0&&(ge=g.depthNear),g.depthFar>0&&(we=g.depthFar)),F.near=R.near=I.near=ge,F.far=R.far=I.far=we,(U!==F.near||W!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,W=F.far),F.layers.mask=Z.layers.mask|6,I.layers.mask=F.layers.mask&-5,R.layers.mask=F.layers.mask&-3;let Ee=Z.parent,xe=F.cameras;q(F,Ee);for(let Oe=0;Oe<xe.length;Oe++)q(xe[Oe],Ee);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,F,Ee)};function Q(Z,ge,we){we===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(we.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bm*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Z){return h[Z]};let oe=null;function Se(Z,ge){if(c=ge.getViewerPose(u||s),m=ge,c!==null){let we=c.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ee=!1;we.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let Re=0;Re<we.length;Re++){let lt=we[Re],_t=null;if(p!==null)_t=p.getViewport(lt);else{let un=f.getViewSubImage(d,lt);_t=un.viewport,Re===0&&(e.setRenderTargetTextures(_,un.colorTexture,un.depthStencilTexture),e.setRenderTarget(_))}let Je=k[Re];Je===void 0&&(Je=new Tn,Je.layers.enable(Re),Je.viewport=new gt,k[Re]=Je),Je.matrix.fromArray(lt.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(lt.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(_t.x,_t.y,_t.width,_t.height),Re===0&&(F.matrix.copy(Je.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(Je)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Re=f.getDepthInformation(we[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,r.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Re=0;Re<we.length;Re++){let lt=we[Re].camera;if(lt){let _t=h[lt];_t||(_t=new Qc,h[lt]=_t);let Je=f.getCameraImage(lt);_t.sourceTexture=Je}}}}for(let we=0;we<L.length;we++){let Ee=C[we],xe=L[we];Ee!==null&&xe!==void 0&&xe.update(Ee,ge,u||s)}oe&&oe(Z,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),m=null}let Ye=new Db;Ye.setAnimationLoop(Se),this.setAnimationLoop=function(Z){oe=Z},this.dispose=function(){}}},YB=new mt,Gb=new Ue;Gb.set(-1,0,0,0,1,0,0,0,1);function KB(t,e){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,a_(t)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,x,S,_){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(g,h):h.isMeshLambertMaterial?(a(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(g,h),f(g,h)):h.isMeshPhongMaterial?(a(g,h),c(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(g,h),d(g,h),h.isMeshPhysicalMaterial&&p(g,h,_)):h.isMeshMatcapMaterial?(a(g,h),m(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),v(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(s(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,x,S):h.isSpriteMaterial?u(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===On&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===On&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let x=e.get(h),S=x.envMap,_=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(YB.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gb),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function s(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,x,S){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*x,g.scale.value=S*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function d(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,x){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===On&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function v(g,h){let x=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $B(t,e,n,i){let r={},a={};function s(x,S){let _=S.program;i.uniformBlockBinding(x,_,r[x.id])}function o(x,S){let _=r[x.id];_===void 0&&(m(x),_=l(x),r[x.id]=_,x.addEventListener("dispose",g));let L=S.program;i.updateUBOMapping(x,L);let C=e.render.frame;a[x.id]!==C&&(u(x),a[x.id]=C)}function l(x){let S=t.createBuffer(),_=x.__size,L=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,_,L),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function u(x){let S=r[x.id],_=x.uniforms,L=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let C=0,y=_.length;C<y;C++){let M=_[C];if(Array.isArray(M))for(let E=0,I=M.length;E<I;E++)c(M[E],C,E,L);else c(M,C,0,L)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(x,S,_,L){if(d(x,S,_,L)===!0){let C=x.__offset,y=x.value;if(Array.isArray(y)){let M=0;for(let E=0;E<y.length;E++){let I=y[E],R=v(I,!0);f(I,x.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,C,x.__data)}}function f(x,S,_){typeof x=="number"||typeof x=="boolean"?S[_]=x:x.isMatrix3?(S[_]=x.elements[0],S[_+1]=x.elements[1],S[_+2]=x.elements[2],S[_+3]=0,S[_+4]=x.elements[3],S[_+5]=x.elements[4],S[_+6]=x.elements[5],S[_+7]=0,S[_+8]=x.elements[6],S[_+9]=x.elements[7],S[_+10]=x.elements[8],S[_+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-_),_):x.toArray(S,_)}function d(x,S,_,L){let C=x.value,y=S+"_"+_;if(Array.isArray(C)){L[y]===void 0&&(L[y]=[]);let M=L[y],E=!1;for(let I=0;I<C.length;I++)p(C[I],M,I)===!0&&(E=!0);return E}return p(C,L,y)}function p(x,S,_){if(S[_]===void 0)return typeof x=="number"||typeof x=="boolean"?S[_]=x:ArrayBuffer.isView(x)?S[_]=x.slice():S[_]=x.clone(),!0;{let L=S[_];if(typeof x=="number"||typeof x=="boolean"){if(L!==x)return S[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(L.equals(x)===!1)return L.copy(x),!0}}return!1}function m(x){let S=x.uniforms,_=0,L=16;for(let y=0,M=S.length;y<M;y++){let E=Array.isArray(S[y])?S[y]:[S[y]];for(let I=0,R=E.length;I<R;I++){let k=E[I],F=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(S[y])||Array.isArray(k.value),W=_;for(let G=0,Y=F.length;G<Y;G++){let q=F[G],Q=v(q,U),oe=_%L,Se=oe%Q.boundary,Ye=oe+Se;_+=Se,Ye!==0&&L-Ye<Q.storage&&(_+=L-Ye),G===0&&(W=_),_+=Q.storage}let B=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new B((_-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let C=_%L;return C>0&&(_+=L-C),x.__size=_,x.__cache={},this}function v(x,S){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(x){let S=x.target;S.removeEventListener("dispose",g),t.deleteBuffer(r[S.id]),delete r[S.id],delete a[S.id]}function h(){for(let x in r)t.deleteBuffer(r[x]);r={},a={}}return{bind:s,update:o,dispose:h}}var jB=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tr=null;function ZB(){return Tr===null&&(Tr=new Hm(jB,16,16,rs,Qi),Tr.name="DFG_LUT",Tr.minFilter=Un,Tr.magFilter=Un,Tr.wrapS=gr,Tr.wrapT=gr,Tr.generateMipmaps=!1,Tr.needsUpdate=!0),Tr}var Zg=class{constructor(e={}){let{canvas:n=rb(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Yn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;let v=p,g=new Set([hg,fg,dg]),h=new Set([Yn,Ji,Wl,ao,ug,cg]),x=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,C=null,y=[],M=[],E=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,k=null,F=null,U=null,W=null;this._outputColorSpace=oi;let B=0,G=0,Y=null,q=-1,Q=null,oe=new gt,Se=new gt,Ye=null,Z=new Ve(0),ge=0,we=n.width,Ee=n.height,xe=1,Oe=null,Wt=null,Re=new gt(0,0,we,Ee),lt=new gt(0,0,we,Ee),_t=!1,Je=new Za,un=new Gm,Ut=!1,ci=!1,Mt=new mt,Pi=new z,cn=new gt,Kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},di=!1;function fi(){return Y===null?xe:1}let N=i;function hi(T,D){return n.getContext(T,D)}let wt,Ct,le,$t,De,Be,b,w,O,ee,J,ae,ue,$,j,se,Me,P,K,te,re,fe,he;try{let T={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",He,!1),n.addEventListener("webglcontextrestored",Ae,!1),n.addEventListener("webglcontextcreationerror",pe,!1),N===null){let D="webgl2";if(N=hi(D,T),N===null)throw hi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(T){throw n.removeEventListener("webglcontextlost",He,!1),n.removeEventListener("webglcontextrestored",Ae,!1),n.removeEventListener("webglcontextcreationerror",pe,!1),Ne("WebGLRenderer: "+T.message),T}function Fe(){wt=new lU(N),wt.init(),re=new WB(N,wt),Ct=new Zk(N,wt,e,re),le=new HB(N,wt),Ct.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),F=N.createFramebuffer(),U=N.createFramebuffer(),W=N.createFramebuffer(),$t=new dU(N),De=new IB,Be=new GB(N,wt,le,De,Ct,re,$t),b=new oU(I),w=new c3(N),fe=new $k(N,w),O=new uU(N,w,$t,fe),ee=new hU(N,O,w,fe,$t),P=new fU(N,Ct,Be),j=new Jk(De),J=new AB(I,b,wt,Ct,fe,j),ae=new KB(I,De),ue=new EB,$=new kB(wt),Me=new Kk(I,b,le,ee,m,l),se=new zB(I,ee,Ct),he=new $B(N,$t,Ct,le),K=new jk(N,wt,$t),te=new cU(N,wt,$t),$t.programs=J.programs,I.capabilities=Ct,I.extensions=wt,I.properties=De,I.renderLists=ue,I.shadowMap=se,I.state=le,I.info=$t}v!==Yn&&(E=new mU(v,n.width,n.height,o,r,a));let ne=new v_(I,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(we,Ee,!1))},this.getSize=function(T){return T.set(we,Ee)},this.setSize=function(T,D,X=!0){if(ne.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=T,Ee=D,n.width=Math.floor(T*xe),n.height=Math.floor(D*xe),X===!0&&(n.style.width=T+"px",n.style.height=D+"px"),E!==null&&E.setSize(n.width,n.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(we*xe,Ee*xe).floor()},this.setDrawingBufferSize=function(T,D,X){we=T,Ee=D,xe=X,n.width=Math.floor(T*X),n.height=Math.floor(D*X),E!==null&&E.setSize(n.width,n.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(v===Yn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(oe)},this.getViewport=function(T){return T.copy(Re)},this.setViewport=function(T,D,X,V){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,D,X,V),le.viewport(oe.copy(Re).multiplyScalar(fi()).round())},this.getScissor=function(T){return T.copy(lt)},this.setScissor=function(T,D,X,V){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,D,X,V),le.scissor(Se.copy(lt).multiplyScalar(fi()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){le.setScissorTest(_t=T)},this.setOpaqueSort=function(T){Oe=T},this.setTransparentSort=function(T){Wt=T},this.getClearColor=function(T){return T.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,X=!0){let V=0;if(T){let H=!1;if(Y!==null){let ce=Y.texture.format;H=g.has(ce)}if(H){let ce=Y.texture.type,Ce=h.has(ce),de=Me.getClearColor(),ye=Me.getClearAlpha(),Ie=de.r,ke=de.g,Qe=de.b;Ce?(x[0]=Ie,x[1]=ke,x[2]=Qe,x[3]=ye,N.clearBufferuiv(N.COLOR,0,x)):(S[0]=Ie,S[1]=ke,S[2]=Qe,S[3]=ye,N.clearBufferiv(N.COLOR,0,S))}else V|=N.COLOR_BUFFER_BIT}D&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){n.removeEventListener("webglcontextlost",He,!1),n.removeEventListener("webglcontextrestored",Ae,!1),n.removeEventListener("webglcontextcreationerror",pe,!1),E!==null&&E.dispose(),Me.dispose(),ue.dispose(),$.dispose(),Be.dispose(),De.dispose(),b.dispose(),ee.dispose(),O.dispose(),fe.dispose(),he.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",M_),ne.removeEventListener("sessionend",w_),os.stop()};function He(T){T.preventDefault(),i_("WebGLRenderer: Context Lost."),R=!0}function Ae(){i_("WebGLRenderer: Context Restored."),R=!1;let T=$t.autoReset,D=se.enabled,X=se.autoUpdate,V=se.needsUpdate,H=se.type;Fe(),$t.autoReset=T,se.enabled=D,se.autoUpdate=X,se.needsUpdate=V,se.type=H}function pe(T){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){let D=T.target;D.removeEventListener("dispose",Ge),qt(D)}function qt(T){Ri(T),De.remove(T)}function Ri(T){let D=De.get(T).programs;D!==void 0&&(D.forEach(function(X){J.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,X,V,H,ce){D===null&&(D=Kn);let Ce=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=Jb(T,D,X,V,H);le.setMaterial(V,Ce);let ye=X.index,Ie=1;if(V.wireframe===!0){if(ye=O.getWireframeAttribute(X),ye===void 0)return;Ie=2}let ke=X.drawRange,Qe=X.attributes.position,Le=ke.start*Ie,Ke=(ke.start+ke.count)*Ie;ce!==null&&(Le=Math.max(Le,ce.start*Ie),Ke=Math.min(Ke,(ce.start+ce.count)*Ie)),ye!==null?(Le=Math.max(Le,0),Ke=Math.min(Ke,ye.count)):Qe!=null&&(Le=Math.max(Le,0),Ke=Math.min(Ke,Qe.count));let Bt=Ke-Le;if(Bt<0||Bt===1/0)return;fe.setup(H,V,de,X,ye);let ft,ct=K;if(ye!==null&&(ft=w.get(ye),ct=te,ct.setIndex(ft)),H.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*fi()),ct.setMode(N.LINES)):ct.setMode(N.TRIANGLES);else if(H.isLine){let pn=V.linewidth;pn===void 0&&(pn=1),le.setLineWidth(pn*fi()),H.isLineSegments?ct.setMode(N.LINES):H.isLineLoop?ct.setMode(N.LINE_LOOP):ct.setMode(N.LINE_STRIP)}else H.isPoints?ct.setMode(N.POINTS):H.isSprite&&ct.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let pn=H._multiDrawStarts,Te=H._multiDrawCounts,bn=H._multiDrawCount,st=ye?w.get(ye).bytesPerElement:1,ls=De.get(V).currentProgram.getUniforms();for(let mn=0;mn<bn;mn++)ls.setValue(N,"_gl_DrawID",mn),ct.render(pn[mn]/st,Te[mn])}else if(H.isInstancedMesh)ct.renderInstances(Le,Bt,H.count);else if(X.isInstancedBufferGeometry){let pn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,pn);ct.renderInstances(Le,Bt,Te)}else ct.render(Le,Bt)};function __(T,D,X,V){k!==null&&T.isNodeMaterial&&k.setObject(V,T),Ut===!0&&j.setState(T,X,!1),T.transparent===!0&&T.side===Mr&&T.forceSinglePass===!1?(T.side=On,T.needsUpdate=!0,$l(T,D,V),T.side=ns,T.needsUpdate=!0,$l(T,D,V),T.side=Mr):$l(T,D,V)}this.compile=function(T,D,X=null){X===null&&(X=T),k!==null&&k.renderStart(T,D,X),C=$.get(X),C.init(D),M.push(C),X.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(C.pushLight(H),H.castShadow&&C.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(C.pushLight(H),H.castShadow&&C.pushShadow(H))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),ci=this.localClippingEnabled,Ut=j.init(this.clippingPlanes,ci),Ut===!0&&j.setGlobalState(this.clippingPlanes,D),k!==null&&se.render(C.state.shadowsArray,X,D);let V=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ce=H.material;if(ce)if(Array.isArray(ce))for(let Ce=0;Ce<ce.length;Ce++){let de=ce[Ce];__(de,X,D,H),V.add(de)}else __(ce,X,D,H),V.add(ce)}),C=M.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(T,D,X=null){let V=this.compile(T,D,X);return new Promise(H=>{function ce(){if(V.forEach(function(Ce){let ye=De.get(Ce).currentProgram;(ye===void 0||ye.isReady())&&V.delete(Ce)}),V.size===0){H(T);return}setTimeout(ce,10)}wt.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ix=null;function jb(T){ix&&ix(T)}function M_(){os.stop()}function w_(){os.start()}let os=new Db;os.setAnimationLoop(jb),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(T){ix=T,ne.setAnimationLoop(T),T===null?os.stop():os.start()},ne.addEventListener("sessionstart",M_),ne.addEventListener("sessionend",w_),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;k!==null&&k.renderStart(T,D);let X=ne.enabled===!0&&ne.isPresenting===!0,V=E!==null&&(Y===null||X)&&E.begin(I,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(D),D=ne.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,D,Y),C=$.get(T,M.length),C.init(D),C.state.textureUnits=Be.getTextureUnits(),M.push(C),Mt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?un.setFromArrayCamera(D):Je.setFromProjectionMatrix(Mt,Ai,D.reversedDepth),ci=this.localClippingEnabled,Ut=j.init(this.clippingPlanes,ci),L=ue.get(T,y.length),L.init(),y.push(L),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ce=I.xr.getDepthSensingMesh();Ce!==null&&rx(Ce,D,-1/0,I.sortObjects)}rx(T,D,0,I.sortObjects),L.finish(),k!==null&&k.updateLights(C.state.lightsArray),I.sortObjects===!0&&L.sort(Oe,Wt),di=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,di&&Me.addToRenderList(L,T),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&j.beginShadows();let H=C.state.shadowsArray;if(se.render(H,T,D),Ut===!0&&j.endShadows(),(V&&E.hasRenderPass())===!1){let Ce=L.opaque,de=L.transmissive;if(C.setupLights(),D.isArrayCamera){let ye=D.cameras;if(de.length>0)for(let Ie=0,ke=ye.length;Ie<ke;Ie++){let Qe=ye[Ie];T_(Ce,de,T,Qe)}di&&Me.render(T);for(let Ie=0,ke=ye.length;Ie<ke;Ie++){let Qe=ye[Ie];C_(L,T,Qe,Qe.viewport)}}else de.length>0&&T_(Ce,de,T,D),di&&Me.render(T),C_(L,T,D)}Y!==null&&G===0&&(Be.updateMultisampleRenderTarget(Y),Be.updateRenderTargetMipmap(Y)),V&&E.end(I),T.isScene===!0&&T.onAfterRender(I,T,D),fe.resetDefaultState(),q=-1,Q=null,M.pop(),M.length>0?(C=M[M.length-1],Be.setTextureUnits(C.state.textureUnits),Ut===!0&&j.setGlobalState(I.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?L=y[y.length-1]:L=null,k!==null&&k.renderEnd()};function rx(T,D,X,V){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)C.pushLight(T),T.castShadow&&C.pushShadow(T);else if(T.isSprite){let Ce=D.isArrayCamera?un:Je;if(!T.frustumCulled||T.intersectsFrustum(Ce)){V&&cn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let de=ee.update(T),ye=T.material;ye.visible&&L.push(T,de,ye,X,cn.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let Ce=D.isArrayCamera?un:Je;if(!T.frustumCulled||T.intersectsFrustum(Ce)){let de=ee.update(T),ye=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),cn.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),cn.copy(de.boundingSphere.center)),cn.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(ye)){let Ie=de.groups;for(let ke=0,Qe=Ie.length;ke<Qe;ke++){let Le=Ie[ke],Ke=ye[Le.materialIndex];Ke&&Ke.visible&&L.push(T,de,Ke,X,cn.z,Le,D)}}else ye.visible&&L.push(T,de,ye,X,cn.z,null,D)}}}let ce=T.children;for(let Ce=0,de=ce.length;Ce<de;Ce++)rx(ce[Ce],D,X,V)}function C_(T,D,X,V){let{opaque:H,transmissive:ce,transparent:Ce}=T;C.setupLightsView(X),Ut===!0&&j.setGlobalState(I.clippingPlanes,X),V&&le.viewport(oe.copy(V)),H.length>0&&Gd(H,D,X),ce.length>0&&Gd(ce,D,X),Ce.length>0&&Gd(Ce,D,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function T_(T,D,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[V.id]===void 0){let Le=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[V.id]=new li(1,1,{generateMipmaps:!0,type:Le?Qi:Yn,minFilter:ro,samples:Math.max(4,Ct.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let ce=C.state.transmissionRenderTarget[V.id],Ce=V.viewport||oe;ce.setSize(Ce.z*I.transmissionResolutionScale,Ce.w*I.transmissionResolutionScale);let de=I.getRenderTarget(),ye=I.getActiveCubeFace(),Ie=I.getActiveMipmapLevel();I.setRenderTarget(ce),I.getClearColor(Z),ge=I.getClearAlpha(),ge<1&&I.setClearColor(16777215,.5),I.clear(),di&&Me.render(X);let ke=I.toneMapping;I.toneMapping=wr;let Qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),C.setupLightsView(V),Ut===!0&&j.setGlobalState(I.clippingPlanes,V),Gd(T,X,V),Be.updateMultisampleRenderTarget(ce),Be.updateRenderTargetMipmap(ce),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ke=0,Bt=D.length;Ke<Bt;Ke++){let ft=D[Ke],{object:ct,geometry:pn,material:Te,group:bn}=ft;if(Te.side===Mr&&ct.layers.test(V.layers)){let st=Te.side;Te.side=On,Te.needsUpdate=!0,L_(ct,X,V,pn,Te,bn),Te.side=st,Te.needsUpdate=!0,Le=!0}}Le===!0&&(Be.updateMultisampleRenderTarget(ce),Be.updateRenderTargetMipmap(ce))}I.setRenderTarget(de,ye,Ie),I.setClearColor(Z,ge),Qe!==void 0&&(V.viewport=Qe),I.toneMapping=ke}function Gd(T,D,X){let V=D.isScene===!0?D.overrideMaterial:null;for(let H=0,ce=T.length;H<ce;H++){let Ce=T[H],{object:de,geometry:ye,group:Ie}=Ce,ke=Ce.material;ke.allowOverride===!0&&V!==null&&(ke=V),de.layers.test(X.layers)&&L_(de,D,X,ye,ke,Ie)}}function L_(T,D,X,V,H,ce){k!==null&&H.isNodeMaterial&&k.setObject(T,H),T.onBeforeRender(I,D,X,V,H,ce),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(I,D,X,V,T,ce),H.transparent===!0&&H.side===Mr&&H.forceSinglePass===!1?(H.side=On,H.needsUpdate=!0,I.renderBufferDirect(X,D,V,H,T,ce),H.side=ns,H.needsUpdate=!0,I.renderBufferDirect(X,D,V,H,T,ce),H.side=Mr):I.renderBufferDirect(X,D,V,H,T,ce),T.onAfterRender(I,D,X,V,H,ce)}function A_(T){let D=0;for(let X of T)X.texture!==null&&D++;return D}function $l(T,D,X){D.isScene!==!0&&(D=Kn);let V=De.get(T),H=C.state.lights,ce=C.state.shadowsArray,Ce=H.state.version,de=J.getParameters(T,H.state,ce,D,X,C.state.lightProbeGridArray),ye=J.getProgramCacheKey(de),Ie=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=b.get(T.envMap||V.environment,ke),V.envMapRotation=V.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",Ge),Ie=new Map,V.programs=Ie,V.programVariants=new Map);let Qe=Ie.get(ye);if(Qe!==void 0){if(V.currentProgram===Qe&&V.lightsStateVersion===Ce)return b_(T,de),Qe}else de.uniforms=J.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,X,de),T.onBeforeCompile(de,I),Qe=J.acquireProgram(de,ye),Ie.set(ye,Qe),V.uniforms=de.uniforms;let Le=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=j.uniform),b_(T,de),V.needsLights=eE(T),V.lightsStateVersion=Ce,V.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.sunLights.value=H.state.sun,Le.sunLightShadows.value=H.state.sunShadow,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.sunShadowMatrix.value=H.state.sunShadowMatrix,Le.sunShadowCascade.value=H.state.sunShadowCascade,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=A_(C.state.lightProbeGridArray),V.currentProgram=Qe,V.uniformsList=null,Qe}function Zb(T,D,X,V,H){let ce=De.get(T),Ce=ce.currentProgram.id+","+V+","+H,de=ce.programVariants.get(Ce);return de===void 0?(de=$l(T,D,X),ce.programVariants.set(Ce,de)):(ce.currentProgram=de,ce.uniformsList=null,ce.outputColorSpace=V,ce.toneMapping=H),de}function I_(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=ql.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function b_(T,D){let X=De.get(T);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Jb(T,D,X,V,H){D.isScene!==!0&&(D=Kn),Be.resetTextureUnits();let ce=D.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,de=Y===null?I.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nt.workingColorSpace,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ie=b.get(V.envMap||Ce,ye),ke=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Le=!!X.morphAttributes.position,Ke=!!X.morphAttributes.normal,Bt=!!X.morphAttributes.color,ft=wr;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ft=I.toneMapping);let ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pn=ct!==void 0?ct.length:0,Te=De.get(V),bn=C.state.lights;if(Ut===!0&&(ci===!0||T!==Q)){let xt=T===Q&&V.id===q;j.setState(V,T,xt)}let st=!1,ls=!1;V.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==bn.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Ie||V.fog===!0&&Te.fog!==ce||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==j.numPlanes||Te.numIntersection!==j.numIntersection)||Te.vertexAlphas!==ke||Te.vertexTangents!==Qe||Te.morphTargets!==Le||Te.morphNormals!==Ke||Te.morphColors!==Bt||Te.morphTargetsCount!==pn||Te.numLightProbeGrids!==A_(C.state.lightProbeGridArray)?st=!0:(Te.outputColorSpace!==de||Te.toneMapping!==ft)&&(ls=!0):(st=!0,Te.__version=V.version);let mn=Te.currentProgram;(st===!0||ls===!0)&&(mn=ls===!0?Zb(V,D,H,de,ft):$l(V,D,H),k&&V.isNodeMaterial&&k.onUpdateProgram(V,mn,Te));let Wd=!1,aa=!1,us=!1,it=mn.getUniforms(),an=Te.uniforms;if(le.useProgram(mn.program)&&(Wd=!0,aa=!0,us=!0),V.id!==q&&(q=V.id,aa=!0),Wd||Q!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),it.setValue(N,"projectionMatrix",T.projectionMatrix),it.setValue(N,"viewMatrix",T.matrixWorldInverse);let jt=it.map.cameraPosition;jt!==void 0&&jt.setValue(N,Pi.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&it.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&it.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,aa=!0,us=!0)}if(Te.needsLights&&(bn.state.sunShadowMap.length>0&&it.setValue(N,"sunShadowMap",bn.state.sunShadowMap,Be),bn.state.directionalShadowMap.length>0&&it.setValue(N,"directionalShadowMap",bn.state.directionalShadowMap,Be),bn.state.spotShadowMap.length>0&&it.setValue(N,"spotShadowMap",bn.state.spotShadowMap,Be),bn.state.pointShadowMap.length>0&&it.setValue(N,"pointShadowMap",bn.state.pointShadowMap,Be)),H.isSkinnedMesh){it.setOptional(N,H,"bindMatrix"),it.setOptional(N,H,"bindMatrixInverse");let xt=H.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),it.setValue(N,"boneTexture",xt.boneTexture,Be))}H.isBatchedMesh&&(it.setOptional(N,H,"batchingTexture"),it.setValue(N,"batchingTexture",H._matricesTexture,Be),it.setOptional(N,H,"batchingIdTexture"),it.setValue(N,"batchingIdTexture",H._indirectTexture,Be),it.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&it.setValue(N,"batchingColorTexture",H._colorsTexture,Be));let Di=X.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&P.update(H,X,mn),(aa||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,it.setValue(N,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(an.envMapIntensity.value=D.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=ZB()),aa){if(it.setValue(N,"toneMappingExposure",I.toneMappingExposure),Te.needsLights&&Qb(an,us),ce&&V.fog===!0&&ae.refreshFogUniforms(an,ce),ae.refreshMaterialUniforms(an,V,xe,Ee,C.state.transmissionRenderTarget[T.id]),Te.needsLights&&Te.numLightProbeGrids>0){let xt=_,jt=0;for(let tr of C.state.lightProbeGridArray)tr.texture!==null&&(xt.textures[jt]=tr.texture,xt.min[jt]=tr.boundingBox.min,xt.max[jt]=tr.boundingBox.max,xt.resolution[jt]=tr.resolution,xt.intensity[jt]=tr.intensity,jt++);for(let tr in xt)xt[tr].length=jt;an.probesSH.value=xt.textures,an.probesMin.value=xt.min,an.probesMax.value=xt.max,an.probesResolution.value=xt.resolution,an.probesIntensity.value=xt.intensity}ql.upload(N,I_(Te),an,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ql.upload(N,I_(Te),an,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&it.setValue(N,"center",H.center),it.setValue(N,"modelViewMatrix",H.modelViewMatrix),it.setValue(N,"normalMatrix",H.normalMatrix),it.setValue(N,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let xt=V.uniformsGroups;for(let jt=0,tr=xt.length;jt<tr;jt++){let P_=xt[jt];he.update(P_,mn),he.bind(P_,mn)}}return mn}function Qb(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function eE(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,D,X){let V=De.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),De.get(T.texture).__webglTexture=D,De.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let X=De.get(T);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,X=0){Y=T,B=D,G=X;let V=null,H=!1,ce=!1;if(T){let de=De.get(T);if(de.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(N.FRAMEBUFFER,de.__webglFramebuffer),oe.copy(T.viewport),Se.copy(T.scissor),Ye=T.scissorTest,le.viewport(oe),le.scissor(Se),le.setScissorTest(Ye),q=-1;return}else if(de.__webglFramebuffer===void 0)Be.setupRenderTarget(T);else if(de.__hasExternalTextures)Be.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(de.__boundDepthTexture!==ke){if(ke!==null&&De.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(T)}}let ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ce=!0);let Ie=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?V=Ie[D][X]:V=Ie[D],H=!0):T.samples>0&&Be.useMultisampledRTT(T)===!1?V=De.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?V=Ie[X]:V=Ie,oe.copy(T.viewport),Se.copy(T.scissor),Ye=T.scissorTest}else oe.copy(Re).multiplyScalar(xe).round(),Se.copy(lt).multiplyScalar(xe).round(),Ye=_t;if(X!==0&&(V=F),le.bindFramebuffer(N.FRAMEBUFFER,V)&&le.drawBuffers(T,V),le.viewport(oe),le.scissor(Se),le.setScissorTest(Ye),H){let de=De.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,X)}else if(ce){let de=D;for(let ye=0;ye<T.textures.length;ye++){let Ie=De.get(T.textures[ye]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ye,Ie.__webglTexture,X,de)}}else if(T!==null&&X!==0){let de=De.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,X)}q=-1};function E_(T){let D=De.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=Ct.textureFormatReadable(T.format),D.__typeReadable=Ct.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,X,V,H,ce,Ce,de=0){if(!(T&&T.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(ye=ye[Ce]),Array.isArray(ye)&&(ye=ye[0]),ye){let Ie=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,ye);try{let ke=T.textures[de],Qe=ke.format,Le=ke.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ke=E_(ke);if(Ke.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-V&&X>=0&&X<=T.height-H&&N.readPixels(D,X,V,H,re.convert(Qe),re.convert(Le),ce)}finally{le.bindFramebuffer(N.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,D,X,V,H,ce,Ce,de=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(ye=ye[Ce]),Array.isArray(ye)&&(ye=ye[0]),ye)if(D>=0&&D<=T.width-V&&X>=0&&X<=T.height-H){let Ie=le.getBoundFramebuffer(N.READ_FRAMEBUFFER);le.bindFramebuffer(N.READ_FRAMEBUFFER,ye);let ke=T.textures[de],Qe=ke.format,Le=ke.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ke=E_(ke);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.bufferData(N.PIXEL_PACK_BUFFER,ce.byteLength,N.STREAM_READ),N.readPixels(D,X,V,H,re.convert(Qe),re.convert(Le),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(N.READ_FRAMEBUFFER,Ie);let ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sb(N,ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ce),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Bt),N.deleteSync(ft),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,X=0){let V=Math.pow(2,-X),H=Math.floor(T.image.width*V),ce=Math.floor(T.image.height*V),Ce=D!==null?D.x:0,de=D!==null?D.y:0;Be.setTexture2D(T,0),le.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Ce,de,H,ce),le.unbindTexture()},this.copyTextureToTexture=function(T,D,X=null,V=null,H=0,ce=0){let Ce,de,ye,Ie,ke,Qe,Le,Ke,Bt,ft=T.isCompressedTexture?T.mipmaps[ce]:T.image;if(X!==null)Ce=X.max.x-X.min.x,de=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,Ie=X.min.x,ke=X.min.y,Qe=X.isBox3?X.min.z:0;else{let it=Math.pow(2,-H);Ce=Math.floor(T.width*it),de=Math.floor(T.height*it),T.isDataArrayTexture?ye=ft.depth:T.isData3DTexture?ye=Math.floor(ft.depth*it):ye=1,Ie=0,ke=0,Qe=0}V!==null?(Le=V.x,Ke=V.y,Bt=V.z):(Le=0,Ke=0,Bt=0);let ct=re.convert(D.format),pn=re.convert(D.type),Te;D.isData3DTexture?(Be.setTexture3D(D,0),Te=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Be.setTexture2DArray(D,0),Te=N.TEXTURE_2D_ARRAY):(Be.setTexture2D(D,0),Te=N.TEXTURE_2D),le.activeTexture(N.TEXTURE0),le.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),le.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),le.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let bn=le.getParameter(N.UNPACK_ROW_LENGTH),st=le.getParameter(N.UNPACK_IMAGE_HEIGHT),ls=le.getParameter(N.UNPACK_SKIP_PIXELS),mn=le.getParameter(N.UNPACK_SKIP_ROWS),Wd=le.getParameter(N.UNPACK_SKIP_IMAGES);le.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),le.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),le.pixelStorei(N.UNPACK_SKIP_ROWS,ke),le.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);let aa=T.isDataArrayTexture||T.isData3DTexture,us=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let it=De.get(T),an=De.get(D),Di=De.get(it.__renderTarget),xt=De.get(an.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,Di.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let jt=0;jt<ye;jt++)aa&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(T).__webglTexture,H,Qe+jt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(D).__webglTexture,ce,Bt+jt)),N.blitFramebuffer(Ie,ke,Ie+Ce,ke+de,Le,Ke,Le+Ce,Ke+de,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||De.has(T)){let it=De.get(T),an=De.get(D);le.bindFramebuffer(N.READ_FRAMEBUFFER,U),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,W);for(let Di=0;Di<ye;Di++)aa?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,it.__webglTexture,H,Qe+Di):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,it.__webglTexture,H),us?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,an.__webglTexture,ce,Bt+Di):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,an.__webglTexture,ce),H!==0?N.blitFramebuffer(Ie,ke,Ie+Ce,ke+de,Le,Ke,Le+Ce,Ke+de,N.COLOR_BUFFER_BIT,N.NEAREST):us?N.copyTexSubImage3D(Te,ce,Le,Ke,Bt+Di,Ie,ke,Ce,de):N.copyTexSubImage2D(Te,ce,Le,Ke,Ie,ke,Ce,de);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else us?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Te,ce,Le,Ke,Bt,Ce,de,ye,ct,pn,ft.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Te,ce,Le,Ke,Bt,ft.width,ft.height,ye,ct,ft.data):N.texSubImage3D(Te,ce,Le,Ke,Bt,Ce,de,ye,ct,pn,ft):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ce,Le,Ke,Ce,de,ct,pn,ft.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ce,Le,Ke,ft.width,ft.height,ct,ft.data):N.texSubImage2D(N.TEXTURE_2D,ce,Le,Ke,Ce,de,ct,pn,ft);le.pixelStorei(N.UNPACK_ROW_LENGTH,bn),le.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st),le.pixelStorei(N.UNPACK_SKIP_PIXELS,ls),le.pixelStorei(N.UNPACK_SKIP_ROWS,mn),le.pixelStorei(N.UNPACK_SKIP_IMAGES,Wd),ce===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Te),le.unbindTexture()},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&Be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Be.setTextureCube(T,0):T.isData3DTexture?Be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Be.setTexture2DArray(T,0):Be.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){B=0,G=0,Y=null,le.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}};var tx=ze(et());var Wb=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ex=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();var Ld=ze(et());var qb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var Xb=(0,Ld.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:a,iconNode:s,...o},l)=>(0,Ld.createElement)("svg",{ref:l,...qb,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:ex("lucide",r),...o},[...s.map(([u,c])=>(0,Ld.createElement)(u,c)),...Array.isArray(a)?a:[a]]));var Xe=(t,e)=>{let n=(0,tx.forwardRef)(({className:i,...r},a)=>(0,tx.createElement)(Xb,{ref:a,iconNode:e,className:ex(`lucide-${Wb(t)}`,i),...r}));return n.displayName=`${t}`,n};var Ad=Xe("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);var Id=Xe("Bell",[["path",{d:"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",key:"1qo2s2"}],["path",{d:"M10.3 21a1.94 1.94 0 0 0 3.4 0",key:"qgo35s"}]]);var Kl=Xe("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);var bd=Xe("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var Ed=Xe("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);var Pd=Xe("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var oo=Xe("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);var Rd=Xe("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);var Dd=Xe("Fingerprint",[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]]);var Fd=Xe("Github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);var Nd=Xe("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);var kd=Xe("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var Ud=Xe("Plane",[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]]);var Bd=Xe("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);var Od=Xe("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);var as=Xe("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);var Vd=Xe("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var ss=Xe("Utensils",[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]]);var zd=Xe("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);var Hd=Xe("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);var A=ze(Or(),1),bt=[.22,1,.36,1],Yb=[{bank:"Meridian Bank",card:"Card 4219",merchant:"Metro Cab",category:"Travel",amount:"\u20B9840.00",balance:"\u20B924,110.50",time:"Just now"},{bank:"Axis UPI",card:"UPI \xB7 9912",merchant:"Blue Tokai Coffee",category:"Meals",amount:"\u20B9420.00",balance:"\u20B923,690.50",time:"2m ago"},{bank:"HDFC Corporate",card:"Card 8804",merchant:"IndiGo Airlines",category:"Trip \xB7 BLR",amount:"\u20B96,450.00",balance:"\u20B917,240.50",time:"5m ago"}],S_={expenses:{label:"Expenses",cardGroup:"money",summaryLabel:"CLAIMABLE THIS MONTH",summaryValue:"\u20B912,480",claimable:!0,barLabel:"Travel 76% \xB7 Meals 17% \xB7 Other 7%",bars:[{pct:76,color:"var(--accent)"},{pct:17,color:"var(--emerald)"},{pct:7,color:"var(--gold)"}],footerTip:"PDF claim sheet ready with UPI QR",rows:[{title:"Metro Cab",sub:"Travel \xB7 Receipt attached",val:"\u20B9840"},{title:"Northside Bistro",sub:"Team Lunch \xB7 Receipt",val:"\u20B92,150"},{title:"Harbor Inn",sub:"Lodging \xB7 2 nights",val:"\u20B99,490"}]},splits:{label:"Splits",cardGroup:"shared",summaryLabel:"OWED TO YOU",summaryValue:"\u20B91,640",claimable:!0,barLabel:"Settled 64% \xB7 Pending 36%",bars:[{pct:64,color:"var(--emerald)"},{pct:36,color:"var(--accent)"}],footerTip:"2 friends have open balances",rows:[{title:"Rohan",sub:"Dinner split \xB7 2 items",val:"+\u20B9920"},{title:"Meera",sub:"Cab share \xB7 Airport",val:"+\u20B9720"}]},trips:{label:"Trips",cardGroup:"shared",summaryLabel:"BENGALURU \xB7 3 DAYS",summaryValue:"\u20B918,200",claimable:!1,barLabel:"Budget \u20B925,000 \xB7 73% used",bars:[{pct:73,color:"var(--accent)"}],footerTip:"9 entries grouped in 1 itinerary",rows:[{title:"Day 1 \xB7 Flights & Cab",sub:"4 entries",val:"\u20B97,400"},{title:"Day 2 \xB7 Hotel & Meals",sub:"5 entries",val:"\u20B910,800"}]},garage:{label:"Garage",cardGroup:"automation",summaryLabel:"FUEL & SERVICE",summaryValue:"16.4 km/L",claimable:!1,barLabel:"Service interval \xB7 82% remaining",bars:[{pct:82,color:"var(--emerald)"}],footerTip:"Next oil service in 1,820 km",rows:[{title:"Highway Fuel Stop",sub:"28.5 L \xB7 42,180 km",val:"\u20B92,940"},{title:"Periodic Service",sub:"Oil & filter",val:"\u20B93,600"}]},life:{label:"Life",cardGroup:"life",summaryLabel:"DAILY UTILITIES",summaryValue:"3 Modules",claimable:!1,barLabel:"Dining \xB7 Watchlist \xB7 Gym",bars:[{pct:40,color:"var(--accent)"},{pct:30,color:"var(--gold)"},{pct:30,color:"var(--emerald)"}],footerTip:"All synced locally in SQLite",rows:[{title:"Dining Log",sub:"12 saved spots",val:"Map"},{title:"Watchlist",sub:"8 queued",val:"OMDb"},{title:"Gym Tracker",sub:"Push Day",val:"5 sets"}]}},QB=[{id:"money",targetTab:"expenses",icon:zd,title:"Money & Claims",badge:"PDF + UPI QR",desc:"Categorized expense feed, receipt photo wallet, and one-click PDF/CSV reimbursement sheets.",items:["Receipt photo wallet","UPI QR on claim sheets"]},{id:"automation",targetTab:"garage",icon:as,title:"Automation & Garage",badge:"On-device AI",desc:"Bank SMS & notification overlay, on-device receipt OCR, voice entry, plus Garage Pro fuel logs.",items:["One-tap floating overlay","Fuel & mileage tracking"]},{id:"shared",targetTab:"splits",icon:Ud,title:"Shared & Trips",badge:"Offline-ready",desc:"Split bills with contact balances and organize multi-day trip itineraries and budgets.",items:["Contact debt tallies","Multi-day trip budgets"]},{id:"life",targetTab:"life",icon:ss,title:"Life Utilities",badge:"Biometric lock",desc:"Dining & dish notes with Leaflet map view, OMDb movie watchlist, and gym workout logger.",items:["Dining map & dish notes","Watchlist & gym sets"]}],eO=[{q:"Do I have to grant SMS or Notification access?",a:"No. You can log expenses manually, by voice, or by scanning a receipt photo without enabling bank alert detection."},{q:"How do I back up my data if I switch phones?",a:"You can connect your own Google Drive account in Settings to back up and restore your database, or export CSV/PDF files anytime."},{q:"Is Buxman free and open source?",a:"Yes. Buxman is released under the MIT License and the full source code is available on GitHub."}];function tO(){let t=(0,In.useRef)(null);return(0,In.useEffect)(()=>{let e=t.current;if(!e)return;let n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i;try{i=new Zg({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}i.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let r=new Yc,a=new Tn(42,1,.1,100);a.position.set(0,.2,9.2),r.add(new cd(16777215,.85));let s=new ud(7172341,2.2);s.position.set(5,6,7),r.add(s);let o=new Vl(16762967,2.4,18);o.position.set(2.5,2.4,4),r.add(o);let l=new Vl(3462041,1.5,16);l.position.set(-3,-2,3),r.add(l);let u=new Zi;r.add(u);let c=new fd(26,26,5659112,5659112);c.position.set(0,-3.4,-2),c.material.transparent=!0,c.material.opacity=.14,r.add(c);let d=[{w:3.6,h:2.2,d:.08,x:.1,y:.35,z:0,rx:-.22,ry:-.38,color:5659112,op:.26},{w:3.1,h:1.9,d:.07,x:-.65,y:-.65,z:.85,rx:-.14,ry:-.2,color:3462041,op:.22},{w:2.5,h:1.55,d:.06,x:.9,y:-1.15,z:-.6,rx:-.25,ry:-.45,color:7172341,op:.18}].map((B,G)=>{let Y=new Zi,q=new Ja(B.w,B.h,B.d),Q=new rd({color:B.color,transparent:!0,opacity:B.op,roughness:.18,metalness:.15,clearcoat:.8}),oe=new Xn(q,Q),Se=new td(q),Ye=new kl(Se,new to({color:B.color,transparent:!0,opacity:.72}));return Y.add(oe),Y.add(Ye),Y.position.set(B.x,B.y,B.z),Y.rotation.set(B.rx,B.ry,0),Y.userData={baseY:B.y,phase:G*1.4},u.add(Y),Y}),p=new Zi,m=new ed(.55,.55,.12,48),v=new Bl({color:16762967,metalness:.65,roughness:.22,emissive:8015360,emissiveIntensity:.2}),g=new Xn(m,v);g.rotation.x=Math.PI/2;let h=new id(.82,.025,16,64),x=new Nl({color:7172341,transparent:!0,opacity:.65}),S=new Xn(h,x);p.add(g),p.add(S),p.position.set(1.65,1.55,1.15),u.add(p);let _=140,L=new Float32Array(_*3);for(let B=0;B<_;B++)L[B*3]=(Math.random()-.4)*14,L[B*3+1]=(Math.random()-.5)*9,L[B*3+2]=(Math.random()-.5)*7-1;let C=new Ln;C.setAttribute("position",new bi(L,3));let y=new Ul({color:7172341,size:.065,transparent:!0,opacity:.65}),M=new jc(C,y);r.add(M);let E=()=>{let B=e.parentElement;if(!B)return;let G=B.clientWidth,Y=B.clientHeight;i.setSize(G,Y,!1),a.aspect=G/Math.max(Y,1),a.updateProjectionMatrix(),u.position.x=G<960?0:2.1,u.position.y=G<960?-.4:.1};E(),window.addEventListener("resize",E);let I=0,R=0,k=B=>{I=(B.clientX/window.innerWidth-.5)*2,R=(B.clientY/window.innerHeight-.5)*2};window.addEventListener("pointermove",k,{passive:!0});let F=0,U=new dd,W=()=>{let B=U.getElapsedTime();if(!n){let G=Math.min(window.scrollY/600,1);u.rotation.y+=(I*.22-u.rotation.y)*.05,u.rotation.x+=(-R*.14-u.rotation.x)*.05,u.position.z=-G*1.4,d.forEach((Y,q)=>{Y.position.y=Y.userData.baseY+Math.sin(B*1.1+Y.userData.phase)*.14,Y.rotation.z=Math.sin(B*.7+q)*.04}),p.position.y=1.55+Math.sin(B*1.5)*.18,g.rotation.z=B*.9,S.rotation.x=B*.4,S.rotation.y=B*.6,M.rotation.y=B*.04}i.render(r,a),n||(F=requestAnimationFrame(W))};return W(),()=>{cancelAnimationFrame(F),window.removeEventListener("resize",E),window.removeEventListener("pointermove",k),i.dispose()}},[]),(0,A.jsx)("canvas",{ref:t,className:"hero-canvas","aria-hidden":"true"})}function nx({size:t=48,mood:e="peek"}){let[n,i]=(0,In.useState)(!1);return(0,A.jsx)(tt.button,{type:"button",onClick:()=>i(r=>!r),whileHover:{scale:1.08,rotate:-4},whileTap:{scale:.92,rotate:4},animate:e==="alert"?{y:[0,-5,0],rotate:[0,-4,4,0]}:e==="celebrate"?{y:[0,-8,0],scale:[1,1.08,1]}:n?{y:[0,-8,0]}:{y:0},transition:{type:"spring",stiffness:360,damping:16},className:"bux-mascot-btn","aria-label":"Bux mascot",title:"Bux the Wallet",children:(0,A.jsxs)("svg",{width:t,height:t,viewBox:"0 0 200 200","aria-hidden":"true",children:[(0,A.jsx)("circle",{cx:"100",cy:"100",r:"88",fill:"var(--accent-soft)"}),e==="ready"&&(0,A.jsxs)(tt.g,{initial:{y:-14,opacity:0},animate:{y:[-14,-4,-14],opacity:1},transition:{duration:1.6,repeat:1/0,ease:"easeInOut"},children:[(0,A.jsx)("circle",{cx:"100",cy:"40",r:"16",fill:"#FFC857",stroke:"#E09F1F",strokeWidth:"3"}),(0,A.jsx)("text",{x:"100",y:"46",textAnchor:"middle",fontFamily:"Inter, sans-serif",fontWeight:"800",fontSize:"16",fill:"#996108",children:"\u20B9"})]}),e==="celebrate"&&(0,A.jsx)("circle",{cx:"100",cy:"46",r:"17",fill:"#FFC857",stroke:"#E09F1F",strokeWidth:"3"}),(0,A.jsx)("rect",{x:"48",y:"72",width:"104",height:"80",rx:"22",fill:"#FFFFFF",stroke:"#D7D7E0",strokeWidth:"4"}),(0,A.jsx)("rect",{x:"120",y:"98",width:"38",height:"24",rx:"10",fill:"#5659E8"}),(0,A.jsx)("circle",{cx:"132",cy:"110",r:"4",fill:"#FFFFFF"}),e==="celebrate"?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{d:"M74 100 Q80 92 86 100",fill:"none",stroke:"#14141B",strokeWidth:"5",strokeLinecap:"round"}),(0,A.jsx)("path",{d:"M100 100 Q106 92 112 100",fill:"none",stroke:"#14141B",strokeWidth:"5",strokeLinecap:"round"}),(0,A.jsx)("circle",{cx:"72",cy:"112",r:"6",fill:"#FFB3C1",opacity:"0.75"}),(0,A.jsx)("circle",{cx:"144",cy:"64",r:"16",fill:"#059669"}),(0,A.jsx)("path",{d:"M137 64 l5 5 9-10",fill:"none",stroke:"#FFFFFF",strokeWidth:"3.5",strokeLinecap:"round",strokeLinejoin:"round"})]}):e==="alert"?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"80",cy:"100",r:"7.5",fill:"#14141B"}),(0,A.jsx)("circle",{cx:"106",cy:"100",r:"7.5",fill:"#14141B"}),(0,A.jsx)("circle",{cx:"82",cy:"97",r:"2.5",fill:"#FFFFFF"}),(0,A.jsx)("circle",{cx:"108",cy:"97",r:"2.5",fill:"#FFFFFF"}),(0,A.jsx)("circle",{cx:"146",cy:"58",r:"15",fill:"#5659E8"}),(0,A.jsx)("text",{x:"146",y:"64",textAnchor:"middle",fontFamily:"Inter, sans-serif",fontWeight:"800",fontSize:"18",fill:"#FFFFFF",children:"!"})]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("circle",{cx:"80",cy:"100",r:"6",fill:"#14141B"}),(0,A.jsx)("circle",{cx:"106",cy:"100",r:"6",fill:"#14141B"}),(0,A.jsx)("ellipse",{cx:"76",cy:"72",rx:"14",ry:"10",fill:"#FFFFFF",stroke:"#D7D7E0",strokeWidth:"4"}),(0,A.jsx)("ellipse",{cx:"114",cy:"72",rx:"14",ry:"10",fill:"#FFFFFF",stroke:"#D7D7E0",strokeWidth:"4"})]})]})})}function nO(){let[t,e]=(0,In.useState)(0),[n,i]=(0,In.useState)(0),[r,a]=(0,In.useState)(!0),s=(0,In.useRef)(null),o=Wa(0),l=Wa(0),u=Nc($s(l,[-.5,.5],[6,-6]),{stiffness:260,damping:24}),c=Nc($s(o,[-.5,.5],[-6,6]),{stiffness:260,damping:24}),f=Yb[n];(0,In.useEffect)(()=>{if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let x=setInterval(()=>{e(S=>(S+1)%3)},3200);return()=>clearInterval(x)},[r]);let d=x=>{if(!s.current)return;let S=s.current.getBoundingClientRect();o.set((x.clientX-S.left)/S.width-.5),l.set((x.clientY-S.top)/S.height-.5)},p=()=>{o.set(0),l.set(0)},m=x=>{a(!1),e(x)},v=()=>{a(!1),i(x=>(x+1)%Yb.length),e(0)},g=t===0?"alert":t===1?"ready":"celebrate",h=t===0?"Bux spotted a new bank alert":t===1?"Bux is ready \u2014 tap to catch it":"Saved in your ledger";return(0,A.jsxs)(tt.div,{ref:s,onMouseMove:d,onMouseLeave:p,style:{rotateX:u,rotateY:c,transformPerspective:1e3},initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.6,delay:.15,ease:bt},className:"ledger-shell","aria-label":"Interactive bank alert to PDF claim simulator",children:[(0,A.jsx)("div",{className:"ledger-shell-head",children:(0,A.jsx)("div",{className:"ledger-tabs",role:"tablist","aria-label":"One-tap logging stages",children:["1. Bank alert","2. Overlay","3. Logged"].map((x,S)=>{let _=t===S;return(0,A.jsxs)("button",{type:"button",role:"tab","aria-selected":_,className:"ledger-tab",onClick:()=>m(S),children:[_&&(0,A.jsx)(tt.span,{layoutId:"ledger-tab-pill",className:"ledger-tab-pill",transition:{type:"spring",stiffness:450,damping:34}}),(0,A.jsx)("span",{children:x})]},x)})})}),(0,A.jsxs)("div",{className:"bux-companion-bar",children:[(0,A.jsx)(nx,{size:42,mood:g}),(0,A.jsx)(Va,{mode:"wait",children:(0,A.jsxs)(tt.div,{initial:{opacity:0,x:6},animate:{opacity:1,x:0},exit:{opacity:0,x:-6},transition:{duration:.18,ease:bt},className:"bux-companion-text",children:[(0,A.jsx)("span",{className:"bux-companion-name",children:"Bux"}),(0,A.jsx)("span",{className:"bux-companion-msg",children:h})]},h)})]}),(0,A.jsx)("div",{className:"ledger-stage-box",children:(0,A.jsxs)(Va,{mode:"wait",children:[t===0&&(0,A.jsxs)(tt.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.25,ease:bt},children:[(0,A.jsxs)("div",{className:"stage-head",children:[(0,A.jsx)("span",{children:"01 \xB7 Bank alert arrives"}),(0,A.jsxs)("span",{className:"stage-badge",children:[f.bank," \xB7 ",f.time]})]}),(0,A.jsxs)("p",{className:"sms-bubble",children:['"Spent ',(0,A.jsx)("strong",{children:f.amount})," at ",(0,A.jsx)("strong",{children:f.merchant})," on ",f.card,"."," ",(0,A.jsxs)("span",{className:"sms-strike",children:["Avl Bal: ",f.balance]}),'"']}),(0,A.jsxs)("div",{className:"overlay-actions",children:[(0,A.jsx)("span",{className:"entry-meta",children:"Parsed on-device \xB7 0 bytes sent"}),(0,A.jsxs)("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>m(1),children:["Trigger overlay ",(0,A.jsx)(Ad,{size:14})]})]})]},`s0-${n}`),t===1&&(0,A.jsxs)(tt.div,{initial:{opacity:0,scale:.96,y:12},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.25,ease:bt},children:[(0,A.jsxs)("div",{className:"stage-head",children:[(0,A.jsx)("span",{children:"02 \xB7 One-tap floating overlay"}),(0,A.jsx)("span",{className:"stage-badge is-accent",children:"Over any app"})]}),(0,A.jsxs)("div",{className:"entry-row",children:[(0,A.jsxs)("div",{children:[(0,A.jsx)("strong",{children:f.merchant}),(0,A.jsxs)("div",{className:"entry-meta",children:[f.category," \xB7 Tap once to save"]})]}),(0,A.jsx)("span",{className:"mono",style:{fontWeight:700,fontSize:16},children:f.amount})]}),(0,A.jsxs)("div",{className:"overlay-actions",children:[(0,A.jsx)("span",{className:"entry-meta",children:"Auto-categorized"}),(0,A.jsx)("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>m(2),children:"Log in 1 tap"})]})]},`s1-${n}`),t===2&&(0,A.jsxs)(tt.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.25,ease:bt},children:[(0,A.jsxs)("div",{className:"stage-head",children:[(0,A.jsx)("span",{children:"03 \xB7 Saved in local ledger"}),(0,A.jsxs)("span",{className:"stage-badge is-settled",children:[(0,A.jsx)(Kl,{size:12})," Claimable PDF"]})]}),(0,A.jsxs)("div",{className:"entry-row",children:[(0,A.jsxs)("div",{children:[(0,A.jsxs)("strong",{children:[f.merchant," \xB7 ",f.category]}),(0,A.jsx)("div",{className:"entry-meta",children:"Ready to track, split, or export with UPI QR"})]}),(0,A.jsx)("span",{className:"mono",style:{fontWeight:700,color:"var(--emerald)"},children:f.amount})]}),(0,A.jsxs)("div",{className:"overlay-actions",children:[(0,A.jsx)("span",{className:"entry-meta",children:"Stored in SQLite on phone"}),(0,A.jsx)("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:v,children:"Next sample alert"})]})]},`s2-${n}`)]})}),(0,A.jsxs)("div",{className:"sim-footer",children:[(0,A.jsx)("span",{className:"mono",children:"Local-first \xB7 On-device parser"}),(0,A.jsx)("button",{type:"button",className:"btn btn-ghost btn-sm",style:{height:28,padding:"0 10px",fontSize:12},onClick:v,children:"Simulate bank SMS"})]})]})}function iO({activeTab:t,onSelectTab:e}){let n=S_[t];return(0,A.jsxs)("div",{className:"phone-frame","aria-label":"Interactive Buxman app preview",children:[(0,A.jsxs)("div",{className:"phone-status-bar mono","aria-hidden":"true",children:[(0,A.jsx)("span",{children:"9:41"}),(0,A.jsx)("div",{className:"phone-notch"}),(0,A.jsx)("span",{children:"100%"})]}),(0,A.jsx)("div",{className:"phone-tabs",role:"tablist","aria-label":"App modules",children:Object.entries(S_).map(([i,r])=>{let a=t===i;return(0,A.jsxs)("button",{type:"button",role:"tab","aria-selected":a,className:"phone-tab",onClick:()=>e(i),children:[a&&(0,A.jsx)(tt.span,{layoutId:"phone-tab-pill",className:"phone-tab-pill",transition:{type:"spring",stiffness:460,damping:34}}),(0,A.jsx)("span",{children:r.label})]},i)})}),(0,A.jsx)("div",{className:"phone-panel",children:(0,A.jsx)(Va,{mode:"wait",children:(0,A.jsxs)(tt.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-8},transition:{duration:.22,ease:bt},children:[(0,A.jsxs)("div",{className:"phone-summary",children:[(0,A.jsx)("div",{className:"phone-summary-label mono",children:n.summaryLabel}),(0,A.jsx)("div",{className:`phone-summary-val mono ${n.claimable?"is-claimable":""}`,children:n.summaryValue}),(0,A.jsx)("div",{className:"phone-bar-track","aria-hidden":"true",children:n.bars.map((i,r)=>(0,A.jsx)(tt.div,{initial:{width:0},animate:{width:`${i.pct}%`},transition:{duration:.45,delay:r*.08,ease:bt},style:{background:i.color,height:"100%"}},`${t}-bar-${r}`))}),(0,A.jsx)("div",{className:"phone-bar-caption mono",children:n.barLabel})]}),(0,A.jsx)("div",{children:n.rows.map((i,r)=>(0,A.jsxs)(tt.div,{className:"phone-row",initial:{opacity:0,x:-6},animate:{opacity:1,x:0},transition:{duration:.2,delay:r*.05,ease:bt},children:[(0,A.jsxs)("div",{children:[(0,A.jsx)("strong",{children:i.title}),(0,A.jsx)("div",{className:"phone-row-sub",children:i.sub})]}),(0,A.jsx)("span",{className:"mono",style:{fontWeight:600},children:i.val})]},i.title))}),(0,A.jsxs)("div",{className:"phone-footer-tip",children:[(0,A.jsx)(Kl,{size:13,style:{color:"var(--emerald)",flexShrink:0}}),(0,A.jsx)("span",{children:n.footerTip})]})]},t)})})]})}function rO(){let[t,e]=(0,In.useState)("expenses"),n=S_[t].cardGroup;return(0,A.jsx)("section",{className:"section section-alt",id:"features",children:(0,A.jsxs)("div",{className:"container",children:[(0,A.jsxs)(tt.div,{className:"section-head",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.45,ease:bt},children:[(0,A.jsx)("span",{className:"section-eyebrow",children:"02 \xB7 Modules"}),(0,A.jsx)("h2",{children:"Everything in one local app"}),(0,A.jsx)("p",{children:"Select any module card or tap through the phone preview to explore how Buxman handles money, automation, trips, and daily life."})]}),(0,A.jsxs)("div",{className:"features-layout",children:[(0,A.jsx)("div",{className:"feature-groups",children:QB.map((i,r)=>{let a=i.icon,s=n===i.id;return(0,A.jsxs)(tt.button,{type:"button",onClick:()=>e(i.targetTab),className:`card module-card ${s?"is-selected":""}`,initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.15},transition:{duration:.45,delay:r*.06,ease:bt},"aria-pressed":s,children:[(0,A.jsxs)("div",{className:"module-card-top",children:[(0,A.jsxs)("div",{className:"feature-card-head",style:{marginBottom:0},children:[(0,A.jsx)("div",{className:`feature-card-icon ${s?"is-selected":""}`,children:(0,A.jsx)(a,{size:17,strokeWidth:1.6})}),(0,A.jsx)("h3",{children:i.title})]}),(0,A.jsx)("span",{className:"module-badge mono",children:i.badge})]}),(0,A.jsx)("p",{className:"module-desc",children:i.desc}),(0,A.jsx)("ul",{className:"feature-list",children:i.items.map(o=>(0,A.jsx)("li",{children:o},o))})]},i.id)})}),(0,A.jsx)(tt.div,{initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.55,ease:bt},children:(0,A.jsx)(iO,{activeTab:t,onSelectTab:e})})]})]})})}var Ar=[{id:"home",label:"Home",src:"./screenshots/screen1.jpeg",title:"Home Dashboard",subtitle:"Monthly spend, safe-to-spend, biometric-locked account balances, and Ask Bux."},{id:"money",label:"Money",src:"./screenshots/screen2.jpeg",title:"Money & Trends",subtitle:"Period spend comparisons, next-month forecast, and spending vs. pending claims."},{id:"quick-add",label:"Quick Add",src:"./screenshots/screen3.jpeg",title:"Quick Add Sheet",subtitle:"One-tap bottom sheet to log an Expense, Fuel fill-up, Dining, Watchlist, or Workout."},{id:"garage",label:"Garage",src:"./screenshots/screen4.jpeg",title:"Garage Pro",subtitle:"Track average mileage, cost per km, odometer, service health, and insurance."},{id:"dining",label:"Dining",src:"./screenshots/screen5.jpeg",title:"Dining & Culinary Map",subtitle:"Log restaurants and dishes, snap bills, and explore every visit on an interactive map."},{id:"watchlist",label:"Watchlist",src:"./screenshots/screen6.jpeg",title:"Watchlist",subtitle:"Organize movies, shows, and books across custom lists with ratings and notes."}];function aO(){let[t,e]=(0,In.useState)(0),[n,i]=(0,In.useState)(!1),r=Ar.length,a=Ar[t],s=(t-1+r)%r,o=(t+1)%r,l=()=>e(f=>(f-1+r)%r),u=()=>e(f=>(f+1)%r),c=(f,d)=>{d.offset.x<-50||d.velocity.x<-300?u():(d.offset.x>50||d.velocity.x>300)&&l()};return(0,A.jsxs)("section",{className:"section",id:"screens",children:[(0,A.jsxs)("div",{className:"container",children:[(0,A.jsxs)(tt.div,{className:"section-head",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.45,ease:bt},children:[(0,A.jsx)("span",{className:"section-eyebrow",children:"02.5 \xB7 Inside the App"}),(0,A.jsx)("h2",{children:"See the Android experience up close"}),(0,A.jsx)("p",{children:"Swipe or tap through real screens from Buxman\u2014from the home dashboard and spending trends to Garage Pro, Dining map, and Watchlist."})]}),(0,A.jsx)("div",{className:"screen-pills-wrap",children:(0,A.jsx)("div",{className:"screen-pills",role:"tablist","aria-label":"App screenshots",children:Ar.map((f,d)=>{let p=d===t;return(0,A.jsxs)("button",{type:"button",role:"tab","aria-selected":p,className:"screen-pill-btn",onClick:()=>e(d),children:[p&&(0,A.jsx)(tt.span,{layoutId:"screen-pill-bg",className:"screen-pill-bg",transition:{type:"spring",stiffness:450,damping:34}}),(0,A.jsx)("span",{children:f.label})]},f.id)})})}),(0,A.jsxs)("div",{className:"mobile-stage",onKeyDown:f=>{f.key==="ArrowLeft"&&l(),f.key==="ArrowRight"&&u()},children:[(0,A.jsx)("button",{type:"button",className:"stage-nav-btn",onClick:l,"aria-label":"Previous screen",children:(0,A.jsx)(Ed,{size:20})}),(0,A.jsxs)("div",{className:"stage-phones",children:[(0,A.jsx)(tt.button,{type:"button",className:"stage-peek is-left",onClick:l,whileHover:{scale:.88,opacity:.82},transition:{duration:.2},"aria-label":`View ${Ar[s].title}`,children:(0,A.jsx)("div",{className:"device-frame is-peek",children:(0,A.jsx)("img",{src:Ar[s].src,alt:Ar[s].title})})}),(0,A.jsx)(tt.div,{className:"stage-center",drag:"x",dragConstraints:{left:0,right:0},dragElastic:.22,onDragEnd:c,initial:{opacity:0,scale:.94,y:10},animate:{opacity:1,scale:1,y:0},transition:{duration:.3,ease:bt},children:(0,A.jsxs)("div",{className:"device-frame is-active",onClick:()=>i(!0),role:"button",tabIndex:0,onKeyDown:f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),i(!0))},"aria-label":`Expand ${a.title} screenshot`,children:[(0,A.jsx)("div",{className:"device-camera","aria-hidden":"true"}),(0,A.jsx)("img",{src:a.src,alt:a.title,draggable:"false"})]})},a.id),(0,A.jsx)(tt.button,{type:"button",className:"stage-peek is-right",onClick:u,whileHover:{scale:.88,opacity:.82},transition:{duration:.2},"aria-label":`View ${Ar[o].title}`,children:(0,A.jsx)("div",{className:"device-frame is-peek",children:(0,A.jsx)("img",{src:Ar[o].src,alt:Ar[o].title})})})]}),(0,A.jsx)("button",{type:"button",className:"stage-nav-btn",onClick:u,"aria-label":"Next screen",children:(0,A.jsx)(Pd,{size:20})})]}),(0,A.jsx)(Va,{mode:"wait",children:(0,A.jsxs)(tt.div,{className:"stage-caption",initial:{opacity:0,y:6},animate:{opacity:1,y:0},exit:{opacity:0,y:-6},transition:{duration:.2,ease:bt},children:[(0,A.jsxs)("span",{className:"mono stage-counter",children:[t+1," / ",r]}),(0,A.jsx)("h3",{children:a.title}),(0,A.jsx)("p",{children:a.subtitle}),(0,A.jsx)("span",{className:"stage-hint",children:"Swipe phone or tap to inspect full size"})]},a.id)}),(0,A.jsx)("div",{className:"screen-thumbs",children:Ar.map((f,d)=>(0,A.jsxs)("button",{type:"button",className:`screen-thumb ${d===t?"is-active":""}`,onClick:()=>e(d),"aria-label":`Select ${f.title}`,children:[(0,A.jsx)("img",{src:f.src,alt:""}),(0,A.jsx)("span",{children:f.label})]},f.id))})]}),(0,A.jsx)(Va,{children:n&&(0,A.jsx)(tt.div,{className:"screen-lightbox",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>i(!1),children:(0,A.jsxs)(tt.div,{className:"screen-lightbox-inner",initial:{scale:.94,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.94,opacity:0},transition:{duration:.2,ease:bt},onClick:f=>f.stopPropagation(),children:[(0,A.jsx)("img",{src:a.src,alt:a.title}),(0,A.jsxs)("div",{className:"screen-lightbox-bar",children:[(0,A.jsxs)("div",{children:[(0,A.jsx)("strong",{children:a.title}),(0,A.jsx)("span",{children:a.subtitle})]}),(0,A.jsx)("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>i(!1),children:"Close"})]})]})})})]})}function sO(){let[t,e]=(0,In.useState)(0);return(0,A.jsx)("div",{className:"faq-list",children:eO.map((n,i)=>{let r=t===i;return(0,A.jsxs)("div",{className:"faq-card",children:[(0,A.jsxs)("button",{type:"button",className:"faq-trigger","aria-expanded":r,onClick:()=>e(r?-1:i),children:[(0,A.jsx)("span",{children:n.q}),(0,A.jsx)(tt.span,{animate:{rotate:r?180:0},transition:{duration:.2},style:{display:"inline-flex",color:"var(--text-muted)"},children:(0,A.jsx)(bd,{size:18})})]}),(0,A.jsx)(Va,{initial:!1,children:r&&(0,A.jsx)(tt.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{duration:.24,ease:bt},style:{overflow:"hidden"},children:(0,A.jsx)("p",{className:"faq-answer",children:n.a})})})]},n.q)})})}function oO(){let[t,e]=(0,In.useState)(()=>{try{let a=localStorage.getItem("color-scheme");if(a==="light"||a==="dark")return a}catch{}return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}),{scrollYProgress:n}=$v(),i=Nc(n,{stiffness:220,damping:30,restDelta:.001}),r=()=>{let a=t==="dark"?"light":"dark";e(a);let s=document.querySelector('meta[name="color-scheme"]');s&&(s.content=a),document.documentElement.setAttribute("data-theme",a);try{localStorage.setItem("color-scheme",a)}catch{}};return(0,A.jsxs)(Uv,{reducedMotion:"user",children:[(0,A.jsx)(tt.div,{className:"scroll-progress",style:{scaleX:i},"aria-hidden":"true"}),(0,A.jsx)("a",{className:"skip-link",href:"#main",children:"Skip to content"}),(0,A.jsx)("header",{className:"site-header",children:(0,A.jsxs)("div",{className:"container nav-inner",children:[(0,A.jsxs)("a",{href:"./index.html",className:"brand",children:[(0,A.jsx)("img",{src:"./logo.png",alt:"",width:"28",height:"28",style:{borderRadius:7,display:"block"}}),(0,A.jsx)("span",{children:"Buxman"})]}),(0,A.jsxs)("nav",{className:"nav-links","aria-label":"Main navigation",children:[(0,A.jsx)("a",{href:"#story",children:"How it works"}),(0,A.jsx)("a",{href:"#features",children:"Features"}),(0,A.jsx)("a",{href:"#privacy",children:"Privacy"}),(0,A.jsx)("a",{href:"#install",children:"Install"})]}),(0,A.jsxs)("div",{className:"nav-actions",children:[(0,A.jsxs)("button",{className:"btn btn-secondary btn-sm",type:"button",onClick:r,"aria-label":t==="dark"?"Switch to light theme":"Switch to dark theme",children:[t==="dark"?(0,A.jsx)(Vd,{size:14}):(0,A.jsx)(kd,{size:14}),(0,A.jsx)("span",{children:t==="dark"?"Light":"Dark"})]}),(0,A.jsxs)("a",{href:"https://github.com/Athish2503/buxman/releases/tag/1.1.0",className:"btn btn-primary btn-sm",children:[(0,A.jsx)(oo,{size:14}),(0,A.jsx)("span",{children:"Download"})]})]})]})}),(0,A.jsxs)("main",{id:"main",children:[(0,A.jsxs)("div",{className:"hero-wrap",children:[(0,A.jsx)(tO,{}),(0,A.jsx)("div",{className:"hero-scrim","aria-hidden":"true"}),(0,A.jsxs)("section",{className:"container hero",children:[(0,A.jsxs)(tt.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.55,ease:bt},children:[(0,A.jsxs)("div",{className:"hero-badge",children:[(0,A.jsx)("span",{className:"hero-badge-dot","aria-hidden":"true"}),(0,A.jsx)("span",{children:"v1.1.0 for Android \xB7 Local-first"})]}),(0,A.jsx)("h1",{children:"One-tap expense logging from every bank alert"}),(0,A.jsx)("p",{className:"hero-sub",children:"A bank message arrives, Buxman pops up a compact overlay over any app, and one tap logs the spend. Track daily money, split bills, or export PDF reimbursement claims."}),(0,A.jsxs)("div",{className:"hero-cta",children:[(0,A.jsxs)("a",{href:"https://github.com/Athish2503/buxman/releases/tag/1.1.0",className:"btn btn-primary",children:[(0,A.jsx)(oo,{size:16}),(0,A.jsx)("span",{children:"Download for Android"})]}),(0,A.jsxs)("a",{href:"https://github.com/Athish2503/pixel-reimburse",target:"_blank",rel:"noopener noreferrer",className:"btn btn-secondary",children:[(0,A.jsx)(Fd,{size:16}),(0,A.jsx)("span",{children:"View on GitHub"})]}),(0,A.jsx)(nx,{size:46,mood:"peek"})]}),(0,A.jsxs)("div",{className:"hero-meta mono",children:[(0,A.jsx)("span",{className:"hero-meta-item",children:"Android APK"}),(0,A.jsx)("span",{"aria-hidden":"true",children:"\xB7"}),(0,A.jsx)("span",{className:"hero-meta-item",children:"Zero servers"}),(0,A.jsx)("span",{"aria-hidden":"true",children:"\xB7"}),(0,A.jsx)("span",{className:"hero-meta-item",children:"MIT License"})]})]}),(0,A.jsx)(nO,{})]})]}),(0,A.jsx)("section",{className:"section",id:"story",children:(0,A.jsxs)("div",{className:"container",children:[(0,A.jsxs)(tt.div,{className:"section-head",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.45,ease:bt},children:[(0,A.jsx)("span",{className:"section-eyebrow",children:"01 \xB7 How it works"}),(0,A.jsx)("h2",{children:"From bank alert to logged expense in one tap"}),(0,A.jsx)("p",{children:"No opening the app, no typing amounts\u2014just tap the overlay and move on."})]}),(0,A.jsx)("div",{className:"story-grid",children:[{num:"01",icon:Id,title:"Alert arrives",desc:"Buxman detects bank SMS and payment notifications on your phone the moment you spend."},{num:"02",icon:Hd,title:"One-tap overlay",desc:"A quick card pops up over whatever app you are using. Tap once to log the amount and merchant."},{num:"03",icon:Rd,title:"Track, split, or claim",desc:"Keep it in your daily ledger, split it with friends, or export it later in a PDF reimbursement claim."}].map((a,s)=>{let o=a.icon;return(0,A.jsxs)(tt.div,{className:"card",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.45,delay:s*.08,ease:bt},children:[(0,A.jsxs)("div",{className:"step-header",children:[(0,A.jsx)("span",{className:"step-num mono",children:a.num}),(0,A.jsx)(o,{size:18,strokeWidth:1.6,className:"step-icon"})]}),(0,A.jsx)("h3",{children:a.title}),(0,A.jsx)("p",{children:a.desc})]},a.num)})})]})}),(0,A.jsx)(rO,{}),(0,A.jsx)(aO,{}),(0,A.jsx)("section",{className:"section",id:"privacy",children:(0,A.jsxs)("div",{className:"container",children:[(0,A.jsxs)(tt.div,{className:"section-head",style:{display:"flex",alignItems:"center",gap:18},initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.45,ease:bt},children:[(0,A.jsx)(nx,{size:58,mood:"peek"}),(0,A.jsxs)("div",{children:[(0,A.jsx)("span",{className:"section-eyebrow",children:"03 \xB7 Architecture"}),(0,A.jsx)("h2",{children:"Privacy in plain words"}),(0,A.jsx)("p",{children:"Your financial records live on your phone. Nothing is sent to our servers because we do not run any."})]})]}),(0,A.jsxs)("div",{className:"two-col",children:[(0,A.jsxs)(tt.div,{className:"card",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.45,ease:bt},children:[(0,A.jsxs)("div",{className:"feature-card-head",children:[(0,A.jsx)("div",{className:"feature-card-icon",children:(0,A.jsx)(Bd,{size:17,strokeWidth:1.6})}),(0,A.jsx)("h3",{children:"On-device by default"})]}),(0,A.jsx)("p",{children:"Expenses, receipt photos, splits, and trip logs are stored locally on your device. Bank alerts and receipt text are parsed on your phone."})]}),(0,A.jsxs)(tt.div,{className:"card",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.45,delay:.08,ease:bt},children:[(0,A.jsxs)("div",{className:"feature-card-head",children:[(0,A.jsx)("div",{className:"feature-card-icon",children:(0,A.jsx)(Nd,{size:17,strokeWidth:1.6})}),(0,A.jsx)("h3",{children:"Optional cloud & third-party features"})]}),(0,A.jsxs)("p",{children:["Google Drive backup, movie lookups (OMDb), and Spotify playback only connect when you turn them on."," ",(0,A.jsx)("a",{href:"./privacy.html",style:{color:"var(--accent)",fontWeight:600},children:"Read the full privacy policy"}),"."]})]})]})]})}),(0,A.jsx)("section",{className:"section section-alt",id:"install",children:(0,A.jsxs)("div",{className:"container",children:[(0,A.jsxs)(tt.div,{className:"section-head",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.45,ease:bt},children:[(0,A.jsx)("span",{className:"section-eyebrow",children:"04 \xB7 Setup"}),(0,A.jsx)("h2",{children:"Install the Android APK"}),(0,A.jsx)("p",{children:"Buxman is distributed as a direct Android APK while in active release."})]}),(0,A.jsxs)("div",{className:"two-col",children:[(0,A.jsxs)("div",{className:"card",children:[(0,A.jsxs)("div",{className:"feature-card-head",children:[(0,A.jsx)("div",{className:"feature-card-icon",children:(0,A.jsx)(Od,{size:17,strokeWidth:1.6})}),(0,A.jsx)("h3",{children:"4-step install"})]}),(0,A.jsxs)("ol",{className:"steps-list",children:[(0,A.jsxs)("li",{children:[(0,A.jsx)("strong",{children:"Temporarily pause Play Protect:"})," In the Play Store, open Play Protect settings and turn it off\u2014local APK builds with notification access trigger a warning."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("strong",{children:"Download the APK"})," using the button above or below."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("strong",{children:"Allow install from browser"})," when Android prompts you, then open Buxman."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("strong",{children:"Turn Play Protect back on"})," right after installation is complete."]})]})]}),(0,A.jsxs)("div",{className:"card",children:[(0,A.jsxs)("div",{className:"feature-card-head",children:[(0,A.jsx)("div",{className:"feature-card-icon",children:(0,A.jsx)(Dd,{size:17,strokeWidth:1.6})}),(0,A.jsx)("h3",{children:"Permissions explained"})]}),(0,A.jsxs)("ol",{className:"steps-list",children:[(0,A.jsxs)("li",{children:[(0,A.jsx)("strong",{children:"Notifications & SMS:"})," Optional, to detect bank spend alerts automatically."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("strong",{children:"Camera & Photos:"})," To snap and attach receipt images."]}),(0,A.jsxs)("li",{children:[(0,A.jsx)("strong",{children:"Biometrics:"})," Optional, to lock the app with your fingerprint or face."]})]})]})]})]})}),(0,A.jsx)("section",{className:"section",id:"faq",children:(0,A.jsxs)("div",{className:"container",children:[(0,A.jsxs)("div",{className:"section-head",children:[(0,A.jsx)("span",{className:"section-eyebrow",children:"05 \xB7 Questions"}),(0,A.jsx)("h2",{children:"Honest FAQ"})]}),(0,A.jsx)(sO,{})]})}),(0,A.jsx)("section",{className:"section",style:{paddingTop:0},children:(0,A.jsx)("div",{className:"container",children:(0,A.jsxs)(tt.div,{className:"cta-box",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.5,ease:bt},children:[(0,A.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:18},children:[(0,A.jsx)(nx,{size:62,mood:"celebrate"}),(0,A.jsxs)("div",{children:[(0,A.jsx)("h2",{style:{fontSize:24,marginBottom:6},children:"Ready to log expenses in one tap?"}),(0,A.jsx)("p",{style:{color:"var(--text-secondary)"},children:"Download Buxman for Android and let bank alerts log themselves."})]})]}),(0,A.jsxs)("a",{href:"https://github.com/Athish2503/buxman/releases/tag/1.1.0",className:"btn btn-primary",children:[(0,A.jsx)(oo,{size:16}),(0,A.jsx)("span",{children:"Download for Android"})]})]})})})]}),(0,A.jsx)("footer",{className:"site-footer",children:(0,A.jsxs)("div",{className:"container footer-inner",children:[(0,A.jsx)("div",{children:"Buxman \xB7 MIT License \xB7 Built by Athish"}),(0,A.jsxs)("div",{className:"footer-links",children:[(0,A.jsx)("a",{href:"./privacy.html",children:"Privacy"}),(0,A.jsx)("a",{href:"./terms.html",children:"Terms"}),(0,A.jsx)("a",{href:"https://github.com/Athish2503/pixel-reimburse",target:"_blank",rel:"noopener noreferrer",children:"GitHub"}),(0,A.jsx)("a",{href:"mailto:hathish113@gmail.com",children:"hathish113@gmail.com"})]})]})})]})}var Kb=document.getElementById("root");Kb&&(0,$b.createRoot)(Kb).render((0,A.jsx)(oO,{}));})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-right.js:
lucide-react/dist/esm/icons/bell.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-left.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/file-text.js:
lucide-react/dist/esm/icons/fingerprint.js:
lucide-react/dist/esm/icons/github.js:
lucide-react/dist/esm/icons/lock.js:
lucide-react/dist/esm/icons/moon.js:
lucide-react/dist/esm/icons/plane.js:
lucide-react/dist/esm/icons/shield-check.js:
lucide-react/dist/esm/icons/smartphone.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/sun.js:
lucide-react/dist/esm/icons/utensils.js:
lucide-react/dist/esm/icons/wallet.js:
lucide-react/dist/esm/icons/zap.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.462.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
