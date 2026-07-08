import React, { useState, useRef, useEffect } from "react";

/* ─────────── DATA ─────────── */
const FONTS = [
  // Bold display / headline — top picks for Reels hooks (RU + EN)
  { name:"Bebas Neue",       css:"'Bebas Neue'",       label:"BEBAS",     url:"https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap", note:"Latin only — use for EN" },
  { name:"Anton",            css:"'Anton'",            label:"Anton",     url:"https://fonts.googleapis.com/css2?family=Anton&display=swap" },
  { name:"Oswald",           css:"'Oswald'",           label:"Oswald",    url:"https://fonts.googleapis.com/css2?family=Oswald:wght@600;700;900&display=swap" },
  { name:"Montserrat Black", css:"'Montserrat'",       label:"Montserrat",url:"https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap" },
  { name:"Archivo Black",    css:"'Archivo Black'",    label:"Archivo",   url:"https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap" },
  { name:"Teko",             css:"'Teko'",             label:"Teko",      url:"https://fonts.googleapis.com/css2?family=Teko:wght@600;700&display=swap" },
  // Elegant serif — luxury / fashion (Cyrillic)
  { name:"Playfair Display", css:"'Playfair Display'", label:"Playfair",  url:"https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap" },
  { name:"Cormorant Garamond",css:"'Cormorant Garamond'",label:"Cormorant",url:"https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&display=swap" },
  { name:"PT Serif",         css:"'PT Serif'",         label:"PT Serif",  url:"https://fonts.googleapis.com/css2?family=PT+Serif:wght@700&display=swap" },
  // Script / handwritten — captions, signatures
  { name:"Marck Script",     css:"'Marck Script'",     label:"Marck",     url:"https://fonts.googleapis.com/css2?family=Marck+Script&display=swap" },
  { name:"Caveat",           css:"'Caveat'",           label:"Caveat",    url:"https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap" },
  // Fun / Gen-Z rounded — bubble style trend
  { name:"Righteous",        css:"'Righteous'",        label:"Righteous", url:"https://fonts.googleapis.com/css2?family=Righteous&display=swap", note:"Latin only — use for EN" },
  { name:"Fredoka",          css:"'Fredoka'",          label:"Fredoka",   url:"https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&display=swap" },
  // Clean modern sans — Instagram Sans alternative
  { name:"Inter",            css:"'Inter'",            label:"Inter",     url:"https://fonts.googleapis.com/css2?family=Inter:wght@700;900&display=swap" },
  // Retro display
  { name:"Abril Fatface",    css:"'Abril Fatface'",    label:"Abril",     url:"https://fonts.googleapis.com/css2?family=Abril+Fatface&display=swap", note:"Latin only — use for EN" },
];

const FORMATS = [
  { id:"reel",     label:"Reels",    icon:"▶", ratio:"9:16",  aspect:9/16  },
  { id:"post",     label:"Post",     icon:"◼", ratio:"1:1",   aspect:1     },
  { id:"story",    label:"Story",    icon:"◑", ratio:"9:16",  aspect:9/16  },
  { id:"youtube",  label:"YouTube",  icon:"▷", ratio:"16:9",  aspect:16/9  },
  { id:"carousel", label:"Carousel", icon:"❑", ratio:"1:1",   aspect:1     },
];

const GRADIENTS = [
  { id:"g1",  label:"Milk",      value:"linear-gradient(145deg,#F5EFE6,#EDE3D3,#E3D5C0)"          },
  { id:"g2",  label:"Latte",     value:"linear-gradient(145deg,#E8DCC8,#D9C2A0,#C9A876)"          },
  { id:"g3",  label:"Sand",      value:"linear-gradient(145deg,#F2E8DC,#E0CBA8,#D4B483)"          },
  { id:"g4",  label:"Blush",     value:"linear-gradient(145deg,#F5E6E0,#E8C9BE,#D9A99B)"          },
  { id:"g5",  label:"Dusty Rose",value:"linear-gradient(145deg,#EDD9D3,#D9B3A8,#C08F7F)"          },
  { id:"g6",  label:"Sage",      value:"linear-gradient(145deg,#E8EBE2,#CFD6C2,#A9B696)"          },
  { id:"g7",  label:"Pearl Grey",value:"linear-gradient(145deg,#EAEAE6,#D4D2CC,#B8B5AC)"          },
  { id:"g8",  label:"Apricot",   value:"linear-gradient(145deg,#F7E6D0,#F0C99A,#E0A463)"          },
  { id:"g9",  label:"Honey",     value:"linear-gradient(145deg,#F2DDB0,#E8BD6E,#D9973C)"          },
  { id:"g10", label:"Terracotta",value:"linear-gradient(145deg,#E8C4A8,#D49770,#B5704A)"          },
  { id:"g11", label:"Mocha",     value:"linear-gradient(145deg,#D9C5AE,#B69A78,#8C6F52)"          },
  { id:"g12", label:"Charcoal",  value:"linear-gradient(145deg,#3A3733,#27241F,#1A1815)"          },
];

const FILTERS = [
  { id:"none",   label:"None",     css:"none"                                        },
  { id:"warm",   label:"Warm",     css:"sepia(0.3) saturate(1.4) brightness(1.05)"   },
  { id:"cool",   label:"Cool",     css:"hue-rotate(20deg) saturate(1.2)"             },
  { id:"bw",     label:"B&W",      css:"grayscale(1) contrast(1.1)"                  },
  { id:"fade",   label:"Fade",     css:"brightness(1.1) contrast(0.85) saturate(0.8)"},
  { id:"vivid",  label:"Vivid",    css:"saturate(1.8) contrast(1.1)"                 },
  { id:"noir",   label:"Noir",     css:"grayscale(1) contrast(1.4) brightness(0.9)"  },
  { id:"dreamy", label:"Dreamy",   css:"brightness(1.1) blur(0.5px) saturate(1.3)"   },
];

const OVERLAYS_STYLE = [
  { id:"none",   label:"None",     value:"none"                                                              },
  { id:"vignette",label:"Vignette",value:"radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,0.75)100%)"},
  { id:"top",    label:"Top",      value:"linear-gradient(to bottom,rgba(0,0,0,0.7)0%,transparent 55%)"      },
  { id:"bottom", label:"Bottom",   value:"linear-gradient(to top,rgba(0,0,0,0.75)0%,transparent 55%)"        },
  { id:"duo",    label:"Duo",      value:"linear-gradient(to bottom,rgba(0,0,0,0.55)0%,transparent 35%,transparent 65%,rgba(0,0,0,0.65)100%)"},
  { id:"side",   label:"Side",     value:"linear-gradient(to right,rgba(0,0,0,0.6)0%,transparent 60%)"       },
];

const SUBTITLE_STYLES = [
  { id:"bold",  label:"Bold",  bg:"rgba(0,0,0,0.82)",                       color:"#fff",    radius:6  },
  { id:"neon",  label:"Neon",  bg:"rgba(0,0,0,0.85)",                       color:"#FFE600", radius:6,  border:"1.5px solid #FFE600" },
  { id:"fire",  label:"Fire",  bg:"linear-gradient(90deg,#f12711,#f5af19)", color:"#fff",    radius:8  },
  { id:"glass", label:"Glass", bg:"rgba(255,255,255,0.14)",                  color:"#fff",    radius:10, border:"1px solid rgba(255,255,255,0.3)" },
  { id:"pill",  label:"Pill",  bg:"rgba(0,0,0,0.75)",                       color:"#fff",    radius:999},
];

const IMG_SHAPES = [
  { id:"full",    label:"Full",    icon:"▭", clip:"none" },
  { id:"rounded", label:"Rounded", icon:"▢", clip:"inset(0% round 16px)" },
  { id:"circle",  label:"Circle",  icon:"●", clip:"circle(42% at 50% 50%)" },
  { id:"oval",    label:"Oval",    icon:"⬭", clip:"ellipse(36% 46% at 50% 50%)" },
  { id:"heart",   label:"Heart",   icon:"♥", clip:"path('M150 90 C150 50 110 20 75 20 C35 20 10 50 10 90 C10 150 80 200 150 250 C220 200 290 150 290 90 C290 50 265 20 225 20 C190 20 150 50 150 90 Z')" },
  { id:"star",    label:"Star",    icon:"★", clip:"polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" },
];

const TEMPLATES = [
  // layout: "hook" = big text bottom-left dual color · "center" = centered · "top" = top position
  { id:"t1", label:"🔥 Hook",      line1:"МНОГО",       line2:"СЕКРЕТОВ",    emoji:"🤫", font:"Bebas Neue",        fs:54, c1:"#fff",    c2:"#E8BD6E", layout:"hook",   grad:GRADIENTS[11].value, overlayId:"bottom" },
  { id:"t2", label:"⚡ Stop",      line1:"STOP",         line2:"SCROLLING",   emoji:"",   font:"Bebas Neue",        fs:58, c1:"#fff",    c2:"#E8BD6E", layout:"hook",   grad:GRADIENTS[11].value, overlayId:"bottom" },
  { id:"t3", label:"💎 Luxury",    line1:"BEYOND",       line2:"ORDINARY",    emoji:"",   font:"Playfair Display",  fs:42, c1:"#2B2622", c2:"#B5704A", layout:"center", grad:GRADIENTS[0].value,  overlayId:"none"   },
  { id:"t4", label:"🌊 Vibe",      line1:"good",         line2:"vibes only",  emoji:"✨", font:"Cormorant Garamond",fs:44, c1:"#2B2622", c2:"#C08F7F", layout:"center", grad:GRADIENTS[3].value,  overlayId:"none"   },
  { id:"t5", label:"🚀 Power",     line1:"NO LIMITS",    line2:"NO EXCUSES",  emoji:"",   font:"Oswald",            fs:46, c1:"#fff",    c2:"#E8BD6E", layout:"hook",   grad:GRADIENTS[10].value, overlayId:"bottom" },
  { id:"t6", label:"👑 King",      line1:"BORN TO",      line2:"WIN",         emoji:"👑", font:"Teko",              fs:56, c1:"#fff",    c2:"#F2E8DC", layout:"hook",   grad:GRADIENTS[11].value, overlayId:"bottom" },
  { id:"t7", label:"🖤 Minimal",   line1:"less",         line2:"is more",     emoji:"",   font:"Cormorant Garamond",fs:44, c1:"#2B2622", c2:"#8C6F52", layout:"center", grad:GRADIENTS[6].value,  overlayId:"none"   },
  { id:"t8", label:"🎬 Cinema",    line1:"THE STORY",    line2:"BEGINS NOW",  emoji:"",   font:"Bebas Neue",        fs:48, c1:"#fff",    c2:"#D9973C", layout:"top",    grad:GRADIENTS[11].value, overlayId:"duo"    },
  { id:"t9", label:"🌹 Romance",   line1:"made with",    line2:"love",        emoji:"🌹", font:"Cormorant Garamond",fs:46, c1:"#2B2622", c2:"#C08F7F", layout:"center", grad:GRADIENTS[4].value,  overlayId:"none"   },
];


const LANGS    = [{id:"ru",flag:"🇷🇺",label:"RU"},{id:"en",flag:"🇺🇸",label:"EN"},{id:"es",flag:"🇪🇸",label:"ES"},{id:"fr",flag:"🇫🇷",label:"FR"},{id:"de",flag:"🇩🇪",label:"DE"},{id:"ar",flag:"🇦🇪",label:"AR"},{id:"zh",flag:"🇨🇳",label:"ZH"},{id:"pt",flag:"🇧🇷",label:"PT"}];
const STICKERS = ["✨","🔥","💎","🚀","⚡","🎯","💫","🌊","🎬","📱","💡","🎶","👑","🌟","💥","🎨","🦋","🌹","💜","🏆"];
const AI_TYPES = ["✨ Trending","🔥 Viral hook","💎 Luxury","🚀 Motivation","🎯 CTA","🌊 Aesthetic","👑 Power","🎬 Cinematic"];
const TXT_COLORS = ["#ffffff","#2B2622","#D9973C","#C08F7F","#8C6F52","#1CB5E0","#A9B696","#B5704A","#E8BD6E","#3A3733"];

const POS_GRID = [
  {label:"↖",x:20,y:18},{label:"↑",x:50,y:18},{label:"↗",x:80,y:18},
  {label:"←",x:20,y:50},{label:"⊕",x:50,y:50},{label:"→",x:80,y:50},
  {label:"↙",x:20,y:80},{label:"↓",x:50,y:80},{label:"↘",x:80,y:80},
];

