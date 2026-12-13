(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();const vc=[{id:"pistol",name:"M9 Tactical",shortName:"M9",category:"Sidearm",description:"Precision semi-auto with rapid handling and lethal headshot bonus.",mechanicHint:"2.5x Precision Headshots",unlockedByDefault:!0,price:0,damage:28,headshotMultiplier:2.5,fireRate:4.4,magSize:15,reserveAmmo:999,infiniteReserve:!0,reloadTime:1.1,range:44,spread:.013,pellets:1,knockback:1.5,recoil:.15,tracerColor:"#ffdf88",piercing:!1,shellEject:!0,firepowerCosts:[120,260,520],handlingCosts:[100,220,420],specialMod:{name:"Hollow-Point Crits",desc:"+45% headshot damage & bleed burst",cost:650,effect:"hollow_point"}},{id:"smg",name:"MP7 Viper",shortName:"MP7",category:"SMG",description:"High-RPM compact SMG with fast strafe mobility for shredding Runners.",mechanicHint:"+15% Move Speed while equipped",unlockedByDefault:!1,price:320,damage:21,headshotMultiplier:2,fireRate:11.8,magSize:36,reserveAmmo:288,infiniteReserve:!1,reloadTime:1.4,range:36,spread:.034,pellets:1,knockback:.9,recoil:.1,tracerColor:"#ffd166",piercing:!1,shellEject:!0,moveSpeedBonus:.15,firepowerCosts:[180,360,680],handlingCosts:[150,310,580],specialMod:{name:"Extended Twin-Mag",desc:"+18 mag size & +20% fire rate",cost:820,effect:"extended_drum"}},{id:"shotgun",name:"M870 Breacher",shortName:"M870",category:"Shotgun",description:"7-pellet pump shotgun with massive knockback and interruptible shell-by-shell reload.",mechanicHint:"Shell-by-shell reload (fire anytime)",unlockedByDefault:!1,price:650,damage:23,headshotMultiplier:1.9,fireRate:1.38,magSize:8,reserveAmmo:64,infiniteReserve:!1,reloadTime:.36,shellByShellReload:!0,range:23,spread:.085,pellets:7,knockback:6.2,recoil:.42,tracerColor:"#ff9e44",piercing:!1,shellEject:!0,firepowerCosts:[240,480,880],handlingCosts:[200,410,740],specialMod:{name:"Dragon's Breath",desc:"Incendiary shells burn targets over 3s",cost:1050,effect:"incendiary"}},{id:"rifle",name:"SCAR-H Striker",shortName:"SCAR",category:"Assault Rifle",description:"Hard-hitting tactical carbine that shreds Brute & Boss armor.",mechanicHint:"+25% Bonus vs Brutes & Bosses",unlockedByDefault:!1,price:1200,damage:44,headshotMultiplier:2.25,fireRate:7.5,magSize:30,reserveAmmo:240,infiniteReserve:!1,reloadTime:1.6,range:56,spread:.019,pellets:1,knockback:2.3,recoil:.17,tracerColor:"#ffe699",piercing:!1,shellEject:!0,heavyBonus:.25,firepowerCosts:[320,640,1150],handlingCosts:[260,520,940],specialMod:{name:"AP Tungsten Rounds",desc:"Bullets pierce 1 extra target",cost:1450,effect:"pierce_one"}},{id:"lmg",name:"M249 SAW",shortName:"SAW",category:"LMG",description:"Belt-fed suppression beast whose fire rate ramps up during sustained bursts.",mechanicHint:"Barrel Spin-Up (+28% RPM on hold)",unlockedByDefault:!1,price:2400,damage:39,headshotMultiplier:2,fireRate:9.6,magSize:90,reserveAmmo:360,infiniteReserve:!1,reloadTime:2.55,range:52,spread:.033,pellets:1,knockback:2.5,recoil:.15,tracerColor:"#ffb74d",piercing:!1,shellEject:!0,spinUp:!0,firepowerCosts:[450,880,1520],handlingCosts:[380,740,1280],specialMod:{name:"Incendiary Belt",desc:"+30 mag & ignites horde targets",cost:1950,effect:"incendiary_drum"}},{id:"railgun",name:"XR-9 Railgun",shortName:"RAIL",category:"Experimental",description:"Electromagnetic hyper-velocity cannon piercing entire zombie lines.",mechanicHint:"Full Line Pierce + Shockwave Impact",unlockedByDefault:!1,price:4500,damage:205,headshotMultiplier:2.6,fireRate:1.18,magSize:6,reserveAmmo:48,infiniteReserve:!1,reloadTime:2,range:78,spread:.003,pellets:1,knockback:6.8,recoil:.46,tracerColor:"#38bdf8",piercing:!0,shellEject:!1,firepowerCosts:[650,1250,2150],handlingCosts:[540,1020,1750],specialMod:{name:"Overcharge Coils",desc:"Impact triggers electric AoE shockwave",cost:2600,effect:"overcharge"}}],xc={damagePerFirepower:.24,magPerHandling:.18,reloadReductionPerHandling:.12,spreadReductionPerHandling:.14},_c={damage:80,range:3,arcDegrees:120,cooldown:.5,knockback:6.5},yc={name:"M67 Frag",damage:260,blastRadius:7,fuseTime:1.3,throwSpeed:15.8,throwUpward:6.2,knockback:11},Dt={weapons:vc,upgradeMultipliers:xc,melee:_c,grenade:yc},Mc=[{id:"medkit",name:"Field Medkit",description:"Restores 60 HP instantly in combat.",price:75,maxCarry:5,healAmount:60},{id:"grenade",name:"M67 Frag Grenade",description:"High-explosive fragmentation grenade. Triggers barrel chain reactions.",price:90,maxCarry:6},{id:"sentry",name:"Auto-Sentry Turret",description:"Deployable tripod turret that tracks and shreds zombies automatically.",price:260,maxCarry:3},{id:"ammo_pack",name:"Full Ammo Resupply",description:"Refills reserve ammo and active magazine for all unlocked weapons to maximum.",price:100},{id:"armor_repair",name:"Armor Plate Repair",description:"Restores your equipped armor vest back to 100% durability.",price:85}],Sc=[{level:0,name:"Civilian Jacket",maxArmor:0,price:0},{level:1,name:"Kevlar Vest",maxArmor:50,price:220},{level:2,name:"SWAT Plate Carrier",maxArmor:100,price:620},{level:3,name:"Juggernaut Rig",maxArmor:175,price:1450},{level:4,name:"Aegis Exo-Armor",maxArmor:260,price:3e3}],bc=85,wc=[{id:"vitality",name:"Combat Conditioning",shortLabel:"MAX HP",description:"Hardens endurance for +20 Max HP per tier (up to +80 HP).",effectPerTier:"+20 Max HP",maxLevel:4,prices:[240,520,980,1750]},{id:"agility",name:"Exo-Servos",shortLabel:"MOBILITY",description:"Boosts sprint speed by +7% and cuts dodge-roll cooldown by 12% per tier.",effectPerTier:"+7% Speed / -12% Roll CD",maxLevel:4,prices:[260,560,1050,1850]},{id:"tactical_rig",name:"Tactical Rig",shortLabel:"AMMO & RELOAD",description:"Expands reserve ammo capacity by +20% and speeds up reloads by +10% per tier.",effectPerTier:"+20% Reserve / +10% Reload",maxLevel:4,prices:[280,600,1120,1950]},{id:"nano_shield",name:"Nano-Weave Plating",shortLabel:"ARMOR TECH",description:"Improves armor damage absorption (+6%/tier) and regenerates +20 armor on wave clear.",effectPerTier:"+6% Absorb / +20 Wave Armor",maxLevel:4,prices:[320,680,1280,2200]}],Tc={range:17.5,fireRate:6.8,damage:24,ammo:140,lifetime:50},Tt={items:Mc,armorTiers:Sc,armorRefillPrice:bc,characterUpgrades:wc,sentryStats:Tc},Ec=[{id:"ranger",name:"Tactical Olive",price:0,torso:"#4a5d44",pants:"#2f352b",vest:"#262c22",trim:"#84cc16",desc:"Standard field combat fatigues."},{id:"swat",name:"Night Ops",price:0,torso:"#2d3a50",pants:"#1d2433",vest:"#171e2b",trim:"#38bdf8",desc:"Urban tactical slate with cyan trim."},{id:"desert",name:"Desert Recon",price:0,torso:"#a18866",pants:"#6b5a42",vest:"#483d2f",trim:"#f59e0b",desc:"Arid-sector sand and tan armor."},{id:"crimson",name:"Hazard Unit",price:0,torso:"#992626",pants:"#303238",vest:"#202227",trim:"#f87171",desc:"Bio-containment crimson shell."},{id:"arctic",name:"Arctic Ghost",price:0,torso:"#dce4ef",pants:"#55647a",vest:"#3d4c61",trim:"#7dd3fc",desc:"High-contrast winter recon suit."},{id:"santa",name:"Santa Tactical",price:450,set:"christmas",torso:"#dc2626",pants:"#991b1b",vest:"#1f2937",trim:"#f8fafc",furTrim:!0,goldBuckle:!0,desc:"Holiday special: crimson fur-trimmed tactical coat with gold belt buckle."},{id:"elf",name:"Winter Elf Ops",price:400,set:"christmas",torso:"#15803d",pants:"#166534",vest:"#b91c1c",trim:"#facc15",furTrim:!0,desc:"Holiday special: pine-green ops coat with crimson vest and gold trim."},{id:"frost",name:"Cryo Vanguard",price:550,set:"christmas",torso:"#0ea5e9",pants:"#1e3a5f",vest:"#e0f2fe",trim:"#67e8f9",emissive:"#38bdf8",desc:"Glacial alloy plating with glowing cryo veins."},{id:"obsidian",name:"Carbon Gold Ops",price:900,torso:"#1f242d",pants:"#14181f",vest:"#2b303a",trim:"#fbbf24",goldPlates:!0,desc:"Matte carbon weave with brushed 24K gold armor plates."}],Ac=[{id:"default",name:"Factory Matte",price:0,primary:"#333c48",secondary:"#4c5664",accent:"#38bdf8",desc:"Standard gunmetal tactical finish."},{id:"christmas_lights",name:"Christmas Lights",price:350,set:"christmas",primary:"#14532d",secondary:"#991b1b",accent:"#fde047",wrappedLights:!0,desc:"Wrapped in glowing multi-color holiday bulbs & cord across the barrel."},{id:"candy_cane",name:"Candy Cane Frost",price:300,set:"christmas",primary:"#ef4444",secondary:"#f8fafc",accent:"#7dd3fc",striped:!0,desc:"Festive red-and-white peppermint stripes with frosted ice rails."},{id:"cyber_neon",name:"Cyber Neon",price:500,primary:"#161d2b",secondary:"#26334d",accent:"#22d3ee",neonStrips:"#e879f9",desc:"Obsidian chassis laced with glowing teal & magenta energy strips."},{id:"gold_carbon",name:"Carbon Gold",price:750,primary:"#1c2026",secondary:"#f59e0b",accent:"#fde68a",metallic:!0,desc:"Woven carbon receiver with polished 24K gold barrel and sights."},{id:"biohazard",name:"Biohazard Acid",price:450,primary:"#262b23",secondary:"#eab308",accent:"#4ade80",neonStrips:"#4ade80",desc:"Hazard-yellow frame with glowing emerald bio-coolant tubes."}],Cc=[{id:"light",name:"Light",color:"#f1c7a6"},{id:"tan",name:"Tan",color:"#d49c73"},{id:"olive",name:"Olive",color:"#c08960"},{id:"brown",name:"Brown",color:"#8d5838"},{id:"deep",name:"Deep",color:"#593522"}],Rc=[{id:"helmet",name:"Combat Helmet",price:0},{id:"visor",name:"Spec-Ops Visor",price:0},{id:"cap",name:"Tactical Cap",price:0},{id:"none",name:"No Helmet",price:0},{id:"santa_hat",name:"Santa Hat",price:250,set:"christmas"},{id:"elf_cap",name:"Elf Ops Cap",price:250,set:"christmas"},{id:"halo_visor",name:"Cyber Holo-Visor",price:500}],Pc=[{id:"cyan",name:"Cyber Cyan",color:"#38bdf8"},{id:"amber",name:"Amber",color:"#f59e0b"},{id:"crimson",name:"Crimson",color:"#ef4444"},{id:"emerald",name:"Bio Green",color:"#22c55e"},{id:"violet",name:"Ultraviolet",color:"#a855f7"},{id:"frost",name:"Holiday Snow",color:"#e0f2fe"}],ii={outfits:Ec,gunSkins:Ac,skinTones:Cc,headgear:Rc,accentColors:Pc},Lc=100,Dc=2,Ic=7,Uc=.72,Nc=8,kc=22,Fc=.055,Bc=.0045,zc=1.42,Oc=.028,Hc=60,Gc=12,Vc=5,Wc=5,Xc={runner:2,spitter:5,brute:7,exploder:10},Yc={blackout:{label:"BLACKOUT",desc:"Power failed — rely on your weapon flashlight!"},runner_rush:{label:"RUNNER RUSH",desc:"High-speed infected swarm inbound!"},exploder_frenzy:{label:"EXPLODER FRENZY",desc:"Volatile infected & extra fuel barrels!"},hold_zone:{label:"HOLD EXTRACTION ZONE",desc:"Stand inside the glowing beacon to charge 100%!"},defend_crate:{label:"DEFEND SUPPLY CRATE",desc:"Protect the center supply drop for a $150 bonus!"}},$c={1:{title:"First Contact",zombies:6,spawnInterval:1.75},3:{title:"Power Outage",modifier:"blackout"},5:{title:"The Butcher's Ward",bossIndex:0},8:{title:"Hold the Beacon",modifier:"hold_zone"},10:{title:"Subway Ambush",bossIndex:1},13:{title:"Supply Drop Defense",modifier:"defend_crate"},25:{title:"Plague Breach",bossIndex:2},50:{title:"Halfway Through Hell",bossIndex:3},75:{title:"Containment Failure",bossIndex:4},100:{title:"Final Extraction",bossIndex:4,extraBosses:1}},pt={totalLevels:Lc,arenaCycleEvery:Dc,baseZombieCount:Ic,zombiesPerLevel:Uc,maxSimultaneousBase:Nc,maxSimultaneousCap:kc,hpScalePerLevel:Fc,speedScalePerLevel:Bc,maxSpeedMultiplier:zc,damageScalePerLevel:Oc,clearBonusBase:Hc,clearBonusPerLevel:Gc,bossEveryLevels:Vc,perkEveryLevels:Wc,unlockLevels:Xc,modifiers:Yc,specialMilestones:$c},go="deadzone100_v5_save";function nn(){return{firepower:0,handling:0,mod:!1}}function qc(){return{vitality:0,agility:0,tactical_rig:0,nano_shield:0}}function Zc(r){return r==="off"||r==="low"||r==="medium"||r==="high"?r:r===!1?"off":"low"}function Kt(r,e=0){const t=Number(r);return!Number.isFinite(t)||Number.isNaN(t)?Math.max(0,Math.floor(Number(e)||0)):Math.max(0,Math.floor(t))}function Ss(){return{version:5,level:1,highestLevel:1,money:150,totalKills:0,totalHeadshots:0,endlessBestWave:0,endlessBestScore:0,unlockedWeapons:["pistol"],equippedWeapon:"pistol",weaponUpgrades:{pistol:nn(),smg:nn(),shotgun:nn(),rifle:nn(),lmg:nn(),railgun:nn()},characterUpgrades:qc(),ownedOutfits:["ranger","swat","desert","crimson","arctic"],ownedHeadgear:["helmet","visor","cap","none"],ownedGunSkins:["default"],perks:{},armorLevel:0,armor:0,hp:100,medkits:1,grenades:2,sentries:0,customization:{outfit:"swat",skin:"tan",headgear:"visor",accent:"cyan",gunSkin:"default"},hudLayout:{scale:1,positions:{}},settings:{autoFire:!0,aimAssistStrength:"low",graphicsQuality:"medium",fpsCap:120,autoScaleQuality:!0,haptics:!0,sensitivity:1,volume:.75}}}class tt{static load(){try{const e=localStorage.getItem(go)||localStorage.getItem("deadzone100_v4_save")||localStorage.getItem("deadzone100_v3_save");if(!e)return Ss();const t=JSON.parse(e),i=Ss(),n={...i.weaponUpgrades};if(t.weaponUpgrades)for(const d of Object.keys(n)){const p=t.weaponUpgrades[d];typeof p=="object"&&p!==null&&(n[d]={...nn(),...p})}const s={...i.characterUpgrades};if(t.characterUpgrades&&typeof t.characterUpgrades=="object")for(const d of Object.keys(s)){const p=Number(t.characterUpgrades[d]);s[d]=Number.isFinite(p)?Math.max(0,Math.min(4,Math.floor(p))):0}const a=t.settings||{},o={...i.settings,...a,aimAssistStrength:Zc(a.aimAssistStrength!==void 0?a.aimAssistStrength:a.aimAssist)};delete o.aimAssist;const l=t.hudLayout||a.hudLayout||{},c=Array.from(new Set([...i.ownedOutfits,...Array.isArray(t.ownedOutfits)?t.ownedOutfits:[]])),h=Array.from(new Set([...i.ownedHeadgear,...Array.isArray(t.ownedHeadgear)?t.ownedHeadgear:[]])),u=Array.from(new Set([...i.ownedGunSkins,...Array.isArray(t.ownedGunSkins)?t.ownedGunSkins:[]]));return{...i,...t,version:5,money:Kt(t.money,i.money),weaponUpgrades:n,characterUpgrades:s,ownedOutfits:c,ownedHeadgear:h,ownedGunSkins:u,perks:{...t.perks||{}},customization:{...i.customization,...t.customization||{}},hudLayout:{scale:l.scale||1,positions:{...l.positions||{}}},settings:o}}catch{return Ss()}}static save(e){try{e&&typeof e=="object"&&(e.money=Kt(e.money,0)),localStorage.setItem(go,JSON.stringify(e))}catch{}}static reset(){const e=Ss();return this.save(e),e}}function Kc(r){return"data:image/svg+xml;utf8,"+encodeURIComponent(r.trim())}function At(r,e="#0c1622",t="#132436",i="#2dd4bf"){return Kc(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64" width="96" height="64">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${e}"/>
      <stop offset="100%" stop-color="${t}"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="94" height="62" rx="9" fill="url(#bg)" stroke="${i}" stroke-opacity="0.45" stroke-width="1.5"/>
  <path d="M8 52 H88" stroke="${i}" stroke-opacity="0.16" stroke-width="1"/>
  ${r}
</svg>`)}class fi{static weapon(e,t=null){const i=t?.primary||"#475569",n=t?.secondary||"#94a3b8",s=t?.accent||"#38bdf8";let a="";return e==="pistol"?a=`
        <rect x="24" y="20" width="44" height="12" rx="2" fill="${n}" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="26" y="29" width="13" height="20" rx="2" transform="rotate(-10 26 29)" fill="${i}"/>
        <rect x="68" y="23" width="8" height="5" fill="${i}"/>
        <rect x="34" y="18" width="10" height="3" fill="${s}"/>
      `:e==="smg"?a=`
        <rect x="20" y="20" width="42" height="14" rx="2" fill="${i}" stroke="${n}" stroke-width="1.2"/>
        <rect x="62" y="24" width="16" height="5" fill="${n}"/>
        <rect x="44" y="34" width="8" height="19" rx="1.5" fill="${s}"/>
        <rect x="23" y="34" width="9" height="14" rx="1.5" fill="${i}"/>
        <rect x="34" y="15" width="14" height="5" rx="1" fill="${s}"/>
      `:e==="shotgun"?a=`
        <polygon points="10,30 28,25 28,36 12,42" fill="#854d0e"/>
        <rect x="27" y="23" width="24" height="12" rx="2" fill="${i}"/>
        <rect x="51" y="23" width="34" height="5" fill="${n}"/>
        <rect x="51" y="29" width="27" height="4" fill="${i}"/>
        <rect x="55" y="29" width="16" height="6" rx="1.5" fill="${s}"/>
      `:e==="rifle"?a=`
        <rect x="10" y="24" width="16" height="13" rx="2" fill="${i}"/>
        <rect x="26" y="22" width="30" height="13" rx="2" fill="${i}" stroke="${n}" stroke-width="1.2"/>
        <rect x="56" y="24" width="20" height="9" fill="${n}"/>
        <rect x="76" y="26" width="10" height="4" fill="${i}"/>
        <path d="M44 35 L49 52 L41 53 L37 35 Z" fill="${s}"/>
        <rect x="32" y="15" width="20" height="6" rx="2" fill="${n}"/>
        <circle cx="42" cy="18" r="2" fill="${s}"/>
      `:e==="lmg"?a=`
        <rect x="10" y="24" width="14" height="13" rx="2" fill="${i}"/>
        <rect x="24" y="20" width="36" height="16" rx="2" fill="${i}" stroke="${n}" stroke-width="1.4"/>
        <rect x="60" y="23" width="24" height="8" rx="2" fill="${n}"/>
        <rect x="36" y="36" width="18" height="15" rx="2" fill="${s}"/>
        <path d="M32 20 L35 14 L52 14 L55 20" fill="none" stroke="${n}" stroke-width="2.5"/>
      `:a=`
        <rect x="10" y="24" width="15" height="14" rx="2" fill="${i}"/>
        <rect x="25" y="20" width="28" height="16" rx="2" fill="${n}"/>
        <rect x="53" y="19" width="32" height="5" rx="1" fill="${i}"/>
        <rect x="53" y="31" width="32" height="5" rx="1" fill="${i}"/>
        <rect x="53" y="25" width="30" height="5" rx="1" fill="${s}"/>
        <circle cx="84" cy="27.5" r="3" fill="#e0f2fe"/>
      `,t?.wrappedLights?a+=`
        <path d="M26 24 Q36 34 46 22 T66 24 T78 27" fill="none" stroke="#166534" stroke-width="2"/>
        <circle cx="30" cy="28" r="3.2" fill="#ef4444"/>
        <circle cx="40" cy="24" r="3.2" fill="#facc15"/>
        <circle cx="51" cy="28" r="3.2" fill="#22d3ee"/>
        <circle cx="62" cy="23" r="3.2" fill="#4ade80"/>
        <circle cx="72" cy="27" r="3.2" fill="#f472b6"/>
      `:t?.striped&&(a+=`
        <path d="M28 22 L36 34 M40 22 L48 34 M52 22 L60 34 M64 22 L72 34" stroke="#ffffff" stroke-width="3" stroke-opacity="0.85"/>
      `),At(a,"#0b1521","#14263a",s)}static gunSkin(e){return this.weapon("rifle",e)}static upgradeTrack(e){return e==="firepower"?At(`
        <circle cx="48" cy="32" r="20" fill="#ef4444" fill-opacity="0.16" stroke="#ef4444" stroke-width="2"/>
        <path d="M48 15 L56 30 L50 30 L54 47 L40 31 L46 31 Z" fill="#f97316" stroke="#fde047" stroke-width="1.2"/>
      `,"#1c0e12","#2d1418","#f97316"):e==="handling"?At(`
        <circle cx="48" cy="32" r="19" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="48" cy="32" r="8" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2"/>
        <path d="M48 8 V18 M48 46 V56 M24 32 H34 M62 32 H72" stroke="#7dd3fc" stroke-width="2.2"/>
      `,"#0a1926","#112a40","#38bdf8"):At(`
      <polygon points="48,11 66,22 66,42 48,53 30,42 30,22" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="48,19 52,28 61,29 54,35 56,44 48,39 40,44 42,35 35,29 44,28" fill="#fde047"/>
    `,"#1f1608","#33240b","#f59e0b")}static supply(e){return e==="medkit"?At(`
        <rect x="26" y="16" width="44" height="34" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="40" y="10" width="16" height="7" rx="2" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
        <rect x="44" y="23" width="8" height="20" rx="1.5" fill="#dc2626"/>
        <rect x="38" y="29" width="20" height="8" rx="1.5" fill="#dc2626"/>
      `,"#0f1c1e","#1a2d33","#22c55e"):e==="grenade"?At(`
        <ellipse cx="48" cy="36" rx="15" ry="18" fill="#4d7c0f" stroke="#a3e635" stroke-width="1.5"/>
        <path d="M35 30 H61 M34 38 H62 M48 18 V54" stroke="#1a2e05" stroke-width="2"/>
        <rect x="43" y="12" width="10" height="7" rx="1.5" fill="#94a3b8"/>
        <circle cx="57" cy="14" r="4" fill="none" stroke="#facc15" stroke-width="2"/>
      `,"#171c0c","#263013","#a3e635"):e==="sentry"?At(`
        <path d="M48 34 L30 54 M48 34 L66 54 M48 34 L48 54" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
        <rect x="34" y="20" width="24" height="14" rx="3" fill="#475569" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="58" y="23" width="20" height="4" fill="#cbd5e1"/>
        <rect x="58" y="28" width="20" height="4" fill="#94a3b8"/>
        <circle cx="44" cy="18" r="4" fill="#38bdf8"/>
      `,"#0c1824","#162c40","#38bdf8"):e==="ammo_pack"?At(`
        <rect x="22" y="20" width="52" height="30" rx="4" fill="#3f6212" stroke="#eab308" stroke-width="1.8"/>
        <rect x="34" y="14" width="28" height="6" rx="2" fill="#4d7c0f" stroke="#eab308" stroke-width="1.2"/>
        <rect x="31" y="27" width="6" height="16" rx="2" fill="#facc15"/>
        <rect x="41" y="27" width="6" height="16" rx="2" fill="#facc15"/>
        <rect x="51" y="27" width="6" height="16" rx="2" fill="#facc15"/>
        <rect x="61" y="27" width="6" height="16" rx="2" fill="#facc15"/>
      `,"#1b1909","#2f290c","#facc15"):At(`
      <path d="M48 11 L68 18 V34 C68 45 58 52 48 56 C38 52 28 45 28 34 V18 Z" fill="#0ea5e9" fill-opacity="0.22" stroke="#38bdf8" stroke-width="2.2"/>
      <path d="M41 33 L46 38 L56 26" fill="none" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    `,"#0a1929","#112c46","#38bdf8")}static armor(e){const t=["#64748b","#38bdf8","#2dd4bf","#f59e0b","#a855f7"],i=t[Math.min(t.length-1,Math.max(0,e||0))];return At(`
      <path d="M48 10 L70 18 V33 C70 46 59 53 48 57 C37 53 26 46 26 33 V18 Z" fill="${i}" fill-opacity="0.22" stroke="${i}" stroke-width="2.4"/>
      <path d="M36 25 H60 M36 33 H60 M48 18 V49" stroke="${i}" stroke-opacity="0.65" stroke-width="2"/>
      <circle cx="48" cy="33" r="5" fill="${i}"/>
    `,"#0d1522","#17253b",i)}static characterUpgrade(e){return e==="vitality"?At(`
        <path d="M48 51 C48 51 25 38 25 23 C25 16 31 12 37 12 C42 12 46 15 48 19 C50 15 54 12 59 12 C65 12 71 16 71 23 C71 38 48 51 48 51 Z" fill="#ef4444" fill-opacity="0.28" stroke="#f87171" stroke-width="2.2"/>
        <path d="M34 31 H42 L45 24 L50 37 L53 31 H62" fill="none" stroke="#fecaca" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      `,"#200e14","#33151e","#f87171"):e==="agility"?At(`
        <path d="M22 42 L42 18 L52 28 L66 14" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M56 14 H66 V24" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M26 48 H70 M34 42 H62" stroke="#2dd4bf" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
      `,"#091a24","#102c3d","#2dd4bf"):e==="tactical_rig"?At(`
        <rect x="26" y="16" width="44" height="34" rx="5" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b" stroke-width="2"/>
        <rect x="32" y="24" width="9" height="18" rx="2" fill="#f59e0b"/>
        <rect x="43.5" y="24" width="9" height="18" rx="2" fill="#fbbf24"/>
        <rect x="55" y="24" width="9" height="18" rx="2" fill="#f59e0b"/>
        <path d="M36 16 V11 H60 V16" fill="none" stroke="#fcd34d" stroke-width="2.2"/>
      `,"#1d1508","#30230c","#f59e0b"):At(`
      <polygon points="48,10 68,21 68,43 48,54 28,43 28,21" fill="#a855f7" fill-opacity="0.2" stroke="#c084fc" stroke-width="2.2"/>
      <polygon points="48,18 60,25 60,39 48,46 36,39 36,25" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="1.8"/>
      <circle cx="48" cy="32" r="4" fill="#e9d5ff"/>
    `,"#181028","#281942","#c084fc")}static outfit(e){const t=e?.torso||"#334155",i=e?.vest||"#1e293b",n=e?.trim||"#38bdf8",s=e?.id==="santa",a=e?.id==="elf";return At(`
      <circle cx="48" cy="17" r="7" fill="#e2b490"/>
      ${s?'<polygon points="40,14 48,4 56,14" fill="#dc2626"/><rect x="39" y="13" width="18" height="3.5" rx="1.5" fill="#ffffff"/><circle cx="48" cy="4" r="2.6" fill="#ffffff"/>':""}
      ${a?'<polygon points="40,14 48,5 56,14" fill="#15803d"/><rect x="40" y="13" width="16" height="3" fill="#dc2626"/><circle cx="48" cy="5" r="2.2" fill="#facc15"/>':""}
      <path d="M32 27 L40 24 H56 L64 27 L67 44 H59 L57 33 V54 H39 V33 L37 44 H29 Z" fill="${t}" stroke="${n}" stroke-width="1.3"/>
      <rect x="40" y="27" width="16" height="17" rx="2" fill="${i}"/>
      ${e?.furTrim?'<rect x="38" y="45" width="20" height="4" rx="1.5" fill="#f8fafc"/>':""}
      ${e?.goldBuckle?'<rect x="44" y="40" width="8" height="5" rx="1" fill="#facc15"/>':""}
    `,"#0c1522","#162438",n)}static headgear(e){const t=e?.id||"helmet";return t==="santa_hat"?At(`
        <path d="M26 42 Q46 10 66 26 L56 42 Z" fill="#dc2626"/>
        <rect x="24" y="38" width="38" height="9" rx="4.5" fill="#f8fafc"/>
        <circle cx="66" cy="26" r="6" fill="#f8fafc"/>
      `,"#210d12","#35151c","#f87171"):t==="elf_cap"?At(`
        <polygon points="28,42 48,12 68,42" fill="#15803d"/>
        <rect x="27" y="38" width="42" height="8" rx="3" fill="#dc2626"/>
        <circle cx="48" cy="12" r="5" fill="#facc15"/>
      `,"#0d1f14","#153322","#4ade80"):t==="halo_visor"?At(`
        <path d="M26 36 C26 20 70 20 70 36 V44 H26 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="30" y="28" width="36" height="10" rx="4" fill="#22d3ee"/>
      `,"#0a1926","#112a40","#22d3ee"):At(`
      <path d="M28 40 C28 18 68 18 68 40 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.8"/>
      <rect x="34" y="31" width="28" height="7" rx="3" fill="${t==="visor"?"#38bdf8":"#1e293b"}"/>
    `,"#0e1622","#1a2738","#64748b")}}const vo=["btn-fire","btn-reload","btn-knife","btn-roll","btn-ads","btn-grenade","btn-sentry","btn-medkit"];class jc{constructor(){this.game=null,this.settingsReturnTo="title",this.controlsReturnTo="title",this.shopTab="weapons",this.customizeTab="gunskins",this.displayedMoney=0,this.hitmarkerTimer=null,this.killSkullTimer=null,this.damageTimer=null,this.bannerTimer=null,this.radarCtx=null,this.screens={title:document.getElementById("screen-title"),hud:document.getElementById("hud"),shop:document.getElementById("screen-shop"),perks:document.getElementById("screen-perks"),levels:document.getElementById("screen-levels"),customize:document.getElementById("screen-customize"),controls:document.getElementById("screen-controls"),settings:document.getElementById("screen-settings"),hudEditor:document.getElementById("screen-hud-editor"),pause:document.getElementById("screen-pause"),gameover:document.getElementById("screen-gameover"),victory:document.getElementById("screen-victory")};const e=document.getElementById("threat-radar");e&&(this.radarCtx=e.getContext("2d"))}attachGame(e){this.game=e,this.displayedMoney=Kt(e.save.money,0),this._bindButtons(),this._applySavedHudLayout(),this.showTitle()}_hideAllScreens(){Object.values(this.screens).forEach(e=>e&&e.classList.add("hidden"))}showTitle(){this._hideAllScreens(),this.screens.title?.classList.remove("hidden"),this.game?.setPreviewCameraMode?.("title");const e=this.game.save;e.money=Kt(e.money,0);const t=document.getElementById("btn-continue");t&&(t.textContent=e.level>1?`CONTINUE (LVL ${e.level})`:"PLAY CAMPAIGN");const i=document.getElementById("title-stats");i&&(i.textContent=`HIGHEST LVL ${e.highestLevel}/100  •  KILLS ${e.totalKills}  •  CASH $${e.money}`);const n=document.getElementById("title-endless-best");n&&(n.textContent=e.endlessBestWave>0?`ENDLESS BEST: WAVE ${e.endlessBestWave} ($${e.endlessBestScore})`:"ENDLESS HORDE READY"),this.updateBotBadge(!!this.game.bot?.enabled)}updateBotBadge(e){const t=document.getElementById("bot-badge");t&&t.classList.toggle("hidden",!e);const i=document.getElementById("btn-bot-hud");i&&i.classList.toggle("active",e)}showHUD(e,t,i,n=null){this._hideAllScreens(),this.screens.hud?.classList.remove("hidden");const s=document.getElementById("hud-level");s&&(s.textContent=e);const a=document.getElementById("hud-arena");a&&(a.textContent=t),this.hideBossBar();const o=document.getElementById("wave-banner");if(o){const l=n?` • ${n.label}`:"";o.innerHTML=`<div class="wb-top">${e} — ${t.toUpperCase()}</div><div class="wb-sub">${i}${l}</div>`,o.classList.remove("hidden"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>o.classList.add("hidden"),2200)}}renderWeaponBar(e,t){const i=document.getElementById("weapon-bar");if(i){i.innerHTML="";for(const n of e){const s=Dt.weapons.find(o=>o.id===n);if(!s)continue;const a=document.createElement("button");a.className=`wbar-btn ${n===t?"active":""}`,a.textContent=s.shortName||s.name.slice(0,4).toUpperCase(),a.addEventListener("touchstart",o=>{o.preventDefault(),o.stopPropagation(),this.game.equipWeapon(n)},{passive:!1}),a.addEventListener("click",o=>{o.stopPropagation(),this.game.equipWeapon(n)}),i.appendChild(a)}}}updateHUD(e){const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),i=document.getElementById("hp-fill");i&&(i.style.width=`${t}%`);const n=document.getElementById("hp-text");n&&(n.textContent=`${e.hp}/${e.maxHp}`);const s=document.getElementById("low-hp-tunnel");s&&s.classList.toggle("active",t>0&&t<30);const a=e.maxArmor>0?Math.max(0,Math.min(100,e.armor/e.maxArmor*100)):0,o=document.getElementById("armor-fill");o&&(o.style.width=`${a}%`);const l=document.getElementById("armor-text");l&&(l.textContent=`${e.armor}/${e.maxArmor}`);const c=Kt(e.money,0);if(this.displayedMoney!==c){const P=c-this.displayedMoney,L=Math.abs(P)<5?P:Math.round(P*.25);this.displayedMoney+=L}const h=document.getElementById("hud-money");h&&(h.textContent=`$${this.displayedMoney}`);const u=document.getElementById("hud-remaining");u&&(u.textContent=`HOSTILES: ${e.remaining}`);const d=document.getElementById("hud-weapon");d&&(d.textContent=e.weaponName);const p=document.getElementById("hud-ammo");p&&(p.textContent=e.isReloading?"RELOADING...":`${e.mag} / ${e.reserve}`,p.classList.toggle("low-ammo",e.lowAmmo&&!e.isReloading));const g=document.getElementById("cnt-grenade");g&&(g.textContent=e.grenades);const x=document.getElementById("cnt-sentry");x&&(x.textContent=e.sentries);const m=document.getElementById("cnt-medkit");m&&(m.textContent=e.medkits);const f=document.getElementById("autofire-pill");if(f){const P=(e.aimAssistStrength||"low").toUpperCase();f.textContent=e.autoFire?`AUTO-FIRE: ON • AA: ${P}`:`AUTO-FIRE: OFF • AA: ${P}`,f.classList.toggle("on",e.autoFire)}const M=document.getElementById("obj-bar-wrap"),_=document.getElementById("obj-bar-text"),w=document.getElementById("obj-bar-fill");M&&_&&w&&(e.objText?(M.classList.remove("hidden"),_.textContent=e.objText,w.style.width=`${Math.max(0,Math.min(100,e.objProgress??0))}%`):M.classList.add("hidden"));const E=document.getElementById("combo-badge");if(E)if(e.comboCount>=2){E.classList.remove("hidden");const P=document.getElementById("combo-mult"),L=document.getElementById("combo-count");P&&(P.textContent=`${e.comboMult}x`),L&&(L.textContent=`${e.comboCount} STREAK`)}else E.classList.add("hidden");const T=document.getElementById("btn-roll");T&&(T.style.opacity=e.rollReadyRatio>=.99?"1":"0.45");const A=document.getElementById("fps-badge");A&&(A.textContent=`${e.fps} FPS`)}updateCrosshair(e,t,i,n=0,s=1,a=1,o=null,l=null){const c=document.getElementById("crosshair");if(!c)return;c.classList.toggle("on-target",e),c.classList.toggle("auto-firing",i);const h=Math.round(6+t*16);if(c.style.setProperty("--gap",`${h}px`),o!==null&&l!==null&&Number.isFinite(o)&&Number.isFinite(l)){const g=document.getElementById("obj-bar-wrap"),x=g&&typeof g.getBoundingClientRect=="function"?g.getBoundingClientRect():null,m=x&&x.bottom>0?Math.max(88,x.bottom+26):92,f=Math.max(28,Math.min(window.innerWidth-28,o)),M=Math.max(m,Math.min(window.innerHeight-36,l));c.style.left=`${f.toFixed(1)}px`,c.style.top=`${M.toFixed(1)}px`;const _=document.getElementById("hitmarker");_&&(_.style.left=`${f.toFixed(1)}px`,_.style.top=`${M.toFixed(1)}px`);const w=document.getElementById("kill-skull");w&&(w.style.left=`${f.toFixed(1)}px`,w.style.top=`${(M+34).toFixed(1)}px`)}const u=document.getElementById("xhair-reload-ring");u&&(n>0?(u.style.opacity="1",u.style.strokeDashoffset=`${(138.2*(1-n)).toFixed(1)}`):u.style.opacity="0");const d=document.getElementById("xhair-ammo-arc");if(d){const x=Math.max(0,Math.min(1,s));d.style.strokeDashoffset=`${(36*(1-x)).toFixed(1)}`,d.style.stroke=x<.25?"#ef4444":"#22d3ee"}const p=document.getElementById("xhair-roll-arc");if(p){const x=Math.max(0,Math.min(1,a));p.style.strokeDashoffset=`${(36*(1-x)).toFixed(1)}`,p.style.stroke=x>=.99?"#2dd4bf":"#f59e0b"}}triggerHitmarker(e){const t=document.getElementById("hitmarker");t&&(t.classList.remove("hidden","headshot"),e&&t.classList.add("headshot"),clearTimeout(this.hitmarkerTimer),this.hitmarkerTimer=setTimeout(()=>t.classList.add("hidden"),130))}triggerKillSkull(e){const t=document.getElementById("kill-skull");t&&(t.classList.remove("hidden","headshot","pop"),t.offsetWidth,e&&t.classList.add("headshot"),t.classList.add("pop"),clearTimeout(this.killSkullTimer),this.killSkullTimer=setTimeout(()=>t.classList.add("hidden"),460))}triggerPlayerDamage(e){const t=document.getElementById("damage-vignette"),i=document.getElementById("damage-indicator");t?.classList.add("active"),i&&(i.style.transform=`translate(-50%, -50%) rotate(${e}deg)`,i.classList.add("active")),clearTimeout(this.damageTimer),this.damageTimer=setTimeout(()=>{t?.classList.remove("active"),i?.classList.remove("active")},380)}drawRadar(e,t,i,n,s,a){const o=this.radarCtx;if(!o||!i)return;const l=96,h=l-6*2,u=Math.min(h/i.width,h/i.depth),d=l/2,p=l/2;o.clearRect(0,0,l,l),o.fillStyle="rgba(13, 28, 34, 0.88)",o.fillRect(0,0,l,l);const g=i.width*u,x=i.depth*u;o.fillStyle="rgba(26, 56, 64, 0.72)",o.fillRect(d-g/2,p-x/2,g,x),o.strokeStyle="rgba(45, 212, 191, 0.65)",o.lineWidth=1.4,o.strokeRect(d-g/2,p-x/2,g,x);const m=E=>d+E*u,f=E=>p+E*u;o.fillStyle="rgba(9, 17, 22, 0.92)";const M=i.colliders||[];for(let E=0;E<M.length;E++){const T=M[E];T.active!==!1&&o.fillRect(m(T.minX),f(T.minZ),Math.max(2,(T.maxX-T.minX)*u),Math.max(2,(T.maxZ-T.minZ)*u))}if(i.extractionZone){const E=i.extractionZone;o.strokeStyle="#22d3ee",o.lineWidth=1.5,o.beginPath(),o.arc(m(E.pos.x),f(E.pos.z),E.radius*u,0,Math.PI*2),o.stroke()}i.supplyCrate&&i.supplyCrate.alive&&(o.fillStyle="#38bdf8",o.fillRect(m(i.supplyCrate.pos.x)-3,f(i.supplyCrate.pos.z)-3,6,6));for(let E=0;E<a.length;E++)o.fillStyle="#22c55e",o.fillRect(m(a[E].pos.x)-1.5,f(a[E].pos.z)-1.5,3,3);for(let E=0;E<s.length;E++)o.fillStyle="#67e8f9",o.beginPath(),o.arc(m(s[E].pos.x),f(s[E].pos.z),2.5,0,Math.PI*2),o.fill();for(let E=0;E<n.length;E++){const T=n[E];T.state==="alive"&&(o.fillStyle=T.isBoss?"#c084fc":T.isElite?"#fb923c":"#f43f5e",o.beginPath(),o.arc(m(T.pos.x),f(T.pos.z),T.isBoss?3.5:2.1,0,Math.PI*2),o.fill())}const _=m(e.x),w=f(e.z);o.save(),o.translate(_,w),o.rotate(-t),o.fillStyle="#5eead4",o.beginPath(),o.moveTo(0,-4.5),o.lineTo(-3.2,3.2),o.lineTo(3.2,3.2),o.closePath(),o.fill(),o.restore()}showBossBar(e,t,i){document.getElementById("boss-bar-wrap")?.classList.remove("hidden");const n=document.getElementById("boss-name");n&&(n.textContent=e),this.updateBossBar(t,i)}updateBossBar(e,t){const i=Math.max(0,Math.min(100,e/Math.max(1,t)*100)),n=document.getElementById("boss-hp-fill");n&&(n.style.width=`${i}%`)}hideBossBar(){document.getElementById("boss-bar-wrap")?.classList.add("hidden")}showPerkDraft(e){this._hideAllScreens(),this.screens.perks?.classList.remove("hidden");const t=document.getElementById("perk-cards");if(t){t.innerHTML="";for(const i of e){const n=this.game.getPerkCount(i.id),s=document.createElement("button");s.className="perk-card",s.innerHTML=`
        <div class="perk-icon">${i.icon||"★"}</div>
        <div class="perk-name">${i.name}</div>
        <div class="perk-desc">${i.description}</div>
        ${n>0?`<div class="perk-stack">OWNED: x${n}</div>`:""}
      `,s.onclick=()=>this.game.selectPerk(i.id),t.appendChild(s)}}}buyWeapon(e){const t=this.game.save,i=Dt.weapons.find(a=>a.id===e);if(!i||t.unlockedWeapons.includes(e))return!1;const n=i.price;if(!this.game.spendMoney(n))return!1;t.unlockedWeapons.push(e);const s=this.game.getWeaponStats(e);return this.game.ammoState[e]={mag:s.magSize,reserve:this.game.getReserveCapacity(i.reserveAmmo)},this.game.equipWeapon(e),this.game.audio.playBuy(),tt.save(t),!0}buyWeaponFirepower(e){const t=this.game.save,i=Dt.weapons.find(a=>a.id===e),n=t.weaponUpgrades?.[e];if(!i||!n||!t.unlockedWeapons.includes(e))return!1;const s=i.firepowerCosts[n.firepower];return s===void 0||!this.game.spendMoney(s)?!1:(n.firepower++,this.game.audio.playBuy(),this.game.previewWeapon(e),tt.save(t),!0)}buyWeaponHandling(e){const t=this.game.save,i=Dt.weapons.find(o=>o.id===e),n=t.weaponUpgrades?.[e];if(!i||!n||!t.unlockedWeapons.includes(e))return!1;const s=i.handlingCosts[n.handling];if(s===void 0||!this.game.spendMoney(s))return!1;n.handling++;const a=this.game.getWeaponStats(e);return this.game.ammoState[e]&&(this.game.ammoState[e].mag=a.magSize),this.game.audio.playBuy(),this.game.previewWeapon(e),tt.save(t),!0}buyWeaponMod(e){const t=this.game.save,i=Dt.weapons.find(a=>a.id===e),n=t.weaponUpgrades?.[e];if(!i||!i.specialMod||!n||n.mod||!t.unlockedWeapons.includes(e)||!this.game.spendMoney(i.specialMod.cost))return!1;n.mod=!0;const s=this.game.getWeaponStats(e);return this.game.ammoState[e]&&(this.game.ammoState[e].mag=s.magSize),this.game.audio.playBuy(),this.game.previewWeapon(e),tt.save(t),!0}buySupply(e){const t=this.game.save,i=Tt.items.find(n=>n.id===e);return!i||e==="grenade"&&t.grenades>=i.maxCarry||e==="sentry"&&t.sentries>=i.maxCarry||e==="medkit"&&t.medkits>=i.maxCarry||e==="armor_repair"&&(this.game.playerMaxArmor<=0||this.game.playerArmor>=this.game.playerMaxArmor)||!this.game.spendMoney(i.price)?!1:(e==="grenade"?t.grenades++:e==="sentry"?t.sentries++:e==="medkit"?t.medkits++:e==="ammo_pack"?this.game.refillAllAmmo():e==="armor_repair"&&(this.game.playerArmor=this.game.playerMaxArmor),this.game.audio.playBuy(),tt.save(t),!0)}buyNextArmorTier(){const e=this.game.save,t=Tt.armorTiers[e.armorLevel+1];return!t||!this.game.spendMoney(t.price)?!1:(e.armorLevel++,this.game.playerMaxArmor=t.maxArmor,this.game.playerArmor=t.maxArmor,e.armor=t.maxArmor,this.game.audio.playBuy(),tt.save(e),!0)}buyCharacterUpgrade(e){const t=this.game.save,i=(Tt.characterUpgrades||[]).find(a=>a.id===e);if(!i)return!1;t.characterUpgrades||(t.characterUpgrades={vitality:0,agility:0,tactical_rig:0,nano_shield:0});const n=t.characterUpgrades[e]||0,s=i.prices[n];return s===void 0||!this.game.spendMoney(s)?!1:(t.characterUpgrades[e]=n+1,this.game.playerMaxHp=this.game.getPlayerMaxHp(),e==="vitality"&&(this.game.playerHp=Math.min(this.game.playerMaxHp,this.game.playerHp+20)),e==="tactical_rig"&&this.game.refillAllAmmo(),this.game.audio.playBuy(),tt.save(t),!0)}buyOrEquipGunSkin(e){const t=this.game.save,i=(ii.gunSkins||[]).find(n=>n.id===e);if(!i)return!1;if(Array.isArray(t.ownedGunSkins)||(t.ownedGunSkins=["default"]),!t.ownedGunSkins.includes(e)){if(!this.game.spendMoney(i.price||0))return!1;t.ownedGunSkins.push(e),this.game.audio.playBuy()}return t.customization.gunSkin=e,this.game.refreshPreviewSurvivor(),tt.save(t),!0}buyOrEquipOutfit(e){const t=this.game.save,i=(ii.outfits||[]).find(n=>n.id===e);if(!i)return!1;if(Array.isArray(t.ownedOutfits)||(t.ownedOutfits=["ranger","swat","desert","crimson","arctic"]),!t.ownedOutfits.includes(e)){if(!this.game.spendMoney(i.price||0))return!1;t.ownedOutfits.push(e),this.game.audio.playBuy()}return t.customization.outfit=e,this.game.refreshPreviewSurvivor(),tt.save(t),!0}buyOrEquipHeadgear(e){const t=this.game.save,i=(ii.headgear||[]).find(n=>n.id===e);if(!i)return!1;if(Array.isArray(t.ownedHeadgear)||(t.ownedHeadgear=["helmet","visor","cap","none"]),!t.ownedHeadgear.includes(e)){if(!this.game.spendMoney(i.price||0))return!1;t.ownedHeadgear.push(e),this.game.audio.playBuy()}return t.customization.headgear=e,this.game.refreshPreviewSurvivor(),tt.save(t),!0}showShop(e=0,t=!1){this._hideAllScreens(),this.screens.shop?.classList.remove("hidden"),this.game?.setPreviewCameraMode?.("shop");const i=t?`ENDLESS WAVE ${this.game.endlessWave}`:`LEVEL ${this.game.save.level}`,n=document.getElementById("shop-title");n&&(n.textContent=e>0?`SECTOR CLEAR (+$${e}) — ARMORY`:"ARMORY");const s=document.getElementById("btn-next-level");s&&(s.textContent=`DEPLOY ${i} ▶`),this.game.previewWeapon(this.game.save.equippedWeapon),this._renderShop()}_renderShop(){const e=this.game.save;e.money=Kt(e.money,0);const t=document.getElementById("shop-money");t&&(t.textContent=`$${e.money}`),document.getElementById("tab-weapons")?.classList.toggle("active",this.shopTab==="weapons"),document.getElementById("tab-character")?.classList.toggle("active",this.shopTab==="character"),document.getElementById("tab-supplies")?.classList.toggle("active",this.shopTab==="supplies");const i=document.getElementById("shop-grid");if(!i)return;i.innerHTML="";const n=(ii.gunSkins||[]).find(s=>s.id===e.customization?.gunSkin)||null;if(this.shopTab==="weapons"){const s=this.game.getWeaponStats(e.equippedWeapon);for(const a of Dt.weapons){const o=e.unlockedWeapons.includes(a.id),l=e.equippedWeapon===a.id,c=this.game.getWeaponStats(a.id),h=a.firepowerCosts[c.firepowerLevel],u=a.handlingCosts[c.handlingLevel],d=c.damage-s.damage,p=+(c.fireRate-s.fireRate).toFixed(1),g=c.magSize-s.magSize,x=(_,w,E,T)=>{const A=Math.min(100,Math.round(w/E*100)),P=T>0?`<span class="stat-up">+${T}</span>`:T<0?`<span class="stat-dn">${T}</span>`:"";return`
            <div class="stat-bar-row">
              <span>${_}</span>
              <div class="stat-track"><div class="stat-fill" style="width:${A}%"></div></div>
              <span class="stat-val">${w} ${P}</span>
            </div>`},m=document.createElement("div");m.className=`shop-card ${l?"equipped":""}`,m.onclick=()=>this.game.previewWeapon(a.id);const f=fi.weapon(a.id,n);m.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${f}" alt="${a.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${a.name}</div>
                <div class="sc-tag">${l?"EQUIPPED":o?"OWNED":`$${a.price}`}</div>
              </div>
              <div class="sc-desc">${a.description}</div>
            </div>
          </div>
          <div class="stat-bars">
            ${x("DMG",c.damage,260,l?0:d)}
            ${x("ROF",+c.fireRate.toFixed(1),15,l?0:p)}
            ${x("MAG",c.magSize,130,l?0:g)}
          </div>
          <div class="sc-actions"></div>
        `;const M=m.querySelector(".sc-actions");if(o){if(!l){const E=document.createElement("button");E.className="btn btn-secondary btn-sm",E.textContent="EQUIP",E.onclick=T=>{T.stopPropagation(),this.game.equipWeapon(a.id),tt.save(e),this._renderShop()},M.appendChild(E)}const _=document.createElement("button");_.className="btn btn-accent btn-sm btn-with-icon",_.innerHTML=`<img class="btn-mini-ico" src="${fi.upgradeTrack("firepower")}" alt="" /><span>${h!==void 0?`FP ${c.firepowerLevel+1} $${h}`:"FP MAX"}</span>`,_.disabled=h===void 0||e.money<h,_.onclick=E=>{E.stopPropagation(),this.buyWeaponFirepower(a.id)&&this._renderShop()},M.appendChild(_);const w=document.createElement("button");if(w.className="btn btn-accent btn-sm btn-with-icon",w.innerHTML=`<img class="btn-mini-ico" src="${fi.upgradeTrack("handling")}" alt="" /><span>${u!==void 0?`HND ${c.handlingLevel+1} $${u}`:"HND MAX"}</span>`,w.disabled=u===void 0||e.money<u,w.onclick=E=>{E.stopPropagation(),this.buyWeaponHandling(a.id)&&this._renderShop()},M.appendChild(w),a.specialMod){const E=document.createElement("button");E.className="btn btn-mod btn-sm btn-with-icon",E.innerHTML=`<img class="btn-mini-ico" src="${fi.upgradeTrack("mod")}" alt="" /><span>${c.hasMod?`✓ ${a.specialMod.name}`:`${a.specialMod.name} $${a.specialMod.cost}`}</span>`,E.disabled=c.hasMod||e.money<a.specialMod.cost,E.onclick=T=>{T.stopPropagation(),this.buyWeaponMod(a.id)&&this._renderShop()},M.appendChild(E)}}else{const _=document.createElement("button");_.className="btn btn-primary btn-sm",_.textContent=`BUY $${a.price}`,_.disabled=e.money<a.price,_.onclick=w=>{w.stopPropagation(),this.buyWeapon(a.id)&&this._renderShop()},M.appendChild(_)}i.appendChild(m)}}else if(this.shopTab==="character")for(const s of Tt.characterUpgrades||[]){const a=e.characterUpgrades?.[s.id]||0,o=s.prices[a],l=o===void 0,c=Array.from({length:s.maxLevel},(d,p)=>`<span class="tier-pip ${p<a?"filled":""}"></span>`).join(""),h=document.createElement("div");h.className=`shop-card ${l?"equipped":""}`,h.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${fi.characterUpgrade(s.id)}" alt="${s.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${s.name}</div>
                <div class="sc-tag">${l?"MAXED":`$${o}`}</div>
              </div>
              <div class="sc-desc">${s.description}</div>
              <div class="tier-row">
                <span class="tier-label">TIER ${a}/${s.maxLevel} • ${s.effectPerTier}</span>
                <div class="tier-pips">${c}</div>
              </div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const u=document.createElement("button");u.className="btn btn-accent btn-sm",u.textContent=l?"MAX LEVEL":`UPGRADE TIER ${a+1} — $${o}`,u.disabled=l||e.money<o,u.onclick=()=>{this.buyCharacterUpgrade(s.id)&&this._renderShop()},h.querySelector(".sc-actions").appendChild(u),i.appendChild(h)}else{for(const l of Tt.items){const c=document.createElement("div");c.className="shop-card";let h="",u=e.money>=l.price;l.id==="grenade"?(h=`OWNED: ${e.grenades}/${l.maxCarry}`,e.grenades>=l.maxCarry&&(u=!1)):l.id==="sentry"?(h=`OWNED: ${e.sentries}/${l.maxCarry}`,e.sentries>=l.maxCarry&&(u=!1)):l.id==="medkit"?(h=`OWNED: ${e.medkits}/${l.maxCarry}`,e.medkits>=l.maxCarry&&(u=!1)):l.id==="armor_repair"?(h=this.game.playerMaxArmor>0?`ARMOR: ${Math.ceil(this.game.playerArmor)}/${this.game.playerMaxArmor}`:"EQUIP AN ARMOR VEST FIRST",(this.game.playerMaxArmor<=0||this.game.playerArmor>=this.game.playerMaxArmor)&&(u=!1)):l.id==="ammo_pack"&&(h="REFILLS ALL UNLOCKED GUNS"),c.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${fi.supply(l.id)}" alt="${l.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${l.name}</div>
                <div class="sc-tag">$${l.price}</div>
              </div>
              <div class="sc-desc">${l.description}</div>
              <div class="sc-stats">${h}</div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const d=document.createElement("button");d.className="btn btn-primary btn-sm",d.textContent=`BUY $${l.price}`,d.disabled=!u,d.onclick=()=>{this.buySupply(l.id)&&this._renderShop()},c.querySelector(".sc-actions").appendChild(d),i.appendChild(c)}const s=Tt.armorTiers[e.armorLevel+1],a=Tt.armorTiers[e.armorLevel]||Tt.armorTiers[0],o=document.createElement("div");if(o.className=`shop-card ${s?"":"equipped"}`,o.innerHTML=`
        <div class="sc-top-visual">
          <img class="sc-thumb" src="${fi.armor(s?s.level:a.level)}" alt="Armor" />
          <div class="sc-title-block">
            <div class="sc-head">
              <div class="sc-name">${s?s.name:a.name+" (MAX)"}</div>
              <div class="sc-tag">${s?`$${s.price}`:"MAXED"}</div>
            </div>
            <div class="sc-desc">Armor Capacity: ${a.maxArmor}${s?` → ${s.maxArmor} SH`:" SH (MAX)"}</div>
          </div>
        </div>
        <div class="sc-actions"></div>
      `,s){const l=document.createElement("button");l.className="btn btn-accent btn-sm",l.textContent=`UPGRADE ARMOR $${s.price}`,l.disabled=e.money<s.price,l.onclick=()=>{this.buyNextArmorTier()&&this._renderShop()},o.querySelector(".sc-actions").appendChild(l)}i.appendChild(o)}}showLevels(){this._hideAllScreens(),this.screens.levels?.classList.remove("hidden");const e=document.getElementById("levels-grid");if(!e)return;e.innerHTML="";const t=this.game.save.highestLevel||1;for(let i=1;i<=pt.totalLevels;i++){const n=i<=t,s=i%pt.bossEveryLevels===0,a=document.createElement("button");a.className=`lvl-cell ${n?"unlocked":"locked"} ${s?"boss":""} ${i===this.game.save.level?"current":""}`,a.disabled=!n,a.textContent=s?`${i}★`:`${i}`,n&&(a.onclick=()=>this.game.startLevel(i)),e.appendChild(a)}}showCustomize(){this._hideAllScreens(),this.screens.customize?.classList.remove("hidden"),this.game?.setPreviewCameraMode?.("customize"),this._renderCustomize()}_renderCustomize(){const e=this.game.save;e.money=Kt(e.money,0);const t=e.customization,i=document.getElementById("cust-money");i&&(i.textContent=`$${e.money}`),document.getElementById("ctab-gunskins")?.classList.toggle("active",this.customizeTab==="gunskins"),document.getElementById("ctab-outfits")?.classList.toggle("active",this.customizeTab==="outfits"),document.getElementById("ctab-gear")?.classList.toggle("active",this.customizeTab==="gear");const n=document.getElementById("cust-content");if(n)if(n.innerHTML="",this.customizeTab==="gunskins"){const s=Array.isArray(e.ownedGunSkins)?e.ownedGunSkins:["default"];for(const a of ii.gunSkins||[]){const o=s.includes(a.id)||(a.price||0)===0,l=(t.gunSkin||"default")===a.id,c=a.set==="christmas"?'<span class="holiday-pill">🎄 CHRISTMAS SET</span>':"",h=document.createElement("div");h.className=`shop-card ${l?"equipped":""}`,h.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${fi.gunSkin(a)}" alt="${a.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${a.name} ${c}</div>
                <div class="sc-tag">${l?"EQUIPPED":o?"OWNED":`$${a.price}`}</div>
              </div>
              <div class="sc-desc">${a.desc||""}</div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const u=document.createElement("button");u.className=l?"btn btn-secondary btn-sm":o?"btn btn-accent btn-sm":"btn btn-primary btn-sm",u.textContent=l?"EQUIPPED":o?"EQUIP SKIN":`BUY SKIN $${a.price}`,u.disabled=l||!o&&e.money<a.price,u.onclick=()=>{this.buyOrEquipGunSkin(a.id)&&this._renderCustomize()},h.querySelector(".sc-actions").appendChild(u),n.appendChild(h)}}else if(this.customizeTab==="outfits"){const s=Array.isArray(e.ownedOutfits)?e.ownedOutfits:["ranger","swat","desert","crimson","arctic"];for(const a of ii.outfits||[]){const o=s.includes(a.id)||(a.price||0)===0,l=t.outfit===a.id,c=a.set==="christmas"?'<span class="holiday-pill">🎄 CHRISTMAS SET</span>':"",h=document.createElement("div");h.className=`shop-card ${l?"equipped":""}`,h.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${fi.outfit(a)}" alt="${a.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${a.name} ${c}</div>
                <div class="sc-tag">${l?"EQUIPPED":o?"OWNED":`$${a.price}`}</div>
              </div>
              <div class="sc-desc">${a.desc||""}</div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const u=document.createElement("button");u.className=l?"btn btn-secondary btn-sm":o?"btn btn-accent btn-sm":"btn btn-primary btn-sm",u.textContent=l?"EQUIPPED":o?"EQUIP OUTFIT":`BUY OUTFIT $${a.price}`,u.disabled=l||!o&&e.money<a.price,u.onclick=()=>{this.buyOrEquipOutfit(a.id)&&this._renderCustomize()},h.querySelector(".sc-actions").appendChild(u),n.appendChild(h)}}else{const s=Array.isArray(e.ownedHeadgear)?e.ownedHeadgear:["helmet","visor","cap","none"];for(const o of ii.headgear||[]){const l=s.includes(o.id)||(o.price||0)===0,c=t.headgear===o.id,h=o.set==="christmas"?'<span class="holiday-pill">🎄 CHRISTMAS</span>':"",u=document.createElement("div");u.className=`shop-card ${c?"equipped":""}`,u.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${fi.headgear(o)}" alt="${o.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${o.name} ${h}</div>
                <div class="sc-tag">${c?"EQUIPPED":l?"OWNED":`$${o.price}`}</div>
              </div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const d=document.createElement("button");d.className=c?"btn btn-secondary btn-sm":l?"btn btn-accent btn-sm":"btn btn-primary btn-sm",d.textContent=c?"EQUIPPED":l?"EQUIP":`BUY $${o.price}`,d.disabled=c||!l&&e.money<o.price,d.onclick=()=>{this.buyOrEquipHeadgear(o.id)&&this._renderCustomize()},u.querySelector(".sc-actions").appendChild(d),n.appendChild(u)}const a=(o,l,c)=>{const h=document.createElement("div");h.className="shop-card",h.innerHTML=`<div class="sc-name" style="margin-bottom:8px;">${o}</div><div class="swatches"></div>`;const u=h.querySelector(".swatches");for(const d of l||[]){const p=document.createElement("button");p.className=`swatch ${t[c]===d.id?"active":""}`,p.style.background=d.color,p.title=d.name,p.setAttribute("aria-label",d.name),p.onclick=()=>{t[c]=d.id,tt.save(e),this.game.refreshPreviewSurvivor(),this._renderCustomize()},u.appendChild(p)}n.appendChild(h)};a("SKIN TONE",ii.skinTones,"skin"),a("VISOR / ACCENT GLOW",ii.accentColors,"accent")}}showControls(e="title"){this.controlsReturnTo=e,this._hideAllScreens(),this.screens.controls?.classList.remove("hidden")}showSettings(e="title"){this.settingsReturnTo=e,this._hideAllScreens(),this.screens.settings?.classList.remove("hidden");const t=this.game.save.settings,i=(a,o,l="value")=>{const c=document.getElementById(a);c&&(c[l]=o)};i("set-autofire",!!t.autoFire,"checked"),i("set-aimassist",t.aimAssistStrength||"low","value"),i("set-haptics",t.haptics!==!1,"checked"),i("set-autoscale",t.autoScaleQuality!==!1,"checked"),i("set-fps",String(t.fpsCap||120),"value"),i("set-quality",t.graphicsQuality,"value"),i("set-sens",t.sensitivity,"value"),i("set-vol",t.volume,"value");const n=document.getElementById("set-sens-val");n&&(n.textContent=`${Math.round(t.sensitivity*100)}%`);const s=document.getElementById("set-vol-val");s&&(s.textContent=`${Math.round(t.volume*100)}%`)}_getHudLayout(){return this.game.save.hudLayout||(this.game.save.hudLayout={scale:1,positions:{}}),this.game.save.hudLayout.positions||(this.game.save.hudLayout.positions={}),this.game.save.hudLayout}_applySavedHudLayout(){const e=this._getHudLayout(),t=e.scale||1;for(const i of vo){const n=document.getElementById(i);if(!n)continue;n.style.transform=`scale(${t})`;const s=e.positions[i];s?(n.style.left=`${s.x}%`,n.style.top=`${s.y}%`,n.style.right="auto",n.style.bottom="auto"):(n.style.left="",n.style.top="",n.style.right="",n.style.bottom="")}}showHudEditor(){this._hideAllScreens(),this.screens.hudEditor?.classList.remove("hidden");const e=document.getElementById("hud-editor-stage");if(!e)return;e.innerHTML="";const t=this._getHudLayout(),i=document.getElementById("hud-scale-slider"),n=document.getElementById("hud-scale-val");i&&(i.value=t.scale||1),n&&(n.textContent=`${Math.round((t.scale||1)*100)}%`);const s={"btn-fire":{x:84,y:66,text:"FIRE"},"btn-ads":{x:85,y:48,text:"ADS"},"btn-roll":{x:73,y:76,text:"ROLL"},"btn-reload":{x:74,y:56,text:"RLD"},"btn-knife":{x:64,y:68,text:"KNIFE"},"btn-grenade":{x:54,y:78,text:"GRN"},"btn-sentry":{x:45,y:78,text:"SNT"},"btn-medkit":{x:36,y:78,text:"MED"}},a=[];for(const o of vo){const l=t.positions[o]||s[o],c=document.createElement("div");c.className=`hud-drag-proxy ${o==="btn-fire"?"proxy-fire":""}`,c.textContent=s[o].text,c.style.left=`${l.x}%`,c.style.top=`${l.y}%`,c.style.transform=`scale(${t.scale||1})`,c.dataset.btnId=o;let h=!1;const u=(d,p)=>{const g=Math.max(5,Math.min(92,d/window.innerWidth*100)),x=Math.max(15,Math.min(88,p/window.innerHeight*100));c.style.left=`${g.toFixed(1)}%`,c.style.top=`${x.toFixed(1)}%`,t.positions[o]={x:+g.toFixed(1),y:+x.toFixed(1)}};c.addEventListener("pointerdown",d=>{d.preventDefault(),h=!0,c.setPointerCapture?.(d.pointerId)}),c.addEventListener("pointermove",d=>{h&&u(d.clientX,d.clientY)}),c.addEventListener("pointerup",()=>{h=!1}),e.appendChild(c),a.push(c)}i&&(i.oninput=o=>{const l=parseFloat(o.target.value);t.scale=l,n&&(n.textContent=`${Math.round(l*100)}%`),a.forEach(c=>{c.style.transform=`scale(${l})`})})}showPause(){this.screens.pause?.classList.remove("hidden")}hidePause(){this.screens.pause?.classList.add("hidden")}showGameOver(e,t,i,n=!1){this._hideAllScreens(),this.screens.gameover?.classList.remove("hidden");const s=document.getElementById("go-stats");s&&(s.textContent=n?`Fell on ${e}  •  Kills: ${t}  •  Score: $${i}`:`Fell on ${e}  •  Kills this wave: ${t}  •  Cash restored to $${Kt(i,0)}`);const a=document.getElementById("btn-retry");a&&(a.textContent=n?"PLAY ENDLESS AGAIN":"RETRY LEVEL")}showVictory(e){this._hideAllScreens(),this.screens.victory?.classList.remove("hidden");const t=document.getElementById("vic-stats");t&&(t.textContent=`ALL 100 LEVELS CLEARED!  Total Kills: ${e.totalKills}  •  Headshots: ${e.totalHeadshots}`)}_bindButtons(){const e=(s,a)=>{const o=document.getElementById(s);o&&(o.onclick=a)};e("btn-continue",()=>this.game.startLevel(this.game.save.level)),e("btn-newrun",()=>{this.game.save.level>1&&typeof confirm=="function"&&!confirm("Start a brand new campaign from Level 1?")||this.game.newRun()}),e("btn-levels",()=>this.showLevels()),e("btn-levels-back",()=>this.showTitle()),e("btn-endless",()=>this.game.startEndless()),e("btn-customize",()=>this.showCustomize()),e("btn-controls-title",()=>this.showControls("title")),e("btn-controls-pause",()=>this.showControls("pause")),e("btn-settings-title",()=>this.showSettings("title")),e("btn-bot-title",()=>this.game.togglePlaytestBot(!0)),e("btn-bot-hud",()=>this.game.togglePlaytestBot()),e("btn-pause",()=>this.game.pauseGame()),e("btn-resume",()=>this.game.resumeGame()),e("btn-settings-pause",()=>this.showSettings("pause")),e("btn-quit-title",()=>this.game.returnToTitle()),e("tab-weapons",()=>{this.shopTab="weapons",this._renderShop()}),e("tab-character",()=>{this.shopTab="character",this._renderShop()}),e("tab-supplies",()=>{this.shopTab="supplies",this._renderShop()}),e("btn-next-level",()=>this.game.deployNextFromShop()),e("ctab-gunskins",()=>{this.customizeTab="gunskins",this._renderCustomize()}),e("ctab-outfits",()=>{this.customizeTab="outfits",this._renderCustomize()}),e("ctab-gear",()=>{this.customizeTab="gear",this._renderCustomize()}),e("btn-cust-back",()=>this.showTitle());const t=()=>{this.controlsReturnTo==="pause"?(this._hideAllScreens(),this.screens.hud?.classList.remove("hidden"),this.screens.pause?.classList.remove("hidden")):this.showTitle()};e("btn-controls-back",t),e("btn-controls-done",t),e("btn-controls-hud-editor",()=>{this.settingsReturnTo=this.controlsReturnTo,this.showHudEditor()}),e("btn-set-back",()=>{tt.save(this.game.save),this.settingsReturnTo==="pause"?(this._hideAllScreens(),this.screens.hud?.classList.remove("hidden"),this.screens.pause?.classList.remove("hidden")):this.showTitle()}),e("btn-open-hud-editor",()=>this.showHudEditor()),e("btn-hud-reset",()=>{this.game.save.hudLayout={scale:1,positions:{}},tt.save(this.game.save),this._applySavedHudLayout(),this.showHudEditor()}),e("btn-hud-save",()=>{tt.save(this.game.save),this._applySavedHudLayout(),this.showSettings(this.settingsReturnTo)}),e("btn-retry",()=>{this.game.gameMode==="endless"?this.game.startEndless():this.game.startLevel(this.game.save.level)}),e("btn-go-title",()=>this.game.returnToTitle()),e("btn-vic-title",()=>this.game.returnToTitle());const i=(s,a)=>{const o=document.getElementById(s);o&&(o.onchange=a)},n=(s,a)=>{const o=document.getElementById(s);o&&(o.oninput=a)};i("set-autofire",s=>{this.game.save.settings.autoFire=s.target.checked,tt.save(this.game.save)}),i("set-aimassist",s=>{this.game.save.settings.aimAssistStrength=s.target.value,tt.save(this.game.save)}),i("set-haptics",s=>{this.game.save.settings.haptics=s.target.checked,this.game.input.setHaptics(s.target.checked),tt.save(this.game.save)}),i("set-autoscale",s=>{this.game.save.settings.autoScaleQuality=s.target.checked,tt.save(this.game.save)}),i("set-fps",s=>{this.game.save.settings.fpsCap=parseInt(s.target.value,10)||120,tt.save(this.game.save)}),i("set-quality",s=>{this.game.applyGraphicsQuality(s.target.value),tt.save(this.game.save)}),n("set-sens",s=>{const a=parseFloat(s.target.value);this.game.save.settings.sensitivity=a,this.game.input.setSensitivity(a);const o=document.getElementById("set-sens-val");o&&(o.textContent=`${Math.round(a*100)}%`)}),n("set-vol",s=>{const a=parseFloat(s.target.value);this.game.save.settings.volume=a,this.game.audio.setVolume(a);const o=document.getElementById("set-vol-val");o&&(o.textContent=`${Math.round(a*100)}%`)})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ja="169",Jc=0,xo=1,Qc=2,eh=0,Al=1,Cl=2,Ri=3,Xi=0,Vt=1,Gt=2,Hi=0,Nn=1,gi=2,_o=3,yo=4,th=5,rn=100,ih=101,nh=102,sh=103,rh=104,ah=200,oh=201,lh=202,ch=203,ha=204,da=205,hh=206,dh=207,uh=208,fh=209,ph=210,mh=211,gh=212,vh=213,xh=214,ua=0,fa=1,pa=2,Bn=3,ma=4,ga=5,va=6,xa=7,Rl=0,_h=1,yh=2,Gi=0,Mh=1,Sh=2,bh=3,Pl=4,wh=5,Th=6,Eh=7,Ll=300,zn=301,On=302,_a=303,ya=304,mr=306,fs=1e3,jt=1001,Ma=1002,Xt=1003,Ah=1004,bs=1005,di=1006,br=1007,ln=1008,Li=1009,Dl=1010,Il=1011,ps=1012,Qa=1013,hn=1014,xi=1015,gs=1016,eo=1017,to=1018,Hn=1020,Ul=35902,Nl=1021,kl=1022,ui=1023,Fl=1024,Bl=1025,kn=1026,Gn=1027,io=1028,no=1029,zl=1030,so=1031,ro=1033,Qs=33776,er=33777,tr=33778,ir=33779,Sa=35840,ba=35841,wa=35842,Ta=35843,Ea=36196,Aa=37492,Ca=37496,Ra=37808,Pa=37809,La=37810,Da=37811,Ia=37812,Ua=37813,Na=37814,ka=37815,Fa=37816,Ba=37817,za=37818,Oa=37819,Ha=37820,Ga=37821,nr=36492,Va=36494,Wa=36495,Ol=36283,Xa=36284,Ya=36285,$a=36286,Ch=3200,Rh=3201,Hl=0,Ph=1,Oi="",ni="srgb",$i="srgb-linear",ao="display-p3",gr="display-p3-linear",lr="linear",mt="srgb",cr="rec709",hr="p3",pn=7680,Mo=519,Lh=512,Dh=513,Ih=514,Gl=515,Uh=516,Nh=517,kh=518,Fh=519,qa=35044,wr=35048,So="300 es",Pi=2e3,dr=2001;class Xn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tr=Math.PI/180,ur=180/Math.PI;function Vi(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[r&255]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function It(r,e,t){return Math.max(e,Math.min(t,r))}function Bh(r,e){return(r%e+e)%e}function Er(r,e,t){return(1-t)*r+t*e}function vi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class pe{constructor(e=0,t=0){pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,t,i,n,s,a,o,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=n[0],m=n[3],f=n[6],M=n[1],_=n[4],w=n[7],E=n[2],T=n[5],A=n[8];return s[0]=a*x+o*M+l*E,s[3]=a*m+o*_+l*T,s[6]=a*f+o*w+l*A,s[1]=c*x+h*M+u*E,s[4]=c*m+h*_+u*T,s[7]=c*f+h*w+u*A,s[2]=d*x+p*M+g*E,s[5]=d*m+p*_+g*T,s[8]=d*f+p*w+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,g=t*u+i*d+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(h*t-n*l)*x,e[5]=(n*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ar.makeScale(e,t)),this}rotate(e){return this.premultiply(Ar.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ar.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ar=new Oe;function Vl(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function fr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zh(){const r=fr("canvas");return r.style.display="block",r}const bo={};function sr(r){r in bo||(bo[r]=!0,console.warn(r))}function Oh(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Hh(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gh(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const wo=new Oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),To=new Oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Kn={[$i]:{transfer:lr,primaries:cr,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r,fromReference:r=>r},[ni]:{transfer:mt,primaries:cr,luminanceCoefficients:[.2126,.7152,.0722],toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[gr]:{transfer:lr,primaries:hr,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.applyMatrix3(To),fromReference:r=>r.applyMatrix3(wo)},[ao]:{transfer:mt,primaries:hr,luminanceCoefficients:[.2289,.6917,.0793],toReference:r=>r.convertSRGBToLinear().applyMatrix3(To),fromReference:r=>r.applyMatrix3(wo).convertLinearToSRGB()}},Vh=new Set([$i,gr]),rt={enabled:!0,_workingColorSpace:$i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Vh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;const i=Kn[e].toReference,n=Kn[t].fromReference;return n(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Kn[r].primaries},getTransfer:function(r){return r===Oi?lr:Kn[r].transfer},getLuminanceCoefficients:function(r,e=this._workingColorSpace){return r.fromArray(Kn[e].luminanceCoefficients)}};function Fn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Cr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let mn;class Wh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{mn===void 0&&(mn=fr("canvas")),mn.width=e.width,mn.height=e.height;const i=mn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=mn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Fn(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fn(t[i]/255)*255):t[i]=Fn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xh=0;class Wl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Rr(n[a].image)):s.push(Rr(n[a]))}else s=Rr(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Rr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Wh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yh=0;class Bt extends Xn{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=jt,n=jt,s=di,a=ln,o=ui,l=Li,c=Bt.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Vi(),this.name="",this.source=new Wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case jt:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case jt:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Ll;Bt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,n=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,w=(p+1)/2,E=(f+1)/2,T=(h+d)/4,A=(u+x)/4,P=(g+m)/4;return _>w&&_>E?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=T/i,s=A/i):w>E?w<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(w),i=T/n,s=P/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=A/s,n=P/s),this.set(i,n,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $h extends Xn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Bt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Wl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dn extends $h{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xl extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qh extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vs{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*x,M=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const E=Math.sqrt(_),T=Math.atan2(E,f*M);m=Math.sin(m*T)/E,o=Math.sin(o*T)/E}const w=o*M;if(l=l*m+d*w,c=c*m+p*w,h=h*m+g*w,u=u*m+x*w,m===1-o){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,i=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pr.copy(this).projectOnVector(e),this.sub(Pr)}reflect(e){return this.sub(Pr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pr=new R,Eo=new vs;class un{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(s,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ws.copy(i.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}const n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jn),Ts.subVectors(this.max,jn),gn.subVectors(e.a,jn),vn.subVectors(e.b,jn),xn.subVectors(e.c,jn),Ii.subVectors(vn,gn),Ui.subVectors(xn,vn),qi.subVectors(gn,xn);let t=[0,-Ii.z,Ii.y,0,-Ui.z,Ui.y,0,-qi.z,qi.y,Ii.z,0,-Ii.x,Ui.z,0,-Ui.x,qi.z,0,-qi.x,-Ii.y,Ii.x,0,-Ui.y,Ui.x,0,-qi.y,qi.x,0];return!Lr(t,gn,vn,xn,Ts)||(t=[1,0,0,0,1,0,0,0,1],!Lr(t,gn,vn,xn,Ts))?!1:(Es.crossVectors(Ii,Ui),t=[Es.x,Es.y,Es.z],Lr(t,gn,vn,xn,Ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new R,new R,new R,new R,new R,new R,new R,new R],li=new R,ws=new un,gn=new R,vn=new R,xn=new R,Ii=new R,Ui=new R,qi=new R,jn=new R,Ts=new R,Es=new R,Zi=new R;function Lr(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Zi.fromArray(r,s);const o=n.x*Math.abs(Zi.x)+n.y*Math.abs(Zi.y)+n.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Zh=new un,Jn=new R,Dr=new R;class xs{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Zh.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jn.subVectors(e,this.center);const t=Jn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Jn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jn.copy(e.center).add(Dr)),this.expandByPoint(Jn.copy(e.center).sub(Dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new R,Ir=new R,As=new R,Ni=new R,Ur=new R,Cs=new R,Nr=new R;class Yl{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ir.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Ir);const s=e.distanceTo(t)*.5,a=-this.direction.dot(As),o=Ni.dot(this.direction),l=-Ni.dot(As),c=Ni.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ir).addScaledVector(As,d),p}intersectSphere(e,t){wi.subVectors(e.center,this.origin);const i=wi.dot(this.direction),n=wi.dot(wi)-i*i,s=e.radius*e.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,n,s){Ur.subVectors(t,e),Cs.subVectors(i,e),Nr.crossVectors(Ur,Cs);let a=this.direction.dot(Nr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,e);const l=o*this.direction.dot(Cs.crossVectors(Ni,Cs));if(l<0)return null;const c=o*this.direction.dot(Ur.cross(Ni));if(c<0||l+c>a)return null;const h=-o*Ni.dot(Nr);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,n,s,a,o,l,c,h,u,d,p,g,x,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,p,g,x,m)}set(e,t,i,n,s,a,o,l,c,h,u,d,p,g,x,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/_n.setFromMatrixColumn(e,0).length(),s=1/_n.setFromMatrixColumn(e,1).length(),a=1/_n.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kh,e,jh)}lookAt(e,t,i){const n=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),ki.crossVectors(i,qt),ki.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),ki.crossVectors(i,qt)),ki.normalize(),Rs.crossVectors(qt,ki),n[0]=ki.x,n[4]=Rs.x,n[8]=qt.x,n[1]=ki.y,n[5]=Rs.y,n[9]=qt.y,n[2]=ki.z,n[6]=Rs.z,n[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],M=i[3],_=i[7],w=i[11],E=i[15],T=n[0],A=n[4],P=n[8],L=n[12],v=n[1],y=n[5],k=n[9],F=n[13],H=n[2],$=n[6],B=n[10],Z=n[14],O=n[3],q=n[7],J=n[11],ee=n[15];return s[0]=a*T+o*v+l*H+c*O,s[4]=a*A+o*y+l*$+c*q,s[8]=a*P+o*k+l*B+c*J,s[12]=a*L+o*F+l*Z+c*ee,s[1]=h*T+u*v+d*H+p*O,s[5]=h*A+u*y+d*$+p*q,s[9]=h*P+u*k+d*B+p*J,s[13]=h*L+u*F+d*Z+p*ee,s[2]=g*T+x*v+m*H+f*O,s[6]=g*A+x*y+m*$+f*q,s[10]=g*P+x*k+m*B+f*J,s[14]=g*L+x*F+m*Z+f*ee,s[3]=M*T+_*v+w*H+E*O,s[7]=M*A+_*y+w*$+E*q,s[11]=M*P+_*k+w*B+E*J,s[15]=M*L+_*F+w*Z+E*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*l*u-n*c*u-s*o*d+i*c*d+n*o*p-i*l*p)+x*(+t*l*p-t*c*d+s*a*d-n*a*p+n*c*h-s*l*h)+m*(+t*c*u-t*o*p-s*a*u+i*a*p+s*o*h-i*c*h)+f*(-n*o*h-t*l*u+t*o*d+n*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],M=u*m*c-x*d*c+x*l*p-o*m*p-u*l*f+o*d*f,_=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,w=h*x*c-g*u*c+g*o*p-a*x*p-h*o*f+a*u*f,E=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,T=t*M+i*_+n*w+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=M*A,e[1]=(x*d*s-u*m*s-x*n*p+i*m*p+u*n*f-i*d*f)*A,e[2]=(o*m*s-x*l*s+x*n*c-i*m*c-o*n*f+i*l*f)*A,e[3]=(u*l*s-o*d*s-u*n*c+i*d*c+o*n*p-i*l*p)*A,e[4]=_*A,e[5]=(h*m*s-g*d*s+g*n*p-t*m*p-h*n*f+t*d*f)*A,e[6]=(g*l*s-a*m*s-g*n*c+t*m*c+a*n*f-t*l*f)*A,e[7]=(a*d*s-h*l*s+h*n*c-t*d*c-a*n*p+t*l*p)*A,e[8]=w*A,e[9]=(g*u*s-h*x*s-g*i*p+t*x*p+h*i*f-t*u*f)*A,e[10]=(a*x*s-g*o*s+g*i*c-t*x*c-a*i*f+t*o*f)*A,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*p-t*o*p)*A,e[12]=E*A,e[13]=(h*x*n-g*u*n+g*i*d-t*x*d-h*i*m+t*u*m)*A,e[14]=(g*o*n-a*x*n-g*i*l+t*x*l+a*i*m-t*o*m)*A,e[15]=(a*u*n-h*o*n+h*i*l-t*u*l-a*i*d+t*o*d)*A,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,g=s*u,x=a*h,m=a*u,f=o*u,M=l*c,_=l*h,w=l*u,E=i.x,T=i.y,A=i.z;return n[0]=(1-(x+f))*E,n[1]=(p+w)*E,n[2]=(g-_)*E,n[3]=0,n[4]=(p-w)*T,n[5]=(1-(d+f))*T,n[6]=(m+M)*T,n[7]=0,n[8]=(g+_)*A,n[9]=(m-M)*A,n[10]=(1-(d+x))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=_n.set(n[0],n[1],n[2]).length();const a=_n.set(n[4],n[5],n[6]).length(),o=_n.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ci.copy(this);const c=1/s,h=1/a,u=1/o;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=Pi){const l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n);let p,g;if(o===Pi)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===dr)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Pi){const l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),d=(t+e)*c,p=(i+n)*h;let g,x;if(o===Pi)g=(a+s)*u,x=-2*u;else if(o===dr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const _n=new R,ci=new ct,Kh=new R(0,0,0),jh=new R(1,1,1),ki=new R,Rs=new R,qt=new R,Ao=new ct,Co=new vs;class _i{constructor(e=0,t=0,i=0,n=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ao.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ao,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Co.setFromEuler(this),this.setFromQuaternion(Co,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class oo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jh=0;const Ro=new R,yn=new vs,Ti=new ct,Ps=new R,Qn=new R,Qh=new R,ed=new vs,Po=new R(1,0,0),Lo=new R(0,1,0),Do=new R(0,0,1),Io={type:"added"},td={type:"removed"},Mn={type:"childadded",child:null},kr={type:"childremoved",child:null};class xt extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new R,t=new _i,i=new vs,n=new R(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ct},normalMatrix:{value:new Oe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yn.setFromAxisAngle(e,t),this.quaternion.multiply(yn),this}rotateOnWorldAxis(e,t){return yn.setFromAxisAngle(e,t),this.quaternion.premultiply(yn),this}rotateX(e){return this.rotateOnAxis(Po,e)}rotateY(e){return this.rotateOnAxis(Lo,e)}rotateZ(e){return this.rotateOnAxis(Do,e)}translateOnAxis(e,t){return Ro.copy(e).applyQuaternion(this.quaternion),this.position.add(Ro.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Po,e)}translateY(e){return this.translateOnAxis(Lo,e)}translateZ(e){return this.translateOnAxis(Do,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ps.copy(e):Ps.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Qn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Qn,Ps,this.up):Ti.lookAt(Ps,Qn,this.up),this.quaternion.setFromRotationMatrix(Ti),n&&(Ti.extractRotation(n.matrixWorld),yn.setFromRotationMatrix(Ti),this.quaternion.premultiply(yn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Io),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(td),kr.child=e,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Io),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,e,Qh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qn,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}xt.DEFAULT_UP=new R(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new R,Ei=new R,Fr=new R,Ai=new R,Sn=new R,bn=new R,Uo=new R,Br=new R,zr=new R,Or=new R,Hr=new dt,Gr=new dt,Vr=new dt;class si{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),hi.subVectors(e,t),n.cross(hi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){hi.subVectors(n,t),Ei.subVectors(i,t),Fr.subVectors(e,t);const a=hi.dot(hi),o=hi.dot(Ei),l=hi.dot(Fr),c=Ei.dot(Ei),h=Ei.dot(Fr),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Hr.setScalar(0),Gr.setScalar(0),Vr.setScalar(0),Hr.fromBufferAttribute(e,t),Gr.fromBufferAttribute(e,i),Vr.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Hr,s.x),a.addScaledVector(Gr,s.y),a.addScaledVector(Vr,s.z),a}static isFrontFacing(e,t,i,n){return hi.subVectors(i,t),Ei.subVectors(e,t),hi.cross(Ei).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),hi.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return si.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let a,o;Sn.subVectors(n,i),bn.subVectors(s,i),Br.subVectors(e,i);const l=Sn.dot(Br),c=bn.dot(Br);if(l<=0&&c<=0)return t.copy(i);zr.subVectors(e,n);const h=Sn.dot(zr),u=bn.dot(zr);if(h>=0&&u<=h)return t.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Sn,a);Or.subVectors(e,s);const p=Sn.dot(Or),g=bn.dot(Or);if(g>=0&&p<=g)return t.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(bn,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Uo.subVectors(s,n),o=(u-h)/(u-h+(p-g)),t.copy(n).addScaledVector(Uo,o);const f=1/(m+x+d);return a=x*f,o=d*f,t.copy(i).addScaledVector(Sn,a).addScaledVector(bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function Wr(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=rt.workingColorSpace){if(e=Bh(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Wr(a,s,e+1/3),this.g=Wr(a,s,e),this.b=Wr(a,s,e-1/3)}return rt.toWorkingColorSpace(this,n),this}setStyle(e,t=ni){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const i=$l[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return rt.fromWorkingColorSpace(Ft.copy(this),e),Math.round(It(Ft.r*255,0,255))*65536+Math.round(It(Ft.g*255,0,255))*256+Math.round(It(Ft.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Ft.copy(this),t);const i=Ft.r,n=Ft.g,s=Ft.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=ni){rt.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,i=Ft.g,n=Ft.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Ls);const i=Er(Fi.h,Ls.h,t),n=Er(Fi.s,Ls.s,t),s=Er(Fi.l,Ls.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new We;We.NAMES=$l;let id=0;class Yn extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Nn,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=da,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pn,this.stencilZFail=pn,this.stencilZPass=pn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Nn&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ha&&(i.blendSrc=this.blendSrc),this.blendDst!==da&&(i.blendDst=this.blendDst),this.blendEquation!==rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qe extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new R,Ds=new pe;class ri{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qa,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ds.fromBufferAttribute(this,t),Ds.applyMatrix3(e),this.setXY(t,Ds.x,Ds.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qa&&(e.usage=this.usage),e}}class ql extends ri{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Zl extends ri{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class bt extends ri{constructor(e,t,i){super(new Float32Array(e),t,i)}}let nd=0;const ti=new ct,Xr=new xt,wn=new R,Zt=new un,es=new un,Pt=new R;class Jt extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vl(e)?Zl:ql)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Xr.lookAt(e),Xr.updateMatrix(),this.applyMatrix4(Xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wn).negate(),this.translate(wn.x,wn.y,wn.z),this}setFromPoints(e){const t=[];for(let i=0,n=e.length;i<n;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new bt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(Zt.min,es.min),Zt.expandByPoint(Pt),Pt.addVectors(Zt.max,es.max),Zt.expandByPoint(Pt)):(Zt.expandByPoint(es.min),Zt.expandByPoint(es.max))}Zt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(wn.fromBufferAttribute(e,c),Pt.add(wn)),n=Math.max(n,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new R,l[P]=new R;const c=new R,h=new R,u=new R,d=new pe,p=new pe,g=new pe,x=new R,m=new R;function f(P,L,v){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,v),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const y=1/(p.x*g.y-g.x*p.y);isFinite(y)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(y),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(y),o[P].add(x),o[L].add(x),o[v].add(x),l[P].add(m),l[L].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,L=M.length;P<L;++P){const v=M[P],y=v.start,k=v.count;for(let F=y,H=y+k;F<H;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const _=new R,w=new R,E=new R,T=new R;function A(P){E.fromBufferAttribute(n,P),T.copy(E);const L=o[P];_.copy(L),_.sub(E.multiplyScalar(E.dot(L))).normalize(),w.crossVectors(T,L);const y=w.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,y)}for(let P=0,L=M.length;P<L;++P){const v=M[P],y=v.start,k=v.count;for(let F=y,H=y+k;F<H;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ri(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const n=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ri(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const No=new ct,Ki=new Yl,Is=new xs,ko=new R,Us=new R,Ns=new R,ks=new R,Yr=new R,Fs=new R,Fo=new R,Bs=new R;class z extends xt{constructor(e=new Jt,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(s&&o){Fs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Yr.fromBufferAttribute(u,e),a?Fs.addScaledVector(Yr,h):Fs.addScaledVector(Yr.sub(t),h))}t.add(Fs)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere),Is.applyMatrix4(s),Ki.copy(e.ray).recast(e.near),!(Is.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Is,ko)===null||Ki.origin.distanceToSquared(ko)>(e.far-e.near)**2))&&(No.copy(s).invert(),Ki.copy(e.ray).applyMatrix4(No),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,E=_;w<E;w+=3){const T=o.getX(w),A=o.getX(w+1),P=o.getX(w+2);n=zs(this,f,e,i,c,h,u,T,A,P),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const M=o.getX(m),_=o.getX(m+1),w=o.getX(m+2);n=zs(this,a,e,i,c,h,u,M,_,w),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,E=_;w<E;w+=3){const T=w,A=w+1,P=w+2;n=zs(this,f,e,i,c,h,u,T,A,P),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const M=m,_=m+1,w=m+2;n=zs(this,a,e,i,c,h,u,M,_,w),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function sd(r,e,t,i,n,s,a,o){let l;if(e.side===Vt?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===Xi,o),l===null)return null;Bs.copy(o),Bs.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Bs);return c<t.near||c>t.far?null:{distance:c,point:Bs.clone(),object:r}}function zs(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Us),r.getVertexPosition(l,Ns),r.getVertexPosition(c,ks);const h=sd(r,e,t,i,Us,Ns,ks,Fo);if(h){const u=new R;si.getBarycoord(Fo,Us,Ns,ks,u),n&&(h.uv=si.getInterpolatedAttribute(n,o,l,c,u,new pe)),s&&(h.uv1=si.getInterpolatedAttribute(s,o,l,c,u,new pe)),a&&(h.normal=si.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new R,materialIndex:0};si.getNormal(Us,Ns,ks,d.normal),h.face=d,h.barycoord=u}return h}class _e extends Jt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function g(x,m,f,M,_,w,E,T,A,P,L){const v=w/A,y=E/P,k=w/2,F=E/2,H=T/2,$=A+1,B=P+1;let Z=0,O=0;const q=new R;for(let J=0;J<B;J++){const ee=J*y-F;for(let re=0;re<$;re++){const me=re*v-k;q[x]=me*M,q[m]=ee*_,q[f]=H,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[f]=T>0?1:-1,h.push(q.x,q.y,q.z),u.push(re/A),u.push(1-J/P),Z+=1}}for(let J=0;J<P;J++)for(let ee=0;ee<A;ee++){const re=d+ee+$*J,me=d+ee+$*(J+1),X=d+(ee+1)+$*(J+1),ie=d+(ee+1)+$*J;l.push(re,me,ie),l.push(me,X,ie),O+=6}o.addGroup(p,O,L),p+=O,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _e(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vn(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Ht(r){const e={};for(let t=0;t<r.length;t++){const i=Vn(r[t]);for(const n in i)e[n]=i[n]}return e}function rd(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Kl(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const ad={clone:Vn,merge:Ht};var od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vn(e.uniforms),this.uniformsGroups=rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class jl extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new R,Bo=new pe,zo=new pe;class Wt extends jl{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Bo,zo),t.subVectors(zo,Bo)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Tn=-90,En=1;class cd extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Wt(Tn,En,e,t);n.layers=this.layers,this.add(n);const s=new Wt(Tn,En,e,t);s.layers=this.layers,this.add(s);const a=new Wt(Tn,En,e,t);a.layers=this.layers,this.add(a);const o=new Wt(Tn,En,e,t);o.layers=this.layers,this.add(o);const l=new Wt(Tn,En,e,t);l.layers=this.layers,this.add(l);const c=new Wt(Tn,En,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Jl extends Bt{constructor(e,t,i,n,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:zn,super(e,t,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hd extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Jl(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new _e(5,5,5),s=new Yi({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Hi});s.uniforms.tEquirect.value=t;const a=new z(n,s),o=t.minFilter;return t.minFilter===ln&&(t.minFilter=di),new cd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}}const $r=new R,dd=new R,ud=new Oe;class zi{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=$r.subVectors(i,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta($r),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ud.getNormalMatrix(e),n=this.coplanarPoint($r).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new xs,Os=new R;class lo{constructor(e=new zi,t=new zi,i=new zi,n=new zi,s=new zi,a=new zi){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi){const i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],g=n[9],x=n[10],m=n[11],f=n[12],M=n[13],_=n[14],w=n[15];if(i[0].setComponents(l-s,d-c,m-p,w-f).normalize(),i[1].setComponents(l+s,d+c,m+p,w+f).normalize(),i[2].setComponents(l+a,d+h,m+g,w+M).normalize(),i[3].setComponents(l-a,d-h,m-g,w-M).normalize(),i[4].setComponents(l-o,d-u,m-x,w-_).normalize(),t===Pi)i[5].setComponents(l+o,d+u,m+x,w+_).normalize();else if(t===dr)i[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Os.x=n.normal.x>0?e.max.x:e.min.x,Os.y=n.normal.y>0?e.max.y:e.min.y,Os.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Os)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ql(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function fd(r){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}class yt extends Jt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const M=f*d-a;for(let _=0;_<c;_++){const w=_*u-s;g.push(w,-M,0),x.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const _=M+c*f,w=M+c*(f+1),E=M+1+c*(f+1),T=M+1+c*f;p.push(_,w,T),p.push(w,E,T)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.width,e.height,e.widthSegments,e.heightSegments)}}var pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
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
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Cd=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Fd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,iu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ru=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,au=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ou=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,du=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,uu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fu=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_u=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Su=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bu=`#if defined( USE_POINTS_UV )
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
#endif`,wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Au=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ru=`#ifdef USE_MORPHTARGETS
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
#endif`,Pu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Du=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ku=`#ifdef USE_NORMALMAP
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
#endif`,Fu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$u=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ju=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ju=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Qu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ef=`#ifdef USE_SKINNING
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
#endif`,tf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mf=`uniform sampler2D t2D;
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_f=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sf=`#define DISTANCE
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
}`,bf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`uniform float scale;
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
}`,Af=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Rf=`uniform vec3 diffuse;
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
}`,Pf=`#define LAMBERT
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
}`,Lf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Df=`#define MATCAP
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
}`,If=`#define MATCAP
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
}`,Uf=`#define NORMAL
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
}`,Nf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kf=`#define PHONG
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
}`,Ff=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bf=`#define STANDARD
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
}`,zf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Of=`#define TOON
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
}`,Hf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gf=`uniform float size;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,Xf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Yf=`uniform float rotation;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:pd,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:vd,alphatest_fragment:xd,alphatest_pars_fragment:_d,aomap_fragment:yd,aomap_pars_fragment:Md,batching_pars_vertex:Sd,batching_vertex:bd,begin_vertex:wd,beginnormal_vertex:Td,bsdfs:Ed,iridescence_fragment:Ad,bumpmap_pars_fragment:Cd,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Pd,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Dd,color_fragment:Id,color_pars_fragment:Ud,color_pars_vertex:Nd,color_vertex:kd,common:Fd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:zd,displacementmap_pars_vertex:Od,displacementmap_vertex:Hd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Vd,colorspace_fragment:Wd,colorspace_pars_fragment:Xd,envmap_fragment:Yd,envmap_common_pars_fragment:$d,envmap_pars_fragment:qd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:au,envmap_vertex:Kd,fog_vertex:jd,fog_pars_vertex:Jd,fog_fragment:Qd,fog_pars_fragment:eu,gradientmap_pars_fragment:tu,lightmap_pars_fragment:iu,lights_lambert_fragment:nu,lights_lambert_pars_fragment:su,lights_pars_begin:ru,lights_toon_fragment:ou,lights_toon_pars_fragment:lu,lights_phong_fragment:cu,lights_phong_pars_fragment:hu,lights_physical_fragment:du,lights_physical_pars_fragment:uu,lights_fragment_begin:fu,lights_fragment_maps:pu,lights_fragment_end:mu,logdepthbuf_fragment:gu,logdepthbuf_pars_fragment:vu,logdepthbuf_pars_vertex:xu,logdepthbuf_vertex:_u,map_fragment:yu,map_pars_fragment:Mu,map_particle_fragment:Su,map_particle_pars_fragment:bu,metalnessmap_fragment:wu,metalnessmap_pars_fragment:Tu,morphinstance_vertex:Eu,morphcolor_vertex:Au,morphnormal_vertex:Cu,morphtarget_pars_vertex:Ru,morphtarget_vertex:Pu,normal_fragment_begin:Lu,normal_fragment_maps:Du,normal_pars_fragment:Iu,normal_pars_vertex:Uu,normal_vertex:Nu,normalmap_pars_fragment:ku,clearcoat_normal_fragment_begin:Fu,clearcoat_normal_fragment_maps:Bu,clearcoat_pars_fragment:zu,iridescence_pars_fragment:Ou,opaque_fragment:Hu,packing:Gu,premultiplied_alpha_fragment:Vu,project_vertex:Wu,dithering_fragment:Xu,dithering_pars_fragment:Yu,roughnessmap_fragment:$u,roughnessmap_pars_fragment:qu,shadowmap_pars_fragment:Zu,shadowmap_pars_vertex:Ku,shadowmap_vertex:ju,shadowmask_pars_fragment:Ju,skinbase_vertex:Qu,skinning_pars_vertex:ef,skinning_vertex:tf,skinnormal_vertex:nf,specularmap_fragment:sf,specularmap_pars_fragment:rf,tonemapping_fragment:af,tonemapping_pars_fragment:of,transmission_fragment:lf,transmission_pars_fragment:cf,uv_pars_fragment:hf,uv_pars_vertex:df,uv_vertex:uf,worldpos_vertex:ff,background_vert:pf,background_frag:mf,backgroundCube_vert:gf,backgroundCube_frag:vf,cube_vert:xf,cube_frag:_f,depth_vert:yf,depth_frag:Mf,distanceRGBA_vert:Sf,distanceRGBA_frag:bf,equirect_vert:wf,equirect_frag:Tf,linedashed_vert:Ef,linedashed_frag:Af,meshbasic_vert:Cf,meshbasic_frag:Rf,meshlambert_vert:Pf,meshlambert_frag:Lf,meshmatcap_vert:Df,meshmatcap_frag:If,meshnormal_vert:Uf,meshnormal_frag:Nf,meshphong_vert:kf,meshphong_frag:Ff,meshphysical_vert:Bf,meshphysical_frag:zf,meshtoon_vert:Of,meshtoon_frag:Hf,points_vert:Gf,points_frag:Vf,shadow_vert:Wf,shadow_frag:Xf,sprite_vert:Yf,sprite_frag:$f},le={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},mi={basic:{uniforms:Ht([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Ht([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new We(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Ht([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Ht([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Ht([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new We(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Ht([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Ht([le.points,le.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Ht([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Ht([le.common,le.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Ht([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Ht([le.sprite,le.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Ht([le.common,le.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Ht([le.lights,le.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};mi.physical={uniforms:Ht([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Hs={r:0,b:0,g:0},Ji=new _i,qf=new ct;function Zf(r,e,t,i,n,s,a){const o=new We(0);let l=s===!0?0:1,c,h,u=null,d=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1;const w=g(M);w===null?f(o,l):w&&w.isColor&&(f(w,1),_=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===mr)?(h===void 0&&(h=new z(new _e(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Vn(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Ji.copy(_.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qf.makeRotationFromEuler(Ji)),h.material.toneMapped=rt.getTransfer(w.colorSpace)!==mt,(u!==w||d!==w.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,p=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new z(new yt(2,2),new Yi({name:"BackgroundMaterial",uniforms:Vn(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=rt.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,p=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(Hs,Kl(r)),i.buffers.color.setClear(Hs.r,Hs.g,Hs.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:x,addToRenderList:m}}function Kf(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,a=!1;function o(v,y,k,F,H){let $=!1;const B=u(F,k,y);s!==B&&(s=B,c(s.object)),$=p(v,F,k,H),$&&g(v,F,k,H),H!==null&&e.update(H,r.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,w(v,y,k,F),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return r.createVertexArray()}function c(v){return r.bindVertexArray(v)}function h(v){return r.deleteVertexArray(v)}function u(v,y,k){const F=k.wireframe===!0;let H=i[v.id];H===void 0&&(H={},i[v.id]=H);let $=H[y.id];$===void 0&&($={},H[y.id]=$);let B=$[F];return B===void 0&&(B=d(l()),$[F]=B),B}function d(v){const y=[],k=[],F=[];for(let H=0;H<t;H++)y[H]=0,k[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:k,attributeDivisors:F,object:v,attributes:{},index:null}}function p(v,y,k,F){const H=s.attributes,$=y.attributes;let B=0;const Z=k.getAttributes();for(const O in Z)if(Z[O].location>=0){const J=H[O];let ee=$[O];if(ee===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),J===void 0||J.attribute!==ee||ee&&J.data!==ee.data)return!0;B++}return s.attributesNum!==B||s.index!==F}function g(v,y,k,F){const H={},$=y.attributes;let B=0;const Z=k.getAttributes();for(const O in Z)if(Z[O].location>=0){let J=$[O];J===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(J=v.instanceColor));const ee={};ee.attribute=J,J&&J.data&&(ee.data=J.data),H[O]=ee,B++}s.attributes=H,s.attributesNum=B,s.index=F}function x(){const v=s.newAttributes;for(let y=0,k=v.length;y<k;y++)v[y]=0}function m(v){f(v,0)}function f(v,y){const k=s.newAttributes,F=s.enabledAttributes,H=s.attributeDivisors;k[v]=1,F[v]===0&&(r.enableVertexAttribArray(v),F[v]=1),H[v]!==y&&(r.vertexAttribDivisor(v,y),H[v]=y)}function M(){const v=s.newAttributes,y=s.enabledAttributes;for(let k=0,F=y.length;k<F;k++)y[k]!==v[k]&&(r.disableVertexAttribArray(k),y[k]=0)}function _(v,y,k,F,H,$,B){B===!0?r.vertexAttribIPointer(v,y,k,H,$):r.vertexAttribPointer(v,y,k,F,H,$)}function w(v,y,k,F){x();const H=F.attributes,$=k.getAttributes(),B=y.defaultAttributeValues;for(const Z in $){const O=$[Z];if(O.location>=0){let q=H[Z];if(q===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(q=v.instanceColor)),q!==void 0){const J=q.normalized,ee=q.itemSize,re=e.get(q);if(re===void 0)continue;const me=re.buffer,X=re.type,ie=re.bytesPerElement,ce=X===r.INT||X===r.UNSIGNED_INT||q.gpuType===Qa;if(q.isInterleavedBufferAttribute){const ge=q.data,ke=ge.stride,Re=q.offset;if(ge.isInstancedInterleavedBuffer){for(let Xe=0;Xe<O.locationSize;Xe++)f(O.location+Xe,ge.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Xe=0;Xe<O.locationSize;Xe++)m(O.location+Xe);r.bindBuffer(r.ARRAY_BUFFER,me);for(let Xe=0;Xe<O.locationSize;Xe++)_(O.location+Xe,ee/O.locationSize,X,J,ke*ie,(Re+ee/O.locationSize*Xe)*ie,ce)}else{if(q.isInstancedBufferAttribute){for(let ge=0;ge<O.locationSize;ge++)f(O.location+ge,q.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ge=0;ge<O.locationSize;ge++)m(O.location+ge);r.bindBuffer(r.ARRAY_BUFFER,me);for(let ge=0;ge<O.locationSize;ge++)_(O.location+ge,ee/O.locationSize,X,J,ee*ie,ee/O.locationSize*ge*ie,ce)}}else if(B!==void 0){const J=B[Z];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(O.location,J);break;case 3:r.vertexAttrib3fv(O.location,J);break;case 4:r.vertexAttrib4fv(O.location,J);break;default:r.vertexAttrib1fv(O.location,J)}}}}M()}function E(){P();for(const v in i){const y=i[v];for(const k in y){const F=y[k];for(const H in F)h(F[H].object),delete F[H];delete y[k]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;const y=i[v.id];for(const k in y){const F=y[k];for(const H in F)h(F[H].object),delete F[H];delete y[k]}delete i[v.id]}function A(v){for(const y in i){const k=i[y];if(k[v.id]===void 0)continue;const F=k[v.id];for(const H in F)h(F[H].object),delete F[H];delete k[v.id]}}function P(){L(),a=!0,s!==n&&(s=n,c(s.object))}function L(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function jf(r,e,t){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x];for(let x=0;x<d.length;x++)t.update(g,i,d[x])}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jf(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==ui&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Li&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xi&&!P)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){const A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:w,vertexTextures:E,maxSamples:T}}function Qf(r){const e=this;let t=null,i=0,n=!1,s=!1;const a=new zi,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:i,_=M*4;let w=f.clippingState||null;l.value=w,w=h(g,d,_,p);for(let E=0;E!==_;++E)w[E]=t[E];f.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,w=p;_!==x;++_,w+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ep(r){let e=new WeakMap;function t(a,o){return o===_a?a.mapping=zn:o===ya&&(a.mapping=On),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===_a||o===ya)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new hd(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class ec extends jl{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const In=4,Oo=[.125,.215,.35,.446,.526,.582],an=20,qr=new ec,Ho=new We;let Zr=null,Kr=0,jr=0,Jr=!1;const sn=(1+Math.sqrt(5))/2,An=1/sn,Go=[new R(-sn,An,0),new R(sn,An,0),new R(-An,0,sn),new R(An,0,sn),new R(0,sn,-An),new R(0,sn,An),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Vo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Zr=this._renderer.getRenderTarget(),Kr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zr,Kr,jr),this._renderer.xr.enabled=Jr,e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zn||e.mapping===On?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zr=this._renderer.getRenderTarget(),Kr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Jr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:gs,format:ui,colorSpace:$i,depthBuffer:!1},n=Wo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wo(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tp(s)),this._blurMaterial=ip(s,e,t)}return n}_compileMaterial(e){const t=new z(this._lodPlanes[0],e);this._renderer.compile(t,qr)}_sceneToCubeUV(e,t,i,n){const o=new Wt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ho),h.toneMapping=Gi,h.autoClear=!1;const p=new qe({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new z(new _e,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Ho),x=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const _=this._cubeSize;Gs(n,M*_,f>2?_:0,_,_),h.setRenderTarget(n),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===zn||e.mapping===On;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xo());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new z(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Gs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,qr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Go[(n-s-1)%Go.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new z(this._lodPlanes[n],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*an-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):an;m>an&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${an}`);const f=[];let M=0;for(let A=0;A<an;++A){const P=A/x,L=Math.exp(-P*P/2);f.push(L),A===0?M+=L:A<m&&(M+=2*L)}for(let A=0;A<f.length;A++)f[A]=f[A]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;const w=this._sizeLods[n],E=3*w*(n>_-In?n-_+In:0),T=4*(this._cubeSize-w);Gs(t,E,T,3*w,2*w),l.setRenderTarget(t),l.render(u,qr)}}function tp(r){const e=[],t=[],i=[];let n=r;const s=r-In+1+Oo.length;for(let a=0;a<s;a++){const o=Math.pow(2,n);t.push(o);let l=1/o;a>r-In?l=Oo[a-r+In-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,M=new Float32Array(x*g*p),_=new Float32Array(m*g*p),w=new Float32Array(f*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,P=T>2?0:-1,L=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(L,x*g*T),_.set(d,m*g*T);const v=[T,T,T,T,T,T];w.set(v,f*g*T)}const E=new Jt;E.setAttribute("position",new ri(M,x)),E.setAttribute("uv",new ri(_,m)),E.setAttribute("faceIndex",new ri(w,f)),e.push(E),n>In&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wo(r,e,t){const i=new dn(r,e,t);return i.texture.mapping=mr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gs(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function ip(r,e,t){const i=new Float32Array(an),n=new R(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:an,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Xo(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Yo(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function co(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function np(r){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===_a||l===ya,h=l===zn||l===On;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Vo(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&n(p)?(t===null&&(t=new Vo(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function sp(r){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&sr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function rp(r,e,t,i){const n={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete n[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],r.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],r.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const M=p.array;x=p.version;for(let _=0,w=M.length;_<w;_+=3){const E=M[_+0],T=M[_+1],A=M[_+2];d.push(E,T,T,A,A,E)}}else if(g!==void 0){const M=g.array;x=g.version;for(let _=0,w=M.length/3-1;_<w;_+=3){const E=_+0,T=_+1,A=_+2;d.push(E,T,T,A,A,E)}}else return;const m=new(Vl(d)?Zl:ql)(d,1);m.version=x;const f=s.get(u);f&&e.remove(f),s.set(u,m)}function h(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ap(r,e,t){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){r.drawElements(i,p,s,d*a),t.update(p,i,1)}function c(d,p,g){g!==0&&(r.drawElementsInstanced(i,p,s,d*a,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,x,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M];for(let M=0;M<x.length;M++)t.update(f,i,x[M])}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function op(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function lp(r,e,t){const i=new WeakMap,n=new dt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let v=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let w=0;g===!0&&(w=1),x===!0&&(w=2),m===!0&&(w=3);let E=o.attributes.position.count*w,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*T*4*u),P=new Xl(A,E,T,u);P.type=xi,P.needsUpdate=!0;const L=w*4;for(let y=0;y<u;y++){const k=f[y],F=M[y],H=_[y],$=E*T*4*y;for(let B=0;B<k.count;B++){const Z=B*L;g===!0&&(n.fromBufferAttribute(k,B),A[$+Z+0]=n.x,A[$+Z+1]=n.y,A[$+Z+2]=n.z,A[$+Z+3]=0),x===!0&&(n.fromBufferAttribute(F,B),A[$+Z+4]=n.x,A[$+Z+5]=n.y,A[$+Z+6]=n.z,A[$+Z+7]=0),m===!0&&(n.fromBufferAttribute(H,B),A[$+Z+8]=n.x,A[$+Z+9]=n.y,A[$+Z+10]=n.z,A[$+Z+11]=H.itemSize===4?n.w:1)}}d={count:u,texture:P,size:new pe(E,T)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function cp(r,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(n.get(u)!==c&&(e.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class tc extends Bt{constructor(e,t,i,n,s,a,o,l,c,h=kn){if(h!==kn&&h!==Gn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===kn&&(i=hn),i===void 0&&h===Gn&&(i=Hn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ic=new Bt,$o=new tc(1,1),nc=new Xl,sc=new qh,rc=new Jl,qo=[],Zo=[],Ko=new Float32Array(16),jo=new Float32Array(9),Jo=new Float32Array(4);function $n(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let s=qo[n];if(s===void 0&&(s=new Float32Array(n),qo[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Ct(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Rt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function vr(r,e){let t=Zo[e];t===void 0&&(t=new Int32Array(e),Zo[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function hp(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function dp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2fv(this.addr,e),Rt(t,e)}}function up(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;r.uniform3fv(this.addr,e),Rt(t,e)}}function fp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4fv(this.addr,e),Rt(t,e)}}function pp(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Jo.set(i),r.uniformMatrix2fv(this.addr,!1,Jo),Rt(t,i)}}function mp(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;jo.set(i),r.uniformMatrix3fv(this.addr,!1,jo),Rt(t,i)}}function gp(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Ko.set(i),r.uniformMatrix4fv(this.addr,!1,Ko),Rt(t,i)}}function vp(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function xp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2iv(this.addr,e),Rt(t,e)}}function _p(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;r.uniform3iv(this.addr,e),Rt(t,e)}}function yp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4iv(this.addr,e),Rt(t,e)}}function Mp(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Sp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;r.uniform2uiv(this.addr,e),Rt(t,e)}}function bp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;r.uniform3uiv(this.addr,e),Rt(t,e)}}function wp(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;r.uniform4uiv(this.addr,e),Rt(t,e)}}function Tp(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?($o.compareFunction=Gl,s=$o):s=ic,t.setTexture2D(e||s,n)}function Ep(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||sc,n)}function Ap(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||rc,n)}function Cp(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||nc,n)}function Rp(r){switch(r){case 5126:return hp;case 35664:return dp;case 35665:return up;case 35666:return fp;case 35674:return pp;case 35675:return mp;case 35676:return gp;case 5124:case 35670:return vp;case 35667:case 35671:return xp;case 35668:case 35672:return _p;case 35669:case 35673:return yp;case 5125:return Mp;case 36294:return Sp;case 36295:return bp;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return Ap;case 36289:case 36303:case 36311:case 36292:return Cp}}function Pp(r,e){r.uniform1fv(this.addr,e)}function Lp(r,e){const t=$n(e,this.size,2);r.uniform2fv(this.addr,t)}function Dp(r,e){const t=$n(e,this.size,3);r.uniform3fv(this.addr,t)}function Ip(r,e){const t=$n(e,this.size,4);r.uniform4fv(this.addr,t)}function Up(r,e){const t=$n(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Np(r,e){const t=$n(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function kp(r,e){const t=$n(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Fp(r,e){r.uniform1iv(this.addr,e)}function Bp(r,e){r.uniform2iv(this.addr,e)}function zp(r,e){r.uniform3iv(this.addr,e)}function Op(r,e){r.uniform4iv(this.addr,e)}function Hp(r,e){r.uniform1uiv(this.addr,e)}function Gp(r,e){r.uniform2uiv(this.addr,e)}function Vp(r,e){r.uniform3uiv(this.addr,e)}function Wp(r,e){r.uniform4uiv(this.addr,e)}function Xp(r,e,t){const i=this.cache,n=e.length,s=vr(t,n);Ct(i,s)||(r.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||ic,s[a])}function Yp(r,e,t){const i=this.cache,n=e.length,s=vr(t,n);Ct(i,s)||(r.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||sc,s[a])}function $p(r,e,t){const i=this.cache,n=e.length,s=vr(t,n);Ct(i,s)||(r.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||rc,s[a])}function qp(r,e,t){const i=this.cache,n=e.length,s=vr(t,n);Ct(i,s)||(r.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||nc,s[a])}function Zp(r){switch(r){case 5126:return Pp;case 35664:return Lp;case 35665:return Dp;case 35666:return Ip;case 35674:return Up;case 35675:return Np;case 35676:return kp;case 5124:case 35670:return Fp;case 35667:case 35671:return Bp;case 35668:case 35672:return zp;case 35669:case 35673:return Op;case 5125:return Hp;case 36294:return Gp;case 36295:return Vp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return Yp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return qp}}class Kp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rp(t.type)}}class jp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zp(t.type)}}class Jp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(e,t[o.id],i)}}}const Qr=/(\w+)(\])?(\[|\.)?/g;function Qo(r,e){r.seq.push(e),r.map[e.id]=e}function Qp(r,e,t){const i=r.name,n=i.length;for(Qr.lastIndex=0;;){const s=Qr.exec(i),a=Qr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Qo(t,c===void 0?new Kp(o,r,e):new jp(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Jp(o),Qo(t,u)),t=u}}}class rr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),a=e.getUniformLocation(t,s.name);Qp(s,a,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function el(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const em=37297;let tm=0;function im(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function nm(r){const e=rt.getPrimaries(rt.workingColorSpace),t=rt.getPrimaries(r);let i;switch(e===t?i="":e===hr&&t===cr?i="LinearDisplayP3ToLinearSRGB":e===cr&&t===hr&&(i="LinearSRGBToLinearDisplayP3"),r){case $i:case gr:return[i,"LinearTransferOETF"];case ni:case ao:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[i,"LinearTransferOETF"]}}function tl(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+im(r.getShaderSource(e),a)}else return n}function sm(r,e){const t=nm(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function rm(r,e){let t;switch(e){case Mh:t="Linear";break;case Sh:t="Reinhard";break;case bh:t="Cineon";break;case Pl:t="ACESFilmic";break;case Th:t="AgX";break;case Eh:t="Neutral";break;case wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Vs=new R;function am(){rt.getLuminanceCoefficients(Vs);const r=Vs.x.toFixed(4),e=Vs.y.toFixed(4),t=Vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function om(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function lm(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cm(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(e,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function cs(r){return r!==""}function il(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(r){return r.replace(hm,um)}const dm=new Map;function um(r,e){let t=Ge[e];if(t===void 0){const i=dm.get(e);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Za(t)}const fm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(r){return r.replace(fm,pm)}function pm(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function rl(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function mm(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Cl?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function gm(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case zn:case On:e="ENVMAP_TYPE_CUBE";break;case mr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vm(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case On:e="ENVMAP_MODE_REFRACTION";break}return e}function xm(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Rl:e="ENVMAP_BLENDING_MULTIPLY";break;case _h:e="ENVMAP_BLENDING_MIX";break;case yh:e="ENVMAP_BLENDING_ADD";break}return e}function _m(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ym(r,e,t,i){const n=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=mm(t),c=gm(t),h=vm(t),u=xm(t),d=_m(t),p=om(t),g=lm(s),x=n.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cs).join(`
`),f.length>0&&(f+=`
`)):(m=[rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),f=[rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Gi?rm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,sm("linearToOutputTexel",t.outputColorSpace),am(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=Za(a),a=il(a,t),a=nl(a,t),o=Za(o),o=il(o,t),o=nl(o,t),a=sl(a),o=sl(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===So?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===So?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=M+m+a,w=M+f+o,E=el(n,n.VERTEX_SHADER,_),T=el(n,n.FRAGMENT_SHADER,w);n.attachShader(x,E),n.attachShader(x,T),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(y){if(r.debug.checkShaderErrors){const k=n.getProgramInfoLog(x).trim(),F=n.getShaderInfoLog(E).trim(),H=n.getShaderInfoLog(T).trim();let $=!0,B=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,E,T);else{const Z=tl(n,E,"vertex"),O=tl(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+k+`
`+Z+`
`+O)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||H==="")&&(B=!1);B&&(y.diagnostics={runnable:$,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:f}})}n.deleteShader(E),n.deleteShader(T),P=new rr(n,x),L=cm(n,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let L;this.getAttributes=function(){return L===void 0&&A(this),L};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(x,em)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}let Mm=0;class Sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bm(e),t.set(e,i)),i}}class bm{constructor(e){this.id=Mm++,this.code=e,this.usedTimes=0}}function wm(r,e,t,i,n,s,a){const o=new oo,l=new Sm,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.reverseDepthBuffer,p=n.vertexTextures;let g=n.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,y,k,F,H){const $=F.fog,B=H.geometry,Z=v.isMeshStandardMaterial?F.environment:null,O=(v.isMeshStandardMaterial?t:e).get(v.envMap||Z),q=O&&O.mapping===mr?O.image.height:null,J=x[v.type];v.precision!==null&&(g=n.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,re=ee!==void 0?ee.length:0;let me=0;B.morphAttributes.position!==void 0&&(me=1),B.morphAttributes.normal!==void 0&&(me=2),B.morphAttributes.color!==void 0&&(me=3);let X,ie,ce,ge;if(J){const Nt=mi[J];X=Nt.vertexShader,ie=Nt.fragmentShader}else X=v.vertexShader,ie=v.fragmentShader,l.update(v),ce=l.getVertexShaderID(v),ge=l.getFragmentShaderID(v);const ke=r.getRenderTarget(),Re=H.isInstancedMesh===!0,Xe=H.isBatchedMesh===!0,et=!!v.map,Ze=!!v.matcap,D=!!O,zt=!!v.aoMap,Ye=!!v.lightMap,Ke=!!v.bumpMap,Pe=!!v.normalMap,ut=!!v.displacementMap,Ue=!!v.emissiveMap,C=!!v.metalnessMap,S=!!v.roughnessMap,G=v.anisotropy>0,Q=v.clearcoat>0,ne=v.dispersion>0,K=v.iridescence>0,we=v.sheen>0,oe=v.transmission>0,ve=G&&!!v.anisotropyMap,je=Q&&!!v.clearcoatMap,se=Q&&!!v.clearcoatNormalMap,ye=Q&&!!v.clearcoatRoughnessMap,Ce=K&&!!v.iridescenceMap,Le=K&&!!v.iridescenceThicknessMap,Me=we&&!!v.sheenColorMap,He=we&&!!v.sheenRoughnessMap,Fe=!!v.specularMap,at=!!v.specularColorMap,U=!!v.specularIntensityMap,he=oe&&!!v.transmissionMap,Y=oe&&!!v.thicknessMap,te=!!v.gradientMap,de=!!v.alphaMap,ue=v.alphaTest>0,Je=!!v.alphaHash,Mt=!!v.extensions;let Ut=Gi;v.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(Ut=r.toneMapping);const Qe={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:ie,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:Xe,batchingColor:Xe&&H._colorsTexture!==null,instancing:Re,instancingColor:Re&&H.instanceColor!==null,instancingMorph:Re&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ke===null?r.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:$i,alphaToCoverage:!!v.alphaToCoverage,map:et,matcap:Ze,envMap:D,envMapMode:D&&O.mapping,envMapCubeUVHeight:q,aoMap:zt,lightMap:Ye,bumpMap:Ke,normalMap:Pe,displacementMap:p&&ut,emissiveMap:Ue,normalMapObjectSpace:Pe&&v.normalMapType===Ph,normalMapTangentSpace:Pe&&v.normalMapType===Hl,metalnessMap:C,roughnessMap:S,anisotropy:G,anisotropyMap:ve,clearcoat:Q,clearcoatMap:je,clearcoatNormalMap:se,clearcoatRoughnessMap:ye,dispersion:ne,iridescence:K,iridescenceMap:Ce,iridescenceThicknessMap:Le,sheen:we,sheenColorMap:Me,sheenRoughnessMap:He,specularMap:Fe,specularColorMap:at,specularIntensityMap:U,transmission:oe,transmissionMap:he,thicknessMap:Y,gradientMap:te,opaque:v.transparent===!1&&v.blending===Nn&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:ue,alphaHash:Je,combine:v.combine,mapUv:et&&m(v.map.channel),aoMapUv:zt&&m(v.aoMap.channel),lightMapUv:Ye&&m(v.lightMap.channel),bumpMapUv:Ke&&m(v.bumpMap.channel),normalMapUv:Pe&&m(v.normalMap.channel),displacementMapUv:ut&&m(v.displacementMap.channel),emissiveMapUv:Ue&&m(v.emissiveMap.channel),metalnessMapUv:C&&m(v.metalnessMap.channel),roughnessMapUv:S&&m(v.roughnessMap.channel),anisotropyMapUv:ve&&m(v.anisotropyMap.channel),clearcoatMapUv:je&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:se&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:He&&m(v.sheenRoughnessMap.channel),specularMapUv:Fe&&m(v.specularMap.channel),specularColorMapUv:at&&m(v.specularColorMap.channel),specularIntensityMapUv:U&&m(v.specularIntensityMap.channel),transmissionMapUv:he&&m(v.transmissionMap.channel),thicknessMapUv:Y&&m(v.thicknessMap.channel),alphaMapUv:de&&m(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Pe||G),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!B.attributes.uv&&(et||de),fog:!!$,useFog:v.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:H.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:me,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&k.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ut,decodeVideoTexture:et&&v.map.isVideoTexture===!0&&rt.getTransfer(v.map.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Gt,flipSided:v.side===Vt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Mt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&v.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function M(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const k in v.defines)y.push(k),y.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(_(y,v),w(y,v),y.push(r.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function _(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function w(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.alphaToCoverage&&o.enable(20),v.push(o.mask)}function E(v){const y=x[v.type];let k;if(y){const F=mi[y];k=ad.clone(F.uniforms)}else k=v.uniforms;return k}function T(v,y){let k;for(let F=0,H=h.length;F<H;F++){const $=h[F];if($.cacheKey===y){k=$,++k.usedTimes;break}}return k===void 0&&(k=new ym(r,y,v,s),h.push(k)),k}function A(v){if(--v.usedTimes===0){const y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function P(v){l.remove(v)}function L(){l.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:E,acquireProgram:T,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:L}}function Tm(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Em(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function al(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ol(){const r=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(u,d,p,g,x,m){let f=r[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,d,p,g,x,m){const f=a(u,d,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):t.push(f)}function l(u,d,p,g,x,m){const f=a(u,d,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Em),i.length>1&&i.sort(d||al),n.length>1&&n.sort(d||al)}function h(){for(let u=e,d=r.length;u<d;u++){const p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function Am(){let r=new WeakMap;function e(i,n){const s=r.get(i);let a;return s===void 0?(a=new ol,r.set(i,[a])):n>=s.length?(a=new ol,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Cm(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new We};break;case"SpotLight":t={position:new R,direction:new R,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function Rm(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let Pm=0;function Lm(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Dm(r){const e=new Cm,t=Rm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const n=new R,s=new ct,a=new ct;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,M=0,_=0,w=0,E=0,T=0,A=0;c.sort(Lm);for(let L=0,v=c.length;L<v;L++){const y=c[L],k=y.color,F=y.intensity,H=y.distance,$=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(y.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(y.sh.coefficients[B],F);A++}else if(y.isDirectionalLight){const B=e.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const Z=y.shadow,O=t.get(y);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=y.shadow.matrix,M++}i.directional[p]=B,p++}else if(y.isSpotLight){const B=e.get(y);B.position.setFromMatrixPosition(y.matrixWorld),B.color.copy(k).multiplyScalar(F),B.distance=H,B.coneCos=Math.cos(y.angle),B.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),B.decay=y.decay,i.spot[x]=B;const Z=y.shadow;if(y.map&&(i.spotLightMap[E]=y.map,E++,Z.updateMatrices(y),y.castShadow&&T++),i.spotLightMatrix[x]=Z.matrix,y.castShadow){const O=t.get(y);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=$,w++}x++}else if(y.isRectAreaLight){const B=e.get(y);B.color.copy(k).multiplyScalar(F),B.halfWidth.set(y.width*.5,0,0),B.halfHeight.set(0,y.height*.5,0),i.rectArea[m]=B,m++}else if(y.isPointLight){const B=e.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),B.distance=y.distance,B.decay=y.decay,y.castShadow){const Z=y.shadow,O=t.get(y);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=y.shadow.matrix,_++}i.point[g]=B,g++}else if(y.isHemisphereLight){const B=e.get(y);B.skyColor.copy(y.color).multiplyScalar(F),B.groundColor.copy(y.groundColor).multiplyScalar(F),i.hemi[f]=B,f++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==w||P.numSpotMaps!==E||P.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=w+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=w,P.numSpotMaps=E,P.numLightProbes=A,i.version=Pm++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const _=c[f];if(_.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),u++}else if(_.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const w=i.rectArea[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const w=i.hemi[x];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function ll(r){const e=new Dm(r),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Im(r){let e=new WeakMap;function t(n,s=0){const a=e.get(n);let o;return a===void 0?(o=new ll(r),e.set(n,[o])):s>=a.length?(o=new ll(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class Um extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nm extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bm(r,e,t){let i=new lo;const n=new pe,s=new pe,a=new dt,o=new Um({depthPacking:Rh}),l=new Nm,c={},h=t.maxTextureSize,u={[Xi]:Vt,[Vt]:Xi,[Gt]:Gt},d=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:km,fragmentShader:Fm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Jt;g.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new z(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let f=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const L=r.getRenderTarget(),v=r.getActiveCubeFace(),y=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Hi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=f!==Ri&&this.type===Ri,H=f===Ri&&this.type!==Ri;for(let $=0,B=T.length;$<B;$++){const Z=T[$],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);const q=O.getFrameExtents();if(n.multiply(q),s.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/q.x),n.x=s.x*q.x,O.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/q.y),n.y=s.y*q.y,O.mapSize.y=s.y)),O.map===null||F===!0||H===!0){const ee=this.type!==Ri?{minFilter:Xt,magFilter:Xt}:{};O.map!==null&&O.map.dispose(),O.map=new dn(n.x,n.y,ee),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();const J=O.getViewportCount();for(let ee=0;ee<J;ee++){const re=O.getViewport(ee);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),k.viewport(a),O.updateMatrices(Z,ee),i=O.getFrustum(),w(A,P,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===Ri&&M(O,P),O.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(L,v,y)};function M(T,A){const P=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new dn(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,P,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,P,p,x,null)}function _(T,A,P,L){let v=null;const y=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(y!==void 0)v=y;else if(v=P.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=v.uuid,F=A.uuid;let H=c[k];H===void 0&&(H={},c[k]=H);let $=H[F];$===void 0&&($=v.clone(),H[F]=$,A.addEventListener("dispose",E)),v=$}if(v.visible=A.visible,v.wireframe=A.wireframe,L===Ri?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=r.properties.get(v);k.light=P}return v}function w(T,A,P,L,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Ri)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const F=e.update(T),H=T.material;if(Array.isArray(H)){const $=F.groups;for(let B=0,Z=$.length;B<Z;B++){const O=$[B],q=H[O.materialIndex];if(q&&q.visible){const J=_(T,q,L,v);T.onBeforeShadow(r,T,A,P,F,J,O),r.renderBufferDirect(P,null,F,J,T,O),T.onAfterShadow(r,T,A,P,F,J,O)}}}else if(H.visible){const $=_(T,H,L,v);T.onBeforeShadow(r,T,A,P,F,$,null),r.renderBufferDirect(P,null,F,$,T,null),T.onAfterShadow(r,T,A,P,F,$,null)}}const k=T.children;for(let F=0,H=k.length;F<H;F++)w(k[F],A,P,L,v)}function E(T){T.target.removeEventListener("dispose",E);for(const P in c){const L=c[P],v=T.target.uuid;v in L&&(L[v].dispose(),delete L[v])}}}const zm={[ua]:fa,[pa]:va,[ma]:xa,[Bn]:ga,[fa]:ua,[va]:pa,[xa]:ma,[ga]:Bn};function Om(r){function e(){let U=!1;const he=new dt;let Y=null;const te=new dt(0,0,0,0);return{setMask:function(de){Y!==de&&!U&&(r.colorMask(de,de,de,de),Y=de)},setLocked:function(de){U=de},setClear:function(de,ue,Je,Mt,Ut){Ut===!0&&(de*=Mt,ue*=Mt,Je*=Mt),he.set(de,ue,Je,Mt),te.equals(he)===!1&&(r.clearColor(de,ue,Je,Mt),te.copy(he))},reset:function(){U=!1,Y=null,te.set(-1,0,0,0)}}}function t(){let U=!1,he=!1,Y=null,te=null,de=null;return{setReversed:function(ue){he=ue},setTest:function(ue){ue?ce(r.DEPTH_TEST):ge(r.DEPTH_TEST)},setMask:function(ue){Y!==ue&&!U&&(r.depthMask(ue),Y=ue)},setFunc:function(ue){if(he&&(ue=zm[ue]),te!==ue){switch(ue){case ua:r.depthFunc(r.NEVER);break;case fa:r.depthFunc(r.ALWAYS);break;case pa:r.depthFunc(r.LESS);break;case Bn:r.depthFunc(r.LEQUAL);break;case ma:r.depthFunc(r.EQUAL);break;case ga:r.depthFunc(r.GEQUAL);break;case va:r.depthFunc(r.GREATER);break;case xa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}te=ue}},setLocked:function(ue){U=ue},setClear:function(ue){de!==ue&&(r.clearDepth(ue),de=ue)},reset:function(){U=!1,Y=null,te=null,de=null}}}function i(){let U=!1,he=null,Y=null,te=null,de=null,ue=null,Je=null,Mt=null,Ut=null;return{setTest:function(Qe){U||(Qe?ce(r.STENCIL_TEST):ge(r.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!U&&(r.stencilMask(Qe),he=Qe)},setFunc:function(Qe,Nt,Qt){(Y!==Qe||te!==Nt||de!==Qt)&&(r.stencilFunc(Qe,Nt,Qt),Y=Qe,te=Nt,de=Qt)},setOp:function(Qe,Nt,Qt){(ue!==Qe||Je!==Nt||Mt!==Qt)&&(r.stencilOp(Qe,Nt,Qt),ue=Qe,Je=Nt,Mt=Qt)},setLocked:function(Qe){U=Qe},setClear:function(Qe){Ut!==Qe&&(r.clearStencil(Qe),Ut=Qe)},reset:function(){U=!1,he=null,Y=null,te=null,de=null,ue=null,Je=null,Mt=null,Ut=null}}}const n=new e,s=new t,a=new i,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],p=null,g=!1,x=null,m=null,f=null,M=null,_=null,w=null,E=null,T=new We(0,0,0),A=0,P=!1,L=null,v=null,y=null,k=null,F=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,B=0;const Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=B>=1):Z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=B>=2);let O=null,q={};const J=r.getParameter(r.SCISSOR_BOX),ee=r.getParameter(r.VIEWPORT),re=new dt().fromArray(J),me=new dt().fromArray(ee);function X(U,he,Y,te){const de=new Uint8Array(4),ue=r.createTexture();r.bindTexture(U,ue),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Je=0;Je<Y;Je++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(he,0,r.RGBA,1,1,te,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(he+Je,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return ue}const ie={};ie[r.TEXTURE_2D]=X(r.TEXTURE_2D,r.TEXTURE_2D,1),ie[r.TEXTURE_CUBE_MAP]=X(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[r.TEXTURE_2D_ARRAY]=X(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ie[r.TEXTURE_3D]=X(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ce(r.DEPTH_TEST),s.setFunc(Bn),Ye(!1),Ke(xo),ce(r.CULL_FACE),D(Hi);function ce(U){c[U]!==!0&&(r.enable(U),c[U]=!0)}function ge(U){c[U]!==!1&&(r.disable(U),c[U]=!1)}function ke(U,he){return h[U]!==he?(r.bindFramebuffer(U,he),h[U]=he,U===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=he),U===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=he),!0):!1}function Re(U,he){let Y=d,te=!1;if(U){Y=u.get(he),Y===void 0&&(Y=[],u.set(he,Y));const de=U.textures;if(Y.length!==de.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let ue=0,Je=de.length;ue<Je;ue++)Y[ue]=r.COLOR_ATTACHMENT0+ue;Y.length=de.length,te=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,te=!0);te&&r.drawBuffers(Y)}function Xe(U){return p!==U?(r.useProgram(U),p=U,!0):!1}const et={[rn]:r.FUNC_ADD,[ih]:r.FUNC_SUBTRACT,[nh]:r.FUNC_REVERSE_SUBTRACT};et[sh]=r.MIN,et[rh]=r.MAX;const Ze={[ah]:r.ZERO,[oh]:r.ONE,[lh]:r.SRC_COLOR,[ha]:r.SRC_ALPHA,[ph]:r.SRC_ALPHA_SATURATE,[uh]:r.DST_COLOR,[hh]:r.DST_ALPHA,[ch]:r.ONE_MINUS_SRC_COLOR,[da]:r.ONE_MINUS_SRC_ALPHA,[fh]:r.ONE_MINUS_DST_COLOR,[dh]:r.ONE_MINUS_DST_ALPHA,[mh]:r.CONSTANT_COLOR,[gh]:r.ONE_MINUS_CONSTANT_COLOR,[vh]:r.CONSTANT_ALPHA,[xh]:r.ONE_MINUS_CONSTANT_ALPHA};function D(U,he,Y,te,de,ue,Je,Mt,Ut,Qe){if(U===Hi){g===!0&&(ge(r.BLEND),g=!1);return}if(g===!1&&(ce(r.BLEND),g=!0),U!==th){if(U!==x||Qe!==P){if((m!==rn||_!==rn)&&(r.blendEquation(r.FUNC_ADD),m=rn,_=rn),Qe)switch(U){case Nn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gi:r.blendFunc(r.ONE,r.ONE);break;case _o:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yo:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Nn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gi:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case _o:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yo:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}f=null,M=null,w=null,E=null,T.set(0,0,0),A=0,x=U,P=Qe}return}de=de||he,ue=ue||Y,Je=Je||te,(he!==m||de!==_)&&(r.blendEquationSeparate(et[he],et[de]),m=he,_=de),(Y!==f||te!==M||ue!==w||Je!==E)&&(r.blendFuncSeparate(Ze[Y],Ze[te],Ze[ue],Ze[Je]),f=Y,M=te,w=ue,E=Je),(Mt.equals(T)===!1||Ut!==A)&&(r.blendColor(Mt.r,Mt.g,Mt.b,Ut),T.copy(Mt),A=Ut),x=U,P=!1}function zt(U,he){U.side===Gt?ge(r.CULL_FACE):ce(r.CULL_FACE);let Y=U.side===Vt;he&&(Y=!Y),Ye(Y),U.blending===Nn&&U.transparent===!1?D(Hi):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),n.setMask(U.colorWrite);const te=U.stencilWrite;a.setTest(te),te&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ut(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):ge(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(U){L!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),L=U)}function Ke(U){U!==Jc?(ce(r.CULL_FACE),U!==v&&(U===xo?r.cullFace(r.BACK):U===Qc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ge(r.CULL_FACE),v=U}function Pe(U){U!==y&&($&&r.lineWidth(U),y=U)}function ut(U,he,Y){U?(ce(r.POLYGON_OFFSET_FILL),(k!==he||F!==Y)&&(r.polygonOffset(he,Y),k=he,F=Y)):ge(r.POLYGON_OFFSET_FILL)}function Ue(U){U?ce(r.SCISSOR_TEST):ge(r.SCISSOR_TEST)}function C(U){U===void 0&&(U=r.TEXTURE0+H-1),O!==U&&(r.activeTexture(U),O=U)}function S(U,he,Y){Y===void 0&&(O===null?Y=r.TEXTURE0+H-1:Y=O);let te=q[Y];te===void 0&&(te={type:void 0,texture:void 0},q[Y]=te),(te.type!==U||te.texture!==he)&&(O!==Y&&(r.activeTexture(Y),O=Y),r.bindTexture(U,he||ie[U]),te.type=U,te.texture=he)}function G(){const U=q[O];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function je(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(U){re.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),re.copy(U))}function Me(U){me.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),me.copy(U))}function He(U,he){let Y=l.get(he);Y===void 0&&(Y=new WeakMap,l.set(he,Y));let te=Y.get(U);te===void 0&&(te=r.getUniformBlockIndex(he,U.name),Y.set(U,te))}function Fe(U,he){const te=l.get(he).get(U);o.get(he)!==te&&(r.uniformBlockBinding(he,te,U.__bindingPointIndex),o.set(he,te))}function at(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},O=null,q={},h={},u=new WeakMap,d=[],p=null,g=!1,x=null,m=null,f=null,M=null,_=null,w=null,E=null,T=new We(0,0,0),A=0,P=!1,L=null,v=null,y=null,k=null,F=null,re.set(0,0,r.canvas.width,r.canvas.height),me.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}return{buffers:{color:n,depth:s,stencil:a},enable:ce,disable:ge,bindFramebuffer:ke,drawBuffers:Re,useProgram:Xe,setBlending:D,setMaterial:zt,setFlipSided:Ye,setCullFace:Ke,setLineWidth:Pe,setPolygonOffset:ut,setScissorTest:Ue,activeTexture:C,bindTexture:S,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:ne,texImage2D:ye,texImage3D:Ce,updateUBOMapping:He,uniformBlockBinding:Fe,texStorage2D:je,texStorage3D:se,texSubImage2D:K,texSubImage3D:we,compressedTexSubImage2D:oe,compressedTexSubImage3D:ve,scissor:Le,viewport:Me,reset:at}}function cl(r,e,t,i){const n=Hm(i);switch(t){case Nl:return r*e;case Fl:return r*e;case Bl:return r*e*2;case io:return r*e/n.components*n.byteLength;case no:return r*e/n.components*n.byteLength;case zl:return r*e*2/n.components*n.byteLength;case so:return r*e*2/n.components*n.byteLength;case kl:return r*e*3/n.components*n.byteLength;case ui:return r*e*4/n.components*n.byteLength;case ro:return r*e*4/n.components*n.byteLength;case Qs:case er:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case tr:case ir:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ba:case Ta:return Math.max(r,16)*Math.max(e,8)/4;case Sa:case wa:return Math.max(r,8)*Math.max(e,8)/2;case Ea:case Aa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ca:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Da:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case za:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case nr:case Va:case Wa:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ol:case Xa:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ya:case $a:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hm(r){switch(r){case Li:case Dl:return{byteLength:1,components:1};case ps:case Il:case gs:return{byteLength:2,components:1};case eo:case to:return{byteLength:2,components:4};case hn:case Qa:case xi:return{byteLength:4,components:1};case Ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Gm(r,e,t,i,n,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return p?new OffscreenCanvas(C,S):fr("canvas")}function x(C,S,G){let Q=1;const ne=Ue(C);if((ne.width>G||ne.height>G)&&(Q=G/Math.max(ne.width,ne.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(Q*ne.width),we=Math.floor(Q*ne.height);u===void 0&&(u=g(K,we));const oe=S?g(K,we):u;return oe.width=K,oe.height=we,oe.getContext("2d").drawImage(C,0,0,K,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+we+")."),oe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function m(C){return C.generateMipmaps&&C.minFilter!==Xt&&C.minFilter!==di}function f(C){r.generateMipmap(C)}function M(C,S,G,Q,ne=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=S;if(S===r.RED&&(G===r.FLOAT&&(K=r.R32F),G===r.HALF_FLOAT&&(K=r.R16F),G===r.UNSIGNED_BYTE&&(K=r.R8)),S===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.R8UI),G===r.UNSIGNED_SHORT&&(K=r.R16UI),G===r.UNSIGNED_INT&&(K=r.R32UI),G===r.BYTE&&(K=r.R8I),G===r.SHORT&&(K=r.R16I),G===r.INT&&(K=r.R32I)),S===r.RG&&(G===r.FLOAT&&(K=r.RG32F),G===r.HALF_FLOAT&&(K=r.RG16F),G===r.UNSIGNED_BYTE&&(K=r.RG8)),S===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RG8UI),G===r.UNSIGNED_SHORT&&(K=r.RG16UI),G===r.UNSIGNED_INT&&(K=r.RG32UI),G===r.BYTE&&(K=r.RG8I),G===r.SHORT&&(K=r.RG16I),G===r.INT&&(K=r.RG32I)),S===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGB8UI),G===r.UNSIGNED_SHORT&&(K=r.RGB16UI),G===r.UNSIGNED_INT&&(K=r.RGB32UI),G===r.BYTE&&(K=r.RGB8I),G===r.SHORT&&(K=r.RGB16I),G===r.INT&&(K=r.RGB32I)),S===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),G===r.UNSIGNED_INT&&(K=r.RGBA32UI),G===r.BYTE&&(K=r.RGBA8I),G===r.SHORT&&(K=r.RGBA16I),G===r.INT&&(K=r.RGBA32I)),S===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),S===r.RGBA){const we=ne?lr:rt.getTransfer(Q);G===r.FLOAT&&(K=r.RGBA32F),G===r.HALF_FLOAT&&(K=r.RGBA16F),G===r.UNSIGNED_BYTE&&(K=we===mt?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,S){let G;return C?S===null||S===hn||S===Hn?G=r.DEPTH24_STENCIL8:S===xi?G=r.DEPTH32F_STENCIL8:S===ps&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hn||S===Hn?G=r.DEPTH_COMPONENT24:S===xi?G=r.DEPTH_COMPONENT32F:S===ps&&(G=r.DEPTH_COMPONENT16),G}function w(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xt&&C.minFilter!==di?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){const S=C.target;S.removeEventListener("dispose",E),A(S),S.isVideoTexture&&h.delete(S)}function T(C){const S=C.target;S.removeEventListener("dispose",T),L(S)}function A(C){const S=i.get(C);if(S.__webglInit===void 0)return;const G=C.source,Q=d.get(G);if(Q){const ne=Q[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&P(C),Object.keys(Q).length===0&&d.delete(G)}i.remove(C)}function P(C){const S=i.get(C);r.deleteTexture(S.__webglTexture);const G=C.source,Q=d.get(G);delete Q[S.__cacheKey],a.memory.textures--}function L(C){const S=i.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ne=0;ne<S.__webglFramebuffer[Q].length;ne++)r.deleteFramebuffer(S.__webglFramebuffer[Q][ne]);else r.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)r.deleteFramebuffer(S.__webglFramebuffer[Q]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=C.textures;for(let Q=0,ne=G.length;Q<ne;Q++){const K=i.get(G[Q]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(G[Q])}i.remove(C)}let v=0;function y(){v=0}function k(){const C=v;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),v+=1,C}function F(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function H(C,S){const G=i.get(C);if(C.isVideoTexture&&Pe(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(G,C,S);return}}t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+S)}function $(C,S){const G=i.get(C);if(C.version>0&&G.__version!==C.version){me(G,C,S);return}t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+S)}function B(C,S){const G=i.get(C);if(C.version>0&&G.__version!==C.version){me(G,C,S);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+S)}function Z(C,S){const G=i.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,S);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+S)}const O={[fs]:r.REPEAT,[jt]:r.CLAMP_TO_EDGE,[Ma]:r.MIRRORED_REPEAT},q={[Xt]:r.NEAREST,[Ah]:r.NEAREST_MIPMAP_NEAREST,[bs]:r.NEAREST_MIPMAP_LINEAR,[di]:r.LINEAR,[br]:r.LINEAR_MIPMAP_NEAREST,[ln]:r.LINEAR_MIPMAP_LINEAR},J={[Lh]:r.NEVER,[Fh]:r.ALWAYS,[Dh]:r.LESS,[Gl]:r.LEQUAL,[Ih]:r.EQUAL,[kh]:r.GEQUAL,[Uh]:r.GREATER,[Nh]:r.NOTEQUAL};function ee(C,S){if(S.type===xi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===di||S.magFilter===br||S.magFilter===bs||S.magFilter===ln||S.minFilter===di||S.minFilter===br||S.minFilter===bs||S.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,O[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,O[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,O[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,q[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,q[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,J[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xt||S.minFilter!==bs&&S.minFilter!==ln||S.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(C,S){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));const Q=S.source;let ne=d.get(Q);ne===void 0&&(ne={},d.set(Q,ne));const K=F(S);if(K!==C.__cacheKey){ne[K]===void 0&&(ne[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[K].usedTimes++;const we=ne[C.__cacheKey];we!==void 0&&(ne[C.__cacheKey].usedTimes--,we.usedTimes===0&&P(S)),C.__cacheKey=K,C.__webglTexture=ne[K].texture}return G}function me(C,S,G){let Q=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=r.TEXTURE_3D);const ne=re(C,S),K=S.source;t.bindTexture(Q,C.__webglTexture,r.TEXTURE0+G);const we=i.get(K);if(K.version!==we.__version||ne===!0){t.activeTexture(r.TEXTURE0+G);const oe=rt.getPrimaries(rt.workingColorSpace),ve=S.colorSpace===Oi?null:rt.getPrimaries(S.colorSpace),je=S.colorSpace===Oi||oe===ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let se=x(S.image,!1,n.maxTextureSize);se=ut(S,se);const ye=s.convert(S.format,S.colorSpace),Ce=s.convert(S.type);let Le=M(S.internalFormat,ye,Ce,S.colorSpace,S.isVideoTexture);ee(Q,S);let Me;const He=S.mipmaps,Fe=S.isVideoTexture!==!0,at=we.__version===void 0||ne===!0,U=K.dataReady,he=w(S,se);if(S.isDepthTexture)Le=_(S.format===Gn,S.type),at&&(Fe?t.texStorage2D(r.TEXTURE_2D,1,Le,se.width,se.height):t.texImage2D(r.TEXTURE_2D,0,Le,se.width,se.height,0,ye,Ce,null));else if(S.isDataTexture)if(He.length>0){Fe&&at&&t.texStorage2D(r.TEXTURE_2D,he,Le,He[0].width,He[0].height);for(let Y=0,te=He.length;Y<te;Y++)Me=He[Y],Fe?U&&t.texSubImage2D(r.TEXTURE_2D,Y,0,0,Me.width,Me.height,ye,Ce,Me.data):t.texImage2D(r.TEXTURE_2D,Y,Le,Me.width,Me.height,0,ye,Ce,Me.data);S.generateMipmaps=!1}else Fe?(at&&t.texStorage2D(r.TEXTURE_2D,he,Le,se.width,se.height),U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se.width,se.height,ye,Ce,se.data)):t.texImage2D(r.TEXTURE_2D,0,Le,se.width,se.height,0,ye,Ce,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&at&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,Le,He[0].width,He[0].height,se.depth);for(let Y=0,te=He.length;Y<te;Y++)if(Me=He[Y],S.format!==ui)if(ye!==null)if(Fe){if(U)if(S.layerUpdates.size>0){const de=cl(Me.width,Me.height,S.format,S.type);for(const ue of S.layerUpdates){const Je=Me.data.subarray(ue*de/Me.data.BYTES_PER_ELEMENT,(ue+1)*de/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,ue,Me.width,Me.height,1,ye,Je,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,se.depth,ye,Me.data,0,0)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Le,Me.width,Me.height,se.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?U&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,se.depth,ye,Ce,Me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Y,Le,Me.width,Me.height,se.depth,0,ye,Ce,Me.data)}else{Fe&&at&&t.texStorage2D(r.TEXTURE_2D,he,Le,He[0].width,He[0].height);for(let Y=0,te=He.length;Y<te;Y++)Me=He[Y],S.format!==ui?ye!==null?Fe?U&&t.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(r.TEXTURE_2D,Y,Le,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?U&&t.texSubImage2D(r.TEXTURE_2D,Y,0,0,Me.width,Me.height,ye,Ce,Me.data):t.texImage2D(r.TEXTURE_2D,Y,Le,Me.width,Me.height,0,ye,Ce,Me.data)}else if(S.isDataArrayTexture)if(Fe){if(at&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,Le,se.width,se.height,se.depth),U)if(S.layerUpdates.size>0){const Y=cl(se.width,se.height,S.format,S.type);for(const te of S.layerUpdates){const de=se.data.subarray(te*Y/se.data.BYTES_PER_ELEMENT,(te+1)*Y/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,te,se.width,se.height,1,ye,Ce,de)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,Ce,se.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Le,se.width,se.height,se.depth,0,ye,Ce,se.data);else if(S.isData3DTexture)Fe?(at&&t.texStorage3D(r.TEXTURE_3D,he,Le,se.width,se.height,se.depth),U&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,Ce,se.data)):t.texImage3D(r.TEXTURE_3D,0,Le,se.width,se.height,se.depth,0,ye,Ce,se.data);else if(S.isFramebufferTexture){if(at)if(Fe)t.texStorage2D(r.TEXTURE_2D,he,Le,se.width,se.height);else{let Y=se.width,te=se.height;for(let de=0;de<he;de++)t.texImage2D(r.TEXTURE_2D,de,Le,Y,te,0,ye,Ce,null),Y>>=1,te>>=1}}else if(He.length>0){if(Fe&&at){const Y=Ue(He[0]);t.texStorage2D(r.TEXTURE_2D,he,Le,Y.width,Y.height)}for(let Y=0,te=He.length;Y<te;Y++)Me=He[Y],Fe?U&&t.texSubImage2D(r.TEXTURE_2D,Y,0,0,ye,Ce,Me):t.texImage2D(r.TEXTURE_2D,Y,Le,ye,Ce,Me);S.generateMipmaps=!1}else if(Fe){if(at){const Y=Ue(se);t.texStorage2D(r.TEXTURE_2D,he,Le,Y.width,Y.height)}U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ye,Ce,se)}else t.texImage2D(r.TEXTURE_2D,0,Le,ye,Ce,se);m(S)&&f(Q),we.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function X(C,S,G){if(S.image.length!==6)return;const Q=re(C,S),ne=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+G);const K=i.get(ne);if(ne.version!==K.__version||Q===!0){t.activeTexture(r.TEXTURE0+G);const we=rt.getPrimaries(rt.workingColorSpace),oe=S.colorSpace===Oi?null:rt.getPrimaries(S.colorSpace),ve=S.colorSpace===Oi||we===oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const je=S.isCompressedTexture||S.image[0].isCompressedTexture,se=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let te=0;te<6;te++)!je&&!se?ye[te]=x(S.image[te],!0,n.maxCubemapSize):ye[te]=se?S.image[te].image:S.image[te],ye[te]=ut(S,ye[te]);const Ce=ye[0],Le=s.convert(S.format,S.colorSpace),Me=s.convert(S.type),He=M(S.internalFormat,Le,Me,S.colorSpace),Fe=S.isVideoTexture!==!0,at=K.__version===void 0||Q===!0,U=ne.dataReady;let he=w(S,Ce);ee(r.TEXTURE_CUBE_MAP,S);let Y;if(je){Fe&&at&&t.texStorage2D(r.TEXTURE_CUBE_MAP,he,He,Ce.width,Ce.height);for(let te=0;te<6;te++){Y=ye[te].mipmaps;for(let de=0;de<Y.length;de++){const ue=Y[de];S.format!==ui?Le!==null?Fe?U&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,de,0,0,ue.width,ue.height,Le,ue.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,de,He,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,de,0,0,ue.width,ue.height,Le,Me,ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,de,He,ue.width,ue.height,0,Le,Me,ue.data)}}}else{if(Y=S.mipmaps,Fe&&at){Y.length>0&&he++;const te=Ue(ye[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,he,He,te.width,te.height)}for(let te=0;te<6;te++)if(se){Fe?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ye[te].width,ye[te].height,Le,Me,ye[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,He,ye[te].width,ye[te].height,0,Le,Me,ye[te].data);for(let de=0;de<Y.length;de++){const Je=Y[de].image[te].image;Fe?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,de+1,0,0,Je.width,Je.height,Le,Me,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,de+1,He,Je.width,Je.height,0,Le,Me,Je.data)}}else{Fe?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le,Me,ye[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,He,Le,Me,ye[te]);for(let de=0;de<Y.length;de++){const ue=Y[de];Fe?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,de+1,0,0,Le,Me,ue.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,de+1,He,Le,Me,ue.image[te])}}}m(S)&&f(r.TEXTURE_CUBE_MAP),K.__version=ne.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ie(C,S,G,Q,ne,K){const we=s.convert(G.format,G.colorSpace),oe=s.convert(G.type),ve=M(G.internalFormat,we,oe,G.colorSpace);if(!i.get(S).__hasExternalTextures){const se=Math.max(1,S.width>>K),ye=Math.max(1,S.height>>K);ne===r.TEXTURE_3D||ne===r.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,ve,se,ye,S.depth,0,we,oe,null):t.texImage2D(ne,K,ve,se,ye,0,we,oe,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),Ke(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,ne,i.get(G).__webglTexture,0,Ye(S)):(ne===r.TEXTURE_2D||ne>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,ne,i.get(G).__webglTexture,K),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ce(C,S,G){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){const Q=S.depthTexture,ne=Q&&Q.isDepthTexture?Q.type:null,K=_(S.stencilBuffer,ne),we=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=Ye(S);Ke(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe,K,S.width,S.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,K,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,K,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,we,r.RENDERBUFFER,C)}else{const Q=S.textures;for(let ne=0;ne<Q.length;ne++){const K=Q[ne],we=s.convert(K.format,K.colorSpace),oe=s.convert(K.type),ve=M(K.internalFormat,we,oe,K.colorSpace),je=Ye(S);G&&Ke(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,je,ve,S.width,S.height):Ke(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,je,ve,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,ve,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);const Q=i.get(S.depthTexture).__webglTexture,ne=Ye(S);if(S.depthTexture.format===kn)Ke(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,ne):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Gn)Ke(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,ne):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ke(C){const S=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){const ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",ne)};Q.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=Q}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ge(S.__webglFramebuffer,C)}else if(G){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=r.createRenderbuffer(),ce(S.__webglDepthbuffer[Q],C,!1);else{const ne=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,ne,r.RENDERBUFFER,K)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ce(S.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ne),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,ne)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Re(C,S,G){const Q=i.get(C);S!==void 0&&ie(Q.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&ke(C)}function Xe(C){const S=C.texture,G=i.get(C),Q=i.get(S);C.addEventListener("dispose",T);const ne=C.textures,K=C.isWebGLCubeRenderTarget===!0,we=ne.length>1;if(we||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=S.version,a.memory.textures++),K){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let ve=0;ve<S.mipmaps.length;ve++)G.__webglFramebuffer[oe][ve]=r.createFramebuffer()}else G.__webglFramebuffer[oe]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<S.mipmaps.length;oe++)G.__webglFramebuffer[oe]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(we)for(let oe=0,ve=ne.length;oe<ve;oe++){const je=i.get(ne[oe]);je.__webglTexture===void 0&&(je.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&Ke(C)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<ne.length;oe++){const ve=ne[oe];G.__webglColorRenderbuffer[oe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);const je=s.convert(ve.format,ve.colorSpace),se=s.convert(ve.type),ye=M(ve.internalFormat,je,se,ve.colorSpace,C.isXRRenderTarget===!0),Ce=Ye(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce,ye,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),ee(r.TEXTURE_CUBE_MAP,S);for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)ie(G.__webglFramebuffer[oe][ve],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ve);else ie(G.__webglFramebuffer[oe],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(S)&&f(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let oe=0,ve=ne.length;oe<ve;oe++){const je=ne[oe],se=i.get(je);t.bindTexture(r.TEXTURE_2D,se.__webglTexture),ee(r.TEXTURE_2D,je),ie(G.__webglFramebuffer,C,je,r.COLOR_ATTACHMENT0+oe,r.TEXTURE_2D,0),m(je)&&f(r.TEXTURE_2D)}t.unbindTexture()}else{let oe=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(oe,Q.__webglTexture),ee(oe,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)ie(G.__webglFramebuffer[ve],C,S,r.COLOR_ATTACHMENT0,oe,ve);else ie(G.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,oe,0);m(S)&&f(oe),t.unbindTexture()}C.depthBuffer&&ke(C)}function et(C){const S=C.textures;for(let G=0,Q=S.length;G<Q;G++){const ne=S[G];if(m(ne)){const K=C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,we=i.get(ne).__webglTexture;t.bindTexture(K,we),f(K),t.unbindTexture()}}}const Ze=[],D=[];function zt(C){if(C.samples>0){if(Ke(C)===!1){const S=C.textures,G=C.width,Q=C.height;let ne=r.COLOR_BUFFER_BIT;const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=i.get(C),oe=S.length>1;if(oe)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=r.STENCIL_BUFFER_BIT)),oe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);const je=i.get(S[ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,je,0)}r.blitFramebuffer(0,0,G,Q,0,0,G,Q,ne,r.NEAREST),l===!0&&(Ze.length=0,D.length=0,Ze.push(r.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ze.push(K),D.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),oe)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);const je=i.get(S[ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,je,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Ye(C){return Math.min(n.maxSamples,C.samples)}function Ke(C){const S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pe(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function ut(C,S){const G=C.colorSpace,Q=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==$i&&G!==Oi&&(rt.getTransfer(G)===mt?(Q!==ui||ne!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Ue(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=y,this.setTexture2D=H,this.setTexture2DArray=$,this.setTexture3D=B,this.setTextureCube=Z,this.rebindTextures=Re,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ke}function Vm(r,e){function t(i,n=Oi){let s;const a=rt.getTransfer(n);if(i===Li)return r.UNSIGNED_BYTE;if(i===eo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===to)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Ul)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Dl)return r.BYTE;if(i===Il)return r.SHORT;if(i===ps)return r.UNSIGNED_SHORT;if(i===Qa)return r.INT;if(i===hn)return r.UNSIGNED_INT;if(i===xi)return r.FLOAT;if(i===gs)return r.HALF_FLOAT;if(i===Nl)return r.ALPHA;if(i===kl)return r.RGB;if(i===ui)return r.RGBA;if(i===Fl)return r.LUMINANCE;if(i===Bl)return r.LUMINANCE_ALPHA;if(i===kn)return r.DEPTH_COMPONENT;if(i===Gn)return r.DEPTH_STENCIL;if(i===io)return r.RED;if(i===no)return r.RED_INTEGER;if(i===zl)return r.RG;if(i===so)return r.RG_INTEGER;if(i===ro)return r.RGBA_INTEGER;if(i===Qs||i===er||i===tr||i===ir)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===er)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ir)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sa||i===ba||i===wa||i===Ta)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ea||i===Aa||i===Ca)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ea||i===Aa)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ca)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ra||i===Pa||i===La||i===Da||i===Ia||i===Ua||i===Na||i===ka||i===Fa||i===Ba||i===za||i===Oa||i===Ha||i===Ga)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ra)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Da)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ia)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Na)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ka)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fa)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===za)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oa)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ga)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nr||i===Va||i===Wa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===nr)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Va)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ol||i===Xa||i===Ya||i===$a)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===nr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$a)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hn?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}class Wm extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class it extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xm={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ym=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`;class qm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Bt,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yi({vertexShader:Ym,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zm extends Xn{constructor(e,t){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const x=new qm,m=t.getContextAttributes();let f=null,M=null;const _=[],w=[],E=new pe;let T=null;const A=new Wt;A.layers.enable(1),A.viewport=new dt;const P=new Wt;P.layers.enable(2),P.viewport=new dt;const L=[A,P],v=new Wm;v.layers.enable(1),v.layers.enable(2);let y=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=_[X];return ie===void 0&&(ie=new ea,_[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=_[X];return ie===void 0&&(ie=new ea,_[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=_[X];return ie===void 0&&(ie=new ea,_[X]=ie),ie.getHandSpace()};function F(X){const ie=w.indexOf(X.inputSource);if(ie===-1)return;const ce=_[ie];ce!==void 0&&(ce.update(X.inputSource,X.frame,c||a),ce.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",$);for(let X=0;X<_.length;X++){const ie=w[X];ie!==null&&(w[X]=null,_[X].disconnect(ie))}y=null,k=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,n=null,M=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",H),n.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),n.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,ie),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new dn(p.framebufferWidth,p.framebufferHeight,{format:ui,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,ce=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Gn:kn,ce=m.stencil?Hn:hn);const ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(ke),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new dn(d.textureWidth,d.textureHeight,{format:ui,type:Li,depthTexture:new tc(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),me.setContext(n),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(X){for(let ie=0;ie<X.removed.length;ie++){const ce=X.removed[ie],ge=w.indexOf(ce);ge>=0&&(w[ge]=null,_[ge].disconnect(ce))}for(let ie=0;ie<X.added.length;ie++){const ce=X.added[ie];let ge=w.indexOf(ce);if(ge===-1){for(let Re=0;Re<_.length;Re++)if(Re>=w.length){w.push(ce),ge=Re;break}else if(w[Re]===null){w[Re]=ce,ge=Re;break}if(ge===-1)break}const ke=_[ge];ke&&ke.connect(ce)}}const B=new R,Z=new R;function O(X,ie,ce){B.setFromMatrixPosition(ie.matrixWorld),Z.setFromMatrixPosition(ce.matrixWorld);const ge=B.distanceTo(Z),ke=ie.projectionMatrix.elements,Re=ce.projectionMatrix.elements,Xe=ke[14]/(ke[10]-1),et=ke[14]/(ke[10]+1),Ze=(ke[9]+1)/ke[5],D=(ke[9]-1)/ke[5],zt=(ke[8]-1)/ke[0],Ye=(Re[8]+1)/Re[0],Ke=Xe*zt,Pe=Xe*Ye,ut=ge/(-zt+Ye),Ue=ut*-zt;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ue),X.translateZ(ut),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ke[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const C=Xe+ut,S=et+ut,G=Ke-Ue,Q=Pe+(ge-Ue),ne=Ze*et/S*C,K=D*et/S*C;X.projectionMatrix.makePerspective(G,Q,ne,K,C,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function q(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let ie=X.near,ce=X.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),v.near=P.near=A.near=ie,v.far=P.far=A.far=ce,(y!==v.near||k!==v.far)&&(n.updateRenderState({depthNear:v.near,depthFar:v.far}),y=v.near,k=v.far);const ge=X.parent,ke=v.cameras;q(v,ge);for(let Re=0;Re<ke.length;Re++)q(ke[Re],ge);ke.length===2?O(v,A,P):v.projectionMatrix.copy(A.projectionMatrix),J(X,v,ge)};function J(X,ie,ce){ce===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ur*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ee=null;function re(X,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){const ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ge=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,ge=!0);for(let Re=0;Re<ce.length;Re++){const Xe=ce[Re];let et=null;if(p!==null)et=p.getViewport(Xe);else{const D=u.getViewSubImage(d,Xe);et=D.viewport,Re===0&&(e.setRenderTargetTextures(M,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(M))}let Ze=L[Re];Ze===void 0&&(Ze=new Wt,Ze.layers.enable(Re),Ze.viewport=new dt,L[Re]=Ze),Ze.matrix.fromArray(Xe.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Xe.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(et.x,et.y,et.width,et.height),Re===0&&(v.matrix.copy(Ze.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ge===!0&&v.cameras.push(Ze)}const ke=n.enabledFeatures;if(ke&&ke.includes("depth-sensing")){const Re=u.getDepthInformation(ce[0]);Re&&Re.isValid&&Re.texture&&x.init(e,Re,n.renderState)}}for(let ce=0;ce<_.length;ce++){const ge=w[ce],ke=_[ce];ge!==null&&ke!==void 0&&ke.update(ge,ie,c||a)}ee&&ee(X,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const me=new Ql;me.setAnimationLoop(re),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}}const Qi=new _i,Km=new ct;function jm(r,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Kl(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,M,_,w){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Vt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Vt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),_=M.envMap,w=M.envMapRotation;_&&(m.envMap.value=_,Qi.copy(w),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Qi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Jm(r,e,t,i){let n={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const w=_.program;i.uniformBlockBinding(M,w)}function c(M,_){let w=n[M.id];w===void 0&&(g(M),w=h(M),n[M.id]=w,M.addEventListener("dispose",m));const E=_.program;i.updateUBOMapping(M,E);const T=e.render.frame;s[M.id]!==T&&(d(M),s[M.id]=T)}function h(M){const _=u();M.__bindingPointIndex=_;const w=r.createBuffer(),E=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,E,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,w),w}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=n[M.id],w=M.uniforms,E=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let T=0,A=w.length;T<A;T++){const P=Array.isArray(w[T])?w[T]:[w[T]];for(let L=0,v=P.length;L<v;L++){const y=P[L];if(p(y,T,L,E)===!0){const k=y.__offset,F=Array.isArray(y.value)?y.value:[y.value];let H=0;for(let $=0;$<F.length;$++){const B=F[$],Z=x(B);typeof B=="number"||typeof B=="boolean"?(y.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,k+H,y.__data)):B.isMatrix3?(y.__data[0]=B.elements[0],y.__data[1]=B.elements[1],y.__data[2]=B.elements[2],y.__data[3]=0,y.__data[4]=B.elements[3],y.__data[5]=B.elements[4],y.__data[6]=B.elements[5],y.__data[7]=0,y.__data[8]=B.elements[6],y.__data[9]=B.elements[7],y.__data[10]=B.elements[8],y.__data[11]=0):(B.toArray(y.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,y.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(M,_,w,E){const T=M.value,A=_+"_"+w;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{const P=E[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(M){const _=M.uniforms;let w=0;const E=16;for(let A=0,P=_.length;A<P;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,y=L.length;v<y;v++){const k=L[v],F=Array.isArray(k.value)?k.value:[k.value];for(let H=0,$=F.length;H<$;H++){const B=F[H],Z=x(B),O=w%E,q=O%Z.boundary,J=O+q;w+=q,J!==0&&E-J<Z.storage&&(w+=E-J),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=w,w+=Z.storage}}}const T=w%E;return T>0&&(w+=E-T),M.__size=w,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const w=a.indexOf(_.__bindingPointIndex);a.splice(w,1),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function f(){for(const M in n)r.deleteBuffer(n[M]);a=[],n={},s={}}return{bind:l,update:c,dispose:f}}class Qm{constructor(e={}){const{canvas:t=zh(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),g=new Int32Array(4);let x=null,m=null;const f=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ni,this.toneMapping=Gi,this.toneMappingExposure=1;const _=this;let w=!1,E=0,T=0,A=null,P=-1,L=null;const v=new dt,y=new dt;let k=null;const F=new We(0);let H=0,$=t.width,B=t.height,Z=1,O=null,q=null;const J=new dt(0,0,$,B),ee=new dt(0,0,$,B);let re=!1;const me=new lo;let X=!1,ie=!1;const ce=new ct,ge=new ct,ke=new R,Re=new dt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function Ze(){return A===null?Z:1}let D=i;function zt(b,I){return t.getContext(b,I)}try{const b={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ja}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){const I="webgl2";if(D=zt(I,b),D===null)throw zt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ye,Ke,Pe,ut,Ue,C,S,G,Q,ne,K,we,oe,ve,je,se,ye,Ce,Le,Me,He,Fe,at,U;function he(){Ye=new sp(D),Ye.init(),Fe=new Vm(D,Ye),Ke=new Jf(D,Ye,e,Fe),Pe=new Om(D),Ke.reverseDepthBuffer&&Pe.buffers.depth.setReversed(!0),ut=new op(D),Ue=new Tm,C=new Gm(D,Ye,Pe,Ue,Ke,Fe,ut),S=new ep(_),G=new np(_),Q=new fd(D),at=new Kf(D,Q),ne=new rp(D,Q,ut,at),K=new cp(D,ne,Q,ut),Le=new lp(D,Ke,C),se=new Qf(Ue),we=new wm(_,S,G,Ye,Ke,at,se),oe=new jm(_,Ue),ve=new Am,je=new Im(Ye),Ce=new Zf(_,S,G,Pe,K,d,l),ye=new Bm(_,K,Ke),U=new Jm(D,ut,Ke,Pe),Me=new jf(D,Ye,ut),He=new ap(D,Ye,ut),ut.programs=we.programs,_.capabilities=Ke,_.extensions=Ye,_.properties=Ue,_.renderLists=ve,_.shadowMap=ye,_.state=Pe,_.info=ut}he();const Y=new Zm(_,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(b){b!==void 0&&(Z=b,this.setSize($,B,!1))},this.getSize=function(b){return b.set($,B)},this.setSize=function(b,I,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,B=I,t.width=Math.floor(b*Z),t.height=Math.floor(I*Z),V===!0&&(t.style.width=b+"px",t.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set($*Z,B*Z).floor()},this.setDrawingBufferSize=function(b,I,V){$=b,B=I,Z=V,t.width=Math.floor(b*V),t.height=Math.floor(I*V),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(v)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,I,V,W){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,I,V,W),Pe.viewport(v.copy(J).multiplyScalar(Z).round())},this.getScissor=function(b){return b.copy(ee)},this.setScissor=function(b,I,V,W){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,I,V,W),Pe.scissor(y.copy(ee).multiplyScalar(Z).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(b){Pe.setScissorTest(re=b)},this.setOpaqueSort=function(b){O=b},this.setTransparentSort=function(b){q=b},this.getClearColor=function(b){return b.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(b=!0,I=!0,V=!0){let W=0;if(b){let N=!1;if(A!==null){const ae=A.texture.format;N=ae===ro||ae===so||ae===no}if(N){const ae=A.texture.type,fe=ae===Li||ae===hn||ae===ps||ae===Hn||ae===eo||ae===to,Se=Ce.getClearColor(),be=Ce.getClearAlpha(),Ie=Se.r,Ne=Se.g,Ee=Se.b;fe?(p[0]=Ie,p[1]=Ne,p[2]=Ee,p[3]=be,D.clearBufferuiv(D.COLOR,0,p)):(g[0]=Ie,g[1]=Ne,g[2]=Ee,g[3]=be,D.clearBufferiv(D.COLOR,0,g))}else W|=D.COLOR_BUFFER_BIT}I&&(W|=D.DEPTH_BUFFER_BIT,D.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ve.dispose(),je.dispose(),Ue.dispose(),S.dispose(),G.dispose(),K.dispose(),at.dispose(),U.dispose(),we.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",_s),Y.removeEventListener("sessionend",ys),Mi.stop()};function te(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=ut.autoReset,I=ye.enabled,V=ye.autoUpdate,W=ye.needsUpdate,N=ye.type;he(),ut.autoReset=b,ye.enabled=I,ye.autoUpdate=V,ye.needsUpdate=W,ye.type=N}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Je(b){const I=b.target;I.removeEventListener("dispose",Je),Mt(I)}function Mt(b){Ut(b),Ue.remove(b)}function Ut(b){const I=Ue.get(b).programs;I!==void 0&&(I.forEach(function(V){we.releaseProgram(V)}),b.isShaderMaterial&&we.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,V,W,N,ae){I===null&&(I=Xe);const fe=N.isMesh&&N.matrixWorld.determinant()<0,Se=Be(b,I,V,W,N);Pe.setMaterial(W,fe);let be=V.index,Ie=1;if(W.wireframe===!0){if(be=ne.getWireframeAttribute(V),be===void 0)return;Ie=2}const Ne=V.drawRange,Ee=V.attributes.position;let lt=Ne.start*Ie,ft=(Ne.start+Ne.count)*Ie;ae!==null&&(lt=Math.max(lt,ae.start*Ie),ft=Math.min(ft,(ae.start+ae.count)*Ie)),be!==null?(lt=Math.max(lt,0),ft=Math.min(ft,be.count)):Ee!=null&&(lt=Math.max(lt,0),ft=Math.min(ft,Ee.count));const St=ft-lt;if(St<0||St===1/0)return;at.setup(N,W,Se,V,be);let Yt,nt=Me;if(be!==null&&(Yt=Q.get(be),nt=He,nt.setIndex(Yt)),N.isMesh)W.wireframe===!0?(Pe.setLineWidth(W.wireframeLinewidth*Ze()),nt.setMode(D.LINES)):nt.setMode(D.TRIANGLES);else if(N.isLine){let Ae=W.linewidth;Ae===void 0&&(Ae=1),Pe.setLineWidth(Ae*Ze()),N.isLineSegments?nt.setMode(D.LINES):N.isLineLoop?nt.setMode(D.LINE_LOOP):nt.setMode(D.LINE_STRIP)}else N.isPoints?nt.setMode(D.POINTS):N.isSprite&&nt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ae=N._multiDrawStarts,Lt=N._multiDrawCounts,st=N._multiDrawCount,oi=be?Q.get(be).bytesPerElement:1,fn=Ue.get(W).currentProgram.getUniforms();for(let $t=0;$t<st;$t++)fn.setValue(D,"_gl_DrawID",$t),nt.render(Ae[$t]/oi,Lt[$t])}else if(N.isInstancedMesh)nt.renderInstances(lt,St,N.count);else if(V.isInstancedBufferGeometry){const Ae=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Lt=Math.min(V.instanceCount,Ae);nt.renderInstances(lt,St,Lt)}else nt.render(lt,St)};function Qe(b,I,V){b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=Vt,b.needsUpdate=!0,j(b,I,V),b.side=Xi,b.needsUpdate=!0,j(b,I,V),b.side=Gt):j(b,I,V)}this.compile=function(b,I,V=null){V===null&&(V=b),m=je.get(V),m.init(I),M.push(m),V.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),b!==V&&b.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const W=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ae=N.material;if(ae)if(Array.isArray(ae))for(let fe=0;fe<ae.length;fe++){const Se=ae[fe];Qe(Se,V,N),W.add(Se)}else Qe(ae,V,N),W.add(ae)}),M.pop(),m=null,W},this.compileAsync=function(b,I,V=null){const W=this.compile(b,I,V);return new Promise(N=>{function ae(){if(W.forEach(function(fe){Ue.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){N(b);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Nt=null;function Qt(b){Nt&&Nt(b)}function _s(){Mi.stop()}function ys(){Mi.start()}const Mi=new Ql;Mi.setAnimationLoop(Qt),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(b){Nt=b,Y.setAnimationLoop(b),b===null?Mi.stop():Mi.start()},Y.addEventListener("sessionstart",_s),Y.addEventListener("sessionend",ys),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(I),I=Y.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,I,A),m=je.get(b,M.length),m.init(I),M.push(m),ge.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),me.setFromProjectionMatrix(ge),ie=this.localClippingEnabled,X=se.init(this.clippingPlanes,ie),x=ve.get(b,f.length),x.init(),f.push(x),Y.enabled===!0&&Y.isPresenting===!0){const ae=_.xr.getDepthSensingMesh();ae!==null&&qn(ae,I,-1/0,_.sortObjects)}qn(b,I,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(O,q),et=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,et&&Ce.addToRenderList(x,b),this.info.render.frame++,X===!0&&se.beginShadows();const V=m.state.shadowsArray;ye.render(V,b,I),X===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=x.opaque,N=x.transmissive;if(m.setupLights(),I.isArrayCamera){const ae=I.cameras;if(N.length>0)for(let fe=0,Se=ae.length;fe<Se;fe++){const be=ae[fe];Si(W,N,b,be)}et&&Ce.render(b);for(let fe=0,Se=ae.length;fe<Se;fe++){const be=ae[fe];Zn(x,b,be,be.viewport)}}else N.length>0&&Si(W,N,b,I),et&&Ce.render(b),Zn(x,b,I);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(_,b,I),at.resetDefaultState(),P=-1,L=null,M.pop(),M.length>0?(m=M[M.length-1],X===!0&&se.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function qn(b,I,V,W){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||me.intersectsSprite(b)){W&&Re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ge);const fe=K.update(b),Se=b.material;Se.visible&&x.push(b,fe,Se,V,Re.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||me.intersectsObject(b))){const fe=K.update(b),Se=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Re.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Re.copy(fe.boundingSphere.center)),Re.applyMatrix4(b.matrixWorld).applyMatrix4(ge)),Array.isArray(Se)){const be=fe.groups;for(let Ie=0,Ne=be.length;Ie<Ne;Ie++){const Ee=be[Ie],lt=Se[Ee.materialIndex];lt&&lt.visible&&x.push(b,fe,lt,V,Re.z,Ee)}}else Se.visible&&x.push(b,fe,Se,V,Re.z,null)}}const ae=b.children;for(let fe=0,Se=ae.length;fe<Se;fe++)qn(ae[fe],I,V,W)}function Zn(b,I,V,W){const N=b.opaque,ae=b.transmissive,fe=b.transparent;m.setupLightsView(V),X===!0&&se.setGlobalState(_.clippingPlanes,V),W&&Pe.viewport(v.copy(W)),N.length>0&&ai(N,I,V),ae.length>0&&ai(ae,I,V),fe.length>0&&ai(fe,I,V),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Si(b,I,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new dn(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?gs:Li,minFilter:ln,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const ae=m.state.transmissionRenderTarget[W.id],fe=W.viewport||v;ae.setSize(fe.z,fe.w);const Se=_.getRenderTarget();_.setRenderTarget(ae),_.getClearColor(F),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),et&&Ce.render(V);const be=_.toneMapping;_.toneMapping=Gi;const Ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),X===!0&&se.setGlobalState(_.clippingPlanes,W),ai(b,V,W),C.updateMultisampleRenderTarget(ae),C.updateRenderTargetMipmap(ae),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ee=0,lt=I.length;Ee<lt;Ee++){const ft=I[Ee],St=ft.object,Yt=ft.geometry,nt=ft.material,Ae=ft.group;if(nt.side===Gt&&St.layers.test(W.layers)){const Lt=nt.side;nt.side=Vt,nt.needsUpdate=!0,Ms(St,V,W,Yt,nt,Ae),nt.side=Lt,nt.needsUpdate=!0,Ne=!0}}Ne===!0&&(C.updateMultisampleRenderTarget(ae),C.updateRenderTargetMipmap(ae))}_.setRenderTarget(Se),_.setClearColor(F,H),Ie!==void 0&&(W.viewport=Ie),_.toneMapping=be}function ai(b,I,V){const W=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ae=b.length;N<ae;N++){const fe=b[N],Se=fe.object,be=fe.geometry,Ie=W===null?fe.material:W,Ne=fe.group;Se.layers.test(V.layers)&&Ms(Se,I,V,be,Ie,Ne)}}function Ms(b,I,V,W,N,ae){b.onBeforeRender(_,I,V,W,N,ae),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(_,I,V,W,b,ae),N.transparent===!0&&N.side===Gt&&N.forceSinglePass===!1?(N.side=Vt,N.needsUpdate=!0,_.renderBufferDirect(V,I,W,N,b,ae),N.side=Xi,N.needsUpdate=!0,_.renderBufferDirect(V,I,W,N,b,ae),N.side=Gt):_.renderBufferDirect(V,I,W,N,b,ae),b.onAfterRender(_,I,V,W,N,ae)}function j(b,I,V){I.isScene!==!0&&(I=Xe);const W=Ue.get(b),N=m.state.lights,ae=m.state.shadowsArray,fe=N.state.version,Se=we.getParameters(b,N.state,ae,I,V),be=we.getProgramCacheKey(Se);let Ie=W.programs;W.environment=b.isMeshStandardMaterial?I.environment:null,W.fog=I.fog,W.envMap=(b.isMeshStandardMaterial?G:S).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Ie===void 0&&(b.addEventListener("dispose",Je),Ie=new Map,W.programs=Ie);let Ne=Ie.get(be);if(Ne!==void 0){if(W.currentProgram===Ne&&W.lightsStateVersion===fe)return De(b,Se),Ne}else Se.uniforms=we.getUniforms(b),b.onBeforeCompile(Se,_),Ne=we.acquireProgram(Se,be),Ie.set(be,Ne),W.uniforms=Se.uniforms;const Ee=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=se.uniform),De(b,Se),W.needsLights=ot(b),W.lightsStateVersion=fe,W.needsLights&&(Ee.ambientLightColor.value=N.state.ambient,Ee.lightProbe.value=N.state.probe,Ee.directionalLights.value=N.state.directional,Ee.directionalLightShadows.value=N.state.directionalShadow,Ee.spotLights.value=N.state.spot,Ee.spotLightShadows.value=N.state.spotShadow,Ee.rectAreaLights.value=N.state.rectArea,Ee.ltc_1.value=N.state.rectAreaLTC1,Ee.ltc_2.value=N.state.rectAreaLTC2,Ee.pointLights.value=N.state.point,Ee.pointLightShadows.value=N.state.pointShadow,Ee.hemisphereLights.value=N.state.hemi,Ee.directionalShadowMap.value=N.state.directionalShadowMap,Ee.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ee.spotShadowMap.value=N.state.spotShadowMap,Ee.spotLightMatrix.value=N.state.spotLightMatrix,Ee.spotLightMap.value=N.state.spotLightMap,Ee.pointShadowMap.value=N.state.pointShadowMap,Ee.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Ne,W.uniformsList=null,Ne}function xe(b){if(b.uniformsList===null){const I=b.currentProgram.getUniforms();b.uniformsList=rr.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function De(b,I){const V=Ue.get(b);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Be(b,I,V,W,N){I.isScene!==!0&&(I=Xe),C.resetTextureUnits();const ae=I.fog,fe=W.isMeshStandardMaterial?I.environment:null,Se=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:$i,be=(W.isMeshStandardMaterial?G:S).get(W.envMap||fe),Ie=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ne=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,ft=!!V.morphAttributes.color;let St=Gi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(St=_.toneMapping);const Yt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,nt=Yt!==void 0?Yt.length:0,Ae=Ue.get(W),Lt=m.state.lights;if(X===!0&&(ie===!0||b!==L)){const ei=b===L&&W.id===P;se.setState(W,b,ei)}let st=!1;W.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Lt.state.version||Ae.outputColorSpace!==Se||N.isBatchedMesh&&Ae.batching===!1||!N.isBatchedMesh&&Ae.batching===!0||N.isBatchedMesh&&Ae.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ae.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ae.instancing===!1||!N.isInstancedMesh&&Ae.instancing===!0||N.isSkinnedMesh&&Ae.skinning===!1||!N.isSkinnedMesh&&Ae.skinning===!0||N.isInstancedMesh&&Ae.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ae.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ae.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ae.instancingMorph===!1&&N.morphTexture!==null||Ae.envMap!==be||W.fog===!0&&Ae.fog!==ae||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==se.numPlanes||Ae.numIntersection!==se.numIntersection)||Ae.vertexAlphas!==Ie||Ae.vertexTangents!==Ne||Ae.morphTargets!==Ee||Ae.morphNormals!==lt||Ae.morphColors!==ft||Ae.toneMapping!==St||Ae.morphTargetsCount!==nt)&&(st=!0):(st=!0,Ae.__version=W.version);let oi=Ae.currentProgram;st===!0&&(oi=j(W,I,N));let fn=!1,$t=!1,yr=!1;const wt=oi.getUniforms(),Di=Ae.uniforms;if(Pe.useProgram(oi.program)&&(fn=!0,$t=!0,yr=!0),W.id!==P&&(P=W.id,$t=!0),fn||L!==b){Ke.reverseDepthBuffer?(ce.copy(b.projectionMatrix),Hh(ce),Gh(ce),wt.setValue(D,"projectionMatrix",ce)):wt.setValue(D,"projectionMatrix",b.projectionMatrix),wt.setValue(D,"viewMatrix",b.matrixWorldInverse);const ei=wt.map.cameraPosition;ei!==void 0&&ei.setValue(D,ke.setFromMatrixPosition(b.matrixWorld)),Ke.logarithmicDepthBuffer&&wt.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&wt.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),L!==b&&(L=b,$t=!0,yr=!0)}if(N.isSkinnedMesh){wt.setOptional(D,N,"bindMatrix"),wt.setOptional(D,N,"bindMatrixInverse");const ei=N.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),wt.setValue(D,"boneTexture",ei.boneTexture,C))}N.isBatchedMesh&&(wt.setOptional(D,N,"batchingTexture"),wt.setValue(D,"batchingTexture",N._matricesTexture,C),wt.setOptional(D,N,"batchingIdTexture"),wt.setValue(D,"batchingIdTexture",N._indirectTexture,C),wt.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&wt.setValue(D,"batchingColorTexture",N._colorsTexture,C));const Mr=V.morphAttributes;if((Mr.position!==void 0||Mr.normal!==void 0||Mr.color!==void 0)&&Le.update(N,V,oi),($t||Ae.receiveShadow!==N.receiveShadow)&&(Ae.receiveShadow=N.receiveShadow,wt.setValue(D,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Di.envMap.value=be,Di.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&I.environment!==null&&(Di.envMapIntensity.value=I.environmentIntensity),$t&&(wt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ae.needsLights&&ze(Di,yr),ae&&W.fog===!0&&oe.refreshFogUniforms(Di,ae),oe.refreshMaterialUniforms(Di,W,Z,B,m.state.transmissionRenderTarget[b.id]),rr.upload(D,xe(Ae),Di,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(rr.upload(D,xe(Ae),Di,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&wt.setValue(D,"center",N.center),wt.setValue(D,"modelViewMatrix",N.modelViewMatrix),wt.setValue(D,"normalMatrix",N.normalMatrix),wt.setValue(D,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ei=W.uniformsGroups;for(let Sr=0,gc=ei.length;Sr<gc;Sr++){const mo=ei[Sr];U.update(mo,oi),U.bind(mo,oi)}}return oi}function ze(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function ot(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,I,V){Ue.get(b.texture).__webglTexture=I,Ue.get(b.depthTexture).__webglTexture=V;const W=Ue.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){const V=Ue.get(b);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,V=0){A=b,E=I,T=V;let W=!0,N=null,ae=!1,fe=!1;if(b){const be=Ue.get(b);if(be.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(be.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(be.__hasExternalTextures)C.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ee=b.depthTexture;if(be.__boundDepthTexture!==Ee){if(Ee!==null&&Ue.has(Ee)&&(b.width!==Ee.image.width||b.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(fe=!0);const Ne=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[I])?N=Ne[I][V]:N=Ne[I],ae=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?N=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?N=Ne[V]:N=Ne,v.copy(b.viewport),y.copy(b.scissor),k=b.scissorTest}else v.copy(J).multiplyScalar(Z).floor(),y.copy(ee).multiplyScalar(Z).floor(),k=re;if(Pe.bindFramebuffer(D.FRAMEBUFFER,N)&&W&&Pe.drawBuffers(b,N),Pe.viewport(v),Pe.scissor(y),Pe.setScissorTest(k),ae){const be=Ue.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,be.__webglTexture,V)}else if(fe){const be=Ue.get(b.texture),Ie=I||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,V||0,Ie)}P=-1},this.readRenderTargetPixels=function(b,I,V,W,N,ae,fe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){Pe.bindFramebuffer(D.FRAMEBUFFER,Se);try{const be=b.texture,Ie=be.format,Ne=be.type;if(!Ke.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-W&&V>=0&&V<=b.height-N&&D.readPixels(I,V,W,N,Fe.convert(Ie),Fe.convert(Ne),ae)}finally{const be=A!==null?Ue.get(A).__webglFramebuffer:null;Pe.bindFramebuffer(D.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(b,I,V,W,N,ae,fe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){const be=b.texture,Ie=be.format,Ne=be.type;if(!Ke.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-W&&V>=0&&V<=b.height-N){Pe.bindFramebuffer(D.FRAMEBUFFER,Se);const Ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ee),D.bufferData(D.PIXEL_PACK_BUFFER,ae.byteLength,D.STREAM_READ),D.readPixels(I,V,W,N,Fe.convert(Ie),Fe.convert(Ne),0);const lt=A!==null?Ue.get(A).__webglFramebuffer:null;Pe.bindFramebuffer(D.FRAMEBUFFER,lt);const ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Oh(D,ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ae),D.deleteBuffer(Ee),D.deleteSync(ft),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,V=0){b.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-V),N=Math.floor(b.image.width*W),ae=Math.floor(b.image.height*W),fe=I!==null?I.x:0,Se=I!==null?I.y:0;C.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,fe,Se,N,ae),Pe.unbindTexture()},this.copyTextureToTexture=function(b,I,V=null,W=null,N=0){b.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],I=arguments[2],N=arguments[3]||0,V=null);let ae,fe,Se,be,Ie,Ne;V!==null?(ae=V.max.x-V.min.x,fe=V.max.y-V.min.y,Se=V.min.x,be=V.min.y):(ae=b.image.width,fe=b.image.height,Se=0,be=0),W!==null?(Ie=W.x,Ne=W.y):(Ie=0,Ne=0);const Ee=Fe.convert(I.format),lt=Fe.convert(I.type);C.setTexture2D(I,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const ft=D.getParameter(D.UNPACK_ROW_LENGTH),St=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Yt=D.getParameter(D.UNPACK_SKIP_PIXELS),nt=D.getParameter(D.UNPACK_SKIP_ROWS),Ae=D.getParameter(D.UNPACK_SKIP_IMAGES),Lt=b.isCompressedTexture?b.mipmaps[N]:b.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Se),D.pixelStorei(D.UNPACK_SKIP_ROWS,be),b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,Ie,Ne,ae,fe,Ee,lt,Lt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,Ie,Ne,Lt.width,Lt.height,Ee,Lt.data):D.texSubImage2D(D.TEXTURE_2D,N,Ie,Ne,ae,fe,Ee,lt,Lt),D.pixelStorei(D.UNPACK_ROW_LENGTH,ft),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ae),N===0&&I.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),Pe.unbindTexture()},this.copyTextureToTexture3D=function(b,I,V=null,W=null,N=0){b.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,b=arguments[2],I=arguments[3],N=arguments[4]||0);let ae,fe,Se,be,Ie,Ne,Ee,lt,ft;const St=b.isCompressedTexture?b.mipmaps[N]:b.image;V!==null?(ae=V.max.x-V.min.x,fe=V.max.y-V.min.y,Se=V.max.z-V.min.z,be=V.min.x,Ie=V.min.y,Ne=V.min.z):(ae=St.width,fe=St.height,Se=St.depth,be=0,Ie=0,Ne=0),W!==null?(Ee=W.x,lt=W.y,ft=W.z):(Ee=0,lt=0,ft=0);const Yt=Fe.convert(I.format),nt=Fe.convert(I.type);let Ae;if(I.isData3DTexture)C.setTexture3D(I,0),Ae=D.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)C.setTexture2DArray(I,0),Ae=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const Lt=D.getParameter(D.UNPACK_ROW_LENGTH),st=D.getParameter(D.UNPACK_IMAGE_HEIGHT),oi=D.getParameter(D.UNPACK_SKIP_PIXELS),fn=D.getParameter(D.UNPACK_SKIP_ROWS),$t=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,St.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ie),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne),b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ae,N,Ee,lt,ft,ae,fe,Se,Yt,nt,St.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Ae,N,Ee,lt,ft,ae,fe,Se,Yt,St.data):D.texSubImage3D(Ae,N,Ee,lt,ft,ae,fe,Se,Yt,nt,St),D.pixelStorei(D.UNPACK_ROW_LENGTH,Lt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,st),D.pixelStorei(D.UNPACK_SKIP_PIXELS,oi),D.pixelStorei(D.UNPACK_SKIP_ROWS,fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$t),N===0&&I.generateMipmaps&&D.generateMipmap(Ae),Pe.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),Pe.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,Pe.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===ao?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===gr?"display-p3":"srgb"}}class xr{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=i}clone(){return new xr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class e0 extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class t0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qa,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new R;class pr{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new ri(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new pr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ac extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Cn;const ts=new R,Rn=new R,Pn=new R,Ln=new pe,is=new pe,oc=new ct,Ws=new R,ns=new R,Xs=new R,hl=new pe,ta=new pe,dl=new pe;class i0 extends xt{constructor(e=new ac){if(super(),this.isSprite=!0,this.type="Sprite",Cn===void 0){Cn=new Jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new t0(t,5);Cn.setIndex([0,1,2,0,2,3]),Cn.setAttribute("position",new pr(i,3,0,!1)),Cn.setAttribute("uv",new pr(i,2,3,!1))}this.geometry=Cn,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rn.setFromMatrixScale(this.matrixWorld),oc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rn.multiplyScalar(-Pn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const a=this.center;Ys(Ws.set(-.5,-.5,0),Pn,a,Rn,n,s),Ys(ns.set(.5,-.5,0),Pn,a,Rn,n,s),Ys(Xs.set(.5,.5,0),Pn,a,Rn,n,s),hl.set(0,0),ta.set(1,0),dl.set(1,1);let o=e.ray.intersectTriangle(Ws,ns,Xs,!1,ts);if(o===null&&(Ys(ns.set(-.5,.5,0),Pn,a,Rn,n,s),ta.set(0,1),o=e.ray.intersectTriangle(Ws,Xs,ns,!1,ts),o===null))return;const l=e.ray.origin.distanceTo(ts);l<e.near||l>e.far||t.push({distance:l,point:ts.clone(),uv:si.getInterpolation(ts,Ws,ns,Xs,hl,ta,dl,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ys(r,e,t,i,n,s){Ln.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(is.x=s*Ln.x-n*Ln.y,is.y=n*Ln.x+s*Ln.y):is.copy(Ln),r.copy(e),r.x+=is.x,r.y+=is.y,r.applyMatrix4(oc)}class n0 extends Bt{constructor(e=null,t=1,i=1,n,s,a,o,l,c=Xt,h=Xt,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ul extends ri{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Dn=new ct,fl=new ct,$s=[],pl=new un,s0=new ct,ss=new z,rs=new xs;class ia extends z{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ul(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,s0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dn),pl.copy(e.boundingBox).applyMatrix4(Dn),this.boundingBox.union(pl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dn),rs.copy(e.boundingSphere).applyMatrix4(Dn),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(ss.geometry=this.geometry,ss.material=this.material,ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(i),e.ray.intersectsSphere(rs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Dn),fl.multiplyMatrices(i,Dn),ss.matrixWorld=fl,ss.raycast(e,$s);for(let a=0,o=$s.length;a<o;a++){const l=$s[a];l.instanceId=s,l.object=this,t.push(l)}$s.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new n0(new Float32Array(n*this.count),n,this.count,io,xi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class r0 extends Bt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let n=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);const h=i[n],d=i[n+1]-h,p=(a-h)/d;return(n+p)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);const a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new pe:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new R,n=[],s=[],a=[],o=new R,l=new ct;for(let p=0;p<=e;p++){const g=p/e;n[p]=this.getTangentAt(g,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(It(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(It(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),a[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ho extends yi{constructor(e=0,t=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){const i=t,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class a0 extends ho{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function uo(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){const a=s*s,o=a*s;return r+e*s+t*a+i*o}}}const qs=new R,na=new uo,sa=new uo,ra=new uo;class o0 extends yi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new R){const i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(qs.subVectors(n[0],n[1]).add(n[0]),c=qs);const u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(qs.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=qs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),na.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),sa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),ra.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(na.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ra.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(na.calc(l),sa.calc(l),ra.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ml(r,e,t,i,n){const s=(i-e)*.5,a=(n-t)*.5,o=r*r,l=r*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*r+t}function l0(r,e){const t=1-r;return t*t*e}function c0(r,e){return 2*(1-r)*r*e}function h0(r,e){return r*r*e}function ds(r,e,t,i){return l0(r,e)+c0(r,t)+h0(r,i)}function d0(r,e){const t=1-r;return t*t*t*e}function u0(r,e){const t=1-r;return 3*t*t*r*e}function f0(r,e){return 3*(1-r)*r*r*e}function p0(r,e){return r*r*r*e}function us(r,e,t,i,n){return d0(r,e)+u0(r,t)+f0(r,i)+p0(r,n)}class lc extends yi{constructor(e=new pe,t=new pe,i=new pe,n=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new pe){const i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(us(e,n.x,s.x,a.x,o.x),us(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class m0 extends yi{constructor(e=new R,t=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new R){const i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(us(e,n.x,s.x,a.x,o.x),us(e,n.y,s.y,a.y,o.y),us(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cc extends yi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class g0 extends yi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hc extends yi{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){const i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ds(e,n.x,s.x,a.x),ds(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class v0 extends yi{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){const i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ds(e,n.x,s.x,a.x),ds(e,n.y,s.y,a.y),ds(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dc extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){const i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(ml(o,l.x,c.x,h.x,u.x),ml(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new pe().fromArray(n))}return this}}var gl=Object.freeze({__proto__:null,ArcCurve:a0,CatmullRomCurve3:o0,CubicBezierCurve:lc,CubicBezierCurve3:m0,EllipseCurve:ho,LineCurve:cc,LineCurve3:g0,QuadraticBezierCurve:hc,QuadraticBezierCurve3:v0,SplineCurve:dc});class x0 extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const a=s[n],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(new gl[n.type]().fromJSON(n))}return this}}class _0 extends x0{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new cc(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){const s=new hc(this.currentPoint.clone(),new pe(e,t),new pe(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){const o=new lc(this.currentPoint.clone(),new pe(e,t),new pe(i,n),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new dc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){const c=new ho(e,t,i,n,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class fo extends Jt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=It(n,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,d=new pe,p=new R,g=new R,x=new R;let m=0,f=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let M=0;M<=t;M++){const _=i+M*h*n,w=Math.sin(_),E=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*w,u.y=e[T].y,u.z=e[T].x*E,a.push(u.x,u.y,u.z),d.x=M/t,d.y=T/(e.length-1),o.push(d.x,d.y);const A=l[3*T+0]*w,P=l[3*T+1],L=l[3*T+0]*E;c.push(A,P,L)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){const w=_+M*e.length,E=w,T=w+e.length,A=w+e.length+1,P=w+1;s.push(E,T,P),s.push(A,P,T)}this.setIndex(s),this.setAttribute("position",new bt(a,3)),this.setAttribute("uv",new bt(o,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.points,e.segments,e.phiStart,e.phiLength)}}class Un extends fo{constructor(e=1,t=1,i=4,n=8){const s=new _0;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new Un(e.radius,e.length,e.capSegments,e.radialSegments)}}class vt extends Jt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],p=[];let g=0;const x=[],m=i/2;let f=0;M(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(p,2));function M(){const w=new R,E=new R;let T=0;const A=(t-e)/i;for(let P=0;P<=s;P++){const L=[],v=P/s,y=v*(t-e)+e;for(let k=0;k<=n;k++){const F=k/n,H=F*l+o,$=Math.sin(H),B=Math.cos(H);E.x=y*$,E.y=-v*i+m,E.z=y*B,u.push(E.x,E.y,E.z),w.set($,A,B).normalize(),d.push(w.x,w.y,w.z),p.push(F,1-v),L.push(g++)}x.push(L)}for(let P=0;P<n;P++)for(let L=0;L<s;L++){const v=x[L][P],y=x[L+1][P],k=x[L+1][P+1],F=x[L][P+1];e>0&&(h.push(v,y,F),T+=3),t>0&&(h.push(y,k,F),T+=3)}c.addGroup(f,T,0),f+=T}function _(w){const E=g,T=new pe,A=new R;let P=0;const L=w===!0?e:t,v=w===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;const y=g;for(let k=0;k<=n;k++){const H=k/n*l+o,$=Math.cos(H),B=Math.sin(H);A.x=L*B,A.y=m*v,A.z=L*$,u.push(A.x,A.y,A.z),d.push(0,v,0),T.x=$*.5+.5,T.y=B*.5*v+.5,p.push(T.x,T.y),g++}for(let k=0;k<n;k++){const F=E+k,H=y+k;w===!0?h.push(H,H+1,F):h.push(H+1,H,F),P+=3}c.addGroup(f,P,w===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wn extends vt{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Wn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cn extends Jt{constructor(e=.5,t=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/n,p=new R,g=new pe;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){const f=s+m/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<n;x++){const m=x*(i+1);for(let f=0;f<i;f++){const M=f+m,_=M,w=M+i+1,E=M+i+2,T=M+1;o.push(_,w,T),o.push(w,E,T)}}this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gt extends Jt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new R,d=new R,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){const M=[],_=f/i;let w=0;f===0&&a===0?w=.5/t:f===i&&l===Math.PI&&(w=-.5/t);for(let E=0;E<=t;E++){const T=E/t;u.x=-e*Math.cos(n+T*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(n+T*s)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+w,1-_),M.push(c++)}h.push(M)}for(let f=0;f<i;f++)for(let M=0;M<t;M++){const _=h[f][M+1],w=h[f][M],E=h[f+1][M],T=h[f+1][M+1];(f!==0||a>0)&&p.push(_,w,T),(f!==i-1||l<Math.PI)&&p.push(w,E,T)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(x,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wi extends Jt{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const x=g/n*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const x=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,M=(n+1)*p+g;a.push(x,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Te extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _r extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class uc extends _r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const aa=new ct,vl=new R,xl=new R;class po{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(vl),xl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xl),t.updateMatrixWorld(),aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(aa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class y0 extends po{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=ur*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class M0 extends _r{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new y0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const _l=new ct,as=new R,oa=new R;class S0 extends po{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),as.setFromMatrixPosition(e.matrixWorld),i.position.copy(as),oa.copy(i.position),oa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(oa),i.updateMatrixWorld(),n.makeTranslation(-as.x,-as.y,-as.z),_l.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l)}}class ms extends _r{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new S0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class b0 extends po{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ka extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new b0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const yl=new ct;class w0{constructor(e,t,i=0,n=1/0){this.ray=new Yl(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yl),this}intersectObject(e,t=!0,i=[]){return ja(e,this,i,t),i.sort(Ml),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)ja(e[n],this,i,t);return i.sort(Ml),i}}function Ml(r,e){return r.distance-e.distance}function ja(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)ja(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ja);const T0={walker:{name:"Walker",hp:72,speed:2.35,damage:12,attackRange:1.55,attackCooldown:1.15,reward:18,scale:1,radius:.44,skinColor:"#6e7f63",clothColor:"#3b424c",pantsColor:"#272b33",accentColor:"#7f1d1d",eyeColor:"#e11d48",mass:1},runner:{name:"Runner",hp:52,speed:4.45,damage:10,attackRange:1.45,attackCooldown:.78,reward:24,scale:.92,radius:.38,skinColor:"#8c7a6b",clothColor:"#5c2b29",pantsColor:"#262324",accentColor:"#dc2626",eyeColor:"#facc15",mass:.75},brute:{name:"Brute",hp:290,speed:1.85,damage:28,attackRange:1.95,attackCooldown:1.45,reward:60,scale:1.42,radius:.68,skinColor:"#576253",clothColor:"#292d34",pantsColor:"#1b1e23",accentColor:"#f97316",eyeColor:"#ff4500",mass:2.8,isElite:!0},spitter:{name:"Spitter",hp:84,speed:2.6,damage:14,attackRange:13,attackCooldown:2.45,reward:36,scale:.98,radius:.42,skinColor:"#537a5a",clothColor:"#273b2f",pantsColor:"#1d2620",accentColor:"#84cc16",eyeColor:"#a3e635",mass:.95,ranged:!0,isElite:!0,projectileSpeed:13.5},exploder:{name:"Exploder",hp:96,speed:3.05,damage:38,attackRange:2.3,attackCooldown:1,reward:45,scale:1.14,radius:.56,skinColor:"#7c5345",clothColor:"#451a1a",pantsColor:"#271b1b",accentColor:"#ff6b00",eyeColor:"#fde047",mass:1.35,isElite:!0,explodesOnDeath:!0,blastRadius:4.8,blastDamage:34}},E0={hospital:[{cloth:"#4c7c82",pants:"#2c4a4e"},{cloth:"#cbd5e1",pants:"#475569"},{cloth:"#3f5f63",pants:"#1e2f32"}],subway:[{cloth:"#524136",pants:"#29231f"},{cloth:"#3b4252",pants:"#1f242d"},{cloth:"#6b3b34",pants:"#2b201e"}],warehouse:[{cloth:"#b45309",pants:"#27272a"},{cloth:"#374151",pants:"#1f2937"},{cloth:"#a16207",pants:"#1c1917"}],bunker:[{cloth:"#ca8a04",pants:"#854d0e"},{cloth:"#3f6212",pants:"#1a2e05"},{cloth:"#334155",pants:"#1e293b"}],rooftop:[{cloth:"#27272a",pants:"#18181b"},{cloth:"#4c1d95",pants:"#1e1b4b"},{cloth:"#3f3f46",pants:"#18181b"}]},A0=[{id:"butcher",name:"THE BUTCHER",baseType:"brute",hpMultiplier:3.8,speed:2.45,damage:34,reward:260,scale:1.72,skinColor:"#634c4c",clothColor:"#2a1215",accentColor:"#ef4444",eyeColor:"#ff2222",specialAttack:"ground_slam",specialCooldown:5.5},{id:"stalker_alpha",name:"ALPHA STALKER",baseType:"runner",hpMultiplier:5.4,speed:4.75,damage:26,reward:320,scale:1.48,skinColor:"#3f4d43",clothColor:"#1b1f27",accentColor:"#f59e0b",eyeColor:"#facc15",specialAttack:"leap_pounce",specialCooldown:4.8},{id:"bio_viper",name:"PLAGUE MATRIARCH",baseType:"spitter",hpMultiplier:4.9,speed:2.75,damage:24,reward:380,scale:1.62,skinColor:"#396142",clothColor:"#192920",accentColor:"#84cc16",eyeColor:"#bef264",ranged:!0,specialAttack:"acid_mortar",specialCooldown:5.2},{id:"core_detonator",name:"VOLATILE TITAN",baseType:"exploder",hpMultiplier:5.2,speed:2.85,damage:42,reward:450,scale:1.78,skinColor:"#6b3828",clothColor:"#2e110c",accentColor:"#ff5500",eyeColor:"#fef08a",explodesOnDeath:!0,blastRadius:6.5,blastDamage:45,specialAttack:"summon_exploders",specialCooldown:7},{id:"omega_overlord",name:"DEADZONE OVERLORD",baseType:"brute",hpMultiplier:7,speed:3.05,damage:48,reward:750,scale:2,skinColor:"#3d2f3b",clothColor:"#17121b",accentColor:"#a855f7",eyeColor:"#e879f9",specialAttack:"overlord_wrath",specialCooldown:4.6,enrageHpPct:.5}],en={types:T0,arenaCostumes:E0,bosses:A0},C0=[{id:"subway",sectorCode:"T-03",stencilSub:"CONCOURSE",signText:"T-03  TRANSIT CONCOURSE  |||",name:"Transit Concourse",subtitle:"B1 Station Hall",size:{width:34,depth:26},floorTexture:"concourse_tile",wallTexture:"sci_wall_teal",trimColor:"#14b8a6",accentHex:"#2dd4bf",fogColor:"#0a1015",fogNear:22,fogFar:56,ambientSky:"#4b6b7a",ambientGround:"#10161c",dirLightColor:"#cceef5",dirLightIntensity:1.28,accentLights:[{x:-10,y:3.4,z:-8,color:"#2dd4bf",intensity:2.4,distance:16},{x:10,y:3.4,z:8,color:"#06b6d4",intensity:2.4,distance:16},{x:0,y:3.8,z:0,color:"#38bdf8",intensity:1.8,distance:15}],partitionWalls:[{x:-9.5,z:-7.5,w:6,d:1.4},{x:9.5,z:-7.5,w:6,d:1.4},{x:-9.5,z:7.5,w:6,d:1.4},{x:9.5,z:7.5,w:6,d:1.4}],hvacUnits:[{x:11.5,z:3.2,rotY:0},{x:-12.5,z:-2.5,rotY:1.57}],batteryRacks:[{x:11.2,z:-3.2,rotY:0},{x:-12.2,z:3.5,rotY:0}],crates:[{x:-5.8,z:-3.6,w:1.7,h:1.3,d:1.7,style:"wood"},{x:5.8,z:3.6,w:1.7,h:1.3,d:1.7,style:"wood"},{x:-5.5,z:4.2,w:1.8,h:1.35,d:1.5,style:"metal"},{x:5.5,z:-4.2,w:1.8,h:1.35,d:1.5,style:"metal"}],shelves:[{x:-15.2,z:-9.5,rotY:1.57},{x:15.2,z:9.5,rotY:1.57}],drains:[{x:-4,z:-6},{x:4,z:-6},{x:-4,z:6},{x:4,z:6},{x:-8,z:0},{x:8,z:0}],cables:[{x:-8.5,z:-4.8},{x:8.5,z:5.2},{x:-2.5,z:-10.2}],barrels:[{x:-3.2,z:-5.2},{x:3.8,z:4.8},{x:-11.5,z:.4},{x:8.2,z:-.5},{x:0,z:-9.8}]},{id:"hospital",sectorCode:"H-02",stencilSub:"MEDBAY",signText:"H-02  QUARANTINE WARD  +",name:"Quarantine Medbay",subtitle:"St. Jude Bio-Wing",size:{width:34,depth:28},floorTexture:"hospital_tile",wallTexture:"sci_wall_teal",trimColor:"#06b6d4",accentHex:"#22d3ee",fogColor:"#081216",fogNear:22,fogFar:56,ambientSky:"#4a737d",ambientGround:"#0f181c",dirLightColor:"#ccf2f4",dirLightIntensity:1.25,accentLights:[{x:-10,y:3.5,z:-8,color:"#22d3ee",intensity:2.6,distance:16},{x:10,y:3.5,z:8,color:"#f43f5e",intensity:2.2,distance:15},{x:0,y:3.8,z:0,color:"#5eead4",intensity:1.7,distance:15}],partitionWalls:[{x:-8.5,z:0,w:6.8,d:1.3},{x:8.5,z:0,w:6.8,d:1.3},{x:0,z:-8.5,w:1.3,d:5.2}],hvacUnits:[{x:-12.8,z:-9.2,rotY:0},{x:12.8,z:9.2,rotY:0}],batteryRacks:[{x:12.6,z:-8.5,rotY:0},{x:-12.6,z:8.5,rotY:0}],crates:[{x:-5.5,z:5.5,w:1.7,h:1.25,d:1.7,style:"medical"},{x:5.5,z:-5.5,w:1.8,h:1.3,d:1.6,style:"medical"},{x:-11.5,z:-4.2,w:1.7,h:1.35,d:1.9,style:"wood"},{x:11.5,z:4.2,w:1.9,h:1.3,d:1.7,style:"wood"}],shelves:[{x:-14.8,z:-3.5,rotY:1.57},{x:14.8,z:3.5,rotY:1.57}],drains:[{x:-3.5,z:-4.5},{x:3.5,z:-4.5},{x:-3.5,z:4.5},{x:3.5,z:4.5},{x:0,z:8.5}],cables:[{x:-6.5,z:-8.5},{x:7.5,z:7.8}],barrels:[{x:-3.5,z:-6.5},{x:4.5,z:5.5},{x:-9.5,z:7.5},{x:9.5,z:-7.5},{x:.5,z:9.8}]},{id:"warehouse",sectorCode:"W-01",stencilSub:"CARGO BAY",signText:"W-01  DOCKSIDE DEPOT  ///",name:"Dockside Cargo",subtitle:"Sector 4 Freight Deck",size:{width:36,depth:28},floorTexture:"hazard_concrete",wallTexture:"metal_panel",trimColor:"#eab308",accentHex:"#38bdf8",fogColor:"#0b1017",fogNear:22,fogFar:58,ambientSky:"#4c6278",ambientGround:"#11161e",dirLightColor:"#d8ecff",dirLightIntensity:1.28,accentLights:[{x:-11,y:3.6,z:-9,color:"#eab308",intensity:2.4,distance:17},{x:11,y:3.6,z:9,color:"#2dd4bf",intensity:2.4,distance:17},{x:0,y:3.8,z:0,color:"#38bdf8",intensity:1.7,distance:15}],partitionWalls:[{x:-9.5,z:-6.5,w:5.2,d:1.4},{x:9.5,z:6.5,w:5.2,d:1.4},{x:9.5,z:-6.5,w:1.4,d:5.2},{x:-9.5,z:6.5,w:1.4,d:5.2}],hvacUnits:[{x:-14,z:0,rotY:1.57},{x:14,z:0,rotY:1.57}],batteryRacks:[{x:0,z:-11,rotY:1.57},{x:13.5,z:-10.5,rotY:0}],crates:[{x:-4.2,z:-3.8,w:2,h:1.45,d:2,style:"wood"},{x:4.2,z:3.8,w:2,h:1.45,d:2,style:"wood"},{x:-4.5,z:4.2,w:1.8,h:1.35,d:1.8,style:"metal"},{x:4.5,z:-4.2,w:1.8,h:1.35,d:1.8,style:"metal"},{x:-13.2,z:-9.5,w:1.8,h:1.35,d:1.8,style:"wood"}],shelves:[{x:-15.5,z:10.5,rotY:0},{x:15.5,z:10.5,rotY:0}],drains:[{x:-6.5,z:0},{x:6.5,z:0},{x:0,z:-6.5},{x:0,z:6.5}],cables:[{x:-7.5,z:3.2},{x:7.5,z:-3.2},{x:2.5,z:10.5}],barrels:[{x:-6.5,z:2.2},{x:6.5,z:-2.2},{x:0,z:8.8},{x:0,z:-7.2},{x:-11.5,z:-10.5},{x:11.5,z:10.5}]},{id:"bunker",sectorCode:"B-05",stencilSub:"REACTOR CORE",signText:"B-05  BIO-CONTAINMENT  !",name:"Bio-Lab Reactor",subtitle:"Sublevel-5 Core",size:{width:34,depth:28},floorTexture:"metal_grid",wallTexture:"bunker_panel",trimColor:"#14b8a6",accentHex:"#10b981",fogColor:"#071211",fogNear:20,fogFar:54,ambientSky:"#3a6964",ambientGround:"#0c1716",dirLightColor:"#bbf7e8",dirLightIntensity:1.2,accentLights:[{x:-10,y:3.5,z:-8,color:"#14b8a6",intensity:2.8,distance:17},{x:10,y:3.5,z:8,color:"#22c55e",intensity:2.5,distance:17},{x:0,y:3.8,z:0,color:"#06b6d4",intensity:2,distance:15}],partitionWalls:[{x:0,z:-7.5,w:8,d:1.3},{x:0,z:7.5,w:8,d:1.3},{x:-10.2,z:0,w:1.3,d:6.5},{x:10.2,z:0,w:1.3,d:6.5}],hvacUnits:[{x:-13.2,z:-9.5,rotY:0},{x:13.2,z:-9.5,rotY:0}],batteryRacks:[{x:-13.2,z:9.5,rotY:0},{x:13.2,z:9.5,rotY:0}],crates:[{x:-5.5,z:-3.5,w:1.7,h:1.35,d:1.7,style:"metal"},{x:5.5,z:3.5,w:1.7,h:1.35,d:1.7,style:"metal"},{x:-5.5,z:3.5,w:1.6,h:1.25,d:1.6,style:"medical"},{x:5.5,z:-3.5,w:1.6,h:1.25,d:1.6,style:"wood"}],shelves:[{x:-14.8,z:-2.5,rotY:1.57},{x:14.8,z:2.5,rotY:1.57}],drains:[{x:-5,z:0},{x:5,z:0},{x:0,z:-4},{x:0,z:4}],cables:[{x:-7.8,z:-6.2},{x:7.8,z:6.2}],barrels:[{x:0,z:-4.2},{x:0,z:4.2},{x:-12.8,z:-4.5},{x:12.8,z:4.5},{x:-12.8,z:5.5}]},{id:"rooftop",sectorCode:"R-04",stencilSub:"HELIPAD",signText:"R-04  EXTRACTION DECK  ^",name:"Extraction Helipad",subtitle:"Citadel Spire Roof",size:{width:36,depth:30},floorTexture:"asphalt",wallTexture:"concrete_parapet",trimColor:"#06b6d4",accentHex:"#38bdf8",fogColor:"#0b0f18",fogNear:24,fogFar:62,ambientSky:"#4b5e80",ambientGround:"#11141f",dirLightColor:"#dbeafe",dirLightIntensity:1.32,accentLights:[{x:-12,y:3.8,z:-10,color:"#38bdf8",intensity:2.8,distance:20},{x:12,y:3.8,z:10,color:"#f43f5e",intensity:2.6,distance:20},{x:0,y:4.2,z:0,color:"#2dd4bf",intensity:1.8,distance:16}],partitionWalls:[{x:-10,z:-8.2,w:4.4,d:1.8},{x:10,z:-8.2,w:4.4,d:1.8},{x:-10,z:8.2,w:4.4,d:1.8},{x:10,z:8.2,w:4.4,d:1.8}],hvacUnits:[{x:-14.2,z:0,rotY:1.57},{x:14.2,z:0,rotY:1.57}],batteryRacks:[{x:0,z:-11.5,rotY:1.57},{x:0,z:11.5,rotY:1.57}],crates:[{x:-6.2,z:0,w:1.9,h:1.3,d:1.9,style:"metal"},{x:6.2,z:0,w:1.9,h:1.3,d:1.9,style:"metal"},{x:0,z:-6.8,w:2.2,h:1.35,d:1.6,style:"wood"},{x:0,z:6.8,w:2.2,h:1.35,d:1.6,style:"wood"}],shelves:[{x:-15.2,z:-11,rotY:0},{x:15.2,z:11,rotY:0}],drains:[{x:-6.5,z:-5.5},{x:6.5,z:-5.5},{x:-6.5,z:5.5},{x:6.5,z:5.5}],cables:[{x:-4.2,z:-9.8},{x:4.2,z:9.8}],barrels:[{x:-4.5,z:-4.5},{x:4.5,z:-4.5},{x:-4.5,z:4.5},{x:4.5,z:4.5},{x:-12.5,z:-3.5},{x:12.5,z:3.5}]}],Sl={arenas:C0},R0=[{id:"vampiric",name:"Vampiric Rounds",tag:"SURVIVAL",desc:"Restore +4 HP on every zombie kill (stacks).",icon:"♥"},{id:"explosive_hs",name:"Explosive Headshots",tag:"COMBAT",desc:"Headshot kills trigger a 3.6m shockwave damaging nearby zombies.",icon:"✦"},{id:"cryo_bullets",name:"Cryo Rounds",tag:"CONTROL",desc:"Bullets chill zombies, slowing their movement by 35% for 2s.",icon:"❄"},{id:"quick_hands",name:"Quick Hands",tag:"AGILITY",desc:"+22% reload speed and -20% dodge roll cooldown.",icon:"⚡"},{id:"demolitionist",name:"Demolitionist",tag:"ORDNANCE",desc:"+30% explosion blast damage & +1 free Frag Grenade each level.",icon:"✹"},{id:"heavy_frame",name:"Heavy Frame",tag:"SURVIVAL",desc:"+25 Max HP (healed immediately) and +10% movement speed.",icon:"✚"},{id:"sentry_overclock",name:"Sentry Overclock",tag:"TECH",desc:"+35% Sentry Turret fire rate & +40% turret ammo capacity.",icon:"⚙"},{id:"bounty_hunter",name:"Bounty Hunter",tag:"ECONOMY",desc:"+30% cash earned from all zombie kills and wave bonuses.",icon:"$"}],P0={perks:R0};class L0{constructor(){this.ctx=null,this.volume=.75,this.noiseBuffer=null,this.ambientGain=null,this.ambientNodes=[],this.ambientActive=!1,this.bossMusicActive=!1,this.bossStep=0,this.bossTimer=0,this.heartbeatTimer=0,this.groanTimer=2.5}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._buildNoiseBuffer()}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.ambientActive?.11*this.volume:0,this.ctx.currentTime,.2)}_buildNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate*1.2,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);for(let n=0;n<e;n++)i[n]=Math.random()*2-1;this.noiseBuffer=t}_gain(e){const t=this.ctx.createGain();return t.gain.value=e*this.volume,t.connect(this.ctx.destination),t}startAmbient(){if(!this.ctx||this.ambientActive)return;this.ambientActive=!0;const e=this.ctx.currentTime;this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.setValueAtTime(.001,e),this.ambientGain.gain.linearRampToValueAtTime(.11*this.volume,e+1.2),this.ambientGain.connect(this.ctx.destination);const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=180,t.connect(this.ambientGain);const i=[46.25,46.85,69.3];this.ambientNodes=i.map(n=>{const s=this.ctx.createOscillator();return s.type="sawtooth",s.frequency.value=n,s.connect(t),s.start(e),s})}stopAmbient(){if(this.ambientActive){this.ambientActive=!1,this.bossMusicActive=!1;for(const e of this.ambientNodes)try{e.stop()}catch{}if(this.ambientNodes=[],this.ambientGain){try{this.ambientGain.disconnect()}catch{}this.ambientGain=null}}}setBossMusic(e){this.bossMusicActive=e,e&&(this.bossStep=0,this.bossTimer=0)}updateAtmosphere(e,t,i,n){if(!(!t||!this.ctx||this.volume<=.01)){if(this.bossMusicActive&&(this.bossTimer-=e,this.bossTimer<=0)){this.bossTimer=.22;const s=[55,55,65.4,55,73.4,55,61.7,51.9],a=s[this.bossStep%s.length],o=this.ctx.currentTime,l=this.ctx.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(a,o);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(this.bossStep%4===0?480:260,o);const h=this._gain(this.bossStep%4===0?.19:.12);if(h.gain.exponentialRampToValueAtTime(.001,o+.19),l.connect(c),c.connect(h),l.start(o),l.stop(o+.2),this.bossStep%4===0){const u=this.ctx.createOscillator();u.type="sine",u.frequency.setValueAtTime(115,o),u.frequency.exponentialRampToValueAtTime(34,o+.12);const d=this._gain(.24);d.gain.exponentialRampToValueAtTime(.001,o+.13),u.connect(d),u.start(o),u.stop(o+.14)}this.bossStep++}if(i<.35&&i>0&&(this.heartbeatTimer-=e,this.heartbeatTimer<=0&&(this.heartbeatTimer=.55+i*.9,this._playHeartbeat())),n<18&&(this.groanTimer-=e,this.groanTimer<=0)){this.groanTimer=2.6+Math.random()*2.8;const s=Math.max(.15,1-n/18);this.playZombieGroan(s)}}}_playHeartbeat(){const e=this.ctx.currentTime;[0,.16].forEach((t,i)=>{const n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(i===0?64:52,e+t),n.frequency.exponentialRampToValueAtTime(28,e+t+.12);const s=this._gain(i===0?.32:.22);s.gain.exponentialRampToValueAtTime(.001,e+t+.13),n.connect(s),n.start(e+t),n.stop(e+t+.14)})}playZombieGroan(e=.5){if(!this.ctx||this.volume<=.01)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sawtooth";const n=92+Math.random()*55;i.frequency.setValueAtTime(n,t),i.frequency.linearRampToValueAtTime(n*.72,t+.48);const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=340+Math.random()*140,s.Q.value=2.8;const a=this._gain(.13*e);a.gain.exponentialRampToValueAtTime(.001,t+.5),i.connect(s),s.connect(a),i.start(t),i.stop(t+.52)}playShot(e){if(!this.ctx||this.volume<=.01)return;const t=this.ctx.currentTime;if(e==="railgun"){const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(1150,t),o.frequency.exponentialRampToValueAtTime(90,t+.34);const l=this._gain(.45);l.gain.exponentialRampToValueAtTime(.001,t+.35),o.connect(l),o.start(t),o.stop(t+.36);const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(160,t),c.frequency.exponentialRampToValueAtTime(34,t+.32);const h=this._gain(.5);h.gain.exponentialRampToValueAtTime(.001,t+.33),c.connect(h),c.start(t),c.stop(t+.34);return}const i={pistol:{dur:.12,freq:1400,q:1.1,punch:190,gain:.38},smg:{dur:.08,freq:1800,q:1.4,punch:230,gain:.28},shotgun:{dur:.26,freq:720,q:.7,punch:110,gain:.62},rifle:{dur:.14,freq:1250,q:.9,punch:155,gain:.42},lmg:{dur:.13,freq:1050,q:.85,punch:135,gain:.4},sentry:{dur:.07,freq:2100,q:1.5,punch:260,gain:.2}},n=i[e]||i.pistol;if(this.noiseBuffer){const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(n.freq*(.92+Math.random()*.16),t),l.Q.value=n.q;const c=this._gain(n.gain);c.gain.exponentialRampToValueAtTime(.001,t+n.dur),o.connect(l),l.connect(c),o.start(t),o.stop(t+n.dur+.02)}const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(n.punch,t),s.frequency.exponentialRampToValueAtTime(42,t+Math.min(.14,n.dur));const a=this._gain(n.gain*.85);a.gain.exponentialRampToValueAtTime(.001,t+Math.min(.15,n.dur)),s.connect(a),s.start(t),s.stop(t+n.dur)}playHit(e=!1){if(!this.ctx||this.volume<=.01)return;const t=this.ctx.currentTime;if(e){const i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(1480,t),i.frequency.exponentialRampToValueAtTime(2250,t+.045),i.frequency.exponentialRampToValueAtTime(880,t+.14);const n=this._gain(.32);if(n.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(n),i.start(t),i.stop(t+.16),this.noiseBuffer){const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=1800;const o=this._gain(.24);o.gain.exponentialRampToValueAtTime(.001,t+.07),s.connect(a),a.connect(o),s.start(t),s.stop(t+.08)}}else{const i=this.ctx.createOscillator();i.type="triangle",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(140,t+.055);const n=this._gain(.22);n.gain.exponentialRampToValueAtTime(.001,t+.06),i.connect(n),i.start(t),i.stop(t+.065)}}playReload(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime;[0,.22].forEach((t,i)=>{const n=this.ctx.createOscillator();n.type="square",n.frequency.setValueAtTime(i===0?320:640,e+t),n.frequency.exponentialRampToValueAtTime(i===0?180:920,e+t+.05);const s=this._gain(.14);s.gain.exponentialRampToValueAtTime(.001,e+t+.06),n.connect(s),n.start(e+t),n.stop(e+t+.07)})}playDodge(){if(!this.ctx||this.volume<=.01||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(700,e),i.frequency.exponentialRampToValueAtTime(240,e+.2);const n=this._gain(.28);n.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),i.connect(n),t.start(e),t.stop(e+.23)}playKnife(){if(!this.ctx||this.volume<=.01||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(2400,e),i.frequency.exponentialRampToValueAtTime(520,e+.14),i.Q.value=2;const n=this._gain(.32);n.gain.exponentialRampToValueAtTime(.001,e+.15),t.connect(i),i.connect(n),t.start(e),t.stop(e+.16)}playExplosion(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime;if(this.noiseBuffer){const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(650,e),s.frequency.exponentialRampToValueAtTime(90,e+.72);const a=this._gain(.75);a.gain.exponentialRampToValueAtTime(.001,e+.75),n.connect(s),s.connect(a),n.start(e),n.stop(e+.78)}const t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(28,e+.65);const i=this._gain(.7);i.gain.exponentialRampToValueAtTime(.001,e+.68),t.connect(i),t.start(e),t.stop(e+.7)}playPlayerHurt(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(55,e+.2);const i=this._gain(.35);i.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),t.start(e),t.stop(e+.23)}playZombieDeath(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(185+Math.random()*50,e),t.frequency.exponentialRampToValueAtTime(65,e+.24);const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=520;const n=this._gain(.16);n.gain.exponentialRampToValueAtTime(.001,e+.26),t.connect(i),i.connect(n),t.start(e),t.stop(e+.27)}playPickup(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime;[520,780].forEach((t,i)=>{const n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(t,e+i*.07);const s=this._gain(.2);s.gain.exponentialRampToValueAtTime(.001,e+i*.07+.14),n.connect(s),n.start(e+i*.07),n.stop(e+i*.07+.15)})}playBuy(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime;[660,880,1175].forEach((t,i)=>{const n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(t,e+i*.055);const s=this._gain(.18);s.gain.exponentialRampToValueAtTime(.001,e+i*.055+.12),n.connect(s),n.start(e+i*.055),n.stop(e+i*.055+.13)})}}class D0{constructor(e){this.camera=e,this.baseFov=46,this.adsFov=37,this.currentFov=this.baseFov,this.camera.fov=this.baseFov,this.camera.near=.4,this.camera.far=120,this.camera.updateProjectionMatrix(),this.distanceBack=8.4,this.heightAbove=14.6,this.lookAheadDist=2.1,this.adsBlend=0,this.currentPos=new R(0,14.6,12.4),this.currentLook=new R(0,.4,4),this.targetPos=new R,this.targetLook=new R,this.flyInTimer=0,this.flyInDuration=1.5,this.flyStartPos=new R(4,22,16),this.flyStartLook=new R(0,.2,0),this.shakeTrauma=0,this.recoilKick=0,this.bounds={minX:-15,maxX:15,minZ:-11,maxZ:17}}setArenaBounds(e,t){this.bounds.minX=-e*.44,this.bounds.maxX=e*.44,this.bounds.minZ=-t*.35,this.bounds.maxZ=t*.65+6}addShake(e){this.shakeTrauma=Math.min(1,this.shakeTrauma+e)}addRecoil(e){this.recoilKick=Math.min(.26,this.recoilKick+e*.2)}startFlyIn(e,t,i=0){this.adsBlend=0,this.currentFov=this.baseFov,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this._computeTargets(e,t,i),this.flyStartPos.set(e.x+5,this.heightAbove+7.5,e.z+this.distanceBack+6.5),this.flyStartLook.set(0,.3,-1.5),this.flyInTimer=this.flyInDuration,this.currentPos.copy(this.flyStartPos),this.currentLook.copy(this.flyStartLook),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}skipFlyIn(){this.flyInTimer=0}snapTo(e,t,i=0){this.flyInTimer=0,this.adsBlend=0,this.currentFov=this.baseFov,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this._computeTargets(e,t,i),this.currentPos.copy(this.targetPos),this.currentLook.copy(this.targetLook),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}_computeTargets(e,t){const i=-Math.sin(t),n=-Math.cos(t),s=this.adsBlend,a=this.lookAheadDist+s*1.9,o=e.x+i*a,l=e.z+n*a,c=this.heightAbove-s*2.2,h=this.distanceBack-s*1.1;let u=o*.85+e.x*.15,d=e.y+c,p=l*.85+e.z*.15+h;u=Math.max(this.bounds.minX,Math.min(this.bounds.maxX,u)),p=Math.max(this.bounds.minZ,Math.min(this.bounds.maxZ,p)),this.targetPos.set(u,d,p),this.targetLook.set(o,e.y+.55+this.recoilKick*.35,l)}update(e,t,i,n,s=!1,a=!1){if(this._computeTargets(t,i,n),this.flyInTimer>0){this.flyInTimer=Math.max(0,this.flyInTimer-e);const d=1-this.flyInTimer/this.flyInDuration,p=1-Math.pow(1-d,3);this.currentPos.lerpVectors(this.flyStartPos,this.targetPos,p),this.currentLook.lerpVectors(this.flyStartLook,this.targetLook,p),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook);return}const o=s?1:a?.65:0,l=1-Math.exp(-10*e);this.adsBlend+=(o-this.adsBlend)*l;const c=this.baseFov+(this.adsFov-this.baseFov)*this.adsBlend;Math.abs(c-this.currentFov)>.04&&(this.currentFov=c,this.camera.fov=c,this.camera.updateProjectionMatrix());const h=1-Math.exp(-8.5*e),u=1-Math.exp(-12*e);if(this.currentPos.lerp(this.targetPos,h),this.currentLook.lerp(this.targetLook,u),this.recoilKick=Math.max(0,this.recoilKick-e*1.6),this.shakeTrauma=Math.max(0,this.shakeTrauma-e*2.1),this.camera.position.copy(this.currentPos),this.shakeTrauma>.005){const d=this.shakeTrauma*this.shakeTrauma*.45;this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d*.5,this.camera.position.z+=(Math.random()-.5)*d}this.camera.lookAt(this.currentLook)}}const Ci=new Map,la=new Map;function _t(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,t}function pi(r,e,t,i=18){const n=r.getImageData(0,0,e,t),s=n.data;for(let a=0;a<s.length;a+=4){const o=(Math.random()-.5)*i;s[a]=Math.max(0,Math.min(255,s[a]+o)),s[a+1]=Math.max(0,Math.min(255,s[a+1]+o)),s[a+2]=Math.max(0,Math.min(255,s[a+2]+o))}r.putImageData(n,0,0)}function Zs(r,e=1,t=1,i=!0){const n=new r0(r);return n.wrapS=fs,n.wrapT=fs,n.repeat.set(e,t),i&&(n.colorSpace=ni),n.anisotropy=4,n}function I0(r){const e=r.width,t=r.height,i=_t(e,t),n=i.getContext("2d"),a=r.getContext("2d").getImageData(0,0,e,t),o=a.data;for(let l=0;l<o.length;l+=4){const c=.299*o[l]+.587*o[l+1]+.114*o[l+2],h=Math.max(0,Math.min(255,(c-110)*1.65+128));o[l]=o[l+1]=o[l+2]=h,o[l+3]=255}return n.putImageData(a,0,0),i}const bl=new Set(["blood_decal","muzzle_sprite","contact_shadow","blast_crater","bullet_hole","drain_grate","cable_coil","relay_ring"]);class Ve{static _buildCanvas(e){switch(e){case"concourse_tile":return this._concourseTile("#444c54","#23282e","#1e252c");case"hospital_tile":return this._concourseTile("#455659","#253133","#1a2528");case"sci_wall_teal":return this._sciWall("#36414a","#1d252c","#14b8a6");case"concrete":return this._concourseTile("#3d4248","#22262b","#1b1f24");case"hazard_concrete":return this._hazardConcrete();case"metal_panel":return this._sciWall("#3a4554","#1c222b","#eab308");case"metal_grid":return this._metalGrid();case"bunker_panel":return this._sciWall("#2c3e3a","#16211f","#10b981");case"asphalt":return this._asphalt();case"concrete_parapet":return this._sciWall("#3e434f","#21242c","#38bdf8");case"wood_crate":return this._woodCrate();case"metal_crate":return this._metalCrate();case"medical_crate":return this._medicalCrate();case"barrel_red":return this._barrelRed();case"hvac_top":return this._hvacTop();case"battery_rack":return this._batteryRack();case"wall_terminal":return this._wallTerminal();case"drain_grate":return this._drainGrate();case"cable_coil":return this._cableCoil();case"relay_ring":return this._relayRing();case"blood_decal":return this._bloodDecal();case"muzzle_sprite":return this._muzzleSprite();case"contact_shadow":return this._contactShadow();case"blast_crater":return this._blastCrater();case"bullet_hole":return this._bulletHole();case"cover_cap":return this._coverCap();case"candy_cane":return this._candyCane();default:return this._concourseTile("#444c54","#23282e","#1e252c")}}static getTexture(e,t=1,i=1){const n=`${e}_${t}_${i}`;if(Ci.has(n))return Ci.get(n);const s=this._buildCanvas(e),a=Zs(s,t,i,!0);if(bl.has(e)&&(a.wrapS=jt,a.wrapT=jt),Ci.set(n,a),!bl.has(e)){const o=I0(s);la.set(n,Zs(o,t,i,!1))}return a}static getBumpMap(e,t=1,i=1){const n=`${e}_${t}_${i}`;return la.has(n)||this.getTexture(e,t,i),la.get(n)||null}static createStencilTexture(e,t){const i=`stencil_${e}_${t}`;if(Ci.has(i))return Ci.get(i);const n=_t(512,256),s=n.getContext("2d");s.clearRect(0,0,512,256),s.fillStyle="rgba(203, 213, 225, 0.26)",s.font='900 132px "Segoe UI", Impact, sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(e,256,108),s.fillStyle="rgba(203, 213, 225, 0.22)",s.font='800 42px "Segoe UI", sans-serif',s.fillText(t,256,198),s.globalCompositeOperation="destination-out";for(let o=0;o<18;o++)s.fillStyle=`rgba(0,0,0,${.18+Math.random()*.28})`,s.fillRect(Math.random()*480,Math.random()*230,18+Math.random()*46,5+Math.random()*14);const a=Zs(n,1,1,!0);return a.wrapS=jt,a.wrapT=jt,Ci.set(i,a),a}static createWallSignTexture(e,t,i="#2dd4bf"){const n=`wallsign_${e}_${t}`;if(Ci.has(n))return Ci.get(n);const s=_t(512,96),a=s.getContext("2d");a.fillStyle="#0f172a",a.fillRect(0,0,512,96),a.strokeStyle="#334155",a.lineWidth=6,a.strokeRect(3,3,506,90),a.fillStyle=i,a.fillRect(14,16,108,64),a.fillStyle="#071018",a.font='900 40px "Segoe UI", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,68,50),a.fillStyle="#e2e8f0",a.font='800 28px "Segoe UI", sans-serif',a.textAlign="left",a.fillText(t.replace(e,"").trim(),138,50);const o=Zs(s,1,1,!0);return o.wrapS=jt,o.wrapT=jt,Ci.set(n,o),o}static _concourseTile(e,t,i){const n=_t(256,256),s=n.getContext("2d");s.fillStyle=t,s.fillRect(0,0,256,256);const a=64;for(let o=0;o<256;o+=a)for(let l=0;l<256;l+=a){const c=(Math.random()-.5)*16;s.fillStyle=e,s.fillRect(l+2,o+2,a-4,a-4),s.fillStyle=c>0?`rgba(255,255,255,${c/220})`:`rgba(0,0,0,${-c/180})`,s.fillRect(l+2,o+2,a-4,a-4),s.fillStyle="rgba(255,255,255,0.06)",s.fillRect(l+2,o+2,a-4,2),s.fillRect(l+2,o+2,2,a-4)}for(let o=0;o<16;o++)s.fillStyle=i,s.globalAlpha=.14+Math.random()*.22,s.beginPath(),s.arc(Math.random()*256,Math.random()*256,12+Math.random()*34,0,Math.PI*2),s.fill();s.globalAlpha=1,s.strokeStyle="rgba(10, 14, 18, 0.45)",s.lineWidth=1.4;for(let o=0;o<4;o++){s.beginPath();let l=Math.random()*256,c=Math.random()*256;s.moveTo(l,c);for(let h=0;h<3;h++)l+=(Math.random()-.5)*38,c+=(Math.random()-.5)*38,s.lineTo(l,c);s.stroke()}return pi(s,256,256,18),n}static _sciWall(e,t,i){const n=_t(256,256),s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,256),s.fillStyle=t,s.fillRect(0,0,256,30),s.fillRect(0,224,256,32),s.fillStyle=i,s.globalAlpha=.65,s.fillRect(0,108,256,16),s.globalAlpha=1,s.strokeStyle=t,s.lineWidth=4;for(let a=0;a<=256;a+=64)s.beginPath(),s.moveTo(a,30),s.lineTo(a,224),s.stroke();s.fillStyle="#0f172a",s.fillRect(76,142,104,64),s.fillStyle="#334155";for(let a=148;a<200;a+=8)s.fillRect(82,a,92,4);for(let a=0;a<20;a++)s.fillStyle="rgba(8, 12, 16, 0.18)",s.fillRect(Math.random()*256,30+Math.random()*140,2+Math.random()*4,25+Math.random()*75);return pi(s,256,256,16),n}static _hazardConcrete(){const e=this._concourseTile("#3d434c","#21252b","#171b21"),t=e.getContext("2d");return t.fillStyle="rgba(202, 138, 4, 0.42)",t.fillRect(0,232,256,14),e}static _metalGrid(){const e=_t(256,256),t=e.getContext("2d");t.fillStyle="#1e2829",t.fillRect(0,0,256,256),t.strokeStyle="#364a4c",t.lineWidth=3;for(let i=0;i<256;i+=32)t.beginPath(),t.moveTo(i,0),t.lineTo(i,256),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(256,i),t.stroke();t.fillStyle="#0f1718";for(let i=6;i<256;i+=32)for(let n=6;n<256;n+=32)t.fillRect(n,i,20,20);return pi(t,256,256,14),e}static _asphalt(){return this._concourseTile("#2c323c","#1a1e26","#101319")}static _woodCrate(){const e=_t(256,256),t=e.getContext("2d");t.fillStyle="#5c4128",t.fillRect(0,0,256,256);for(let i=0;i<256;i+=32)t.fillStyle=i%64===0?"#6e4f32":"#533923",t.fillRect(0,i+2,256,28);t.strokeStyle="#291d12",t.lineWidth=14,t.strokeRect(7,7,242,242),t.fillStyle="#ca8a04",t.fillRect(28,22,200,14),t.fillStyle="#18181b";for(let i=32;i<220;i+=22)t.fillRect(i,22,10,14);return pi(t,256,256,16),e}static _metalCrate(){const e=_t(256,256),t=e.getContext("2d");return t.fillStyle="#33414c",t.fillRect(0,0,256,256),t.strokeStyle="#141c24",t.lineWidth=14,t.strokeRect(7,7,242,242),t.fillStyle="#14b8a6",t.fillRect(24,114,208,22),t.fillStyle="#0f172a",t.font="bold 16px monospace",t.fillText("UNIT-04 // CARGO",44,130),pi(t,256,256,14),e}static _medicalCrate(){const e=_t(256,256),t=e.getContext("2d");return t.fillStyle="#cbd5e1",t.fillRect(0,0,256,256),t.strokeStyle="#334155",t.lineWidth=12,t.strokeRect(6,6,244,244),t.fillStyle="#dc2626",t.fillRect(108,66,40,124),t.fillRect(66,108,124,40),pi(t,256,256,12),e}static _barrelRed(){const e=_t(256,256),t=e.getContext("2d");return t.fillStyle="#991b1b",t.fillRect(0,0,256,256),t.fillStyle="#7f1d1d",t.fillRect(0,74,256,14),t.fillRect(0,168,256,14),t.fillStyle="#facc15",t.fillRect(0,108,256,40),t.fillStyle="#18181b",t.font="bold 28px sans-serif",t.fillText("FLAMMABLE",42,138),pi(t,256,256,16),e}static _hvacTop(){const e=_t(256,256),t=e.getContext("2d");return t.fillStyle="#242c34",t.fillRect(0,0,256,256),t.strokeStyle="#11161c",t.lineWidth=10,t.strokeRect(5,5,246,246),[72,184].forEach(i=>{t.fillStyle="#0d1218",t.beginPath(),t.arc(128,i,46,0,Math.PI*2),t.fill(),t.strokeStyle="#475569",t.lineWidth=4,t.beginPath(),t.arc(128,i,46,0,Math.PI*2),t.stroke(),t.fillStyle="#334155";for(let n=0;n<6;n++){const s=n/6*Math.PI*2;t.save(),t.translate(128,i),t.rotate(s),t.fillRect(-6,6,12,34),t.restore()}t.fillStyle="#64748b",t.beginPath(),t.arc(128,i,10,0,Math.PI*2),t.fill()}),pi(t,256,256,14),e}static _batteryRack(){const e=_t(256,256),t=e.getContext("2d");return t.fillStyle="#1f2730",t.fillRect(0,0,256,256),t.strokeStyle="#0f141a",t.lineWidth=10,t.strokeRect(5,5,246,246),t.fillStyle="#ca8a04",t.fillRect(28,22,200,24),t.fillStyle="#111827",t.font="bold 16px sans-serif",t.fillText("HIGH VOLTAGE",64,40),[76,128,180].forEach((i,n)=>{t.fillStyle="#0c1117",t.fillRect(30,i,196,36),t.fillStyle=n===1?"#2dd4bf":"#d97706",t.fillRect(44,i+8,168,20)}),pi(t,256,256,12),e}static _wallTerminal(){const e=_t(256,128),t=e.getContext("2d");return t.fillStyle="#0f172a",t.fillRect(0,0,256,128),t.strokeStyle="#334155",t.lineWidth=6,t.strokeRect(3,3,250,122),[18,96,174].forEach((i,n)=>{t.fillStyle="#082f49",t.fillRect(i,18,64,72),t.fillStyle=n===1?"#f59e0b":"#22d3ee",t.fillRect(i+8,28,42,8),t.fillRect(i+8,44,30,6),t.fillRect(i+8,56,48,6)}),t.fillStyle="#ca8a04",t.fillRect(18,102,220,10),e}static _drainGrate(){const e=_t(128,128),t=e.getContext("2d");t.fillStyle="#181e24",t.fillRect(0,0,128,128),t.strokeStyle="#475569",t.lineWidth=8,t.strokeRect(4,4,120,120),t.fillStyle="#090d11";for(let i=18;i<110;i+=16)t.fillRect(16,i,96,8);return e}static _cableCoil(){const e=_t(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="#1c1917",t.lineWidth=6;for(let i=20;i<=44;i+=9)t.beginPath(),t.arc(64,64,i,.2,Math.PI*1.85),t.stroke();return t.strokeStyle="#44403c",t.lineWidth=2,t.beginPath(),t.arc(64,64,32,.4,Math.PI*1.7),t.stroke(),e}static _relayRing(){const e=_t(512,512),t=e.getContext("2d");t.clearRect(0,0,512,512);const i=t.createRadialGradient(256,256,40,256,256,240);i.addColorStop(0,"rgba(34, 211, 238, 0.10)"),i.addColorStop(.82,"rgba(34, 211, 238, 0.26)"),i.addColorStop(.96,"rgba(103, 232, 249, 0.85)"),i.addColorStop(1,"rgba(34, 211, 238, 0)"),t.fillStyle=i,t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#67e8f9",t.lineWidth=7,t.beginPath(),t.arc(256,256,224,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(165, 243, 252, 0.85)";for(let n=0;n<36;n++){const s=n/36*Math.PI*2,a=n%3===0?196:208;t.lineWidth=n%3===0?4:2,t.beginPath(),t.moveTo(256+Math.cos(s)*a,256+Math.sin(s)*a),t.lineTo(256+Math.cos(s)*222,256+Math.sin(s)*222),t.stroke()}return e}static _bloodDecal(){const e=_t(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,8,64,64,52);i.addColorStop(0,"rgba(95, 10, 14, 0.92)"),i.addColorStop(.65,"rgba(72, 6, 10, 0.72)"),i.addColorStop(1,"rgba(50, 4, 8, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.fill();for(let n=0;n<12;n++){const s=Math.random()*Math.PI*2,a=24+Math.random()*34;t.fillStyle="rgba(80, 8, 12, 0.8)",t.beginPath(),t.arc(64+Math.cos(s)*a,64+Math.sin(s)*a,2+Math.random()*5,0,Math.PI*2),t.fill()}return e}static _muzzleSprite(){const e=_t(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,2,64,64,58);return i.addColorStop(0,"rgba(255, 255, 240, 1)"),i.addColorStop(.3,"rgba(255, 210, 90, 0.85)"),i.addColorStop(.7,"rgba(255, 110, 20, 0.35)"),i.addColorStop(1,"rgba(255, 80, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128),e}static _contactShadow(){const e=_t(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,6,64,64,58);return i.addColorStop(0,"rgba(0, 0, 0, 0.72)"),i.addColorStop(.6,"rgba(0, 0, 0, 0.36)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.fill(),e}static _blastCrater(){const e=_t(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,10,64,64,60);return i.addColorStop(0,"rgba(8, 8, 10, 0.94)"),i.addColorStop(.55,"rgba(24, 20, 18, 0.75)"),i.addColorStop(.82,"rgba(60, 42, 28, 0.32)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),e}static _coverCap(){const e=_t(256,256),t=e.getContext("2d");t.fillStyle="#25303c",t.fillRect(0,0,256,256),t.strokeStyle="#475569",t.lineWidth=10,t.strokeRect(5,5,246,246),t.strokeStyle="#131a22",t.lineWidth=4,t.strokeRect(22,22,212,212),t.beginPath(),t.moveTo(128,22),t.lineTo(128,234),t.moveTo(22,128),t.lineTo(234,128),t.stroke();const i=(n,s,a,o)=>{t.fillStyle="#111821",t.fillRect(n,s,a,o),t.fillStyle="#334155";for(let l=s+6;l<s+o-4;l+=10)t.fillRect(n+6,l,a-12,4)};return i(36,36,78,76),i(142,142,78,76),t.fillStyle="#64748b",[[16,16],[240,16],[16,240],[240,240],[120,16],[136,16]].forEach(([n,s])=>{t.beginPath(),t.arc(n,s,4,0,Math.PI*2),t.fill()}),t.fillStyle="#2dd4bf",t.fillRect(146,44,68,8),t.fillStyle="#ca8a04",t.fillRect(40,200,68,8),pi(t,256,256,14),e}static _candyCane(){const e=_t(128,128),t=e.getContext("2d");t.fillStyle="#f8fafc",t.fillRect(0,0,128,128),t.strokeStyle="#dc2626",t.lineWidth=18;for(let i=-128;i<256;i+=36)t.beginPath(),t.moveTo(i,0),t.lineTo(i+128,128),t.stroke();t.strokeStyle="#7dd3fc",t.lineWidth=3;for(let i=-128;i<256;i+=36)t.beginPath(),t.moveTo(i+12,0),t.lineTo(i+140,128),t.stroke();return e}static _bulletHole(){const e=_t(64,64),t=e.getContext("2d");return t.clearRect(0,0,64,64),t.fillStyle="rgba(15, 18, 24, 0.95)",t.beginPath(),t.arc(32,32,11,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(148, 163, 184, 0.45)",t.lineWidth=3,t.beginPath(),t.arc(32,32,14,0,Math.PI*2),t.stroke(),e}}const $e={head:new gt(.18,12,10),neck:new vt(.065,.08,.12,8),torso:new _e(.46,.56,.26),vest:new _e(.5,.46,.3),pelvis:new _e(.42,.18,.24),upperArm:new Un(.072,.24,4,8),foreArm:new Un(.062,.22,4,8),hand:new gt(.065,8,6),thigh:new Un(.095,.3,4,8),shin:new Un(.078,.3,4,8),boot:new _e(.14,.11,.26),shoulderPad:new gt(.105,8,6),backpack:new _e(.32,.38,.16),eye:new gt(.032,6,6),boil:new gt(.09,8,6),spike:new Wn(.07,.26,6),weakCore:new gt(.11,8,6),shadowDisc:new yt(1.15,1.15),xmasBulb:new gt(.022,6,6),xmasWire:new Wi(.055,.008,5,10)},hs=new Te({color:2765115,roughness:.42,metalness:.72}),ar=new Te({color:4937059,roughness:.34,metalness:.82}),U0=new Te({color:8146985,roughness:.72,metalness:.1}),fc=new Te({color:15046681,roughness:.36,metalness:.55}),wl=new Te({color:3718648,emissive:959977,emissiveIntensity:1.7,roughness:.2}),tn=new Te({color:16096779,emissive:16096779,emissiveIntensity:1.5,roughness:.25}),N0=new Te({color:14412542,roughness:.2,metalness:.92}),os=new Te({color:2237998,roughness:.82,metalness:.12}),Ks=new Te({color:16317180,emissive:14870768,emissiveIntensity:.22,roughness:.9}),js=new Te({color:16498468,emissive:14251782,emissiveIntensity:.28,roughness:.25,metalness:.88}),k0=new Te({color:1332013,roughness:.75}),Tl=[15680580,16436245,2282478,4906624,16020150].map(r=>new Te({color:r,emissive:r,emissiveIntensity:2.2,roughness:.15})),pc=new qe({visible:!1}),F0=new gt(.28,8,6);let or=null;function ca(){return or||(or=new qe({map:Ve.getTexture("contact_shadow",1,1),transparent:!0,depthWrite:!1})),or}function Js(r,e=!0,t=!0){r.traverse(i=>{i.isMesh&&i.material!==pc&&i.material!==or&&(i.castShadow=e,i.receiveShadow=t)})}function B0(r,e){const t=e?.gunSkins?.find(a=>a.id===r);if(!t||t.id==="default")return{dark:hs,metal:ar,wood:U0,accent:fc,skin:null};if(t.striped){const a=Ve.getTexture("candy_cane",2,1),o=new Te({map:a,roughness:.28,metalness:.2,emissive:3346705,emissiveIntensity:.15}),l=new Te({color:14742270,emissive:3718648,emissiveIntensity:.35,roughness:.22,metalness:.5});return{dark:o,metal:l,wood:o,accent:l,skin:t}}const i=new Te({color:t.primary,roughness:t.metallic?.3:.45,metalness:t.metallic?.8:.5,emissive:t.primary,emissiveIntensity:.14}),n=new Te({color:t.secondary,roughness:t.metallic?.22:.35,metalness:t.metallic?.92:.65,emissive:t.neonStrips||t.secondary,emissiveIntensity:t.neonStrips?.55:.18}),s=new Te({color:t.accent,emissive:t.accent,emissiveIntensity:1.15,roughness:.22,metalness:.4});return{dark:i,metal:n,wood:i,accent:s,skin:t}}function z0(r,e){const t={pistol:{zStart:-.02,zEnd:-.25,y:.065,r:.055,count:6},smg:{zStart:-.02,zEnd:-.4,y:.055,r:.065,count:8},shotgun:{zStart:-.04,zEnd:-.64,y:.06,r:.068,count:10},rifle:{zStart:-.04,zEnd:-.66,y:.06,r:.068,count:10},lmg:{zStart:-.04,zEnd:-.7,y:.075,r:.088,count:12},railgun:{zStart:-.06,zEnd:-.7,y:.07,r:.082,count:10}},i=t[e]||t.rifle,n=new it,s=Math.max(3,Math.floor(i.count/2));for(let a=0;a<s;a++){const o=a/Math.max(1,s-1),l=i.zStart+(i.zEnd-i.zStart)*o,c=new z($e.xmasWire,k0);c.scale.setScalar(i.r/.055),c.position.set(0,i.y,l),c.rotation.y=a%2?.28:-.28,n.add(c)}for(let a=0;a<i.count;a++){const o=a/Math.max(1,i.count-1),l=i.zStart+(i.zEnd-i.zStart)*o,c=a*1.45,h=Math.cos(c)*(i.r+.012),u=i.y+Math.sin(c)*(i.r+.008),d=new z($e.xmasBulb,Tl[a%Tl.length]);d.position.set(h,u,l),n.add(d)}r.add(n)}class on{static createWeaponModel(e,t=null,i="default",n=null){const s=new it,a=new xt;let o=null,l=null;const c=t?.firepower||0,h=t?.handling||0,u=!!t?.mod,d=B0(i,n);if(e==="pistol"){const p=new z(new _e(.065,.08,.28),d.metal);p.position.set(0,.06,-.06);const g=new z(new _e(.055,.15,.08),d.dark);g.position.set(0,-.03,.03),g.rotation.x=.22;const x=new z(new vt(.018,.018,.09,8),d.dark);if(x.rotation.x=Math.PI/2,x.position.set(0,.065,-.22),s.add(p,g,x),a.position.set(0,.065,-.28),c>=2){const m=new z(new vt(.026,.026,.18,8),d.dark);m.rotation.x=Math.PI/2,m.position.set(0,.065,-.34),s.add(m),a.position.z=-.44}if(h>=2){const m=new z(new _e(.04,.035,.06),tn);m.position.set(0,.115,-.05),s.add(m)}}else if(e==="smg"){const p=new z(new _e(.08,.11,.36),d.dark);p.position.set(0,.05,-.1);const g=new z(new vt(.022,.022,.18,8),d.metal);g.rotation.x=Math.PI/2,g.position.set(0,.055,-.34);const x=new z(new _e(u?.095:.045,.22,.065),u?tn:d.accent);x.position.set(0,-.09,-.14),x.rotation.x=-.12;const m=new z(new _e(.045,.045,.09),h>=2?tn:d.metal);m.position.set(0,.125,-.06);const f=new z(new _e(.055,.14,.065),d.dark);if(f.position.set(0,-.04,.03),f.rotation.x=.2,s.add(p,g,x,m,f),a.position.set(0,.055,-.45),c>=2){const M=new z(new vt(.032,.032,.2,8),d.dark);M.rotation.x=Math.PI/2,M.position.set(0,.055,-.5),s.add(M),a.position.z=-.61}}else if(e==="shotgun"){const p=new z(new _e(.085,.11,.3),d.dark);p.position.set(0,.05,-.06);const g=new z(new vt(.026,.026,.56,8),d.metal);g.rotation.x=Math.PI/2,g.position.set(0,.08,-.42);const x=new z(new vt(.022,.022,.46,8),d.dark);x.rotation.x=Math.PI/2,x.position.set(0,.03,-.37),l=new z(new _e(.075,.075,.22),u?tn:d.wood),l.position.set(0,.025,-.35);const m=new z(new _e(.068,.12,.26),d.wood);if(m.position.set(0,.01,.18),m.rotation.x=.12,s.add(p,g,x,l,m),a.position.set(0,.08,-.72),c>=2){const f=new z(new vt(.036,.032,.12,8),d.accent);f.rotation.x=Math.PI/2,f.position.set(0,.08,-.74),s.add(f)}}else if(e==="rifle"){const p=new z(new _e(.085,.12,.38),d.dark);p.position.set(0,.05,-.1);const g=new z(new _e(.072,.09,.3),d.metal);g.position.set(0,.055,-.4);const x=new z(new vt(.02,.02,.22,8),d.dark);x.rotation.x=Math.PI/2,x.position.set(0,.06,-.62);const m=new z(new _e(.065,.12,.25),d.dark);m.position.set(0,.04,.19);const f=new z(new _e(.048,.21,.075),u?tn:d.accent);f.position.set(0,-.09,-.18),f.rotation.x=-.18;const M=new z(new vt(.026,.026,h>=2?.24:.16,8),d.metal);if(M.rotation.x=Math.PI/2,M.position.set(0,.14,-.1),s.add(p,g,x,m,f,M),a.position.set(0,.06,-.74),c>=2){const _=new z(new _e(.05,.05,.14),d.metal);_.position.set(0,.06,-.78),s.add(_),a.position.z=-.86}}else if(e==="lmg"){const p=new z(new _e(.13,.15,.48),d.dark);p.position.set(0,.06,-.14),o=new Te({color:d.skin?d.skin.secondary:4937059,roughness:.36,metalness:.8,emissive:16729344,emissiveIntensity:0});const g=new z(new vt(.044,.044,.42,8),o);g.rotation.x=Math.PI/2,g.position.set(0,.075,-.54);const x=new z(new _e(u?.25:.19,.17,.17),u?tn:d.accent);x.position.set(.02,-.08,-.18);const m=new z(new _e(.08,.13,.26),d.dark);m.position.set(0,.04,.2);const f=new z(new _e(.035,.055,.18),d.metal);f.position.set(0,.165,-.22),s.add(p,g,x,m,f),a.position.set(0,.075,-.78)}else if(e==="railgun"){const p=new z(new _e(.12,.14,.42),d.metal);p.position.set(0,.06,-.12);const g=new z(new _e(.05,.038,.56),d.dark);g.position.set(0,.115,-.48);const x=new z(new _e(.05,.038,.56),d.dark);x.position.set(0,.025,-.48);const m=new z(new _e(.038,.042,.54),u?tn:d.skin?d.accent:wl);m.position.set(0,.07,-.46);const f=new z(new _e(.08,.14,.26),d.dark);f.position.set(0,.04,.19),s.add(p,g,x,m,f),a.position.set(0,.07,-.79)}if(d.skin?.wrappedLights)z0(s,e);else if(d.skin?.neonStrips){const p=new Te({color:d.skin.neonStrips,emissive:d.skin.neonStrips,emissiveIntensity:1.8}),g=new z(new _e(.012,.018,.3),p);g.position.set(-.048,.065,-.16);const x=g.clone();x.position.x=.048,s.add(g,x)}return s.add(a),s.userData.muzzle=a,s.userData.heatMat=o,s.userData.pumpMesh=l,Js(s,!0,!1),s}static createKnifeModel(){const e=new it,t=new z(new vt(.022,.025,.14,6),hs);t.position.set(0,-.02,0);const i=new z(new _e(.07,.02,.03),ar);i.position.set(0,.05,0);const n=new z(new _e(.014,.24,.042),N0);return n.position.set(0,.17,0),e.add(t,i,n),e.rotation.x=Math.PI/2,e}static createSurvivor(e,t){const i=t.outfits.find(q=>q.id===e.outfit)||t.outfits[0],n=t.skinTones.find(q=>q.id===e.skin)||t.skinTones[1],s=t.accentColors.find(q=>q.id===e.accent)||t.accentColors[0],a=e.gunSkin||"default",o=new Te({color:i.torso,roughness:.58,metalness:i.goldPlates?.45:.16,emissive:i.emissive||i.torso,emissiveIntensity:i.emissive?.36:.24}),l=new Te({color:i.pants,roughness:.72,metalness:.08,emissive:i.pants,emissiveIntensity:.16}),c=new Te({color:i.vest,roughness:.48,metalness:i.goldPlates?.72:.3,emissive:i.goldPlates?"#78350f":"#2c3d52",emissiveIntensity:.22}),h=new Te({color:n.color,roughness:.58,metalness:.02,emissive:n.color,emissiveIntensity:.12}),u=new Te({color:s.color,emissive:s.color,emissiveIntensity:1.35,roughness:.25}),d=new it,p=new ms(14412542,.85,4.8);p.position.set(0,2.35,.35),d.add(p);const g=new z($e.shadowDisc,ca());g.rotation.x=-Math.PI/2,g.position.y=.016,d.add(g);const x=new it;x.position.y=.92,d.add(x);const m=new z($e.pelvis,l);x.add(m);const f=q=>{const J=new it;J.position.set(q*.13,-.05,0);const ee=new z($e.thigh,l);ee.position.y=-.22,J.add(ee);const re=new it;re.position.y=-.44,J.add(re);const me=new z($e.shin,l);me.position.y=-.2;const X=new z($e.boot,os);return X.position.set(0,-.4,-.04),re.add(me,X),{hip:J,knee:re}},M=f(-1),_=f(1);x.add(M.hip,_.hip);const w=new it;w.position.y=.08,x.add(w);const E=new z($e.torso,o);E.position.y=.28;const T=new z($e.vest,i.goldPlates?js:c);T.position.y=.3;const A=new z($e.backpack,c);A.position.set(0,.32,.2);const P=new z(new _e(.26,.055,.035),u);P.position.set(0,.43,.285);const L=new z(new _e(.34,.04,.03),u);if(L.position.set(0,.44,-.155),w.add(E,T,A,P,L),i.furTrim){const q=new z(new Wi(.18,.045,6,12),Ks);q.rotation.x=Math.PI/2,q.position.set(0,.56,0);const J=new z(new _e(.52,.08,.32),Ks);J.position.set(0,.03,0),w.add(q,J)}if(i.goldBuckle){const q=new z(new _e(.53,.075,.33),os);q.position.set(0,.09,0);const J=new z(new _e(.12,.095,.05),js);J.position.set(0,.09,-.17),w.add(q,J)}const v=new it;v.position.y=.62,w.add(v);const y=new z($e.neck,h);y.position.y=.02;const k=new z($e.head,h);k.position.y=.18,v.add(y,k);const F=e.headgear||"helmet";if(F==="helmet"){const q=new z(new gt(.205,12,8,0,Math.PI*2,0,Math.PI*.62),c);q.position.y=.2;const J=new z(new _e(.26,.075,.08),u);J.position.set(0,.22,-.16),v.add(q,J)}else if(F==="visor"){const q=new z(new gt(.21,12,10),c);q.position.y=.19;const J=new z(new _e(.28,.11,.1),u);J.position.set(0,.2,-.16),v.add(q,J)}else if(F==="cap"){const q=new z(new gt(.195,10,6,0,Math.PI*2,0,Math.PI*.5),o);q.position.y=.21;const J=new z(new _e(.24,.025,.18),c);J.position.set(0,.22,-.18),v.add(q,J)}else if(F==="santa_hat"){const q=new Te({color:14427686,emissive:8330525,emissiveIntensity:.28,roughness:.65}),J=new z(new Wi(.195,.048,8,14),Ks);J.rotation.x=Math.PI/2,J.position.y=.27;const ee=new z(new Wn(.19,.38,12),q);ee.position.set(.03,.44,.04),ee.rotation.z=-.22,ee.rotation.x=.18;const re=new z(new gt(.062,8,6),Ks);re.position.set(.08,.62,.08),v.add(J,ee,re)}else if(F==="elf_cap"){const q=new Te({color:1409085,emissive:1332013,emissiveIntensity:.28,roughness:.65}),J=new Te({color:14427686,emissive:8330525,emissiveIntensity:.22,roughness:.6}),ee=new z(new Wi(.19,.042,6,12),J);ee.rotation.x=Math.PI/2,ee.position.y=.27;const re=new z(new Wn(.18,.36,10),q);re.position.set(0,.44,.02);const me=new z(new gt(.052,8,6),js);me.position.set(0,.62,.02),v.add(ee,re,me)}else if(F==="halo_visor"){const q=new z(new gt(.21,12,10),c);q.position.y=.19;const J=new z(new _e(.34,.12,.13),u);J.position.set(0,.21,-.16),v.add(q,J)}else{const q=new z(new gt(.19,10,6,0,Math.PI*2,0,Math.PI*.52),os);q.position.y=.2,v.add(q)}const H=q=>{const J=new it;J.position.set(q*.3,.5,0);const ee=new z($e.shoulderPad,i.goldPlates?js:c),re=new z($e.upperArm,o);re.position.y=-.17,J.add(ee,re);const me=new it;me.position.y=-.34,J.add(me);const X=new z($e.foreArm,i.furTrim?o:h);X.position.y=-.15;const ie=new z($e.hand,os);return ie.position.y=-.3,me.add(X,ie),{shoulder:J,elbow:me,hand:ie}},$=H(-1),B=H(1);w.add($.shoulder,B.shoulder);const Z=new it;Z.position.set(0,-.3,-.04),Z.rotation.x=-Math.PI/2,B.elbow.add(Z);const O=this.createKnifeModel();return O.visible=!1,Z.add(O),Js(d,!0,!0),{root:d,hips:x,torsoGroup:w,headGroup:v,leftLeg:M,rightLeg:_,leftArm:$,rightArm:B,weaponMount:Z,knifeMesh:O,currentWeaponMesh:null,palettes:t,gunSkinId:a,setWeapon(q,J=null,ee=null){this.currentWeaponMesh&&this.weaponMount.remove(this.currentWeaponMesh);const re=ee||this.gunSkinId||"default";this.gunSkinId=re,this.currentWeaponMesh=on.createWeaponModel(q,J,re,this.palettes),this.weaponMount.add(this.currentWeaponMesh)},getMuzzleWorldPosition(q){return this.currentWeaponMesh&&this.currentWeaponMesh.userData.muzzle?this.currentWeaponMesh.userData.muzzle.getWorldPosition(q):this.weaponMount.getWorldPosition(q)},setHeatGlow(q){this.currentWeaponMesh&&this.currentWeaponMesh.userData.heatMat&&(this.currentWeaponMesh.userData.heatMat.emissiveIntensity=q*2.2)},setPumpOffset(q){this.currentWeaponMesh&&this.currentWeaponMesh.userData.pumpMesh&&(this.currentWeaponMesh.userData.pumpMesh.position.z=-.35+q*.12)}}}static createZombie(e,t,i=null,n=null){const s=i?{...t,...i}:t,a=i?1:.94+Math.random()*.12,o=(s.scale||1)*a,l=!i&&n?n.cloth:s.clothColor,c=!i&&n?n.pants:s.pantsColor||"#2c3138",h=new Te({color:s.skinColor,roughness:.68,metalness:.06,emissive:s.skinColor,emissiveIntensity:.22}),u=new Te({color:l,roughness:.78,metalness:.06,emissive:l,emissiveIntensity:.16}),d=new Te({color:c,roughness:.85,emissive:c,emissiveIntensity:.1}),p=new Te({color:s.eyeColor||"#ff4444",emissive:s.eyeColor||"#ff4444",emissiveIntensity:2.6}),g=new Te({color:s.accentColor||"#ef4444",emissive:e==="exploder"||e==="spitter"||e==="brute"||i?s.accentColor||"#ff5500":s.eyeColor||"#ef4444",emissiveIntensity:e==="exploder"?2.1:e==="spitter"?1.7:e==="brute"?1.45:i?1.6:.45,roughness:.35}),x=new it;x.scale.setScalar(o);const m=new z($e.shadowDisc,ca());m.rotation.x=-Math.PI/2,m.position.y=.014,x.add(m);const f=new it;f.position.y=.9,x.add(f);const M=new z($e.pelvis,d);M.userData.hitbox="body",f.add(M);const _=ee=>{const re=new it;re.position.set(ee*.13,-.05,0);const me=new z($e.thigh,d);me.position.y=-.22,me.userData.hitbox="leg",re.add(me);const X=new it;X.position.y=-.44,re.add(X);const ie=new z($e.shin,d);ie.position.y=-.2,ie.userData.hitbox="leg";const ce=new z($e.boot,os);return ce.position.set(0,-.4,-.03),ce.userData.hitbox="leg",X.add(ie,ce),{hip:re,knee:X}},w=_(-1),E=_(1);f.add(w.hip,E.hip);const T=new it;T.position.y=.08,f.add(T);const A=e==="brute"?1.38:e==="runner"?.88:e==="exploder"?1.25:1,P=e==="exploder"?1.55:e==="brute"?1.28:1,L=new z($e.torso,u);L.position.y=.28,L.scale.set(A,1,P),L.userData.hitbox="body",T.add(L);const v=[];if(e==="exploder"){const ee=new z(new gt(.29,10,8),g);ee.position.set(0,.24,-.14),ee.userData.hitbox="weakspot",T.add(ee),v.push(ee);for(let re=0;re<4;re++){const me=new z($e.boil,g);me.position.set(re%2?.16:-.16,.16+re*.09,re<2?-.24:.18),me.userData.hitbox="body",T.add(me),v.push(me)}}else if(e==="spitter"){const ee=new z($e.boil,g);ee.scale.set(1.35,1.45,1.35),ee.position.set(-.14,.44,.16);const re=new z($e.boil,g);re.scale.set(1.25,1.35,1.25),re.position.set(.14,.4,.16),T.add(ee,re),v.push(ee,re)}else if(e==="brute"){const ee=new z(new _e(.62,.28,.34),h);ee.position.set(0,.5,.04),ee.userData.hitbox="body";const re=new z($e.weakCore,g);re.position.set(0,.32,-.19),re.userData.hitbox="weakspot",T.add(ee,re),v.push(re)}const y=new it;y.position.set(0,.6,e==="brute"?-.1:-.04),T.add(y);const k=new z($e.neck,h);k.position.y=.02;const F=new z($e.head,h);F.position.y=.18,F.scale.setScalar(e==="brute"?1.14:1.06),F.userData.hitbox="head";const H=new z(F0,pc);H.position.y=.18,H.userData.hitbox="head";const $=new z($e.eye,p);$.position.set(-.065,.2,-.16);const B=new z($e.eye,p);if(B.position.set(.065,.2,-.16),y.add(k,F,H,$,B),e==="spitter"){const ee=new z(new _e(.14,.08,.12),g);ee.position.set(0,.09,-.14),ee.userData.hitbox="head",y.add(ee)}i&&[-1,1].forEach(ee=>{const re=new z($e.spike,g);re.position.set(ee*.36,.62,0),re.rotation.z=-ee*.35,T.add(re);const me=new z($e.spike,g);me.scale.setScalar(.65),me.position.set(ee*.12,.36,-.03),me.rotation.z=-ee*.4,y.add(me)});const Z=e==="brute"?1.45:e==="runner"?.85:1,O=ee=>{const re=new it;re.position.set(ee*(.29*A),.5,0);const me=new z($e.upperArm,u);me.position.y=-.17,me.scale.set(Z,1,Z),me.userData.hitbox="body",re.add(me);const X=new it;X.position.y=-.34,re.add(X);const ie=new z($e.foreArm,h);ie.position.y=-.15,ie.scale.set(Z,1.05,Z),ie.userData.hitbox="body";const ce=new z($e.hand,h);return ce.position.y=-.3,ce.scale.setScalar(Z*1.1),ce.userData.hitbox="body",X.add(ie,ce),{shoulder:re,elbow:X}},q=O(-1),J=O(1);return T.add(q.shoulder,J.shoulder),Js(x,!0,!0),{root:x,contactShadow:m,hips:f,torsoGroup:T,headGroup:y,leftLeg:w,rightLeg:E,leftArm:q,rightArm:J,pulseMeshes:v,flashMaterials:[h,u,d],accentMaterial:g}}static createSentryModel(){const e=new it,t=new z($e.shadowDisc,ca());t.rotation.x=-Math.PI/2,t.position.y=.014,e.add(t);for(let u=0;u<3;u++){const d=u/3*Math.PI*2,p=new z(new vt(.032,.04,.95,6),hs);p.position.set(Math.cos(d)*.28,.42,Math.sin(d)*.28),p.rotation.z=Math.cos(d)*.48,p.rotation.x=-Math.sin(d)*.48,e.add(p)}const i=new z(new vt(.14,.18,.22,8),ar);i.position.y=.84,e.add(i);const n=new it;n.position.y=1.02,e.add(n);const s=new z(new _e(.32,.24,.48),ar),a=new z(new _e(.16,.2,.26),fc);a.position.set(-.22,-.02,.02);const o=new z(new vt(.026,.026,.56,8),hs);o.rotation.x=Math.PI/2,o.position.set(-.07,.02,-.46);const l=new z(new vt(.026,.026,.56,8),hs);l.rotation.x=Math.PI/2,l.position.set(.07,.02,-.46);const c=new z(new gt(.055,8,6),wl);c.position.set(0,.13,-.2);const h=new xt;return h.position.set(0,.02,-.78),n.add(s,a,o,l,c,h),Js(e,!0,!0),{root:e,turretHead:n,muzzle:h}}}class ls{static updateSurvivor(e,t,i){const{moveSpeed:n,localMoveX:s=0,localMoveZ:a=0,spineTwist:o=0,aimPitch:l,recoil:c,reloadProgress:h,isReloading:u,meleeProgress:d,isMelee:p,isRolling:g,rollProgress:x,swapProgress:m=0,pumpProgress:f=0,weaponId:M,walkPhase:_}=t;if(g){const B=x;e.hips.rotation.x=-B*Math.PI*2,e.hips.rotation.z=0,e.hips.position.y=.92-Math.sin(B*Math.PI)*.44,e.torsoGroup.rotation.set(.55,0,0),e.leftLeg.hip.rotation.set(-.8,0,0),e.rightLeg.hip.rotation.set(-.8,0,0),e.leftLeg.knee.rotation.x=1.1,e.rightLeg.knee.rotation.x=1.1;return}else e.hips.rotation.x=0;const w=n>.15,E=w?Math.min(1,n/5.5):0,T=performance.now()*.0028;if(w){const B=a>.25?-1:1,Z=Math.min(1,Math.abs(a)*1.15+.25),O=Math.min(1,Math.abs(s)*1.15),q=Math.sin(_)*.72*E*B*Z,J=Math.sin(_)*.34*E*O,ee=Math.max(0,-Math.cos(_)*B)*.65*E,re=Math.max(0,Math.cos(_)*B)*.65*E;e.leftLeg.hip.rotation.x=q,e.rightLeg.hip.rotation.x=-q,e.leftLeg.hip.rotation.z=Math.max(0,J)*(s<0?1:-.5),e.rightLeg.hip.rotation.z=-Math.max(0,-J)*(s>0?1:-.5),e.leftLeg.knee.rotation.x=-ee,e.rightLeg.knee.rotation.x=-re,e.hips.position.y=.92+Math.abs(Math.sin(_))*.055*E,e.hips.rotation.z=-s*.075*E,e.torsoGroup.rotation.z=Math.cos(_)*.03*E+s*.055}else{const B=1-Math.exp(-12*i);e.leftLeg.hip.rotation.x*=1-B,e.rightLeg.hip.rotation.x*=1-B,e.leftLeg.hip.rotation.z*=1-B,e.rightLeg.hip.rotation.z*=1-B,e.leftLeg.knee.rotation.x*=1-B,e.rightLeg.knee.rotation.x*=1-B,e.hips.rotation.z*=1-B,e.hips.position.y=.92+Math.sin(T)*.015,e.torsoGroup.rotation.z*=1-B}const A=Math.sin(T)*.018;e.torsoGroup.rotation.x=.06+A+(w?.08*E:0),e.torsoGroup.rotation.y=.14+Math.max(-.42,Math.min(.42,o)),e.headGroup.rotation.y=-.12-Math.max(-.25,Math.min(.25,o*.5)),e.headGroup.rotation.x=Math.max(-.3,Math.min(.3,l*.65));const P=p;if(e.knifeMesh&&(e.knifeMesh.visible=P),e.currentWeaponMesh&&(e.currentWeaponMesh.visible=!P),p){const B=d,Z=Math.sin(B*Math.PI);e.rightArm.shoulder.rotation.set(1.25,-1.1+B*2.35,-.35),e.rightArm.elbow.rotation.set(.35,0,-.4*Z),e.leftArm.shoulder.rotation.set(.75,.35,.25),e.leftArm.elbow.rotation.set(.85,0,0),e.torsoGroup.rotation.y=-.45+B*1.1;return}if(m>0){const B=Math.sin(m*Math.PI);e.rightArm.shoulder.rotation.set(.85-B*.65,-.2,-.15),e.rightArm.elbow.rotation.set(.45+B*.3,0,0),e.leftArm.shoulder.rotation.set(.95-B*.5,.5,.1),e.leftArm.elbow.rotation.set(.5,0,0);return}if(u){const B=h,Z=Math.sin(B*Math.PI),O=Math.sin(B*Math.PI*2);e.rightArm.shoulder.rotation.set(1.05-Z*.45,-.25,-.3*Z),e.rightArm.elbow.rotation.set(.55+Z*.35,0,0),e.leftArm.shoulder.rotation.set(.95-Math.max(0,O)*.65,.55,.18),e.leftArm.elbow.rotation.set(.75+Math.abs(O)*.4,0,0);return}const L=Math.max(-.35,Math.min(.35,l)),v=M==="pistol",k=M==="lmg"?Math.sin(T*.9)*.035:0,F=c*.62,H=c*.22,$=f>0?Math.sin(f*Math.PI):0;e.setPumpOffset($),e.rightArm.shoulder.rotation.set(1.42+L+F-H*.4+k,v?-.18:-.12,-.05),e.rightArm.elbow.rotation.set(v?.18:.24+H,0,0),e.leftArm.shoulder.rotation.set(1.32+L+F*.8-$*.28+k,v?.56:.62,.14),e.leftArm.elbow.rotation.set((v?.32:.42)+H*.7+$*.45,.15,0)}static updateZombie(e,t){const i=e.rig;if(e.hitFlashTimer>0){e.hitFlashTimer=Math.max(0,e.hitFlashTimer-t);const p=e.hitFlashTimer>0;for(let g=0;g<i.flashMaterials.length;g++){const x=i.flashMaterials[g];p?(x.emissive.setHex(e.burnTimer>0?16729344:e.cryoTimer>0?3718648:16777215),x.emissiveIntensity=.75):(x.emissive.setHex(e.burnTimer>0?16729344:e.cryoTimer>0?959977:0),x.emissiveIntensity=e.burnTimer>0||e.cryoTimer>0?.35:.05)}}if(e.state==="dying"){e.deathTime+=t;const p=Math.min(1,e.deathTime/.48),g=1-Math.pow(1-p,3),x=e.deathTime>.44?Math.sin((e.deathTime-.44)*18)*Math.exp(-(e.deathTime-.44)*5.5)*.14:0;if(e.deathCause==="explosion")i.hips.rotation.x=g*Math.PI*.55+x,i.hips.rotation.z=e.deathRoll*g*.9,i.hips.position.y=Math.max(.16,.9*(1-g*.82));else if(e.deathCause==="leg")i.hips.rotation.x=-g*Math.PI*.48-x,i.hips.position.y=.9*(1-g*.82),i.leftLeg.knee.rotation.x=g*1.1,i.rightLeg.knee.rotation.x=g*1.1;else{const m=e.deathFallDir||1;i.hips.rotation.x=m*g*(Math.PI*.48)+x,i.hips.rotation.z=e.deathRoll*g*.55,i.hips.position.y=.9*(1-g*.8)}i.leftArm.shoulder.rotation.x=1.2*(1-g)+g*2.1+x*1.4,i.leftArm.shoulder.rotation.z=g*.55,i.rightArm.shoulder.rotation.x=1.2*(1-g)+g*1.9-x*1.2,i.rightArm.shoulder.rotation.z=-g*.65,i.headGroup.rotation.x=-g*.45+x;return}if(i.pulseMeshes&&i.pulseMeshes.length>0){const p=e.telegraphTimer>0?1.38:1,g=(1+Math.sin(e.animPhase*4)*.14)*p;for(let x=0;x<i.pulseMeshes.length;x++)i.pulseMeshes[x].scale.setScalar(g)}if(e.isCrawler){const p=e.animPhase*1.25;i.hips.position.y=.24,i.hips.rotation.set(1.42,0,Math.sin(p)*.12),i.torsoGroup.rotation.set(-.25,Math.sin(p)*.15,0),i.headGroup.rotation.set(-.95,e.headLookYaw||0,Math.sin(p)*.18),i.leftArm.shoulder.rotation.set(1.8+Math.sin(p)*.65,.2,.25),i.rightArm.shoulder.rotation.set(1.8-Math.sin(p)*.65,-.2,-.25),i.leftArm.elbow.rotation.x=.4,i.rightArm.elbow.rotation.x=.4,i.leftLeg.hip.rotation.x=.15,i.rightLeg.hip.rotation.x=-.15;return}const n=e.typeId==="runner",s=e.typeId==="brute",a=n?1.35:s?.75:1,o=e.animPhase,l=Math.sin(o)*(n?.85:.55);i.leftLeg.hip.rotation.x=l,i.rightLeg.hip.rotation.x=-l,i.leftLeg.knee.rotation.x=-Math.max(0,-Math.cos(o))*.55,i.rightLeg.knee.rotation.x=-Math.max(0,Math.cos(o))*.55,i.hips.position.y=.9+Math.abs(Math.sin(o))*(s?.06:.04),i.hips.rotation.set(0,0,Math.sin(o)*(n?.06:.09));let c=n?.34:s?.24:.18,h=.05,u=Math.sin(o*.7)*.22;if(e.flinchTimer>0){e.flinchTimer=Math.max(0,e.flinchTimer-t);const p=e.flinchTimer/.24;c-=p*.45,i.torsoGroup.rotation.y=e.flinchTwist*p*.45}else i.torsoGroup.rotation.y*=.85;if(e.headSnapTimer>0){e.headSnapTimer=Math.max(0,e.headSnapTimer-t);const p=e.headSnapTimer/.28;h-=p*.95,u+=p*.45}i.torsoGroup.rotation.x=c;const d=Math.max(-.68,Math.min(.68,e.headLookYaw||0));if(i.headGroup.rotation.set(h,d+Math.cos(o*.5)*.08,u),e.telegraphTimer>0){i.leftArm.shoulder.rotation.set(2.55,.3,.45),i.rightArm.shoulder.rotation.set(2.55,-.3,-.45),i.torsoGroup.rotation.x=-.18;return}if(e.attackAnim>0){e.attackAnim=Math.max(0,e.attackAnim-t*2.8);const p=Math.sin(e.attackAnim*Math.PI);i.leftArm.shoulder.rotation.set(1.4+p*.9,.15,.2),i.rightArm.shoulder.rotation.set(1.4+p*.9,-.15,-.2),i.leftArm.elbow.rotation.x=.35,i.rightArm.elbow.rotation.x=.35}else if(n)i.leftArm.shoulder.rotation.set(1.15-l*.65,.1,.15),i.rightArm.shoulder.rotation.set(1.15+l*.65,-.1,-.15),i.leftArm.elbow.rotation.x=.65,i.rightArm.elbow.rotation.x=.65;else{const p=Math.sin(o*.9)*.16*a;i.leftArm.shoulder.rotation.set(1.38+p,.12,.12),i.rightArm.shoulder.rotation.set(1.48-p,-.12,-.12),i.leftArm.elbow.rotation.x=.28,i.rightArm.elbow.rotation.x=.24}}}class O0{static build(e,t,i="medium",n={}){const{modifier:s=null,levelSeed:a=1}=n,o=s==="blackout",l=s==="exploder_frenzy",c=new it,h=[],u=[],d=[],p=[],g=[];let x=null,m=null,f=null;const M=t.size.width,_=t.size.depth,w=3.1,E=i!=="low",T=t.accentHex||"#2dd4bf",A=new qe({map:Ve.getTexture("contact_shadow",1,1),transparent:!0,opacity:.72,depthWrite:!1}),P=new yt(1,1);e.background=new We(o?"#04070a":t.fogColor),e.fog=new xr(o?"#04070a":t.fogColor,o?10:t.fogNear,o?32:t.fogFar);const L=new uc(t.ambientSky,t.ambientGround,o?.34:1.15);c.add(L);const v=new Ka(t.dirLightColor,o?.22:t.dirLightIntensity);if(v.position.set(10,22,12),i!=="low"){v.castShadow=!0;const j=i==="high"?1024:512;v.shadow.mapSize.set(j,j),v.shadow.camera.near=2,v.shadow.camera.far=65;const xe=Math.max(M,_)*.62;v.shadow.camera.left=-xe,v.shadow.camera.right=xe,v.shadow.camera.top=xe,v.shadow.camera.bottom=-xe,v.shadow.bias=-.0015}c.add(v);const y=Math.round(M/3.4),k=Math.round(_/3.4),F=Ve.getTexture(t.floorTexture,y,k),H=E?Ve.getBumpMap(t.floorTexture,y,k):null,$=new Te({map:F,bumpMap:H,bumpScale:E?.065:0,roughnessMap:H,roughness:.86,metalness:t.id==="bunker"?.32:.1}),B=new z(new yt(M,_),$);B.rotation.x=-Math.PI/2,B.receiveShadow=!0,c.add(B);const Z=new qe({color:13273604,transparent:!0,opacity:.32,depthWrite:!1}),O=(j,xe,De,Be)=>{const ze=new z(new yt(De,Be),Z);ze.rotation.x=-Math.PI/2,ze.position.set(j,.011,xe),c.add(ze)},q=M/2-2.6,J=_/2-2.4;O(0,-J,M-5.2,.14),O(0,J,M-5.2,.14),O(-q,0,.14,_-4.8),O(q,0,.14,_-4.8);const ee=Ve.createStencilTexture(t.sectorCode||"S-01",t.stencilSub||"SECTOR"),re=new qe({map:ee,transparent:!0,depthWrite:!1}),me=new yt(7.2,3.6),X=new z(me,re);X.rotation.x=-Math.PI/2,X.position.set(-M*.25,.014,_*.26);const ie=new z(me,re);ie.rotation.x=-Math.PI/2,ie.position.set(M*.25,.014,-_*.26),c.add(X,ie);const ce=new Te({map:Ve.getTexture("drain_grate",1,1),roughness:.65,metalness:.72}),ge=new yt(1.15,1.15);for(const j of t.drains||[]){const xe=new z(ge,ce);xe.rotation.x=-Math.PI/2,xe.position.set(j.x,.013,j.z),c.add(xe)}const ke=new qe({map:Ve.getTexture("cable_coil",1,1),transparent:!0,depthWrite:!1,opacity:.85}),Re=new yt(1.6,1.6);for(const j of t.cables||[]){const xe=new z(Re,ke);xe.rotation.x=-Math.PI/2,xe.rotation.z=(j.x+j.z)*.7,xe.position.set(j.x,.015,j.z),c.add(xe)}if(t.id==="rooftop"){const j=new gt(72,16,10),xe=new qe({color:o?329226:856868,side:Vt,fog:!1});c.add(new z(j,xe)),x=new it,x.position.set(0,14,0);const De=new z(new Wn(4.5,16,16,1,!0),new qe({color:12248829,transparent:!0,opacity:.09,side:Gt,blending:gi,depthWrite:!1}));De.position.set(6,-7,0),De.rotation.z=.45,x.add(De),c.add(x);const Be=new z(new cn(4.4,4.9,32),new qe({color:16436245,transparent:!0,opacity:.55,side:Gt}));Be.rotation.x=-Math.PI/2,Be.position.y=.018,c.add(Be);const ze=new qe({color:16436245,transparent:!0,opacity:.55}),ot=new z(new yt(.6,3.8),ze);ot.rotation.x=-Math.PI/2,ot.position.set(-1.2,.018,0);const b=ot.clone();b.position.set(1.2,.018,0);const I=new z(new yt(2.4,.6),ze);I.rotation.x=-Math.PI/2,I.position.set(0,.018,0),c.add(ot,b,I)}const Xe=Math.round(M/4),et=Math.round(_/4),Ze=Ve.getTexture(t.wallTexture,Xe,1),D=Ve.getTexture(t.wallTexture,et,1),zt=E?Ve.getBumpMap(t.wallTexture,Xe,1):null,Ye=E?Ve.getBumpMap(t.wallTexture,et,1):null,Ke=new Te({map:Ze,bumpMap:zt,bumpScale:E?.075:0,roughness:.8,metalness:.2}),Pe=new Te({map:D,bumpMap:Ye,bumpScale:E?.075:0,roughness:.8,metalness:.2}),ut=Ve.getTexture("cover_cap",2,1),Ue=E?Ve.getBumpMap("cover_cap",2,1):null,C=new Te({map:ut,bumpMap:Ue,bumpScale:E?.05:0,color:14412542,roughness:.52,metalness:.55}),S=new Te({color:t.trimColor,roughness:.5,metalness:.45}),G=new qe({color:13273604}),Q=new qe({color:o?1461859:T}),ne=(j,xe,De,Be,ze,ot,b=!1)=>{const I=new z(new _e(De,ze,Be),ot);I.position.set(j,ze/2,xe),I.castShadow=!0,I.receiveShadow=!0,c.add(I),u.push(I),h.push({minX:j-De/2,maxX:j+De/2,minZ:xe-Be/2,maxZ:xe+Be/2,height:ze,type:"wall",active:!0});const V=new z(new _e(De+.14,.18,Be+.14),C);if(V.position.set(j,ze+.08,xe),c.add(V),De>=3){const N=new z(new _e(Math.min(1.6,De*.25),.04,.14),G);N.position.set(j,ze+.18,xe+Be/2-.1),c.add(N)}if(b&&De>=4){const N=new z(new _e(Math.min(3.2,De*.45),.1,.08),Q);N.position.set(j,ze-.55,xe+Be/2+.04),c.add(N)}const W=new z(new _e(De+.06,.24,Be+.06),S);W.position.set(j,.12,xe),c.add(W)},K=1;ne(0,-_/2-K/2,M+K*2,K,w,Ke,!0),ne(0,_/2+K/2,M+K*2,K,1.35,Ke,!1),ne(-M/2-K/2,0,K,_,w,Pe,!1),ne(M/2+K/2,0,K,_,w,Pe,!1);const we=Ve.createWallSignTexture(t.sectorCode||"T-03",t.signText||t.name.toUpperCase(),T),oe=new z(new yt(5.2,.96),new qe({map:we}));oe.position.set(-M*.24,w-.85,-_/2+.05),c.add(oe);const ve=new qe({map:Ve.getTexture("wall_terminal",1,1)}),je=new z(new yt(2.6,1.25),ve);je.position.set(M*.24,w-1.15,-_/2+.05),c.add(je);const se=new Te({map:Ve.getTexture(t.wallTexture,2,1),bumpMap:E?Ve.getBumpMap(t.wallTexture,2,1):null,bumpScale:E?.07:0,roughness:.78,metalness:.22});for(const j of t.partitionWalls||[]){const xe=t.id==="rooftop"?2.1:2.6;ne(j.x,j.z,j.w,j.d,xe,se,!0)}const ye=new Te({map:Ve.getTexture("hvac_top",1,1),roughness:.55,metalness:.6}),Ce=new Te({color:1975597,roughness:.65,metalness:.5}),Le=[Ce,Ce,ye,Ce,Ce,Ce];for(const j of t.hvacUnits||[]){const xe=Math.abs(Math.cos(j.rotY||0))>.5?2.4:3.2,De=Math.abs(Math.cos(j.rotY||0))>.5?3.2:2.4,Be=1.65,ze=new z(new _e(xe,Be,De),Le);ze.position.set(j.x,Be/2,j.z),ze.castShadow=!0,ze.receiveShadow=!0,c.add(ze),u.push(ze);const ot=new z(P,A);ot.rotation.x=-Math.PI/2,ot.scale.set(xe*1.35,De*1.35,1),ot.position.set(j.x,.012,j.z),c.add(ot),h.push({minX:j.x-xe/2,maxX:j.x+xe/2,minZ:j.z-De/2,maxZ:j.z+De/2,height:Be,type:"hvac",active:!0})}const Me=new Te({map:Ve.getTexture("battery_rack",1,1),roughness:.45,metalness:.65}),He=new Te({color:1712683,roughness:.55,metalness:.55}),Fe=[He,He,Me,He,He,He];for(const j of t.batteryRacks||[]){const xe=Math.abs(Math.cos(j.rotY||0))>.5?2.5:2.1,De=Math.abs(Math.cos(j.rotY||0))>.5?2.1:2.5,Be=1.55,ze=new z(new _e(xe,Be,De),Fe);ze.position.set(j.x,Be/2,j.z),ze.castShadow=!0,ze.receiveShadow=!0,c.add(ze),u.push(ze);const ot=new z(P,A);ot.rotation.x=-Math.PI/2,ot.scale.set(xe*1.35,De*1.35,1),ot.position.set(j.x,.012,j.z),c.add(ot),h.push({minX:j.x-xe/2,maxX:j.x+xe/2,minZ:j.z-De/2,maxZ:j.z+De/2,height:Be,type:"battery",active:!0})}const at=Ve.getTexture("wood_crate",1,1),U=E?Ve.getBumpMap("wood_crate",1,1):null,he={wood:new Te({map:at,bumpMap:U,bumpScale:E?.07:0,roughness:.84}),metal:new Te({map:Ve.getTexture("metal_crate",1,1),bumpMap:E?Ve.getBumpMap("metal_crate",1,1):null,bumpScale:E?.05:0,roughness:.5,metalness:.55}),medical:new Te({map:Ve.getTexture("medical_crate",1,1),bumpMap:E?Ve.getBumpMap("medical_crate",1,1):null,bumpScale:E?.04:0,roughness:.55,metalness:.15})},Y=[...t.crates||[]];a%2===0?Y.push({x:-7.8,z:-1.8,w:1.6,h:1.25,d:1.6,style:"metal"}):a>1&&Y.push({x:7.8,z:1.8,w:1.6,h:1.25,d:1.6,style:"wood"});for(const j of Y){const xe=!j.style||j.style==="wood",De=xe?he.wood.clone():he[j.style]||he.metal,Be=new z(new _e(j.w,j.h,j.d),De);Be.position.set(j.x,j.h/2,j.z),Be.castShadow=!0,Be.receiveShadow=!0,c.add(Be),u.push(Be);const ze=new z(P,A);ze.rotation.x=-Math.PI/2,ze.scale.set(j.w*1.4,j.d*1.4,1),ze.position.set(j.x,.012,j.z),c.add(ze);const ot={minX:j.x-j.w/2,maxX:j.x+j.w/2,minZ:j.z-j.d/2,maxZ:j.z+j.d/2,height:j.h,type:"crate",active:!0};if(h.push(ot),xe){const b={mesh:Be,shadowMesh:ze,pos:new R(j.x,j.h*.5,j.z),hp:90,maxHp:90,destroyed:!1,collider:ot};Be.userData.destructibleCrate=b,p.push(b)}}const te=new Te({color:3359061,roughness:.55,metalness:.65}),de=new Te({map:at,roughness:.8});for(const j of t.shelves||[]){const xe=new it;xe.position.set(j.x,0,j.z),xe.rotation.y=j.rotY||0,[[-1.1,-.4],[1.1,-.4],[-1.1,.4],[1.1,.4]].forEach(([ze,ot])=>{const b=new z(new _e(.08,2.3,.08),te);b.position.set(ze,1.15,ot),xe.add(b)}),[.55,1.3,2.05].forEach((ze,ot)=>{const b=new z(new _e(2.3,.08,.88),te);b.position.y=ze,xe.add(b);const I=new z(new _e(.68,.48,.58),ot%2?he.metal:de);I.position.set(ot===1?-.45:.4,ze+.28,0),xe.add(I)}),c.add(xe);const De=Math.abs(Math.cos(j.rotY||0))>.5?2.4:1,Be=Math.abs(Math.cos(j.rotY||0))>.5?1:2.4;h.push({minX:j.x-De/2,maxX:j.x+De/2,minZ:j.z-Be/2,maxZ:j.z+Be/2,height:2.3,type:"shelf",active:!0})}const ue=Ve.getTexture("barrel_red",1,1),Je=E?Ve.getBumpMap("barrel_red",1,1):null,Mt=new Te({map:ue,bumpMap:Je,bumpScale:E?.05:0,roughness:.48,metalness:.42}),Ut=new Te({color:2042167,roughness:.45,metalness:.7}),Qe=new vt(.42,.42,1.18,12),Nt=new Wi(.42,.035,6,12),Qt=[...t.barrels||[]];l&&Qt.push({x:-2.8,z:2.8},{x:2.8,z:-2.8},{x:-7.5,z:-5.5},{x:7.5,z:5.5});for(const j of Qt){const xe=new it;xe.position.set(j.x,0,j.z);const De=new z(Qe,Mt);De.position.y=.59,De.castShadow=!0,De.receiveShadow=!0;const Be=new z(Nt,Ut);Be.rotation.x=Math.PI/2,Be.position.y=1.16;const ze=new z(P,A);ze.rotation.x=-Math.PI/2,ze.scale.set(1.25,1.25,1),ze.position.y=.014,xe.add(De,Be,ze),c.add(xe);const ot={minX:j.x-.46,maxX:j.x+.46,minZ:j.z-.46,maxZ:j.z+.46,height:1.2,type:"barrel",active:!0};h.push(ot);const b={mesh:xe,hitMesh:De,pos:new R(j.x,.6,j.z),hp:35,exploded:!1,collider:ot};De.userData.barrel=b,d.push(b)}const _s=i==="low"?1:i==="medium"?2:3,ys=t.id==="hospital"||t.id==="subway";if((t.accentLights||[]).forEach((j,xe)=>{if(!o&&xe<_s){const De=new ms(j.color,j.intensity,j.distance,1.6);De.position.set(j.x,j.y,j.z),c.add(De),ys&&xe===0&&g.push({light:De,baseIntensity:j.intensity,timer:0})}}),s==="hold_zone"){const j=Ve.getTexture("relay_ring",1,1),xe=new z(new yt(8.2,8.2),new qe({map:j,color:2282478,transparent:!0,opacity:.92,blending:gi,depthWrite:!1}));xe.rotation.x=-Math.PI/2,xe.position.set(0,.03,-.5),c.add(xe),m={mesh:xe,pos:new R(0,0,-.5),radius:3.9,progress:0}}else if(s==="defend_crate"){const j=new z(new _e(1.6,1.35,1.6),new Te({color:959977,emissive:440020,emissiveIntensity:.6,roughness:.35,metalness:.65}));j.position.set(0,.675,-.5),j.castShadow=!0,c.add(j),f={mesh:j,pos:new R(0,0,-.5),hp:400,maxHp:400,alive:!0}}const Mi=new qe({map:Ve.getTexture("blood_decal",1,1),transparent:!0,depthWrite:!1,opacity:.58}),qn=new yt(1.8,1.8),Zn=[[-5.5,-3.5],[6.5,4.5],[-10,5.5],[9.5,-6.5],[1.5,-8.5],[-2.5,7.5]];for(let j=0;j<Zn.length;j++){const[xe,De]=Zn[j];if(Math.abs(xe)<M/2-2.2&&Math.abs(De)<_/2-2.2){const Be=new z(qn,Mi);Be.rotation.x=-Math.PI/2,Be.rotation.z=j*1.1,Be.scale.setScalar(.75+j%3*.32),Be.position.set(xe,.016,De),c.add(Be)}}const Si=M/2-2.4,ai=_/2-2.4,Ms=[new R(-Si,0,-ai),new R(Si,0,-ai),new R(-Si,0,ai),new R(Si,0,ai),new R(0,0,-ai),new R(0,0,ai),new R(-Si,0,0),new R(Si,0,0)];return e.add(c),{id:t.id,sectorCode:t.sectorCode||"S-01",name:t.name,group:c,colliders:h,bulletBlockers:u,barrels:d,destructibleCrates:p,flickerLights:g,searchlightPivot:x,extractionZone:m,supplyCrate:f,spawnPoints:Ms,width:M,depth:_,dispose(){e.remove(c)}}}}class H0{constructor(e,t,i,n){this.scene=e,this.camera=t,this.dmgLayer=i,this.hpBarLayer=n,this.quality="medium",this.dynamicScale=1,this._dummy=new xt,this._color=new We,this._vecA=new R,this._vecB=new R,this._proj=new R,this.maxParticles=240;const s=new _e(.11,.11,.11),a=new qe({color:16777215});this.particleMesh=new ia(s,a,this.maxParticles),this.particleMesh.instanceMatrix.setUsage(wr),this.particleMesh.frustumCulled=!1,this.scene.add(this.particleMesh),this.pData=[];for(let L=0;L<this.maxParticles;L++)this.pData.push({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,g:11,scale:1,life:0,maxLife:.4}),this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.particleMesh.setMatrixAt(L,this._dummy.matrix),this.particleMesh.setColorAt(L,this._color.setHex(16777215));this.pCursor=0,this.maxCasings=24;const o=new vt(.018,.018,.065,5),l=new Te({color:16096779,roughness:.3,metalness:.85});this.casingMesh=new ia(o,l,this.maxCasings),this.casingMesh.instanceMatrix.setUsage(wr),this.casingMesh.frustumCulled=!1,this.scene.add(this.casingMesh),this.cData=[];for(let L=0;L<this.maxCasings;L++)this.cData.push({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,rx:0,rz:0,life:0}),this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.casingMesh.setMatrixAt(L,this._dummy.matrix);this.cCursor=0,this.tracers=[];const c=new vt(1,1,1,5);c.rotateX(Math.PI/2);for(let L=0;L<20;L++){const v=new qe({color:16769674,transparent:!0,opacity:.9,blending:gi}),y=new z(c,v);y.visible=!1,this.scene.add(y),this.tracers.push({mesh:y,active:!1,life:0,maxLife:.08})}this.tCursor=0,this.shockwaves=[];const h=new cn(.45,.72,24);for(let L=0;L<8;L++){const v=new qe({color:16754470,transparent:!0,opacity:.9,side:Gt,blending:gi}),y=new z(h,v);y.rotation.x=-Math.PI/2,y.visible=!1,this.scene.add(y),this.shockwaves.push({mesh:y,active:!1,life:0,maxLife:.35,targetScale:6})}this.warnings=[];const u=new cn(.15,1,24);for(let L=0;L<8;L++){const v=new qe({color:15680580,transparent:!0,opacity:.5,side:Gt,depthWrite:!1}),y=new z(u,v);y.rotation.x=-Math.PI/2,y.visible=!1,this.scene.add(y),this.warnings.push({mesh:y,active:!1,life:0,maxLife:1,radius:3.5})}this.bloodPools=[];const d=new yt(1.6,1.6),p=Ve.getTexture("blood_decal",1,1);for(let L=0;L<24;L++){const v=new qe({map:p,transparent:!0,opacity:.78,depthWrite:!1}),y=new z(d,v);y.rotation.x=-Math.PI/2,y.visible=!1,this.scene.add(y),this.bloodPools.push({mesh:y,active:!1,age:0,targetScale:1})}this.bloodCursor=0,this.craters=[];const g=new yt(3.2,3.2),x=Ve.getTexture("blast_crater",1,1);for(let L=0;L<10;L++){const v=new qe({map:x,transparent:!0,opacity:.85,depthWrite:!1}),y=new z(g,v);y.rotation.x=-Math.PI/2,y.visible=!1,this.scene.add(y),this.craters.push({mesh:y,active:!1})}this.craterCursor=0,this.bulletHoles=[];const m=new yt(.18,.18),f=Ve.getTexture("bullet_hole",1,1);for(let L=0;L<28;L++){const v=new qe({map:f,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),y=new z(m,v);y.visible=!1,this.scene.add(y),this.bulletHoles.push({mesh:y,active:!1})}this.holeCursor=0,this.smokeWisps=[];const M=new gt(.08,6,5);for(let L=0;L<12;L++){const v=new qe({color:13358561,transparent:!0,opacity:.35,depthWrite:!1}),y=new z(M,v);y.visible=!1,this.scene.add(y),this.smokeWisps.push({mesh:y,active:!1,life:0,maxLife:.55,vx:0,vy:0,vz:0})}this.smokeCursor=0,this.maxMotes=70;const _=new _e(.06,.06,.06),w=new qe({color:16777215,transparent:!0,opacity:.52,blending:gi,depthWrite:!1});this.moteMesh=new ia(_,w,this.maxMotes),this.moteMesh.instanceMatrix.setUsage(wr),this.moteMesh.frustumCulled=!1,this.scene.add(this.moteMesh),this.moteBounds={w:28,d:28},this.moteRiseSpeed=.25,this.motes=[];for(let L=0;L<this.maxMotes;L++)this.motes.push({x:(Math.random()-.5)*26,y:.3+Math.random()*4.2,z:(Math.random()-.5)*26,phase:Math.random()*Math.PI*2,speed:.4+Math.random()*.7,scale:.65+Math.random()*.9});this.arcDots=[];const E=new gt(.09,6,6),T=new qe({color:16436245,transparent:!0,opacity:.85});for(let L=0;L<14;L++){const v=new z(E,T);v.visible=!1,this.scene.add(v),this.arcDots.push(v)}this.grenadeRing=new z(new cn(.88,1,28),new qe({color:16347926,transparent:!0,opacity:.68,side:Gt,depthWrite:!1})),this.grenadeRing.rotation.x=-Math.PI/2,this.grenadeRing.visible=!1,this.scene.add(this.grenadeRing),this.slashes=[];const A=new cn(.9,2.3,16,1,-Math.PI*.38,Math.PI*.76);for(let L=0;L<2;L++){const v=new qe({color:14742270,transparent:!0,opacity:.9,side:Gt,blending:gi}),y=new z(A,v);y.rotation.x=-Math.PI/2,y.visible=!1,this.scene.add(y),this.slashes.push({mesh:y,active:!1,life:0,maxLife:.18})}const P=new ac({map:Ve.getTexture("muzzle_sprite",1,1),transparent:!0,blending:gi,depthWrite:!1});if(this.muzzleSprite=new i0(P),this.muzzleSprite.visible=!1,this.scene.add(this.muzzleSprite),this.flashLight=new ms(16758605,0,12,1.5),this.scene.add(this.flashLight),this.flashTimer=0,this.floats=[],this.dmgLayer)for(let L=0;L<32;L++){const v=document.createElement("div");v.className="dmg-num",v.style.display="none",this.dmgLayer.appendChild(v),this.floats.push({el:v,active:!1,pos:new R,life:0,maxLife:.7})}if(this.floatCursor=0,this.eliteBars=[],this.hpBarLayer)for(let L=0;L<12;L++){const v=document.createElement("div");v.className="elite-hp-bar",v.style.display="none";const y=document.createElement("div");y.className="elite-hp-fill",v.appendChild(y),this.hpBarLayer.appendChild(v),this.eliteBars.push({wrap:v,fill:y})}}setQuality(e){this.quality=e,this.moteMesh.visible=e!=="low"}setDynamicScale(e){this.dynamicScale=Math.max(.35,Math.min(1,e))}setArenaAtmosphere(e,t,i){this.moteBounds.w=t-2,this.moteBounds.d=i-2;let n=14078929;this.moteRiseSpeed=.14,e==="rooftop"?(n=16347926,this.moteRiseSpeed=.65):e==="bunker"?(n=8702998,this.moteRiseSpeed=.22):e==="hospital"?(n=12248829,this.moteRiseSpeed=.1):e==="subway"?(n=9741240,this.moteRiseSpeed=.12):(n=16639626,this.moteRiseSpeed=.15),this.moteMesh.material.color.setHex(n);for(let s=0;s<this.maxMotes;s++)this.motes[s].x=(Math.random()-.5)*this.moteBounds.w,this.motes[s].y=.3+Math.random()*4.2,this.motes[s].z=(Math.random()-.5)*this.moteBounds.d}updateGrenadePreview(e,t,i,n=5.5){let s=e.x,a=e.y,o=e.z,l=t.x,c=t.y,h=t.z;const u=.085;let d=s,p=o;for(let g=0;g<this.arcDots.length;g++){c-=14*u;const x=s+l*u,m=o+h*u;let f=!1;for(let _=0;_<i.length;_++){const w=i[_];if(!(w.active===!1||w.height<a)&&x>w.minX-.2&&x<w.maxX+.2&&m>w.minZ-.2&&m<w.maxZ+.2){f=!0,l*=-.45,h*=-.45;break}}f||(s=x,o=m),a+=c*u,a<.14&&(a=.14,c=Math.abs(c)*.35,l*=.65,h*=.65);const M=this.arcDots[g];M.position.set(s,a,o),M.visible=!0,d=s,p=o}this.grenadeRing.position.set(d,.07,p),this.grenadeRing.scale.setScalar(n),this.grenadeRing.visible=!0}hideGrenadePreview(){for(let e=0;e<this.arcDots.length;e++)this.arcDots[e].visible=!1;this.grenadeRing.visible=!1}spawnMuzzleFlash(e,t="#ffcf70",i=.58){if(this.muzzleSprite.position.copy(e),this.muzzleSprite.scale.setScalar(i*(.85+Math.random()*.35)),this.muzzleSprite.material.color.set(t),this.muzzleSprite.material.rotation=Math.random()*Math.PI*2,this.muzzleSprite.visible=!0,this.flashLight.position.copy(e),this.flashLight.color.set(t),this.flashLight.intensity=4.2,this.flashTimer=.055,this.quality!=="low"){const n=this.smokeWisps[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%this.smokeWisps.length,n.active=!0,n.life=.52,n.maxLife=.52,n.mesh.position.copy(e),n.mesh.scale.setScalar(.65),n.mesh.material.opacity=.32,n.mesh.visible=!0,n.vx=(Math.random()-.5)*.45,n.vy=.9+Math.random()*.55,n.vz=(Math.random()-.5)*.45}}spawnBulletHole(e,t){if(this.quality==="low")return;const i=this.bulletHoles[this.holeCursor];this.holeCursor=(this.holeCursor+1)%this.bulletHoles.length,i.active=!0,i.mesh.position.copy(e).addScaledVector(t,.015),this._vecA.copy(i.mesh.position).add(t),i.mesh.lookAt(this._vecA),i.mesh.rotateZ(Math.random()*Math.PI*2),i.mesh.scale.setScalar(.8+Math.random()*.45),i.mesh.visible=!0}spawnBlastCrater(e,t=5.5){const i=this.craters[this.craterCursor];this.craterCursor=(this.craterCursor+1)%this.craters.length,i.active=!0,i.mesh.position.set(e.x,.016,e.z),i.mesh.rotation.z=Math.random()*Math.PI*2,i.mesh.scale.setScalar(Math.max(.75,t*.22)),i.mesh.visible=!0}spawnWoodSplinters(e){this._spawnParticles(e,18,10576391,5.8,4.6,13.5,1.8,.65),this._spawnParticles(e,10,7421714,4.2,3.2,12,1.3,.55)}spawnFootstepDust(e){this.quality!=="low"&&this._spawnParticles(e,4,9741240,1.8,.9,4,.95,.28)}spawnTracer(e,t,i="#ffe28a",n=.022,s=.08){this._vecA.subVectors(t,e);const a=this._vecA.length();if(a<.05)return;const o=this.tracers[this.tCursor];this.tCursor=(this.tCursor+1)%this.tracers.length,o.active=!0,o.life=s,o.maxLife=s,o.mesh.visible=!0,o.mesh.material.color.set(i),o.mesh.material.opacity=.92,o.mesh.position.copy(e).addScaledVector(this._vecA,.5),o.mesh.scale.set(n,n,a),o.mesh.lookAt(t)}spawnShellCasing(e,t){if(this.quality==="low")return;const i=this.cData[this.cCursor];this.cCursor=(this.cCursor+1)%this.maxCasings,i.active=!0,i.x=e.x,i.y=e.y,i.z=e.z;const n=2+Math.random()*1.4;i.vx=t.x*n+(Math.random()-.5)*.8,i.vy=2+Math.random()*1.2,i.vz=t.z*n+(Math.random()-.5)*.8,i.rx=Math.random()*6,i.rz=Math.random()*6,i.life=1.6}spawnBloodPool(e,t=1){const i=this.bloodPools[this.bloodCursor];this.bloodCursor=(this.bloodCursor+1)%this.bloodPools.length,i.active=!0,i.age=0,i.targetScale=t*(.75+Math.random()*.45),i.mesh.position.set(e.x,.018,e.z),i.mesh.rotation.z=Math.random()*Math.PI*2,i.mesh.scale.setScalar(.15),i.mesh.visible=!0}_spawnParticles(e,t,i,n,s=2.6,a=11.5,o=1,l=.42){const c=this.quality==="low"?.45:this.quality==="high"?1.2:.9,h=Math.max(2,Math.round(t*c*this.dynamicScale));this._color.setHex(i);for(let u=0;u<h;u++){const d=this.pData[this.pCursor],p=this.pCursor;this.pCursor=(this.pCursor+1)%this.maxParticles,d.active=!0,d.x=e.x,d.y=e.y,d.z=e.z;const g=Math.random()*Math.PI*2,x=n*(.35+Math.random()*.85);d.vx=Math.cos(g)*x,d.vz=Math.sin(g)*x,d.vy=s*(.4+Math.random()*.9),d.g=a,d.scale=o*(.65+Math.random()*.7),d.life=l*(.7+Math.random()*.5),d.maxLife=l,this.particleMesh.setColorAt(p,this._color)}this.particleMesh.instanceColor&&(this.particleMesh.instanceColor.needsUpdate=!0)}spawnBloodBurst(e,t=!1,i=!1){this._spawnParticles(e,i?22:t?13:6,t?14427686:8326162,i?6.2:t?4.8:3.2,i?4.8:t?3.6:2.3,12.5,i?1.5:t?1.3:1,t?.52:.38),t&&this._spawnParticles(e,i?9:4,16638023,5.5,3.8,10,.75,.25)}spawnDustPuff(e){this._spawnParticles(e,8,9741240,2.8,1.5,4.5,1.4,.36)}spawnWallSpark(e){this._spawnParticles(e,4,16638023,3.6,2.2,11,.65,.22)}spawnAcidSplash(e){this._spawnParticles(e,10,8702998,3.8,2.6,10,1.1,.42)}spawnWarningRing(e,t,i,n=15680580){for(let s=0;s<this.warnings.length;s++){const a=this.warnings[s];if(!a.active){a.active=!0,a.life=i,a.maxLife=i,a.radius=t,a.mesh.position.set(e.x,.06,e.z),a.mesh.material.color.setHex(n),a.mesh.scale.setScalar(.2),a.mesh.visible=!0;return}}}spawnExplosion(e,t=5.5,i=16754470){this.flashLight.position.set(e.x,e.y+1.1,e.z),this.flashLight.color.setHex(i),this.flashLight.intensity=11,this.flashTimer=.22,this.spawnBlastCrater(e,t),this._spawnParticles(e,18,16739072,7.5,5.8,8.5,2.1,.5),this._spawnParticles(e,12,2565930,4.5,4.2,2,2.6,.72),this._spawnParticles(e,8,16638023,9,6.2,13,1,.4);for(let n=0;n<this.shockwaves.length;n++){const s=this.shockwaves[n];if(!s.active){s.active=!0,s.life=.36,s.maxLife=.36,s.targetScale=t*1.4,s.mesh.position.set(e.x,.14,e.z),s.mesh.material.color.setHex(i),s.mesh.visible=!0;break}}}spawnKnifeSlash(e,t){for(let i=0;i<this.slashes.length;i++){const n=this.slashes[i];if(!n.active){n.active=!0,n.life=.18,n.maxLife=.18,n.mesh.rotation.z=t+Math.PI/2,n.mesh.position.set(e.x,e.y+1.15,e.z),n.mesh.visible=!0;break}}}spawnDamageNumber(e,t,i=!1,n=""){if(this.floats.length===0)return;const s=this.floats[this.floatCursor];this.floatCursor=(this.floatCursor+1)%this.floats.length,s.active=!0,s.life=.7,s.maxLife=.7,s.pos.set(e.x+(Math.random()-.5)*.4,e.y+.25,e.z+(Math.random()-.5)*.4),s.el.className=i?"dmg-num dmg-head":"dmg-num",s.el.textContent=n||(i?`${Math.round(t)}! HS`:`${Math.round(t)}`),s.el.style.display="block"}updateEliteBars(e){const t=window.innerWidth,i=window.innerHeight;let n=0;for(let s=0;s<e.length&&n<this.eliteBars.length;s++){const a=e[s];if(a.state!=="alive"||!a.isElite||a.isBoss||a.hp>=a.maxHp||(this._proj.set(a.pos.x,2.1*a.rig.root.scale.y,a.pos.z).project(this.camera),this._proj.z>1))continue;const o=(this._proj.x*.5+.5)*t,l=(-this._proj.y*.5+.5)*i,c=this.eliteBars[n++];c.wrap.style.display="block",c.wrap.style.transform=`translate(-50%, -50%) translate(${o.toFixed(1)}px, ${l.toFixed(1)}px)`,c.fill.style.width=`${Math.max(0,Math.min(100,a.hp/a.maxHp*100)).toFixed(0)}%`,c.wrap.classList.toggle("telegraph",a.telegraphTimer>0)}for(let s=n;s<this.eliteBars.length;s++)this.eliteBars[s].wrap.style.display="none"}update(e){if(this.flashTimer>0&&(this.flashTimer-=e,this.flashTimer<=0?(this.muzzleSprite.visible=!1,this.flashLight.intensity=0):this.flashLight.intensity*=Math.pow(.05,e*8)),this.moteMesh.visible){const a=this.moteBounds.w*.5,o=this.moteBounds.d*.5;for(let l=0;l<this.maxMotes;l++){const c=this.motes[l];c.phase+=e*c.speed,c.x+=Math.sin(c.phase)*e*.32,c.z+=Math.cos(c.phase*.85)*e*.32,c.y+=this.moteRiseSpeed*e,c.y>4.6&&(c.y=.25),c.x>a&&(c.x=-a),c.x<-a&&(c.x=a),c.z>o&&(c.z=-o),c.z<-o&&(c.z=o),this._dummy.position.set(c.x,c.y,c.z),this._dummy.rotation.set(c.phase,c.phase*.5,0),this._dummy.scale.setScalar(c.scale),this._dummy.updateMatrix(),this.moteMesh.setMatrixAt(l,this._dummy.matrix)}this.moteMesh.instanceMatrix.needsUpdate=!0}for(let a=0;a<this.smokeWisps.length;a++){const o=this.smokeWisps[a];if(o.active)if(o.life-=e,o.life<=0)o.active=!1,o.mesh.visible=!1;else{const l=1-o.life/o.maxLife;o.mesh.position.x+=o.vx*e,o.mesh.position.y+=o.vy*e,o.mesh.position.z+=o.vz*e,o.mesh.scale.setScalar(.65+l*1.9),o.mesh.material.opacity=(1-l)*.3}}let t=!1;for(let a=0;a<this.maxParticles;a++){const o=this.pData[a];if(!o.active)continue;if(t=!0,o.life-=e,o.life<=0){o.active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.particleMesh.setMatrixAt(a,this._dummy.matrix);continue}o.vy-=o.g*e,o.x+=o.vx*e,o.y=Math.max(.05,o.y+o.vy*e),o.z+=o.vz*e;const l=o.scale*Math.max(.15,o.life/o.maxLife);this._dummy.position.set(o.x,o.y,o.z),this._dummy.rotation.set(0,0,0),this._dummy.scale.setScalar(l),this._dummy.updateMatrix(),this.particleMesh.setMatrixAt(a,this._dummy.matrix)}t&&(this.particleMesh.instanceMatrix.needsUpdate=!0);let i=!1;for(let a=0;a<this.maxCasings;a++){const o=this.cData[a];if(o.active){if(i=!0,o.life-=e,o.life<=0){o.active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.casingMesh.setMatrixAt(a,this._dummy.matrix);continue}o.vy-=14*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.y<.03?(o.y=.03,o.vy=Math.abs(o.vy)*.35,o.vx*=.65,o.vz*=.65):(o.rx+=e*16,o.rz+=e*12),this._dummy.position.set(o.x,o.y,o.z),this._dummy.rotation.set(o.rx,0,o.rz),this._dummy.scale.setScalar(1),this._dummy.updateMatrix(),this.casingMesh.setMatrixAt(a,this._dummy.matrix)}}i&&(this.casingMesh.instanceMatrix.needsUpdate=!0);for(let a=0;a<this.tracers.length;a++){const o=this.tracers[a];o.active&&(o.life-=e,o.life<=0?(o.active=!1,o.mesh.visible=!1):o.mesh.material.opacity=o.life/o.maxLife*.92)}for(let a=0;a<this.shockwaves.length;a++){const o=this.shockwaves[a];if(o.active)if(o.life-=e,o.life<=0)o.active=!1,o.mesh.visible=!1;else{const l=1-o.life/o.maxLife;o.mesh.scale.setScalar(.6+l*o.targetScale),o.mesh.material.opacity=(1-l)*.85}}for(let a=0;a<this.warnings.length;a++){const o=this.warnings[a];if(o.active)if(o.life-=e,o.life<=0)o.active=!1,o.mesh.visible=!1;else{const l=1-o.life/o.maxLife;o.mesh.scale.setScalar(o.radius*(.25+l*.75)),o.mesh.material.opacity=.25+l*.65}}for(let a=0;a<this.bloodPools.length;a++){const o=this.bloodPools[a];if(!o.active||o.age>=.45)continue;o.age+=e;const l=Math.min(1,o.age/.45);o.mesh.scale.setScalar(.15+l*(o.targetScale-.15))}for(let a=0;a<this.slashes.length;a++){const o=this.slashes[a];if(o.active)if(o.life-=e,o.life<=0)o.active=!1,o.mesh.visible=!1;else{const l=1-o.life/o.maxLife;o.mesh.scale.setScalar(.85+l*.45),o.mesh.material.opacity=(1-l)*.9}}const n=window.innerWidth,s=window.innerHeight;for(let a=0;a<this.floats.length;a++){const o=this.floats[a];if(o.active){if(o.life-=e,o.life<=0){o.active=!1,o.el.style.display="none";continue}if(o.pos.y+=e*1.45,this._proj.copy(o.pos).project(this.camera),this._proj.z>1)o.el.style.display="none";else{const l=(this._proj.x*.5+.5)*n,c=(-this._proj.y*.5+.5)*s;o.el.style.display="block",o.el.style.transform=`translate(-50%, -50%) translate(${l.toFixed(1)}px, ${c.toFixed(1)}px)`,o.el.style.opacity=Math.min(1,o.life/o.maxLife*1.6).toFixed(2)}}}}clear(){for(let e=0;e<this.maxParticles;e++)this.pData[e].active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.particleMesh.setMatrixAt(e,this._dummy.matrix);this.particleMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxCasings;e++)this.cData[e].active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.casingMesh.setMatrixAt(e,this._dummy.matrix);this.casingMesh.instanceMatrix.needsUpdate=!0,this.tracers.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.shockwaves.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.warnings.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.bloodPools.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.craters.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.bulletHoles.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.smokeWisps.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.slashes.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.floats.forEach(e=>{e.active=!1,e.el.style.display="none"}),this.eliteBars.forEach(e=>{e.wrap.style.display="none"}),this.hideGrenadePreview(),this.muzzleSprite.visible=!1,this.flashLight.intensity=0}}class G0{constructor(e,t){this.canvas=e,this.cb=t,this.keys=new Set,this.lookDeltaX=0,this.lookDeltaY=0,this.mouseNDCX=0,this.mouseNDCY=0,this.hasMouseAim=!1,this.manualFireHeld=!1,this.adsHeld=!1,this.adsToggle=!1,this.grenadeAiming=!1,this.sensitivity=1,this.hapticsEnabled=!0,this.enabled=!1,this.botOverride=null,this.joyTouchId=null,this.joyOriginX=0,this.joyOriginY=0,this.joyVecX=0,this.joyVecY=0,this.aimTouchId=null,this.aimLastX=0,this.aimLastY=0,this.fireTouchId=null,this.fireLastX=0,this.fireLastY=0,this._bindKeyboard(),this._bindMouse(),this._bindTouchUI()}setSensitivity(e){this.sensitivity=e}setHaptics(e){this.hapticsEnabled=!!e}setBotOverride(e){this.botOverride=e}vibrate(e){if(this.hapticsEnabled)try{typeof navigator<"u"&&navigator.vibrate&&navigator.vibrate(e)}catch{}}setEnabled(e){this.enabled=e,e||(this.keys.clear(),this.manualFireHeld=!1,this.adsHeld=!1,this.adsToggle=!1,this.grenadeAiming=!1,this.joyTouchId=null,this.aimTouchId=null,this.fireTouchId=null,this.joyVecX=0,this.joyVecY=0,this._resetJoystick(),this._syncAdsBtn())}_syncAdsBtn(){const e=document.getElementById("btn-ads");e&&e.classList.toggle("active",this.adsToggle||this.adsHeld)}_bindKeyboard(){window.addEventListener("keydown",e=>{if(!this.enabled)return;this.cb.onAnyInteract?.();const t=e.code;if(this.keys.add(t),t==="KeyR"&&this.cb.onReload?.(),(t==="KeyF"||t==="KeyV")&&this.cb.onKnife?.(),t==="KeyG"&&!e.repeat&&(this.grenadeAiming=!0),t==="KeyT"&&this.cb.onSentry?.(),t==="KeyH"&&this.cb.onMedkit?.(),(t==="Space"||t==="ShiftLeft")&&this.cb.onRoll?.(),(t==="KeyQ"||t==="KeyE")&&this.cb.onSwitchWeapon?.(t==="KeyE"?1:-1),t.startsWith("Digit")){const i=parseInt(t.replace("Digit",""),10)-1;i>=0&&i<6&&this.cb.onSelectWeaponIndex?.(i)}t==="Escape"&&this.cb.onPause?.()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code),e.code==="KeyG"&&this.grenadeAiming&&(this.grenadeAiming=!1,this.enabled&&this.cb.onGrenade?.())})}_bindMouse(){this.canvas.addEventListener("mousedown",e=>{this.enabled&&(this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),e.button===0?this.manualFireHeld=!0:e.button===2&&(this.adsHeld=!0,this._syncAdsBtn()))}),window.addEventListener("mouseup",e=>{e.button===0&&(this.manualFireHeld=!1),e.button===2&&(this.adsHeld=!1,this._syncAdsBtn())}),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.enabled&&(this.hasMouseAim=!0,this.mouseNDCX=e.clientX/Math.max(1,window.innerWidth)*2-1,this.mouseNDCY=-(e.clientY/Math.max(1,window.innerHeight))*2+1)})}_bindTouchUI(){const e=document.getElementById("touch-joy-zone");this.joyEl=document.getElementById("touch-joystick"),this.joyKnob=document.getElementById("joy-knob");const t=document.getElementById("touch-aim-zone"),i=document.getElementById("btn-fire"),n=document.getElementById("btn-grenade"),s=46;if(e&&this.joyEl){e.addEventListener("touchstart",l=>{if(!this.enabled||(l.preventDefault(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),this.joyTouchId!==null))return;const c=l.changedTouches[0];this.joyTouchId=c.identifier,this.joyOriginX=Math.max(70,Math.min(window.innerWidth*.38,c.clientX)),this.joyOriginY=Math.max(95,Math.min(window.innerHeight-70,c.clientY)),this.joyEl.style.left=`${this.joyOriginX-59}px`,this.joyEl.style.top=`${this.joyOriginY-59}px`,this.joyEl.style.bottom="auto",this.joyEl.classList.add("active"),this._updateJoy(c.clientX,c.clientY,s)},{passive:!1}),e.addEventListener("touchmove",l=>{if(this.enabled){l.preventDefault();for(const c of l.changedTouches)c.identifier===this.joyTouchId&&this._updateJoy(c.clientX,c.clientY,s)}},{passive:!1});const o=l=>{for(const c of l.changedTouches)c.identifier===this.joyTouchId&&(this.joyTouchId=null,this.joyVecX=0,this.joyVecY=0,this._resetJoystick())};e.addEventListener("touchend",o),e.addEventListener("touchcancel",o)}if(t){t.addEventListener("touchstart",l=>{if(this.enabled&&(l.preventDefault(),this.hasMouseAim=!1,this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),this.aimTouchId===null)){const c=l.changedTouches[0];this.aimTouchId=c.identifier,this.aimLastX=c.clientX,this.aimLastY=c.clientY}},{passive:!1}),t.addEventListener("touchmove",l=>{if(this.enabled){l.preventDefault();for(const c of l.changedTouches)if(c.identifier===this.aimTouchId){const h=c.clientX-this.aimLastX,u=c.clientY-this.aimLastY;this.aimLastX=c.clientX,this.aimLastY=c.clientY;const d=this.adsToggle||this.adsHeld?.65:1,p=.0056*this.sensitivity*d;this.lookDeltaX+=h*p,this.lookDeltaY+=u*p}}},{passive:!1});const o=l=>{for(const c of l.changedTouches)c.identifier===this.aimTouchId&&(this.aimTouchId=null)};t.addEventListener("touchend",o),t.addEventListener("touchcancel",o)}if(i){i.addEventListener("touchstart",l=>{if(!this.enabled)return;l.preventDefault(),l.stopPropagation(),this.hasMouseAim=!1,this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.();const c=l.changedTouches[0];this.fireTouchId=c.identifier,this.fireLastX=c.clientX,this.fireLastY=c.clientY,this.manualFireHeld=!0,i.classList.add("firing")},{passive:!1}),i.addEventListener("touchmove",l=>{if(this.enabled){l.preventDefault(),l.stopPropagation();for(const c of l.changedTouches)if(c.identifier===this.fireTouchId){const h=c.clientX-this.fireLastX,u=c.clientY-this.fireLastY;this.fireLastX=c.clientX,this.fireLastY=c.clientY;const d=this.adsToggle||this.adsHeld?.65:1,p=.0052*this.sensitivity*d;this.lookDeltaX+=h*p,this.lookDeltaY+=u*p}}},{passive:!1});const o=l=>{for(const c of l.changedTouches)c.identifier===this.fireTouchId&&(this.fireTouchId=null,this.manualFireHeld=!1,i.classList.remove("firing"))};i.addEventListener("touchend",o),i.addEventListener("touchcancel",o),i.addEventListener("mousedown",l=>{l.stopPropagation(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),this.manualFireHeld=!0}),i.addEventListener("mouseup",()=>{this.manualFireHeld=!1}),i.addEventListener("mouseleave",()=>{this.manualFireHeld=!1})}if(n){const o=c=>{this.enabled&&(c.preventDefault(),c.stopPropagation(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),this.grenadeAiming=!0,n.classList.add("active"))},l=c=>{this.grenadeAiming&&(c.preventDefault(),c.stopPropagation(),this.grenadeAiming=!1,n.classList.remove("active"),this.enabled&&this.cb.onGrenade?.())};n.addEventListener("touchstart",o,{passive:!1}),n.addEventListener("touchend",l,{passive:!1}),n.addEventListener("touchcancel",()=>{this.grenadeAiming=!1,n.classList.remove("active")}),n.addEventListener("mousedown",o),n.addEventListener("mouseup",l)}const a=(o,l)=>{const c=document.getElementById(o);c&&(c.addEventListener("touchstart",h=>{h.preventDefault(),h.stopPropagation(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),l()},{passive:!1}),c.addEventListener("click",h=>{h.stopPropagation(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),l()}))};a("btn-reload",()=>this.cb.onReload?.()),a("btn-knife",()=>this.cb.onKnife?.()),a("btn-roll",()=>this.cb.onRoll?.()),a("btn-ads",()=>{this.adsToggle=!this.adsToggle,this._syncAdsBtn()}),a("btn-sentry",()=>this.cb.onSentry?.()),a("btn-medkit",()=>this.cb.onMedkit?.())}_updateJoy(e,t,i){let n=e-this.joyOriginX,s=t-this.joyOriginY;const a=Math.hypot(n,s);a>i&&(n=n/a*i,s=s/a*i),this.joyVecX=n/i,this.joyVecY=s/i,this.joyKnob&&(this.joyKnob.style.transform=`translate(${n.toFixed(1)}px, ${s.toFixed(1)}px)`)}_resetJoystick(){this.joyKnob&&(this.joyKnob.style.transform="translate(0px, 0px)"),this.joyEl&&(this.joyEl.classList.remove("active"),this.joyEl.style.left="",this.joyEl.style.top="",this.joyEl.style.bottom="")}sample(){if(this.botOverride)return{moveX:this.botOverride.moveX||0,moveZ:this.botOverride.moveZ||0,lookDeltaX:this.botOverride.lookDeltaX||0,lookDeltaY:0,hasMouseAim:!1,mouseNDCX:0,mouseNDCY:0,manualFire:!!this.botOverride.manualFire,isADS:!!this.botOverride.isADS,grenadeAiming:!!this.botOverride.grenadeAiming};let e=0,t=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1);let i=e+this.joyVecX,n=t+this.joyVecY;const s=Math.hypot(i,n);s>1&&(i/=s,n/=s);const a=this.lookDeltaX,o=this.lookDeltaY;return this.lookDeltaX=0,this.lookDeltaY=0,{moveX:i,moveZ:n,lookDeltaX:a,lookDeltaY:o,hasMouseAim:this.hasMouseAim,mouseNDCX:this.mouseNDCX,mouseNDCY:this.mouseNDCY,manualFire:this.manualFireHeld,isADS:this.adsHeld||this.adsToggle,grenadeAiming:this.grenadeAiming}}}class V0{constructor(e,t,i,n=1){this.cellSize=n,this.halfW=e/2,this.halfD=t/2,this.cols=Math.ceil(e/n),this.rows=Math.ceil(t/n);const s=this.cols*this.rows;this.blocked=new Uint8Array(s),this.dist=new Int16Array(s),this.flowX=new Float32Array(s),this.flowZ=new Float32Array(s),this.queue=new Int32Array(s),this.lastTargetCell=-1,this._bakeObstacles(i)}rebake(e){this._bakeObstacles(e),this.lastTargetCell=-1}_bakeObstacles(e){for(let i=0;i<this.rows;i++){const n=-this.halfD+(i+.5)*this.cellSize;for(let s=0;s<this.cols;s++){const a=-this.halfW+(s+.5)*this.cellSize;let o=0;for(let l=0;l<e.length;l++){const c=e[l];if(!(c.type==="barrel"||c.active===!1)&&a>=c.minX-.42&&a<=c.maxX+.42&&n>=c.minZ-.42&&n<=c.maxZ+.42){o=1;break}}this.blocked[i*this.cols+s]=o}}}worldToCell(e,t){const i=Math.max(0,Math.min(this.cols-1,Math.floor((e+this.halfW)/this.cellSize)));return Math.max(0,Math.min(this.rows-1,Math.floor((t+this.halfD)/this.cellSize)))*this.cols+i}updateTarget(e,t){let i=this.worldToCell(e,t);if(i===this.lastTargetCell)return;if(this.blocked[i]){const l=i%this.cols,c=i/this.cols|0,h=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];for(const[u,d]of h){const p=l+u,g=c+d;if(p>=0&&p<this.cols&&g>=0&&g<this.rows){const x=g*this.cols+p;if(!this.blocked[x]){i=x;break}}}}this.lastTargetCell=i,this.dist.fill(-1);let n=0,s=0;this.dist[i]=0,this.queue[s++]=i;const a=this.cols,o=this.rows;for(;n<s;){const l=this.queue[n++],c=this.dist[l]+1,h=l%a,u=l/a|0;if(h>0){const d=l-1;!this.blocked[d]&&this.dist[d]===-1&&(this.dist[d]=c,this.queue[s++]=d)}if(h+1<a){const d=l+1;!this.blocked[d]&&this.dist[d]===-1&&(this.dist[d]=c,this.queue[s++]=d)}if(u>0){const d=l-a;!this.blocked[d]&&this.dist[d]===-1&&(this.dist[d]=c,this.queue[s++]=d)}if(u+1<o){const d=l+a;!this.blocked[d]&&this.dist[d]===-1&&(this.dist[d]=c,this.queue[s++]=d)}}for(let l=0;l<o;l++)for(let c=0;c<a;c++){const h=l*a+c,u=this.dist[h];if(u<=0){this.flowX[h]=0,this.flowZ[h]=0;continue}let d=u,p=0,g=0;for(let m=-1;m<=1;m++){const f=l+m;if(!(f<0||f>=o))for(let M=-1;M<=1;M++){if(M===0&&m===0)continue;const _=c+M;if(_<0||_>=a||M!==0&&m!==0&&(this.blocked[l*a+_]||this.blocked[f*a+c]))continue;const w=this.dist[f*a+_];w>=0&&w<d&&(d=w,p=M,g=m)}}const x=Math.hypot(p,g);x>0?(this.flowX[h]=p/x,this.flowZ[h]=g/x):(this.flowX[h]=0,this.flowZ[h]=0)}}getDirection(e,t,i){const n=this.worldToCell(e,t),s=this.flowX[n],a=this.flowZ[n];return s!==0||a!==0?(i.set(s,0,a),!0):!1}}class W0{constructor(e){this.game=e,this.enabled=!1,this.resetStats()}resetStats(){this.simTime=0,this.frames=0,this.levelsCleared=0,this.bossesDefeated=0,this.objectivesCompleted=0,this.shopPurchases=0,this.perksDrafted=0,this.rollsPerformed=0,this.grenadesThrown=0,this.sentriesPlaced=0,this.medkitsUsed=0,this.deaths=0,this.stuckEvents=0,this.errors=[],this.warnings=[],this._lastCheckPos={x:0,z:0},this._stuckTimer=0,this._unstuckTimer=0,this._unstuckDir={x:1,z:0},this._strafeSign=1,this._strafeTimer=2,this._grenadeCooldown=2,this._sentryCooldown=3,this._shopDelay=0,this._perkDelay=0}setEnabled(e){this.enabled=!!e,!this.enabled&&this.game?.input&&this.game.input.setBotOverride(null)}logError(e){this.errors.length<200&&this.errors.push(`[t=${this.simTime.toFixed(2)}s L${this.game.levelConfig?.level||this.game.save.level}] ${e}`)}logWarning(e){this.warnings.length<200&&this.warnings.push(`[t=${this.simTime.toFixed(2)}s L${this.game.levelConfig?.level||this.game.save.level}] ${e}`)}update(e){if(!this.enabled)return;this.simTime+=e,this.frames++;const t=this.game;if(t.mode==="perk"){this._perkDelay+=e,this._perkDelay>=.05&&(this._perkDelay=0,this._handlePerkDraft());return}if(t.mode==="shop"){this._shopDelay+=e,this._shopDelay>=.05&&(this._shopDelay=0,this._handleShop());return}if(t.mode!=="playing"){t.input.setBotOverride(null);return}this._auditInvariants(e),this._ensureBestWeaponEquipped();const i=this._pickTarget();let n=0,s=0;this._strafeTimer-=e,this._strafeTimer<=0&&(this._strafeSign=-this._strafeSign,this._strafeTimer=1.6+Math.random()*1.4);const a=t.playerPos,o=t.arena?.extractionZone,l=t.arena?.supplyCrate;let c=null;if(t.playerHp<t.playerMaxHp*.75&&t.pickups.length>0){for(const m of t.pickups)if(m.type==="medkit"&&m.pos.distanceTo(a)<7){c=m.pos;break}}if(this._unstuckTimer>0)this._unstuckTimer-=e,n=this._unstuckDir.x,s=this._unstuckDir.z;else if(c){const m=c.x-a.x,f=c.z-a.z,M=Math.hypot(m,f)||1;n=m/M,s=f/M}else if(o&&o.progress<100){const m=o.pos.x-a.x,f=o.pos.z-a.z,M=Math.hypot(m,f);if(M>o.radius*.65)n=m/(M||1),s=f/(M||1);else if(i){const _=a.x-i.pos.x,w=a.z-i.pos.z,E=Math.hypot(_,w)||1;n=_/E*.6+m/(M||1)*.4,s=w/E*.6+f/(M||1)*.4}}else if(l&&l.alive&&i&&i.pos.distanceTo(l.pos)<5.5){const m=l.pos.x-a.x,f=l.pos.z-a.z,M=Math.hypot(m,f)||1;if(M>4.5)n=m/M,s=f/M;else{const _=-(f/M)*this._strafeSign,w=m/M*this._strafeSign;n=_*.85,s=w*.85}}else if(i){const m=i.pos.x-a.x,f=i.pos.z-a.z,M=Math.hypot(m,f)||1,_=m/M,w=f/M,E=-w*this._strafeSign,T=_*this._strafeSign,A=i.isBoss?8.5:i.typeId==="exploder"?7.5:6;if(M<A*.72?(n=-_*.8+E*.45,s=-w*.8+T*.45):M>A*1.45?(n=_*.75+E*.35,s=w*.75+T*.35):(n=E*.85,s=T*.85),t.arena){const P=t.arena.width*.38,L=t.arena.depth*.38;Math.abs(a.x)>P&&(n-=Math.sign(a.x)*.7),Math.abs(a.z)>L&&(s-=Math.sign(a.z)*.7)}}const h=Math.hypot(n,s);h>.01&&(n/=h,s/=h);let u=t.playerYaw,d=!1;if(i){const m=i.pos.x-a.x,f=i.pos.z-a.z,M=Math.hypot(m,f);u=Math.atan2(-m,-f);const _=t._v1.set(i.pos.x,i.isCrawler?.45:1.15,i.pos.z),w=t._hasLineOfSight(a.x,1.15,a.z,_.x,_.y,_.z,M);let E=u-t.playerYaw;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;if(w&&Math.abs(E)<.22&&M<t.getWeaponStats(t.save.equippedWeapon).range&&(d=!0),M<2.2&&t.rollCooldown<=0&&t.rollTimer<=0&&(t.performRoll(),this.rollsPerformed++),M<1.9&&t.meleeCooldown<=0&&t.isReloading&&t.performKnife(),this._grenadeCooldown=Math.max(0,this._grenadeCooldown-e),this._grenadeCooldown<=0&&t.save.grenades>0&&M>4.5&&M<12){let T=0;for(const A of t.zombies)A.state==="alive"&&A.pos.distanceTo(i.pos)<4&&T++;(T>=3||i.isBoss)&&(t.playerYaw=u,t.throwGrenade(),this.grenadesThrown++,this._grenadeCooldown=5)}}this._sentryCooldown=Math.max(0,this._sentryCooldown-e),this._sentryCooldown<=0&&t.save.sentries>0&&t.zombies.some(m=>m.state==="alive")&&(t.placeSentry(),this.sentriesPlaced++,this._sentryCooldown=8),t.playerHp<t.playerMaxHp*.5&&t.save.medkits>0&&(t.useMedkit(),this.medkitsUsed++);let p=u-t.playerYaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;const g=e*11,x=Math.max(-g,Math.min(g,p));t.input.setBotOverride({moveX:n,moveZ:s,lookDeltaX:-x,lookDeltaY:0,manualFire:d,isADS:!!(i&&(i.isBoss||i.typeId==="brute")),grenadeAiming:!1,hasMouseAim:!1,mouseNDCX:0,mouseNDCY:0})}_ensureBestWeaponEquipped(){const e=this.game,t=["railgun","lmg","rifle","shotgun","smg","pistol"];for(const i of t){if(!e.save.unlockedWeapons.includes(i))continue;const n=e.ammoState[i];if(e.getWeaponDef(i).infiniteReserve||n&&(n.mag>0||n.reserve>0)){e.save.equippedWeapon!==i&&e.equipWeapon(i);return}}}_pickTarget(){const e=this.game,t=e.playerPos;let i=null,n=1/0,s=null,a=1/0;for(let o=0;o<e.zombies.length;o++){const l=e.zombies[o];if(l.state!=="alive")continue;const c=t.distanceTo(l.pos);if(c<a&&(a=c,s=l),e._hasLineOfSight(t.x,1.15,t.z,l.pos.x,l.isCrawler?.45:1.15,l.pos.z,c)){const u=c-(l.typeId==="exploder"&&c<9?2.5:0)-(l.isBoss?1.5:0);u<n&&(n=u,i=l)}}return i||s}_handlePerkDraft(){const e=this.game,i=(e._lastOfferedPerks||[])[0]?.id||"heavy_frame";e.selectPerk(i),this.perksDrafted++}_handleShop(){const e=this.game,t=e.save,i=["smg","shotgun","rifle","lmg","railgun"];for(const g of i)if(!t.unlockedWeapons.includes(g)){const x=Dt.weapons.find(f=>f.id===g),m=x?.price??x?.cost;if(x&&Number.isFinite(m)&&e.spendMoney(m)){t.unlockedWeapons.push(g);const f=e.getWeaponStats(g);e.ammoState[g]={mag:f.magSize,reserve:e.getReserveCapacity(x.reserveAmmo)},e.equipWeapon(g),this.shopPurchases++;break}}const n=t.equippedWeapon,s=Dt.weapons.find(g=>g.id===n),a=t.weaponUpgrades[n];if(s&&a){const g=s.firepowerCosts[a.firepower],x=s.handlingCosts[a.handling];g!==void 0&&e.spendMoney(g)?(a.firepower++,this.shopPurchases++):x!==void 0&&e.spendMoney(x)?(a.handling++,this.shopPurchases++):s.specialMod&&!a.mod&&e.spendMoney(s.specialMod.cost)&&(a.mod=!0,this.shopPurchases++)}const o=Tt.armorTiers[t.armorLevel+1];o&&e.spendMoney(o.price)&&(t.armorLevel++,e.playerMaxArmor=o.maxArmor,e.playerArmor=o.maxArmor,this.shopPurchases++);for(const g of Tt.characterUpgrades||[]){const x=t.characterUpgrades?.[g.id]||0,m=g.prices[x];if(m!==void 0&&e.spendMoney(m)){t.characterUpgrades[g.id]=x+1,e.playerMaxHp=e.getPlayerMaxHp(),this.shopPurchases++;break}}const l=(g,x)=>{const m=Tt.items.find(f=>f.id===g);m&&t[x]<Math.min(2,m.maxCarry)&&e.spendMoney(m.price)&&(t[x]++,this.shopPurchases++)};l("medkit","medkits"),l("grenade","grenades"),l("sentry","sentries");const h=Tt.items.find(g=>g.id==="armor_repair")?.price??Tt.armorRefillPrice??85;e.playerMaxArmor>0&&e.playerArmor<e.playerMaxArmor*.65&&e.spendMoney(h)&&(e.playerArmor=e.playerMaxArmor,this.shopPurchases++);const u=e.getWeaponStats(n),d=e.ammoState[n],p=Tt.items.find(g=>g.id==="ammo_pack");d&&!u.infiniteReserve&&d.reserve<u.magSize*2&&p&&e.spendMoney(p.price)&&(e.refillAllAmmo(),this.shopPurchases++),this._ensureBestWeaponEquipped(),e.deployNextFromShop()}_auditInvariants(e){const t=this.game,i=t.playerPos;if((!Number.isFinite(i.x)||!Number.isFinite(i.y)||!Number.isFinite(i.z))&&this.logError(`Player position became NaN/Infinity: (${i.x}, ${i.y}, ${i.z})`),(!Number.isFinite(t.playerHp)||t.playerHp<0||t.playerHp>t.playerMaxHp+.01)&&this.logError(`Invalid playerHp: ${t.playerHp} / ${t.playerMaxHp}`),(!Number.isFinite(t.playerArmor)||t.playerArmor<0||t.playerArmor>t.playerMaxArmor+.01)&&this.logError(`Invalid playerArmor: ${t.playerArmor} / ${t.playerMaxArmor}`),(!Number.isFinite(t.save.money)||t.save.money<0)&&this.logError(`Invalid money: ${t.save.money}`),(t.save.grenades<0||t.save.medkits<0||t.save.sentries<0)&&this.logError(`Negative consumable count: G=${t.save.grenades} M=${t.save.medkits} S=${t.save.sentries}`),t.arena){const s=t.arena.width/2+.5,a=t.arena.depth/2+.5;(Math.abs(i.x)>s||Math.abs(i.z)>a)&&this.logError(`Player out of arena bounds: (${i.x.toFixed(2)}, ${i.z.toFixed(2)}) vs (${s}, ${a})`)}for(let s=0;s<t.zombies.length;s++){const a=t.zombies[s];(!Number.isFinite(a.pos.x)||!Number.isFinite(a.pos.z)||!Number.isFinite(a.hp))&&this.logError(`Zombie ${a.typeId} has NaN state`)}const n=t.arena?.extractionZone&&t.arena.extractionZone.progress<100&&i.distanceTo(t.arena.extractionZone.pos)<=t.arena.extractionZone.radius;if(this._stuckTimer+=e,this._stuckTimer>=2.2){if(Math.hypot(i.x-this._lastCheckPos.x,i.z-this._lastCheckPos.z)<.25&&!n&&t.zombies.some(a=>a.state==="alive")){this.stuckEvents++,this._unstuckTimer=.85;const a=Math.random()*Math.PI*2;this._unstuckDir={x:Math.cos(a),z:Math.sin(a)}}this._lastCheckPos.x=i.x,this._lastCheckPos.z=i.z,this._stuckTimer=0}}}const El={off:{coneAngle:0,pullRate:0,maxRange:0,autoFireTol:.042},low:{coneAngle:.075,pullRate:2.2,maxRange:14,autoFireTol:.055},medium:{coneAngle:.115,pullRate:3.6,maxRange:17,autoFireTol:.075},high:{coneAngle:.165,pullRate:5.2,maxRange:20,autoFireTol:.095}};class X0{constructor(e,t,i={}){this.canvas=e,this.ui=t,this.headless=!!i.headless,this.save=tt.load(),this.audio=new L0,this.audio.setVolume(this.save.settings.volume),this.renderer=new Qm({canvas:e,antialias:this.save.settings.graphicsQuality!=="low",powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=ni,this.renderer.toneMapping=Pl,this.renderer.toneMappingExposure=1.12,this.scene=new e0,this.camera=new Wt(46,window.innerWidth/window.innerHeight,.4,120),this.cameraRig=new D0(this.camera);const n=document.getElementById("damage-numbers-layer"),s=document.getElementById("elite-hp-layer");this.vfx=new H0(this.scene,this.camera,n,s),this.raycaster=new w0,this.aimPlane=new zi(new R(0,1,0),-1.15),this._v1=new R,this._v2=new R,this._v3=new R,this._v4=new R,this._flowDir=new R,this._normalMat=new Oe,this._aimPoint=new R(0,1.15,0),this._aimScreenX=window.innerWidth*.5,this._aimScreenY=window.innerHeight*.45,this._aimDist=10;const a=new vt(.008,.008,1,4);a.rotateX(Math.PI/2),this.laserMat=new qe({color:2282478,transparent:!0,opacity:.42,blending:gi}),this.laserBeam=new z(a,this.laserMat),this.laserBeam.visible=!1,this.laserDot=new z(new gt(.055,6,6),new qe({color:6809849})),this.laserDot.visible=!1,this.scene.add(this.laserBeam,this.laserDot),this.flashlight=new M0(14678271,0,26,Math.PI*.25,.45,1.4),this.flashlightTarget=new xt,this.scene.add(this.flashlight,this.flashlightTarget),this.flashlight.target=this.flashlightTarget,this.baseDpr=1,this.autoScaleFactor=1,this.frameTimeAccum=0,this.frameSamples=0,this.currentFps=60,this.lastRenderTime=performance.now(),this.applyGraphicsQuality(this.save.settings.graphicsQuality),this.mode="title",this.gameMode="campaign",this.endlessWave=1,this.endlessScore=0,this.arena=null,this._arenaToken=0,this.pathfinder=null,this.previewGroup=null,this.previewRig=null,this.previewCameraMode="title",this.waveStartMoney=Kt(this.save.money,150),this.playerPos=new R(0,0,4),this.playerVelX=0,this.playerVelZ=0,this.spineTwist=0,this.scuffCooldown=0,this.playerYaw=0,this.playerPitch=0,this.playerRadius=.44,this.playerWalkPhase=0,this.playerRig=null,this.playerHp=this.save.hp||100,this.playerMaxHp=this.getPlayerMaxHp(),this.playerArmor=this.save.armor||0,this.playerMaxArmor=this.getArmorMax(this.save.armorLevel),this.rollTimer=0,this.rollDuration=.36,this.rollCooldown=0,this.rollDir=new R,this.invulnTimer=0,this.ammoState={},this.fireCooldown=0,this.isReloading=!1,this.reloadTimer=0,this.reloadDuration=1.2,this.recoilAmount=0,this.lmgHeat=0,this.swapTimer=0,this.swapDuration=.24,this.pumpTimer=0,this.pumpDuration=.34,this.meleeCooldown=0,this.meleeTimer=0,this.meleeDuration=.28,this.crosshairSpread=0,this.autoFireDwell=0,this.aimTargetZombie=null,this.aimTargetBarrel=null,this.hitStopTimer=0,this.slowMoTimer=0,this.comboCount=0,this.comboTimer=0,this.zombies=[],this.sentries=[],this.grenades=[],this.projectiles=[],this.pickups=[],this.pendingBossEffects=[],this.pendingBarrelExplosions=[],this.levelConfig=null,this.zombiesToSpawn=[],this.spawnTimer=0,this.killsThisLevel=0,this.totalLevelZombies=0,this.bossEntity=null,this.levelClearTimer=0,this.pendingClearBonus=0,this._lastOfferedPerks=[],this.input=new G0(e,{onAudioUnlock:()=>this.audio.unlock(),onAnyInteract:()=>this.cameraRig.skipFlyIn(),onReload:()=>this.startReload(),onKnife:()=>this.performKnife(),onRoll:()=>this.performRoll(),onGrenade:()=>this.throwGrenade(),onSentry:()=>this.placeSentry(),onMedkit:()=>this.useMedkit(),onSwitchWeapon:o=>this.cycleWeapon(o),onSelectWeaponIndex:o=>this.selectWeaponByIndex(o),onPause:()=>{this.mode==="playing"?this.pauseGame():this.mode==="paused"&&this.resumeGame()}}),this.input.setSensitivity(this.save.settings.sensitivity),this.input.setHaptics(this.save.settings.haptics),this.bot=new W0(this),this._initAmmoState(),this._buildTitlePreview(),window.addEventListener("resize",()=>this._onResize()),this.lastTime=performance.now(),this.headless||this._loop(this.lastTime)}togglePlaytestBot(e=null){const t=e!==null?!!e:!this.bot.enabled;this.bot.setEnabled(t),this.ui.updateBotBadge?.(t),t&&this.mode==="title"&&this.startLevel(this.save.level)}stepSimulation(e=1/60){this.bot.enabled&&this.bot.update(e),this.mode==="playing"&&this._updatePlaying(e,e)}getPerkCount(e){return this.save.perks?.[e]||0}getCharacterUpgradeLevel(e){return this.save.characterUpgrades?.[e]||0}addMoney(e){const t=Number(e);return!Number.isFinite(t)||t<=0?this.save.money:(this.save.money=Kt(this.save.money,0)+Math.floor(t),this.save.money)}spendMoney(e){const t=Number(e);if(!Number.isFinite(t)||t<0)return!1;const i=Kt(this.save.money,0);return i<t?!1:(this.save.money=Math.max(0,Math.floor(i-t)),!0)}getPlayerMaxHp(){return 100+this.getPerkCount("heavy_frame")*25+this.getCharacterUpgradeLevel("vitality")*20}getReserveCapacity(e){const t=this.getCharacterUpgradeLevel("tactical_rig");return Math.round(e*(1+t*.2))}getWeaponDef(e){return Dt.weapons.find(t=>t.id===e)||Dt.weapons[0]}getWeaponStats(e){const t=this.getWeaponDef(e),i=this.save.weaponUpgrades[e]||{firepower:0,handling:0,mod:!1},n=Dt.upgradeMultipliers,s=this.getPerkCount("quick_hands"),a=i.mod?t.specialMod?.effect:null;let o=Math.round(t.damage*(1+i.firepower*n.damagePerFirepower)),l=Math.round(t.magSize*(1+i.handling*n.magPerHandling)),c=t.fireRate,h=t.headshotMultiplier,u=Math.max(.002,t.spread*(1-i.handling*n.spreadReductionPerHandling));const d=this.getCharacterUpgradeLevel("tactical_rig");let p=Math.max(.22,t.reloadTime*(1-i.handling*n.reloadReductionPerHandling)*Math.pow(.78,s)*Math.pow(.9,d));return a==="hollow_point"&&(h+=.9),a==="extended_drum"&&(l+=18,c*=1.2),a==="incendiary_drum"&&(l+=30),{...t,firepowerLevel:i.firepower,handlingLevel:i.handling,hasMod:!!i.mod,modEffect:a,damage:o,magSize:l,fireRate:c,headshotMultiplier:h,spread:u,reloadTime:p}}getArmorMax(e){return(Tt.armorTiers[e]||Tt.armorTiers[0]).maxArmor}_initAmmoState(){for(const e of Dt.weapons){const t=this.getWeaponStats(e.id);this.ammoState[e.id]={mag:t.magSize,reserve:this.getReserveCapacity(e.reserveAmmo)}}}refillAllAmmo(){for(const e of Dt.weapons){const t=this.getWeaponStats(e.id);this.ammoState[e.id]={mag:t.magSize,reserve:this.getReserveCapacity(e.reserveAmmo)}}}applyGraphicsQuality(e){this.save.settings.graphicsQuality=e;const t=window.devicePixelRatio||1;this.baseDpr=e==="low"?1:Math.min(e==="medium"?1.4:1.85,t),this.autoScaleFactor=1,this.renderer.setPixelRatio(this.baseDpr),this.renderer.shadowMap.enabled=e!=="low",this.renderer.shadowMap.type=e==="high"?Cl:eh,this.vfx.setQuality(e),this.vfx.setDynamicScale(1)}_onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.previewGroup&&this._applyPreviewCameraFraming(this.previewCameraMode)}_buildTitlePreview(e="title"){this._clearWorld(),this.audio.stopAmbient(),this.scene.background=new We("#0c1722"),this.scene.fog=new xr("#0c1722",7,24),this.flashlight.intensity=0,this.laserBeam.visible=!1,this.laserDot.visible=!1,this.previewGroup=new it;const t=new uc("#9ad8eb","#182534",1.45),i=new Ka("#f4fbff",2.1);i.position.set(2.8,5.2,4.6);const n=new Ka("#38bdf8",.95);n.position.set(-3.2,2.8,2.4);const s=new ms("#2dd4bf",4.2,14);s.position.set(-1.8,2.6,-2.4);const a=new ms("#e0f2fe",2.2,10);a.position.set(0,3.8,.8);const o=new z(new yt(18,18),new Te({map:Ve.getTexture("concourse_tile",4,4),roughness:.72,metalness:.25}));o.rotation.x=-Math.PI/2,o.position.y=-.24;const l=new z(new vt(1.45,1.7,.24,24),new Te({color:1912123,roughness:.45,metalness:.68}));l.position.y=-.12;const c=new z(new Wi(1.46,.032,8,36),new qe({color:3003583}));c.rotation.x=Math.PI/2,c.position.y=.005;const h=new z(new yt(14,5.4),new Te({map:Ve.getTexture("sci_wall_teal",3,1),roughness:.68,metalness:.3}));h.position.set(0,2.4,-3.6);const u=new z(new _e(7.2,.1,.08),new qe({color:3718648}));u.position.set(0,3.2,-3.52);const d=new z(new yt(2.2,1.05),new qe({map:Ve.getTexture("wall_terminal",1,1)}));d.position.set(-2.3,1.75,-3.52);const p=this.save.equippedWeapon||"pistol";this.previewRig=on.createSurvivor(this.save.customization,ii),this.previewRig.setWeapon(p,this.save.weaponUpgrades[p],this.save.customization.gunSkin),this.previewGroup.add(t,i,n,s,a,o,l,c,h,u,d,this.previewRig.root),this.scene.add(this.previewGroup),this.setPreviewCameraMode(e)}setPreviewCameraMode(e="title"){this.previewCameraMode=e,this.previewGroup&&this._applyPreviewCameraFraming(e)}_applyPreviewCameraFraming(e){const i=window.innerWidth/Math.max(1,window.innerHeight)<1;e==="customize"||e==="shop"?i?(this.camera.fov=48,this.camera.updateProjectionMatrix(),this.camera.position.set(.35,1.55,4.35),this.camera.lookAt(0,.32,0)):(this.camera.fov=48,this.camera.updateProjectionMatrix(),this.camera.position.set(1.35,1.65,3.65),this.camera.lookAt(.92,1.02,0)):(this.camera.fov=50,this.camera.updateProjectionMatrix(),i?(this.camera.position.set(.4,1.75,4.1),this.camera.lookAt(0,.65,0)):(this.camera.position.set(.75,1.78,3.55),this.camera.lookAt(.25,1.02,0)))}refreshPreviewSurvivor(e=null){if(this.previewGroup&&this.previewRig){const t=this.previewRig.root.rotation.y,i=e||this.save.equippedWeapon||"pistol";this.previewGroup.remove(this.previewRig.root),this.previewRig=on.createSurvivor(this.save.customization,ii),this.previewRig.setWeapon(i,this.save.weaponUpgrades[i],this.save.customization.gunSkin),this.previewRig.root.rotation.y=t,this.previewGroup.add(this.previewRig.root)}}previewWeapon(e){this.previewRig&&this.previewRig.setWeapon(e,this.save.weaponUpgrades[e],this.save.customization.gunSkin)}_clearWorld(){this._arenaToken++,this.previewGroup&&(this.scene.remove(this.previewGroup),this.previewGroup=null,this.previewRig=null),this.arena&&(this.arena.dispose(),this.arena=null),this.playerRig&&(this.scene.remove(this.playerRig.root),this.playerRig=null),this.zombies.forEach(e=>this.scene.remove(e.rig.root)),this.zombies=[],this.sentries.forEach(e=>this.scene.remove(e.model.root)),this.sentries=[],this.grenades.forEach(e=>this.scene.remove(e.mesh)),this.grenades=[],this.projectiles.forEach(e=>this.scene.remove(e.mesh)),this.projectiles=[],this.pickups.forEach(e=>this.scene.remove(e.mesh)),this.pickups=[],this.pendingBossEffects=[],this.pendingBarrelExplosions=[],this.vfx.clear()}startEndless(){this.gameMode="endless",this.endlessWave=1,this.endlessScore=0,this.playerMaxHp=this.getPlayerMaxHp(),this.playerHp=this.playerMaxHp,this.playerMaxArmor=this.getArmorMax(this.save.armorLevel),this.playerArmor=this.playerMaxArmor,this.refillAllAmmo(),this._startWaveInternal(1)}startLevel(e=this.save.level){this.gameMode="campaign",this.save.level=Math.max(1,Math.min(pt.totalLevels,e)),this._startWaveInternal(this.save.level)}_startWaveInternal(e){this.audio.unlock(),this.audio.startAmbient(),this.audio.setBossMusic(!1),this._clearWorld(),this.save.money=Kt(this.save.money,0),this.waveStartMoney=this.save.money,this.playerMaxHp=this.getPlayerMaxHp(),this.playerMaxArmor=this.getArmorMax(this.save.armorLevel),this.mode==="gameover"||this.playerHp<=0?(this.playerHp=this.playerMaxHp,this.playerArmor=this.playerMaxArmor,this.refillAllAmmo()):this.playerHp=Math.max(Math.round(this.playerMaxHp*.45),Math.min(this.playerMaxHp,this.playerHp));const t=this.getPerkCount("demolitionist");t>0&&(this.save.grenades=Math.min(6+t,this.save.grenades+t));const i=this._pickModifier(e),n=Math.floor((e-1)/pt.arenaCycleEvery)%Sl.arenas.length,s=Sl.arenas[n];this.arena=O0.build(this.scene,s,this.save.settings.graphicsQuality,{modifier:i,levelSeed:e}),this.pathfinder=new V0(this.arena.width,this.arena.depth,this.arena.colliders,1),this.vfx.setArenaAtmosphere(s.id,this.arena.width,this.arena.depth),this.cameraRig.setArenaBounds(this.arena.width,this.arena.depth),this.flashlight.intensity=i==="blackout"?7:this.save.settings.graphicsQuality==="low"?0:1.5;const a=this.save.equippedWeapon;this.playerRig=on.createSurvivor(this.save.customization,ii),this.playerRig.setWeapon(a,this.save.weaponUpgrades[a],this.save.customization.gunSkin),this.playerPos.set(0,0,Math.min(5.2,this.arena.depth*.22)),this._resolveCircleColliders(this.playerPos,this.playerRadius),this.playerVelX=0,this.playerVelZ=0,this.spineTwist=0,this.playerYaw=0,this.playerPitch=0,this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,this.scene.add(this.playerRig.root),this.headless?this.cameraRig.snapTo(this.playerPos,this.playerYaw,this.playerPitch):this.cameraRig.startFlyIn(this.playerPos,this.playerYaw,this.playerPitch);const o=this.getWeaponStats(a);this.ammoState[o.id]||(this.ammoState[o.id]={mag:o.magSize,reserve:o.reserveAmmo}),this.isReloading=!1,this.reloadTimer=0,this.fireCooldown=0,this.swapTimer=0,this.pumpTimer=0,this.meleeTimer=0,this.rollTimer=0,this.rollCooldown=0,this.invulnTimer=0,this.autoFireDwell=0,this.lmgHeat=0,this.comboCount=0,this.comboTimer=0,this.slowMoTimer=0,this.hitStopTimer=0,this._prepareWave(e,s,i),this.mode="playing",this.input.setEnabled(!0);const l=this.gameMode==="endless"?`ENDLESS W${e}`:`${s.sectorCode||"S1"} • LVL ${e}/100`;this.ui.showHUD(l,s.name,this.levelConfig.title,i?pt.modifiers[i]:null),this.ui.renderWeaponBar(this.save.unlockedWeapons,a),this.ui.updateHUD(this.getHUDState()),tt.save(this.save)}_pickModifier(e){const t=this.gameMode==="campaign"?pt.specialMilestones[String(e)]:null;if(t?.modifier)return t.modifier;if(e%pt.bossEveryLevels===0||e<=2)return null;const i=[null,null,"hold_zone",null,"runner_rush",null,"blackout",null,"exploder_frenzy","defend_crate"];return i[e%i.length]}_prepareWave(e,t,i){const n=this.gameMode==="campaign"?pt.specialMilestones[String(e)]:null,s=n?.zombies?n.zombies:Math.round(pt.baseZombieCount+e*pt.zombiesPerLevel*(i==="runner_rush"?1.25:1)),a=[];for(let c=0;c<s;c++)i==="runner_rush"&&Math.random()<.72?a.push("runner"):i==="exploder_frenzy"&&Math.random()<.45?a.push("exploder"):a.push(this._pickZombieType(e));const o=e%pt.bossEveryLevels===0||n&&n.bossIndex!==void 0;if(o){const c=n?.bossIndex!==void 0?n.bossIndex:(Math.floor(e/pt.bossEveryLevels)-1)%en.bosses.length;a.push({boss:en.bosses[c]}),n?.extraBosses&&a.push({boss:en.bosses[(c+3)%en.bosses.length]})}this.zombiesToSpawn=a,this.totalLevelZombies=a.length,this.killsThisLevel=0,this.bossEntity=null,this.spawnTimer=.5,this.levelClearTimer=0;const l=i?pt.modifiers[i]:null;this.levelConfig={level:e,sectorCode:t.sectorCode||"T-03",arenaName:t.name,modifier:i,title:n?.title||(o?"BOSS ENCOUNTER":l?l.label:t.subtitle),isBossLevel:o,maxSimultaneous:Math.min(pt.maxSimultaneousCap,pt.maxSimultaneousBase+Math.floor(e*.22)),spawnInterval:n?.spawnInterval||Math.max(.5,1.5-e*.012)}}_pickZombieType(e){const t=pt.unlockLevels,i=Math.random();return e>=t.exploder&&i<.14?"exploder":e>=t.brute&&i<.28?"brute":e>=t.spitter&&i<.44?"spitter":e>=t.runner&&i<.68?"runner":"walker"}_spawnNextZombie(e=null,t=null){if(!this.arena||!this.levelConfig)return;let i=e;if(!i){if(this.zombiesToSpawn.length===0)return;i=this.zombiesToSpawn.shift()}const n=typeof i=="object"&&i.boss,s=n?i.boss:null,a=n?s.baseType:i,o=en.types[a]||en.types.walker,l=this.levelConfig.level,c=1+(l-1)*pt.hpScalePerLevel,h=Math.min(pt.maxSpeedMultiplier,1+(l-1)*pt.speedScalePerLevel),u=Math.min(2.4,1+(l-1)*pt.damageScalePerLevel),d=Math.round((s?o.hp*s.hpMultiplier:o.hp)*c),p=(s?s.speed:o.speed)*h,g=Math.round((s?s.damage:o.damage)*u),x=Math.round((s?s.reward:o.reward)*(1+(l-1)*.012)),m=(o.radius||.45)*(s?1.35:1),f=en.arenaCostumes?.[this.arena.id],M=f&&!s&&(a==="walker"||a==="runner")?f[Math.floor(Math.random()*f.length)]:null;let _;if(t)_=t.clone();else{const A=[...this.arena.spawnPoints].sort((L,v)=>v.distanceToSquared(this.playerPos)-L.distanceToSquared(this.playerPos));_=A[Math.floor(Math.random()*Math.min(4,A.length))].clone(),_.x+=(Math.random()-.5)*1.4,_.z+=(Math.random()-.5)*1.4}this._resolveCircleColliders(_,m);const w=on.createZombie(a,o,s,M);w.root.position.copy(_),this.scene.add(w.root);const E={id:Math.random().toString(36).slice(2),typeId:a,isBoss:!!s,isElite:!!(o.isElite||s),isCrawler:!1,name:s?s.name:o.name,rig:w,pos:_,posY:0,velY:0,airborne:!1,wallSlammed:!1,knockVel:new R,yaw:0,headLookYaw:0,hp:d,maxHp:d,speed:p,damage:g,attackRange:s?2.2:o.attackRange,attackCooldown:o.attackCooldown,attackTimer:.4,attackAnim:0,reward:x,radius:m,mass:(o.mass||1)*(s?2.5:1),ranged:!!(s?.ranged||o.ranged),projectileSpeed:o.projectileSpeed||13.5,explodesOnDeath:!!(s?.explodesOnDeath||o.explodesOnDeath),blastRadius:s?.blastRadius||o.blastRadius||4.8,blastDamage:s?.blastDamage||o.blastDamage||32,specialAttack:s?.specialAttack||null,specialCooldown:s?.specialCooldown||5.5,specialTimer:3,enrageHpPct:s?.enrageHpPct||0,enraged:!1,telegraphTimer:0,pendingAction:null,state:"alive",animPhase:Math.random()*Math.PI*2,flinchTimer:0,flinchTwist:1,headSnapTimer:0,hitFlashTimer:0,cryoTimer:0,burnTimer:0,burnTick:0,deathTime:0,deathCause:"chest",deathFallDir:1,deathRoll:0};w.root.traverse(T=>{T.isMesh&&(T.userData.zombie=E)}),this.zombies.push(E),E.isBoss&&(this.bossEntity=E,this.audio.setBossMusic(!0),this.ui.showBossBar(E.name,E.hp,E.maxHp))}cycleWeapon(e=1){if(this.mode!=="playing")return;const t=this.save.unlockedWeapons;if(t.length<=1)return;const i=t.indexOf(this.save.equippedWeapon);this.equipWeapon(t[(i+e+t.length)%t.length])}selectWeaponByIndex(e){if(this.mode!=="playing")return;const t=Dt.weapons[e];t&&this.save.unlockedWeapons.includes(t.id)&&this.equipWeapon(t.id)}equipWeapon(e){if(!this.save.unlockedWeapons.includes(e))return;this.save.equippedWeapon=e,this.isReloading=!1,this.reloadTimer=0,this.lmgHeat=0,this.swapTimer=this.swapDuration,this.pumpTimer=0;const t=this.save.weaponUpgrades[e];this.playerRig&&this.playerRig.setWeapon(e,t,this.save.customization.gunSkin),this.previewRig&&this.previewRig.setWeapon(e,t,this.save.customization.gunSkin),this.ui.renderWeaponBar(this.save.unlockedWeapons,e),this.ui.updateHUD(this.getHUDState())}startReload(){if(this.mode!=="playing"||this.isReloading)return;const e=this.getWeaponStats(this.save.equippedWeapon),t=this.ammoState[e.id];!t||t.mag>=e.magSize||!e.infiniteReserve&&t.reserve<=0||(this.isReloading=!0,this.reloadDuration=e.reloadTime,this.reloadTimer=e.reloadTime,this.audio.playReload())}_finishReloadStep(){const e=this.getWeaponStats(this.save.equippedWeapon),t=this.ammoState[e.id];if(!t){this.isReloading=!1;return}if(e.shellByShellReload){t.mag<e.magSize&&(e.infiniteReserve||t.reserve>0)&&(t.mag++,e.infiniteReserve||t.reserve--,this.audio.playReload()),t.mag<e.magSize&&(e.infiniteReserve||t.reserve>0)?this.reloadTimer=e.reloadTime:this.isReloading=!1;return}const i=e.magSize-t.mag;if(e.infiniteReserve)t.mag=e.magSize;else{const n=Math.min(i,t.reserve);t.mag+=n,t.reserve-=n}this.isReloading=!1}performRoll(){if(this.mode!=="playing"||this.rollTimer>0||this.rollCooldown>0)return;const e=this.getPerkCount("quick_hands");this.rollTimer=this.rollDuration,this.invulnTimer=.34;const t=this.getCharacterUpgradeLevel("agility");this.rollCooldown=Math.max(.62,1.8*Math.pow(.8,e)*Math.pow(.88,t));const i=this.input.sample();let n=i.moveX,s=i.moveZ;Math.hypot(n,s)<.1&&(n=-Math.sin(this.playerYaw),s=-Math.cos(this.playerYaw)),this.rollDir.set(n,0,s).normalize(),this.audio.playDodge(),this.input.vibrate(18),this.vfx.spawnDustPuff(this.playerPos)}performKnife(){if(this.mode!=="playing"||this.meleeCooldown>0||this.rollTimer>0)return;const e=Dt.melee;this.meleeCooldown=e.cooldown,this.meleeTimer=this.meleeDuration,this.audio.playKnife(),this.input.vibrate(14),this.vfx.spawnKnifeSlash(this.playerPos,this.playerYaw);const t=this._v1.set(-Math.sin(this.playerYaw),0,-Math.cos(this.playerYaw)),i=Math.cos(e.arcDegrees/2*Math.PI/180);for(const n of this.zombies){if(n.state!=="alive")continue;this._v2.subVectors(n.pos,this.playerPos).setY(0);const s=this._v2.length();if(s<=e.range+n.radius){const a=this._v2.clone().normalize();(a.dot(t)>=i||s<1.35)&&this._damageZombie(n,e.damage,!1,!1,a,e.knockback,n.pos.clone().setY(1.2),!0,"chest")}}}_getGrenadeLaunchParams(){const e=Dt.grenade,t=new R(-Math.sin(this.playerYaw),0,-Math.cos(this.playerYaw)),i=this.playerPos.clone().add(new R(0,1.45,0)).addScaledVector(t,.6),n=new R(t.x*e.throwSpeed,e.throwUpward,t.z*e.throwSpeed);return{startPos:i,vel:n,cfg:e}}throwGrenade(){if(this.vfx.hideGrenadePreview(),this.mode!=="playing"||this.save.grenades<=0)return;this.save.grenades--;const{startPos:e,vel:t,cfg:i}=this._getGrenadeLaunchParams(),n=new z(new gt(.14,8,6),new Te({color:3560212,roughness:.5,metalness:.5,emissive:15680580,emissiveIntensity:.45}));n.position.copy(e),this.scene.add(n),this.grenades.push({mesh:n,pos:e,vel:t,fuse:i.fuseTime}),this.ui.updateHUD(this.getHUDState())}placeSentry(){if(this.mode!=="playing"||this.save.sentries<=0)return;this.save.sentries--;const e=new R(-Math.sin(this.playerYaw),0,-Math.cos(this.playerYaw)),t=this.playerPos.clone().addScaledVector(e,2);t.y=0,this._resolveCircleColliders(t,.5);const i=on.createSentryModel();i.root.position.copy(t),i.turretHead.rotation.y=this.playerYaw,this.scene.add(i.root);const n=this.getPerkCount("sentry_overclock");this.sentries.push({model:i,pos:t,yaw:this.playerYaw,ammo:Math.round(Tt.sentryStats.ammo*(1+n*.4)),fireRate:Tt.sentryStats.fireRate*(1+n*.35),lifetime:Tt.sentryStats.lifetime,cooldown:0}),this.audio.playPickup(),this.ui.updateHUD(this.getHUDState())}useMedkit(){if(this.mode!=="playing"||this.save.medkits<=0||this.playerHp>=this.playerMaxHp)return;const e=Tt.items.find(i=>i.id==="medkit");this.save.medkits--;const t=e?.healAmount||60;this.playerHp=Math.min(this.playerMaxHp,this.playerHp+t),this.audio.playPickup(),this.vfx.spawnDamageNumber(this.playerPos.clone().setY(2.1),t,!1,`+${t} HP`),this.ui.updateHUD(this.getHUDState())}_destroyCrate(e){if(!e||e.destroyed)return;e.destroyed=!0,e.collider.active=!1,e.mesh.visible=!1,e.shadowMesh&&(e.shadowMesh.visible=!1);const t=this.arena.bulletBlockers.indexOf(e.mesh);t!==-1&&this.arena.bulletBlockers.splice(t,1),this.vfx.spawnWoodSplinters(e.pos),this.audio.playHit(!1),this.cameraRig.addShake(.18),this.pathfinder&&this.pathfinder.rebake(this.arena.colliders)}_hasLineOfSight(e,t,i,n,s,a,o){if(!this.arena||o<.3)return!0;const l=n-e,c=s-t,h=a-i,u=Math.hypot(l,c,h)||1;return this.raycaster.set(this._v3.set(e,t,i),this._v4.set(l/u,c/u,h/u)),this.raycaster.near=.25,this.raycaster.far=Math.max(.3,u-.35),this.raycaster.intersectObjects(this.arena.bulletBlockers,!1).length===0}_evaluateCrosshairAndAim(e,t,i){const n=this.playerPos.x,s=1.15,a=this.playerPos.z,o=Math.min(i.range,36);if(t.hasMouseAim){this.raycaster.setFromCamera(new pe(t.mouseNDCX,t.mouseNDCY),this.camera);const L=this._v1;if(this.raycaster.ray.intersectPlane(this.aimPlane,L)){const v=L.x-n,y=L.z-a,k=Math.hypot(v,y);k>.35&&(this.playerYaw=Math.atan2(-v,-y),this._aimDist=Math.min(o,Math.max(1.8,k)))}}else this._aimDist=Math.min(o,11.5);const l=this.save.settings.aimAssistStrength||"low",c=El[l]||El.low;if(c.coneAngle>0&&c.pullRate>0){const L=Math.min(c.maxRange,i.range);let v=null,y=c.coneAngle;for(let k=0;k<this.zombies.length;k++){const F=this.zombies[k];if(F.state!=="alive")continue;const H=F.pos.x-n,$=F.pos.z-a,B=Math.hypot(H,$);if(B<.4||B>L)continue;let O=Math.atan2(-H,-$)-this.playerYaw;for(;O>Math.PI;)O-=Math.PI*2;for(;O<-Math.PI;)O+=Math.PI*2;const q=Math.abs(O);if(q<y){const J=(F.isCrawler?.45:1.15)*F.rig.root.scale.y;this._hasLineOfSight(n,s,a,F.pos.x,J,F.pos.z,B)&&(y=q,v={z:F,diff:O})}}v&&(this.playerYaw+=v.diff*Math.min(1,e*c.pullRate))}const h=-Math.sin(this.playerYaw),u=-Math.cos(this.playerYaw),d=this._v1.set(n,s,a),p=this._v2.set(h,0,u);this.raycaster.set(d,p),this.raycaster.near=.25,this.raycaster.far=o;const g=this.raycaster.intersectObjects(this.arena.bulletBlockers,!1),x=g.length>0?g[0].distance:o,m=[];for(let L=0;L<this.zombies.length;L++)this.zombies[L].state==="alive"&&m.push(this.zombies[L].rig.root);const f=this.arena.barrels.filter(L=>!L.exploded).map(L=>L.hitMesh),M=this.raycaster.intersectObjects(m,!0),_=this.raycaster.intersectObjects(f,!1);let w=null,E=null;const T=Math.min(18,i.range);let A=Math.min(x,t.hasMouseAim?this._aimDist:o);if(M.length>0&&M[0].distance<x){const L=M[0].object.userData.zombie||null;L&&M[0].distance<=T&&(w=L,A=M[0].distance)}else if(_.length>0&&_[0].distance<x){const L=_[0].object.userData.barrel||null;L&&_[0].distance<=T&&(E=L,A=_[0].distance)}if(!w&&!E){let L=null,v=c.autoFireTol;for(let y=0;y<this.zombies.length;y++){const k=this.zombies[y];if(k.state!=="alive")continue;const F=k.pos.x-n,H=k.pos.z-a,$=Math.hypot(F,H);if($<.3||$>T||$>=x)continue;const B=Math.atan2(k.radius*.9,$);let O=Math.atan2(-F,-H)-this.playerYaw;for(;O>Math.PI;)O-=Math.PI*2;for(;O<-Math.PI;)O+=Math.PI*2;const q=Math.abs(O);if(q<=B+v){const J=(k.isCrawler?.45:1.15)*k.rig.root.scale.y;this._hasLineOfSight(n,s,a,k.pos.x,J,k.pos.z,$)&&(v=q,L={z:k,d:$})}}L&&(w=L.z,A=L.d)}this._aimPoint.set(n+h*A,s,a+u*A);const P=this._v3.copy(this._aimPoint).project(this.camera);if(this._aimScreenX=(P.x*.5+.5)*window.innerWidth,this._aimScreenY=(-P.y*.5+.5)*window.innerHeight,this.playerRig&&this.rollTimer<=0&&this.meleeTimer<=0&&this.swapTimer<=0){const L=this.playerRig.getMuzzleWorldPosition(this._v1),v=this._v2.subVectors(this._aimPoint,L),y=v.length();y>.2&&(this.laserBeam.visible=!0,this.laserBeam.position.copy(L).addScaledVector(v,.5),this.laserBeam.scale.set(1,1,y),this.laserBeam.lookAt(this._aimPoint),this.laserMat.color.setHex(w||E?15680580:2282478),this.laserMat.opacity=w||E?.85:.36,this.laserDot.visible=!0,this.laserDot.position.copy(this._aimPoint))}else this.laserBeam.visible=!1,this.laserDot.visible=!1;this.aimTargetZombie=w,this.aimTargetBarrel=E,this.save.settings.autoFire&&(w||E)?this.autoFireDwell=Math.min(.2,this.autoFireDwell+e):this.autoFireDwell=0}_tryFireWeapon(e){if(this.fireCooldown>0||this.meleeTimer>0||this.rollTimer>0||this.swapTimer>0)return;const t=this.getWeaponStats(this.save.equippedWeapon),i=this.ammoState[t.id];if(!i)return;if(this.isReloading)if(t.shellByShellReload&&i.mag>0)this.isReloading=!1;else return;if(i.mag<=0){if(!t.infiniteReserve&&i.reserve<=0){const h=[...this.save.unlockedWeapons].reverse().find(u=>{if(u===t.id)return!1;const d=this.getWeaponDef(u),p=this.ammoState[u];return d.infiniteReserve||p&&(p.mag>0||p.reserve>0)});if(h){this.equipWeapon(h);return}}this.startReload();return}i.mag--;let n=t.fireRate;t.spinUp&&(this.lmgHeat=Math.min(1,this.lmgHeat+.08),n*=1+this.lmgHeat*.28,this.playerRig.setHeatGlow(this.lmgHeat)),t.id==="shotgun"&&(this.pumpTimer=this.pumpDuration),this.fireCooldown=1/n,this.recoilAmount=Math.min(1,this.recoilAmount+t.recoil*(e?.72:1)),this.crosshairSpread=Math.min(1,this.crosshairSpread+t.recoil*(e?.65:.95)),this.cameraRig.addRecoil(t.recoil*(e?.65:1)),this.audio.playShot(t.id),this.input.vibrate(t.id==="shotgun"||t.id==="railgun"?22:10);const s=this.playerRig.getMuzzleWorldPosition(new R);if(this.vfx.spawnMuzzleFlash(s,t.tracerColor,t.id==="shotgun"?.85:.55),t.shellEject){const h=this._v2.set(Math.cos(this.playerYaw),0,-Math.sin(this.playerYaw));this.vfx.spawnShellCasing(s,h)}const a=this.zombies.filter(h=>h.state==="alive").map(h=>h.rig.root),o=this.arena.barrels.filter(h=>!h.exploded).map(h=>h.hitMesh),l=e?.52:1,c=new R(this.playerPos.x,1.15,this.playerPos.z);for(let h=0;h<t.pellets;h++){const u=(Math.random()-.5)*t.spread*2.2*l,d=(Math.random()-.5)*t.spread*.8*l,p=this.playerYaw+u,g=new R(-Math.sin(p),d,-Math.cos(p)).normalize();this.raycaster.set(c,g),this.raycaster.near=.2,this.raycaster.far=t.range;const x=this.raycaster.intersectObjects(this.arena.bulletBlockers,!1);let m=t.range,f=null;x.length>0&&x[0].distance<m&&(m=x[0].distance,f=x[0]);const M=this.raycaster.intersectObjects(o,!1);let _=null,w=m;M.length>0&&M[0].distance<m&&(_=M[0],w=M[0].distance);const E=t.piercing?99:t.modEffect==="pierce_one"?2:1,A=this.raycaster.intersectObjects(a,!0).filter(y=>y.distance<(E>1?m:w));let P=f?f.point:c.clone().addScaledVector(g,t.range);if(A.length>0){const y=new Set;let k=0;for(const F of A){const H=F.object.userData.zombie;if(!H||H.state!=="alive"||y.has(H.id))continue;y.add(H.id),k++;const $=F.object.userData.hitbox,Z=Math.hypot(F.point.x-H.pos.x,F.point.z-H.pos.z)<=(H.radius||.45)*.48,O=t.id==="pistol"||t.id==="railgun"?.08:0,q=(e?.34:Z?.2:.05)+O,J=$==="head"||$!=="leg"&&!H.isCrawler&&Math.random()<q,ee=$==="weakspot",re=$==="leg";let me=t.damage;J?me*=t.headshotMultiplier:ee&&(me*=1.85),t.heavyBonus&&(H.typeId==="brute"||H.isBoss)&&(me*=1+t.heavyBonus);const X=g.clone().setY(0).normalize(),ie=t.id==="shotgun"||t.id==="railgun";(t.modEffect==="incendiary"||t.modEffect==="incendiary_drum")&&(H.burnTimer=3),this.getPerkCount("cryo_bullets")>0&&(H.cryoTimer=2);const ce=J?"head":re?"leg":"chest";if(this._damageZombie(H,me,J,ee,X,t.knockback/(t.pellets>1?2.6:1),F.point,ie,ce),t.modEffect==="overcharge"&&this._triggerExplosion(F.point,3.8,95,0,!1,3718648),P=F.point,k>=E)break}}else if(_){const y=_.object.userData.barrel;P=_.point,this.vfx.spawnWallSpark(_.point),y&&!y.exploded&&(y.hp-=t.damage,this.ui.triggerHitmarker(!1),y.hp<=0&&this._explodeBarrel(y))}else if(f){const y=f.object.userData.destructibleCrate;if(y&&!y.destroyed)if(y.hp-=t.damage,this.vfx.spawnWoodSplinters(f.point),this.ui.triggerHitmarker(!1),y.hp<=0)this._destroyCrate(y);else{const k=Math.max(.45,y.hp/y.maxHp);y.mesh.material.color.setRGB(k,k,k)}else if(this.vfx.spawnWallSpark(f.point),f.face){this._normalMat.getNormalMatrix(f.object.matrixWorld);const k=this._v3.copy(f.face.normal).applyMatrix3(this._normalMat).normalize();this.vfx.spawnBulletHole(f.point,k)}}const L=t.id==="railgun"?.055:.022,v=t.id==="railgun"?.24:.085;this.vfx.spawnTracer(s,P,t.tracerColor,L,v)}i.mag<=0&&this.startReload()}_damageZombie(e,t,i,n,s,a,o,l=!1,c="chest"){if(e.state!=="alive")return;e.hp-=t,e.flinchTimer=.24,e.flinchTwist=Math.random()>.5?1:-1,e.hitFlashTimer=.065,i&&(e.headSnapTimer=.28);const h=(a||1.5)/Math.max(.6,e.mass);e.knockVel.addScaledVector(s,h),h>4.2&&(e.wallSlammed=!1);const u=i||n,d=e.hp<=0,p=d&&i&&!e.isBoss;c==="leg"&&e.typeId==="walker"&&!e.isBoss&&!e.isCrawler&&!d&&e.hp<e.maxHp*.68?(e.isCrawler=!0,e.speed*=.48,e.attackRange=1.45,this.vfx.spawnDamageNumber(o,t,!1,"CRIPPLED!")):this.vfx.spawnDamageNumber(o,t,u,n?`${Math.round(t)}! CRIT`:""),this.vfx.spawnBloodBurst(o,u,p),this.audio.playHit(u),this.ui.triggerHitmarker(u),e.isBoss&&(this.ui.updateBossBar(Math.max(0,e.hp),e.maxHp),!e.enraged&&e.enrageHpPct>0&&e.hp>0&&e.hp/e.maxHp<=e.enrageHpPct&&(e.enraged=!0,e.speed*=1.32,e.specialCooldown*=.72,this.vfx.spawnExplosion(e.pos.clone().setY(1.2),5,11032055),this.vfx.spawnDamageNumber(e.pos.clone().setY(3),0,!0,"ENRAGED!"),this.cameraRig.addShake(.5))),d&&((p||l)&&(this.hitStopTimer=.036,this.input.vibrate(p?[15,25,20]:18)),this._killZombie(e,i,p,s,c))}_killZombie(e,t,i,n,s="chest"){e.state="dying",e.deathTime=0,e.deathCause=s,e.deathFallDir=t||Math.random()>.25?1:-1,e.deathRoll=(Math.random()-.5)*2,e.knockVel.addScaledVector(n,3.2/e.mass),i&&(e.rig.headGroup.visible=!1),this.vfx.spawnBloodPool(e.pos,e.isBoss?1.8:1),this.ui.triggerKillSkull(t),this.comboCount++,this.comboTimer=4.5,Math.min(5,1+Math.floor(this.comboCount/3));const a=this.getPerkCount("vampiric");a>0&&(this.playerHp=Math.min(this.playerMaxHp,this.playerHp+a*4)),t&&this.getPerkCount("explosive_hs")>0&&this._triggerExplosion(e.pos.clone().setY(1.2),3.6,85,0,!1,16436245);const o=1+this.getPerkCount("bounty_hunter")*.25,l=Math.min(2.2,1+Math.floor(this.comboCount/4)*.25),c=t?Math.round(e.reward*.25):0,h=Math.round((e.reward+c)*l*o);this.killsThisLevel++,this.save.totalKills++,t&&this.save.totalHeadshots++,this.addMoney(h),this.gameMode==="endless"&&(this.endlessScore+=h),this.audio.playZombieDeath(),e.isBoss&&(this.ui.hideBossBar(),this.audio.setBossMusic(!1),this.bossEntity=null,this.bot.enabled&&this.bot.bossesDefeated++),e.explodesOnDeath&&this._triggerExplosion(e.pos.clone().setY(.8),e.blastRadius,e.blastDamage*2.5,e.blastDamage,!0),Math.random()<(e.isBoss?1:.14)&&this._spawnPickup(e.pos,Math.random()<.45?"medkit":"ammo");const u=this.zombies.filter(d=>d.state==="alive").length;this.zombiesToSpawn.length===0&&u===0&&(this.slowMoTimer=.55)}_explodeBarrel(e){e.exploded||(e.exploded=!0,e.collider.active=!1,e.mesh.visible=!1,this._triggerExplosion(e.pos.clone(),6.8,280,32,!0))}_triggerExplosion(e,t,i,n,s,a=16754470){const o=1+this.getPerkCount("demolitionist")*.3,l=i*o;this.vfx.spawnExplosion(e,t,a),this.audio.playExplosion();const c=e.distanceTo(this.playerPos),h=Math.max(.12,1-c/24);this.cameraRig.addShake(.85*h),c<16&&this.input.vibrate(55);for(const u of this.zombies){if(u.state!=="alive")continue;const d=u.pos.distanceTo(e);if(d<t){const p=1-d/t*.65,g=new R().subVectors(u.pos,e).setY(0).normalize();u.isBoss||(u.velY=(4.8+p*4)/Math.max(.7,u.mass),u.airborne=!0,u.wallSlammed=!1),this._damageZombie(u,l*p,!1,!1,g,12.5*p,u.pos.clone().setY(1.1),!0,"explosion")}}if(this.arena?.destructibleCrates)for(const u of this.arena.destructibleCrates)!u.destroyed&&u.pos.distanceTo(e)<t*1.1&&this._destroyCrate(u);if(c<t*.85&&n>0){const u=1-c/(t*.85);this._damagePlayer(Math.round(n*u),e)}if(s&&this.arena?.barrels)for(const u of this.arena.barrels)!u.exploded&&u.pos.distanceTo(e)<t*1.05&&this.pendingBarrelExplosions.push({barrel:u,timer:.14,token:this._arenaToken})}_damagePlayer(e,t){if(e<=0||this.mode!=="playing"||this.invulnTimer>0)return;let i=e;if(this.playerArmor>0){const s=Math.min(.95,.72+this.getCharacterUpgradeLevel("nano_shield")*.06),a=Math.min(this.playerArmor,Math.ceil(i*s));this.playerArmor-=a,i-=a}this.playerHp=Math.max(0,this.playerHp-i),i>0&&(this.comboCount=0,this.comboTimer=0),this.audio.playPlayerHurt(),this.input.vibrate(45),this.cameraRig.addShake(.45);let n=0;t&&(n=-((Math.atan2(-(t.x-this.playerPos.x),-(t.z-this.playerPos.z))-this.playerYaw)*180)/Math.PI),this.ui.triggerPlayerDamage(n),this.playerHp<=0&&(this.mode="gameover",this.input.setEnabled(!1),this.audio.stopAmbient(),document.exitPointerLock?.(),this.bot.enabled&&this.bot.deaths++,this.gameMode==="endless"?(this.endlessWave>this.save.endlessBestWave&&(this.save.endlessBestWave=this.endlessWave),this.endlessScore>this.save.endlessBestScore&&(this.save.endlessBestScore=this.endlessScore),tt.save(this.save),this.ui.showGameOver(`ENDLESS WAVE ${this.endlessWave}`,this.killsThisLevel,this.endlessScore,!0)):(this.save.money=Kt(this.waveStartMoney,0),tt.save(this.save),this.ui.showGameOver(`LEVEL ${this.save.level}`,this.killsThisLevel,this.save.money,!1)))}_spawnPickup(e,t){const i=t==="medkit"?2278750:16096779,n=new z(new _e(.42,.32,.42),new Te({color:i,emissive:i,emissiveIntensity:.65,roughness:.3}));n.position.set(e.x,.35,e.z),this.scene.add(n),this.pickups.push({mesh:n,type:t,pos:n.position.clone(),life:22})}_resolveCircleColliders(e,t){if(!this.arena)return!1;let i=!1;const n=this.arena.width/2-t-.15,s=this.arena.depth/2-t-.15;(e.x<-n||e.x>n)&&(e.x=Math.max(-n,Math.min(n,e.x)),i=!0),(e.z<-s||e.z>s)&&(e.z=Math.max(-s,Math.min(s,e.z)),i=!0);const a=this.arena.colliders;for(let o=0;o<a.length;o++){const l=a[o];if(l.active===!1)continue;const c=Math.max(l.minX,Math.min(e.x,l.maxX)),h=Math.max(l.minZ,Math.min(e.z,l.maxZ)),u=e.x-c,d=e.z-h,p=u*u+d*d;if(p<t*t){i=!0;const g=Math.sqrt(p);if(g>1e-4){const x=t-g;e.x+=u/g*x,e.z+=d/g*x}else e.z+=t}}return i}_loop(e){requestAnimationFrame(a=>this._loop(a));const t=this.save.settings.fpsCap||120,i=1e3/t*.88,n=e-this.lastRenderTime;if(t<120&&n<i)return;this.lastRenderTime=e;const s=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.bot.enabled&&this.bot.update(s),this.mode==="playing"&&this._updateAutoScaler(s*1e3,t),this.mode==="title"||this.mode==="shop"||this.mode==="perk"||this.mode==="victory"){this.previewRig&&(this.previewRig.root.rotation.y+=s*.45,ls.updateSurvivor(this.previewRig,{moveSpeed:0,localMoveX:0,localMoveZ:0,spineTwist:0,aimPitch:0,recoil:0,reloadProgress:0,isReloading:!1,meleeProgress:0,isMelee:!1,isRolling:!1,rollProgress:0,swapProgress:0,pumpProgress:0,weaponId:this.save.equippedWeapon,walkPhase:0},s)),this.renderer.render(this.scene,this.camera);return}if(this.mode==="playing"){if(this.hitStopTimer>0){this.hitStopTimer-=s,this.renderer.render(this.scene,this.camera);return}let a=1;this.slowMoTimer>0&&(this.slowMoTimer=Math.max(0,this.slowMoTimer-s),a=.28),this._updatePlaying(s*a,s)}this.renderer.render(this.scene,this.camera)}_updateAutoScaler(e,t){if(this.frameTimeAccum+=e,this.frameSamples++,this.frameSamples<45)return;const i=this.frameTimeAccum/this.frameSamples;if(this.currentFps=Math.round(1e3/Math.max(1,i)),this.frameTimeAccum=0,this.frameSamples=0,!this.save.settings.autoScaleQuality)return;const n=1e3/Math.min(t,120);i>n*1.32&&this.autoScaleFactor>.55?(this.autoScaleFactor=Math.max(.55,this.autoScaleFactor-.15),this.renderer.setPixelRatio(Math.max(.85,this.baseDpr*this.autoScaleFactor)),this.vfx.setDynamicScale(this.autoScaleFactor)):i<n*.78&&this.autoScaleFactor<1&&(this.autoScaleFactor=Math.min(1,this.autoScaleFactor+.1),this.renderer.setPixelRatio(this.baseDpr*this.autoScaleFactor),this.vfx.setDynamicScale(this.autoScaleFactor))}_updatePlaying(e,t){const i=this.input.sample(),n=this.getWeaponStats(this.save.equippedWeapon);i.hasMouseAim||(this.playerYaw-=i.lookDeltaX),this.spineTwist=this.spineTwist*Math.exp(-10*e)+Math.max(-.4,Math.min(.4,-i.lookDeltaX*4.5)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-e)),this.rollCooldown>0&&(this.rollCooldown=Math.max(0,this.rollCooldown-e)),this.swapTimer>0&&(this.swapTimer=Math.max(0,this.swapTimer-e)),this.pumpTimer>0&&(this.pumpTimer=Math.max(0,this.pumpTimer-e)),this.scuffCooldown>0&&(this.scuffCooldown=Math.max(0,this.scuffCooldown-e)),this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.comboCount=0));const s=-Math.sin(this.playerYaw),a=-Math.cos(this.playerYaw),o=Math.cos(this.playerYaw),l=-Math.sin(this.playerYaw);let c=0,h=0,u=0;if(this.rollTimer>0){this.rollTimer=Math.max(0,this.rollTimer-e);const f=14.2;this.playerVelX=this.rollDir.x*f,this.playerVelZ=this.rollDir.z*f,this.playerPos.x+=this.playerVelX*e,this.playerPos.z+=this.playerVelZ*e,c=f}else{const f=(n.moveSpeedBonus||0)+this.getPerkCount("heavy_frame")*.1+this.getCharacterUpgradeLevel("agility")*.07,M=i.isADS?.72:1,_=6.4*(1+f)*M,w=i.moveX*_,E=i.moveZ*_,T=Math.hypot(this.playerVelX,this.playerVelZ),A=Math.hypot(w,E);T>3.2&&A>2&&this.scuffCooldown<=0&&(this.playerVelX*w+this.playerVelZ*E)/(T*A)<-.35&&(this.vfx.spawnFootstepDust(this.playerPos),this.scuffCooldown=.25);const P=A>.2?17.5:14,L=1-Math.exp(-P*e);this.playerVelX+=(w-this.playerVelX)*L,this.playerVelZ+=(E-this.playerVelZ)*L,this.playerPos.x+=this.playerVelX*e,this.playerPos.z+=this.playerVelZ*e,c=Math.hypot(this.playerVelX,this.playerVelZ),c>.15&&(this.playerWalkPhase+=e*c*1.95),h=(this.playerVelX*o+this.playerVelZ*l)/Math.max(1,_),u=-(this.playerVelX*s+this.playerVelZ*a)/Math.max(1,_)}this._resolveCircleColliders(this.playerPos,this.playerRadius),this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,this.pathfinder.updateTarget(this.playerPos.x,this.playerPos.z),this.flashlight.intensity>0&&(this.flashlight.position.set(this.playerPos.x,1.45,this.playerPos.z),this.flashlightTarget.position.set(this.playerPos.x-Math.sin(this.playerYaw)*10,.9,this.playerPos.z-Math.cos(this.playerYaw)*10));for(let f=0;f<this.arena.flickerLights.length;f++){const M=this.arena.flickerLights[f];if(M.timer-=e,M.timer<=0){M.timer=.08+Math.random()*.25;const _=Math.random()<.22;M.light.intensity=_?M.baseIntensity*.25:M.baseIntensity}}if(this.arena.searchlightPivot&&(this.arena.searchlightPivot.rotation.y+=e*.55),i.grenadeAiming&&this.save.grenades>0){const{startPos:f,vel:M,cfg:_}=this._getGrenadeLaunchParams();this.vfx.updateGrenadePreview(f,M,this.arena.colliders,_.blastRadius)}else this.vfx.hideGrenadePreview();this.cameraRig.update(t,this.playerPos,this.playerYaw,0,i.isADS,this.slowMoTimer>0),this.camera.updateMatrixWorld(),this._evaluateCrosshairAndAim(e,i,n),this.fireCooldown>0&&(this.fireCooldown-=e),this.meleeCooldown>0&&(this.meleeCooldown-=e),this.meleeTimer>0&&(this.meleeTimer=Math.max(0,this.meleeTimer-e)),this.recoilAmount=Math.max(0,this.recoilAmount-e*4.8),this.crosshairSpread=Math.max(0,this.crosshairSpread-e*3.2),this.lmgHeat>0&&(this.lmgHeat=Math.max(0,this.lmgHeat-e*.35),this.playerRig.setHeatGlow(this.lmgHeat)),this.isReloading&&(this.reloadTimer-=e,this.reloadTimer<=0&&this._finishReloadStep());const d=this.save.settings.autoFire&&this.autoFireDwell>=.08&&!!(this.aimTargetZombie||this.aimTargetBarrel);(i.manualFire||d)&&this._tryFireWeapon(i.isADS),ls.updateSurvivor(this.playerRig,{moveSpeed:c,localMoveX:h,localMoveZ:u,spineTwist:this.spineTwist,aimPitch:0,recoil:this.recoilAmount,reloadProgress:this.isReloading?1-this.reloadTimer/this.reloadDuration:0,isReloading:this.isReloading,meleeProgress:this.meleeTimer>0?1-this.meleeTimer/this.meleeDuration:0,isMelee:this.meleeTimer>0,isRolling:this.rollTimer>0,rollProgress:this.rollTimer>0?1-this.rollTimer/this.rollDuration:0,swapProgress:this.swapTimer>0?1-this.swapTimer/this.swapDuration:0,pumpProgress:this.pumpTimer>0?1-this.pumpTimer/this.pumpDuration:0,weaponId:this.save.equippedWeapon,walkPhase:this.playerWalkPhase},e);const p=this.zombies.filter(f=>f.state==="alive").length;this.zombiesToSpawn.length>0&&p<this.levelConfig.maxSimultaneous&&(this.spawnTimer-=e,this.spawnTimer<=0&&(this._spawnNextZombie(),this.spawnTimer=this.levelConfig.spawnInterval));let g=!0;if(this.arena.extractionZone){const f=this.arena.extractionZone,M=this.playerPos.distanceTo(f.pos)<=f.radius;if(f.mesh&&(f.mesh.rotation.z+=e*(M?.55:.2)),M&&f.progress<100){const _=f.progress>=100;f.progress=Math.min(100,f.progress+e*9),!_&&f.progress>=100&&this.bot.enabled&&this.bot.objectivesCompleted++,f.mesh.material.color.setHex(3003583)}else f.mesh.material.color.setHex(f.progress>=100?2278750:2282478);g=f.progress>=100}for(let f=this.pendingBarrelExplosions.length-1;f>=0;f--){const M=this.pendingBarrelExplosions[f];if(M.token!==this._arenaToken){this.pendingBarrelExplosions.splice(f,1);continue}M.timer-=e,M.timer<=0&&(this.pendingBarrelExplosions.splice(f,1),M.barrel.exploded||this._explodeBarrel(M.barrel))}this._updateZombies(e),this._updateBossEffects(e),this._updateSentries(e),this._updateGrenades(e),this._updateProjectiles(e),this._updatePickups(e),this.vfx.update(e),this.vfx.updateEliteBars(this.zombies);let x=99;for(let f=0;f<this.zombies.length;f++)if(this.zombies[f].state==="alive"){const M=this.zombies[f].pos.distanceTo(this.playerPos);M<x&&(x=M)}if(this.audio.updateAtmosphere(t,!0,this.playerHp/this.playerMaxHp,x),this.zombiesToSpawn.length===0&&p===0&&g&&(this.levelClearTimer+=t,this.levelClearTimer>=(this.headless?.25:1.15))){this._completeLevel();return}const m=this.getHUDState();this.ui.updateHUD(m),this.ui.updateCrosshair(!!(this.aimTargetZombie||this.aimTargetBarrel),this.crosshairSpread,d,m.isReloading?m.reloadRatio:0,m.mag/Math.max(1,m.magSize),m.rollReadyRatio,this._aimScreenX,this._aimScreenY),this.ui.drawRadar(this.playerPos,this.playerYaw,this.arena,this.zombies,this.sentries,this.pickups)}_updateZombies(e){for(let t=this.zombies.length-1;t>=0;t--){const i=this.zombies[t];if((i.airborne||i.posY>0)&&(i.velY-=16.5*e,i.posY+=i.velY*e,i.posY<=0&&(i.posY=0,Math.abs(i.velY)>2.8?(i.velY=Math.abs(i.velY)*.28,this.vfx.spawnDustPuff(i.pos)):(i.velY=0,i.airborne=!1))),i.state==="dying"){ls.updateZombie(i,e),i.pos.addScaledVector(i.knockVel,e),i.knockVel.multiplyScalar(Math.pow(.04,e)),this._resolveCircleColliders(i.pos,i.radius),i.rig.root.position.set(i.pos.x,i.posY,i.pos.z),i.deathTime>2.4&&(i.rig.root.position.y-=(i.deathTime-2.4)*.9),i.deathTime>3.2&&(this.scene.remove(i.rig.root),this.zombies.splice(t,1));continue}if(i.cryoTimer>0&&(i.cryoTimer=Math.max(0,i.cryoTimer-e)),i.burnTimer>0&&(i.burnTimer=Math.max(0,i.burnTimer-e),i.burnTick+=e,i.burnTick>=.45&&(i.burnTick=0,this._damageZombie(i,14,!1,!1,this._v1.set(0,0,0),0,i.pos.clone().setY(1.2)),i.state!=="alive")))continue;if(i.telegraphTimer>0){if(i.telegraphTimer-=e,ls.updateZombie(i,e),i.telegraphTimer<=0&&i.pendingAction){const A=i.pendingAction;i.pendingAction=null,A()}continue}let n=this.playerPos;if(this.arena.supplyCrate&&this.arena.supplyCrate.alive){const A=i.pos.distanceToSquared(this.arena.supplyCrate.pos),P=i.pos.distanceToSquared(this.playerPos);A<P*.65&&(n=this.arena.supplyCrate.pos)}const s=n.x-i.pos.x,a=n.z-i.pos.z,o=Math.hypot(s,a),l=o>.01?s/o:0,c=o>.01?a/o:1;let h=l,u=c;n===this.playerPos&&o>2.8&&this.pathfinder.getDirection(i.pos.x,i.pos.z,this._flowDir)&&(h=this._flowDir.x,u=this._flowDir.z);const d=Math.hypot(i.knockVel.x,i.knockVel.z);let p=0,g=0;for(let A=0;A<this.zombies.length;A++){if(t===A)continue;const P=this.zombies[A];if(P.state!=="alive")continue;const L=i.pos.x-P.pos.x,v=i.pos.z-P.pos.z,y=i.radius+P.radius+.18,k=L*L+v*v;if(k>1e-4&&k<y*y){const F=Math.sqrt(k),H=(y-F)/y;p+=L/F*H*3.8,g+=v/F*H*3.8,d>4.6&&P.flinchTimer<=0&&(P.knockVel.x+=i.knockVel.x*.52,P.knockVel.z+=i.knockVel.z*.52,P.flinchTimer=.22,P.flinchTwist=Math.random()>.5?1:-1)}}const x=i.cryoTimer>0?.65:1;let m=1;if(i.ranged&&o<i.attackRange&&o>5?m=.25:!i.ranged&&o<i.attackRange*.9&&(m=.1),i.pos.x+=(h*i.speed*x*m+p+i.knockVel.x)*e,i.pos.z+=(u*i.speed*x*m+g+i.knockVel.z)*e,this._resolveCircleColliders(i.pos,i.radius)&&d>4.8&&!i.wallSlammed&&(i.wallSlammed=!0,i.knockVel.multiplyScalar(.15),this.vfx.spawnWallSpark(i.pos.clone().setY(1.1)),this.vfx.spawnDamageNumber(i.pos.clone().setY(1.8),35,!0,"WALL SLAM! +35"),this._damageZombie(i,35,!1,!1,this._v1.set(0,0,0),0,i.pos.clone().setY(1.1),!1,"chest"),i.state!=="alive"))continue;i.knockVel.multiplyScalar(Math.pow(.02,e));let _=Math.atan2(-h,-u)-i.yaw;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;i.yaw+=_*Math.min(1,e*7.5);let E=Math.atan2(-(this.playerPos.x-i.pos.x),-(this.playerPos.z-i.pos.z))-i.yaw;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;const T=Math.max(-.65,Math.min(.65,E));if(i.headLookYaw+=(T-i.headLookYaw)*Math.min(1,e*10),i.rig.root.position.set(i.pos.x,i.posY,i.pos.z),i.rig.root.rotation.y=i.yaw,i.animPhase+=e*(2.6+i.speed*x*1.15),i.isBoss&&i.specialAttack&&(i.specialTimer-=e,i.specialTimer<=0&&o<16)){i.specialTimer=i.specialCooldown,this._triggerBossSpecial(i);continue}i.attackTimer>0&&(i.attackTimer-=e),o<=i.attackRange&&i.attackTimer<=0&&(i.attackTimer=i.attackCooldown,i.ranged?(i.telegraphTimer=.42,this.vfx.spawnWarningRing(i.pos,1.4,.42,8702998),i.pendingAction=()=>{i.state==="alive"&&(i.attackAnim=1,this._fireSpitterAcid(i))}):i.typeId==="exploder"&&!i.isBoss?(i.telegraphTimer=.45,this.vfx.spawnWarningRing(i.pos,i.blastRadius,.45,16739072),i.pendingAction=()=>{i.state==="alive"&&this._killZombie(i,!1,!1,this._v1.set(0,0,0),"explosion")}):(i.attackAnim=1,n===this.playerPos?this._damagePlayer(i.damage,i.pos):this.arena.supplyCrate&&this.arena.supplyCrate.alive&&(this.arena.supplyCrate.hp=Math.max(0,this.arena.supplyCrate.hp-i.damage),this.arena.supplyCrate.hp<=0&&(this.arena.supplyCrate.alive=!1,this.arena.supplyCrate.mesh.visible=!1,this.vfx.spawnExplosion(this.arena.supplyCrate.pos,4))))),ls.updateZombie(i,e)}}_triggerBossSpecial(e){const t=e.specialAttack;if(t==="ground_slam"||t==="overlord_wrath"){const i=e.pos.clone(),n=t==="overlord_wrath"?6.8:5.6;e.telegraphTimer=.95,this.vfx.spawnWarningRing(i,n,.95,t==="overlord_wrath"?11032055:15680580),e.pendingAction=()=>{e.state==="alive"&&(this.vfx.spawnExplosion(i.clone().setY(.4),n,t==="overlord_wrath"?11032055:15680580),this.audio.playExplosion(),this.cameraRig.addShake(.7),this.playerPos.distanceTo(i)<n&&this._damagePlayer(e.damage,i))}}else if(t==="leap_pounce"){const i=this.playerPos.clone();e.telegraphTimer=.65,this.vfx.spawnWarningRing(i,2.8,.65,16096779),e.pendingAction=()=>{e.state==="alive"&&(e.pos.lerp(i,.78),this._resolveCircleColliders(e.pos,e.radius),this.vfx.spawnDustPuff(e.pos),this.playerPos.distanceTo(e.pos)<3&&this._damagePlayer(e.damage,e.pos))}}else if(t==="acid_mortar"){e.telegraphTimer=.7;for(let i=0;i<3;i++){const n=this.playerPos.clone().add(new R((i-1)*3,0,(Math.random()-.5)*2.5));this.vfx.spawnWarningRing(n,2.6,1.15,8702998),this.pendingBossEffects.push({timer:1.15,fn:()=>{this.vfx.spawnAcidSplash(n.clone().setY(.5)),this.vfx.spawnExplosion(n.clone().setY(.2),2.6,8702998),this.playerPos.distanceTo(n)<2.6&&this._damagePlayer(e.damage,n)}})}}else t==="summon_exploders"&&(e.telegraphTimer=.8,this.vfx.spawnWarningRing(e.pos,3.6,.8,16733440),e.pendingAction=()=>{if(e.state==="alive")for(let i=-1;i<=1;i+=2){const n=e.pos.clone().add(new R(i*2.2,0,1));this._resolveCircleColliders(n,.6),this._spawnNextZombie("exploder",n)}})}_updateBossEffects(e){for(let t=this.pendingBossEffects.length-1;t>=0;t--)this.pendingBossEffects[t].timer-=e,this.pendingBossEffects[t].timer<=0&&this.pendingBossEffects.splice(t,1)[0].fn()}_fireSpitterAcid(e){const t=e.pos.clone().setY(1.45*e.rig.root.scale.y),i=this.playerPos.clone().setY(1.1),n=new R().subVectors(i,t).normalize(),s=new z(new gt(.18,8,6),new qe({color:10741301}));s.position.copy(t),this.scene.add(s),this.projectiles.push({mesh:s,pos:t,vel:n.multiplyScalar(e.projectileSpeed),damage:e.damage,life:2.8,sourcePos:e.pos.clone()})}_updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const i=this.projectiles[t];i.life-=e,i.pos.addScaledVector(i.vel,e),i.mesh.position.copy(i.pos);let n=!1;if(i.pos.distanceTo(this._v1.set(this.playerPos.x,1.1,this.playerPos.z))<.72)this._damagePlayer(i.damage,i.sourcePos),this.vfx.spawnAcidSplash(i.pos),n=!0;else{const s=this.arena.colliders;for(let a=0;a<s.length;a++){const o=s[a];if(o.active!==!1&&i.pos.x>o.minX&&i.pos.x<o.maxX&&i.pos.z>o.minZ&&i.pos.z<o.maxZ&&i.pos.y<o.height){this.vfx.spawnAcidSplash(i.pos),n=!0;break}}}(n||i.life<=0)&&(this.scene.remove(i.mesh),this.projectiles.splice(t,1))}}_updateGrenades(e){const t=Dt.grenade;for(let i=this.grenades.length-1;i>=0;i--){const n=this.grenades[i];n.fuse-=e,n.vel.y-=14*e;const s=n.pos.x+n.vel.x*e,a=n.pos.z+n.vel.z*e;let o=!1;const l=this.arena.colliders;for(let u=0;u<l.length;u++){const d=l[u];if(!(d.active===!1||d.height<n.pos.y)&&s>d.minX-.18&&s<d.maxX+.18&&a>d.minZ-.18&&a<d.maxZ+.18){o=!0,n.vel.x*=-.45,n.vel.z*=-.45;break}}o||(n.pos.x=s,n.pos.z=a),n.pos.y+=n.vel.y*e,n.pos.y<.14&&(n.pos.y=.14,n.vel.y=Math.abs(n.vel.y)*.35,n.vel.x*=.65,n.vel.z*=.65);const c=this.arena.width/2-.3,h=this.arena.depth/2-.3;Math.abs(n.pos.x)>c&&(n.pos.x=Math.sign(n.pos.x)*c,n.vel.x*=-.5),Math.abs(n.pos.z)>h&&(n.pos.z=Math.sign(n.pos.z)*h,n.vel.z*=-.5),n.mesh.position.copy(n.pos),n.mesh.rotation.x+=e*8,n.mesh.rotation.z+=e*6,n.fuse<=0&&(this.scene.remove(n.mesh),this.grenades.splice(i,1),this._triggerExplosion(n.pos,t.blastRadius,t.damage,28,!0))}}_updateSentries(e){const t=Tt.sentryStats;for(let i=this.sentries.length-1;i>=0;i--){const n=this.sentries[i];if(n.lifetime-=e,n.cooldown>0&&(n.cooldown-=e),n.lifetime<=0||n.ammo<=0){this.scene.remove(n.model.root),this.sentries.splice(i,1);continue}let s=null,a=t.range;for(let o=0;o<this.zombies.length;o++){const l=this.zombies[o];if(l.state!=="alive")continue;const c=l.pos.distanceTo(n.pos);c<a&&this._hasLineOfSight(n.pos.x,1.1,n.pos.z,l.pos.x,1.1,l.pos.z,c)&&(a=c,s=l)}if(s){const o=s.pos.x-n.pos.x,l=s.pos.z-n.pos.z;let h=Math.atan2(-o,-l)-n.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;if(n.yaw+=h*Math.min(1,e*11),n.model.turretHead.rotation.y=n.yaw,n.cooldown<=0&&Math.abs(h)<.28){n.cooldown=1/n.fireRate,n.ammo--;const u=n.model.muzzle.getWorldPosition(this._v1),d=this._v2.set(s.pos.x,1.15,s.pos.z);this.vfx.spawnMuzzleFlash(u,"#22d3ee",.45),this.vfx.spawnTracer(u,d,"#22d3ee",.018,.07),this.audio.playShot("sentry"),this._damageZombie(s,t.damage,!1,!1,new R(o,0,l).normalize(),1.2,d.clone())}}}}_updatePickups(e){for(let t=this.pickups.length-1;t>=0;t--){const i=this.pickups[t];if(i.life-=e,i.mesh.rotation.y+=e*2.4,i.mesh.position.y=.35+Math.sin(performance.now()*.004+t)*.08,i.pos.distanceTo(this.playerPos)<1.35){if(i.type==="medkit")this.playerHp=Math.min(this.playerMaxHp,this.playerHp+30),this.vfx.spawnDamageNumber(this.playerPos.clone().setY(2),30,!1,"+30 HP");else{const n=this.getWeaponStats(this.save.equippedWeapon),s=this.ammoState[n.id];s&&!n.infiniteReserve&&(s.reserve=Math.min(n.reserveAmmo,s.reserve+n.magSize*2)),this.vfx.spawnDamageNumber(this.playerPos.clone().setY(2),0,!1,"+AMMO")}this.audio.playPickup(),this.scene.remove(i.mesh),this.pickups.splice(t,1);continue}i.life<=0&&(this.scene.remove(i.mesh),this.pickups.splice(t,1))}}_completeLevel(){this.input.setEnabled(!1),this.audio.stopAmbient(),document.exitPointerLock?.(),this.bot.enabled&&this.bot.levelsCleared++;const e=this.levelConfig.level,t=1+this.getPerkCount("bounty_hunter")*.3;let i=Math.round((pt.clearBonusBase+e*pt.clearBonusPerLevel)*t);this.arena?.supplyCrate&&this.arena.supplyCrate.alive&&(i+=150);const n=this.getCharacterUpgradeLevel("nano_shield");if(n>0&&this.playerMaxArmor>0&&(this.playerArmor=Math.min(this.playerMaxArmor,this.playerArmor+n*20)),this.addMoney(i),this.save.hp=this.playerHp,this.save.armor=this.playerArmor,this.gameMode==="endless"){if(this.endlessScore+=i,this.endlessWave>this.save.endlessBestWave&&(this.save.endlessBestWave=this.endlessWave),this.endlessScore>this.save.endlessBestScore&&(this.save.endlessBestScore=this.endlessScore),this.endlessWave++,tt.save(this.save),this._buildTitlePreview("shop"),(this.endlessWave-1)%pt.perkEveryLevels===0){this.mode="perk",this.pendingClearBonus=i;const a=this._rollPerks();this._lastOfferedPerks=a,this.ui.showPerkDraft(a)}else this.mode="shop",this.ui.showShop(i,!0);return}if(this.save.level>=pt.totalLevels){this.mode="victory",tt.save(this.save),this._buildTitlePreview(),this.ui.showVictory(this.save);return}const s=this.save.level;if(this.save.level++,this.save.highestLevel=Math.max(this.save.highestLevel,this.save.level),tt.save(this.save),this._buildTitlePreview("shop"),s%pt.perkEveryLevels===0){this.mode="perk",this.pendingClearBonus=i;const a=this._rollPerks();this._lastOfferedPerks=a,this.ui.showPerkDraft(a)}else this.mode="shop",this.ui.showShop(i,!1)}_rollPerks(){const e=[...P0.perks],t=[];for(let i=0;i<3&&e.length>0;i++){const n=Math.floor(Math.random()*e.length);t.push(e.splice(n,1)[0])}return t}selectPerk(e){this.save.perks[e]=(this.save.perks[e]||0)+1,e==="heavy_frame"&&(this.playerMaxHp=this.getPlayerMaxHp(),this.playerHp=Math.min(this.playerMaxHp,this.playerHp+25)),this.audio.playBuy(),tt.save(this.save),this.mode="shop",this.ui.showShop(this.pendingClearBonus,this.gameMode==="endless")}deployNextFromShop(){this.gameMode==="endless"?this._startWaveInternal(this.endlessWave):this.startLevel(this.save.level)}pauseGame(){this.mode==="playing"&&(this.mode="paused",this.input.setEnabled(!1),document.exitPointerLock?.(),this.ui.showPause())}resumeGame(){this.mode==="paused"&&(this.mode="playing",this.input.setEnabled(!0),this.ui.hidePause())}returnToTitle(){this.mode="title",this.input.setEnabled(!1),this.audio.stopAmbient(),document.exitPointerLock?.(),tt.save(this.save),this._buildTitlePreview(),this.ui.showTitle()}newRun(){this.save=tt.reset(),this.playerMaxHp=100,this.playerHp=100,this.playerArmor=0,this.playerMaxArmor=0,this._initAmmoState(),this.startLevel(1)}getHUDState(){const e=this.getWeaponStats(this.save.equippedWeapon),t=this.ammoState[e.id]||{mag:e.magSize,reserve:e.reserveAmmo},n=this.zombies.filter(o=>o.state==="alive").length+this.zombiesToSpawn.length;let s="",a=null;if(this.arena?.extractionZone){const o=Math.floor(this.arena.extractionZone.progress);s=`HOLD THE RELAY ${o}%`,a=o}else if(this.arena?.supplyCrate){const o=Math.max(0,Math.round(this.arena.supplyCrate.hp/this.arena.supplyCrate.maxHp*100));s=this.arena.supplyCrate.alive?`DEFEND CRATE ${o}%`:"CRATE LOST",a=o}else if(this.totalLevelZombies>0){const o=Math.min(100,Math.round(this.killsThisLevel/this.totalLevelZombies*100));s=`CLEAR SECTOR ${this.killsThisLevel}/${this.totalLevelZombies}`,a=o}return{hp:Math.ceil(this.playerHp),maxHp:this.playerMaxHp,armor:Math.ceil(this.playerArmor),maxArmor:this.playerMaxArmor,money:this.save.money,remaining:n,weaponName:e.name,mag:t.mag,magSize:e.magSize,reserve:e.infiniteReserve?"∞":t.reserve,lowAmmo:t.mag<=Math.max(2,Math.ceil(e.magSize*.22)),isReloading:this.isReloading,reloadRatio:this.isReloading?1-this.reloadTimer/this.reloadDuration:0,rollReadyRatio:this.rollCooldown>0?Math.max(0,1-this.rollCooldown/1.8):1,grenades:this.save.grenades,sentries:this.save.sentries,medkits:this.save.medkits,autoFire:this.save.settings.autoFire,aimAssistStrength:this.save.settings.aimAssistStrength||"low",comboCount:this.comboCount,comboMult:Math.min(5,1+Math.floor(this.comboCount/3)),comboRatio:this.comboTimer/4.5,objText:s,objProgress:a,fps:this.currentFps,botActive:this.bot.enabled}}}const Y0=document.getElementById("game-canvas"),mc=new jc,$0=new X0(Y0,mc);mc.attachGame($0);