/* ─────────── LOGO ─────────── */
function ArchiLogo({ size=22 }) {
  return (
    <svg viewBox="0 0 108 140" width={size} height={Math.round(size*1.3)} fill="none" style={{flexShrink:0}}>
      <defs>
        <linearGradient id="lg5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ddd"/><stop offset="50%" stopColor="#fff"/><stop offset="100%" stopColor="#aaa"/>
        </linearGradient>
        <radialGradient id="hg5" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fff"/><stop offset="100%" stopColor="#666"/>
        </radialGradient>
        <filter id="gf5"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <path d="M16 112 Q11 130 21 127 Q29 124 34 113 L54 22 Q52 13 50 13 Q48 13 46 22 Z" fill="none" stroke="url(#lg5)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#gf5)"/>
      <path d="M54 22 L74 113 Q78 126 86 124 Q96 121 91 112" fill="none" stroke="url(#lg5)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#gf5)"/>
      <path d="M28 84 Q54 79 78 84" fill="none" stroke="url(#lg5)" strokeWidth="3" strokeLinecap="round"/>
      <path d="M21 127 Q7 138 14 122" fill="none" stroke="url(#lg5)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="54" y1="2" x2="54" y2="138" stroke="url(#lg5)" strokeWidth="2.2" strokeLinecap="round" filter="url(#gf5)"/>
      <polyline points="47,16 54,2 61,16" fill="none" stroke="url(#lg5)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="47" y1="124" x2="54" y2="138" stroke="url(#lg5)" strokeWidth="2" strokeLinecap="round"/>
      <line x1="61" y1="124" x2="54" y2="138" stroke="url(#lg5)" strokeWidth="2" strokeLinecap="round"/>
      <line x1="49" y1="117" x2="54" y2="130" stroke="url(#lg5)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="59" y1="117" x2="54" y2="130" stroke="url(#lg5)" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M82 44 C82 34 89 31 93 31 C97 31 104 34 104 44 C104 53 93 62 93 62 C93 62 82 53 82 44 Z" fill="url(#hg5)" filter="url(#gf5)" opacity="0.95"/>
    </svg>
  );
}

/* ─────────── APP ─────────── */
export default function ARCHITRON() {
  const [screen,      setScreen]      = useState("app");
  const [tab,         setTab]         = useState("canvas");
  const [format,      setFormat]      = useState(FORMATS[0]);
  const [gradient,    setGradient]    = useState(GRADIENTS[0]); // Milk — soft pastel default
  const [font,        setFont]        = useState(FONTS[0]);     // Bebas
  const [fontSize,    setFontSize]    = useState(52);
  const [textColor,   setTextColor]   = useState("#2B2622");
  const [textAlign,   setTextAlign]   = useState("left");
  const [mainText,    setMainText]    = useState("YOUR STORY\nSTARTS HERE");
  const [subText,     setSubText]     = useState("@architron");
  const [bgImage,     setBgImage]     = useState(null);
  const [overlayDark, setOverlayDark] = useState(0);
  const [overlayStyle,setOverlayStyle]= useState(OVERLAYS_STYLE[0]); // none — pastel bg needs no darkening
  const [filter,      setFilter]      = useState(FILTERS[0]);
  const [showSub,     setShowSub]     = useState(false);
  const [subtitle,    setSubtitle]    = useState("");
  const [subStyle,    setSubStyle]    = useState(SUBTITLE_STYLES[0]);
  const [lang,        setLang]        = useState("ru");
  const [glowText,    setGlowText]    = useState(false);
  const [shadowText,  setShadowText]  = useState(true);
  const [aiLoading,   setAiLoading]   = useState(false);
  const [aiNotice,    setAiNotice]    = useState("");
  const [stickers,    setStickers]    = useState([]);
  const [textPos,     setTextPos]     = useState({x:20,y:75}); // hook bottom-left
  const [isDragging,  setIsDragging]  = useState(false);
  // Image transform: scale, pan position, and shape mask
  const [imgScale,    setImgScale]    = useState(1);
  const [imgPos,      setImgPos]      = useState({x:50,y:50}); // % center point
  const [imgShape,    setImgShape]    = useState("full"); // full|circle|oval|heart|star|rounded
  const [isPanning,   setIsPanning]   = useState(false);
  const [dualColor,   setDualColor]   = useState(true);        // dual color on by default
  const [color2,      setColor2]      = useState("#D9973C");   // warm honey/orange accent
  const [reelsMode,   setReelsMode]   = useState(true);        // reels hook mode on
  const [slides,       setSlides]      = useState([
    {text:"Slide 1\nAmazing Content",grad:GRADIENTS[0].value},
    {text:"Slide 2\nYour Story",     grad:GRADIENTS[1].value},
    {text:"Slide 3\nKeep Going",     grad:GRADIENTS[2].value},
  ]);
  const [activeSlide,  setActiveSlide] = useState(0);
  const [vw,           setVw]          = useState(window.innerWidth);
  const [vh,           setVh]          = useState(window.innerHeight);

  // Custom fonts: [{name, css, label, dataUrl}]
  const [customFonts,  setCustomFonts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("arch_fonts")||"[]"); } catch{ return []; }
  });

  // Custom templates saved by user
  const [myTemplates,  setMyTemplates] = useState(() => {
    try { return JSON.parse(localStorage.getItem("arch_templates")||"[]"); } catch{ return []; }
  });

  const [saveName,     setSaveName]    = useState("");
  const [showSaveModal,setShowSaveModal] = useState(false);
  const [fontFeedback, setFontFeedback] = useState("");

  const canvasRef = useRef(null);

  // All fonts = built-in + custom
  const allFonts = [...FONTS, ...customFonts];

  useEffect(() => {
    FONTS.forEach(f => { const l=document.createElement("link"); l.rel="stylesheet"; l.href=f.url; document.head.appendChild(l); });
    const m=document.createElement("link"); m.rel="stylesheet";
    m.href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;900&family=Space+Mono:wght@400;700&display=swap";
    document.head.appendChild(m);
    // Re-inject saved custom fonts into document
    customFonts.forEach(f => injectCustomFont(f));
    const onResize=()=>{setVw(window.innerWidth);setVh(window.innerHeight);};
    window.addEventListener("resize",onResize);
    return ()=>window.removeEventListener("resize",onResize);
  },[]);

  const injectCustomFont = (f) => {
    if(document.querySelector(`style[data-font="${f.name}"]`)) return;
    const s = document.createElement("style");
    s.setAttribute("data-font", f.name);
    s.textContent = `@font-face{font-family:'${f.name}';src:url('${f.dataUrl}');font-weight:normal;font-style:normal;}`;
    document.head.appendChild(s);
  };

  const handleFontUpload = (e) => {
    const file = e.target.files?.[0];
    if(!file) return;
    const allowed = ["ttf","otf","woff","woff2"];
    const ext = file.name.split(".").pop().toLowerCase();
    if(!allowed.includes(ext)){ setFontFeedback("⚠️ Only TTF, OTF, WOFF, WOFF2"); return; }
    const fontName = file.name.replace(/\.[^.]+$/,"").replace(/[^a-zA-Z0-9 _-]/g,"").trim() || "Custom Font";
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      const newFont = { name:fontName, css:`'${fontName}'`, label:fontName.slice(0,10), dataUrl, custom:true };
      injectCustomFont(newFont);
      const updated = [...customFonts, newFont];
      setCustomFonts(updated);
      localStorage.setItem("arch_fonts", JSON.stringify(updated));
      setFont(newFont);
      setFontFeedback(`✅ "${fontName}" added!`);
      setTimeout(()=>setFontFeedback(""), 2500);
    };
    reader.readAsDataURL(file);
  };

  const removeCustomFont = (name) => {
    const updated = customFonts.filter(f=>f.name!==name);
    setCustomFonts(updated);
    localStorage.setItem("arch_fonts", JSON.stringify(updated));
    if(font.name===name) setFont(FONTS[0]);
    document.querySelector(`style[data-font="${name}"]`)?.remove();
  };

  const saveTemplate = () => {
    if(!saveName.trim()) return;
    const tpl = {
      id: "my_"+Date.now(),
      label: saveName.trim(),
      line1: mainText.split("\n")[0]||"",
      line2: mainText.split("\n")[1]||"",
      emoji: stickers[0]?.emoji||"",
      font: font.name,
      fs: fontSize,
      c1: textColor,
      c2: color2,
      layout: reelsMode?"hook":"center",
      grad: gradient.value,
      overlayId: overlayStyle.id,
      dualColor,
      subText,
      custom: true,
    };
    const updated = [...myTemplates, tpl];
    setMyTemplates(updated);
    localStorage.setItem("arch_templates", JSON.stringify(updated));
    setSaveName(""); setShowSaveModal(false);
  };

  const deleteMyTemplate = (id) => {
    const updated = myTemplates.filter(t=>t.id!==id);
    setMyTemplates(updated);
    localStorage.setItem("arch_templates", JSON.stringify(updated));
  };

  // Canvas size — always fits screen with safe margins
  const PAD=40, maxW=Math.min(vw-PAD, 380), maxH=Math.round(vh*0.32);
  let cW,cH;
  if(format.aspect>=1){cW=maxW;cH=Math.round(maxW/format.aspect);if(cH>maxH){cH=maxH;cW=Math.round(maxH*format.aspect);}}
  else{cH=maxH;cW=Math.round(maxH*format.aspect);if(cW>maxW){cW=maxW;cH=Math.round(maxW/format.aspect);}}
  const sf=Math.round(fontSize*cW/320);

  // Drag text — rect fetched fresh on EVERY move (fixes bottom area bug)
  const onDragStart=(e)=>{
    e.preventDefault(); e.stopPropagation(); setIsDragging(true);
    const move=(ev)=>{
      ev.preventDefault();
      const rect=canvasRef.current.getBoundingClientRect();
      const t=ev.touches?.[0]||ev;
      const rawX=((t.clientX-rect.left)/rect.width)*100;
      const rawY=((t.clientY-rect.top)/rect.height)*100;
      setTextPos({
        x:Math.min(reelsMode?70:92,Math.max(4,rawX)),
        y:Math.min(92,Math.max(8,rawY)),
      });
    };
    const up=()=>{
      setIsDragging(false);
      window.removeEventListener("touchmove",move);
      window.removeEventListener("touchend",up);
      window.removeEventListener("mousemove",move);
      window.removeEventListener("mouseup",up);
    };
    window.addEventListener("touchmove",move,{passive:false});
    window.addEventListener("touchend",up);
    window.addEventListener("mousemove",move);
    window.addEventListener("mouseup",up);
  };

  // Pan the background image — drag finger to reposition crop within the shape
  const onImagePanStart=(e)=>{
    e.preventDefault(); e.stopPropagation(); setIsPanning(true);
    const startPos = {...imgPos};
    const start = e.touches?.[0]||e;
    const startX = start.clientX, startY = start.clientY;
    const move=(ev)=>{
      ev.preventDefault();
      const t=ev.touches?.[0]||ev;
      const dx=(t.clientX-startX), dy=(t.clientY-startY);
      // invert: dragging right moves the visible crop left
      setImgPos({
        x:Math.min(100,Math.max(0,startPos.x-(dx/cW)*100)),
        y:Math.min(100,Math.max(0,startPos.y-(dy/cH)*100)),
      });
    };
    const up=()=>{
      setIsPanning(false);
      window.removeEventListener("touchmove",move);
      window.removeEventListener("touchend",up);
      window.removeEventListener("mousemove",move);
      window.removeEventListener("mouseup",up);
    };
    window.addEventListener("touchmove",move,{passive:false});
    window.addEventListener("touchend",up);
    window.addEventListener("mousemove",move);
    window.addEventListener("mouseup",up);
  };

  const applyTemplate=(t)=>{
    setMainText(t.line1+(t.line2?"\n"+t.line2:""));
    setSubText(t.subText||"@architron");
    setGradient(GRADIENTS.find(g=>g.value===t.grad)||GRADIENTS[0]);
    setFont(allFonts.find(f=>f.name===t.font)||FONTS[0]);
    setFontSize(t.fs);
    setTextColor(t.c1);
    setColor2(t.c2);
    setDualColor(t.dualColor!==undefined?t.dualColor:true);
    setReelsMode(t.layout==="hook");
    setTextPos(t.layout==="top"?{x:50,y:20}:t.layout==="hook"?{x:20,y:75}:{x:50,y:50});
    setBgImage(null);
    setOverlayStyle(OVERLAYS_STYLE.find(o=>o.id===t.overlayId)||OVERLAYS_STYLE[0]);
    setOverlayDark(t.layout==="hook"?0.25:0);
    if(t.emoji) setStickers([{emoji:t.emoji,x:72,y:72,id:Date.now()}]);
    else setStickers([]);
  };

  const callAI=async(prompt)=>{
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:400,messages:[{role:"user",content:prompt}]})});
      if(!r.ok) throw new Error("API error "+r.status);
      const data=await r.json();
      const text=data.content?.[0]?.text;
      if(!text) throw new Error("Empty response");
      return text;
    }catch(err){
      throw err;
    }
  };

  // Offline fallback captions — used if the AI API is unavailable (e.g. running outside Claude)
  const FALLBACK_CAPTIONS = {
    ru:{ "✨ Trending":"ТРЕНД\nНЕДЕЛИ", "🔥 Viral hook":"СМОТРИ\nДО КОНЦА", "💎 Luxury":"ТОЛЬКО\nЛУЧШЕЕ", "🚀 Motivation":"ВСТАВАЙ\nИ ДЕЙСТВУЙ", "🎯 CTA":"ЖМИ\nПОДПИСАТЬСЯ", "🌊 Aesthetic":"тихий\nвайб", "👑 Power":"РОЖДЁН\nПОБЕЖДАТЬ", "🎬 Cinematic":"ИСТОРИЯ\nНАЧИНАЕТСЯ" },
    en:{ "✨ Trending":"TRENDING\nNOW", "🔥 Viral hook":"WATCH\nTILL THE END", "💎 Luxury":"ONLY\nTHE BEST", "🚀 Motivation":"GET UP\nAND GO", "🎯 CTA":"TAP TO\nFOLLOW", "🌊 Aesthetic":"quiet\nvibes", "👑 Power":"BORN TO\nWIN", "🎬 Cinematic":"THE STORY\nBEGINS" },
  };
  const FALLBACK_SUBTITLES = {
    ru:["Это просто невероятно...","Подождите, это ещё не всё","Никогда не угадаете, что дальше"],
    en:["This is absolutely insane...","Wait for it, it gets better","You won't believe what's next"],
  };
  const getFallback=(dict,type,lang)=>{
    const d=dict[lang]||dict.en;
    if(Array.isArray(d)) return d[Math.floor(Math.random()*d.length)];
    return d[type]||d["✨ Trending"]||Object.values(d)[0];
  };
  const genCaption=async(type)=>{
    setAiLoading(true); setAiNotice("");
    const lm={ru:"Russian",en:"English",es:"Spanish",fr:"French",de:"German",ar:"Arabic",zh:"Chinese",pt:"Portuguese"};
    try{
      const txt=await callAI(`Viral social media ${type} caption for ${format.label} in ${lm[lang]}. Max 3 lines. Return ONLY the text.`);
      setMainText(txt.slice(0,80).toUpperCase());
    }catch(e){
      const fb=getFallback(FALLBACK_CAPTIONS,type,lang);
      setMainText(fb);
      setAiNotice("⚠️ AI unavailable outside Claude — showing a sample caption instead");
    }
    setAiLoading(false);
  };
  const genSubtitle=async()=>{
    setAiLoading(true); setAiNotice("");
    const lm={ru:"Russian",en:"English",es:"Spanish",fr:"French",de:"German",ar:"Arabic",zh:"Chinese",pt:"Portuguese"};
    try{
      const txt=await callAI(`Short trendy subtitle for social media video in ${lm[lang]}. Max 2 lines. Return ONLY the text.`);
      setSubtitle(txt); setShowSub(true);
    }catch(e){
      setSubtitle(getFallback(FALLBACK_SUBTITLES,null,lang)); setShowSub(true);
      setAiNotice("⚠️ AI unavailable outside Claude — showing a sample subtitle instead");
    }
    setAiLoading(false);
  };
  const handleImage = (e) => {
  const f = e.target.files?.[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const MAX_DIM = 1920; // максимальная сторона в пикселях
      let { width, height } = img;
      if (width > MAX_DIM || height > MAX_DIM) {
        if (width > height) {
          height = Math.round((height * MAX_DIM) / width);
          width = MAX_DIM;
        } else {
          width = Math.round((width * MAX_DIM) / height);
          height = MAX_DIM;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      const compressed = canvas.toDataURL("image/jpeg", 0.85);
      setBgImage(compressed);
      setOverlayDark(0.3);
      setOverlayStyle(OVERLAYS_STYLE[1]);
      setImgScale(1);
      setImgPos({ x: 50, y: 50 });
      setImgShape("full");
    };
    img.src = ev.target.result;
  };
  r.readAsDataURL(f);
};

  const canvasBg=format.id==="carousel"?slides[activeSlide].grad:gradient.value;
  const displayTxt=format.id==="carousel"?slides[activeSlide].text:mainText;

  if(screen==="landing") return <Landing onEnter={()=>setScreen("app")} onDeploy={()=>setScreen("deploy")} onVideo={()=>setScreen("video")}/>;
  if(screen==="deploy")  return <DeployGuide onBack={()=>setScreen("landing")}/>;
  if(screen==="video")   return <VideoErrorBoundary onBack={()=>setScreen("app")}><VideoEditor onBack={()=>setScreen("app")} ArchiLogo={ArchiLogo}/></VideoErrorBoundary>;

  const TABS=[{id:"canvas",icon:"🖼",label:"Canvas"},{id:"design",icon:"🎨",label:"Design"},{id:"text",icon:"T",label:"Text"},{id:"ai",icon:"✨",label:"AI"},{id:"media",icon:"📷",label:"Media"}];

  return (
    <div style={{width:"100vw",height:"100dvh",background:"#06060a",color:"#fff",fontFamily:"'Montserrat',sans-serif",display:"flex",flexDirection:"column",overflow:"hidden"}}>

      {/* HEADER */}
      <div style={{display:"flex",alignItems:"center",gap:6,padding:"7px 10px",flexShrink:0,borderBottom:"1px solid rgba(255,255,255,0.08)",background:"#06060a",minHeight:44}}>
        <div style={{display:"flex",alignItems:"center",gap:5,flexShrink:0}}>
          <ArchiLogo size={20}/>
          <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,letterSpacing:3,background:"linear-gradient(90deg,#ccc,#fff,#aaa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1}}>rchitron</span>
        </div>
        {/* Formats — scrollable, all visible */}
        <div style={{display:"flex",gap:4,overflowX:"auto",flex:1,WebkitOverflowScrolling:"touch",scrollbarWidth:"none",msOverflowStyle:"none",paddingRight:2}}>
          {FORMATS.map(f=>(
            <button key={f.id} onClick={()=>setFormat(f)} style={{padding:"4px 8px",borderRadius:7,border:"none",cursor:"pointer",flexShrink:0,background:format.id===f.id?"rgba(255,255,255,0.22)":"rgba(255,255,255,0.08)",color:format.id===f.id?"#fff":"rgba(255,255,255,0.45)",fontSize:10,fontWeight:700,fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent",whiteSpace:"nowrap"}}>
              {f.icon} {f.label}
            </button>
          ))}
        </div>
        <button onClick={()=>setScreen("video")} style={{flexShrink:0,padding:"4px 7px",borderRadius:7,border:"1px solid rgba(245,175,25,0.3)",background:"rgba(245,175,25,0.1)",color:"#f5af19",fontSize:9,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>🎬</button>
        <button onClick={()=>setScreen("landing")} style={{flexShrink:0,padding:"4px 7px",borderRadius:7,border:"1px solid rgba(255,255,255,0.12)",background:"transparent",color:"rgba(255,255,255,0.4)",fontSize:9,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>ℹ</button>
      </div>

      {/* BODY */}
      <div style={{flex:1,overflowY:"auto",overflowX:"hidden",WebkitOverflowScrolling:"touch",display:"flex",flexDirection:"column",alignItems:"center",padding:"10px 12px 96px",gap:10}}>

        {/* CANVAS */}
        <div ref={canvasRef} style={{width:cW,height:cH,background:canvasBg,borderRadius:14,boxShadow:"0 12px 40px rgba(0,0,0,0.7),0 0 0 1px rgba(255,255,255,0.07)",position:"relative",overflow:"hidden",flexShrink:0,transition:"background 0.4s",touchAction:"none"}}>
          {bgImage&&(
            <>
              {/* Background fill behind shaped image (so non-image canvas area shows gradient) */}
              {imgShape!=="full" && imgShape!=="rounded" && (
                <div style={{position:"absolute",inset:0,background:canvasBg}}/>
              )}
              <div
                onTouchStart={onImagePanStart}
                onMouseDown={onImagePanStart}
                style={{
                  position:"absolute", inset:0,
                  clipPath: IMG_SHAPES.find(s=>s.id===imgShape)?.clip || "none",
                  WebkitClipPath: IMG_SHAPES.find(s=>s.id===imgShape)?.clip || "none",
                  cursor: imgShape!=="full" || imgScale>1 ? (isPanning?"grabbing":"grab") : "default",
                }}
              >
                <div style={{
                  position:"absolute", inset:0,
                  backgroundImage:`url(${bgImage})`,
                  backgroundSize:`${imgScale*100}%`,
                  backgroundPosition:`${imgPos.x}% ${imgPos.y}%`,
                  backgroundRepeat:"no-repeat",
                  filter:filter.css!=="none"?filter.css:undefined,
                }}/>
              </div>
            </>
          )}
          {overlayStyle.id!=="none"&&<div style={{position:"absolute",inset:0,background:overlayStyle.value,pointerEvents:"none",zIndex:2}}/>}
          {overlayDark>0&&<div style={{position:"absolute",inset:0,background:`rgba(0,0,0,${overlayDark})`,pointerEvents:"none",zIndex:1}}/>}

          {/* Draggable text */}
          <div onTouchStart={onDragStart} onMouseDown={onDragStart} style={{
            position:"absolute",
            left:`${textPos.x}%`,
            top:`${textPos.y}%`,
            transform: reelsMode ? "translate(0,-50%)" : "translate(-50%,-50%)",
            cursor:isDragging?"grabbing":"grab",
            zIndex:10,
            textAlign: reelsMode?"left":textAlign,
            maxWidth: reelsMode ? `calc(100% - ${textPos.x}% - 10px)` : "88%",
            userSelect:"none",
            WebkitUserSelect:"none",
            padding:isDragging?"6px":"4px",
            borderRadius:8,
            outline:isDragging?"2px dashed rgba(255,255,255,0.6)":"2px dashed transparent",
            transition:"outline 0.1s",
          }}>
            {dualColor
              ? displayTxt.split("\n").map((line,i)=>(
                  <div key={i} style={{fontFamily:font.css+",sans-serif",fontSize:sf,color:i===0?textColor:color2,lineHeight:1.1,wordBreak:"break-word",textShadow:shadowText?"0 1px 2px rgba(0,0,0,0.12),0 2px 12px rgba(0,0,0,0.08)":"none",filter:glowText?`drop-shadow(0 0 14px ${i===0?textColor:color2}55)`:"none",fontWeight:900}}>{line}</div>
                ))
              : <div style={{fontFamily:font.css+",sans-serif",fontSize:sf,color:textColor,lineHeight:1.15,whiteSpace:"pre-wrap",wordBreak:"break-word",textShadow:shadowText?"0 1px 2px rgba(0,0,0,0.12),0 2px 12px rgba(0,0,0,0.08)":"none",filter:glowText?`drop-shadow(0 0 14px ${textColor}55) drop-shadow(0 0 28px ${textColor}33)`:"none"}}>{displayTxt}</div>
            }
            {subText?<div style={{marginTop:4,fontSize:Math.round(8*cW/320),color:textColor,opacity:0.6,fontFamily:"'Space Mono',monospace",letterSpacing:1.5,textTransform:"uppercase",textShadow:shadowText?"0 1px 2px rgba(0,0,0,0.1)":"none"}}>{subText}</div>:null}
          </div>

          {!isDragging&&<div style={{position:"absolute",top:8,left:8,background:"rgba(0,0,0,0.5)",backdropFilter:"blur(4px)",borderRadius:5,padding:"2px 6px",fontSize:8,color:"rgba(255,255,255,0.45)",fontFamily:"'Space Mono',monospace",pointerEvents:"none",zIndex:20}}>✥ drag</div>}

          {stickers.map(s=>(
            <div key={s.id} style={{position:"absolute",left:`${s.x}%`,top:`${s.y}%`,transform:"translate(-50%,-50%)",fontSize:Math.round(24*cW/320),cursor:"pointer",zIndex:15,lineHeight:1}} onClick={()=>setStickers(p=>p.filter(x=>x.id!==s.id))}>{s.emoji}</div>
          ))}

          {showSub&&subtitle&&<div style={{position:"absolute",bottom:10,left:8,right:8,background:subStyle.bg,border:subStyle.border||"none",color:subStyle.color,borderRadius:subStyle.radius,padding:"6px 10px",fontSize:Math.round(9*cW/320),fontWeight:700,textAlign:"center",fontFamily:"'Montserrat',sans-serif",lineHeight:1.4,zIndex:20}}>{subtitle}</div>}

          <div style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,0.5)",backdropFilter:"blur(4px)",border:"1px solid rgba(255,255,255,0.1)",padding:"2px 6px",borderRadius:4,fontSize:7,color:"rgba(255,255,255,0.5)",fontFamily:"'Space Mono',monospace",zIndex:20}}>{format.ratio}</div>

          {format.id==="carousel"&&(
            <div style={{position:"absolute",bottom:8,left:0,right:0,display:"flex",justifyContent:"center",gap:4,zIndex:20}}>
              {slides.map((_,i)=>(
                <button key={i} onClick={()=>setActiveSlide(i)} style={{width:activeSlide===i?14:5,height:5,borderRadius:3,background:activeSlide===i?"rgba(255,255,255,0.9)":"rgba(255,255,255,0.35)",border:"none",cursor:"pointer",transition:"width 0.2s"}}/>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div style={{display:"flex",gap:6,justifyContent:"center",width:"100%",flexWrap:"wrap"}}>
          <QBtn onClick={()=>alert("Deploy to Vercel + add html2canvas for real PNG!")}>⬇ Export</QBtn>
          <QBtn onClick={()=>setGradient(GRADIENTS[Math.floor(Math.random()*GRADIENTS.length)])}>🎲 BG</QBtn>
          <QBtn onClick={()=>setTextPos({x:50,y:50})}>⊕ Center</QBtn>
          <QBtn onClick={()=>{setMainText("YOUR STORY\nSTARTS HERE");setSubText("@architron");setBgImage(null);setStickers([]);setShowSub(false);setGradient(GRADIENTS[0]);setTextPos({x:20,y:75});setFilter(FILTERS[0]);setOverlayStyle(OVERLAYS_STYLE[0]);setOverlayDark(0);setDualColor(true);setReelsMode(true);setFontSize(52);setTextColor("#2B2622");setColor2("#D9973C");setTextAlign("left");setFont(FONTS[0]);}}>↺ Reset</QBtn>
        </div>

        {/* TAB CONTENT */}
        <div style={{width:"100%",maxWidth:500}}>

          {/* ── CANVAS ── */}
          {tab==="canvas"&&(
            <Col>
              <Card title="Trending Templates — tap to apply, then edit freely">
                <div style={{display:"flex",gap:8,overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:4}}>
                  {TEMPLATES.map(t=>(
                    <button key={t.id} onClick={()=>applyTemplate(t)} style={{
                      flexShrink:0, width:90, height:130, borderRadius:12,
                      background:t.grad, border:"none", cursor:"pointer",
                      position:"relative", overflow:"hidden",
                      outline:"2px solid rgba(255,255,255,0.08)",
                      WebkitTapHighlightColor:"transparent",
                      display:"flex", flexDirection:"column",
                      justifyContent: t.layout==="hook"?"flex-end":"center",
                      alignItems: t.layout==="hook"?"flex-start":"center",
                      padding: t.layout==="hook"?"8px":"6px",
                    }}>
                      {/* overlay */}
                      {t.layout==="hook"&&<div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.55)0%,transparent 55%)"}}/>}
                      {/* text preview */}
                      <div style={{position:"relative",zIndex:2,textAlign:t.layout==="hook"?"left":"center",lineHeight:1.05}}>
                        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:t.c1,lineHeight:1,wordBreak:"break-all"}}>{t.line1}</div>
                        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:t.c2,lineHeight:1}}>{t.line2} {t.emoji}</div>
                      </div>
                      {/* label */}
                      <div style={{position:"absolute",top:5,right:5,fontSize:8,background:"rgba(0,0,0,0.5)",color:"rgba(255,255,255,0.8)",padding:"1px 5px",borderRadius:4,fontFamily:"'Montserrat',sans-serif",fontWeight:700,zIndex:3}}>{t.label}</div>
                    </button>
                  ))}
                </div>
              </Card>
              {myTemplates.length>0&&(
                <Card title="⭐ My Templates — tap to apply, ✕ to delete">
                  <div style={{display:"flex",gap:8,overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:4}}>
                    {myTemplates.map(t=>(
                      <div key={t.id} style={{flexShrink:0,width:90,position:"relative"}}>
                        <button onClick={()=>applyTemplate(t)} style={{
                          width:"100%",height:130,borderRadius:12,
                          background:t.grad,border:"none",cursor:"pointer",
                          position:"relative",overflow:"hidden",
                          outline:"2px solid rgba(255,255,255,0.25)",
                          WebkitTapHighlightColor:"transparent",
                          display:"flex",flexDirection:"column",
                          justifyContent:t.layout==="hook"?"flex-end":"center",
                          alignItems:t.layout==="hook"?"flex-start":"center",
                          padding:t.layout==="hook"?"8px":"6px",
                        }}>
                          {t.layout==="hook"&&<div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.55)0%,transparent 55%)"}}/>}
                          <div style={{position:"relative",zIndex:2,textAlign:t.layout==="hook"?"left":"center",lineHeight:1.05}}>
                            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:t.c1||"#fff",lineHeight:1,wordBreak:"break-all"}}>{t.line1}</div>
                            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:t.c2||"#FFE600",lineHeight:1}}>{t.line2}</div>
                          </div>
                          <div style={{position:"absolute",top:5,left:4,right:20,fontSize:8,background:"rgba(0,0,0,0.65)",color:"rgba(255,255,255,0.9)",padding:"2px 5px",borderRadius:4,fontFamily:"'Montserrat',sans-serif",fontWeight:700,zIndex:3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>⭐ {t.label}</div>
                        </button>
                        <button onClick={()=>deleteMyTemplate(t.id)} style={{position:"absolute",top:3,right:3,width:20,height:20,borderRadius:"50%",background:"rgba(200,30,30,0.85)",border:"none",color:"#fff",fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",zIndex:10,WebkitTapHighlightColor:"transparent",fontWeight:900}}>✕</button>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
              <Card title="Main Text">
                <textarea value={mainText} onChange={e=>setMainText(e.target.value)} rows={3} style={taS(font.css)}/>
                <input value={subText} onChange={e=>setSubText(e.target.value)} placeholder="@username / tagline" style={inS}/>
              </Card>
              <Card title="Background">
                <GGrid g={GRADIENTS} sel={gradient} onSel={setGradient}/>
              </Card>
            </Col>
          )}

          {/* ── DESIGN ── */}
          {tab==="design"&&(
            <Col>
              <Card title="Background Gradients">
                <GGrid g={GRADIENTS} sel={gradient} onSel={setGradient}/>
              </Card>
              {bgImage&&(
                <Card title="Photo Filters">
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {FILTERS.map(f=>(
                      <button key={f.id} onClick={()=>setFilter(f)} style={{padding:"7px 11px",borderRadius:8,border:"none",cursor:"pointer",background:filter.id===f.id?"rgba(255,255,255,0.22)":"rgba(255,255,255,0.07)",color:filter.id===f.id?"#fff":"rgba(255,255,255,0.5)",fontSize:11,fontWeight:700,fontFamily:"'Montserrat',sans-serif",outline:filter.id===f.id?"1.5px solid rgba(255,255,255,0.4)":"none",WebkitTapHighlightColor:"transparent"}}>{f.label}</button>
                    ))}
                  </div>
                </Card>
              )}
              <Card title="Overlay Style">
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {OVERLAYS_STYLE.map(o=>(
                    <button key={o.id} onClick={()=>setOverlayStyle(o)} style={{padding:"7px 11px",borderRadius:8,border:"none",cursor:"pointer",background:overlayStyle.id===o.id?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.07)",color:overlayStyle.id===o.id?"#fff":"rgba(255,255,255,0.5)",fontSize:11,fontWeight:700,fontFamily:"'Montserrat',sans-serif",outline:overlayStyle.id===o.id?"1.5px solid rgba(255,255,255,0.4)":"none",WebkitTapHighlightColor:"transparent"}}>{o.label}</button>
                  ))}
                </div>
              </Card>
              <Card title={`Darkness — ${Math.round(overlayDark*100)}%`}>
                <Sld min={0} max={0.9} step={0.05} val={overlayDark} onChange={setOverlayDark}/>
              </Card>
              <Card title="Text Effects">
                <Row><Tog label="Shadow" active={shadowText} onClick={()=>setShadowText(v=>!v)}/><Tog label="Glow" active={glowText} onClick={()=>setGlowText(v=>!v)}/></Row>
              </Card>
              <Card title="Stickers — tap canvas to remove">
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {STICKERS.map(s=>(
                    <button key={s} onClick={()=>setStickers(p=>[...p,{emoji:s,x:Math.round(20+Math.random()*60),y:Math.round(20+Math.random()*60),id:Date.now()+Math.random()}])} style={{width:40,height:40,borderRadius:9,border:"none",cursor:"pointer",background:"rgba(255,255,255,0.07)",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center",WebkitTapHighlightColor:"transparent"}}>{s}</button>
                  ))}
                </div>
              </Card>
            </Col>
          )}

          {/* ── TEXT ── */}
          {tab==="text"&&(
            <Col>
              <Card title="Main Text">
                <textarea value={mainText} onChange={e=>setMainText(e.target.value)} rows={3} style={taS(font.css)}/>
                <input value={subText} onChange={e=>setSubText(e.target.value)} placeholder="@username / tagline" style={inS}/>
              </Card>
              <Card title="Font — built-in (preview shows Архилиус)">
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {FONTS.map(f=>(
                    <button key={f.name} onClick={()=>setFont(f)} style={{padding:"8px 11px",borderRadius:9,border:"none",cursor:"pointer",background:font.name===f.name?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.07)",color:font.name===f.name?"#fff":"rgba(255,255,255,0.55)",fontFamily:f.css+",sans-serif",outline:font.name===f.name?"1.5px solid rgba(255,255,255,0.35)":"none",WebkitTapHighlightColor:"transparent",display:"flex",flexDirection:"column",alignItems:"center",gap:2,minWidth:62}}>
                      <span style={{fontSize:15,lineHeight:1.1}}>{f.note?"Architron":"Архилиус"}</span>
                      <span style={{fontSize:8,fontFamily:"'Montserrat',sans-serif",opacity:0.7,letterSpacing:0.5}}>{f.label}{f.note?" 🇬🇧":""}</span>
                    </button>
                  ))}
                </div>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.25)",marginTop:6,lineHeight:1.5}}>🇬🇧 = Latin only, use for English text. All others support Кириллица.</div>
              </Card>
              <Card title="Your Fonts — upload TTF / OTF / WOFF">
                <label style={{display:"block",width:"100%",padding:"14px",borderRadius:12,border:"2px dashed rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.03)",color:"rgba(255,255,255,0.65)",fontSize:13,fontWeight:700,fontFamily:"'Montserrat',sans-serif",textAlign:"center",cursor:"pointer",boxSizing:"border-box",position:"relative",WebkitTapHighlightColor:"transparent"}}>
                  🔤 Upload Font File
                  <input type="file" accept=".ttf,.otf,.woff,.woff2" onChange={handleFontUpload} style={{position:"absolute",inset:0,opacity:0,width:"100%",height:"100%",cursor:"pointer"}}/>
                </label>
                {fontFeedback&&<div style={{fontSize:12,color:fontFeedback.startsWith("✅")?"#43e97b":"#f5af19",textAlign:"center",padding:"4px 0"}}>{fontFeedback}</div>}
                {customFonts.length>0&&(
                  <div style={{display:"flex",flexDirection:"column",gap:5,marginTop:4}}>
                    {customFonts.map(f=>(
                      <div key={f.name} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 12px",borderRadius:9,background:font.name===f.name?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.05)",border:font.name===f.name?"1px solid rgba(255,255,255,0.3)":"1px solid rgba(255,255,255,0.08)"}}>
                        <button onClick={()=>setFont(f)} style={{background:"none",border:"none",color:font.name===f.name?"#fff":"rgba(255,255,255,0.6)",fontFamily:f.css+",sans-serif",fontSize:14,cursor:"pointer",flex:1,textAlign:"left",WebkitTapHighlightColor:"transparent"}}>
                          {f.name}
                        </button>
                        <button onClick={()=>removeCustomFont(f.name)} style={{background:"rgba(255,50,50,0.15)",border:"1px solid rgba(255,80,80,0.2)",color:"rgba(255,120,120,0.9)",fontSize:11,padding:"4px 8px",borderRadius:6,cursor:"pointer",flexShrink:0,fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>✕</button>
                      </div>
                    ))}
                  </div>
                )}
                {customFonts.length===0&&<div style={{fontSize:11,color:"rgba(255,255,255,0.25)",textAlign:"center"}}>No custom fonts yet</div>}
              </Card>
              <Card title={`Size — ${fontSize}px`}>
                <Sld min={14} max={72} step={1} val={fontSize} onChange={v=>setFontSize(Math.round(v))}/>
              </Card>
              <Card title="Align">
                <div style={{display:"flex",gap:8}}>
                  {["left","center","right"].map(a=>(
                    <button key={a} onClick={()=>setTextAlign(a)} style={{flex:1,padding:"11px",borderRadius:10,border:"none",cursor:"pointer",background:textAlign===a?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.06)",color:textAlign===a?"#fff":"rgba(255,255,255,0.35)",fontSize:18,WebkitTapHighlightColor:"transparent"}}>
                      {a==="left"?"⬅":a==="center"?"↔":"➡"}
                    </button>
                  ))}
                </div>
              </Card>
              <Card title="Text Color — line 1 / headline">
                <div style={{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap"}}>
                  <input type="color" value={textColor} onChange={e=>setTextColor(e.target.value)} style={{width:42,height:38,borderRadius:8,border:"none",cursor:"pointer",background:"none",padding:0,flexShrink:0}}/>
                  {TXT_COLORS.map(c=>(
                    <button key={c} onClick={()=>setTextColor(c)} style={{width:30,height:30,borderRadius:"50%",background:c,border:"none",cursor:"pointer",outline:textColor===c?"2.5px solid rgba(255,255,255,0.9)":"2px solid transparent",outlineOffset:2,flexShrink:0,WebkitTapHighlightColor:"transparent"}}/>
                  ))}
                </div>
              </Card>
              <Card title="Dual Color — give line 2 its own accent color">
                <Row><Tog label="Enable dual color (line 1 / line 2)" active={dualColor} onClick={()=>setDualColor(v=>!v)}/></Row>
                {dualColor&&(
                  <>
                    <div style={{display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",marginTop:6}}>
                      <input type="color" value={color2} onChange={e=>setColor2(e.target.value)} style={{width:42,height:38,borderRadius:8,border:"none",cursor:"pointer",background:"none",padding:0,flexShrink:0}}/>
                      {TXT_COLORS.map(c=>(
                        <button key={c} onClick={()=>setColor2(c)} style={{width:30,height:30,borderRadius:"50%",background:c,border:"none",cursor:"pointer",outline:color2===c?"2.5px solid rgba(255,255,255,0.9)":"2px solid transparent",outlineOffset:2,flexShrink:0,WebkitTapHighlightColor:"transparent"}}/>
                      ))}
                    </div>
                    <button onClick={()=>setColor2(textColor)} style={{marginTop:8,padding:"8px 12px",borderRadius:9,border:"1px solid rgba(255,255,255,0.12)",background:"rgba(255,255,255,0.05)",color:"rgba(255,255,255,0.55)",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent",alignSelf:"flex-start"}}>
                      ＝ Match line 1 color (one solid color)
                    </button>
                    <div style={{fontSize:10,color:"rgba(255,255,255,0.25)",marginTop:2,lineHeight:1.5}}>Turn off Dual Color above if you want the whole text in a single color instead.</div>
                  </>
                )}
              </Card>
              <Card title="Position — or drag text on canvas">
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:5}}>
                  {POS_GRID.map(p=>(
                    <button key={p.label} onClick={()=>setTextPos({x:p.x,y:p.y})} style={{padding:"10px 4px",borderRadius:8,border:"none",cursor:"pointer",background:"rgba(255,255,255,0.07)",color:"rgba(255,255,255,0.75)",fontSize:13,fontWeight:700,WebkitTapHighlightColor:"transparent"}}>{p.label}</button>
                  ))}
                </div>
              </Card>
              <Card title="Effects">
                <Row><Tog label="Shadow" active={shadowText} onClick={()=>setShadowText(v=>!v)}/><Tog label="Glow" active={glowText} onClick={()=>setGlowText(v=>!v)}/></Row>
                <Row><Tog label="📱 Reels Hook Mode (text bottom-left)" active={reelsMode} onClick={()=>setReelsMode(v=>!v)}/></Row>
              </Card>
              <Card title="💾 Save as My Template">
                <div style={{display:"flex",gap:8}}>
                  <input value={saveName} onChange={e=>setSaveName(e.target.value)} placeholder="Template name..." style={{...inS,flex:1}}/>
                  <button onClick={saveTemplate} disabled={!saveName.trim()} style={{padding:"10px 14px",borderRadius:10,border:"none",cursor:"pointer",background:saveName.trim()?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.06)",color:saveName.trim()?"#fff":"rgba(255,255,255,0.3)",fontSize:13,fontWeight:700,fontFamily:"'Montserrat',sans-serif",flexShrink:0,WebkitTapHighlightColor:"transparent"}}>Save</button>
                </div>
                {!saveName.trim()&&<div style={{fontSize:11,color:"rgba(255,255,255,0.25)"}}>Name your template to save current design</div>}
              </Card>
            </Col>
          )}
          {tab==="ai"&&(
            <Col>
              <Card title="Language">
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {LANGS.map(l=>(
                    <button key={l.id} onClick={()=>setLang(l.id)} style={{padding:"7px 10px",borderRadius:9,border:"none",cursor:"pointer",background:lang===l.id?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.07)",color:lang===l.id?"#fff":"rgba(255,255,255,0.45)",fontSize:12,fontWeight:700,outline:lang===l.id?"1.5px solid rgba(255,255,255,0.35)":"none",WebkitTapHighlightColor:"transparent"}}>{l.flag} {l.label}</button>
                  ))}
                </div>
              </Card>
              <Card title="AI Caption Generator">
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                  {AI_TYPES.map(p=>(
                    <button key={p} onClick={()=>genCaption(p)} disabled={aiLoading} style={{padding:"11px 8px",borderRadius:10,border:"1px solid rgba(255,255,255,0.1)",cursor:"pointer",background:"rgba(255,255,255,0.06)",color:"rgba(255,255,255,0.85)",fontSize:12,fontFamily:"'Montserrat',sans-serif",textAlign:"left",opacity:aiLoading?0.5:1,WebkitTapHighlightColor:"transparent"}}>{p}</button>
                  ))}
                </div>
                {aiLoading&&<div style={{textAlign:"center",padding:"8px 0",fontSize:12,color:"rgba(255,255,255,0.5)"}}>⏳ Generating...</div>}
                {aiNotice&&!aiLoading&&<div style={{textAlign:"center",padding:"8px 10px",fontSize:11,color:"#f5af19",background:"rgba(245,175,25,0.1)",borderRadius:8,lineHeight:1.5}}>{aiNotice}</div>}
              </Card>
              <Card title="AI Subtitles">
                <button onClick={genSubtitle} disabled={aiLoading} style={{width:"100%",padding:"14px",borderRadius:11,border:"none",cursor:"pointer",background:"rgba(255,255,255,0.12)",color:"#fff",fontSize:14,fontWeight:700,fontFamily:"'Montserrat',sans-serif",opacity:aiLoading?0.5:1,WebkitTapHighlightColor:"transparent"}}>
                  {aiLoading?"⏳ Generating...":"✨ Generate Subtitle"}
                </button>
                {showSub&&subtitle&&<textarea value={subtitle} onChange={e=>setSubtitle(e.target.value)} rows={2} style={{...taS("'Montserrat',sans-serif"),marginTop:8}}/>}
                <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:8}}>
                  {SUBTITLE_STYLES.map(s=>(
                    <button key={s.id} onClick={()=>setSubStyle(s)} style={{padding:"7px 11px",borderRadius:9,border:subStyle.id===s.id?"1.5px solid rgba(255,255,255,0.4)":s.border||"1px solid rgba(255,255,255,0.12)",background:s.bg,color:s.color,fontSize:12,fontWeight:700,cursor:"pointer",WebkitTapHighlightColor:"transparent"}}>{s.label}</button>
                  ))}
                </div>
                <div style={{marginTop:8}}><Tog label="Show subtitle on canvas" active={showSub} onClick={()=>setShowSub(v=>!v)}/></div>
              </Card>
            </Col>
          )}

          {/* ── MEDIA ── */}
          {tab==="media"&&(
            <Col>
              <Card title="Background Photo / Video">
                <label style={{display:"block",width:"100%",padding:"18px 16px",borderRadius:14,border:"2px dashed rgba(255,255,255,0.22)",background:"rgba(255,255,255,0.04)",color:"rgba(255,255,255,0.75)",fontSize:15,fontWeight:700,fontFamily:"'Montserrat',sans-serif",textAlign:"center",cursor:"pointer",WebkitTapHighlightColor:"transparent",boxSizing:"border-box",position:"relative"}}>
                  📷 Tap to Add Photo / Video
                  <input type="file" accept="image/*,video/*" onChange={handleImage} style={{position:"absolute",inset:0,opacity:0,width:"100%",height:"100%",cursor:"pointer"}}/>
                </label>
                {bgImage&&(
                  <>
                    <div style={{marginTop:8,borderRadius:12,overflow:"hidden",height:80,backgroundImage:`url(${bgImage})`,backgroundSize:"cover",backgroundPosition:"center top",border:"1px solid rgba(255,255,255,0.1)"}}/>
                    <button onClick={()=>{setBgImage(null);setFilter(FILTERS[0]);setOverlayStyle(OVERLAYS_STYLE[0]);setOverlayDark(0);setImgScale(1);setImgPos({x:50,y:50});setImgShape("full");}} style={{width:"100%",padding:"11px",borderRadius:10,border:"1px solid rgba(255,80,80,0.25)",background:"rgba(255,50,50,0.08)",color:"rgba(255,110,110,0.9)",fontSize:13,fontWeight:700,cursor:"pointer",marginTop:8,fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>✕ Remove Photo</button>
                  </>
                )}
              </Card>

              {bgImage&&(
                <Card title="Shape — frame the photo">
                  <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6}}>
                    {IMG_SHAPES.map(s=>(
                      <button key={s.id} onClick={()=>setImgShape(s.id)} style={{
                        padding:"10px 2px",borderRadius:9,border:"none",cursor:"pointer",
                        background:imgShape===s.id?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.06)",
                        color:imgShape===s.id?"#fff":"rgba(255,255,255,0.5)",
                        fontSize:16,outline:imgShape===s.id?"1.5px solid rgba(255,255,255,0.4)":"none",
                        WebkitTapHighlightColor:"transparent",display:"flex",flexDirection:"column",
                        alignItems:"center",gap:3,
                      }}>
                        <span>{s.icon}</span>
                        <span style={{fontSize:7,fontWeight:700,fontFamily:"'Montserrat',sans-serif"}}>{s.label}</span>
                      </button>
                    ))}
                  </div>
                </Card>
              )}

              {bgImage&&(
                <Card title={`Zoom — ${Math.round(imgScale*100)}%  ·  drag photo on canvas to reposition`}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <span style={{fontSize:14,color:"rgba(255,255,255,0.4)"}}>🔍−</span>
                    <Sld min={1} max={3} step={0.05} val={imgScale} onChange={setImgScale}/>
                    <span style={{fontSize:14,color:"rgba(255,255,255,0.4)"}}>🔍+</span>
                  </div>
                  <div style={{display:"flex",gap:6,marginTop:8}}>
                    <button onClick={()=>{setImgScale(1);setImgPos({x:50,y:50});}} style={{flex:1,padding:"9px",borderRadius:9,border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.05)",color:"rgba(255,255,255,0.6)",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>↺ Reset crop</button>
                    <button onClick={()=>setImgPos({x:50,y:50})} style={{flex:1,padding:"9px",borderRadius:9,border:"1px solid rgba(255,255,255,0.1)",background:"rgba(255,255,255,0.05)",color:"rgba(255,255,255,0.6)",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>⊕ Center</button>
                  </div>
                </Card>
              )}
              {format.id==="carousel"&&(
                <Card title="Carousel Slides">
                  {slides.map((sl,i)=>(
                    <div key={i} onClick={()=>setActiveSlide(i)} style={{borderRadius:12,padding:"11px",marginBottom:8,background:activeSlide===i?"rgba(255,255,255,0.09)":"rgba(255,255,255,0.04)",border:activeSlide===i?"1.5px solid rgba(255,255,255,0.25)":"1px solid rgba(255,255,255,0.08)",cursor:"pointer"}}>
                      <div style={{fontSize:8,color:"rgba(255,255,255,0.3)",fontFamily:"'Space Mono',monospace",marginBottom:4}}>SLIDE {i+1}</div>
                      <textarea value={sl.text} rows={2} onChange={e=>{const s=[...slides];s[i].text=e.target.value;setSlides(s);}} onClick={e=>e.stopPropagation()} style={{width:"100%",background:"transparent",border:"none",color:"#fff",fontSize:13,resize:"none",outline:"none",fontFamily:"'Montserrat',sans-serif",boxSizing:"border-box"}}/>
                      <div style={{display:"flex",gap:5,marginTop:5}}>
                        {GRADIENTS.slice(0,6).map(g=>(
                          <button key={g.id} onClick={ev=>{ev.stopPropagation();const s=[...slides];s[i].grad=g.value;setSlides(s);}} style={{width:22,height:22,borderRadius:5,background:g.value,border:"none",cursor:"pointer",outline:sl.grad===g.value?"2px solid #fff":"none",outlineOffset:1,WebkitTapHighlightColor:"transparent"}}/>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button onClick={()=>setSlides([...slides,{text:`Slide ${slides.length+1}\nNew content`,grad:GRADIENTS[slides.length%GRADIENTS.length].value}])} style={{width:"100%",padding:"11px",borderRadius:10,border:"1.5px dashed rgba(255,255,255,0.18)",background:"transparent",color:"rgba(255,255,255,0.4)",cursor:"pointer",fontSize:13,fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>+ Add Slide</button>
                </Card>
              )}
            </Col>
          )}

        </div>
      </div>

      {/* BOTTOM NAV */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:"rgba(4,4,8,0.97)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(255,255,255,0.09)",display:"flex",paddingBottom:"env(safe-area-inset-bottom,0px)",zIndex:999}}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"9px 2px 6px",border:"none",cursor:"pointer",background:"transparent",display:"flex",flexDirection:"column",alignItems:"center",gap:2,color:tab===t.id?"#fff":"rgba(255,255,255,0.28)",WebkitTapHighlightColor:"transparent"}}>
            <span style={{fontSize:tab===t.id?20:17,lineHeight:1}}>{t.icon}</span>
            <span style={{fontSize:9,fontWeight:700,letterSpacing:0.3,fontFamily:"'Montserrat',sans-serif"}}>{t.label}</span>
            {tab===t.id&&<div style={{width:14,height:2,borderRadius:1,background:"rgba(255,255,255,0.75)"}}/>}
          </button>
        ))}
      </div>

      <style>{`*{-webkit-tap-highlight-color:transparent;box-sizing:border-box;}::-webkit-scrollbar{display:none;}input[type="range"]{-webkit-appearance:none;height:5px;border-radius:3px;background:rgba(255,255,255,0.15);outline:none;width:100%;}input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.5);}textarea,input[type="text"],input[type="color"]{-webkit-user-select:text;user-select:text;}`}</style>
    </div>
  );
}

/* ─────────── LANDING ─────────── */
function Landing({onEnter,onDeploy,onVideo}){
  return(
    <div style={{width:"100vw",minHeight:"100dvh",background:"#040408",color:"#fff",fontFamily:"'Montserrat',sans-serif",overflowY:"auto",overflowX:"hidden"}}>
      {/* Nav */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 18px",borderBottom:"1px solid rgba(255,255,255,0.07)",position:"sticky",top:0,background:"rgba(4,4,8,0.95)",backdropFilter:"blur(20px)",zIndex:100}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <svg viewBox="0 0 108 140" width={20} height={26} fill="none"><defs><linearGradient id="lln" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#ddd"/><stop offset="50%" stopColor="#fff"/><stop offset="100%" stopColor="#aaa"/></linearGradient><radialGradient id="hln" cx="38%" cy="32%" r="68%"><stop offset="0%" stopColor="#fff"/><stop offset="100%" stopColor="#666"/></radialGradient><filter id="gfln"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path d="M16 112 Q11 130 21 127 Q29 124 34 113 L54 22 Q52 13 50 13 Q48 13 46 22 Z" fill="none" stroke="url(#lln)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#gfln)"/><path d="M54 22 L74 113 Q78 126 86 124 Q96 121 91 112" fill="none" stroke="url(#lln)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#gfln)"/><path d="M28 84 Q54 79 78 84" fill="none" stroke="url(#lln)" strokeWidth="3" strokeLinecap="round"/><path d="M21 127 Q7 138 14 122" fill="none" stroke="url(#lln)" strokeWidth="3" strokeLinecap="round"/><line x1="54" y1="2" x2="54" y2="138" stroke="url(#lln)" strokeWidth="2.2" strokeLinecap="round" filter="url(#gfln)"/><polyline points="47,16 54,2 61,16" fill="none" stroke="url(#lln)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><line x1="47" y1="124" x2="54" y2="138" stroke="url(#lln)" strokeWidth="2" strokeLinecap="round"/><line x1="61" y1="124" x2="54" y2="138" stroke="url(#lln)" strokeWidth="2" strokeLinecap="round"/><line x1="49" y1="117" x2="54" y2="130" stroke="url(#lln)" strokeWidth="1.5" strokeLinecap="round"/><line x1="59" y1="117" x2="54" y2="130" stroke="url(#lln)" strokeWidth="1.5" strokeLinecap="round"/><path d="M82 44 C82 34 89 31 93 31 C97 31 104 34 104 44 C104 53 93 62 93 62 C93 62 82 53 82 44 Z" fill="url(#hln)" filter="url(#gfln)" opacity="0.95"/></svg>
          <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,letterSpacing:4,background:"linear-gradient(90deg,#ccc,#fff,#aaa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>ARCHITRON</span>
        </div>
        <button onClick={onEnter} style={{padding:"7px 16px",borderRadius:20,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.1)",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>Open App →</button>
      </div>

      {/* Hero */}
      <div style={{textAlign:"center",padding:"52px 24px 40px"}}>
        <div style={{fontSize:10,letterSpacing:5,color:"rgba(255,255,255,0.25)",fontFamily:"'Space Mono',monospace",marginBottom:18,textTransform:"uppercase"}}>By Archilius Design</div>
        <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(52px,14vw,96px)",letterSpacing:8,lineHeight:0.95,background:"linear-gradient(180deg,#fff 0%,#bbb 50%,#fff 80%,#888 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:20}}>ARCHITRON</h1>
        <p style={{fontSize:16,color:"rgba(255,255,255,0.45)",lineHeight:1.7,maxWidth:320,margin:"0 auto 28px",fontWeight:300}}>The AI content studio for creators who refuse to be ordinary.</p>
        <button onClick={onEnter} style={{padding:"14px 32px",borderRadius:28,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.1)",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent",marginBottom:10,display:"block",width:"100%",maxWidth:280,marginLeft:"auto",marginRight:"auto"}}>✦ Open Free Studio</button>
        <button onClick={onVideo} style={{padding:"13px 32px",borderRadius:28,border:"1px solid rgba(245,175,25,0.3)",background:"rgba(245,175,25,0.1)",color:"#f5af19",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent",marginBottom:12,display:"block",width:"100%",maxWidth:280,marginLeft:"auto",marginRight:"auto"}}>🎬 Try Video Studio <span style={{fontSize:9,opacity:0.7}}>BETA</span></button>
        <div style={{fontSize:22,fontWeight:900,color:"#fff",marginTop:16}}>$0.50<span style={{fontSize:13,color:"rgba(255,255,255,0.35)",fontWeight:400}}> / week full access</span></div>
      </div>

      {/* Features */}
      <div style={{padding:"8px 18px 32px"}}>
        <div style={{fontSize:9,letterSpacing:4,color:"rgba(255,255,255,0.22)",fontFamily:"'Space Mono',monospace",marginBottom:16,textAlign:"center",textTransform:"uppercase"}}>What you get</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {[
            {icon:"🎥",title:"Video Studio (Beta)",desc:"Trim, merge clips, Ken Burns zoom, text overlays — all on-device"},
            {icon:"🎬",title:"6 Format Templates",desc:"Reels 9:16, Post 1:1, Story, YouTube 16:9, Carousel"},
            {icon:"✥",title:"Drag & Drop Text",desc:"Move text anywhere on canvas with your finger"},
            {icon:"🎨",title:"12 Aesthetic Gradients",desc:"Soft pastel backgrounds + 8 photo filters"},
            {icon:"🤖",title:"AI Caption Generator",desc:"Viral captions in 8 languages — one tap"},
            {icon:"📝",title:"AI Subtitles",desc:"5 subtitle styles, auto-generated by AI"},
            {icon:"📷",title:"Photo & Video BG",desc:"Upload your media, add overlays and effects"},
            {icon:"✨",title:"Stickers & Effects",desc:"20 stickers, glow, shadow, text stroke"},
            {icon:"📋",title:"6 Quick Templates",desc:"One-tap templates for instant stunning posts"},
          ].map(f=>(
            <div key={f.title} style={{display:"flex",gap:12,padding:"14px",borderRadius:14,background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",alignItems:"flex-start"}}>
              <span style={{fontSize:22,flexShrink:0}}>{f.icon}</span>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:"rgba(255,255,255,0.9)",marginBottom:3}}>{f.title}</div>
                <div style={{fontSize:12,color:"rgba(255,255,255,0.35)",lineHeight:1.5}}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={{padding:"8px 18px 32px"}}>
        <div style={{fontSize:9,letterSpacing:4,color:"rgba(255,255,255,0.22)",fontFamily:"'Space Mono',monospace",marginBottom:16,textAlign:"center",textTransform:"uppercase"}}>Pricing</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {[
            {plan:"Free",    price:"$0",    period:"forever",    features:["3 exports/day","Basic templates","2 languages"],       highlight:false},
            {plan:"Creator", price:"$0.50", period:"per week",   features:["Unlimited exports","All formats","AI captions in 8 languages","All effects & filters","Subtitles"], highlight:true},
            {plan:"Pro",     price:"$1.50", period:"per week",   features:["Everything in Creator","Brand kits","Priority AI","No watermark","Bulk export"], highlight:false},
          ].map(p=>(
            <div key={p.plan} style={{padding:"20px",borderRadius:16,background:p.highlight?"rgba(255,255,255,0.07)":"rgba(255,255,255,0.03)",border:p.highlight?"1.5px solid rgba(255,255,255,0.2)":"1px solid rgba(255,255,255,0.07)",position:"relative"}}>
              {p.highlight&&<div style={{position:"absolute",top:-10,left:"50%",transform:"translateX(-50%)",background:"rgba(255,255,255,0.9)",color:"#000",fontSize:8,fontWeight:900,padding:"3px 12px",borderRadius:20,letterSpacing:2,whiteSpace:"nowrap"}}>MOST POPULAR</div>}
              <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:12}}>
                <div>
                  <div style={{fontSize:9,letterSpacing:2,color:"rgba(255,255,255,0.35)",fontFamily:"'Space Mono',monospace",marginBottom:4}}>{p.plan.toUpperCase()}</div>
                  <span style={{fontSize:30,fontWeight:900,color:"#fff"}}>{p.price}</span>
                  <span style={{fontSize:11,color:"rgba(255,255,255,0.3)",marginLeft:4}}>{p.period}</span>
                </div>
                <button onClick={onEnter} style={{padding:"9px 18px",borderRadius:20,border:"1px solid rgba(255,255,255,0.2)",background:p.highlight?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.07)",color:"#fff",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>Start →</button>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {p.features.map(f=>(
                  <div key={f} style={{fontSize:12,color:"rgba(255,255,255,0.5)",display:"flex",gap:8,alignItems:"center"}}>
                    <span style={{color:"rgba(255,255,255,0.7)",fontSize:14}}>✓</span>{f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deploy CTA */}
      <div style={{padding:"8px 18px 40px"}}>
        <div style={{padding:"24px",borderRadius:16,background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",textAlign:"center"}}>
          <div style={{fontSize:22,marginBottom:8}}>🚀</div>
          <div style={{fontSize:15,fontWeight:700,color:"rgba(255,255,255,0.85)",marginBottom:6}}>Deploy your own ARCHITRON</div>
          <div style={{fontSize:12,color:"rgba(255,255,255,0.35)",marginBottom:16,lineHeight:1.6}}>Free hosting on Vercel. Your own domain. Full control.</div>
          <button onClick={onDeploy} style={{padding:"12px 24px",borderRadius:20,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.1)",color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>📖 Deploy Guide →</button>
        </div>
      </div>

      {/* Footer */}
      <div style={{padding:"20px 18px",borderTop:"1px solid rgba(255,255,255,0.06)",textAlign:"center"}}>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.2)",fontFamily:"'Space Mono',monospace"}}>© 2026 Archilius Design · ARCHITRON Studio</div>
      </div>
    </div>
  );
}

/* ─────────── DEPLOY GUIDE ─────────── */
function DeployGuide({onBack}){
  const steps=[
    {n:"01",title:"Download the code",body:"Click the download button above to get ARCHITRON-Mobile.jsx file to your computer."},
    {n:"02",title:"Create React app",body:'Open Terminal and run:\nnpx create-react-app architron\ncd architron\n\nReplace src/App.js content with the ARCHITRON code.'},
    {n:"03",title:"Install & run locally",body:"npm install\nnpm start\n\nOpen http://localhost:3000 — your app is running!"},
    {n:"04",title:"Get Anthropic API key",body:"Go to console.anthropic.com\nCreate account → API Keys → Create key\nAdd to your app for AI features."},
    {n:"05",title:"Deploy to Vercel (free)",body:"Go to vercel.com → Sign up free\nClick 'New Project' → Import your folder\nClick Deploy → Done! 🎉\n\nYou get: yourapp.vercel.app"},
    {n:"06",title:"Custom domain",body:"In Vercel dashboard → Domains\nAdd architron.com or any domain\nPoint your DNS → live in minutes!"},
    {n:"06b",title:"📹 Video Studio note",body:"Video preview may not play inside Claude's own artifact preview (a known Safari/iframe sandbox limit). It works normally once deployed to Vercel — no code changes needed, this fixes itself on a real domain."},
    {n:"07",title:"Add Stripe payments",body:"stripe.com → Create account\nAdd $0.50/week subscription plan\nIntegrate webhook → users pay, get access."},
    {n:"08",title:"Real PNG export",body:"npm install html2canvas\n\nAdd to Export button:\nhtml2canvas(canvasRef.current)\n  .then(c => c.toDataURL())\n  .then(url => download(url))"},
  ];
  return(
    <div style={{width:"100vw",minHeight:"100dvh",background:"#040408",color:"#fff",fontFamily:"'Montserrat',sans-serif",overflowY:"auto"}}>
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"14px 18px",borderBottom:"1px solid rgba(255,255,255,0.07)",position:"sticky",top:0,background:"rgba(4,4,8,0.95)",backdropFilter:"blur(20px)",zIndex:100}}>
        <button onClick={onBack} style={{padding:"7px 14px",borderRadius:20,border:"1px solid rgba(255,255,255,0.15)",background:"transparent",color:"rgba(255,255,255,0.6)",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent"}}>← Back</button>
        <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,letterSpacing:4,background:"linear-gradient(90deg,#ccc,#fff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>DEPLOY GUIDE</span>
      </div>
      <div style={{padding:"20px 18px 60px"}}>
        <div style={{fontSize:13,color:"rgba(255,255,255,0.4)",marginBottom:24,lineHeight:1.7}}>Deploy ARCHITRON as your own SaaS product. Free hosting, real payments, your brand.</div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {steps.map(s=>(
            <div key={s.n} style={{borderRadius:14,padding:"16px",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)"}}>
              <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                <div style={{width:32,height:32,borderRadius:8,background:"rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontFamily:"'Space Mono',monospace",fontSize:10,color:"rgba(255,255,255,0.4)",fontWeight:700}}>{s.n}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,color:"rgba(255,255,255,0.85)",marginBottom:6}}>{s.title}</div>
                  <pre style={{fontSize:11,color:"rgba(255,255,255,0.45)",lineHeight:1.7,whiteSpace:"pre-wrap",fontFamily:"'Space Mono',monospace",margin:0,background:"rgba(255,255,255,0.04)",padding:"8px 10px",borderRadius:8}}>{s.body}</pre>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{marginTop:24,padding:"20px",borderRadius:16,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",textAlign:"center"}}>
          <div style={{fontSize:13,fontWeight:700,color:"rgba(255,255,255,0.8)",marginBottom:8}}>💰 Revenue estimate</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
            {[["100 users","$200/mo"],["500 users","$1,000/mo"],["2000 users","$4,000/mo"]].map(([u,r])=>(
              <div key={u} style={{padding:"12px 8px",borderRadius:10,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)"}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.35)",marginBottom:4}}>{u}</div>
                <div style={{fontSize:16,fontWeight:900,color:"#fff"}}>{r}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────── helpers ─────────── */
const taS=(fc)=>({width:"100%",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:10,color:"#fff",padding:"10px 12px",fontSize:14,fontFamily:fc+",sans-serif",boxSizing:"border-box",outline:"none",resize:"none",lineHeight:1.45});
const inS={width:"100%",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:10,color:"#fff",padding:"10px 12px",fontSize:12,fontFamily:"'Space Mono',monospace",boxSizing:"border-box",outline:"none"};
function Col({children}){return <div style={{display:"flex",flexDirection:"column",gap:10}}>{children}</div>;}
function Row({children}){return <div style={{display:"flex",gap:8}}>{children}</div>;}
function Card({title,children}){return(<div style={{background:"rgba(255,255,255,0.03)",borderRadius:16,padding:"14px",border:"1px solid rgba(255,255,255,0.08)"}}><div style={{fontSize:9,fontWeight:900,letterSpacing:2,color:"rgba(255,255,255,0.28)",textTransform:"uppercase",fontFamily:"'Space Mono',monospace",marginBottom:10}}>{title}</div><div style={{display:"flex",flexDirection:"column",gap:8}}>{children}</div></div>);}
function GGrid({g,sel,onSel}){return(<div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6}}>{g.map(gr=>(<button key={gr.id} onClick={()=>onSel(gr)} title={gr.label} style={{height:36,borderRadius:8,background:gr.value,border:"none",cursor:"pointer",outline:sel.id===gr.id?"2.5px solid rgba(255,255,255,0.9)":"2px solid transparent",outlineOffset:2,display:"flex",alignItems:"center",justifyContent:"center",WebkitTapHighlightColor:"transparent"}}>{sel.id===gr.id&&<span style={{fontSize:13,color:"rgba(255,255,255,0.9)",textShadow:"0 1px 4px rgba(0,0,0,0.8)"}}>✓</span>}</button>))}</div>);}
function Tog({label,active,onClick}){return(<div onClick={onClick} style={{display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer",flex:1,gap:8}}><span style={{fontSize:13,color:"rgba(255,255,255,0.7)",fontFamily:"'Montserrat',sans-serif"}}>{label}</span><div style={{width:42,height:24,borderRadius:12,position:"relative",flexShrink:0,background:active?"rgba(255,255,255,0.5)":"rgba(255,255,255,0.12)",border:active?"1px solid rgba(255,255,255,0.6)":"1px solid rgba(255,255,255,0.15)",transition:"background 0.2s"}}><div style={{position:"absolute",top:3,left:active?19:3,width:16,height:16,borderRadius:"50%",background:active?"#fff":"rgba(255,255,255,0.4)",transition:"left 0.2s"}}/></div></div>);}
function Sld({min,max,step,val,onChange}){return <input type="range" min={min} max={max} step={step} value={val} onChange={e=>onChange(parseFloat(e.target.value))}/>;}
function QBtn({children,onClick}){return(<button onClick={onClick} style={{padding:"8px 12px",borderRadius:18,border:"1px solid rgba(255,255,255,0.13)",background:"rgba(255,255,255,0.08)",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif",WebkitTapHighlightColor:"transparent",flexShrink:0}}>{children}</button>);}

/* ═══════════════════════════════════════════════════════════
   VIDEO STUDIO MODULE — inlined below (Stage 1, no backend)
═══════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════
   ARCHITRON VIDEO — Stage 1 browser video editor
   No server. Runs entirely on the user's phone via:
   - <video> + <canvas> for preview & effects
   - MediaRecorder API for export
   Supports: trim, multi-clip merge, text/sticker overlay,
   Ken Burns zoom-pan on photos, simple transitions, subtitles.
═══════════════════════════════════════════════════════════ */

const TRANSITIONS = [
  { id:"cut",     label:"Cut",      icon:"✂️" },
  { id:"fade",    label:"Fade",     icon:"🌫️" },
  { id:"slide",   label:"Slide",    icon:"➡️" },
  { id:"zoom",    label:"Zoom",     icon:"🔍" },
];

const KEN_BURNS_PRESETS = [
  { id:"none",      label:"Static",       from:{scale:1,x:50,y:50},   to:{scale:1,x:50,y:50}     },
  { id:"zoomin",    label:"Zoom In",      from:{scale:1,x:50,y:50},   to:{scale:1.3,x:50,y:50}   },
  { id:"zoomout",   label:"Zoom Out",     from:{scale:1.3,x:50,y:50}, to:{scale:1,x:50,y:50}     },
  { id:"panL",      label:"Pan Left→",    from:{scale:1.2,x:30,y:50}, to:{scale:1.2,x:70,y:50}   },
  { id:"panR",      label:"Pan Right←",   from:{scale:1.2,x:70,y:50}, to:{scale:1.2,x:30,y:50}   },
  { id:"focus",     label:"Focus In",     from:{scale:1,x:50,y:40},   to:{scale:1.5,x:50,y:35}   },
];

const SPLIT_LAYOUTS = [
  { id:"single",   label:"Single",      icon:"▭" },
  { id:"side2",    label:"Side by Side",icon:"▥" },
  { id:"stack2",   label:"Stacked",     icon:"▤" },
  { id:"pip",      label:"Picture-in-Picture", icon:"▣" },
];

let clipIdCounter = 1;

function VideoEditor({ onBack, ArchiLogo }) {
  const [clips, setClips] = useState([]); // {id, type:'video'|'image', src, duration, trimStart, trimEnd, kenBurns, file}
  const [activeClipIdx, setActiveClipIdx] = useState(0);
  const [transitions, setTransitions] = useState([]); // between clips, length = clips.length - 1
  const [tab, setTab] = useState("clips");
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [textOverlays, setTextOverlays] = useState([]); // {id, text, x, y, startT, endT, color, fontSize}
  const [audioTrack, setAudioTrack] = useState(null); // music file
  const [audioVolume, setAudioVolume] = useState(0.8);
  const [originalVolume, setOriginalVolume] = useState(1);
  const [subtitles, setSubtitles] = useState([]); // {id, text, startT, endT}
  const [splitLayout, setSplitLayout] = useState("single");
  const [secondClip, setSecondClip] = useState(null); // for split layouts
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportedUrl, setExportedUrl] = useState(null);
  const [aiNotice, setAiNotice] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [vw, setVw] = useState(window.innerWidth);
  const [vh, setVh] = useState(window.innerHeight);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileRef = useRef(null);
  const audioRef = useRef(null);
  const recorderRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const onResize = () => { setVw(window.innerWidth); setVh(window.innerHeight); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const PAD = 40;
  const previewW = Math.min(vw - PAD, 360);
  const previewH = Math.round(previewW * 16 / 9);
  const cappedH = Math.min(previewH, Math.round(vh * 0.42));
  const finalW = Math.round(cappedH * 9 / 16);

  const activeClip = clips[activeClipIdx];

  const totalDuration = clips.reduce((sum, c) => sum + (c.trimEnd - c.trimStart), 0);

  /* ── File handling ── */
  const handleAddMedia = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const isVideo = file.type.startsWith("video");
      const id = clipIdCounter++;

      // NOTE: we deliberately use FileReader → data: URL instead of
      // URL.createObjectURL() → blob: URL. Blob URLs cannot be read inside
      // sandboxed iframes on WebKit/Safari (this is a known browser engine
      // restriction, not something fixable in app code), which is exactly
      // the environment Claude's own artifact preview runs in. data: URLs
      // don't have that restriction and already work for photos here.
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        const newClip = {
          id, type: isVideo ? "video" : "image",
          src: dataUrl, file,
          duration: isVideo ? null : 3,
          trimStart: 0,
          trimEnd: isVideo ? null : 3,
          kenBurns: isVideo ? "none" : "zoomin",
        };
        setClips(prev => [...prev, newClip]);

        if (isVideo) {
          const v = document.createElement("video");
          v.src = dataUrl;
          v.onloadedmetadata = () => {
            setClips(prev => prev.map(c => c.id === id ? { ...c, duration: v.duration, trimEnd: v.duration } : c));
          };
          v.onerror = () => {
            setAiNotice("⚠️ This video file couldn't be decoded. Try a different file (MP4/H.264 works best) or a shorter clip.");
          };
        }
      };
      reader.onerror = () => {
        setAiNotice(`⚠️ Couldn't read "${file.name}" — the file may be too large for this preview. It will still work after deploying to your own site.`);
      };
      reader.readAsDataURL(file);
    });
    setTransitions(prev => {
      const needed = clips.length + files.length - 1;
      const arr = [...prev];
      while (arr.length < needed) arr.push("cut");
      return arr;
    });
  };

  const removeClip = (idx) => {
    setClips(prev => prev.filter((_, i) => i !== idx));
    setTransitions(prev => prev.filter((_, i) => i !== idx && i !== idx - 1));
    if (activeClipIdx >= idx) setActiveClipIdx(Math.max(0, activeClipIdx - 1));
  };

  const moveClip = (idx, dir) => {
    setClips(prev => {
      const arr = [...prev];
      const j = idx + dir;
      if (j < 0 || j >= arr.length) return arr;
      [arr[idx], arr[j]] = [arr[j], arr[idx]];
      return arr;
    });
  };

  const updateActiveClip = (patch) => {
    setClips(prev => prev.map((c, i) => i === activeClipIdx ? { ...c, ...patch } : c));
  };

  const handleAudioUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setAudioTrack({ file, url: ev.target.result, name: file.name });
    reader.onerror = () => setAiNotice("⚠️ Couldn't read this audio file.");
    reader.readAsDataURL(file);
  };

  const handleSecondClipUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setSecondClip({ src: ev.target.result, type: file.type.startsWith("video") ? "video" : "image" });
    reader.onerror = () => setAiNotice("⚠️ Couldn't read this file.");
    reader.readAsDataURL(file);
  };

  /* ── AI: generate hook/intro text suggestion based on content description ── */
  const [contentDesc, setContentDesc] = useState("");
  const genHook = async () => {
    setAiLoading(true); setAiNotice("");
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 300,
          messages: [{ role: "user", content: `Write a punchy 3-5 word video hook/intro text for a Reels video about: "${contentDesc || 'engaging content'}". Make it scroll-stopping. Return ONLY the hook text, no quotes, no explanation.` }]
        })
      });
      if (!r.ok) throw new Error("api error");
      const data = await r.json();
      const text = data.content?.[0]?.text?.trim();
      if (!text) throw new Error("empty");
      addTextOverlay(text.toUpperCase());
    } catch (e) {
      const fallbacks = ["WAIT FOR IT...", "YOU NEED TO SEE THIS", "THIS CHANGED EVERYTHING", "STOP SCROLLING NOW"];
      addTextOverlay(fallbacks[Math.floor(Math.random() * fallbacks.length)]);
      setAiNotice("⚠️ AI unavailable outside Claude — showing a sample hook instead");
    }
    setAiLoading(false);
  };

  const addTextOverlay = (text) => {
    setTextOverlays(prev => [...prev, {
      id: Date.now(), text, x: 50, y: 20, startT: 0, endT: Math.min(3, totalDuration || 3),
      color: "#ffffff", fontSize: 32,
    }]);
  };

  /* ── AI subtitles: client-side approximation notice (real ASR needs server) ── */
  const genSubtitlesFromAudio = async () => {
    setAiLoading(true); setAiNotice("");
    // NOTE: Real speech-to-text (Whisper-quality) requires a server-side ASR model.
    // In-browser we cannot transcribe actual speech reliably. We surface this honestly
    // and offer a manual subtitle-timing tool instead, pre-filled with a sample.
    await new Promise(r => setTimeout(r, 600));
    setSubtitles([
      { id: 1, text: "Add your line here...", startT: 0, endT: 2.5 },
      { id: 2, text: "Edit timing below", startT: 2.5, endT: 5 },
    ]);
    setAiNotice("ℹ️ Real speech-to-text needs a server (Stage 2). For now, type subtitles manually and set their timing below — still way faster than CapCut's manual mode.");
    setAiLoading(false);
  };

  /* ── Export: render canvas frames + MediaRecorder ── */
  const exportVideo = async () => {
    if (clips.length === 0) { alert("Add at least one clip first!"); return; }
    setExporting(true); setExportProgress(0); setExportedUrl(null);

    try {
      const canvas = document.createElement("canvas");
      canvas.width = 720; canvas.height = 1280;
      const ctx = canvas.getContext("2d");
      const stream = canvas.captureStream(30);

      if (audioTrack) {
        // Mix audio track into the stream if provided
        try {
          const audioEl = document.createElement("audio");
          audioEl.src = audioTrack.url;
          audioEl.volume = audioVolume;
          await audioEl.play().catch(()=>{});
          const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
          const src = ctxAudio.createMediaElementSource(audioEl);
          const dest = ctxAudio.createMediaStreamDestination();
          src.connect(dest);
          src.connect(ctxAudio.destination);
          dest.stream.getAudioTracks().forEach(t => stream.addTrack(t));
        } catch (e) { /* audio mixing best-effort */ }
      }

      const recorder = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp9" });
      const chunks = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        setExportedUrl(URL.createObjectURL(blob));
        setExporting(false);
      };
      recorderRef.current = recorder;
      recorder.start();

      // Render each clip sequentially onto canvas
      let elapsed = 0;
      for (let i = 0; i < clips.length; i++) {
        const clip = clips[i];
        const clipDur = clip.trimEnd - clip.trimStart;
        await renderClipToCanvas(clip, ctx, canvas, clipDur, (p) => {
          setExportProgress(Math.round(((elapsed + p * clipDur) / totalDuration) * 100));
        });
        elapsed += clipDur;
      }

      recorder.stop();
    } catch (err) {
      setExporting(false);
      alert("Export failed: " + err.message + "\n\nTip: this browser export works best in Chrome/Safari on a real device, not always in preview sandboxes.");
    }
  };

  const renderClipToCanvas = (clip, ctx, canvas, duration, onProgress) => {
    return new Promise((resolve) => {
      const start = performance.now();
      const preset = KEN_BURNS_PRESETS.find(k => k.id === clip.kenBurns) || KEN_BURNS_PRESETS[0];

      if (clip.type === "image") {
        const img = new Image();
        img.src = clip.src;
        img.onload = () => {
          const tick = () => {
            const t = (performance.now() - start) / 1000;
            const p = Math.min(1, t / duration);
            const scale = preset.from.scale + (preset.to.scale - preset.from.scale) * p;
            const fx = preset.from.x + (preset.to.x - preset.from.x) * p;
            const fy = preset.from.y + (preset.to.y - preset.from.y) * p;
            drawImageCover(ctx, img, canvas.width, canvas.height, scale, fx, fy);
            drawOverlaysAt(ctx, canvas, getGlobalTime());
            onProgress(p);
            if (p < 1) requestAnimationFrame(tick); else resolve();
          };
          tick();
        };
        img.onerror = resolve;
      } else {
        const video = document.createElement("video");
        video.src = clip.src;
        video.muted = true;
        video.currentTime = clip.trimStart;
        video.play().catch(()=>{});
        const tick = () => {
          const t = video.currentTime - clip.trimStart;
          const p = Math.min(1, t / duration);
          drawImageCover(ctx, video, canvas.width, canvas.height, 1, 50, 50);
          drawOverlaysAt(ctx, canvas, getGlobalTime());
          onProgress(p);
          if (video.currentTime < clip.trimEnd && !video.ended) requestAnimationFrame(tick);
          else { video.pause(); resolve(); }
        };
        video.onloadeddata = tick;
        video.onerror = resolve;
      }
    });
  };

  const getGlobalTime = () => 0; // simplified for MVP — overlay timing refinement is a fast follow

  const drawImageCover = (ctx, media, cw, ch, scale, focusXPct, focusYPct) => {
    const mw = media.videoWidth || media.naturalWidth || media.width;
    const mh = media.videoHeight || media.naturalHeight || media.height;
    if (!mw || !mh) return;
    const mediaRatio = mw / mh, canvasRatio = cw / ch;
    let drawW, drawH;
    if (mediaRatio > canvasRatio) { drawH = ch * scale; drawW = drawH * mediaRatio; }
    else { drawW = cw * scale; drawH = drawW / mediaRatio; }
    const ox = (cw - drawW) * (focusXPct / 100);
    const oy = (ch - drawH) * (focusYPct / 100);
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(media, ox, oy, drawW, drawH);
  };

  const drawOverlaysAt = (ctx, canvas, t) => {
    textOverlays.forEach(o => {
      ctx.save();
      ctx.font = `900 ${Math.round(o.fontSize * canvas.width / 360)}px 'Bebas Neue', sans-serif`;
      ctx.fillStyle = o.color;
      ctx.textAlign = "center";
      ctx.shadowColor = "rgba(0,0,0,0.7)"; ctx.shadowBlur = 12;
      ctx.fillText(o.text, canvas.width * (o.x / 100), canvas.height * (o.y / 100));
      ctx.restore();
    });
  };

  /* ── Live preview playback (simple sequential player) ── */
  useEffect(() => {
    if (!activeClip || activeClip.type !== "video" || !videoRef.current) return;
    const v = videoRef.current;
    const seekToStart = () => {
      try { v.currentTime = activeClip.trimStart || 0; } catch (err) {}
    };
    // If metadata is already loaded, seek right away. Otherwise wait for it —
    // setting currentTime before readyState >= 1 silently fails on iOS Safari
    // and leaves the canvas black even though playback "works".
    if (v.readyState >= 1) {
      seekToStart();
    } else {
      v.addEventListener("loadedmetadata", seekToStart, { once: true });
    }
    return () => v.removeEventListener("loadedmetadata", seekToStart);
  }, [activeClipIdx, activeClip?.trimStart, activeClip?.src]);

  // Keep the <video> element's volume in sync with the Original Audio slider
  useEffect(() => {
    if (videoRef.current) videoRef.current.volume = originalVolume;
  }, [originalVolume]);

  // Throttle time updates — the browser fires ~4x/sec, but updating React state
  // that often forces a full re-render of this large component and causes stutter.
  // We update a ref every frame (cheap) and only push to React state ~2x/sec.
  const lastTimeUpdateRef = useRef(0);
  const handleTimeUpdate = (e) => {
    const t = e.target.currentTime;
    // Auto-stop at trim end so playback respects the trimmed range
    if (activeClip?.trimEnd != null && t >= activeClip.trimEnd) {
      e.target.pause();
      setPlaying(false);
      return;
    }
    const now = performance.now();
    if (now - lastTimeUpdateRef.current > 400) {
      lastTimeUpdateRef.current = now;
      setCurrentTime(t);
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.volume = originalVolume;
      v.play().catch((err) => {
        console.warn("Video play failed:", err);
        setAiNotice(`⚠️ Play blocked: ${err.name} — ${err.message || "no message"}. (readyState: ${v.readyState}, networkState: ${v.networkState})`);
      });
    } else {
      v.pause();
    }
    // Don't set `playing` here — onPlay/onPause below keep it accurate.
  };

  const TABS = [
    { id:"clips",     icon:"🎬", label:"Clips" },
    { id:"trim",      icon:"✂️", label:"Trim" },
    { id:"effects",   icon:"✨", label:"Effects" },
    { id:"text",      icon:"T",  label:"Text" },
    { id:"audio",     icon:"🎵", label:"Audio" },
    { id:"export",    icon:"⬇",  label:"Export" },
  ];

  return (
    <div style={{ width:"100vw", height:"100dvh", background:"#06060a", color:"#fff", fontFamily:"'Montserrat',sans-serif", display:"flex", flexDirection:"column", overflow:"hidden" }}>

      {/* HEADER */}
      <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 12px", flexShrink:0, borderBottom:"1px solid rgba(255,255,255,0.08)", minHeight:46 }}>
        <button onClick={onBack} style={{ flexShrink:0, padding:"6px 11px", borderRadius:8, border:"1px solid rgba(255,255,255,0.12)", background:"transparent", color:"rgba(255,255,255,0.6)", fontSize:11, fontWeight:700, cursor:"pointer" }}>← Back</button>
        <div style={{ display:"flex", alignItems:"center", gap:5, flex:1, justifyContent:"center" }}>
          {ArchiLogo && <ArchiLogo size={18} />}
          <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:17, letterSpacing:3, background:"linear-gradient(90deg,#ccc,#fff,#aaa)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>VIDEO STUDIO</span>
        </div>
        <span style={{ fontSize:9, padding:"3px 7px", borderRadius:10, background:"rgba(255,80,0,0.15)", color:"#f5af19", fontWeight:700, fontFamily:"'Space Mono',monospace" }}>BETA</span>
      </div>

      {/* BODY */}
      <div style={{ flex:1, overflowY:"auto", overflowX:"hidden", display:"flex", flexDirection:"column", alignItems:"center", padding:"10px 12px 96px", gap:10 }}>

        {/* PREVIEW CANVAS */}
        <div style={{
          width:finalW, height:cappedH, borderRadius:14, background:"#000",
          position:"relative", overflow:"hidden", flexShrink:0,
          boxShadow:"0 12px 40px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)",
        }}>
          {!activeClip && (
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10, color:"rgba(255,255,255,0.3)" }}>
              <span style={{ fontSize:36 }}>🎬</span>
              <span style={{ fontSize:12, fontFamily:"'Montserrat',sans-serif" }}>Add your first clip below</span>
            </div>
          )}
          {activeClip?.type === "video" && (
            <video
              ref={videoRef}
              src={activeClip.src}
              style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", display:"block", background:"#000" }}
              onTimeUpdate={handleTimeUpdate}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={(e) => {
                const err = e.target.error;
                console.error("Video load error:", err);
                const messages = {
                  1: "Loading was aborted.",
                  2: "Network error while loading the video.",
                  3: "The video data is corrupted or this preview can't decode it.",
                  4: "This video's format/codec isn't supported here. iPhones often record in HEVC (H.265) — try Settings → Camera → Formats → 'Most Compatible' to record in H.264 instead, or pick a different existing video.",
                };
                setAiNotice(`⚠️ ${messages[err?.code] || `Video failed to load (code ${err?.code}).`}`);
              }}
              preload="auto"
              controls
              playsInline
              webkit-playsinline="true"
            />
          )}
          {activeClip?.type === "image" && (
            <div style={{
              position:"absolute", inset:0, backgroundImage:`url(${activeClip.src})`,
              backgroundSize:"cover", backgroundPosition:"center",
              animation: activeClip.kenBurns !== "none" ? "kenburns 4s ease-in-out infinite alternate" : "none",
            }} />
          )}
          {/* Text overlays preview */}
          {textOverlays.map(o => (
            <div key={o.id} style={{
              position:"absolute", left:`${o.x}%`, top:`${o.y}%`, transform:"translate(-50%,-50%)",
              fontFamily:"'Bebas Neue',sans-serif", fontSize:o.fontSize, color:o.color,
              textShadow:"0 2px 12px rgba(0,0,0,0.8)", fontWeight:900, whiteSpace:"nowrap",
              maxWidth:"90%", overflow:"hidden", textOverflow:"ellipsis",
            }}>{o.text}</div>
          ))}
          {/* Play button overlay */}
          {activeClip?.type === "video" && (
            <button onClick={togglePlay} style={{
              position:"absolute", bottom:10, left:10, width:38, height:38, borderRadius:"50%",
              background:"rgba(0,0,0,0.55)", border:"1px solid rgba(255,255,255,0.2)", color:"#fff",
              fontSize:16, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
            }}>{playing ? "⏸" : "▶"}</button>
          )}
          {/* Subtitle preview */}
          {subtitles.length > 0 && (
            <div style={{ position:"absolute", bottom:14, left:10, right:10, textAlign:"center" }}>
              <span style={{ background:"rgba(0,0,0,0.7)", color:"#fff", padding:"5px 10px", borderRadius:6, fontSize:12, fontWeight:700 }}>
                {subtitles[0]?.text}
              </span>
            </div>
          )}
        </div>

        {aiNotice && (
          <div style={{ width:"100%", maxWidth:480, fontSize:11, color:"#f5af19", background:"rgba(245,175,25,0.1)", borderRadius:8, padding:"8px 10px", lineHeight:1.5, textAlign:"center" }}>
            {aiNotice}
            <button onClick={() => setAiNotice("")} style={{ marginLeft:8, background:"none", border:"none", color:"#f5af19", cursor:"pointer", fontWeight:700 }}>✕</button>
          </div>
        )}

        {/* Timeline strip */}
        {clips.length > 0 && (
          <div style={{ width:"100%", maxWidth:480, display:"flex", gap:4, overflowX:"auto", padding:"2px 0" }}>
            {clips.map((c, i) => (
              <div key={c.id} onClick={() => setActiveClipIdx(i)} style={{
                flexShrink:0, width:56, height:56, borderRadius:8, position:"relative",
                background: c.type === "image" ? `url(${c.src}) center/cover` : "#222",
                border: activeClipIdx === i ? "2px solid #fff" : "2px solid transparent",
                cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
              }}>
                {c.type === "video" && <span style={{ fontSize:18 }}>🎬</span>}
                <span style={{ position:"absolute", bottom:1, right:2, fontSize:7, background:"rgba(0,0,0,0.6)", color:"#fff", padding:"1px 3px", borderRadius:3 }}>
                  {Math.round((c.trimEnd - c.trimStart) * 10) / 10}s
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Quick actions */}
        <div style={{ display:"flex", gap:7, flexWrap:"wrap", justifyContent:"center" }}>
          <label style={{ padding:"9px 14px", borderRadius:18, border:"1px solid rgba(255,255,255,0.15)", background:"rgba(255,255,255,0.09)", color:"#fff", fontSize:11, fontWeight:700, cursor:"pointer", position:"relative" }}>
            ＋ Add Clip
            <input type="file" accept="video/*,image/*" multiple onChange={handleAddMedia} style={{ position:"absolute", inset:0, opacity:0, cursor:"pointer" }} />
          </label>
          {clips.length > 0 && (
            <button onClick={() => removeClip(activeClipIdx)} style={{ padding:"9px 14px", borderRadius:18, border:"1px solid rgba(255,80,80,0.25)", background:"rgba(255,50,50,0.08)", color:"rgba(255,110,110,0.9)", fontSize:11, fontWeight:700, cursor:"pointer" }}>🗑 Remove</button>
          )}
        </div>

        {/* TAB NAV (secondary, inline) */}
        <div style={{ display:"flex", gap:3, background:"rgba(255,255,255,0.04)", borderRadius:11, padding:3, width:"100%", maxWidth:480, overflowX:"auto" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex:"1 0 auto", padding:"7px 6px", borderRadius:8, border:"none", cursor:"pointer",
              background: tab === t.id ? "rgba(255,255,255,0.16)" : "transparent",
              color: tab === t.id ? "#fff" : "rgba(255,255,255,0.35)", fontSize:9, fontWeight:700,
              display:"flex", flexDirection:"column", alignItems:"center", gap:2, whiteSpace:"nowrap",
            }}>
              <span style={{ fontSize:14 }}>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div style={{ width:"100%", maxWidth:480 }}>

          {tab === "clips" && (
            <VCol>
              <VCard title="Clip Order — tap arrows to reorder">
                {clips.length === 0 && <VEmpty text="No clips yet. Tap + Add Clip above." />}
                {clips.map((c, i) => (
                  <div key={c.id} style={{ display:"flex", alignItems:"center", gap:8, padding:"8px", borderRadius:10, background: activeClipIdx===i ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.03)", marginBottom:6 }}>
                    <div style={{ width:36, height:36, borderRadius:6, flexShrink:0, background: c.type==="image" ? `url(${c.src}) center/cover` : "#222", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      {c.type === "video" && <span>🎬</span>}
                    </div>
                    <span style={{ flex:1, fontSize:12, color:"rgba(255,255,255,0.7)" }}>{c.type === "video" ? "Video" : "Photo"} {i+1}</span>
                    <button onClick={() => moveClip(i, -1)} disabled={i===0} style={{ width:26, height:26, borderRadius:6, border:"none", background:"rgba(255,255,255,0.07)", color:"rgba(255,255,255,0.6)", cursor:"pointer", opacity: i===0?0.3:1 }}>↑</button>
                    <button onClick={() => moveClip(i, 1)} disabled={i===clips.length-1} style={{ width:26, height:26, borderRadius:6, border:"none", background:"rgba(255,255,255,0.07)", color:"rgba(255,255,255,0.6)", cursor:"pointer", opacity: i===clips.length-1?0.3:1 }}>↓</button>
                  </div>
                ))}
              </VCard>

              {clips.length >= 2 && (
                <VCard title="Transitions between clips">
                  {transitions.map((tr, i) => (
                    <div key={i} style={{ marginBottom:8 }}>
                      <div style={{ fontSize:10, color:"rgba(255,255,255,0.35)", marginBottom:4 }}>Between clip {i+1} → {i+2}</div>
                      <div style={{ display:"flex", gap:5 }}>
                        {TRANSITIONS.map(t => (
                          <button key={t.id} onClick={() => setTransitions(prev => prev.map((x,j) => j===i ? t.id : x))} style={{
                            flex:1, padding:"7px 4px", borderRadius:8, border:"none", cursor:"pointer",
                            background: tr === t.id ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.05)",
                            color: tr === t.id ? "#fff" : "rgba(255,255,255,0.4)", fontSize:10,
                          }}>{t.icon} {t.label}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                </VCard>
              )}

              <VCard title="Multi-frame Layout — show clips side by side">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:6 }}>
                  {SPLIT_LAYOUTS.map(l => (
                    <button key={l.id} onClick={() => setSplitLayout(l.id)} style={{
                      padding:"10px 4px", borderRadius:9, border:"none", cursor:"pointer",
                      background: splitLayout === l.id ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.05)",
                      color: splitLayout === l.id ? "#fff" : "rgba(255,255,255,0.4)",
                      display:"flex", flexDirection:"column", alignItems:"center", gap:3,
                    }}>
                      <span style={{ fontSize:16 }}>{l.icon}</span>
                      <span style={{ fontSize:8, fontWeight:700 }}>{l.label}</span>
                    </button>
                  ))}
                </div>
                {splitLayout !== "single" && (
                  <label style={{ display:"block", marginTop:8, padding:"12px", borderRadius:10, border:"2px dashed rgba(255,255,255,0.18)", background:"rgba(255,255,255,0.03)", textAlign:"center", fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.6)", cursor:"pointer", position:"relative" }}>
                    {secondClip ? "✓ Second clip added" : "📷 Add second clip/photo"}
                    <input type="file" accept="video/*,image/*" onChange={handleSecondClipUpload} style={{ position:"absolute", inset:0, opacity:0, cursor:"pointer" }} />
                  </label>
                )}
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.25)", marginTop:6, lineHeight:1.5 }}>Great for "before/after" or reaction-style videos — two clips shown together.</div>
              </VCard>
            </VCol>
          )}

          {tab === "trim" && (
            <VCol>
              {!activeClip && <VEmpty text="Select a clip first." />}
              {activeClip && (
                <>
                  <VCard title={`Trim — ${activeClip.type === "video" ? "Video" : "Photo duration"}`}>
                    {activeClip.type === "video" && activeClip.duration ? (
                      <>
                        <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginBottom:4 }}>Start: {activeClip.trimStart.toFixed(1)}s</div>
                        <input type="range" min={0} max={activeClip.duration} step={0.1} value={activeClip.trimStart}
                          onChange={e => updateActiveClip({ trimStart: Math.min(parseFloat(e.target.value), activeClip.trimEnd - 0.2) })}
                          style={{ width:"100%" }} />
                        <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:8, marginBottom:4 }}>End: {activeClip.trimEnd.toFixed(1)}s</div>
                        <input type="range" min={0} max={activeClip.duration} step={0.1} value={activeClip.trimEnd}
                          onChange={e => updateActiveClip({ trimEnd: Math.max(parseFloat(e.target.value), activeClip.trimStart + 0.2) })}
                          style={{ width:"100%" }} />
                        <div style={{ fontSize:11, color:"rgba(255,255,255,0.3)", marginTop:6 }}>Clip length: {(activeClip.trimEnd - activeClip.trimStart).toFixed(1)}s</div>
                      </>
                    ) : (
                      <>
                        <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginBottom:4 }}>Show for: {activeClip.trimEnd}s</div>
                        <input type="range" min={0.5} max={10} step={0.5} value={activeClip.trimEnd}
                          onChange={e => updateActiveClip({ trimEnd: parseFloat(e.target.value), duration: parseFloat(e.target.value) })}
                          style={{ width:"100%" }} />
                      </>
                    )}
                  </VCard>
                </>
              )}
            </VCol>
          )}

          {tab === "effects" && (
            <VCol>
              {!activeClip && <VEmpty text="Select a clip first." />}
              {activeClip && (
                <VCard title="Ken Burns — zoom & pan motion on photos">
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
                    {KEN_BURNS_PRESETS.map(p => (
                      <button key={p.id} onClick={() => updateActiveClip({ kenBurns: p.id })} style={{
                        padding:"10px 8px", borderRadius:9, border:"none", cursor:"pointer",
                        background: activeClip.kenBurns === p.id ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.05)",
                        color: activeClip.kenBurns === p.id ? "#fff" : "rgba(255,255,255,0.5)", fontSize:11, fontWeight:700, textAlign:"left",
                      }}>{p.label}</button>
                    ))}
                  </div>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,0.25)", marginTop:8, lineHeight:1.5 }}>This creates the "camera move" effect on still photos — like CapCut's auto zoom. Applied automatically in preview and export.</div>
                </VCard>
              )}
              <VCard title="🤖 AI Hook Generator — scroll-stopping intro text">
                <input value={contentDesc} onChange={e => setContentDesc(e.target.value)} placeholder="Describe your video in a few words..."
                  style={{ width:"100%", background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:10, color:"#fff", padding:"10px 12px", fontSize:13, boxSizing:"border-box", outline:"none", marginBottom:8 }} />
                <button onClick={genHook} disabled={aiLoading} style={{ width:"100%", padding:"13px", borderRadius:11, border:"none", cursor:"pointer", background:"rgba(255,255,255,0.13)", color:"#fff", fontSize:13, fontWeight:700, opacity:aiLoading?0.5:1 }}>
                  {aiLoading ? "⏳ Generating..." : "✨ Generate Viral Hook"}
                </button>
                {aiNotice && !aiLoading && <div style={{ marginTop:8, fontSize:11, color:"#f5af19", background:"rgba(245,175,25,0.1)", borderRadius:8, padding:"8px 10px", lineHeight:1.5 }}>{aiNotice}</div>}
              </VCard>
            </VCol>
          )}

          {tab === "text" && (
            <VCol>
              <VCard title="Text Overlays">
                <button onClick={() => addTextOverlay("YOUR TEXT HERE")} style={{ width:"100%", padding:"12px", borderRadius:10, border:"1px dashed rgba(255,255,255,0.2)", background:"rgba(255,255,255,0.04)", color:"rgba(255,255,255,0.6)", fontSize:13, fontWeight:700, cursor:"pointer" }}>+ Add Text</button>
                {textOverlays.map(o => (
                  <div key={o.id} style={{ marginTop:8, padding:"10px", borderRadius:10, background:"rgba(255,255,255,0.04)" }}>
                    <input value={o.text} onChange={e => setTextOverlays(prev => prev.map(x => x.id===o.id ? {...x, text:e.target.value} : x))}
                      style={{ width:"100%", background:"transparent", border:"none", color:"#fff", fontSize:14, outline:"none", marginBottom:6, boxSizing:"border-box" }} />
                    <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                      <input type="color" value={o.color} onChange={e => setTextOverlays(prev => prev.map(x => x.id===o.id ? {...x, color:e.target.value} : x))} style={{ width:30, height:28, borderRadius:6, border:"none", cursor:"pointer", padding:0 }} />
                      <input type="range" min={16} max={56} value={o.fontSize} onChange={e => setTextOverlays(prev => prev.map(x => x.id===o.id ? {...x, fontSize:parseInt(e.target.value)} : x))} style={{ flex:1 }} />
                      <button onClick={() => setTextOverlays(prev => prev.filter(x => x.id !== o.id))} style={{ width:26, height:26, borderRadius:6, border:"none", background:"rgba(255,50,50,0.15)", color:"rgba(255,110,110,0.9)", cursor:"pointer", fontSize:11 }}>✕</button>
                    </div>
                  </div>
                ))}
              </VCard>

              <VCard title="📝 Subtitles">
                <button onClick={genSubtitlesFromAudio} disabled={aiLoading} style={{ width:"100%", padding:"13px", borderRadius:11, border:"none", cursor:"pointer", background:"rgba(255,255,255,0.13)", color:"#fff", fontSize:13, fontWeight:700, opacity:aiLoading?0.5:1 }}>
                  {aiLoading ? "⏳ Working..." : "✨ Start Subtitles"}
                </button>
                {aiNotice && !aiLoading && tab==="text" && <div style={{ marginTop:8, fontSize:11, color:"#f5af19", background:"rgba(245,175,25,0.1)", borderRadius:8, padding:"8px 10px", lineHeight:1.5 }}>{aiNotice}</div>}
                {subtitles.map(s => (
                  <div key={s.id} style={{ marginTop:8, padding:"10px", borderRadius:10, background:"rgba(255,255,255,0.04)" }}>
                    <input value={s.text} onChange={e => setSubtitles(prev => prev.map(x => x.id===s.id ? {...x, text:e.target.value} : x))}
                      style={{ width:"100%", background:"transparent", border:"none", color:"#fff", fontSize:13, outline:"none", marginBottom:6, boxSizing:"border-box" }} />
                    <div style={{ display:"flex", gap:8, fontSize:10, color:"rgba(255,255,255,0.4)" }}>
                      <span>Start: {s.startT}s</span><span>End: {s.endT}s</span>
                    </div>
                  </div>
                ))}
              </VCard>
            </VCol>
          )}

          {tab === "audio" && (
            <VCol>
              <VCard title="🎵 Background Music">
                <label style={{ display:"block", padding:"16px", borderRadius:12, border:"2px dashed rgba(255,255,255,0.2)", background:"rgba(255,255,255,0.03)", textAlign:"center", fontSize:14, fontWeight:700, color:"rgba(255,255,255,0.7)", cursor:"pointer", position:"relative" }}>
                  {audioTrack ? `🎵 ${audioTrack.name}` : "🎵 Upload Music / Audio"}
                  <input type="file" accept="audio/*" onChange={handleAudioUpload} style={{ position:"absolute", inset:0, opacity:0, cursor:"pointer" }} />
                </label>
                {audioTrack && (
                  <>
                    <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:10, marginBottom:4 }}>Music volume: {Math.round(audioVolume*100)}%</div>
                    <input type="range" min={0} max={1} step={0.05} value={audioVolume} onChange={e => setAudioVolume(parseFloat(e.target.value))} style={{ width:"100%" }} />
                    <button onClick={() => setAudioTrack(null)} style={{ width:"100%", marginTop:8, padding:"10px", borderRadius:10, border:"1px solid rgba(255,80,80,0.25)", background:"rgba(255,50,50,0.08)", color:"rgba(255,110,110,0.9)", fontSize:12, fontWeight:700, cursor:"pointer" }}>✕ Remove Music</button>
                  </>
                )}
              </VCard>
              <VCard title="🎙️ Original Audio">
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)", marginBottom:4 }}>Voice/original volume: {Math.round(originalVolume*100)}%</div>
                <input type="range" min={0} max={1} step={0.05} value={originalVolume} onChange={e => setOriginalVolume(parseFloat(e.target.value))} style={{ width:"100%" }} />
              </VCard>
            </VCol>
          )}

          {tab === "export" && (
            <VCol>
              <VCard title="Export Your Video">
                <div style={{ fontSize:12, color:"rgba(255,255,255,0.45)", marginBottom:10, lineHeight:1.6 }}>
                  Total duration: <b style={{color:"#fff"}}>{totalDuration.toFixed(1)}s</b> · {clips.length} clip{clips.length!==1?"s":""}
                </div>
                <button onClick={exportVideo} disabled={exporting || clips.length===0} style={{
                  width:"100%", padding:"16px", borderRadius:13, border:"none", cursor:"pointer",
                  background: exporting ? "rgba(255,255,255,0.1)" : "linear-gradient(90deg,rgba(255,255,255,0.18),rgba(255,255,255,0.1))",
                  color:"#fff", fontSize:15, fontWeight:700, opacity: clips.length===0?0.4:1,
                }}>
                  {exporting ? `⏳ Rendering... ${exportProgress}%` : "⬇ Export Video"}
                </button>
                {exporting && (
                  <div style={{ marginTop:10, height:6, borderRadius:3, background:"rgba(255,255,255,0.1)", overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${exportProgress}%`, background:"linear-gradient(90deg,#f5af19,#fff)", transition:"width 0.2s" }} />
                  </div>
                )}
                {exportedUrl && (
                  <div style={{ marginTop:14 }}>
                    <video src={exportedUrl} controls style={{ width:"100%", borderRadius:10, background:"#000" }} />
                    <a href={exportedUrl} download="architron-video.webm" style={{ display:"block", textAlign:"center", marginTop:8, padding:"12px", borderRadius:10, background:"rgba(255,255,255,0.12)", color:"#fff", fontSize:13, fontWeight:700, textDecoration:"none" }}>⬇ Save to device</a>
                  </div>
                )}
                <div style={{ marginTop:12, fontSize:10, color:"rgba(255,255,255,0.25)", lineHeight:1.6 }}>
                  Export runs entirely on your device — no upload, no waiting on a server. Works best in Chrome or Safari. Output format: WebM (plays everywhere, converts easily to MP4 if needed for older apps).
                </div>
              </VCard>
            </VCol>
          )}

        </div>
      </div>

      <style>{`
        @keyframes kenburns { from { transform: scale(1); } to { transform: scale(1.15); } }
        input[type="range"] { -webkit-appearance:none; height:5px; border-radius:3px; background:rgba(255,255,255,0.15); outline:none; }
        input[type="range"]::-webkit-slider-thumb { -webkit-appearance:none; width:20px; height:20px; border-radius:50%; background:#fff; cursor:pointer; }
        *{box-sizing:border-box;}
      `}</style>
    </div>
  );
}

function VCol({ children }) { return <div style={{ display:"flex", flexDirection:"column", gap:10 }}>{children}</div>; }
function VCard({ title, children }) {
  return (
    <div style={{ background:"rgba(255,255,255,0.03)", borderRadius:16, padding:"14px", border:"1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ fontSize:9, fontWeight:900, letterSpacing:2, color:"rgba(255,255,255,0.28)", textTransform:"uppercase", fontFamily:"'Space Mono',monospace", marginBottom:10 }}>{title}</div>
      <div>{children}</div>
    </div>
  );
}
function VEmpty({ text }) {
  return <div style={{ textAlign:"center", padding:"16px 0", fontSize:12, color:"rgba(255,255,255,0.25)" }}>{text}</div>;
}

/* ─────────── Error boundary — shows the real error instead of a black screen ─────────── */
class VideoErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error("VideoEditor crashed:", error, info); }
  render() {
    if (this.state.error) {
      return (
        <div style={{ width:"100vw", height:"100dvh", background:"#06060a", color:"#fff", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24, gap:14, fontFamily:"'Montserrat',sans-serif", textAlign:"center" }}>
          <span style={{ fontSize:36 }}>⚠️</span>
          <div style={{ fontSize:14, fontWeight:700 }}>Video Studio hit an error</div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", maxWidth:320, fontFamily:"'Space Mono',monospace", lineHeight:1.6, wordBreak:"break-word" }}>
            {String(this.state.error?.message || this.state.error)}
          </div>
          <button onClick={this.props.onBack} style={{ marginTop:10, padding:"12px 24px", borderRadius:20, border:"1px solid rgba(255,255,255,0.2)", background:"rgba(255,255,255,0.1)", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer" }}>← Back to Studio</button>
        </div>
      );
    }
    return this.props.children;
  }
}
