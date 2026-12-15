(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();function Dt(){return Math.max(1,window.visualViewport?.width||window.innerWidth)}function Ut(){return Math.max(1,window.visualViewport?.height||window.innerHeight)}function li(s){return s-(window.visualViewport?.offsetLeft||0)}function $t(s){return s-(window.visualViewport?.offsetTop||0)}const sh=[{id:"pistol",name:"M9 Tactical",shortName:"M9",category:"Sidearm",description:"Precision semi-auto with rapid handling and lethal headshot bonus.",mechanicHint:"2.5x Precision Headshots",unlockedByDefault:!0,price:0,damage:28,headshotMultiplier:2.5,fireRate:4.4,magSize:15,reserveAmmo:999,infiniteReserve:!0,reloadTime:1.1,range:44,spread:.013,pellets:1,knockback:1.5,recoil:.15,tracerColor:"#ffdf88",piercing:!1,shellEject:!0,firepowerCosts:[120,260,520],handlingCosts:[100,220,420],specialMod:{name:"Hollow-Point Crits",desc:"+45% headshot damage & bleed burst",cost:650,effect:"hollow_point"}},{id:"smg",name:"MP7 Viper",shortName:"MP7",category:"SMG",description:"High-RPM compact SMG with fast strafe mobility for shredding Runners.",mechanicHint:"+15% Move Speed while equipped",unlockedByDefault:!1,price:320,damage:21,headshotMultiplier:2,fireRate:11.8,magSize:36,reserveAmmo:288,infiniteReserve:!1,reloadTime:1.4,range:36,spread:.034,pellets:1,knockback:.9,recoil:.1,tracerColor:"#ffd166",piercing:!1,shellEject:!0,moveSpeedBonus:.15,firepowerCosts:[180,360,680],handlingCosts:[150,310,580],specialMod:{name:"Extended Twin-Mag",desc:"+18 mag size & +20% fire rate",cost:820,effect:"extended_drum"}},{id:"shotgun",name:"M870 Breacher",shortName:"M870",category:"Shotgun",description:"7-pellet pump shotgun with massive knockback and interruptible shell-by-shell reload.",mechanicHint:"Shell-by-shell reload (fire anytime)",unlockedByDefault:!1,price:650,damage:23,headshotMultiplier:1.9,fireRate:1.38,magSize:8,reserveAmmo:64,infiniteReserve:!1,reloadTime:.36,shellByShellReload:!0,range:23,spread:.085,pellets:7,knockback:6.2,recoil:.42,tracerColor:"#ff9e44",piercing:!1,shellEject:!0,firepowerCosts:[240,480,880],handlingCosts:[200,410,740],specialMod:{name:"Dragon's Breath",desc:"Incendiary shells burn targets over 3s",cost:1050,effect:"incendiary"}},{id:"rifle",name:"SCAR-H Striker",shortName:"SCAR",category:"Assault Rifle",description:"Hard-hitting tactical carbine that shreds Brute & Boss armor.",mechanicHint:"+25% Bonus vs Brutes & Bosses",unlockedByDefault:!1,price:1200,damage:44,headshotMultiplier:2.25,fireRate:7.5,magSize:30,reserveAmmo:240,infiniteReserve:!1,reloadTime:1.6,range:56,spread:.019,pellets:1,knockback:2.3,recoil:.17,tracerColor:"#ffe699",piercing:!1,shellEject:!0,heavyBonus:.25,firepowerCosts:[320,640,1150],handlingCosts:[260,520,940],specialMod:{name:"AP Tungsten Rounds",desc:"Bullets pierce 1 extra target",cost:1450,effect:"pierce_one"}},{id:"lmg",name:"M249 SAW",shortName:"SAW",category:"LMG",description:"Belt-fed suppression beast whose fire rate ramps up during sustained bursts.",mechanicHint:"Barrel Spin-Up (+28% RPM on hold)",unlockedByDefault:!1,price:2400,damage:39,headshotMultiplier:2,fireRate:9.6,magSize:90,reserveAmmo:360,infiniteReserve:!1,reloadTime:2.55,range:52,spread:.033,pellets:1,knockback:2.5,recoil:.15,tracerColor:"#ffb74d",piercing:!1,shellEject:!0,spinUp:!0,firepowerCosts:[450,880,1520],handlingCosts:[380,740,1280],specialMod:{name:"Incendiary Belt",desc:"+30 mag & ignites horde targets",cost:1950,effect:"incendiary_drum"}},{id:"railgun",name:"XR-9 Railgun",shortName:"RAIL",category:"Experimental",description:"Electromagnetic hyper-velocity cannon piercing entire zombie lines.",mechanicHint:"Full Line Pierce + Shockwave Impact",unlockedByDefault:!1,price:4500,damage:205,headshotMultiplier:2.6,fireRate:1.18,magSize:6,reserveAmmo:48,infiniteReserve:!1,reloadTime:2,range:78,spread:.003,pellets:1,knockback:6.8,recoil:.46,tracerColor:"#38bdf8",piercing:!0,shellEject:!1,firepowerCosts:[650,1250,2150],handlingCosts:[540,1020,1750],specialMod:{name:"Overcharge Coils",desc:"Impact triggers electric AoE shockwave",cost:2600,effect:"overcharge"}}],rh={damagePerFirepower:.24,magPerHandling:.18,reloadReductionPerHandling:.12,spreadReductionPerHandling:.14},ah={damage:80,range:3,arcDegrees:120,cooldown:.5,knockback:6.5},oh={name:"M67 Frag",damage:260,blastRadius:7,fuseTime:1.3,throwSpeed:15.8,throwUpward:6.2,knockback:11},It={weapons:sh,upgradeMultipliers:rh,melee:ah,grenade:oh},lh=[{id:"medkit",name:"Field Medkit",description:"Restores 60 HP instantly in combat.",price:75,maxCarry:5,healAmount:60},{id:"grenade",name:"M67 Frag Grenade",description:"High-explosive fragmentation grenade. Triggers barrel chain reactions.",price:90,maxCarry:6},{id:"sentry",name:"Auto-Sentry Turret",description:"Deployable tripod turret that tracks and shreds zombies automatically.",price:260,maxCarry:3},{id:"ammo_pack",name:"Full Ammo Resupply",description:"Refills reserve ammo and active magazine for all unlocked weapons to maximum.",price:100},{id:"armor_repair",name:"Armor Plate Repair",description:"Restores your equipped armor vest back to 100% durability.",price:85}],ch=[{level:0,name:"Civilian Jacket",maxArmor:0,price:0},{level:1,name:"Kevlar Vest",maxArmor:50,price:220},{level:2,name:"SWAT Plate Carrier",maxArmor:100,price:620},{level:3,name:"Juggernaut Rig",maxArmor:175,price:1450},{level:4,name:"Aegis Exo-Armor",maxArmor:260,price:3e3}],hh=85,dh=[{id:"vitality",name:"Combat Conditioning",shortLabel:"MAX HP",description:"Hardens endurance for +20 Max HP per tier (up to +80 HP).",effectPerTier:"+20 Max HP",maxLevel:4,prices:[240,520,980,1750]},{id:"agility",name:"Exo-Servos",shortLabel:"MOBILITY",description:"Boosts sprint speed by +7% and cuts dodge-roll cooldown by 12% per tier.",effectPerTier:"+7% Speed / -12% Roll CD",maxLevel:4,prices:[260,560,1050,1850]},{id:"tactical_rig",name:"Tactical Rig",shortLabel:"AMMO & RELOAD",description:"Expands reserve ammo capacity by +20% and speeds up reloads by +10% per tier.",effectPerTier:"+20% Reserve / +10% Reload",maxLevel:4,prices:[280,600,1120,1950]},{id:"nano_shield",name:"Nano-Weave Plating",shortLabel:"ARMOR TECH",description:"Improves armor damage absorption (+6%/tier) and regenerates +20 armor on wave clear.",effectPerTier:"+6% Absorb / +20 Wave Armor",maxLevel:4,prices:[320,680,1280,2200]}],uh={range:17.5,fireRate:6.8,damage:24,ammo:140,lifetime:50},Tt={items:lh,armorTiers:ch,armorRefillPrice:hh,characterUpgrades:dh,sentryStats:uh},fh=[{id:"ranger",name:"Tactical Olive",price:0,torso:"#4a5d44",pants:"#2f352b",vest:"#262c22",trim:"#84cc16",desc:"Standard field combat fatigues."},{id:"swat",name:"Night Ops",price:0,torso:"#2d3a50",pants:"#1d2433",vest:"#171e2b",trim:"#38bdf8",desc:"Urban tactical slate with cyan trim."},{id:"desert",name:"Desert Recon",price:0,torso:"#a18866",pants:"#6b5a42",vest:"#483d2f",trim:"#f59e0b",desc:"Arid-sector sand and tan armor."},{id:"crimson",name:"Hazard Unit",price:0,torso:"#992626",pants:"#303238",vest:"#202227",trim:"#f87171",desc:"Bio-containment crimson shell."},{id:"arctic",name:"Arctic Ghost",price:0,torso:"#dce4ef",pants:"#55647a",vest:"#3d4c61",trim:"#7dd3fc",desc:"High-contrast winter recon suit."},{id:"santa",name:"Santa Tactical",price:450,set:"christmas",torso:"#dc2626",pants:"#991b1b",vest:"#1f2937",trim:"#f8fafc",furTrim:!0,goldBuckle:!0,desc:"Holiday special: crimson fur-trimmed tactical coat with gold belt buckle."},{id:"elf",name:"Winter Elf Ops",price:400,set:"christmas",torso:"#15803d",pants:"#166534",vest:"#b91c1c",trim:"#facc15",furTrim:!0,desc:"Holiday special: pine-green ops coat with crimson vest and gold trim."},{id:"frost",name:"Cryo Vanguard",price:550,set:"christmas",torso:"#0ea5e9",pants:"#1e3a5f",vest:"#e0f2fe",trim:"#67e8f9",emissive:"#38bdf8",desc:"Glacial alloy plating with glowing cryo veins."},{id:"obsidian",name:"Carbon Gold Ops",price:900,torso:"#1f242d",pants:"#14181f",vest:"#2b303a",trim:"#fbbf24",goldPlates:!0,desc:"Matte carbon weave with brushed 24K gold armor plates."}],ph=[{id:"default",name:"Factory Matte",price:0,primary:"#333c48",secondary:"#4c5664",accent:"#38bdf8",desc:"Standard gunmetal tactical finish."},{id:"christmas_lights",name:"Christmas Lights",price:350,set:"christmas",primary:"#14532d",secondary:"#991b1b",accent:"#fde047",wrappedLights:!0,desc:"Wrapped in glowing multi-color holiday bulbs & cord across the barrel."},{id:"candy_cane",name:"Candy Cane Frost",price:300,set:"christmas",primary:"#ef4444",secondary:"#f8fafc",accent:"#7dd3fc",striped:!0,desc:"Festive red-and-white peppermint stripes with frosted ice rails."},{id:"cyber_neon",name:"Cyber Neon",price:500,primary:"#161d2b",secondary:"#26334d",accent:"#22d3ee",neonStrips:"#e879f9",desc:"Obsidian chassis laced with glowing teal & magenta energy strips."},{id:"gold_carbon",name:"Carbon Gold",price:750,primary:"#1c2026",secondary:"#f59e0b",accent:"#fde68a",metallic:!0,desc:"Woven carbon receiver with polished 24K gold barrel and sights."},{id:"biohazard",name:"Biohazard Acid",price:450,primary:"#262b23",secondary:"#eab308",accent:"#4ade80",neonStrips:"#4ade80",desc:"Hazard-yellow frame with glowing emerald bio-coolant tubes."}],mh=[{id:"light",name:"Light",color:"#f1c7a6"},{id:"tan",name:"Tan",color:"#d49c73"},{id:"olive",name:"Olive",color:"#c08960"},{id:"brown",name:"Brown",color:"#8d5838"},{id:"deep",name:"Deep",color:"#593522"}],gh=[{id:"helmet",name:"Combat Helmet",price:0},{id:"visor",name:"Spec-Ops Visor",price:0},{id:"cap",name:"Tactical Cap",price:0},{id:"none",name:"No Helmet",price:0},{id:"santa_hat",name:"Santa Hat",price:250,set:"christmas"},{id:"elf_cap",name:"Elf Ops Cap",price:250,set:"christmas"},{id:"halo_visor",name:"Cyber Holo-Visor",price:500}],vh=[{id:"cyan",name:"Cyber Cyan",color:"#38bdf8"},{id:"amber",name:"Amber",color:"#f59e0b"},{id:"crimson",name:"Crimson",color:"#ef4444"},{id:"emerald",name:"Bio Green",color:"#22c55e"},{id:"violet",name:"Ultraviolet",color:"#a855f7"},{id:"frost",name:"Holiday Snow",color:"#e0f2fe"}],ci={outfits:fh,gunSkins:ph,skinTones:mh,headgear:gh,accentColors:vh},xh=100,yh=2,_h=7,Mh=.72,bh=8,Sh=22,wh=.055,Th=.0045,Eh=1.42,Ah=.028,Ch=60,Rh=12,Ph=5,Lh=5,Ih={runner:2,spitter:5,brute:7,exploder:10},Dh={blackout:{label:"BLACKOUT",desc:"Power failed — rely on your weapon flashlight!"},runner_rush:{label:"RUNNER RUSH",desc:"High-speed infected swarm inbound!"},exploder_frenzy:{label:"EXPLODER FRENZY",desc:"Volatile infected & extra fuel barrels!"},hold_zone:{label:"HOLD EXTRACTION ZONE",desc:"Stand inside the glowing beacon to charge 100%!"},defend_crate:{label:"DEFEND SUPPLY CRATE",desc:"Protect the center supply drop for a $150 bonus!"}},Uh={1:{title:"First Contact",zombies:6,spawnInterval:1.75},3:{title:"Power Outage",modifier:"blackout"},5:{title:"The Butcher's Ward",bossIndex:0},8:{title:"Hold the Beacon",modifier:"hold_zone"},10:{title:"Subway Ambush",bossIndex:1},13:{title:"Supply Drop Defense",modifier:"defend_crate"},25:{title:"Plague Breach",bossIndex:2},50:{title:"Halfway Through Hell",bossIndex:3},75:{title:"Containment Failure",bossIndex:4},100:{title:"Final Extraction",bossIndex:4,extraBosses:1}},xt={totalLevels:xh,arenaCycleEvery:yh,baseZombieCount:_h,zombiesPerLevel:Mh,maxSimultaneousBase:bh,maxSimultaneousCap:Sh,hpScalePerLevel:wh,speedScalePerLevel:Th,maxSpeedMultiplier:Eh,damageScalePerLevel:Ah,clearBonusBase:Ch,clearBonusPerLevel:Rh,bossEveryLevels:Ph,perkEveryLevels:Lh,unlockLevels:Ih,modifiers:Dh,specialMilestones:Uh},Go="deadzone100_v5_save";function gn(){return{firepower:0,handling:0,mod:!1}}function Nh(){return{vitality:0,agility:0,tactical_rig:0,nano_shield:0}}function kh(s){return s==="off"||s==="low"||s==="medium"||s==="high"?s:s===!1?"off":"low"}function ii(s,e=0){const t=Number(s);return!Number.isFinite(t)||Number.isNaN(t)?Math.max(0,Math.floor(Number(e)||0)):Math.max(0,Math.floor(t))}function Xn(){return{version:5,level:1,highestLevel:1,money:150,totalKills:0,totalHeadshots:0,endlessBestWave:0,endlessBestScore:0,unlockedWeapons:["pistol"],equippedWeapon:"pistol",weaponUpgrades:{pistol:gn(),smg:gn(),shotgun:gn(),rifle:gn(),lmg:gn(),railgun:gn()},characterUpgrades:Nh(),ownedOutfits:["ranger","swat","desert","crimson","arctic"],ownedHeadgear:["helmet","visor","cap","none"],ownedGunSkins:["default"],perks:{},armorLevel:0,armor:0,hp:100,medkits:1,grenades:2,sentries:0,customization:{outfit:"swat",skin:"tan",headgear:"visor",accent:"cyan",gunSkin:"default"},hudLayout:{scale:1,positions:{}},settings:{autoFire:!0,aimAssistStrength:"low",graphicsQuality:"medium",fpsCap:120,autoScaleQuality:!0,haptics:!0,sensitivity:1,volume:.75}}}class rt{static load(){try{const e=localStorage.getItem(Go)||localStorage.getItem("deadzone100_v4_save")||localStorage.getItem("deadzone100_v3_save");if(!e)return Xn();const t=JSON.parse(e),i=Xn(),n={...i.weaponUpgrades};if(t.weaponUpgrades)for(const u of Object.keys(n)){const f=t.weaponUpgrades[u];typeof f=="object"&&f!==null&&(n[u]={...gn(),...f})}const r={...i.characterUpgrades};if(t.characterUpgrades&&typeof t.characterUpgrades=="object")for(const u of Object.keys(r)){const f=Number(t.characterUpgrades[u]);r[u]=Number.isFinite(f)?Math.max(0,Math.min(4,Math.floor(f))):0}const a=t.settings||{},o={...i.settings,...a,aimAssistStrength:kh(a.aimAssistStrength!==void 0?a.aimAssistStrength:a.aimAssist)};delete o.aimAssist;const l=t.hudLayout||a.hudLayout||{},c=Array.from(new Set([...i.ownedOutfits,...Array.isArray(t.ownedOutfits)?t.ownedOutfits:[]])),h=Array.from(new Set([...i.ownedHeadgear,...Array.isArray(t.ownedHeadgear)?t.ownedHeadgear:[]])),d=Array.from(new Set([...i.ownedGunSkins,...Array.isArray(t.ownedGunSkins)?t.ownedGunSkins:[]]));return{...i,...t,version:5,money:ii(t.money,i.money),weaponUpgrades:n,characterUpgrades:r,ownedOutfits:c,ownedHeadgear:h,ownedGunSkins:d,perks:{...t.perks||{}},customization:{...i.customization,...t.customization||{}},hudLayout:{scale:l.scale||1,positions:{...l.positions||{}}},settings:o}}catch{return Xn()}}static save(e){try{e&&typeof e=="object"&&(e.money=ii(e.money,0)),localStorage.setItem(Go,JSON.stringify(e))}catch{window.dispatchEvent(new Event("deadzone-save-error"))}}static reset(){const e=Xn();return this.save(e),e}}function Bh(s){return"data:image/svg+xml;utf8,"+encodeURIComponent(s.trim())}function Ct(s,e="#0c1622",t="#132436",i="#2dd4bf"){return Bh(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 64" width="96" height="64">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${e}"/>
      <stop offset="100%" stop-color="${t}"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="94" height="62" rx="9" fill="url(#bg)" stroke="${i}" stroke-opacity="0.45" stroke-width="1.5"/>
  <path d="M8 52 H88" stroke="${i}" stroke-opacity="0.16" stroke-width="1"/>
  ${s}
</svg>`)}class _i{static weapon(e,t=null){const i=t?.primary||"#475569",n=t?.secondary||"#94a3b8",r=t?.accent||"#38bdf8";let a="";return e==="pistol"?a=`
        <rect x="24" y="20" width="44" height="12" rx="2" fill="${n}" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="26" y="29" width="13" height="20" rx="2" transform="rotate(-10 26 29)" fill="${i}"/>
        <rect x="68" y="23" width="8" height="5" fill="${i}"/>
        <rect x="34" y="18" width="10" height="3" fill="${r}"/>
      `:e==="smg"?a=`
        <rect x="20" y="20" width="42" height="14" rx="2" fill="${i}" stroke="${n}" stroke-width="1.2"/>
        <rect x="62" y="24" width="16" height="5" fill="${n}"/>
        <rect x="44" y="34" width="8" height="19" rx="1.5" fill="${r}"/>
        <rect x="23" y="34" width="9" height="14" rx="1.5" fill="${i}"/>
        <rect x="34" y="15" width="14" height="5" rx="1" fill="${r}"/>
      `:e==="shotgun"?a=`
        <polygon points="10,30 28,25 28,36 12,42" fill="#854d0e"/>
        <rect x="27" y="23" width="24" height="12" rx="2" fill="${i}"/>
        <rect x="51" y="23" width="34" height="5" fill="${n}"/>
        <rect x="51" y="29" width="27" height="4" fill="${i}"/>
        <rect x="55" y="29" width="16" height="6" rx="1.5" fill="${r}"/>
      `:e==="rifle"?a=`
        <rect x="10" y="24" width="16" height="13" rx="2" fill="${i}"/>
        <rect x="26" y="22" width="30" height="13" rx="2" fill="${i}" stroke="${n}" stroke-width="1.2"/>
        <rect x="56" y="24" width="20" height="9" fill="${n}"/>
        <rect x="76" y="26" width="10" height="4" fill="${i}"/>
        <path d="M44 35 L49 52 L41 53 L37 35 Z" fill="${r}"/>
        <rect x="32" y="15" width="20" height="6" rx="2" fill="${n}"/>
        <circle cx="42" cy="18" r="2" fill="${r}"/>
      `:e==="lmg"?a=`
        <rect x="10" y="24" width="14" height="13" rx="2" fill="${i}"/>
        <rect x="24" y="20" width="36" height="16" rx="2" fill="${i}" stroke="${n}" stroke-width="1.4"/>
        <rect x="60" y="23" width="24" height="8" rx="2" fill="${n}"/>
        <rect x="36" y="36" width="18" height="15" rx="2" fill="${r}"/>
        <path d="M32 20 L35 14 L52 14 L55 20" fill="none" stroke="${n}" stroke-width="2.5"/>
      `:a=`
        <rect x="10" y="24" width="15" height="14" rx="2" fill="${i}"/>
        <rect x="25" y="20" width="28" height="16" rx="2" fill="${n}"/>
        <rect x="53" y="19" width="32" height="5" rx="1" fill="${i}"/>
        <rect x="53" y="31" width="32" height="5" rx="1" fill="${i}"/>
        <rect x="53" y="25" width="30" height="5" rx="1" fill="${r}"/>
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
      `),Ct(a,"#0b1521","#14263a",r)}static gunSkin(e){return this.weapon("rifle",e)}static upgradeTrack(e){return e==="firepower"?Ct(`
        <circle cx="48" cy="32" r="20" fill="#ef4444" fill-opacity="0.16" stroke="#ef4444" stroke-width="2"/>
        <path d="M48 15 L56 30 L50 30 L54 47 L40 31 L46 31 Z" fill="#f97316" stroke="#fde047" stroke-width="1.2"/>
      `,"#1c0e12","#2d1418","#f97316"):e==="handling"?Ct(`
        <circle cx="48" cy="32" r="19" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 4"/>
        <circle cx="48" cy="32" r="8" fill="#38bdf8" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2"/>
        <path d="M48 8 V18 M48 46 V56 M24 32 H34 M62 32 H72" stroke="#7dd3fc" stroke-width="2.2"/>
      `,"#0a1926","#112a40","#38bdf8"):Ct(`
      <polygon points="48,11 66,22 66,42 48,53 30,42 30,22" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="48,19 52,28 61,29 54,35 56,44 48,39 40,44 42,35 35,29 44,28" fill="#fde047"/>
    `,"#1f1608","#33240b","#f59e0b")}static supply(e){return e==="medkit"?Ct(`
        <rect x="26" y="16" width="44" height="34" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="40" y="10" width="16" height="7" rx="2" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
        <rect x="44" y="23" width="8" height="20" rx="1.5" fill="#dc2626"/>
        <rect x="38" y="29" width="20" height="8" rx="1.5" fill="#dc2626"/>
      `,"#0f1c1e","#1a2d33","#22c55e"):e==="grenade"?Ct(`
        <ellipse cx="48" cy="36" rx="15" ry="18" fill="#4d7c0f" stroke="#a3e635" stroke-width="1.5"/>
        <path d="M35 30 H61 M34 38 H62 M48 18 V54" stroke="#1a2e05" stroke-width="2"/>
        <rect x="43" y="12" width="10" height="7" rx="1.5" fill="#94a3b8"/>
        <circle cx="57" cy="14" r="4" fill="none" stroke="#facc15" stroke-width="2"/>
      `,"#171c0c","#263013","#a3e635"):e==="sentry"?Ct(`
        <path d="M48 34 L30 54 M48 34 L66 54 M48 34 L48 54" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
        <rect x="34" y="20" width="24" height="14" rx="3" fill="#475569" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="58" y="23" width="20" height="4" fill="#cbd5e1"/>
        <rect x="58" y="28" width="20" height="4" fill="#94a3b8"/>
        <circle cx="44" cy="18" r="4" fill="#38bdf8"/>
      `,"#0c1824","#162c40","#38bdf8"):e==="ammo_pack"?Ct(`
        <rect x="22" y="20" width="52" height="30" rx="4" fill="#3f6212" stroke="#eab308" stroke-width="1.8"/>
        <rect x="34" y="14" width="28" height="6" rx="2" fill="#4d7c0f" stroke="#eab308" stroke-width="1.2"/>
        <rect x="31" y="27" width="6" height="16" rx="2" fill="#facc15"/>
        <rect x="41" y="27" width="6" height="16" rx="2" fill="#facc15"/>
        <rect x="51" y="27" width="6" height="16" rx="2" fill="#facc15"/>
        <rect x="61" y="27" width="6" height="16" rx="2" fill="#facc15"/>
      `,"#1b1909","#2f290c","#facc15"):Ct(`
      <path d="M48 11 L68 18 V34 C68 45 58 52 48 56 C38 52 28 45 28 34 V18 Z" fill="#0ea5e9" fill-opacity="0.22" stroke="#38bdf8" stroke-width="2.2"/>
      <path d="M41 33 L46 38 L56 26" fill="none" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    `,"#0a1929","#112c46","#38bdf8")}static armor(e){const t=["#64748b","#38bdf8","#2dd4bf","#f59e0b","#a855f7"],i=t[Math.min(t.length-1,Math.max(0,e||0))];return Ct(`
      <path d="M48 10 L70 18 V33 C70 46 59 53 48 57 C37 53 26 46 26 33 V18 Z" fill="${i}" fill-opacity="0.22" stroke="${i}" stroke-width="2.4"/>
      <path d="M36 25 H60 M36 33 H60 M48 18 V49" stroke="${i}" stroke-opacity="0.65" stroke-width="2"/>
      <circle cx="48" cy="33" r="5" fill="${i}"/>
    `,"#0d1522","#17253b",i)}static characterUpgrade(e){return e==="vitality"?Ct(`
        <path d="M48 51 C48 51 25 38 25 23 C25 16 31 12 37 12 C42 12 46 15 48 19 C50 15 54 12 59 12 C65 12 71 16 71 23 C71 38 48 51 48 51 Z" fill="#ef4444" fill-opacity="0.28" stroke="#f87171" stroke-width="2.2"/>
        <path d="M34 31 H42 L45 24 L50 37 L53 31 H62" fill="none" stroke="#fecaca" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      `,"#200e14","#33151e","#f87171"):e==="agility"?Ct(`
        <path d="M22 42 L42 18 L52 28 L66 14" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M56 14 H66 V24" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M26 48 H70 M34 42 H62" stroke="#2dd4bf" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
      `,"#091a24","#102c3d","#2dd4bf"):e==="tactical_rig"?Ct(`
        <rect x="26" y="16" width="44" height="34" rx="5" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b" stroke-width="2"/>
        <rect x="32" y="24" width="9" height="18" rx="2" fill="#f59e0b"/>
        <rect x="43.5" y="24" width="9" height="18" rx="2" fill="#fbbf24"/>
        <rect x="55" y="24" width="9" height="18" rx="2" fill="#f59e0b"/>
        <path d="M36 16 V11 H60 V16" fill="none" stroke="#fcd34d" stroke-width="2.2"/>
      `,"#1d1508","#30230c","#f59e0b"):Ct(`
      <polygon points="48,10 68,21 68,43 48,54 28,43 28,21" fill="#a855f7" fill-opacity="0.2" stroke="#c084fc" stroke-width="2.2"/>
      <polygon points="48,18 60,25 60,39 48,46 36,39 36,25" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="1.8"/>
      <circle cx="48" cy="32" r="4" fill="#e9d5ff"/>
    `,"#181028","#281942","#c084fc")}static outfit(e){const t=e?.torso||"#334155",i=e?.vest||"#1e293b",n=e?.trim||"#38bdf8",r=e?.id==="santa",a=e?.id==="elf";return Ct(`
      <circle cx="48" cy="17" r="7" fill="#e2b490"/>
      ${r?'<polygon points="40,14 48,4 56,14" fill="#dc2626"/><rect x="39" y="13" width="18" height="3.5" rx="1.5" fill="#ffffff"/><circle cx="48" cy="4" r="2.6" fill="#ffffff"/>':""}
      ${a?'<polygon points="40,14 48,5 56,14" fill="#15803d"/><rect x="40" y="13" width="16" height="3" fill="#dc2626"/><circle cx="48" cy="5" r="2.2" fill="#facc15"/>':""}
      <path d="M32 27 L40 24 H56 L64 27 L67 44 H59 L57 33 V54 H39 V33 L37 44 H29 Z" fill="${t}" stroke="${n}" stroke-width="1.3"/>
      <rect x="40" y="27" width="16" height="17" rx="2" fill="${i}"/>
      ${e?.furTrim?'<rect x="38" y="45" width="20" height="4" rx="1.5" fill="#f8fafc"/>':""}
      ${e?.goldBuckle?'<rect x="44" y="40" width="8" height="5" rx="1" fill="#facc15"/>':""}
    `,"#0c1522","#162438",n)}static headgear(e){const t=e?.id||"helmet";return t==="santa_hat"?Ct(`
        <path d="M26 42 Q46 10 66 26 L56 42 Z" fill="#dc2626"/>
        <rect x="24" y="38" width="38" height="9" rx="4.5" fill="#f8fafc"/>
        <circle cx="66" cy="26" r="6" fill="#f8fafc"/>
      `,"#210d12","#35151c","#f87171"):t==="elf_cap"?Ct(`
        <polygon points="28,42 48,12 68,42" fill="#15803d"/>
        <rect x="27" y="38" width="42" height="8" rx="3" fill="#dc2626"/>
        <circle cx="48" cy="12" r="5" fill="#facc15"/>
      `,"#0d1f14","#153322","#4ade80"):t==="halo_visor"?Ct(`
        <path d="M26 36 C26 20 70 20 70 36 V44 H26 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="30" y="28" width="36" height="10" rx="4" fill="#22d3ee"/>
      `,"#0a1926","#112a40","#22d3ee"):Ct(`
      <path d="M28 40 C28 18 68 18 68 40 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.8"/>
      <rect x="34" y="31" width="28" height="7" rx="3" fill="${t==="visor"?"#38bdf8":"#1e293b"}"/>
    `,"#0e1622","#1a2738","#64748b")}}const Wo=["btn-fire","btn-reload","btn-knife","btn-roll","btn-ads","btn-grenade","btn-sentry","btn-medkit"];class zh{constructor(){this.game=null,this.settingsReturnTo="title",this.controlsReturnTo="title",this.shopTab="weapons",this.customizeTab="gunskins",this.displayedMoney=0,this.hitmarkerTimer=null,this.killSkullTimer=null,this.damageTimer=null,this.bannerTimer=null,this.radarCtx=null,this.screens={title:document.getElementById("screen-title"),hud:document.getElementById("hud"),shop:document.getElementById("screen-shop"),perks:document.getElementById("screen-perks"),levels:document.getElementById("screen-levels"),customize:document.getElementById("screen-customize"),controls:document.getElementById("screen-controls"),settings:document.getElementById("screen-settings"),hudEditor:document.getElementById("screen-hud-editor"),pause:document.getElementById("screen-pause"),gameover:document.getElementById("screen-gameover"),victory:document.getElementById("screen-victory")};const e=document.getElementById("threat-radar");e&&(this.radarCtx=e.getContext("2d"))}attachGame(e){this.game=e,this.displayedMoney=ii(e.save.money,0),this._bindButtons(),this._applySavedHudLayout(),this.showTitle()}_hideAllScreens(){Object.values(this.screens).forEach(e=>e&&e.classList.add("hidden"))}showTitle(){this._hideAllScreens(),this.screens.title?.classList.remove("hidden"),this.game?.setPreviewCameraMode?.("title");const e=this.game.save;e.money=ii(e.money,0);const t=document.getElementById("btn-continue");t&&(t.textContent=e.level>1?`CONTINUE (LVL ${e.level})`:"PLAY CAMPAIGN");const i=document.getElementById("title-stats");i&&(i.textContent=`HIGHEST LVL ${e.highestLevel}/100  •  KILLS ${e.totalKills}  •  CASH $${e.money}`);const n=document.getElementById("title-endless-best");n&&(n.textContent=e.endlessBestWave>0?`ENDLESS BEST: WAVE ${e.endlessBestWave} ($${e.endlessBestScore})`:"ENDLESS HORDE READY"),this.updateBotBadge(!!this.game.bot?.enabled)}updateBotBadge(e){const t=document.getElementById("bot-badge");t&&t.classList.toggle("hidden",!e);const i=document.getElementById("btn-bot-hud");i&&i.classList.toggle("active",e)}showHUD(e,t,i,n=null){this._hideAllScreens(),this.screens.hud?.classList.remove("hidden");const r=document.getElementById("hud-level");r&&(r.textContent=e);const a=document.getElementById("hud-arena");a&&(a.textContent=t),this.hideBossBar();const o=document.getElementById("wave-banner");if(o){const l=n?` • ${n.label}`:"";o.innerHTML=`<div class="wb-top">${e} — ${t.toUpperCase()}</div><div class="wb-sub">${i}${l}</div>`,o.classList.remove("hidden"),clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>o.classList.add("hidden"),2200)}}renderWeaponBar(e,t){const i=document.getElementById("weapon-bar");if(i){i.innerHTML="";for(const n of e){const r=It.weapons.find(o=>o.id===n);if(!r)continue;const a=document.createElement("button");a.className=`wbar-btn ${n===t?"active":""}`,a.textContent=r.shortName||r.name.slice(0,4).toUpperCase(),a.addEventListener("touchstart",o=>{o.preventDefault(),o.stopPropagation(),this.game.equipWeapon(n)},{passive:!1}),a.addEventListener("click",o=>{o.stopPropagation(),this.game.equipWeapon(n)}),i.appendChild(a)}}}updateHUD(e){const t=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),i=document.getElementById("hp-fill");i&&(i.style.width=`${t}%`);const n=document.getElementById("hp-text");n&&(n.textContent=`${e.hp}/${e.maxHp}`);const r=document.getElementById("low-hp-tunnel");r&&r.classList.toggle("active",t>0&&t<30);const a=e.maxArmor>0?Math.max(0,Math.min(100,e.armor/e.maxArmor*100)):0,o=document.getElementById("armor-fill");o&&(o.style.width=`${a}%`);const l=document.getElementById("armor-text");l&&(l.textContent=`${e.armor}/${e.maxArmor}`);const c=ii(e.money,0);if(this.displayedMoney!==c){const R=c-this.displayedMoney,N=Math.abs(R)<5?R:Math.round(R*.25);this.displayedMoney+=N}const h=document.getElementById("hud-money");h&&(h.textContent=`$${this.displayedMoney}`);const d=document.getElementById("hud-remaining");d&&(d.textContent=`HOSTILES: ${e.remaining}`);const u=document.getElementById("hud-weapon");u&&(u.textContent=e.weaponName);const f=document.getElementById("hud-ammo");f&&(f.textContent=e.isReloading?"RELOADING...":`${e.mag} / ${e.reserve}`,f.classList.toggle("low-ammo",e.lowAmmo&&!e.isReloading));const g=document.getElementById("cnt-grenade");g&&(g.textContent=e.grenades);const v=document.getElementById("cnt-sentry");v&&(v.textContent=e.sentries);const m=document.getElementById("cnt-medkit");m&&(m.textContent=e.medkits);const p=document.getElementById("autofire-pill");if(p){const R=(e.aimAssistStrength||"low").toUpperCase();p.textContent=e.autoFire?`AUTO-FIRE: ON • AA: ${R}`:`AUTO-FIRE: OFF • AA: ${R}`,p.classList.toggle("on",e.autoFire)}const M=document.getElementById("obj-bar-wrap"),_=document.getElementById("obj-bar-text"),S=document.getElementById("obj-bar-fill");M&&_&&S&&(e.objText?(M.classList.remove("hidden"),_.textContent=e.objText,S.style.width=`${Math.max(0,Math.min(100,e.objProgress??0))}%`):M.classList.add("hidden"));const w=document.getElementById("combo-badge");if(w)if(e.comboCount>=2){w.classList.remove("hidden");const R=document.getElementById("combo-mult"),N=document.getElementById("combo-count");R&&(R.textContent=`${e.comboMult}x`),N&&(N.textContent=`${e.comboCount} STREAK`)}else w.classList.add("hidden");const A=document.getElementById("btn-roll");A&&(A.style.opacity=e.rollReadyRatio>=.99?"1":"0.45");const E=document.getElementById("fps-badge");E&&(E.textContent=`${e.fps} FPS`)}updateCrosshair(e,t,i,n=0,r=1,a=1,o=null,l=null){const c=document.getElementById("crosshair");if(!c)return;c.classList.toggle("on-target",e),c.classList.toggle("auto-firing",i);const h=Math.round(6+t*16);if(c.style.setProperty("--gap",`${h}px`),o!==null&&l!==null&&Number.isFinite(o)&&Number.isFinite(l)){const g=document.getElementById("obj-bar-wrap"),v=g&&typeof g.getBoundingClientRect=="function"?g.getBoundingClientRect():null,m=v&&v.bottom>0?Math.max(88,$t(v.bottom)+26):92,p=Math.max(28,Math.min(Dt()-28,o)),M=Math.max(m,Math.min(Ut()-36,l));c.style.left=`${p.toFixed(1)}px`,c.style.top=`${M.toFixed(1)}px`;const _=document.getElementById("hitmarker");_&&(_.style.left=`${p.toFixed(1)}px`,_.style.top=`${M.toFixed(1)}px`);const S=document.getElementById("kill-skull");S&&(S.style.left=`${p.toFixed(1)}px`,S.style.top=`${(M+34).toFixed(1)}px`)}const d=document.getElementById("xhair-reload-ring");d&&(n>0?(d.style.opacity="1",d.style.strokeDashoffset=`${(138.2*(1-n)).toFixed(1)}`):d.style.opacity="0");const u=document.getElementById("xhair-ammo-arc");if(u){const v=Math.max(0,Math.min(1,r));u.style.strokeDashoffset=`${(36*(1-v)).toFixed(1)}`,u.style.stroke=v<.25?"#ef4444":"#22d3ee"}const f=document.getElementById("xhair-roll-arc");if(f){const v=Math.max(0,Math.min(1,a));f.style.strokeDashoffset=`${(36*(1-v)).toFixed(1)}`,f.style.stroke=v>=.99?"#2dd4bf":"#f59e0b"}}triggerHitmarker(e){const t=document.getElementById("hitmarker");t&&(t.classList.remove("hidden","headshot"),e&&t.classList.add("headshot"),clearTimeout(this.hitmarkerTimer),this.hitmarkerTimer=setTimeout(()=>t.classList.add("hidden"),130))}triggerKillSkull(e){const t=document.getElementById("kill-skull");t&&(t.classList.remove("hidden","headshot","pop"),t.offsetWidth,e&&t.classList.add("headshot"),t.classList.add("pop"),clearTimeout(this.killSkullTimer),this.killSkullTimer=setTimeout(()=>t.classList.add("hidden"),460))}triggerPlayerDamage(e){const t=document.getElementById("damage-vignette"),i=document.getElementById("damage-indicator");t?.classList.add("active"),i&&(i.style.transform=`translate(-50%, -50%) rotate(${e}deg)`,i.classList.add("active")),clearTimeout(this.damageTimer),this.damageTimer=setTimeout(()=>{t?.classList.remove("active"),i?.classList.remove("active")},380)}drawRadar(e,t,i,n,r,a){const o=this.radarCtx;if(!o||!i)return;const l=96,h=l-6*2,d=Math.min(h/i.width,h/i.depth),u=l/2,f=l/2;o.clearRect(0,0,l,l),o.fillStyle="rgba(13, 28, 34, 0.88)",o.fillRect(0,0,l,l);const g=i.width*d,v=i.depth*d;o.fillStyle="rgba(26, 56, 64, 0.72)",o.fillRect(u-g/2,f-v/2,g,v),o.strokeStyle="rgba(45, 212, 191, 0.65)",o.lineWidth=1.4,o.strokeRect(u-g/2,f-v/2,g,v);const m=w=>u+w*d,p=w=>f+w*d;o.fillStyle="rgba(9, 17, 22, 0.92)";const M=i.colliders||[];for(let w=0;w<M.length;w++){const A=M[w];A.active!==!1&&o.fillRect(m(A.minX),p(A.minZ),Math.max(2,(A.maxX-A.minX)*d),Math.max(2,(A.maxZ-A.minZ)*d))}if(i.extractionZone){const w=i.extractionZone;o.strokeStyle="#22d3ee",o.lineWidth=1.5,o.beginPath(),o.arc(m(w.pos.x),p(w.pos.z),w.radius*d,0,Math.PI*2),o.stroke()}i.supplyCrate&&i.supplyCrate.alive&&(o.fillStyle="#38bdf8",o.fillRect(m(i.supplyCrate.pos.x)-3,p(i.supplyCrate.pos.z)-3,6,6));for(let w=0;w<a.length;w++)o.fillStyle="#22c55e",o.fillRect(m(a[w].pos.x)-1.5,p(a[w].pos.z)-1.5,3,3);for(let w=0;w<r.length;w++)o.fillStyle="#67e8f9",o.beginPath(),o.arc(m(r[w].pos.x),p(r[w].pos.z),2.5,0,Math.PI*2),o.fill();for(let w=0;w<n.length;w++){const A=n[w];A.state==="alive"&&(o.fillStyle=A.isBoss?"#c084fc":A.isElite?"#fb923c":"#f43f5e",o.beginPath(),o.arc(m(A.pos.x),p(A.pos.z),A.isBoss?3.5:2.1,0,Math.PI*2),o.fill())}const _=m(e.x),S=p(e.z);o.save(),o.translate(_,S),o.rotate(-t),o.fillStyle="#5eead4",o.beginPath(),o.moveTo(0,-4.5),o.lineTo(-3.2,3.2),o.lineTo(3.2,3.2),o.closePath(),o.fill(),o.restore()}showBossBar(e,t,i){document.getElementById("boss-bar-wrap")?.classList.remove("hidden");const n=document.getElementById("boss-name");n&&(n.textContent=e),this.updateBossBar(t,i)}updateBossBar(e,t){const i=Math.max(0,Math.min(100,e/Math.max(1,t)*100)),n=document.getElementById("boss-hp-fill");n&&(n.style.width=`${i}%`)}hideBossBar(){document.getElementById("boss-bar-wrap")?.classList.add("hidden")}showPerkDraft(e){this._hideAllScreens(),this.screens.perks?.classList.remove("hidden");const t=document.getElementById("perk-cards");if(t){t.innerHTML="";for(const i of e){const n=this.game.getPerkCount(i.id),r=document.createElement("button");r.className="perk-card",r.innerHTML=`
        <div class="perk-icon">${i.icon||"★"}</div>
        <div class="perk-name">${i.name}</div>
        <div class="perk-desc">${i.description}</div>
        ${n>0?`<div class="perk-stack">OWNED: x${n}</div>`:""}
      `,r.onclick=()=>this.game.selectPerk(i.id),t.appendChild(r)}}}buyWeapon(e){const t=this.game.save,i=It.weapons.find(a=>a.id===e);if(!i||t.unlockedWeapons.includes(e))return!1;const n=i.price;if(!this.game.spendMoney(n))return!1;t.unlockedWeapons.push(e);const r=this.game.getWeaponStats(e);return this.game.ammoState[e]={mag:r.magSize,reserve:this.game.getReserveCapacity(i.reserveAmmo)},this.game.equipWeapon(e),this.game.audio.playBuy(),rt.save(t),!0}buyWeaponFirepower(e){const t=this.game.save,i=It.weapons.find(a=>a.id===e),n=t.weaponUpgrades?.[e];if(!i||!n||!t.unlockedWeapons.includes(e))return!1;const r=i.firepowerCosts[n.firepower];return r===void 0||!this.game.spendMoney(r)?!1:(n.firepower++,this.game.audio.playBuy(),this.game.previewWeapon(e),rt.save(t),!0)}buyWeaponHandling(e){const t=this.game.save,i=It.weapons.find(o=>o.id===e),n=t.weaponUpgrades?.[e];if(!i||!n||!t.unlockedWeapons.includes(e))return!1;const r=i.handlingCosts[n.handling];if(r===void 0||!this.game.spendMoney(r))return!1;n.handling++;const a=this.game.getWeaponStats(e);return this.game.ammoState[e]&&(this.game.ammoState[e].mag=a.magSize),this.game.audio.playBuy(),this.game.previewWeapon(e),rt.save(t),!0}buyWeaponMod(e){const t=this.game.save,i=It.weapons.find(a=>a.id===e),n=t.weaponUpgrades?.[e];if(!i||!i.specialMod||!n||n.mod||!t.unlockedWeapons.includes(e)||!this.game.spendMoney(i.specialMod.cost))return!1;n.mod=!0;const r=this.game.getWeaponStats(e);return this.game.ammoState[e]&&(this.game.ammoState[e].mag=r.magSize),this.game.audio.playBuy(),this.game.previewWeapon(e),rt.save(t),!0}buySupply(e){const t=this.game.save,i=Tt.items.find(n=>n.id===e);return!i||e==="grenade"&&t.grenades>=i.maxCarry||e==="sentry"&&t.sentries>=i.maxCarry||e==="medkit"&&t.medkits>=i.maxCarry||e==="armor_repair"&&(this.game.playerMaxArmor<=0||this.game.playerArmor>=this.game.playerMaxArmor)||!this.game.spendMoney(i.price)?!1:(e==="grenade"?t.grenades++:e==="sentry"?t.sentries++:e==="medkit"?t.medkits++:e==="ammo_pack"?this.game.refillAllAmmo():e==="armor_repair"&&(this.game.playerArmor=this.game.playerMaxArmor),this.game.audio.playBuy(),rt.save(t),!0)}buyNextArmorTier(){const e=this.game.save,t=Tt.armorTiers[e.armorLevel+1];return!t||!this.game.spendMoney(t.price)?!1:(e.armorLevel++,this.game.playerMaxArmor=t.maxArmor,this.game.playerArmor=t.maxArmor,e.armor=t.maxArmor,this.game.audio.playBuy(),rt.save(e),!0)}buyCharacterUpgrade(e){const t=this.game.save,i=(Tt.characterUpgrades||[]).find(a=>a.id===e);if(!i)return!1;t.characterUpgrades||(t.characterUpgrades={vitality:0,agility:0,tactical_rig:0,nano_shield:0});const n=t.characterUpgrades[e]||0,r=i.prices[n];return r===void 0||!this.game.spendMoney(r)?!1:(t.characterUpgrades[e]=n+1,this.game.playerMaxHp=this.game.getPlayerMaxHp(),e==="vitality"&&(this.game.playerHp=Math.min(this.game.playerMaxHp,this.game.playerHp+20)),e==="tactical_rig"&&this.game.refillAllAmmo(),this.game.audio.playBuy(),rt.save(t),!0)}buyOrEquipGunSkin(e){const t=this.game.save,i=(ci.gunSkins||[]).find(n=>n.id===e);if(!i)return!1;if(Array.isArray(t.ownedGunSkins)||(t.ownedGunSkins=["default"]),!t.ownedGunSkins.includes(e)){if(!this.game.spendMoney(i.price||0))return!1;t.ownedGunSkins.push(e),this.game.audio.playBuy()}return t.customization.gunSkin=e,this.game.refreshPreviewSurvivor(),rt.save(t),!0}buyOrEquipOutfit(e){const t=this.game.save,i=(ci.outfits||[]).find(n=>n.id===e);if(!i)return!1;if(Array.isArray(t.ownedOutfits)||(t.ownedOutfits=["ranger","swat","desert","crimson","arctic"]),!t.ownedOutfits.includes(e)){if(!this.game.spendMoney(i.price||0))return!1;t.ownedOutfits.push(e),this.game.audio.playBuy()}return t.customization.outfit=e,this.game.refreshPreviewSurvivor(),rt.save(t),!0}buyOrEquipHeadgear(e){const t=this.game.save,i=(ci.headgear||[]).find(n=>n.id===e);if(!i)return!1;if(Array.isArray(t.ownedHeadgear)||(t.ownedHeadgear=["helmet","visor","cap","none"]),!t.ownedHeadgear.includes(e)){if(!this.game.spendMoney(i.price||0))return!1;t.ownedHeadgear.push(e),this.game.audio.playBuy()}return t.customization.headgear=e,this.game.refreshPreviewSurvivor(),rt.save(t),!0}showShop(e=0,t=!1){this._hideAllScreens(),this.screens.shop?.classList.remove("hidden"),this.game?.setPreviewCameraMode?.("shop");const i=t?`ENDLESS WAVE ${this.game.endlessWave}`:`LEVEL ${this.game.save.level}`,n=document.getElementById("shop-title");n&&(n.textContent=e>0?`SECTOR CLEAR (+$${e}) — ARMORY`:"ARMORY");const r=document.getElementById("btn-next-level");r&&(r.textContent=`DEPLOY ${i} ▶`),this.game.previewWeapon(this.game.save.equippedWeapon),this._renderShop()}_renderShop(){const e=this.game.save;e.money=ii(e.money,0);const t=document.getElementById("shop-money");t&&(t.textContent=`$${e.money}`),document.getElementById("tab-weapons")?.classList.toggle("active",this.shopTab==="weapons"),document.getElementById("tab-character")?.classList.toggle("active",this.shopTab==="character"),document.getElementById("tab-supplies")?.classList.toggle("active",this.shopTab==="supplies");const i=document.getElementById("shop-grid");if(!i)return;i.innerHTML="";const n=(ci.gunSkins||[]).find(r=>r.id===e.customization?.gunSkin)||null;if(this.shopTab==="weapons"){const r=this.game.getWeaponStats(e.equippedWeapon);for(const a of It.weapons){const o=e.unlockedWeapons.includes(a.id),l=e.equippedWeapon===a.id,c=this.game.getWeaponStats(a.id),h=a.firepowerCosts[c.firepowerLevel],d=a.handlingCosts[c.handlingLevel],u=c.damage-r.damage,f=+(c.fireRate-r.fireRate).toFixed(1),g=c.magSize-r.magSize,v=(_,S,w,A)=>{const E=Math.min(100,Math.round(S/w*100)),R=A>0?`<span class="stat-up">+${A}</span>`:A<0?`<span class="stat-dn">${A}</span>`:"";return`
            <div class="stat-bar-row">
              <span>${_}</span>
              <div class="stat-track"><div class="stat-fill" style="width:${E}%"></div></div>
              <span class="stat-val">${S} ${R}</span>
            </div>`},m=document.createElement("div");m.className=`shop-card ${l?"equipped":""}`,m.onclick=()=>this.game.previewWeapon(a.id);const p=_i.weapon(a.id,n);m.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${p}" alt="${a.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${a.name}</div>
                <div class="sc-tag">${l?"EQUIPPED":o?"OWNED":`$${a.price}`}</div>
              </div>
              <div class="sc-desc">${a.description}</div>
            </div>
          </div>
          <div class="stat-bars">
            ${v("DMG",c.damage,260,l?0:u)}
            ${v("ROF",+c.fireRate.toFixed(1),15,l?0:f)}
            ${v("MAG",c.magSize,130,l?0:g)}
          </div>
          <div class="sc-actions"></div>
        `;const M=m.querySelector(".sc-actions");if(o){if(!l){const w=document.createElement("button");w.className="btn btn-secondary btn-sm",w.textContent="EQUIP",w.onclick=A=>{A.stopPropagation(),this.game.equipWeapon(a.id),rt.save(e),this._renderShop()},M.appendChild(w)}const _=document.createElement("button");_.className="btn btn-accent btn-sm btn-with-icon",_.innerHTML=`<img class="btn-mini-ico" src="${_i.upgradeTrack("firepower")}" alt="" /><span>${h!==void 0?`FP ${c.firepowerLevel+1} $${h}`:"FP MAX"}</span>`,_.disabled=h===void 0||e.money<h,_.onclick=w=>{w.stopPropagation(),this.buyWeaponFirepower(a.id)&&this._renderShop()},M.appendChild(_);const S=document.createElement("button");if(S.className="btn btn-accent btn-sm btn-with-icon",S.innerHTML=`<img class="btn-mini-ico" src="${_i.upgradeTrack("handling")}" alt="" /><span>${d!==void 0?`HND ${c.handlingLevel+1} $${d}`:"HND MAX"}</span>`,S.disabled=d===void 0||e.money<d,S.onclick=w=>{w.stopPropagation(),this.buyWeaponHandling(a.id)&&this._renderShop()},M.appendChild(S),a.specialMod){const w=document.createElement("button");w.className="btn btn-mod btn-sm btn-with-icon",w.innerHTML=`<img class="btn-mini-ico" src="${_i.upgradeTrack("mod")}" alt="" /><span>${c.hasMod?`✓ ${a.specialMod.name}`:`${a.specialMod.name} $${a.specialMod.cost}`}</span>`,w.disabled=c.hasMod||e.money<a.specialMod.cost,w.onclick=A=>{A.stopPropagation(),this.buyWeaponMod(a.id)&&this._renderShop()},M.appendChild(w)}}else{const _=document.createElement("button");_.className="btn btn-primary btn-sm",_.textContent=`BUY $${a.price}`,_.disabled=e.money<a.price,_.onclick=S=>{S.stopPropagation(),this.buyWeapon(a.id)&&this._renderShop()},M.appendChild(_)}i.appendChild(m)}}else if(this.shopTab==="character")for(const r of Tt.characterUpgrades||[]){const a=e.characterUpgrades?.[r.id]||0,o=r.prices[a],l=o===void 0,c=Array.from({length:r.maxLevel},(u,f)=>`<span class="tier-pip ${f<a?"filled":""}"></span>`).join(""),h=document.createElement("div");h.className=`shop-card ${l?"equipped":""}`,h.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${_i.characterUpgrade(r.id)}" alt="${r.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${r.name}</div>
                <div class="sc-tag">${l?"MAXED":`$${o}`}</div>
              </div>
              <div class="sc-desc">${r.description}</div>
              <div class="tier-row">
                <span class="tier-label">TIER ${a}/${r.maxLevel} • ${r.effectPerTier}</span>
                <div class="tier-pips">${c}</div>
              </div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const d=document.createElement("button");d.className="btn btn-accent btn-sm",d.textContent=l?"MAX LEVEL":`UPGRADE TIER ${a+1} — $${o}`,d.disabled=l||e.money<o,d.onclick=()=>{this.buyCharacterUpgrade(r.id)&&this._renderShop()},h.querySelector(".sc-actions").appendChild(d),i.appendChild(h)}else{for(const l of Tt.items){const c=document.createElement("div");c.className="shop-card";let h="",d=e.money>=l.price;l.id==="grenade"?(h=`OWNED: ${e.grenades}/${l.maxCarry}`,e.grenades>=l.maxCarry&&(d=!1)):l.id==="sentry"?(h=`OWNED: ${e.sentries}/${l.maxCarry}`,e.sentries>=l.maxCarry&&(d=!1)):l.id==="medkit"?(h=`OWNED: ${e.medkits}/${l.maxCarry}`,e.medkits>=l.maxCarry&&(d=!1)):l.id==="armor_repair"?(h=this.game.playerMaxArmor>0?`ARMOR: ${Math.ceil(this.game.playerArmor)}/${this.game.playerMaxArmor}`:"EQUIP AN ARMOR VEST FIRST",(this.game.playerMaxArmor<=0||this.game.playerArmor>=this.game.playerMaxArmor)&&(d=!1)):l.id==="ammo_pack"&&(h="REFILLS ALL UNLOCKED GUNS"),c.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${_i.supply(l.id)}" alt="${l.name}" />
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
        `;const u=document.createElement("button");u.className="btn btn-primary btn-sm",u.textContent=`BUY $${l.price}`,u.disabled=!d,u.onclick=()=>{this.buySupply(l.id)&&this._renderShop()},c.querySelector(".sc-actions").appendChild(u),i.appendChild(c)}const r=Tt.armorTiers[e.armorLevel+1],a=Tt.armorTiers[e.armorLevel]||Tt.armorTiers[0],o=document.createElement("div");if(o.className=`shop-card ${r?"":"equipped"}`,o.innerHTML=`
        <div class="sc-top-visual">
          <img class="sc-thumb" src="${_i.armor(r?r.level:a.level)}" alt="Armor" />
          <div class="sc-title-block">
            <div class="sc-head">
              <div class="sc-name">${r?r.name:a.name+" (MAX)"}</div>
              <div class="sc-tag">${r?`$${r.price}`:"MAXED"}</div>
            </div>
            <div class="sc-desc">Armor Capacity: ${a.maxArmor}${r?` → ${r.maxArmor} SH`:" SH (MAX)"}</div>
          </div>
        </div>
        <div class="sc-actions"></div>
      `,r){const l=document.createElement("button");l.className="btn btn-accent btn-sm",l.textContent=`UPGRADE ARMOR $${r.price}`,l.disabled=e.money<r.price,l.onclick=()=>{this.buyNextArmorTier()&&this._renderShop()},o.querySelector(".sc-actions").appendChild(l)}i.appendChild(o)}}showLevels(){this._hideAllScreens(),this.screens.levels?.classList.remove("hidden");const e=document.getElementById("levels-grid");if(!e)return;e.innerHTML="";const t=this.game.save.highestLevel||1;for(let i=1;i<=xt.totalLevels;i++){const n=i<=t,r=i%xt.bossEveryLevels===0,a=document.createElement("button");a.className=`lvl-cell ${n?"unlocked":"locked"} ${r?"boss":""} ${i===this.game.save.level?"current":""}`,a.disabled=!n,a.textContent=r?`${i}★`:`${i}`,n&&(a.onclick=()=>this.game.startLevel(i)),e.appendChild(a)}}showCustomize(){this._hideAllScreens(),this.screens.customize?.classList.remove("hidden"),this.game?.setPreviewCameraMode?.("customize"),this._renderCustomize()}_renderCustomize(){const e=this.game.save;e.money=ii(e.money,0);const t=e.customization,i=document.getElementById("cust-money");i&&(i.textContent=`$${e.money}`),document.getElementById("ctab-gunskins")?.classList.toggle("active",this.customizeTab==="gunskins"),document.getElementById("ctab-outfits")?.classList.toggle("active",this.customizeTab==="outfits"),document.getElementById("ctab-gear")?.classList.toggle("active",this.customizeTab==="gear");const n=document.getElementById("cust-content");if(n)if(n.innerHTML="",this.customizeTab==="gunskins"){const r=Array.isArray(e.ownedGunSkins)?e.ownedGunSkins:["default"];for(const a of ci.gunSkins||[]){const o=r.includes(a.id)||(a.price||0)===0,l=(t.gunSkin||"default")===a.id,c=a.set==="christmas"?'<span class="holiday-pill">🎄 CHRISTMAS SET</span>':"",h=document.createElement("div");h.className=`shop-card ${l?"equipped":""}`,h.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${_i.gunSkin(a)}" alt="${a.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${a.name} ${c}</div>
                <div class="sc-tag">${l?"EQUIPPED":o?"OWNED":`$${a.price}`}</div>
              </div>
              <div class="sc-desc">${a.desc||""}</div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const d=document.createElement("button");d.className=l?"btn btn-secondary btn-sm":o?"btn btn-accent btn-sm":"btn btn-primary btn-sm",d.textContent=l?"EQUIPPED":o?"EQUIP SKIN":`BUY SKIN $${a.price}`,d.disabled=l||!o&&e.money<a.price,d.onclick=()=>{this.buyOrEquipGunSkin(a.id)&&this._renderCustomize()},h.querySelector(".sc-actions").appendChild(d),n.appendChild(h)}}else if(this.customizeTab==="outfits"){const r=Array.isArray(e.ownedOutfits)?e.ownedOutfits:["ranger","swat","desert","crimson","arctic"];for(const a of ci.outfits||[]){const o=r.includes(a.id)||(a.price||0)===0,l=t.outfit===a.id,c=a.set==="christmas"?'<span class="holiday-pill">🎄 CHRISTMAS SET</span>':"",h=document.createElement("div");h.className=`shop-card ${l?"equipped":""}`,h.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${_i.outfit(a)}" alt="${a.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${a.name} ${c}</div>
                <div class="sc-tag">${l?"EQUIPPED":o?"OWNED":`$${a.price}`}</div>
              </div>
              <div class="sc-desc">${a.desc||""}</div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const d=document.createElement("button");d.className=l?"btn btn-secondary btn-sm":o?"btn btn-accent btn-sm":"btn btn-primary btn-sm",d.textContent=l?"EQUIPPED":o?"EQUIP OUTFIT":`BUY OUTFIT $${a.price}`,d.disabled=l||!o&&e.money<a.price,d.onclick=()=>{this.buyOrEquipOutfit(a.id)&&this._renderCustomize()},h.querySelector(".sc-actions").appendChild(d),n.appendChild(h)}}else{const r=Array.isArray(e.ownedHeadgear)?e.ownedHeadgear:["helmet","visor","cap","none"];for(const o of ci.headgear||[]){const l=r.includes(o.id)||(o.price||0)===0,c=t.headgear===o.id,h=o.set==="christmas"?'<span class="holiday-pill">🎄 CHRISTMAS</span>':"",d=document.createElement("div");d.className=`shop-card ${c?"equipped":""}`,d.innerHTML=`
          <div class="sc-top-visual">
            <img class="sc-thumb" src="${_i.headgear(o)}" alt="${o.name}" />
            <div class="sc-title-block">
              <div class="sc-head">
                <div class="sc-name">${o.name} ${h}</div>
                <div class="sc-tag">${c?"EQUIPPED":l?"OWNED":`$${o.price}`}</div>
              </div>
            </div>
          </div>
          <div class="sc-actions"></div>
        `;const u=document.createElement("button");u.className=c?"btn btn-secondary btn-sm":l?"btn btn-accent btn-sm":"btn btn-primary btn-sm",u.textContent=c?"EQUIPPED":l?"EQUIP":`BUY $${o.price}`,u.disabled=c||!l&&e.money<o.price,u.onclick=()=>{this.buyOrEquipHeadgear(o.id)&&this._renderCustomize()},d.querySelector(".sc-actions").appendChild(u),n.appendChild(d)}const a=(o,l,c)=>{const h=document.createElement("div");h.className="shop-card",h.innerHTML=`<div class="sc-name" style="margin-bottom:8px;">${o}</div><div class="swatches"></div>`;const d=h.querySelector(".swatches");for(const u of l||[]){const f=document.createElement("button");f.className=`swatch ${t[c]===u.id?"active":""}`,f.style.background=u.color,f.title=u.name,f.setAttribute("aria-label",u.name),f.onclick=()=>{t[c]=u.id,rt.save(e),this.game.refreshPreviewSurvivor(),this._renderCustomize()},d.appendChild(f)}n.appendChild(h)};a("SKIN TONE",ci.skinTones,"skin"),a("VISOR / ACCENT GLOW",ci.accentColors,"accent")}}showControls(e="title"){this.controlsReturnTo=e,this._hideAllScreens(),this.screens.controls?.classList.remove("hidden")}showSettings(e="title"){this.settingsReturnTo=e,this._hideAllScreens(),this.screens.settings?.classList.remove("hidden");const t=this.game.save.settings,i=(a,o,l="value")=>{const c=document.getElementById(a);c&&(c[l]=o)};i("set-autofire",!!t.autoFire,"checked"),i("set-aimassist",t.aimAssistStrength||"low","value"),i("set-haptics",t.haptics!==!1,"checked"),i("set-autoscale",t.autoScaleQuality!==!1,"checked"),i("set-fps",String(t.fpsCap||120),"value"),i("set-quality",t.graphicsQuality,"value"),i("set-sens",t.sensitivity,"value"),i("set-vol",t.volume,"value");const n=document.getElementById("set-sens-val");n&&(n.textContent=`${Math.round(t.sensitivity*100)}%`);const r=document.getElementById("set-vol-val");r&&(r.textContent=`${Math.round(t.volume*100)}%`)}_getHudLayout(){return this.game.save.hudLayout||(this.game.save.hudLayout={scale:1,positions:{}}),this.game.save.hudLayout.positions||(this.game.save.hudLayout.positions={}),this.game.save.hudLayout}_applySavedHudLayout(){const e=this._getHudLayout(),t=e.scale||1;for(const i of Wo){const n=document.getElementById(i);if(!n)continue;const r=getComputedStyle(n),a=Math.max(t,44/(parseFloat(r.width)||44),44/(parseFloat(r.height)||44));n.style.transform=`scale(${a})`;const o=e.positions[i];o?(n.style.left=`${o.x}%`,n.style.top=`${o.y}%`,n.style.right="auto",n.style.bottom="auto"):(n.style.left="",n.style.top="",n.style.right="",n.style.bottom=""),this._clampIPhoneControl(n)}}_clampIPhoneControl(e){if(!e.getClientRects().length)return;const t=document.getElementById("iphone-viewport"),i=getComputedStyle(t),n=u=>parseFloat(i.getPropertyValue(`--safe-${u}`))||0,r=e.getBoundingClientRect(),a=li(r.left),o=$t(r.top),l=Math.max(n("left")+6,Math.min(Dt()-n("right")-r.width-6,a)),c=e.classList.contains("hud-drag-proxy")?document.querySelector(".hud-editor-bar")?.getBoundingClientRect():null,h=c?Math.max(n("top")+6,$t(c.bottom)+8):n("top")+6,d=Math.max(h,Math.min(Ut()-n("bottom")-r.height-6,o));e.style.left=`${l}px`,e.style.top=`${d}px`,e.style.right="auto",e.style.bottom="auto"}showHudEditor(){this._hideAllScreens(),this.screens.hudEditor?.classList.remove("hidden");const e=document.getElementById("hud-editor-stage");if(!e)return;e.innerHTML="";const t=this._getHudLayout(),i=document.getElementById("hud-scale-slider"),n=document.getElementById("hud-scale-val");i&&(i.value=t.scale||1),n&&(n.textContent=`${Math.round((t.scale||1)*100)}%`);const r={"btn-fire":{x:84,y:66,text:"FIRE"},"btn-ads":{x:85,y:48,text:"ADS"},"btn-roll":{x:73,y:76,text:"ROLL"},"btn-reload":{x:74,y:56,text:"RLD"},"btn-knife":{x:64,y:68,text:"KNIFE"},"btn-grenade":{x:54,y:78,text:"GRN"},"btn-sentry":{x:45,y:78,text:"SNT"},"btn-medkit":{x:36,y:78,text:"MED"}},a=[];for(const o of Wo){const l=t.positions[o]||r[o],c=document.createElement("div");c.className=`hud-drag-proxy ${o==="btn-fire"?"proxy-fire":""}`,c.textContent=r[o].text,c.style.left=`${l.x}%`,c.style.top=`${l.y}%`,c.style.transform=`scale(${t.scale||1})`,c.dataset.btnId=o;let h=!1;const d=(u,f)=>{const g=Math.max(5,Math.min(92,u/Dt()*100)),v=Math.max(15,Math.min(88,f/Ut()*100));c.style.left=`${g.toFixed(1)}%`,c.style.top=`${v.toFixed(1)}%`,t.positions[o]={x:+g.toFixed(1),y:+v.toFixed(1)},this._clampIPhoneControl(c),t.positions[o]={x:+(parseFloat(c.style.left)/Dt()*100).toFixed(1),y:+(parseFloat(c.style.top)/Ut()*100).toFixed(1)}};c.addEventListener("pointerdown",u=>{u.preventDefault(),h=!0,c.setPointerCapture?.(u.pointerId)}),c.addEventListener("pointermove",u=>{h&&d(li(u.clientX),$t(u.clientY))}),c.addEventListener("pointerup",()=>{h=!1}),c.addEventListener("pointercancel",()=>{h=!1}),e.appendChild(c),this._clampIPhoneControl(c),a.push(c)}i&&(i.oninput=o=>{const l=parseFloat(o.target.value);t.scale=l,n&&(n.textContent=`${Math.round(l*100)}%`),a.forEach(c=>{c.style.transform=`scale(${l})`;{const h=t.positions[c.dataset.btnId]||r[c.dataset.btnId];c.style.left=`${h.x}%`,c.style.top=`${h.y}%`,this._clampIPhoneControl(c)}})})}showPause(){this.screens.pause?.classList.remove("hidden")}hidePause(){this.screens.pause?.classList.add("hidden")}showGameOver(e,t,i,n=!1){this._hideAllScreens(),this.screens.gameover?.classList.remove("hidden");const r=document.getElementById("go-stats");r&&(r.textContent=n?`Fell on ${e}  •  Kills: ${t}  •  Score: $${i}`:`Fell on ${e}  •  Kills this wave: ${t}  •  Cash restored to $${ii(i,0)}`);const a=document.getElementById("btn-retry");a&&(a.textContent=n?"PLAY ENDLESS AGAIN":"RETRY LEVEL")}showVictory(e){this._hideAllScreens(),this.screens.victory?.classList.remove("hidden");const t=document.getElementById("vic-stats");t&&(t.textContent=`ALL 100 LEVELS CLEARED!  Total Kills: ${e.totalKills}  •  Headshots: ${e.totalHeadshots}`)}_bindButtons(){const e=(r,a)=>{const o=document.getElementById(r);o&&(o.onclick=a)};e("btn-continue",()=>this.game.startLevel(this.game.save.level)),e("btn-newrun",()=>{this.game.save.level>1&&typeof confirm=="function"&&!confirm("Start a brand new campaign from Level 1?")||this.game.newRun()}),e("btn-levels",()=>this.showLevels()),e("btn-levels-back",()=>this.showTitle()),e("btn-endless",()=>this.game.startEndless()),e("btn-customize",()=>this.showCustomize()),e("btn-controls-title",()=>this.showControls("title")),e("btn-controls-pause",()=>this.showControls("pause")),e("btn-settings-title",()=>this.showSettings("title")),e("btn-bot-title",()=>this.game.togglePlaytestBot(!0)),e("btn-bot-hud",()=>this.game.togglePlaytestBot()),e("btn-pause",()=>this.game.pauseGame()),e("btn-resume",()=>this.game.resumeGame()),e("btn-settings-pause",()=>this.showSettings("pause")),e("btn-quit-title",()=>this.game.returnToTitle()),e("tab-weapons",()=>{this.shopTab="weapons",this._renderShop()}),e("tab-character",()=>{this.shopTab="character",this._renderShop()}),e("tab-supplies",()=>{this.shopTab="supplies",this._renderShop()}),e("btn-next-level",()=>this.game.deployNextFromShop()),e("ctab-gunskins",()=>{this.customizeTab="gunskins",this._renderCustomize()}),e("ctab-outfits",()=>{this.customizeTab="outfits",this._renderCustomize()}),e("ctab-gear",()=>{this.customizeTab="gear",this._renderCustomize()}),e("btn-cust-back",()=>this.showTitle());const t=()=>{this.controlsReturnTo==="pause"?(this._hideAllScreens(),this.screens.hud?.classList.remove("hidden"),this.screens.pause?.classList.remove("hidden")):this.showTitle()};e("btn-controls-back",t),e("btn-controls-done",t),e("btn-controls-hud-editor",()=>{this.settingsReturnTo=this.controlsReturnTo,this.showHudEditor()}),e("btn-set-back",()=>{rt.save(this.game.save),this.settingsReturnTo==="pause"?(this._hideAllScreens(),this.screens.hud?.classList.remove("hidden"),this.screens.pause?.classList.remove("hidden")):this.showTitle()}),e("btn-open-hud-editor",()=>this.showHudEditor()),e("btn-hud-reset",()=>{this.game.save.hudLayout={scale:1,positions:{}},rt.save(this.game.save),this._applySavedHudLayout(),this.showHudEditor()}),e("btn-hud-save",()=>{rt.save(this.game.save),this._applySavedHudLayout(),this.showSettings(this.settingsReturnTo)}),e("btn-retry",()=>{this.game.gameMode==="endless"?this.game.startEndless():this.game.startLevel(this.game.save.level)}),e("btn-go-title",()=>this.game.returnToTitle()),e("btn-vic-title",()=>this.game.returnToTitle());const i=(r,a)=>{const o=document.getElementById(r);o&&(o.onchange=a)},n=(r,a)=>{const o=document.getElementById(r);o&&(o.oninput=a)};i("set-autofire",r=>{this.game.save.settings.autoFire=r.target.checked,rt.save(this.game.save)}),i("set-aimassist",r=>{this.game.save.settings.aimAssistStrength=r.target.value,rt.save(this.game.save)}),i("set-haptics",r=>{this.game.save.settings.haptics=r.target.checked,this.game.input.setHaptics(r.target.checked),rt.save(this.game.save)}),i("set-autoscale",r=>{this.game.save.settings.autoScaleQuality=r.target.checked,rt.save(this.game.save)}),i("set-fps",r=>{this.game.save.settings.fpsCap=parseInt(r.target.value,10)||120,rt.save(this.game.save)}),i("set-quality",r=>{this.game.applyGraphicsQuality(r.target.value),rt.save(this.game.save)}),n("set-sens",r=>{const a=parseFloat(r.target.value);this.game.save.settings.sensitivity=a,this.game.input.setSensitivity(a);const o=document.getElementById("set-sens-val");o&&(o.textContent=`${Math.round(a*100)}%`)}),n("set-vol",r=>{const a=parseFloat(r.target.value);this.game.save.settings.volume=a,this.game.audio.setVolume(a);const o=document.getElementById("set-vol-val");o&&(o.textContent=`${Math.round(a*100)}%`)})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _o="169",Fh=0,Xo=1,Oh=2,Hh=0,hc=1,dc=2,Bi=3,nn=0,Xt=1,Ht=2,en=0,$n=1,Ti=2,Yo=3,$o=4,Vh=5,xn=100,Gh=101,Wh=102,Xh=103,Yh=104,$h=200,qh=201,Zh=202,Kh=203,Pa=204,La=205,jh=206,Jh=207,Qh=208,ed=209,td=210,id=211,nd=212,sd=213,rd=214,Ia=0,Da=1,Ua=2,Kn=3,Na=4,ka=5,Ba=6,za=7,uc=0,ad=1,od=2,tn=0,ld=1,cd=2,hd=3,fc=4,dd=5,ud=6,fd=7,qo="attached",pd="detached",pc=300,jn=301,Jn=302,Fa=303,Oa=304,Ir=306,Ps=1e3,ni=1001,Ha=1002,jt=1003,md=1004,Bs=1005,xi=1006,Hr=1007,_n=1008,Vi=1009,mc=1010,gc=1011,Ls=1012,Mo=1013,Mn=1014,yi=1015,Is=1016,bo=1017,So=1018,Qn=1020,vc=35902,xc=1021,yc=1022,di=1023,_c=1024,Mc=1025,qn=1026,es=1027,wo=1028,To=1029,bc=1030,Eo=1031,Ao=1033,gr=33776,vr=33777,xr=33778,yr=33779,Va=35840,Ga=35841,Wa=35842,Xa=35843,Ya=36196,$a=37492,qa=37496,Za=37808,Ka=37809,ja=37810,Ja=37811,Qa=37812,eo=37813,to=37814,io=37815,no=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,_r=36492,co=36494,ho=36495,Sc=36283,uo=36284,fo=36285,po=36286,gd=3200,vd=3201,wc=0,xd=1,ji="",Zt="srgb",rn="srgb-linear",Co="display-p3",Dr="display-p3-linear",Tr="linear",yt="srgb",Er="rec709",Ar="p3",Tn=7680,Zo=519,yd=512,_d=513,Md=514,Tc=515,bd=516,Sd=517,wd=518,Td=519,mo=35044,Vr=35048,Ko="300 es",Fi=2e3,Cr=2001;class rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gr=Math.PI/180,Rr=180/Math.PI;function Oi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function kt(s,e,t){return Math.max(e,Math.min(t,s))}function Ed(s,e){return(s%e+e)%e}function Wr(s,e,t){return(1-t)*s+t*e}function Ei(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class ve{constructor(e=0,t=0){ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,i,n,r,a,o,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],M=n[1],_=n[4],S=n[7],w=n[2],A=n[5],E=n[8];return r[0]=a*v+o*M+l*w,r[3]=a*m+o*_+l*A,r[6]=a*p+o*S+l*E,r[1]=c*v+h*M+d*w,r[4]=c*m+h*_+d*A,r[7]=c*p+h*S+d*E,r[2]=u*v+f*M+g*w,r[5]=u*m+f*_+g*A,r[8]=u*p+f*S+g*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=u*v,e[4]=(h*t-n*l)*v,e[5]=(n*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xr.makeScale(e,t)),this}rotate(e){return this.premultiply(Xr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new Ye;function Ec(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ad(){const s=Pr("canvas");return s.style.display="block",s}const jo={};function Mr(s){s in jo||(jo[s]=!0,console.warn(s))}function Cd(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Rd(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pd(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Jo=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qo=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),hs={[rn]:{transfer:Tr,primaries:Er,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Zt]:{transfer:yt,primaries:Er,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Dr]:{transfer:Tr,primaries:Ar,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Qo),fromReference:s=>s.applyMatrix3(Jo)},[Co]:{transfer:yt,primaries:Ar,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Qo),fromReference:s=>s.applyMatrix3(Jo).convertLinearToSRGB()}},Ld=new Set([rn,Dr]),ct={enabled:!0,_workingColorSpace:rn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ld.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const i=hs[e].toReference,n=hs[t].fromReference;return n(i(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return hs[s].primaries},getTransfer:function(s){return s===ji?Tr:hs[s].transfer},getLuminanceCoefficients:function(s,e=this._workingColorSpace){return s.fromArray(hs[e].luminanceCoefficients)}};function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let En;class Id{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{En===void 0&&(En=Pr("canvas")),En.width=e.width,En.height=e.height;const i=En.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=En}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dd=0;class Ac{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push($r(n[a].image)):r.push($r(n[a]))}else r=$r(n);i.url=r}return t||(e.images[this.uuid]=i),i}}function $r(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Id.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ud=0;class Vt extends rs{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,i=ni,n=ni,r=xi,a=_n,o=di,l=Vi,c=Vt.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Oi(),this.name="",this.source=new Ac(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=pc;Vt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,i=0,n=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,S=(f+1)/2,w=(p+1)/2,A=(h+u)/4,E=(d+v)/4,R=(g+m)/4;return _>S&&_>w?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=A/i,r=E/i):S>w?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=A/n,r=R/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=E/r,n=R/r),this.set(i,n,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nd extends rs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Vt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ac(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Nd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Cc extends Vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends Vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=jt,this.minFilter=jt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ds{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-o;const p=l*u+c*f+h*g+d*v,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const w=Math.sqrt(_),A=Math.atan2(w,p*M);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}const S=o*M;if(l=l*m+u*S,c=c*m+f*S,h=h*m+g*S,d=d*m+v*S,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(el.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(el.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qr.copy(this).projectOnVector(e),this.sub(qr)}reflect(e){return this.sub(qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new U,el=new Ds;class an{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zs.copy(i.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}const n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),Fs.subVectors(this.max,ds),An.subVectors(e.a,ds),Cn.subVectors(e.b,ds),Rn.subVectors(e.c,ds),Wi.subVectors(Cn,An),Xi.subVectors(Rn,Cn),on.subVectors(An,Rn);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-on.z,on.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,on.z,0,-on.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-on.y,on.x,0];return!Zr(t,An,Cn,Rn,Fs)||(t=[1,0,0,0,1,0,0,0,1],!Zr(t,An,Cn,Rn,Fs))?!1:(Os.crossVectors(Wi,Xi),t=[Os.x,Os.y,Os.z],Zr(t,An,Cn,Rn,Fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Li=[new U,new U,new U,new U,new U,new U,new U,new U],mi=new U,zs=new an,An=new U,Cn=new U,Rn=new U,Wi=new U,Xi=new U,on=new U,ds=new U,Fs=new U,Os=new U,ln=new U;function Zr(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ln.fromArray(s,r);const o=n.x*Math.abs(ln.x)+n.y*Math.abs(ln.y)+n.z*Math.abs(ln.z),l=e.dot(ln),c=t.dot(ln),h=i.dot(ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bd=new an,us=new U,Kr=new U;class Sn{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Bd.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);const t=us.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(us,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(Kr)),this.expandByPoint(us.copy(e.center).sub(Kr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new U,jr=new U,Hs=new U,Yi=new U,Jr=new U,Vs=new U,Qr=new U;class Ro{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){jr.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(jr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Hs),o=Yi.dot(this.direction),l=-Yi.dot(Hs),c=Yi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(jr).addScaledVector(Hs,u),f}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);const i=Ii.dot(this.direction),n=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,n,r){Jr.subVectors(t,e),Vs.subVectors(i,e),Qr.crossVectors(Jr,Vs);let a=this.direction.dot(Qr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);const l=o*this.direction.dot(Vs.crossVectors(Yi,Vs));if(l<0)return null;const c=o*this.direction.dot(Jr.cross(Yi));if(c<0||l+c>a)return null;const h=-o*Yi.dot(Qr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(e,t,i,n,r,a,o,l,c,h,d,u,f,g,v,m){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,d,u,f,g,v,m)}set(e,t,i,n,r,a,o,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/Pn.setFromMatrixColumn(e,0).length(),r=1/Pn.setFromMatrixColumn(e,1).length(),a=1/Pn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,v=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,Fd)}lookAt(e,t,i){const n=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),$i.crossVectors(i,ei),$i.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),$i.crossVectors(i,ei)),$i.normalize(),Gs.crossVectors(ei,$i),n[0]=$i.x,n[4]=Gs.x,n[8]=ei.x,n[1]=$i.y,n[5]=Gs.y,n[9]=ei.y,n[2]=$i.z,n[6]=Gs.z,n[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],_=i[7],S=i[11],w=i[15],A=n[0],E=n[4],R=n[8],N=n[12],x=n[1],b=n[5],P=n[9],k=n[13],C=n[2],B=n[6],L=n[10],W=n[14],O=n[3],z=n[7],$=n[11],Q=n[15];return r[0]=a*A+o*x+l*C+c*O,r[4]=a*E+o*b+l*B+c*z,r[8]=a*R+o*P+l*L+c*$,r[12]=a*N+o*k+l*W+c*Q,r[1]=h*A+d*x+u*C+f*O,r[5]=h*E+d*b+u*B+f*z,r[9]=h*R+d*P+u*L+f*$,r[13]=h*N+d*k+u*W+f*Q,r[2]=g*A+v*x+m*C+p*O,r[6]=g*E+v*b+m*B+p*z,r[10]=g*R+v*P+m*L+p*$,r[14]=g*N+v*k+m*W+p*Q,r[3]=M*A+_*x+S*C+w*O,r[7]=M*E+_*b+S*B+w*z,r[11]=M*R+_*P+S*L+w*$,r[15]=M*N+_*k+S*W+w*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*d-n*c*d-r*o*u+i*c*u+n*o*f-i*l*f)+v*(+t*l*f-t*c*u+r*a*u-n*a*f+n*c*h-r*l*h)+m*(+t*c*d-t*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-n*o*h-t*l*d+t*o*u+n*a*d-i*a*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=d*m*c-v*u*c+v*l*f-o*m*f-d*l*p+o*u*p,_=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,S=h*v*c-g*d*c+g*o*f-a*v*f-h*o*p+a*d*p,w=g*d*l-h*v*l-g*o*u+a*v*u+h*o*m-a*d*m,A=t*M+i*_+n*S+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return e[0]=M*E,e[1]=(v*u*r-d*m*r-v*n*f+i*m*f+d*n*p-i*u*p)*E,e[2]=(o*m*r-v*l*r+v*n*c-i*m*c-o*n*p+i*l*p)*E,e[3]=(d*l*r-o*u*r-d*n*c+i*u*c+o*n*f-i*l*f)*E,e[4]=_*E,e[5]=(h*m*r-g*u*r+g*n*f-t*m*f-h*n*p+t*u*p)*E,e[6]=(g*l*r-a*m*r-g*n*c+t*m*c+a*n*p-t*l*p)*E,e[7]=(a*u*r-h*l*r+h*n*c-t*u*c-a*n*f+t*l*f)*E,e[8]=S*E,e[9]=(g*d*r-h*v*r-g*i*f+t*v*f+h*i*p-t*d*p)*E,e[10]=(a*v*r-g*o*r+g*i*c-t*v*c-a*i*p+t*o*p)*E,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*f-t*o*f)*E,e[12]=w*E,e[13]=(h*v*n-g*d*n+g*i*u-t*v*u-h*i*m+t*d*m)*E,e[14]=(g*o*n-a*v*n-g*i*l+t*v*l+a*i*m-t*o*m)*E,e[15]=(a*d*n-h*o*n+h*i*l-t*d*l-a*i*u+t*o*u)*E,this}scale(e){const t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,v=a*h,m=a*d,p=o*d,M=l*c,_=l*h,S=l*d,w=i.x,A=i.y,E=i.z;return n[0]=(1-(v+p))*w,n[1]=(f+S)*w,n[2]=(g-_)*w,n[3]=0,n[4]=(f-S)*A,n[5]=(1-(u+p))*A,n[6]=(m+M)*A,n[7]=0,n[8]=(g+_)*E,n[9]=(m-M)*E,n[10]=(1-(u+v))*E,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let r=Pn.set(n[0],n[1],n[2]).length();const a=Pn.set(n[4],n[5],n[6]).length(),o=Pn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],gi.copy(this);const c=1/r,h=1/a,d=1/o;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,t.setFromRotationMatrix(gi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=Fi){const l=this.elements,c=2*r/(t-e),h=2*r/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n);let f,g;if(o===Fi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Cr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=Fi){const l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(a-r),u=(t+e)*c,f=(i+n)*h;let g,v;if(o===Fi)g=(a+r)*d,v=-2*d;else if(o===Cr)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Pn=new U,gi=new Ke,zd=new U(0,0,0),Fd=new U(1,1,1),$i=new U,Gs=new U,ei=new U,tl=new Ke,il=new Ds;class Ai{constructor(e=0,t=0,i=0,n=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return il.setFromEuler(this),this.setFromQuaternion(il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class Po{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Od=0;const nl=new U,Ln=new Ds,Di=new Ke,Ws=new U,fs=new U,Hd=new U,Vd=new Ds,sl=new U(1,0,0),rl=new U(0,1,0),al=new U(0,0,1),ol={type:"added"},Gd={type:"removed"},In={type:"childadded",child:null},ea={type:"childremoved",child:null};class gt extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new U,t=new Ai,i=new Ds,n=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ye}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ln.setFromAxisAngle(e,t),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(e,t){return Ln.setFromAxisAngle(e,t),this.quaternion.premultiply(Ln),this}rotateX(e){return this.rotateOnAxis(sl,e)}rotateY(e){return this.rotateOnAxis(rl,e)}rotateZ(e){return this.rotateOnAxis(al,e)}translateOnAxis(e,t){return nl.copy(e).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sl,e)}translateY(e){return this.translateOnAxis(rl,e)}translateZ(e){return this.translateOnAxis(al,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ws.copy(e):Ws.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(fs,Ws,this.up):Di.lookAt(Ws,fs,this.up),this.quaternion.setFromRotationMatrix(Di),n&&(Di.extractRotation(n.matrixWorld),Ln.setFromRotationMatrix(Di),this.quaternion.premultiply(Ln.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ol),In.child=e,this.dispatchEvent(In),In.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gd),ea.child=e,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ol),In.child=e,this.dispatchEvent(In),In.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}gt.DEFAULT_UP=new U(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new U,Ui=new U,ta=new U,Ni=new U,Dn=new U,Un=new U,ll=new U,ia=new U,na=new U,sa=new U,ra=new at,aa=new at,oa=new at;class hi{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),vi.subVectors(e,t),n.cross(vi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){vi.subVectors(n,t),Ui.subVectors(i,t),ta.subVectors(e,t);const a=vi.dot(vi),o=vi.dot(Ui),l=vi.dot(ta),c=Ui.dot(Ui),h=Ui.dot(ta),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return ra.setScalar(0),aa.setScalar(0),oa.setScalar(0),ra.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,i),oa.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ra,r.x),a.addScaledVector(aa,r.y),a.addScaledVector(oa,r.z),a}static isFrontFacing(e,t,i,n){return vi.subVectors(i,t),Ui.subVectors(e,t),vi.cross(Ui).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),vi.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return hi.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,r=this.c;let a,o;Dn.subVectors(n,i),Un.subVectors(r,i),ia.subVectors(e,i);const l=Dn.dot(ia),c=Un.dot(ia);if(l<=0&&c<=0)return t.copy(i);na.subVectors(e,n);const h=Dn.dot(na),d=Un.dot(na);if(h>=0&&d<=h)return t.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Dn,a);sa.subVectors(e,r);const f=Dn.dot(sa),g=Un.dot(sa);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Un,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return ll.subVectors(r,n),o=(d-h)/(d-h+(f-g)),t.copy(n).addScaledVector(ll,o);const p=1/(m+v+u);return a=v*p,o=u*p,t.copy(i).addScaledVector(Dn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function la(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=ct.workingColorSpace){if(e=Ed(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=la(a,r,e+1/3),this.g=la(a,r,e),this.b=la(a,r,e-1/3)}return ct.toWorkingColorSpace(this,n),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Rc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return ct.fromWorkingColorSpace(Ot.copy(this),e),Math.round(kt(Ot.r*255,0,255))*65536+Math.round(kt(Ot.g*255,0,255))*256+Math.round(kt(Ot.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Ot.copy(this),t);const i=Ot.r,n=Ot.g,r=Ot.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Zt){ct.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,n=Ot.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Xs);const i=Wr(qi.h,Xs.h,t),n=Wr(qi.s,Xs.s,t),r=Wr(qi.l,Xs.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new $e;$e.NAMES=Rc;let Wd=0;class as extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=$n,this.side=nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tn,this.stencilZFail=Tn,this.stencilZPass=Tn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$n&&(i.blending=this.blending),this.side!==nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pa&&(i.blendSrc=this.blendSrc),this.blendDst!==La&&(i.blendDst=this.blendDst),this.blendEquation!==xn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new U,Ys=new ve;class ui{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mo,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mo&&(e.usage=this.usage),e}}class Lo extends ui{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Pc extends ui{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends ui{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Xd=0;const ai=new Ke,ca=new gt,Nn=new U,ti=new an,ps=new an,Lt=new U;class Yt extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ec(e)?Pc:Lo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return ca.lookAt(e),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(e){const t=[];for(let i=0,n=e.length;i<n;i++){const r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ft(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const r=t[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(ti.min,ps.min),ti.expandByPoint(Lt),Lt.addVectors(ti.max,ps.max),ti.expandByPoint(Lt)):(ti.expandByPoint(ps.min),ti.expandByPoint(ps.max))}ti.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Lt.fromBufferAttribute(o,c),l&&(Nn.fromBufferAttribute(e,c),Lt.add(Nn)),n=Math.max(n,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new U,l[R]=new U;const c=new U,h=new U,d=new U,u=new ve,f=new ve,g=new ve,v=new U,m=new U;function p(R,N,x){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,x),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,x),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(b),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),o[R].add(v),o[N].add(v),o[x].add(v),l[R].add(m),l[N].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,N=M.length;R<N;++R){const x=M[R],b=x.start,P=x.count;for(let k=b,C=b+P;k<C;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const _=new U,S=new U,w=new U,A=new U;function E(R){w.fromBufferAttribute(n,R),A.copy(w);const N=o[R];_.copy(N),_.sub(w.multiplyScalar(w.dot(N))).normalize(),S.crossVectors(A,N);const b=S.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,b)}for(let R=0,N=M.length;R<N;++R){const x=M[R],b=x.start,P=x.count;for(let k=b,C=b+P;k<C;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ui(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ui(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cl=new Ke,cn=new Ro,$s=new Sn,hl=new U,qs=new U,Zs=new U,Ks=new U,ha=new U,js=new U,dl=new U,Js=new U;class G extends gt{constructor(e=new Yt,t=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(r&&o){js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(ha.fromBufferAttribute(d,e),a?js.addScaledVector(ha,h):js.addScaledVector(ha.sub(t),h))}t.add(js)}return t}raycast(e,t){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(r),cn.copy(e.ray).recast(e.near),!($s.containsPoint(cn.origin)===!1&&(cn.intersectSphere($s,hl)===null||cn.origin.distanceToSquared(hl)>(e.far-e.near)**2))&&(cl.copy(r).invert(),cn.copy(e.ray).applyMatrix4(cl),!(i.boundingBox!==null&&cn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cn)))}_computeIntersections(e,t,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,w=_;S<w;S+=3){const A=o.getX(S),E=o.getX(S+1),R=o.getX(S+2);n=Qs(this,p,e,i,c,h,d,A,E,R),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),_=o.getX(m+1),S=o.getX(m+2);n=Qs(this,a,e,i,c,h,d,M,_,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,w=_;S<w;S+=3){const A=S,E=S+1,R=S+2;n=Qs(this,p,e,i,c,h,d,A,E,R),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,_=m+1,S=m+2;n=Qs(this,a,e,i,c,h,d,M,_,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function Yd(s,e,t,i,n,r,a,o){let l;if(e.side===Xt?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,e.side===nn,o),l===null)return null;Js.copy(o),Js.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Js);return c<t.near||c>t.far?null:{distance:c,point:Js.clone(),object:s}}function Qs(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,qs),s.getVertexPosition(l,Zs),s.getVertexPosition(c,Ks);const h=Yd(s,e,t,i,qs,Zs,Ks,dl);if(h){const d=new U;hi.getBarycoord(dl,qs,Zs,Ks,d),n&&(h.uv=hi.getInterpolatedAttribute(n,o,l,c,d,new ve)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,l,c,d,new ve)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new U,materialIndex:0};hi.getNormal(qs,Zs,Ks,u.normal),h.face=u,h.barycoord=d}return h}class Me extends Yt{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(d,2));function g(v,m,p,M,_,S,w,A,E,R,N){const x=S/E,b=w/R,P=S/2,k=w/2,C=A/2,B=E+1,L=R+1;let W=0,O=0;const z=new U;for(let $=0;$<L;$++){const Q=$*b-k;for(let ne=0;ne<B;ne++){const oe=ne*x-P;z[v]=oe*M,z[m]=Q*_,z[p]=C,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[p]=A>0?1:-1,h.push(z.x,z.y,z.z),d.push(ne/E),d.push(1-$/R),W+=1}}for(let $=0;$<R;$++)for(let Q=0;Q<E;Q++){const ne=u+Q+B*$,oe=u+Q+B*($+1),Z=u+(Q+1)+B*($+1),te=u+(Q+1)+B*$;l.push(ne,oe,te),l.push(oe,Z,te),O+=6}o.addGroup(f,O,N),f+=O,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Me(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ts(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Wt(s){const e={};for(let t=0;t<s.length;t++){const i=ts(s[t]);for(const n in i)e[n]=i[n]}return e}function $d(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Lc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const qd={clone:ts,merge:Wt};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=$d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ic extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new U,ul=new ve,fl=new ve;class Kt extends Ic{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,ul,fl),t.subVectors(fl,ul)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const kn=-90,Bn=1;class jd extends gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Kt(kn,Bn,e,t);n.layers=this.layers,this.add(n);const r=new Kt(kn,Bn,e,t);r.layers=this.layers,this.add(r);const a=new Kt(kn,Bn,e,t);a.layers=this.layers,this.add(a);const o=new Kt(kn,Bn,e,t);o.layers=this.layers,this.add(o);const l=new Kt(kn,Bn,e,t);l.layers=this.layers,this.add(l);const c=new Kt(kn,Bn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Dc extends Vt{constructor(e,t,i,n,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:jn,super(e,t,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jd extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Dc(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Me(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:en});r.uniforms.tEquirect.value=t;const a=new G(n,r),o=t.minFilter;return t.minFilter===_n&&(t.minFilter=xi),new jd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}}const da=new U,Qd=new U,eu=new Ye;class Ki{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=da.subVectors(i,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(da),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||eu.getNormalMatrix(e),n=this.coplanarPoint(da).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hn=new Sn,er=new U;class Io{constructor(e=new Ki,t=new Ki,i=new Ki,n=new Ki,r=new Ki,a=new Ki){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi){const i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],M=n[13],_=n[14],S=n[15];if(i[0].setComponents(l-r,u-c,m-f,S-p).normalize(),i[1].setComponents(l+r,u+c,m+f,S+p).normalize(),i[2].setComponents(l+a,u+h,m+g,S+M).normalize(),i[3].setComponents(l-a,u-h,m-g,S-M).normalize(),i[4].setComponents(l-o,u-d,m-v,S-_).normalize(),t===Fi)i[5].setComponents(l+o,u+d,m+v,S+_).normalize();else if(t===Cr)i[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hn)}intersectsSprite(e){return hn.center.set(0,0,0),hn.radius=.7071067811865476,hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(hn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(er.x=n.normal.x>0?e.max.x:e.min.x,er.y=n.normal.y>0?e.max.y:e.min.y,er.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(er)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Uc(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function tu(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}class pt extends Yt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*u-a;for(let _=0;_<c;_++){const S=_*d-r;g.push(S,-M,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const _=M+c*p,S=M+c*(p+1),w=M+1+c*(p+1),A=M+1+c*p;f.push(_,S,A),f.push(S,w,A)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.width,e.height,e.widthSegments,e.heightSegments)}}var iu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nu=`#ifdef USE_ALPHAHASH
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
#endif`,su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lu=`#ifdef USE_AOMAP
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
#endif`,cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hu=`#ifdef USE_BATCHING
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
#endif`,du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mu=`#ifdef USE_IRIDESCENCE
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
#endif`,gu=`#ifdef USE_BUMPMAP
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
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tu=`#define PI 3.141592653589793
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
} // validated`,Eu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Au=`vec3 transformedNormal = objectNormal;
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
#endif`,Cu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Du=`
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
}`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Nu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gu=`#ifdef USE_GRADIENTMAP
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
}`,Wu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$u=`uniform bool receiveShadow;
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
#endif`,qu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qu=`PhysicalMaterial material;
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
#endif`,ef=`struct PhysicalMaterial {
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
}`,tf=`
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uf=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$f=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,np=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,yp=`#define LAMBERT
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
}`,_p=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Sp=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Rp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Up=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:iu,alphahash_pars_fragment:nu,alphamap_fragment:su,alphamap_pars_fragment:ru,alphatest_fragment:au,alphatest_pars_fragment:ou,aomap_fragment:lu,aomap_pars_fragment:cu,batching_pars_vertex:hu,batching_vertex:du,begin_vertex:uu,beginnormal_vertex:fu,bsdfs:pu,iridescence_fragment:mu,bumpmap_pars_fragment:gu,clipping_planes_fragment:vu,clipping_planes_pars_fragment:xu,clipping_planes_pars_vertex:yu,clipping_planes_vertex:_u,color_fragment:Mu,color_pars_fragment:bu,color_pars_vertex:Su,color_vertex:wu,common:Tu,cube_uv_reflection_fragment:Eu,defaultnormal_vertex:Au,displacementmap_pars_vertex:Cu,displacementmap_vertex:Ru,emissivemap_fragment:Pu,emissivemap_pars_fragment:Lu,colorspace_fragment:Iu,colorspace_pars_fragment:Du,envmap_fragment:Uu,envmap_common_pars_fragment:Nu,envmap_pars_fragment:ku,envmap_pars_vertex:Bu,envmap_physical_pars_fragment:qu,envmap_vertex:zu,fog_vertex:Fu,fog_pars_vertex:Ou,fog_fragment:Hu,fog_pars_fragment:Vu,gradientmap_pars_fragment:Gu,lightmap_pars_fragment:Wu,lights_lambert_fragment:Xu,lights_lambert_pars_fragment:Yu,lights_pars_begin:$u,lights_toon_fragment:Zu,lights_toon_pars_fragment:Ku,lights_phong_fragment:ju,lights_phong_pars_fragment:Ju,lights_physical_fragment:Qu,lights_physical_pars_fragment:ef,lights_fragment_begin:tf,lights_fragment_maps:nf,lights_fragment_end:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:hf,map_particle_fragment:df,map_particle_pars_fragment:uf,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:vf,morphtarget_pars_vertex:xf,morphtarget_vertex:yf,normal_fragment_begin:_f,normal_fragment_maps:Mf,normal_pars_fragment:bf,normal_pars_vertex:Sf,normal_vertex:wf,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:Rf,opaque_fragment:Pf,packing:Lf,premultiplied_alpha_fragment:If,project_vertex:Df,dithering_fragment:Uf,dithering_pars_fragment:Nf,roughnessmap_fragment:kf,roughnessmap_pars_fragment:Bf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:Ff,shadowmap_vertex:Of,shadowmask_pars_fragment:Hf,skinbase_vertex:Vf,skinning_pars_vertex:Gf,skinning_vertex:Wf,skinnormal_vertex:Xf,specularmap_fragment:Yf,specularmap_pars_fragment:$f,tonemapping_fragment:qf,tonemapping_pars_fragment:Zf,transmission_fragment:Kf,transmission_pars_fragment:jf,uv_pars_fragment:Jf,uv_pars_vertex:Qf,uv_vertex:ep,worldpos_vertex:tp,background_vert:ip,background_frag:np,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:hp,distanceRGBA_frag:dp,equirect_vert:up,equirect_frag:fp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:vp,meshlambert_vert:xp,meshlambert_frag:yp,meshmatcap_vert:_p,meshmatcap_frag:Mp,meshnormal_vert:bp,meshnormal_frag:Sp,meshphong_vert:wp,meshphong_frag:Tp,meshphysical_vert:Ep,meshphysical_frag:Ap,meshtoon_vert:Cp,meshtoon_frag:Rp,points_vert:Pp,points_frag:Lp,shadow_vert:Ip,shadow_frag:Dp,sprite_vert:Up,sprite_frag:Np},pe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},wi={basic:{uniforms:Wt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Wt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Wt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Wt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Wt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Wt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Wt([pe.points,pe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Wt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Wt([pe.common,pe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Wt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Wt([pe.sprite,pe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Wt([pe.common,pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Wt([pe.lights,pe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};wi.physical={uniforms:Wt([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const tr={r:0,b:0,g:0},dn=new Ai,kp=new Ke;function Bp(s,e,t,i,n,r,a){const o=new $e(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1;const S=g(M);S===null?p(o,l):S&&S.isColor&&(p(S,1),_=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,_){const S=g(_);S&&(S.isCubeTexture||S.mapping===Ir)?(h===void 0&&(h=new G(new Me(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ts(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),dn.copy(_.backgroundRotation),dn.x*=-1,dn.y*=-1,dn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(dn.y*=-1,dn.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(dn)),h.material.toneMapped=ct.getTransfer(S.colorSpace)!==yt,(d!==S||u!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=S,u=S.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new G(new pt(2,2),new sn({name:"BackgroundMaterial",uniforms:ts(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ct.getTransfer(S.colorSpace)!==yt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=S,u=S.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(tr,Lc(s)),i.buffers.color.setClear(tr.r,tr.g,tr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m}}function zp(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,a=!1;function o(x,b,P,k,C){let B=!1;const L=d(k,P,b);r!==L&&(r=L,c(r.object)),B=f(x,k,P,C),B&&g(x,k,P,C),C!==null&&e.update(C,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,S(x,b,P,k),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function d(x,b,P){const k=P.wireframe===!0;let C=i[x.id];C===void 0&&(C={},i[x.id]=C);let B=C[b.id];B===void 0&&(B={},C[b.id]=B);let L=B[k];return L===void 0&&(L=u(l()),B[k]=L),L}function u(x){const b=[],P=[],k=[];for(let C=0;C<t;C++)b[C]=0,P[C]=0,k[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:k,object:x,attributes:{},index:null}}function f(x,b,P,k){const C=r.attributes,B=b.attributes;let L=0;const W=P.getAttributes();for(const O in W)if(W[O].location>=0){const $=C[O];let Q=B[O];if(Q===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;L++}return r.attributesNum!==L||r.index!==k}function g(x,b,P,k){const C={},B=b.attributes;let L=0;const W=P.getAttributes();for(const O in W)if(W[O].location>=0){let $=B[O];$===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&($=x.instanceColor));const Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),C[O]=Q,L++}r.attributes=C,r.attributesNum=L,r.index=k}function v(){const x=r.newAttributes;for(let b=0,P=x.length;b<P;b++)x[b]=0}function m(x){p(x,0)}function p(x,b){const P=r.newAttributes,k=r.enabledAttributes,C=r.attributeDivisors;P[x]=1,k[x]===0&&(s.enableVertexAttribArray(x),k[x]=1),C[x]!==b&&(s.vertexAttribDivisor(x,b),C[x]=b)}function M(){const x=r.newAttributes,b=r.enabledAttributes;for(let P=0,k=b.length;P<k;P++)b[P]!==x[P]&&(s.disableVertexAttribArray(P),b[P]=0)}function _(x,b,P,k,C,B,L){L===!0?s.vertexAttribIPointer(x,b,P,C,B):s.vertexAttribPointer(x,b,P,k,C,B)}function S(x,b,P,k){v();const C=k.attributes,B=P.getAttributes(),L=b.defaultAttributeValues;for(const W in B){const O=B[W];if(O.location>=0){let z=C[W];if(z===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(z=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(z=x.instanceColor)),z!==void 0){const $=z.normalized,Q=z.itemSize,ne=e.get(z);if(ne===void 0)continue;const oe=ne.buffer,Z=ne.type,te=ne.bytesPerElement,le=Z===s.INT||Z===s.UNSIGNED_INT||z.gpuType===Mo;if(z.isInterleavedBufferAttribute){const ue=z.data,De=ue.stride,Le=z.offset;if(ue.isInstancedInterleavedBuffer){for(let We=0;We<O.locationSize;We++)p(O.location+We,ue.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let We=0;We<O.locationSize;We++)m(O.location+We);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let We=0;We<O.locationSize;We++)_(O.location+We,Q/O.locationSize,Z,$,De*te,(Le+Q/O.locationSize*We)*te,le)}else{if(z.isInstancedBufferAttribute){for(let ue=0;ue<O.locationSize;ue++)p(O.location+ue,z.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ue=0;ue<O.locationSize;ue++)m(O.location+ue);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let ue=0;ue<O.locationSize;ue++)_(O.location+ue,Q/O.locationSize,Z,$,Q*te,Q/O.locationSize*ue*te,le)}}else if(L!==void 0){const $=L[W];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(O.location,$);break;case 3:s.vertexAttrib3fv(O.location,$);break;case 4:s.vertexAttrib4fv(O.location,$);break;default:s.vertexAttrib1fv(O.location,$)}}}}M()}function w(){R();for(const x in i){const b=i[x];for(const P in b){const k=b[P];for(const C in k)h(k[C].object),delete k[C];delete b[P]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;const b=i[x.id];for(const P in b){const k=b[P];for(const C in k)h(k[C].object),delete k[C];delete b[P]}delete i[x.id]}function E(x){for(const b in i){const P=i[b];if(P[x.id]===void 0)continue;const k=P[x.id];for(const C in k)h(k[C].object),delete k[C];delete P[x.id]}}function R(){N(),a=!0,r!==n&&(r=n,c(r.object))}function N(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Fp(s,e,t){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v];for(let v=0;v<u.length;v++)t.update(g,i,u[v])}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Op(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==di&&i.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const R=E===Is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Vi&&i.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==yi&&!R)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(u===!0){const E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:w,maxSamples:A}}function Hp(s){const e=this;let t=null,i=0,n=!1,r=!1;const a=new Ki,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,_=M*4;let S=p.clippingState||null;l.value=S,S=h(g,u,_,f);for(let w=0;w!==_;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,S=f;_!==v;++_,S+=4)a.copy(d[_]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Vp(s){let e=new WeakMap;function t(a,o){return o===Fa?a.mapping=jn:o===Oa&&(a.mapping=Jn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fa||o===Oa)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Jd(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Nc extends Ic{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Yn=4,pl=[.125,.215,.35,.446,.526,.582],yn=20,ua=new Nc,ml=new $e;let fa=null,pa=0,ma=0,ga=!1;const vn=(1+Math.sqrt(5))/2,zn=1/vn,gl=[new U(-vn,zn,0),new U(vn,zn,0),new U(-zn,0,vn),new U(zn,0,vn),new U(0,vn,-zn),new U(0,vn,zn),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class vl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fa,pa,ma),this._renderer.xr.enabled=ga,e.scissorTest=!1,ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===jn||e.mapping===Jn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fa=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Is,format:di,colorSpace:rn,depthBuffer:!1},n=xl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gp(r)),this._blurMaterial=Wp(r,e,t)}return n}_compileMaterial(e){const t=new G(this._lodPlanes[0],e);this._renderer.compile(t,ua)}_sceneToCubeUV(e,t,i,n){const o=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(ml),h.toneMapping=tn,h.autoClear=!1;const f=new Ne({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new G(new Me,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(ml),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;ir(n,M*_,p>2?_:0,_,_),h.setRenderTarget(n),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===jn||e.mapping===Jn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yl());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new G(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ir(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ua)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=gl[(n-r-1)%gl.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new G(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*yn-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):yn;m>yn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yn}`);const p=[];let M=0;for(let E=0;E<yn;++E){const R=E/v,N=Math.exp(-R*R/2);p.push(N),E===0?M+=N:E<m&&(M+=2*N)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-i;const S=this._sizeLods[n],w=3*S*(n>_-Yn?n-_+Yn:0),A=4*(this._cubeSize-S);ir(t,w,A,3*S,2*S),l.setRenderTarget(t),l.render(d,ua)}}function Gp(s){const e=[],t=[],i=[];let n=s;const r=s-Yn+1+pl.length;for(let a=0;a<r;a++){const o=Math.pow(2,n);t.push(o);let l=1/o;a>s-Yn?l=pl[a-s+Yn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),_=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,R=A>2?0:-1,N=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];M.set(N,v*g*A),_.set(u,m*g*A);const x=[A,A,A,A,A,A];S.set(x,p*g*A)}const w=new Yt;w.setAttribute("position",new ui(M,v)),w.setAttribute("uv",new ui(_,m)),w.setAttribute("faceIndex",new ui(S,p)),e.push(w),n>Yn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xl(s,e,t){const i=new bn(s,e,t);return i.texture.mapping=Ir,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ir(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function Wp(s,e,t){const i=new Float32Array(yn),n=new U(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Do(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function yl(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Do(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function _l(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Do(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:en,depthTest:!1,depthWrite:!1})}function Do(){return`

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
	`}function Xp(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fa||l===Oa,h=l===jn||l===Jn;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new vl(s)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(t===null&&(t=new vl(s)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Yp(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function $p(s,e,t,i){const n={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}u.removeEventListener("dispose",a),delete n[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)e.update(u[g],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let _=0,S=M.length;_<S;_+=3){const w=M[_+0],A=M[_+1],E=M[_+2];u.push(w,A,A,E,E,w)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,S=M.length/3-1;_<S;_+=3){const w=_+0,A=_+1,E=_+2;u.push(w,A,A,E,E,w)}}else return;const m=new(Ec(u)?Pc:Lo)(u,1);m.version=v;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function qp(s,e,t){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,u*a,g),t.update(f,i,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(u,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M];for(let M=0;M<v.length;M++)t.update(p,i,v[M])}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Zp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Kp(s,e,t){const i=new WeakMap,n=new at;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let x=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let w=o.attributes.position.count*S,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const E=new Float32Array(w*A*4*d),R=new Cc(E,w,A,d);R.type=yi,R.needsUpdate=!0;const N=S*4;for(let b=0;b<d;b++){const P=p[b],k=M[b],C=_[b],B=w*A*4*b;for(let L=0;L<P.count;L++){const W=L*N;g===!0&&(n.fromBufferAttribute(P,L),E[B+W+0]=n.x,E[B+W+1]=n.y,E[B+W+2]=n.z,E[B+W+3]=0),v===!0&&(n.fromBufferAttribute(k,L),E[B+W+4]=n.x,E[B+W+5]=n.y,E[B+W+6]=n.z,E[B+W+7]=0),m===!0&&(n.fromBufferAttribute(C,L),E[B+W+8]=n.x,E[B+W+9]=n.y,E[B+W+10]=n.z,E[B+W+11]=C.itemSize===4?n.w:1)}}u={count:d,texture:R,size:new ve(w,A)},i.set(o,u),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function jp(s,e,t,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class kc extends Vt{constructor(e,t,i,n,r,a,o,l,c,h=qn){if(h!==qn&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qn&&(i=Mn),i===void 0&&h===es&&(i=Qn),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=l!==void 0?l:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Bc=new Vt,Ml=new kc(1,1),zc=new Cc,Fc=new kd,Oc=new Dc,bl=[],Sl=[],wl=new Float32Array(16),Tl=new Float32Array(9),El=new Float32Array(4);function os(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let r=bl[n];if(r===void 0&&(r=new Float32Array(n),bl[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Ur(s,e){let t=Sl[e];t===void 0&&(t=new Int32Array(e),Sl[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Jp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Qp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function em(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function tm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function im(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;El.set(i),s.uniformMatrix2fv(this.addr,!1,El),Pt(t,i)}}function nm(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Tl.set(i),s.uniformMatrix3fv(this.addr,!1,Tl),Pt(t,i)}}function sm(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;wl.set(i),s.uniformMatrix4fv(this.addr,!1,wl),Pt(t,i)}}function rm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function am(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function om(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function lm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function cm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function dm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function um(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function fm(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Ml.compareFunction=Tc,r=Ml):r=Bc,t.setTexture2D(e||r,n)}function pm(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Fc,n)}function mm(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Oc,n)}function gm(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||zc,n)}function vm(s){switch(s){case 5126:return Jp;case 35664:return Qp;case 35665:return em;case 35666:return tm;case 35674:return im;case 35675:return nm;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return dm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(s,e){s.uniform1fv(this.addr,e)}function ym(s,e){const t=os(e,this.size,2);s.uniform2fv(this.addr,t)}function _m(s,e){const t=os(e,this.size,3);s.uniform3fv(this.addr,t)}function Mm(s,e){const t=os(e,this.size,4);s.uniform4fv(this.addr,t)}function bm(s,e){const t=os(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Sm(s,e){const t=os(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function wm(s,e){const t=os(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Tm(s,e){s.uniform1iv(this.addr,e)}function Em(s,e){s.uniform2iv(this.addr,e)}function Am(s,e){s.uniform3iv(this.addr,e)}function Cm(s,e){s.uniform4iv(this.addr,e)}function Rm(s,e){s.uniform1uiv(this.addr,e)}function Pm(s,e){s.uniform2uiv(this.addr,e)}function Lm(s,e){s.uniform3uiv(this.addr,e)}function Im(s,e){s.uniform4uiv(this.addr,e)}function Dm(s,e,t){const i=this.cache,n=e.length,r=Ur(t,n);Rt(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Bc,r[a])}function Um(s,e,t){const i=this.cache,n=e.length,r=Ur(t,n);Rt(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Fc,r[a])}function Nm(s,e,t){const i=this.cache,n=e.length,r=Ur(t,n);Rt(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Oc,r[a])}function km(s,e,t){const i=this.cache,n=e.length,r=Ur(t,n);Rt(i,r)||(s.uniform1iv(this.addr,r),Pt(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||zc,r[a])}function Bm(s){switch(s){case 5126:return xm;case 35664:return ym;case 35665:return _m;case 35666:return Mm;case 35674:return bm;case 35675:return Sm;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Em;case 35668:case 35672:return Am;case 35669:case 35673:return Cm;case 5125:return Rm;case 36294:return Pm;case 36295:return Lm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return km}}class zm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}}class Fm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bm(t.type)}}class Om{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(e,t[o.id],i)}}}const va=/(\w+)(\])?(\[|\.)?/g;function Al(s,e){s.seq.push(e),s.map[e.id]=e}function Hm(s,e,t){const i=s.name,n=i.length;for(va.lastIndex=0;;){const r=va.exec(i),a=va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Al(t,c===void 0?new zm(o,s,e):new Fm(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Om(o),Al(t,d)),t=d}}}class br{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=e.getActiveUniform(t,n),a=e.getUniformLocation(t,r.name);Hm(r,a,this)}}setValue(e,t,i,n){const r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,r=e.length;n!==r;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function Cl(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const Vm=37297;let Gm=0;function Wm(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Xm(s){const e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(s);let i;switch(e===t?i="":e===Ar&&t===Er?i="LinearDisplayP3ToLinearSRGB":e===Er&&t===Ar&&(i="LinearSRGBToLinearDisplayP3"),s){case rn:case Dr:return[i,"LinearTransferOETF"];case Zt:case Co:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[i,"LinearTransferOETF"]}}function Rl(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+Wm(s.getShaderSource(e),a)}else return n}function Ym(s,e){const t=Xm(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function $m(s,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="Cineon";break;case fc:t="ACESFilmic";break;case ud:t="AgX";break;case fd:t="Neutral";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nr=new U;function qm(){ct.getLuminanceCoefficients(nr);const s=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function Km(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jm(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(e,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ws(s){return s!==""}function Pl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ll(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function go(s){return s.replace(Jm,e0)}const Qm=new Map;function e0(s,e){let t=Ze[e];if(t===void 0){const i=Qm.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return go(t)}const t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Il(s){return s.replace(t0,i0)}function i0(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Dl(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function n0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===dc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function s0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case jn:case Jn:e="ENVMAP_TYPE_CUBE";break;case Ir:e="ENVMAP_TYPE_CUBE_UV";break}return e}function r0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Jn:e="ENVMAP_MODE_REFRACTION";break}return e}function a0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case uc:e="ENVMAP_BLENDING_MULTIPLY";break;case ad:e="ENVMAP_BLENDING_MIX";break;case od:e="ENVMAP_BLENDING_ADD";break}return e}function o0(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function l0(s,e,t,i){const n=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=n0(t),c=s0(t),h=r0(t),d=a0(t),u=o0(t),f=Zm(t),g=Km(r),v=n.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Dl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[Dl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tn?"#define TONE_MAPPING":"",t.toneMapping!==tn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==tn?$m("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ym("linearToOutputTexel",t.outputColorSpace),qm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),a=go(a),a=Pl(a,t),a=Ll(a,t),o=go(o),o=Pl(o,t),o=Ll(o,t),a=Il(a),o=Il(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+m+a,S=M+p+o,w=Cl(n,n.VERTEX_SHADER,_),A=Cl(n,n.FRAGMENT_SHADER,S);n.attachShader(v,w),n.attachShader(v,A),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function E(b){if(s.debug.checkShaderErrors){const P=n.getProgramInfoLog(v).trim(),k=n.getShaderInfoLog(w).trim(),C=n.getShaderInfoLog(A).trim();let B=!0,L=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,w,A);else{const W=Rl(n,w,"vertex"),O=Rl(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+W+`
`+O)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(k===""||C==="")&&(L=!1);L&&(b.diagnostics={runnable:B,programLog:P,vertexShader:{log:k,prefix:m},fragmentShader:{log:C,prefix:p}})}n.deleteShader(w),n.deleteShader(A),R=new br(n,v),N=jm(n,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let N;this.getAttributes=function(){return N===void 0&&E(this),N};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(v,Vm)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}let c0=0;class h0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new d0(e),t.set(e,i)),i}}class d0{constructor(e){this.id=c0++,this.code=e,this.usedTimes=0}}function u0(s,e,t,i,n,r,a){const o=new Po,l=new h0,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.reverseDepthBuffer,f=n.vertexTextures;let g=n.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,b,P,k,C){const B=k.fog,L=C.geometry,W=x.isMeshStandardMaterial?k.environment:null,O=(x.isMeshStandardMaterial?t:e).get(x.envMap||W),z=O&&O.mapping===Ir?O.image.height:null,$=v[x.type];x.precision!==null&&(g=n.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=Q!==void 0?Q.length:0;let oe=0;L.morphAttributes.position!==void 0&&(oe=1),L.morphAttributes.normal!==void 0&&(oe=2),L.morphAttributes.color!==void 0&&(oe=3);let Z,te,le,ue;if($){const zt=wi[$];Z=zt.vertexShader,te=zt.fragmentShader}else Z=x.vertexShader,te=x.fragmentShader,l.update(x),le=l.getVertexShaderID(x),ue=l.getFragmentShaderID(x);const De=s.getRenderTarget(),Le=C.isInstancedMesh===!0,We=C.isBatchedMesh===!0,et=!!x.map,qe=!!x.matcap,F=!!O,Et=!!x.aoMap,Oe=!!x.lightMap,Xe=!!x.bumpMap,Ee=!!x.normalMap,nt=!!x.displacementMap,Ue=!!x.emissiveMap,D=!!x.metalnessMap,y=!!x.roughnessMap,I=x.anisotropy>0,Y=x.clearcoat>0,K=x.dispersion>0,q=x.iridescence>0,ce=x.sheen>0,se=x.transmission>0,he=I&&!!x.anisotropyMap,Pe=Y&&!!x.clearcoatMap,ae=Y&&!!x.clearcoatNormalMap,me=Y&&!!x.clearcoatRoughnessMap,Re=q&&!!x.iridescenceMap,Ie=q&&!!x.iridescenceThicknessMap,_e=ce&&!!x.sheenColorMap,Ge=ce&&!!x.sheenRoughnessMap,ze=!!x.specularMap,Je=!!x.specularColorMap,H=!!x.specularIntensityMap,fe=se&&!!x.transmissionMap,ee=se&&!!x.thicknessMap,re=!!x.gradientMap,ge=!!x.alphaMap,xe=x.alphaTest>0,tt=!!x.alphaHash,bt=!!x.extensions;let Bt=tn;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(Bt=s.toneMapping);const st={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:te,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:We,batchingColor:We&&C._colorsTexture!==null,instancing:Le,instancingColor:Le&&C.instanceColor!==null,instancingMorph:Le&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:De===null?s.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:rn,alphaToCoverage:!!x.alphaToCoverage,map:et,matcap:qe,envMap:F,envMapMode:F&&O.mapping,envMapCubeUVHeight:z,aoMap:Et,lightMap:Oe,bumpMap:Xe,normalMap:Ee,displacementMap:f&&nt,emissiveMap:Ue,normalMapObjectSpace:Ee&&x.normalMapType===xd,normalMapTangentSpace:Ee&&x.normalMapType===wc,metalnessMap:D,roughnessMap:y,anisotropy:I,anisotropyMap:he,clearcoat:Y,clearcoatMap:Pe,clearcoatNormalMap:ae,clearcoatRoughnessMap:me,dispersion:K,iridescence:q,iridescenceMap:Re,iridescenceThicknessMap:Ie,sheen:ce,sheenColorMap:_e,sheenRoughnessMap:Ge,specularMap:ze,specularColorMap:Je,specularIntensityMap:H,transmission:se,transmissionMap:fe,thicknessMap:ee,gradientMap:re,opaque:x.transparent===!1&&x.blending===$n&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:xe,alphaHash:tt,combine:x.combine,mapUv:et&&m(x.map.channel),aoMapUv:Et&&m(x.aoMap.channel),lightMapUv:Oe&&m(x.lightMap.channel),bumpMapUv:Xe&&m(x.bumpMap.channel),normalMapUv:Ee&&m(x.normalMap.channel),displacementMapUv:nt&&m(x.displacementMap.channel),emissiveMapUv:Ue&&m(x.emissiveMap.channel),metalnessMapUv:D&&m(x.metalnessMap.channel),roughnessMapUv:y&&m(x.roughnessMap.channel),anisotropyMapUv:he&&m(x.anisotropyMap.channel),clearcoatMapUv:Pe&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:ae&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&m(x.sheenRoughnessMap.channel),specularMapUv:ze&&m(x.specularMap.channel),specularColorMapUv:Je&&m(x.specularColorMap.channel),specularIntensityMapUv:H&&m(x.specularIntensityMap.channel),transmissionMapUv:fe&&m(x.transmissionMap.channel),thicknessMapUv:ee&&m(x.thicknessMap.channel),alphaMapUv:ge&&m(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ee||I),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(et||ge),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:u,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Bt,decodeVideoTexture:et&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ht,flipSided:x.side===Xt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:bt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&x.extensions.multiDraw===!0||We)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function M(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(_(b,x),S(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function _(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function S(x,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.alphaToCoverage&&o.enable(20),x.push(o.mask)}function w(x){const b=v[x.type];let P;if(b){const k=wi[b];P=qd.clone(k.uniforms)}else P=x.uniforms;return P}function A(x,b){let P;for(let k=0,C=h.length;k<C;k++){const B=h[k];if(B.cacheKey===b){P=B,++P.usedTimes;break}}return P===void 0&&(P=new l0(s,b,x,r),h.push(P)),P}function E(x){if(--x.usedTimes===0){const b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),x.destroy()}}function R(x){l.remove(x)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:w,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:N}}function f0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function p0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ul(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Nl(){const s=[];let e=0;const t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function a(d,u,f,g,v,m){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),e++,p}function o(d,u,f,g,v,m){const p=a(d,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function l(d,u,f,g,v,m){const p=a(d,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||p0),i.length>1&&i.sort(u||Ul),n.length>1&&n.sort(u||Ul)}function h(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function m0(){let s=new WeakMap;function e(i,n){const r=s.get(i);let a;return r===void 0?(a=new Nl,s.set(i,[a])):n>=r.length?(a=new Nl,r.push(a)):a=r[n],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function g0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new $e};break;case"SpotLight":t={position:new U,direction:new U,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function v0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let x0=0;function y0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function _0(s){const e=new g0,t=v0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const n=new U,r=new Ke,a=new Ke;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,_=0,S=0,w=0,A=0,E=0;c.sort(y0);for(let N=0,x=c.length;N<x;N++){const b=c[N],P=b.color,k=b.intensity,C=b.distance,B=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=P.r*k,d+=P.g*k,u+=P.b*k;else if(b.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(b.sh.coefficients[L],k);E++}else if(b.isDirectionalLight){const L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const W=b.shadow,O=t.get(b);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=b.shadow.matrix,M++}i.directional[f]=L,f++}else if(b.isSpotLight){const L=e.get(b);L.position.setFromMatrixPosition(b.matrixWorld),L.color.copy(P).multiplyScalar(k),L.distance=C,L.coneCos=Math.cos(b.angle),L.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),L.decay=b.decay,i.spot[v]=L;const W=b.shadow;if(b.map&&(i.spotLightMap[w]=b.map,w++,W.updateMatrices(b),b.castShadow&&A++),i.spotLightMatrix[v]=W.matrix,b.castShadow){const O=t.get(b);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=B,S++}v++}else if(b.isRectAreaLight){const L=e.get(b);L.color.copy(P).multiplyScalar(k),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),i.rectArea[m]=L,m++}else if(b.isPointLight){const L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity),L.distance=b.distance,L.decay=b.decay,b.castShadow){const W=b.shadow,O=t.get(b);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=b.shadow.matrix,_++}i.point[g]=L,g++}else if(b.isHemisphereLight){const L=e.get(b);L.skyColor.copy(b.color).multiplyScalar(k),L.groundColor.copy(b.groundColor).multiplyScalar(k),i.hemi[p]=L,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==S||R.numSpotMaps!==w||R.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=S+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=S,R.numSpotMaps=w,R.numLightProbes=E,i.version=x0++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const _=c[p];if(_.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),d++}else if(_.isSpotLight){const S=i.spot[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const S=i.point[u];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function kl(s){const e=new _0(s),t=[],i=[];function n(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M0(s){let e=new WeakMap;function t(n,r=0){const a=e.get(n);let o;return a===void 0?(o=new kl(s),e.set(n,[o])):r>=a.length?(o=new kl(s),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class b0 extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class S0 extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`;function E0(s,e,t){let i=new Io;const n=new ve,r=new ve,a=new at,o=new b0({depthPacking:vd}),l=new S0,c={},h=t.maxTextureSize,d={[nn]:Xt,[Xt]:nn,[Ht]:Ht},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:w0,fragmentShader:T0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Yt;g.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new G(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let p=this.type;this.render=function(A,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const N=s.getRenderTarget(),x=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),P=s.state;P.setBlending(en),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const k=p!==Bi&&this.type===Bi,C=p===Bi&&this.type!==Bi;for(let B=0,L=A.length;B<L;B++){const W=A[B],O=W.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);const z=O.getFrameExtents();if(n.multiply(z),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/z.x),n.x=r.x*z.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/z.y),n.y=r.y*z.y,O.mapSize.y=r.y)),O.map===null||k===!0||C===!0){const Q=this.type!==Bi?{minFilter:jt,magFilter:jt}:{};O.map!==null&&O.map.dispose(),O.map=new bn(n.x,n.y,Q),O.map.texture.name=W.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const $=O.getViewportCount();for(let Q=0;Q<$;Q++){const ne=O.getViewport(Q);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),P.viewport(a),O.updateMatrices(W,Q),i=O.getFrustum(),S(E,R,O.camera,W,this.type)}O.isPointLightShadow!==!0&&this.type===Bi&&M(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(N,x,b)};function M(A,E){const R=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bn(n.x,n.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,R,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,R,f,v,null)}function _(A,E,R,N){let x=null;const b=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)x=b;else if(x=R.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const P=x.uuid,k=E.uuid;let C=c[P];C===void 0&&(C={},c[P]=C);let B=C[k];B===void 0&&(B=x.clone(),C[k]=B,E.addEventListener("dispose",w)),x=B}if(x.visible=E.visible,x.wireframe=E.wireframe,N===Bi?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:d[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const P=s.properties.get(x);P.light=R}return x}function S(A,E,R,N,x){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Bi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const k=e.update(A),C=A.material;if(Array.isArray(C)){const B=k.groups;for(let L=0,W=B.length;L<W;L++){const O=B[L],z=C[O.materialIndex];if(z&&z.visible){const $=_(A,z,N,x);A.onBeforeShadow(s,A,E,R,k,$,O),s.renderBufferDirect(R,null,k,$,A,O),A.onAfterShadow(s,A,E,R,k,$,O)}}}else if(C.visible){const B=_(A,C,N,x);A.onBeforeShadow(s,A,E,R,k,B,null),s.renderBufferDirect(R,null,k,B,A,null),A.onAfterShadow(s,A,E,R,k,B,null)}}const P=A.children;for(let k=0,C=P.length;k<C;k++)S(P[k],E,R,N,x)}function w(A){A.target.removeEventListener("dispose",w);for(const R in c){const N=c[R],x=A.target.uuid;x in N&&(N[x].dispose(),delete N[x])}}}const A0={[Ia]:Da,[Ua]:Ba,[Na]:za,[Kn]:ka,[Da]:Ia,[Ba]:Ua,[za]:Na,[ka]:Kn};function C0(s){function e(){let H=!1;const fe=new at;let ee=null;const re=new at(0,0,0,0);return{setMask:function(ge){ee!==ge&&!H&&(s.colorMask(ge,ge,ge,ge),ee=ge)},setLocked:function(ge){H=ge},setClear:function(ge,xe,tt,bt,Bt){Bt===!0&&(ge*=bt,xe*=bt,tt*=bt),fe.set(ge,xe,tt,bt),re.equals(fe)===!1&&(s.clearColor(ge,xe,tt,bt),re.copy(fe))},reset:function(){H=!1,ee=null,re.set(-1,0,0,0)}}}function t(){let H=!1,fe=!1,ee=null,re=null,ge=null;return{setReversed:function(xe){fe=xe},setTest:function(xe){xe?le(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(xe){ee!==xe&&!H&&(s.depthMask(xe),ee=xe)},setFunc:function(xe){if(fe&&(xe=A0[xe]),re!==xe){switch(xe){case Ia:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Ua:s.depthFunc(s.LESS);break;case Kn:s.depthFunc(s.LEQUAL);break;case Na:s.depthFunc(s.EQUAL);break;case ka:s.depthFunc(s.GEQUAL);break;case Ba:s.depthFunc(s.GREATER);break;case za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=xe}},setLocked:function(xe){H=xe},setClear:function(xe){ge!==xe&&(s.clearDepth(xe),ge=xe)},reset:function(){H=!1,ee=null,re=null,ge=null}}}function i(){let H=!1,fe=null,ee=null,re=null,ge=null,xe=null,tt=null,bt=null,Bt=null;return{setTest:function(st){H||(st?le(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(st){fe!==st&&!H&&(s.stencilMask(st),fe=st)},setFunc:function(st,zt,si){(ee!==st||re!==zt||ge!==si)&&(s.stencilFunc(st,zt,si),ee=st,re=zt,ge=si)},setOp:function(st,zt,si){(xe!==st||tt!==zt||bt!==si)&&(s.stencilOp(st,zt,si),xe=st,tt=zt,bt=si)},setLocked:function(st){H=st},setClear:function(st){Bt!==st&&(s.clearStencil(st),Bt=st)},reset:function(){H=!1,fe=null,ee=null,re=null,ge=null,xe=null,tt=null,bt=null,Bt=null}}}const n=new e,r=new t,a=new i,o=new WeakMap,l=new WeakMap;let c={},h={},d=new WeakMap,u=[],f=null,g=!1,v=null,m=null,p=null,M=null,_=null,S=null,w=null,A=new $e(0,0,0),E=0,R=!1,N=null,x=null,b=null,P=null,k=null;const C=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,L=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=L>=1):W.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=L>=2);let O=null,z={};const $=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),ne=new at().fromArray($),oe=new at().fromArray(Q);function Z(H,fe,ee,re){const ge=new Uint8Array(4),xe=s.createTexture();s.bindTexture(H,xe),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<ee;tt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,re,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(fe+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return xe}const te={};te[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),te[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),te[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),a.setClear(0),le(s.DEPTH_TEST),r.setFunc(Kn),Oe(!1),Xe(Xo),le(s.CULL_FACE),F(en);function le(H){c[H]!==!0&&(s.enable(H),c[H]=!0)}function ue(H){c[H]!==!1&&(s.disable(H),c[H]=!1)}function De(H,fe){return h[H]!==fe?(s.bindFramebuffer(H,fe),h[H]=fe,H===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=fe),H===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Le(H,fe){let ee=u,re=!1;if(H){ee=d.get(fe),ee===void 0&&(ee=[],d.set(fe,ee));const ge=H.textures;if(ee.length!==ge.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,tt=ge.length;xe<tt;xe++)ee[xe]=s.COLOR_ATTACHMENT0+xe;ee.length=ge.length,re=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,re=!0);re&&s.drawBuffers(ee)}function We(H){return f!==H?(s.useProgram(H),f=H,!0):!1}const et={[xn]:s.FUNC_ADD,[Gh]:s.FUNC_SUBTRACT,[Wh]:s.FUNC_REVERSE_SUBTRACT};et[Xh]=s.MIN,et[Yh]=s.MAX;const qe={[$h]:s.ZERO,[qh]:s.ONE,[Zh]:s.SRC_COLOR,[Pa]:s.SRC_ALPHA,[td]:s.SRC_ALPHA_SATURATE,[Qh]:s.DST_COLOR,[jh]:s.DST_ALPHA,[Kh]:s.ONE_MINUS_SRC_COLOR,[La]:s.ONE_MINUS_SRC_ALPHA,[ed]:s.ONE_MINUS_DST_COLOR,[Jh]:s.ONE_MINUS_DST_ALPHA,[id]:s.CONSTANT_COLOR,[nd]:s.ONE_MINUS_CONSTANT_COLOR,[sd]:s.CONSTANT_ALPHA,[rd]:s.ONE_MINUS_CONSTANT_ALPHA};function F(H,fe,ee,re,ge,xe,tt,bt,Bt,st){if(H===en){g===!0&&(ue(s.BLEND),g=!1);return}if(g===!1&&(le(s.BLEND),g=!0),H!==Vh){if(H!==v||st!==R){if((m!==xn||_!==xn)&&(s.blendEquation(s.FUNC_ADD),m=xn,_=xn),st)switch(H){case $n:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ti:s.blendFunc(s.ONE,s.ONE);break;case Yo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case $n:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ti:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $o:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}p=null,M=null,S=null,w=null,A.set(0,0,0),E=0,v=H,R=st}return}ge=ge||fe,xe=xe||ee,tt=tt||re,(fe!==m||ge!==_)&&(s.blendEquationSeparate(et[fe],et[ge]),m=fe,_=ge),(ee!==p||re!==M||xe!==S||tt!==w)&&(s.blendFuncSeparate(qe[ee],qe[re],qe[xe],qe[tt]),p=ee,M=re,S=xe,w=tt),(bt.equals(A)===!1||Bt!==E)&&(s.blendColor(bt.r,bt.g,bt.b,Bt),A.copy(bt),E=Bt),v=H,R=!1}function Et(H,fe){H.side===Ht?ue(s.CULL_FACE):le(s.CULL_FACE);let ee=H.side===Xt;fe&&(ee=!ee),Oe(ee),H.blending===$n&&H.transparent===!1?F(en):F(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),n.setMask(H.colorWrite);const re=H.stencilWrite;a.setTest(re),re&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),nt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(H){N!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),N=H)}function Xe(H){H!==Fh?(le(s.CULL_FACE),H!==x&&(H===Xo?s.cullFace(s.BACK):H===Oh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),x=H}function Ee(H){H!==b&&(B&&s.lineWidth(H),b=H)}function nt(H,fe,ee){H?(le(s.POLYGON_OFFSET_FILL),(P!==fe||k!==ee)&&(s.polygonOffset(fe,ee),P=fe,k=ee)):ue(s.POLYGON_OFFSET_FILL)}function Ue(H){H?le(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function D(H){H===void 0&&(H=s.TEXTURE0+C-1),O!==H&&(s.activeTexture(H),O=H)}function y(H,fe,ee){ee===void 0&&(O===null?ee=s.TEXTURE0+C-1:ee=O);let re=z[ee];re===void 0&&(re={type:void 0,texture:void 0},z[ee]=re),(re.type!==H||re.texture!==fe)&&(O!==ee&&(s.activeTexture(ee),O=ee),s.bindTexture(H,fe||te[H]),re.type=H,re.texture=fe)}function I(){const H=z[O];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ce(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(H){ne.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),ne.copy(H))}function _e(H){oe.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function Ge(H,fe){let ee=l.get(fe);ee===void 0&&(ee=new WeakMap,l.set(fe,ee));let re=ee.get(H);re===void 0&&(re=s.getUniformBlockIndex(fe,H.name),ee.set(H,re))}function ze(H,fe){const re=l.get(fe).get(H);o.get(fe)!==re&&(s.uniformBlockBinding(fe,re,H.__bindingPointIndex),o.set(fe,re))}function Je(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},O=null,z={},h={},d=new WeakMap,u=[],f=null,g=!1,v=null,m=null,p=null,M=null,_=null,S=null,w=null,A=new $e(0,0,0),E=0,R=!1,N=null,x=null,b=null,P=null,k=null,ne.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),n.reset(),r.reset(),a.reset()}return{buffers:{color:n,depth:r,stencil:a},enable:le,disable:ue,bindFramebuffer:De,drawBuffers:Le,useProgram:We,setBlending:F,setMaterial:Et,setFlipSided:Oe,setCullFace:Xe,setLineWidth:Ee,setPolygonOffset:nt,setScissorTest:Ue,activeTexture:D,bindTexture:y,unbindTexture:I,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:me,texImage3D:Re,updateUBOMapping:Ge,uniformBlockBinding:ze,texStorage2D:Pe,texStorage3D:ae,texSubImage2D:q,texSubImage3D:ce,compressedTexSubImage2D:se,compressedTexSubImage3D:he,scissor:Ie,viewport:_e,reset:Je}}function Bl(s,e,t,i){const n=R0(i);switch(t){case xc:return s*e;case _c:return s*e;case Mc:return s*e*2;case wo:return s*e/n.components*n.byteLength;case To:return s*e/n.components*n.byteLength;case bc:return s*e*2/n.components*n.byteLength;case Eo:return s*e*2/n.components*n.byteLength;case yc:return s*e*3/n.components*n.byteLength;case di:return s*e*4/n.components*n.byteLength;case Ao:return s*e*4/n.components*n.byteLength;case gr:case vr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xr:case yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ga:case Xa:return Math.max(s,16)*Math.max(e,8)/4;case Va:case Wa:return Math.max(s,8)*Math.max(e,8)/2;case Ya:case $a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case io:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case so:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ao:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case lo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case _r:case co:case ho:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sc:case uo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fo:case po:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R0(s){switch(s){case Vi:case mc:return{byteLength:1,components:1};case Ls:case gc:case Is:return{byteLength:2,components:1};case bo:case So:return{byteLength:2,components:4};case Mn:case Mo:case yi:return{byteLength:4,components:1};case vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function P0(s,e,t,i,n,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,y){return f?new OffscreenCanvas(D,y):Pr("canvas")}function v(D,y,I){let Y=1;const K=Ue(D);if((K.width>I||K.height>I)&&(Y=I/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const q=Math.floor(Y*K.width),ce=Math.floor(Y*K.height);d===void 0&&(d=g(q,ce));const se=y?g(q,ce):d;return se.width=q,se.height=ce,se.getContext("2d").drawImage(D,0,0,q,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+ce+")."),se}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),D;return D}function m(D){return D.generateMipmaps&&D.minFilter!==jt&&D.minFilter!==xi}function p(D){s.generateMipmap(D)}function M(D,y,I,Y,K=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let q=y;if(y===s.RED&&(I===s.FLOAT&&(q=s.R32F),I===s.HALF_FLOAT&&(q=s.R16F),I===s.UNSIGNED_BYTE&&(q=s.R8)),y===s.RED_INTEGER&&(I===s.UNSIGNED_BYTE&&(q=s.R8UI),I===s.UNSIGNED_SHORT&&(q=s.R16UI),I===s.UNSIGNED_INT&&(q=s.R32UI),I===s.BYTE&&(q=s.R8I),I===s.SHORT&&(q=s.R16I),I===s.INT&&(q=s.R32I)),y===s.RG&&(I===s.FLOAT&&(q=s.RG32F),I===s.HALF_FLOAT&&(q=s.RG16F),I===s.UNSIGNED_BYTE&&(q=s.RG8)),y===s.RG_INTEGER&&(I===s.UNSIGNED_BYTE&&(q=s.RG8UI),I===s.UNSIGNED_SHORT&&(q=s.RG16UI),I===s.UNSIGNED_INT&&(q=s.RG32UI),I===s.BYTE&&(q=s.RG8I),I===s.SHORT&&(q=s.RG16I),I===s.INT&&(q=s.RG32I)),y===s.RGB_INTEGER&&(I===s.UNSIGNED_BYTE&&(q=s.RGB8UI),I===s.UNSIGNED_SHORT&&(q=s.RGB16UI),I===s.UNSIGNED_INT&&(q=s.RGB32UI),I===s.BYTE&&(q=s.RGB8I),I===s.SHORT&&(q=s.RGB16I),I===s.INT&&(q=s.RGB32I)),y===s.RGBA_INTEGER&&(I===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),I===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),I===s.UNSIGNED_INT&&(q=s.RGBA32UI),I===s.BYTE&&(q=s.RGBA8I),I===s.SHORT&&(q=s.RGBA16I),I===s.INT&&(q=s.RGBA32I)),y===s.RGB&&I===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),y===s.RGBA){const ce=K?Tr:ct.getTransfer(Y);I===s.FLOAT&&(q=s.RGBA32F),I===s.HALF_FLOAT&&(q=s.RGBA16F),I===s.UNSIGNED_BYTE&&(q=ce===yt?s.SRGB8_ALPHA8:s.RGBA8),I===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),I===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(D,y){let I;return D?y===null||y===Mn||y===Qn?I=s.DEPTH24_STENCIL8:y===yi?I=s.DEPTH32F_STENCIL8:y===Ls&&(I=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mn||y===Qn?I=s.DEPTH_COMPONENT24:y===yi?I=s.DEPTH_COMPONENT32F:y===Ls&&(I=s.DEPTH_COMPONENT16),I}function S(D,y){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==jt&&D.minFilter!==xi?Math.log2(Math.max(y.width,y.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?y.mipmaps.length:1}function w(D){const y=D.target;y.removeEventListener("dispose",w),E(y),y.isVideoTexture&&h.delete(y)}function A(D){const y=D.target;y.removeEventListener("dispose",A),N(y)}function E(D){const y=i.get(D);if(y.__webglInit===void 0)return;const I=D.source,Y=u.get(I);if(Y){const K=Y[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&R(D),Object.keys(Y).length===0&&u.delete(I)}i.remove(D)}function R(D){const y=i.get(D);s.deleteTexture(y.__webglTexture);const I=D.source,Y=u.get(I);delete Y[y.__cacheKey],a.memory.textures--}function N(D){const y=i.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let K=0;K<y.__webglFramebuffer[Y].length;K++)s.deleteFramebuffer(y.__webglFramebuffer[Y][K]);else s.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)s.deleteFramebuffer(y.__webglFramebuffer[Y]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const I=D.textures;for(let Y=0,K=I.length;Y<K;Y++){const q=i.get(I[Y]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(I[Y])}i.remove(D)}let x=0;function b(){x=0}function P(){const D=x;return D>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+n.maxTextures),x+=1,D}function k(D){const y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()}function C(D,y){const I=i.get(D);if(D.isVideoTexture&&Ee(D),D.isRenderTargetTexture===!1&&D.version>0&&I.__version!==D.version){const Y=D.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(I,D,y);return}}t.bindTexture(s.TEXTURE_2D,I.__webglTexture,s.TEXTURE0+y)}function B(D,y){const I=i.get(D);if(D.version>0&&I.__version!==D.version){oe(I,D,y);return}t.bindTexture(s.TEXTURE_2D_ARRAY,I.__webglTexture,s.TEXTURE0+y)}function L(D,y){const I=i.get(D);if(D.version>0&&I.__version!==D.version){oe(I,D,y);return}t.bindTexture(s.TEXTURE_3D,I.__webglTexture,s.TEXTURE0+y)}function W(D,y){const I=i.get(D);if(D.version>0&&I.__version!==D.version){Z(I,D,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+y)}const O={[Ps]:s.REPEAT,[ni]:s.CLAMP_TO_EDGE,[Ha]:s.MIRRORED_REPEAT},z={[jt]:s.NEAREST,[md]:s.NEAREST_MIPMAP_NEAREST,[Bs]:s.NEAREST_MIPMAP_LINEAR,[xi]:s.LINEAR,[Hr]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},$={[yd]:s.NEVER,[Td]:s.ALWAYS,[_d]:s.LESS,[Tc]:s.LEQUAL,[Md]:s.EQUAL,[wd]:s.GEQUAL,[bd]:s.GREATER,[Sd]:s.NOTEQUAL};function Q(D,y){if(y.type===yi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xi||y.magFilter===Hr||y.magFilter===Bs||y.magFilter===_n||y.minFilter===xi||y.minFilter===Hr||y.minFilter===Bs||y.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,O[y.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,O[y.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,O[y.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,z[y.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,z[y.minFilter]),y.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,$[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==Bs&&y.minFilter!==_n||y.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ne(D,y){let I=!1;D.__webglInit===void 0&&(D.__webglInit=!0,y.addEventListener("dispose",w));const Y=y.source;let K=u.get(Y);K===void 0&&(K={},u.set(Y,K));const q=k(y);if(q!==D.__cacheKey){K[q]===void 0&&(K[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,I=!0),K[q].usedTimes++;const ce=K[D.__cacheKey];ce!==void 0&&(K[D.__cacheKey].usedTimes--,ce.usedTimes===0&&R(y)),D.__cacheKey=q,D.__webglTexture=K[q].texture}return I}function oe(D,y,I){let Y=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=s.TEXTURE_3D);const K=ne(D,y),q=y.source;t.bindTexture(Y,D.__webglTexture,s.TEXTURE0+I);const ce=i.get(q);if(q.version!==ce.__version||K===!0){t.activeTexture(s.TEXTURE0+I);const se=ct.getPrimaries(ct.workingColorSpace),he=y.colorSpace===ji?null:ct.getPrimaries(y.colorSpace),Pe=y.colorSpace===ji||se===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ae=v(y.image,!1,n.maxTextureSize);ae=nt(y,ae);const me=r.convert(y.format,y.colorSpace),Re=r.convert(y.type);let Ie=M(y.internalFormat,me,Re,y.colorSpace,y.isVideoTexture);Q(Y,y);let _e;const Ge=y.mipmaps,ze=y.isVideoTexture!==!0,Je=ce.__version===void 0||K===!0,H=q.dataReady,fe=S(y,ae);if(y.isDepthTexture)Ie=_(y.format===es,y.type),Je&&(ze?t.texStorage2D(s.TEXTURE_2D,1,Ie,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Ie,ae.width,ae.height,0,me,Re,null));else if(y.isDataTexture)if(Ge.length>0){ze&&Je&&t.texStorage2D(s.TEXTURE_2D,fe,Ie,Ge[0].width,Ge[0].height);for(let ee=0,re=Ge.length;ee<re;ee++)_e=Ge[ee],ze?H&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,_e.width,_e.height,me,Re,_e.data):t.texImage2D(s.TEXTURE_2D,ee,Ie,_e.width,_e.height,0,me,Re,_e.data);y.generateMipmaps=!1}else ze?(Je&&t.texStorage2D(s.TEXTURE_2D,fe,Ie,ae.width,ae.height),H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,me,Re,ae.data)):t.texImage2D(s.TEXTURE_2D,0,Ie,ae.width,ae.height,0,me,Re,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ze&&Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Ie,Ge[0].width,Ge[0].height,ae.depth);for(let ee=0,re=Ge.length;ee<re;ee++)if(_e=Ge[ee],y.format!==di)if(me!==null)if(ze){if(H)if(y.layerUpdates.size>0){const ge=Bl(_e.width,_e.height,y.format,y.type);for(const xe of y.layerUpdates){const tt=_e.data.subarray(xe*ge/_e.data.BYTES_PER_ELEMENT,(xe+1)*ge/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,xe,_e.width,_e.height,1,me,tt,0,0)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,_e.width,_e.height,ae.depth,me,_e.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,Ie,_e.width,_e.height,ae.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?H&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,_e.width,_e.height,ae.depth,me,Re,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,Ie,_e.width,_e.height,ae.depth,0,me,Re,_e.data)}else{ze&&Je&&t.texStorage2D(s.TEXTURE_2D,fe,Ie,Ge[0].width,Ge[0].height);for(let ee=0,re=Ge.length;ee<re;ee++)_e=Ge[ee],y.format!==di?me!==null?ze?H&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,_e.width,_e.height,me,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?H&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,_e.width,_e.height,me,Re,_e.data):t.texImage2D(s.TEXTURE_2D,ee,Ie,_e.width,_e.height,0,me,Re,_e.data)}else if(y.isDataArrayTexture)if(ze){if(Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,Ie,ae.width,ae.height,ae.depth),H)if(y.layerUpdates.size>0){const ee=Bl(ae.width,ae.height,y.format,y.type);for(const re of y.layerUpdates){const ge=ae.data.subarray(re*ee/ae.data.BYTES_PER_ELEMENT,(re+1)*ee/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,re,ae.width,ae.height,1,me,Re,ge)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,me,Re,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ie,ae.width,ae.height,ae.depth,0,me,Re,ae.data);else if(y.isData3DTexture)ze?(Je&&t.texStorage3D(s.TEXTURE_3D,fe,Ie,ae.width,ae.height,ae.depth),H&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,me,Re,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Ie,ae.width,ae.height,ae.depth,0,me,Re,ae.data);else if(y.isFramebufferTexture){if(Je)if(ze)t.texStorage2D(s.TEXTURE_2D,fe,Ie,ae.width,ae.height);else{let ee=ae.width,re=ae.height;for(let ge=0;ge<fe;ge++)t.texImage2D(s.TEXTURE_2D,ge,Ie,ee,re,0,me,Re,null),ee>>=1,re>>=1}}else if(Ge.length>0){if(ze&&Je){const ee=Ue(Ge[0]);t.texStorage2D(s.TEXTURE_2D,fe,Ie,ee.width,ee.height)}for(let ee=0,re=Ge.length;ee<re;ee++)_e=Ge[ee],ze?H&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,me,Re,_e):t.texImage2D(s.TEXTURE_2D,ee,Ie,me,Re,_e);y.generateMipmaps=!1}else if(ze){if(Je){const ee=Ue(ae);t.texStorage2D(s.TEXTURE_2D,fe,Ie,ee.width,ee.height)}H&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Re,ae)}else t.texImage2D(s.TEXTURE_2D,0,Ie,me,Re,ae);m(y)&&p(Y),ce.__version=q.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function Z(D,y,I){if(y.image.length!==6)return;const Y=ne(D,y),K=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+I);const q=i.get(K);if(K.version!==q.__version||Y===!0){t.activeTexture(s.TEXTURE0+I);const ce=ct.getPrimaries(ct.workingColorSpace),se=y.colorSpace===ji?null:ct.getPrimaries(y.colorSpace),he=y.colorSpace===ji||ce===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Pe=y.isCompressedTexture||y.image[0].isCompressedTexture,ae=y.image[0]&&y.image[0].isDataTexture,me=[];for(let re=0;re<6;re++)!Pe&&!ae?me[re]=v(y.image[re],!0,n.maxCubemapSize):me[re]=ae?y.image[re].image:y.image[re],me[re]=nt(y,me[re]);const Re=me[0],Ie=r.convert(y.format,y.colorSpace),_e=r.convert(y.type),Ge=M(y.internalFormat,Ie,_e,y.colorSpace),ze=y.isVideoTexture!==!0,Je=q.__version===void 0||Y===!0,H=K.dataReady;let fe=S(y,Re);Q(s.TEXTURE_CUBE_MAP,y);let ee;if(Pe){ze&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Ge,Re.width,Re.height);for(let re=0;re<6;re++){ee=me[re].mipmaps;for(let ge=0;ge<ee.length;ge++){const xe=ee[ge];y.format!==di?Ie!==null?ze?H&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge,0,0,xe.width,xe.height,Ie,xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge,Ge,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge,0,0,xe.width,xe.height,Ie,_e,xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge,Ge,xe.width,xe.height,0,Ie,_e,xe.data)}}}else{if(ee=y.mipmaps,ze&&Je){ee.length>0&&fe++;const re=Ue(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Ge,re.width,re.height)}for(let re=0;re<6;re++)if(ae){ze?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,me[re].width,me[re].height,Ie,_e,me[re].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ge,me[re].width,me[re].height,0,Ie,_e,me[re].data);for(let ge=0;ge<ee.length;ge++){const tt=ee[ge].image[re].image;ze?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge+1,0,0,tt.width,tt.height,Ie,_e,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge+1,Ge,tt.width,tt.height,0,Ie,_e,tt.data)}}else{ze?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ie,_e,me[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ge,Ie,_e,me[re]);for(let ge=0;ge<ee.length;ge++){const xe=ee[ge];ze?H&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge+1,0,0,Ie,_e,xe.image[re]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge+1,Ge,Ie,_e,xe.image[re])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),q.__version=K.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function te(D,y,I,Y,K,q){const ce=r.convert(I.format,I.colorSpace),se=r.convert(I.type),he=M(I.internalFormat,ce,se,I.colorSpace);if(!i.get(y).__hasExternalTextures){const ae=Math.max(1,y.width>>q),me=Math.max(1,y.height>>q);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,q,he,ae,me,y.depth,0,ce,se,null):t.texImage2D(K,q,he,ae,me,0,ce,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),Xe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,K,i.get(I).__webglTexture,0,Oe(y)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,K,i.get(I).__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(D,y,I){if(s.bindRenderbuffer(s.RENDERBUFFER,D),y.depthBuffer){const Y=y.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,q=_(y.stencilBuffer,K),ce=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=Oe(y);Xe(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,q,y.width,y.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,q,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,q,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,D)}else{const Y=y.textures;for(let K=0;K<Y.length;K++){const q=Y[K],ce=r.convert(q.format,q.colorSpace),se=r.convert(q.type),he=M(q.internalFormat,ce,se,q.colorSpace),Pe=Oe(y);I&&Xe(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,he,y.width,y.height):Xe(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,he,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,he,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(D,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),C(y.depthTexture,0);const Y=i.get(y.depthTexture).__webglTexture,K=Oe(y);if(y.depthTexture.format===qn)Xe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0);else if(y.depthTexture.format===es)Xe(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function De(D){const y=i.get(D),I=D.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==D.depthTexture){const Y=D.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=Y}if(D.depthTexture&&!y.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");ue(y.__webglFramebuffer,D)}else if(I){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=s.createRenderbuffer(),le(y.__webglDepthbuffer[Y],D,!1);else{const K=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),le(y.__webglDepthbuffer,D,!1);else{const Y=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,K)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(D,y,I){const Y=i.get(D);y!==void 0&&te(Y.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),I!==void 0&&De(D)}function We(D){const y=D.texture,I=i.get(D),Y=i.get(y);D.addEventListener("dispose",A);const K=D.textures,q=D.isWebGLCubeRenderTarget===!0,ce=K.length>1;if(ce||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=y.version,a.memory.textures++),q){I.__webglFramebuffer=[];for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[se]=[];for(let he=0;he<y.mipmaps.length;he++)I.__webglFramebuffer[se][he]=s.createFramebuffer()}else I.__webglFramebuffer[se]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let se=0;se<y.mipmaps.length;se++)I.__webglFramebuffer[se]=s.createFramebuffer()}else I.__webglFramebuffer=s.createFramebuffer();if(ce)for(let se=0,he=K.length;se<he;se++){const Pe=i.get(K[se]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&Xe(D)===!1){I.__webglMultisampledFramebuffer=s.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let se=0;se<K.length;se++){const he=K[se];I.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,I.__webglColorRenderbuffer[se]);const Pe=r.convert(he.format,he.colorSpace),ae=r.convert(he.type),me=M(he.internalFormat,Pe,ae,he.colorSpace,D.isXRRenderTarget===!0),Re=Oe(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,me,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,I.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(I.__webglDepthRenderbuffer=s.createRenderbuffer(),le(I.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Q(s.TEXTURE_CUBE_MAP,y);for(let se=0;se<6;se++)if(y.mipmaps&&y.mipmaps.length>0)for(let he=0;he<y.mipmaps.length;he++)te(I.__webglFramebuffer[se][he],D,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,he);else te(I.__webglFramebuffer[se],D,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(y)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let se=0,he=K.length;se<he;se++){const Pe=K[se],ae=i.get(Pe);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),Q(s.TEXTURE_2D,Pe),te(I.__webglFramebuffer,D,Pe,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,0),m(Pe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,Y.__webglTexture),Q(se,y),y.mipmaps&&y.mipmaps.length>0)for(let he=0;he<y.mipmaps.length;he++)te(I.__webglFramebuffer[he],D,y,s.COLOR_ATTACHMENT0,se,he);else te(I.__webglFramebuffer,D,y,s.COLOR_ATTACHMENT0,se,0);m(y)&&p(se),t.unbindTexture()}D.depthBuffer&&De(D)}function et(D){const y=D.textures;for(let I=0,Y=y.length;I<Y;I++){const K=y[I];if(m(K)){const q=D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ce=i.get(K).__webglTexture;t.bindTexture(q,ce),p(q),t.unbindTexture()}}}const qe=[],F=[];function Et(D){if(D.samples>0){if(Xe(D)===!1){const y=D.textures,I=D.width,Y=D.height;let K=s.COLOR_BUFFER_BIT;const q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=i.get(D),se=y.length>1;if(se)for(let he=0;he<y.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let he=0;he<y.length;he++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[he]);const Pe=i.get(y[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,I,Y,0,0,I,Y,K,s.NEAREST),l===!0&&(qe.length=0,F.length=0,qe.push(s.COLOR_ATTACHMENT0+he),D.depthBuffer&&D.resolveDepthBuffer===!1&&(qe.push(q),F.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let he=0;he<y.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,ce.__webglColorRenderbuffer[he]);const Pe=i.get(y[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const y=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Oe(D){return Math.min(n.maxSamples,D.samples)}function Xe(D){const y=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ee(D){const y=a.render.frame;h.get(D)!==y&&(h.set(D,y),D.update())}function nt(D,y){const I=D.colorSpace,Y=D.format,K=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||I!==rn&&I!==ji&&(ct.getTransfer(I)===yt?(Y!==di||K!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),y}function Ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=b,this.setTexture2D=C,this.setTexture2DArray=B,this.setTexture3D=L,this.setTextureCube=W,this.rebindTextures=Le,this.setupRenderTarget=We,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Xe}function L0(s,e){function t(i,n=ji){let r;const a=ct.getTransfer(n);if(i===Vi)return s.UNSIGNED_BYTE;if(i===bo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===So)return s.UNSIGNED_SHORT_5_5_5_1;if(i===vc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===mc)return s.BYTE;if(i===gc)return s.SHORT;if(i===Ls)return s.UNSIGNED_SHORT;if(i===Mo)return s.INT;if(i===Mn)return s.UNSIGNED_INT;if(i===yi)return s.FLOAT;if(i===Is)return s.HALF_FLOAT;if(i===xc)return s.ALPHA;if(i===yc)return s.RGB;if(i===di)return s.RGBA;if(i===_c)return s.LUMINANCE;if(i===Mc)return s.LUMINANCE_ALPHA;if(i===qn)return s.DEPTH_COMPONENT;if(i===es)return s.DEPTH_STENCIL;if(i===wo)return s.RED;if(i===To)return s.RED_INTEGER;if(i===bc)return s.RG;if(i===Eo)return s.RG_INTEGER;if(i===Ao)return s.RGBA_INTEGER;if(i===gr||i===vr||i===xr||i===yr)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Ga||i===Wa||i===Xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===$a||i===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ya||i===$a)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qa)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Za||i===Ka||i===ja||i===Ja||i===Qa||i===eo||i===to||i===io||i===no||i===so||i===ro||i===ao||i===oo||i===lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Za)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ka)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ja)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ja)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qa)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===io)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===no)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===so)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ro)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ao)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_r||i===co||i===ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_r)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===uo||i===fo||i===po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_r)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}class I0 extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class it extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const D0={type:"move"};class xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N0=`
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

}`;class k0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Vt,r=e.properties.get(n);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new sn({vertexShader:U0,fragmentShader:N0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new pt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B0 extends rs{constructor(e,t){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new k0,m=t.getContextAttributes();let p=null,M=null;const _=[],S=[],w=new ve;let A=null;const E=new Kt;E.layers.enable(1),E.viewport=new at;const R=new Kt;R.layers.enable(2),R.viewport=new at;const N=[E,R],x=new I0;x.layers.enable(1),x.layers.enable(2);let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=_[Z];return te===void 0&&(te=new xa,_[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=_[Z];return te===void 0&&(te=new xa,_[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=_[Z];return te===void 0&&(te=new xa,_[Z]=te),te.getHandSpace()};function k(Z){const te=S.indexOf(Z.inputSource);if(te===-1)return;const le=_[te];le!==void 0&&(le.update(Z.inputSource,Z.frame,c||a),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function C(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",C),n.removeEventListener("inputsourceschange",B);for(let Z=0;Z<_.length;Z++){const te=S[Z];te!==null&&(S[Z]=null,_[Z].disconnect(te))}b=null,P=null,v.reset(),e.setRenderTarget(p),f=null,u=null,d=null,n=null,M=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",C),n.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),n.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,te),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new bn(f.framebufferWidth,f.framebufferHeight,{format:di,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,le=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?es:qn,le=m.stencil?Qn:Mn);const De={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(De),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new bn(u.textureWidth,u.textureHeight,{format:di,type:Vi,depthTexture:new kc(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),oe.setContext(n),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(Z){for(let te=0;te<Z.removed.length;te++){const le=Z.removed[te],ue=S.indexOf(le);ue>=0&&(S[ue]=null,_[ue].disconnect(le))}for(let te=0;te<Z.added.length;te++){const le=Z.added[te];let ue=S.indexOf(le);if(ue===-1){for(let Le=0;Le<_.length;Le++)if(Le>=S.length){S.push(le),ue=Le;break}else if(S[Le]===null){S[Le]=le,ue=Le;break}if(ue===-1)break}const De=_[ue];De&&De.connect(le)}}const L=new U,W=new U;function O(Z,te,le){L.setFromMatrixPosition(te.matrixWorld),W.setFromMatrixPosition(le.matrixWorld);const ue=L.distanceTo(W),De=te.projectionMatrix.elements,Le=le.projectionMatrix.elements,We=De[14]/(De[10]-1),et=De[14]/(De[10]+1),qe=(De[9]+1)/De[5],F=(De[9]-1)/De[5],Et=(De[8]-1)/De[0],Oe=(Le[8]+1)/Le[0],Xe=We*Et,Ee=We*Oe,nt=ue/(-Et+Oe),Ue=nt*-Et;if(te.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ue),Z.translateZ(nt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),De[10]===-1)Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const D=We+nt,y=et+nt,I=Xe-Ue,Y=Ee+(ue-Ue),K=qe*et/y*D,q=F*et/y*D;Z.projectionMatrix.makePerspective(I,Y,K,q,D,y),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function z(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let te=Z.near,le=Z.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(le=v.depthFar)),x.near=R.near=E.near=te,x.far=R.far=E.far=le,(b!==x.near||P!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,P=x.far);const ue=Z.parent,De=x.cameras;z(x,ue);for(let Le=0;Le<De.length;Le++)z(De[Le],ue);De.length===2?O(x,E,R):x.projectionMatrix.copy(E.projectionMatrix),$(Z,x,ue)};function $(Z,te,le){le===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Rr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Q=null;function ne(Z,te){if(h=te.getViewerPose(c||a),g=te,h!==null){const le=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ue=!1;le.length!==x.cameras.length&&(x.cameras.length=0,ue=!0);for(let Le=0;Le<le.length;Le++){const We=le[Le];let et=null;if(f!==null)et=f.getViewport(We);else{const F=d.getViewSubImage(u,We);et=F.viewport,Le===0&&(e.setRenderTargetTextures(M,F.colorTexture,u.ignoreDepthValues?void 0:F.depthStencilTexture),e.setRenderTarget(M))}let qe=N[Le];qe===void 0&&(qe=new Kt,qe.layers.enable(Le),qe.viewport=new at,N[Le]=qe),qe.matrix.fromArray(We.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(We.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(et.x,et.y,et.width,et.height),Le===0&&(x.matrix.copy(qe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ue===!0&&x.cameras.push(qe)}const De=n.enabledFeatures;if(De&&De.includes("depth-sensing")){const Le=d.getDepthInformation(le[0]);Le&&Le.isValid&&Le.texture&&v.init(e,Le,n.renderState)}}for(let le=0;le<_.length;le++){const ue=S[le],De=_[le];ue!==null&&De!==void 0&&De.update(ue,te,c||a)}Q&&Q(Z,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const oe=new Uc;oe.setAnimationLoop(ne),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}}const un=new Ai,z0=new Ke;function F0(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Lc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),_=M.envMap,S=M.envMapRotation;_&&(m.envMap.value=_,un.copy(S),un.x*=-1,un.y*=-1,un.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(un.y*=-1,un.z*=-1),m.envMapRotation.value.setFromMatrix4(z0.makeRotationFromEuler(un)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function O0(s,e,t,i){let n={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const S=_.program;i.uniformBlockBinding(M,S)}function c(M,_){let S=n[M.id];S===void 0&&(g(M),S=h(M),n[M.id]=S,M.addEventListener("dispose",m));const w=_.program;i.updateUBOMapping(M,w);const A=e.render.frame;r[M.id]!==A&&(u(M),r[M.id]=A)}function h(M){const _=d();M.__bindingPointIndex=_;const S=s.createBuffer(),w=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,S),S}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const _=n[M.id],S=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,E=S.length;A<E;A++){const R=Array.isArray(S[A])?S[A]:[S[A]];for(let N=0,x=R.length;N<x;N++){const b=R[N];if(f(b,A,N,w)===!0){const P=b.__offset,k=Array.isArray(b.value)?b.value:[b.value];let C=0;for(let B=0;B<k.length;B++){const L=k[B],W=v(L);typeof L=="number"||typeof L=="boolean"?(b.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,P+C,b.__data)):L.isMatrix3?(b.__data[0]=L.elements[0],b.__data[1]=L.elements[1],b.__data[2]=L.elements[2],b.__data[3]=0,b.__data[4]=L.elements[3],b.__data[5]=L.elements[4],b.__data[6]=L.elements[5],b.__data[7]=0,b.__data[8]=L.elements[6],b.__data[9]=L.elements[7],b.__data[10]=L.elements[8],b.__data[11]=0):(L.toArray(b.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,_,S,w){const A=M.value,E=_+"_"+S;if(w[E]===void 0)return typeof A=="number"||typeof A=="boolean"?w[E]=A:w[E]=A.clone(),!0;{const R=w[E];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[E]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(M){const _=M.uniforms;let S=0;const w=16;for(let E=0,R=_.length;E<R;E++){const N=Array.isArray(_[E])?_[E]:[_[E]];for(let x=0,b=N.length;x<b;x++){const P=N[x],k=Array.isArray(P.value)?P.value:[P.value];for(let C=0,B=k.length;C<B;C++){const L=k[C],W=v(L),O=S%w,z=O%W.boundary,$=O+z;S+=z,$!==0&&w-$<W.storage&&(S+=w-$),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=W.storage}}}const A=S%w;return A>0&&(S+=w-A),M.__size=S,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function p(){for(const M in n)s.deleteBuffer(n[M]);a=[],n={},r={}}return{bind:l,update:c,dispose:p}}class H0{constructor(e={}){const{canvas:t=Ad(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const p=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=tn,this.toneMappingExposure=1;const _=this;let S=!1,w=0,A=0,E=null,R=-1,N=null;const x=new at,b=new at;let P=null;const k=new $e(0);let C=0,B=t.width,L=t.height,W=1,O=null,z=null;const $=new at(0,0,B,L),Q=new at(0,0,B,L);let ne=!1;const oe=new Io;let Z=!1,te=!1;const le=new Ke,ue=new Ke,De=new U,Le=new at,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function qe(){return E===null?W:1}let F=i;function Et(T,V){return t.getContext(T,V)}try{const T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_o}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){const V="webgl2";if(F=Et(V,T),F===null)throw Et(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Oe,Xe,Ee,nt,Ue,D,y,I,Y,K,q,ce,se,he,Pe,ae,me,Re,Ie,_e,Ge,ze,Je,H;function fe(){Oe=new Yp(F),Oe.init(),ze=new L0(F,Oe),Xe=new Op(F,Oe,e,ze),Ee=new C0(F),Xe.reverseDepthBuffer&&Ee.buffers.depth.setReversed(!0),nt=new Zp(F),Ue=new f0,D=new P0(F,Oe,Ee,Ue,Xe,ze,nt),y=new Vp(_),I=new Xp(_),Y=new tu(F),Je=new zp(F,Y),K=new $p(F,Y,nt,Je),q=new jp(F,K,Y,nt),Ie=new Kp(F,Xe,D),ae=new Hp(Ue),ce=new u0(_,y,I,Oe,Xe,Je,ae),se=new F0(_,Ue),he=new m0,Pe=new M0(Oe),Re=new Bp(_,y,I,Ee,q,u,l),me=new E0(_,q,Xe),H=new O0(F,nt,Xe,Ee),_e=new Fp(F,Oe,nt),Ge=new qp(F,Oe,nt),nt.programs=ce.programs,_.capabilities=Xe,_.extensions=Oe,_.properties=Ue,_.renderLists=he,_.shadowMap=me,_.state=Ee,_.info=nt}fe();const ee=new B0(_,F);this.xr=ee,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=Oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(B,L,!1))},this.getSize=function(T){return T.set(B,L)},this.setSize=function(T,V,j=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,L=V,t.width=Math.floor(T*W),t.height=Math.floor(V*W),j===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(B*W,L*W).floor()},this.setDrawingBufferSize=function(T,V,j){B=T,L=V,W=j,t.width=Math.floor(T*j),t.height=Math.floor(V*j),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(x)},this.getViewport=function(T){return T.copy($)},this.setViewport=function(T,V,j,J){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,V,j,J),Ee.viewport(x.copy($).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Q)},this.setScissor=function(T,V,j,J){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,V,j,J),Ee.scissor(b.copy(Q).multiplyScalar(W).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(T){Ee.setScissorTest(ne=T)},this.setOpaqueSort=function(T){O=T},this.setTransparentSort=function(T){z=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(T=!0,V=!0,j=!0){let J=0;if(T){let X=!1;if(E!==null){const de=E.texture.format;X=de===Ao||de===Eo||de===To}if(X){const de=E.texture.type,ye=de===Vi||de===Mn||de===Ls||de===Qn||de===bo||de===So,we=Re.getClearColor(),Te=Re.getClearAlpha(),Be=we.r,Fe=we.g,Ae=we.b;ye?(f[0]=Be,f[1]=Fe,f[2]=Ae,f[3]=Te,F.clearBufferuiv(F.COLOR,0,f)):(g[0]=Be,g[1]=Fe,g[2]=Ae,g[3]=Te,F.clearBufferiv(F.COLOR,0,g))}else J|=F.COLOR_BUFFER_BIT}V&&(J|=F.DEPTH_BUFFER_BIT,F.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),he.dispose(),Pe.dispose(),Ue.dispose(),y.dispose(),I.dispose(),q.dispose(),Je.dispose(),H.dispose(),ce.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Us),ee.removeEventListener("sessionend",Ns),Ri.stop()};function re(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=nt.autoReset,V=me.enabled,j=me.autoUpdate,J=me.needsUpdate,X=me.type;fe(),nt.autoReset=T,me.enabled=V,me.autoUpdate=j,me.needsUpdate=J,me.type=X}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){const V=T.target;V.removeEventListener("dispose",tt),bt(V)}function bt(T){Bt(T),Ue.remove(T)}function Bt(T){const V=Ue.get(T).programs;V!==void 0&&(V.forEach(function(j){ce.releaseProgram(j)}),T.isShaderMaterial&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,j,J,X,de){V===null&&(V=We);const ye=X.isMesh&&X.matrixWorld.determinant()<0,we=He(T,V,j,J,X);Ee.setMaterial(J,ye);let Te=j.index,Be=1;if(J.wireframe===!0){if(Te=K.getWireframeAttribute(j),Te===void 0)return;Be=2}const Fe=j.drawRange,Ae=j.attributes.position;let dt=Fe.start*Be,vt=(Fe.start+Fe.count)*Be;de!==null&&(dt=Math.max(dt,de.start*Be),vt=Math.min(vt,(de.start+de.count)*Be)),Te!==null?(dt=Math.max(dt,0),vt=Math.min(vt,Te.count)):Ae!=null&&(dt=Math.max(dt,0),vt=Math.min(vt,Ae.count));const St=vt-dt;if(St<0||St===1/0)return;Je.setup(X,J,we,j,Te);let Jt,ot=_e;if(Te!==null&&(Jt=Y.get(Te),ot=Ge,ot.setIndex(Jt)),X.isMesh)J.wireframe===!0?(Ee.setLineWidth(J.wireframeLinewidth*qe()),ot.setMode(F.LINES)):ot.setMode(F.TRIANGLES);else if(X.isLine){let Ce=J.linewidth;Ce===void 0&&(Ce=1),Ee.setLineWidth(Ce*qe()),X.isLineSegments?ot.setMode(F.LINES):X.isLineLoop?ot.setMode(F.LINE_LOOP):ot.setMode(F.LINE_STRIP)}else X.isPoints?ot.setMode(F.POINTS):X.isSprite&&ot.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ot.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))ot.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ce=X._multiDrawStarts,Nt=X._multiDrawCounts,lt=X._multiDrawCount,pi=Te?Y.get(Te).bytesPerElement:1,wn=Ue.get(J).currentProgram.getUniforms();for(let Qt=0;Qt<lt;Qt++)wn.setValue(F,"_gl_DrawID",Qt),ot.render(Ce[Qt]/pi,Nt[Qt])}else if(X.isInstancedMesh)ot.renderInstances(dt,St,X.count);else if(j.isInstancedBufferGeometry){const Ce=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Nt=Math.min(j.instanceCount,Ce);ot.renderInstances(dt,St,Nt)}else ot.render(dt,St)};function st(T,V,j){T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=Xt,T.needsUpdate=!0,ie(T,V,j),T.side=nn,T.needsUpdate=!0,ie(T,V,j),T.side=Ht):ie(T,V,j)}this.compile=function(T,V,j=null){j===null&&(j=T),m=Pe.get(j),m.init(V),M.push(m),j.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),T!==j&&T.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const J=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const de=X.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){const we=de[ye];st(we,j,X),J.add(we)}else st(de,j,X),J.add(de)}),M.pop(),m=null,J},this.compileAsync=function(T,V,j=null){const J=this.compile(T,V,j);return new Promise(X=>{function de(){if(J.forEach(function(ye){Ue.get(ye).currentProgram.isReady()&&J.delete(ye)}),J.size===0){X(T);return}setTimeout(de,10)}Oe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let zt=null;function si(T){zt&&zt(T)}function Us(){Ri.stop()}function Ns(){Ri.start()}const Ri=new Uc;Ri.setAnimationLoop(si),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(T){zt=T,ee.setAnimationLoop(T),T===null?Ri.stop():Ri.start()},ee.addEventListener("sessionstart",Us),ee.addEventListener("sessionend",Ns),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(V),V=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,V,E),m=Pe.get(T,M.length),m.init(V),M.push(m),ue.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),oe.setFromProjectionMatrix(ue),te=this.localClippingEnabled,Z=ae.init(this.clippingPlanes,te),v=he.get(T,p.length),v.init(),p.push(v),ee.enabled===!0&&ee.isPresenting===!0){const de=_.xr.getDepthSensingMesh();de!==null&&ls(de,V,-1/0,_.sortObjects)}ls(T,V,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(O,z),et=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,et&&Re.addToRenderList(v,T),this.info.render.frame++,Z===!0&&ae.beginShadows();const j=m.state.shadowsArray;me.render(j,T,V),Z===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=v.opaque,X=v.transmissive;if(m.setupLights(),V.isArrayCamera){const de=V.cameras;if(X.length>0)for(let ye=0,we=de.length;ye<we;ye++){const Te=de[ye];Pi(J,X,T,Te)}et&&Re.render(T);for(let ye=0,we=de.length;ye<we;ye++){const Te=de[ye];cs(v,T,Te,Te.viewport)}}else X.length>0&&Pi(J,X,T,V),et&&Re.render(T),cs(v,T,V);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(_,T,V),Je.resetDefaultState(),R=-1,N=null,M.pop(),M.length>0?(m=M[M.length-1],Z===!0&&ae.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function ls(T,V,j,J){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||oe.intersectsSprite(T)){J&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ue);const ye=q.update(T),we=T.material;we.visible&&v.push(T,ye,we,j,Le.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||oe.intersectsObject(T))){const ye=q.update(T),we=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Le.copy(ye.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(ue)),Array.isArray(we)){const Te=ye.groups;for(let Be=0,Fe=Te.length;Be<Fe;Be++){const Ae=Te[Be],dt=we[Ae.materialIndex];dt&&dt.visible&&v.push(T,ye,dt,j,Le.z,Ae)}}else we.visible&&v.push(T,ye,we,j,Le.z,null)}}const de=T.children;for(let ye=0,we=de.length;ye<we;ye++)ls(de[ye],V,j,J)}function cs(T,V,j,J){const X=T.opaque,de=T.transmissive,ye=T.transparent;m.setupLightsView(j),Z===!0&&ae.setGlobalState(_.clippingPlanes,j),J&&Ee.viewport(x.copy(J)),X.length>0&&fi(X,V,j),de.length>0&&fi(de,V,j),ye.length>0&&fi(ye,V,j),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Pi(T,V,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new bn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Is:Vi,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const de=m.state.transmissionRenderTarget[J.id],ye=J.viewport||x;de.setSize(ye.z,ye.w);const we=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(k),C=_.getClearAlpha(),C<1&&_.setClearColor(16777215,.5),_.clear(),et&&Re.render(j);const Te=_.toneMapping;_.toneMapping=tn;const Be=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),Z===!0&&ae.setGlobalState(_.clippingPlanes,J),fi(T,j,J),D.updateMultisampleRenderTarget(de),D.updateRenderTargetMipmap(de),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ae=0,dt=V.length;Ae<dt;Ae++){const vt=V[Ae],St=vt.object,Jt=vt.geometry,ot=vt.material,Ce=vt.group;if(ot.side===Ht&&St.layers.test(J.layers)){const Nt=ot.side;ot.side=Xt,ot.needsUpdate=!0,ks(St,j,J,Jt,ot,Ce),ot.side=Nt,ot.needsUpdate=!0,Fe=!0}}Fe===!0&&(D.updateMultisampleRenderTarget(de),D.updateRenderTargetMipmap(de))}_.setRenderTarget(we),_.setClearColor(k,C),Be!==void 0&&(J.viewport=Be),_.toneMapping=Te}function fi(T,V,j){const J=V.isScene===!0?V.overrideMaterial:null;for(let X=0,de=T.length;X<de;X++){const ye=T[X],we=ye.object,Te=ye.geometry,Be=J===null?ye.material:J,Fe=ye.group;we.layers.test(j.layers)&&ks(we,V,j,Te,Be,Fe)}}function ks(T,V,j,J,X,de){T.onBeforeRender(_,V,j,J,X,de),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(_,V,j,J,T,de),X.transparent===!0&&X.side===Ht&&X.forceSinglePass===!1?(X.side=Xt,X.needsUpdate=!0,_.renderBufferDirect(j,V,J,X,T,de),X.side=nn,X.needsUpdate=!0,_.renderBufferDirect(j,V,J,X,T,de),X.side=Ht):_.renderBufferDirect(j,V,J,X,T,de),T.onAfterRender(_,V,j,J,X,de)}function ie(T,V,j){V.isScene!==!0&&(V=We);const J=Ue.get(T),X=m.state.lights,de=m.state.shadowsArray,ye=X.state.version,we=ce.getParameters(T,X.state,de,V,j),Te=ce.getProgramCacheKey(we);let Be=J.programs;J.environment=T.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(T.isMeshStandardMaterial?I:y).get(T.envMap||J.environment),J.envMapRotation=J.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",tt),Be=new Map,J.programs=Be);let Fe=Be.get(Te);if(Fe!==void 0){if(J.currentProgram===Fe&&J.lightsStateVersion===ye)return ke(T,we),Fe}else we.uniforms=ce.getUniforms(T),T.onBeforeCompile(we,_),Fe=ce.acquireProgram(we,Te),Be.set(Te,Fe),J.uniforms=we.uniforms;const Ae=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=ae.uniform),ke(T,we),J.needsLights=ht(T),J.lightsStateVersion=ye,J.needsLights&&(Ae.ambientLightColor.value=X.state.ambient,Ae.lightProbe.value=X.state.probe,Ae.directionalLights.value=X.state.directional,Ae.directionalLightShadows.value=X.state.directionalShadow,Ae.spotLights.value=X.state.spot,Ae.spotLightShadows.value=X.state.spotShadow,Ae.rectAreaLights.value=X.state.rectArea,Ae.ltc_1.value=X.state.rectAreaLTC1,Ae.ltc_2.value=X.state.rectAreaLTC2,Ae.pointLights.value=X.state.point,Ae.pointLightShadows.value=X.state.pointShadow,Ae.hemisphereLights.value=X.state.hemi,Ae.directionalShadowMap.value=X.state.directionalShadowMap,Ae.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ae.spotShadowMap.value=X.state.spotShadowMap,Ae.spotLightMatrix.value=X.state.spotLightMatrix,Ae.spotLightMap.value=X.state.spotLightMap,Ae.pointShadowMap.value=X.state.pointShadowMap,Ae.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Fe,J.uniformsList=null,Fe}function be(T){if(T.uniformsList===null){const V=T.currentProgram.getUniforms();T.uniformsList=br.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function ke(T,V){const j=Ue.get(T);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function He(T,V,j,J,X){V.isScene!==!0&&(V=We),D.resetTextureUnits();const de=V.fog,ye=J.isMeshStandardMaterial?V.environment:null,we=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:rn,Te=(J.isMeshStandardMaterial?I:y).get(J.envMap||ye),Be=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Fe=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ae=!!j.morphAttributes.position,dt=!!j.morphAttributes.normal,vt=!!j.morphAttributes.color;let St=tn;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(St=_.toneMapping);const Jt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ot=Jt!==void 0?Jt.length:0,Ce=Ue.get(J),Nt=m.state.lights;if(Z===!0&&(te===!0||T!==N)){const ri=T===N&&J.id===R;ae.setState(J,T,ri)}let lt=!1;J.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Nt.state.version||Ce.outputColorSpace!==we||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Te||J.fog===!0&&Ce.fog!==de||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ae.numPlanes||Ce.numIntersection!==ae.numIntersection)||Ce.vertexAlphas!==Be||Ce.vertexTangents!==Fe||Ce.morphTargets!==Ae||Ce.morphNormals!==dt||Ce.morphColors!==vt||Ce.toneMapping!==St||Ce.morphTargetsCount!==ot)&&(lt=!0):(lt=!0,Ce.__version=J.version);let pi=Ce.currentProgram;lt===!0&&(pi=ie(J,V,X));let wn=!1,Qt=!1,zr=!1;const wt=pi.getUniforms(),Gi=Ce.uniforms;if(Ee.useProgram(pi.program)&&(wn=!0,Qt=!0,zr=!0),J.id!==R&&(R=J.id,Qt=!0),wn||N!==T){Xe.reverseDepthBuffer?(le.copy(T.projectionMatrix),Rd(le),Pd(le),wt.setValue(F,"projectionMatrix",le)):wt.setValue(F,"projectionMatrix",T.projectionMatrix),wt.setValue(F,"viewMatrix",T.matrixWorldInverse);const ri=wt.map.cameraPosition;ri!==void 0&&ri.setValue(F,De.setFromMatrixPosition(T.matrixWorld)),Xe.logarithmicDepthBuffer&&wt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&wt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),N!==T&&(N=T,Qt=!0,zr=!0)}if(X.isSkinnedMesh){wt.setOptional(F,X,"bindMatrix"),wt.setOptional(F,X,"bindMatrixInverse");const ri=X.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),wt.setValue(F,"boneTexture",ri.boneTexture,D))}X.isBatchedMesh&&(wt.setOptional(F,X,"batchingTexture"),wt.setValue(F,"batchingTexture",X._matricesTexture,D),wt.setOptional(F,X,"batchingIdTexture"),wt.setValue(F,"batchingIdTexture",X._indirectTexture,D),wt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&wt.setValue(F,"batchingColorTexture",X._colorsTexture,D));const Fr=j.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0)&&Ie.update(X,j,pi),(Qt||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,wt.setValue(F,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Gi.envMap.value=Te,Gi.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Gi.envMapIntensity.value=V.environmentIntensity),Qt&&(wt.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&Ve(Gi,zr),de&&J.fog===!0&&se.refreshFogUniforms(Gi,de),se.refreshMaterialUniforms(Gi,J,W,L,m.state.transmissionRenderTarget[T.id]),br.upload(F,be(Ce),Gi,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(br.upload(F,be(Ce),Gi,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&wt.setValue(F,"center",X.center),wt.setValue(F,"modelViewMatrix",X.modelViewMatrix),wt.setValue(F,"normalMatrix",X.normalMatrix),wt.setValue(F,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const ri=J.uniformsGroups;for(let Or=0,nh=ri.length;Or<nh;Or++){const Vo=ri[Or];H.update(Vo,pi),H.bind(Vo,pi)}}return pi}function Ve(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function ht(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,V,j){Ue.get(T.texture).__webglTexture=V,Ue.get(T.depthTexture).__webglTexture=j;const J=Ue.get(T);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||Oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,V){const j=Ue.get(T);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,j=0){E=T,w=V,A=j;let J=!0,X=null,de=!1,ye=!1;if(T){const Te=Ue.get(T);if(Te.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(Te.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(Te.__hasExternalTextures)D.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ae=T.depthTexture;if(Te.__boundDepthTexture!==Ae){if(Ae!==null&&Ue.has(Ae)&&(T.width!==Ae.image.width||T.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}const Be=T.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ye=!0);const Fe=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[V])?X=Fe[V][j]:X=Fe[V],de=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?X=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?X=Fe[j]:X=Fe,x.copy(T.viewport),b.copy(T.scissor),P=T.scissorTest}else x.copy($).multiplyScalar(W).floor(),b.copy(Q).multiplyScalar(W).floor(),P=ne;if(Ee.bindFramebuffer(F.FRAMEBUFFER,X)&&J&&Ee.drawBuffers(T,X),Ee.viewport(x),Ee.scissor(b),Ee.setScissorTest(P),de){const Te=Ue.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Te.__webglTexture,j)}else if(ye){const Te=Ue.get(T.texture),Be=V||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.__webglTexture,j||0,Be)}R=-1},this.readRenderTargetPixels=function(T,V,j,J,X,de,ye){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){Ee.bindFramebuffer(F.FRAMEBUFFER,we);try{const Te=T.texture,Be=Te.format,Fe=Te.type;if(!Xe.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-J&&j>=0&&j<=T.height-X&&F.readPixels(V,j,J,X,ze.convert(Be),ze.convert(Fe),de)}finally{const Te=E!==null?Ue.get(E).__webglFramebuffer:null;Ee.bindFramebuffer(F.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(T,V,j,J,X,de,ye){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){const Te=T.texture,Be=Te.format,Fe=Te.type;if(!Xe.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=T.width-J&&j>=0&&j<=T.height-X){Ee.bindFramebuffer(F.FRAMEBUFFER,we);const Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,de.byteLength,F.STREAM_READ),F.readPixels(V,j,J,X,ze.convert(Be),ze.convert(Fe),0);const dt=E!==null?Ue.get(E).__webglFramebuffer:null;Ee.bindFramebuffer(F.FRAMEBUFFER,dt);const vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cd(F,vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,de),F.deleteBuffer(Ae),F.deleteSync(vt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,V=null,j=0){T.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1]);const J=Math.pow(2,-j),X=Math.floor(T.image.width*J),de=Math.floor(T.image.height*J),ye=V!==null?V.x:0,we=V!==null?V.y:0;D.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,ye,we,X,de),Ee.unbindTexture()},this.copyTextureToTexture=function(T,V,j=null,J=null,X=0){T.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,T=arguments[1],V=arguments[2],X=arguments[3]||0,j=null);let de,ye,we,Te,Be,Fe;j!==null?(de=j.max.x-j.min.x,ye=j.max.y-j.min.y,we=j.min.x,Te=j.min.y):(de=T.image.width,ye=T.image.height,we=0,Te=0),J!==null?(Be=J.x,Fe=J.y):(Be=0,Fe=0);const Ae=ze.convert(V.format),dt=ze.convert(V.type);D.setTexture2D(V,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const vt=F.getParameter(F.UNPACK_ROW_LENGTH),St=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Jt=F.getParameter(F.UNPACK_SKIP_PIXELS),ot=F.getParameter(F.UNPACK_SKIP_ROWS),Ce=F.getParameter(F.UNPACK_SKIP_IMAGES),Nt=T.isCompressedTexture?T.mipmaps[X]:T.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Nt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Nt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,we),F.pixelStorei(F.UNPACK_SKIP_ROWS,Te),T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,X,Be,Fe,de,ye,Ae,dt,Nt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,X,Be,Fe,Nt.width,Nt.height,Ae,Nt.data):F.texSubImage2D(F.TEXTURE_2D,X,Be,Fe,de,ye,Ae,dt,Nt),F.pixelStorei(F.UNPACK_ROW_LENGTH,vt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ce),X===0&&V.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),Ee.unbindTexture()},this.copyTextureToTexture3D=function(T,V,j=null,J=null,X=0){T.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,T=arguments[2],V=arguments[3],X=arguments[4]||0);let de,ye,we,Te,Be,Fe,Ae,dt,vt;const St=T.isCompressedTexture?T.mipmaps[X]:T.image;j!==null?(de=j.max.x-j.min.x,ye=j.max.y-j.min.y,we=j.max.z-j.min.z,Te=j.min.x,Be=j.min.y,Fe=j.min.z):(de=St.width,ye=St.height,we=St.depth,Te=0,Be=0,Fe=0),J!==null?(Ae=J.x,dt=J.y,vt=J.z):(Ae=0,dt=0,vt=0);const Jt=ze.convert(V.format),ot=ze.convert(V.type);let Ce;if(V.isData3DTexture)D.setTexture3D(V,0),Ce=F.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)D.setTexture2DArray(V,0),Ce=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const Nt=F.getParameter(F.UNPACK_ROW_LENGTH),lt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),pi=F.getParameter(F.UNPACK_SKIP_PIXELS),wn=F.getParameter(F.UNPACK_SKIP_ROWS),Qt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,St.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Te),F.pixelStorei(F.UNPACK_SKIP_ROWS,Be),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Fe),T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ce,X,Ae,dt,vt,de,ye,we,Jt,ot,St.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,X,Ae,dt,vt,de,ye,we,Jt,St.data):F.texSubImage3D(Ce,X,Ae,dt,vt,de,ye,we,Jt,ot,St),F.pixelStorei(F.UNPACK_ROW_LENGTH,Nt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,lt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,pi),F.pixelStorei(F.UNPACK_SKIP_ROWS,wn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qt),X===0&&V.generateMipmaps&&F.generateMipmap(Ce),Ee.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),Ee.unbindTexture()},this.resetState=function(){w=0,A=0,E=null,Ee.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Co?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===Dr?"display-p3":"srgb"}}class Uo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new Uo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nr{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new Nr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class V0 extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class G0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mo,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gt=new U;class Lr{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),n=ut(n,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new ui(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Lr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hc extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fn;const ms=new U,On=new U,Hn=new U,Vn=new ve,gs=new ve,Vc=new Ke,sr=new U,vs=new U,rr=new U,zl=new ve,ya=new ve,Fl=new ve;class W0 extends gt{constructor(e=new Hc){if(super(),this.isSprite=!0,this.type="Sprite",Fn===void 0){Fn=new Yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new G0(t,5);Fn.setIndex([0,1,2,0,2,3]),Fn.setAttribute("position",new Lr(i,3,0,!1)),Fn.setAttribute("uv",new Lr(i,2,3,!1))}this.geometry=Fn,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),On.setFromMatrixScale(this.matrixWorld),Vc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&On.multiplyScalar(-Hn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;ar(sr.set(-.5,-.5,0),Hn,a,On,n,r),ar(vs.set(.5,-.5,0),Hn,a,On,n,r),ar(rr.set(.5,.5,0),Hn,a,On,n,r),zl.set(0,0),ya.set(1,0),Fl.set(1,1);let o=e.ray.intersectTriangle(sr,vs,rr,!1,ms);if(o===null&&(ar(vs.set(-.5,.5,0),Hn,a,On,n,r),ya.set(0,1),o=e.ray.intersectTriangle(sr,rr,vs,!1,ms),o===null))return;const l=e.ray.origin.distanceTo(ms);l<e.near||l>e.far||t.push({distance:l,point:ms.clone(),uv:hi.getInterpolation(ms,sr,vs,rr,zl,ya,Fl,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ar(s,e,t,i,n,r){Vn.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(gs.x=r*Vn.x-n*Vn.y,gs.y=n*Vn.x+r*Vn.y):gs.copy(Vn),s.copy(e),s.x+=gs.x,s.y+=gs.y,s.applyMatrix4(Vc)}const Ol=new U,Hl=new at,Vl=new at,X0=new U,Gl=new Ke,or=new U,_a=new Sn,Wl=new Ke,Ma=new Ro;class Y0 extends G{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qo,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,or),this.boundingBox.expandByPoint(or)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,or),this.boundingSphere.expandByPoint(or)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),e.ray.intersectsSphere(_a)!==!1&&(Wl.copy(n).invert(),Ma.copy(e.ray).applyMatrix4(Wl),!(this.boundingBox!==null&&Ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ma)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;Hl.fromBufferAttribute(n.attributes.skinIndex,e),Vl.fromBufferAttribute(n.attributes.skinWeight,e),Ol.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Vl.getComponent(r);if(a!==0){const o=Hl.getComponent(r);Gl.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(X0.copy(Ol).applyMatrix4(Gl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Gc extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Wc extends Vt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=jt,h=jt,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xl=new Ke,$0=new Ke;class No{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:$0;Xl.multiplyMatrices(o,t[r]),Xl.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new No(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Wc(t,e,e,di,yi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const r=e.bones[i];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Gc),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){const a=t[n];e.bones.push(a.uuid);const o=i[n];e.boneInverses.push(o.toArray())}return e}}class Yl extends ui{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gn=new Ke,$l=new Ke,lr=[],ql=new an,q0=new Ke,xs=new G,ys=new Sn;class As extends G{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,q0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gn),ql.copy(e.boundingBox).applyMatrix4(Gn),this.boundingBox.union(ql)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gn),ys.copy(e.boundingSphere).applyMatrix4(Gn),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(i),e.ray.intersectsSphere(ys)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Gn),$l.multiplyMatrices(i,Gn),xs.matrixWorld=$l,xs.raycast(e,lr);for(let a=0,o=lr.length;a<o;a++){const l=lr[a];l.instanceId=r,l.object=this,t.push(l)}lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wc(new Float32Array(n*this.count),n,this.count,wo,yi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ko extends Vt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let n=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);const h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);const a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new ve:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new U,n=[],r=[],a=[],o=new U,l=new Ke;for(let f=0;f<=e;f++){const g=f/e;n[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(kt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(n[f],r[f])}if(t===!0){let f=Math.acos(kt(r[0].dot(r[e]),-1,1));f/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],f*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Bo extends Ci{constructor(e=0,t=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){const i=t,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Z0 extends Bo{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zo(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+i*o}}}const cr=new U,ba=new zo,Sa=new zo,wa=new zo;class K0 extends Ci{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new U){const i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(cr.subVectors(n[0],n[1]).add(n[0]),c=cr);const d=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(cr.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=cr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ba.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Sa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),wa.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Sa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),wa.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(ba.calc(l),Sa.calc(l),wa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zl(s,e,t,i,n){const r=(i-e)*.5,a=(n-t)*.5,o=s*s,l=s*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*s+t}function j0(s,e){const t=1-s;return t*t*e}function J0(s,e){return 2*(1-s)*s*e}function Q0(s,e){return s*s*e}function Cs(s,e,t,i){return j0(s,e)+J0(s,t)+Q0(s,i)}function eg(s,e){const t=1-s;return t*t*t*e}function tg(s,e){const t=1-s;return 3*t*t*s*e}function ig(s,e){return 3*(1-s)*s*s*e}function ng(s,e){return s*s*s*e}function Rs(s,e,t,i,n){return eg(s,e)+tg(s,t)+ig(s,i)+ng(s,n)}class Xc extends Ci{constructor(e=new ve,t=new ve,i=new ve,n=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ve){const i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rs(e,n.x,r.x,a.x,o.x),Rs(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sg extends Ci{constructor(e=new U,t=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new U){const i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rs(e,n.x,r.x,a.x,o.x),Rs(e,n.y,r.y,a.y,o.y),Rs(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yc extends Ci{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rg extends Ci{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $c extends Ci{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){const i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Cs(e,n.x,r.x,a.x),Cs(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ag extends Ci{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Cs(e,n.x,r.x,a.x),Cs(e,n.y,r.y,a.y),Cs(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Zl(o,l.x,c.x,h.x,d.x),Zl(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(n.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const n=e.points[t];this.points.push(new ve().fromArray(n))}return this}}var Kl=Object.freeze({__proto__:null,ArcCurve:Z0,CatmullRomCurve3:K0,CubicBezierCurve:Xc,CubicBezierCurve3:sg,EllipseCurve:Bo,LineCurve:Yc,LineCurve3:rg,QuadraticBezierCurve:$c,QuadraticBezierCurve3:ag,SplineCurve:qc});class og extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const a=r[n],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const n=e.curves[t];this.curves.push(new Kl[n.type]().fromJSON(n))}return this}}class lg extends og{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Yc(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){const r=new $c(this.currentPoint.clone(),new ve(e,t),new ve(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){const o=new Xc(this.currentPoint.clone(),new ve(e,t),new ve(i,n),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new qc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){const c=new Bo(e,t,i,n,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fo extends Yt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=kt(n,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,d=new U,u=new ve,f=new U,g=new U,v=new U;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){const _=i+M*h*n,S=Math.sin(_),w=Math.cos(_);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*S,d.y=e[A].y,d.z=e[A].x*w,a.push(d.x,d.y,d.z),u.x=M/t,u.y=A/(e.length-1),o.push(u.x,u.y);const E=l[3*A+0]*S,R=l[3*A+1],N=l[3*A+0]*w;c.push(E,R,N)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){const S=_+M*e.length,w=S,A=S+e.length,E=S+e.length+1,R=S+1;r.push(w,A,R),r.push(E,R,A)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fo(e.points,e.segments,e.phiStart,e.phiLength)}}class Ji extends Fo{constructor(e=1,t=1,i=4,n=8){const r=new lg;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new Ji(e.radius,e.length,e.capSegments,e.radialSegments)}}class kr extends Yt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new U,h=new ve;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=i+d/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class _t extends Yt{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function M(){const S=new U,w=new U;let A=0;const E=(t-e)/i;for(let R=0;R<=r;R++){const N=[],x=R/r,b=x*(t-e)+e;for(let P=0;P<=n;P++){const k=P/n,C=k*l+o,B=Math.sin(C),L=Math.cos(C);w.x=b*B,w.y=-x*i+m,w.z=b*L,d.push(w.x,w.y,w.z),S.set(B,E,L).normalize(),u.push(S.x,S.y,S.z),f.push(k,1-x),N.push(g++)}v.push(N)}for(let R=0;R<n;R++)for(let N=0;N<r;N++){const x=v[N][R],b=v[N+1][R],P=v[N+1][R+1],k=v[N][R+1];e>0&&(h.push(x,b,k),A+=3),t>0&&(h.push(b,P,k),A+=3)}c.addGroup(p,A,0),p+=A}function _(S){const w=g,A=new ve,E=new U;let R=0;const N=S===!0?e:t,x=S===!0?1:-1;for(let P=1;P<=n;P++)d.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),g++;const b=g;for(let P=0;P<=n;P++){const C=P/n*l+o,B=Math.cos(C),L=Math.sin(C);E.x=N*L,E.y=m*x,E.z=N*B,d.push(E.x,E.y,E.z),u.push(0,x,0),A.x=B*.5+.5,A.y=L*.5*x+.5,f.push(A.x,A.y),g++}for(let P=0;P<n;P++){const k=w+P,C=b+P;S===!0?h.push(C,C+1,k):h.push(C+1,C,k),R+=3}c.addGroup(p,R,S===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class is extends _t{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new is(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi extends Yt{constructor(e=.5,t=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let d=e;const u=(t-e)/n,f=new U,g=new ve;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const M=p+m,_=M,S=M+i+1,w=M+i+2,A=M+1;o.push(_,S,A),o.push(S,w,A)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class mt extends Yt{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],_=p/i;let S=0;p===0&&a===0?S=.5/t:p===i&&l===Math.PI&&(S=-.5/t);for(let w=0;w<=t;w++){const A=w/t;d.x=-e*Math.cos(n+A*r)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(n+A*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(A+S,1-_),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const _=h[p][M+1],S=h[p][M],w=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&f.push(_,S,A),(p!==i-1||l<Math.PI)&&f.push(S,w,A)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Hi extends Yt{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new U,d=new U,u=new U;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,M=(n+1)*f+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Se extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Br extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Oo extends Br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ta=new Ke,jl=new U,Jl=new U;class Ho{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(jl),Jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jl),t.updateMatrixWorld(),Ta.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class cg extends Ho{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Rr*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class hg extends Br{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new cg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ql=new Ke,_s=new U,Ea=new U;class dg extends Ho{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_s.setFromMatrixPosition(e.matrixWorld),i.position.copy(_s),Ea.copy(i.position),Ea.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ea),i.updateMatrixWorld(),n.makeTranslation(-_s.x,-_s.y,-_s.z),Ql.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql)}}class ns extends Br{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new dg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ug extends Ho{constructor(){super(new Nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ss extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new ug}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ec=new Ke;class fg{constructor(e,t,i=0,n=1/0){this.ray=new Ro(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ec.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ec),this}intersectObject(e,t=!0,i=[]){return vo(e,this,i,t),i.sort(tc),i}intersectObjects(e,t=!0,i=[]){for(let n=0,r=e.length;n<r;n++)vo(e[n],this,i,t);return i.sort(tc),i}}function tc(s,e){return s.distance-e.distance}function vo(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)vo(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_o);const pg={walker:{name:"Walker",hp:72,speed:2.35,damage:12,attackRange:1.55,attackCooldown:1.15,reward:18,scale:1,radius:.44,skinColor:"#6e7f63",clothColor:"#3b424c",pantsColor:"#272b33",accentColor:"#7f1d1d",eyeColor:"#e11d48",mass:1},runner:{name:"Runner",hp:52,speed:4.45,damage:10,attackRange:1.45,attackCooldown:.78,reward:24,scale:.92,radius:.38,skinColor:"#8c7a6b",clothColor:"#5c2b29",pantsColor:"#262324",accentColor:"#dc2626",eyeColor:"#facc15",mass:.75},brute:{name:"Brute",hp:290,speed:1.85,damage:28,attackRange:1.95,attackCooldown:1.45,reward:60,scale:1.42,radius:.68,skinColor:"#576253",clothColor:"#292d34",pantsColor:"#1b1e23",accentColor:"#f97316",eyeColor:"#ff4500",mass:2.8,isElite:!0},spitter:{name:"Spitter",hp:84,speed:2.6,damage:14,attackRange:13,attackCooldown:2.45,reward:36,scale:.98,radius:.42,skinColor:"#537a5a",clothColor:"#273b2f",pantsColor:"#1d2620",accentColor:"#84cc16",eyeColor:"#a3e635",mass:.95,ranged:!0,isElite:!0,projectileSpeed:13.5},exploder:{name:"Exploder",hp:96,speed:3.05,damage:38,attackRange:2.3,attackCooldown:1,reward:45,scale:1.14,radius:.56,skinColor:"#7c5345",clothColor:"#451a1a",pantsColor:"#271b1b",accentColor:"#ff6b00",eyeColor:"#fde047",mass:1.35,isElite:!0,explodesOnDeath:!0,blastRadius:4.8,blastDamage:34}},mg={hospital:[{cloth:"#4c7c82",pants:"#2c4a4e"},{cloth:"#cbd5e1",pants:"#475569"},{cloth:"#3f5f63",pants:"#1e2f32"}],subway:[{cloth:"#524136",pants:"#29231f"},{cloth:"#3b4252",pants:"#1f242d"},{cloth:"#6b3b34",pants:"#2b201e"}],warehouse:[{cloth:"#b45309",pants:"#27272a"},{cloth:"#374151",pants:"#1f2937"},{cloth:"#a16207",pants:"#1c1917"}],bunker:[{cloth:"#ca8a04",pants:"#854d0e"},{cloth:"#3f6212",pants:"#1a2e05"},{cloth:"#334155",pants:"#1e293b"}],rooftop:[{cloth:"#27272a",pants:"#18181b"},{cloth:"#4c1d95",pants:"#1e1b4b"},{cloth:"#3f3f46",pants:"#18181b"}]},gg=[{id:"butcher",name:"THE BUTCHER",baseType:"brute",hpMultiplier:3.8,speed:2.45,damage:34,reward:260,scale:1.72,skinColor:"#634c4c",clothColor:"#2a1215",accentColor:"#ef4444",eyeColor:"#ff2222",specialAttack:"ground_slam",specialCooldown:5.5},{id:"stalker_alpha",name:"ALPHA STALKER",baseType:"runner",hpMultiplier:5.4,speed:4.75,damage:26,reward:320,scale:1.48,skinColor:"#3f4d43",clothColor:"#1b1f27",accentColor:"#f59e0b",eyeColor:"#facc15",specialAttack:"leap_pounce",specialCooldown:4.8},{id:"bio_viper",name:"PLAGUE MATRIARCH",baseType:"spitter",hpMultiplier:4.9,speed:2.75,damage:24,reward:380,scale:1.62,skinColor:"#396142",clothColor:"#192920",accentColor:"#84cc16",eyeColor:"#bef264",ranged:!0,specialAttack:"acid_mortar",specialCooldown:5.2},{id:"core_detonator",name:"VOLATILE TITAN",baseType:"exploder",hpMultiplier:5.2,speed:2.85,damage:42,reward:450,scale:1.78,skinColor:"#6b3828",clothColor:"#2e110c",accentColor:"#ff5500",eyeColor:"#fef08a",explodesOnDeath:!0,blastRadius:6.5,blastDamage:45,specialAttack:"summon_exploders",specialCooldown:7},{id:"omega_overlord",name:"DEADZONE OVERLORD",baseType:"brute",hpMultiplier:7,speed:3.05,damage:48,reward:750,scale:2,skinColor:"#3d2f3b",clothColor:"#17121b",accentColor:"#a855f7",eyeColor:"#e879f9",specialAttack:"overlord_wrath",specialCooldown:4.6,enrageHpPct:.5}],fn={types:pg,arenaCostumes:mg,bosses:gg},vg=[{id:"subway",sectorCode:"T-03",stencilSub:"CONCOURSE",signText:"T-03  TRANSIT CONCOURSE  |||",name:"Transit Concourse",subtitle:"B1 Station Hall",size:{width:34,depth:26},floorTexture:"concourse_tile",wallTexture:"sci_wall_teal",trimColor:"#14b8a6",accentHex:"#2dd4bf",fogColor:"#0a1015",fogNear:22,fogFar:56,ambientSky:"#4b6b7a",ambientGround:"#10161c",dirLightColor:"#cceef5",dirLightIntensity:1.28,accentLights:[{x:-10,y:3.4,z:-8,color:"#2dd4bf",intensity:2.4,distance:16},{x:10,y:3.4,z:8,color:"#06b6d4",intensity:2.4,distance:16},{x:0,y:3.8,z:0,color:"#38bdf8",intensity:1.8,distance:15}],partitionWalls:[{x:-9.5,z:-7.5,w:6,d:1.4},{x:9.5,z:-7.5,w:6,d:1.4},{x:-9.5,z:7.5,w:6,d:1.4},{x:9.5,z:7.5,w:6,d:1.4}],hvacUnits:[{x:11.5,z:3.2,rotY:0},{x:-12.5,z:-2.5,rotY:1.57}],batteryRacks:[{x:11.2,z:-3.2,rotY:0},{x:-12.2,z:3.5,rotY:0}],crates:[{x:-5.8,z:-3.6,w:1.7,h:1.3,d:1.7,style:"wood"},{x:5.8,z:3.6,w:1.7,h:1.3,d:1.7,style:"wood"},{x:-5.5,z:4.2,w:1.8,h:1.35,d:1.5,style:"metal"},{x:5.5,z:-4.2,w:1.8,h:1.35,d:1.5,style:"metal"}],shelves:[{x:-15.2,z:-9.5,rotY:1.57},{x:15.2,z:9.5,rotY:1.57}],drains:[{x:-4,z:-6},{x:4,z:-6},{x:-4,z:6},{x:4,z:6},{x:-8,z:0},{x:8,z:0}],cables:[{x:-8.5,z:-4.8},{x:8.5,z:5.2},{x:-2.5,z:-10.2}],barrels:[{x:-3.2,z:-5.2},{x:3.8,z:4.8},{x:-11.5,z:.4},{x:8.2,z:-.5},{x:0,z:-9.8}]},{id:"hospital",sectorCode:"H-02",stencilSub:"MEDBAY",signText:"H-02  QUARANTINE WARD  +",name:"Quarantine Medbay",subtitle:"St. Jude Bio-Wing",size:{width:34,depth:28},floorTexture:"hospital_tile",wallTexture:"sci_wall_teal",trimColor:"#06b6d4",accentHex:"#22d3ee",fogColor:"#081216",fogNear:22,fogFar:56,ambientSky:"#4a737d",ambientGround:"#0f181c",dirLightColor:"#ccf2f4",dirLightIntensity:1.25,accentLights:[{x:-10,y:3.5,z:-8,color:"#22d3ee",intensity:2.6,distance:16},{x:10,y:3.5,z:8,color:"#f43f5e",intensity:2.2,distance:15},{x:0,y:3.8,z:0,color:"#5eead4",intensity:1.7,distance:15}],partitionWalls:[{x:-8.5,z:0,w:6.8,d:1.3},{x:8.5,z:0,w:6.8,d:1.3},{x:0,z:-8.5,w:1.3,d:5.2}],hvacUnits:[{x:-12.8,z:-9.2,rotY:0},{x:12.8,z:9.2,rotY:0}],batteryRacks:[{x:12.6,z:-8.5,rotY:0},{x:-12.6,z:8.5,rotY:0}],crates:[{x:-5.5,z:5.5,w:1.7,h:1.25,d:1.7,style:"medical"},{x:5.5,z:-5.5,w:1.8,h:1.3,d:1.6,style:"medical"},{x:-11.5,z:-4.2,w:1.7,h:1.35,d:1.9,style:"wood"},{x:11.5,z:4.2,w:1.9,h:1.3,d:1.7,style:"wood"}],shelves:[{x:-14.8,z:-3.5,rotY:1.57},{x:14.8,z:3.5,rotY:1.57}],drains:[{x:-3.5,z:-4.5},{x:3.5,z:-4.5},{x:-3.5,z:4.5},{x:3.5,z:4.5},{x:0,z:8.5}],cables:[{x:-6.5,z:-8.5},{x:7.5,z:7.8}],barrels:[{x:-3.5,z:-6.5},{x:4.5,z:5.5},{x:-9.5,z:7.5},{x:9.5,z:-7.5},{x:.5,z:9.8}]},{id:"warehouse",sectorCode:"W-01",stencilSub:"CARGO BAY",signText:"W-01  DOCKSIDE DEPOT  ///",name:"Dockside Cargo",subtitle:"Sector 4 Freight Deck",size:{width:36,depth:28},floorTexture:"hazard_concrete",wallTexture:"metal_panel",trimColor:"#eab308",accentHex:"#38bdf8",fogColor:"#0b1017",fogNear:22,fogFar:58,ambientSky:"#4c6278",ambientGround:"#11161e",dirLightColor:"#d8ecff",dirLightIntensity:1.28,accentLights:[{x:-11,y:3.6,z:-9,color:"#eab308",intensity:2.4,distance:17},{x:11,y:3.6,z:9,color:"#2dd4bf",intensity:2.4,distance:17},{x:0,y:3.8,z:0,color:"#38bdf8",intensity:1.7,distance:15}],partitionWalls:[{x:-9.5,z:-6.5,w:5.2,d:1.4},{x:9.5,z:6.5,w:5.2,d:1.4},{x:9.5,z:-6.5,w:1.4,d:5.2},{x:-9.5,z:6.5,w:1.4,d:5.2}],hvacUnits:[{x:-14,z:0,rotY:1.57},{x:14,z:0,rotY:1.57}],batteryRacks:[{x:0,z:-11,rotY:1.57},{x:13.5,z:-10.5,rotY:0}],crates:[{x:-4.2,z:-3.8,w:2,h:1.45,d:2,style:"wood"},{x:4.2,z:3.8,w:2,h:1.45,d:2,style:"wood"},{x:-4.5,z:4.2,w:1.8,h:1.35,d:1.8,style:"metal"},{x:4.5,z:-4.2,w:1.8,h:1.35,d:1.8,style:"metal"},{x:-13.2,z:-9.5,w:1.8,h:1.35,d:1.8,style:"wood"}],shelves:[{x:-15.5,z:10.5,rotY:0},{x:15.5,z:10.5,rotY:0}],drains:[{x:-6.5,z:0},{x:6.5,z:0},{x:0,z:-6.5},{x:0,z:6.5}],cables:[{x:-7.5,z:3.2},{x:7.5,z:-3.2},{x:2.5,z:10.5}],barrels:[{x:-6.5,z:2.2},{x:6.5,z:-2.2},{x:0,z:8.8},{x:0,z:-7.2},{x:-11.5,z:-10.5},{x:11.5,z:10.5}]},{id:"bunker",sectorCode:"B-05",stencilSub:"REACTOR CORE",signText:"B-05  BIO-CONTAINMENT  !",name:"Bio-Lab Reactor",subtitle:"Sublevel-5 Core",size:{width:34,depth:28},floorTexture:"metal_grid",wallTexture:"bunker_panel",trimColor:"#14b8a6",accentHex:"#10b981",fogColor:"#071211",fogNear:20,fogFar:54,ambientSky:"#3a6964",ambientGround:"#0c1716",dirLightColor:"#bbf7e8",dirLightIntensity:1.2,accentLights:[{x:-10,y:3.5,z:-8,color:"#14b8a6",intensity:2.8,distance:17},{x:10,y:3.5,z:8,color:"#22c55e",intensity:2.5,distance:17},{x:0,y:3.8,z:0,color:"#06b6d4",intensity:2,distance:15}],partitionWalls:[{x:0,z:-7.5,w:8,d:1.3},{x:0,z:7.5,w:8,d:1.3},{x:-10.2,z:0,w:1.3,d:6.5},{x:10.2,z:0,w:1.3,d:6.5}],hvacUnits:[{x:-13.2,z:-9.5,rotY:0},{x:13.2,z:-9.5,rotY:0}],batteryRacks:[{x:-13.2,z:9.5,rotY:0},{x:13.2,z:9.5,rotY:0}],crates:[{x:-5.5,z:-3.5,w:1.7,h:1.35,d:1.7,style:"metal"},{x:5.5,z:3.5,w:1.7,h:1.35,d:1.7,style:"metal"},{x:-5.5,z:3.5,w:1.6,h:1.25,d:1.6,style:"medical"},{x:5.5,z:-3.5,w:1.6,h:1.25,d:1.6,style:"wood"}],shelves:[{x:-14.8,z:-2.5,rotY:1.57},{x:14.8,z:2.5,rotY:1.57}],drains:[{x:-5,z:0},{x:5,z:0},{x:0,z:-4},{x:0,z:4}],cables:[{x:-7.8,z:-6.2},{x:7.8,z:6.2}],barrels:[{x:0,z:-4.2},{x:0,z:4.2},{x:-12.8,z:-4.5},{x:12.8,z:4.5},{x:-12.8,z:5.5}]},{id:"rooftop",sectorCode:"R-04",stencilSub:"HELIPAD",signText:"R-04  EXTRACTION DECK  ^",name:"Extraction Helipad",subtitle:"Citadel Spire Roof",size:{width:36,depth:30},floorTexture:"asphalt",wallTexture:"concrete_parapet",trimColor:"#06b6d4",accentHex:"#38bdf8",fogColor:"#0b0f18",fogNear:24,fogFar:62,ambientSky:"#4b5e80",ambientGround:"#11141f",dirLightColor:"#dbeafe",dirLightIntensity:1.32,accentLights:[{x:-12,y:3.8,z:-10,color:"#38bdf8",intensity:2.8,distance:20},{x:12,y:3.8,z:10,color:"#f43f5e",intensity:2.6,distance:20},{x:0,y:4.2,z:0,color:"#2dd4bf",intensity:1.8,distance:16}],partitionWalls:[{x:-10,z:-8.2,w:4.4,d:1.8},{x:10,z:-8.2,w:4.4,d:1.8},{x:-10,z:8.2,w:4.4,d:1.8},{x:10,z:8.2,w:4.4,d:1.8}],hvacUnits:[{x:-14.2,z:0,rotY:1.57},{x:14.2,z:0,rotY:1.57}],batteryRacks:[{x:0,z:-11.5,rotY:1.57},{x:0,z:11.5,rotY:1.57}],crates:[{x:-6.2,z:0,w:1.9,h:1.3,d:1.9,style:"metal"},{x:6.2,z:0,w:1.9,h:1.3,d:1.9,style:"metal"},{x:0,z:-6.8,w:2.2,h:1.35,d:1.6,style:"wood"},{x:0,z:6.8,w:2.2,h:1.35,d:1.6,style:"wood"}],shelves:[{x:-15.2,z:-11,rotY:0},{x:15.2,z:11,rotY:0}],drains:[{x:-6.5,z:-5.5},{x:6.5,z:-5.5},{x:-6.5,z:5.5},{x:6.5,z:5.5}],cables:[{x:-4.2,z:-9.8},{x:4.2,z:9.8}],barrels:[{x:-4.5,z:-4.5},{x:4.5,z:-4.5},{x:-4.5,z:4.5},{x:4.5,z:4.5},{x:-12.5,z:-3.5},{x:12.5,z:3.5}]}],ic={arenas:vg},xg=[{id:"vampiric",name:"Vampiric Rounds",tag:"SURVIVAL",desc:"Restore +4 HP on every zombie kill (stacks).",icon:"♥"},{id:"explosive_hs",name:"Explosive Headshots",tag:"COMBAT",desc:"Headshot kills trigger a 3.6m shockwave damaging nearby zombies.",icon:"✦"},{id:"cryo_bullets",name:"Cryo Rounds",tag:"CONTROL",desc:"Bullets chill zombies, slowing their movement by 35% for 2s.",icon:"❄"},{id:"quick_hands",name:"Quick Hands",tag:"AGILITY",desc:"+22% reload speed and -20% dodge roll cooldown.",icon:"⚡"},{id:"demolitionist",name:"Demolitionist",tag:"ORDNANCE",desc:"+30% explosion blast damage & +1 free Frag Grenade each level.",icon:"✹"},{id:"heavy_frame",name:"Heavy Frame",tag:"SURVIVAL",desc:"+25 Max HP (healed immediately) and +10% movement speed.",icon:"✚"},{id:"sentry_overclock",name:"Sentry Overclock",tag:"TECH",desc:"+35% Sentry Turret fire rate & +40% turret ammo capacity.",icon:"⚙"},{id:"bounty_hunter",name:"Bounty Hunter",tag:"ECONOMY",desc:"+30% cash earned from all zombie kills and wave bonuses.",icon:"$"}],yg={perks:xg};class _g{constructor(){this.ctx=null,this.volume=.75,this.noiseBuffer=null,this.ambientGain=null,this.ambientNodes=[],this.ambientActive=!1,this.bossMusicActive=!1,this.bossStep=0,this.bossTimer=0,this.heartbeatTimer=0,this.groanTimer=2.5}unlock(){{try{if(!this.ctx||this.ctx.state==="closed"){this.stopAmbient();const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.webSources=new Set;for(const i of["createOscillator","createBufferSource"]){const n=this.ctx[i].bind(this.ctx);this.ctx[i]=(...r)=>{const a=n(...r);return this.webSources.add(a),a.addEventListener("ended",()=>{a.disconnect(),this.webSources.delete(a)},{once:!0}),a}}this._buildNoiseBuffer();const t=this.ctx.createBufferSource();t.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),t.connect(this.ctx.destination),t.onended=()=>t.disconnect(),t.start()}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}catch{}return}}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.ambientActive?.11*this.volume:0,this.ctx.currentTime,.2)}_buildNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate*1.2,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);for(let n=0;n<e;n++)i[n]=Math.random()*2-1;this.noiseBuffer=t}_gain(e){const t=this.ctx.createGain();return t.gain.value=e*this.volume,t.connect(this.ctx.destination),t}startAmbient(){if(!this.ctx||this.ambientActive)return;this.ambientActive=!0;const e=this.ctx.currentTime;this.ambientGain=this.ctx.createGain(),this.ambientGain.gain.setValueAtTime(.001,e),this.ambientGain.gain.linearRampToValueAtTime(.11*this.volume,e+1.2),this.ambientGain.connect(this.ctx.destination);const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=180,t.connect(this.ambientGain),this.ambientFilter=t;const i=[46.25,46.85,69.3];this.ambientNodes=i.map(n=>{const r=this.ctx.createOscillator();return r.type="sawtooth",r.frequency.value=n,r.connect(t),r.start(e),r})}stopAmbient(){if(this.ambientActive){this.ambientActive=!1,this.bossMusicActive=!1;for(const e of this.ambientNodes){try{e.stop()}catch{}try{e.disconnect()}catch{}}if(this.ambientNodes=[],this.ambientFilter&&(this.ambientFilter.disconnect(),this.ambientFilter=null),this.ambientGain){try{this.ambientGain.disconnect()}catch{}this.ambientGain=null}}}setBossMusic(e){this.bossMusicActive=e,e&&(this.bossStep=0,this.bossTimer=0)}updateAtmosphere(e,t,i,n){if(!(!t||!this.ctx||this.volume<=.01)){if(this.bossMusicActive&&(this.bossTimer-=e,this.bossTimer<=0)){this.bossTimer=.22;const r=[55,55,65.4,55,73.4,55,61.7,51.9],a=r[this.bossStep%r.length],o=this.ctx.currentTime,l=this.ctx.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(a,o);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(this.bossStep%4===0?480:260,o);const h=this._gain(this.bossStep%4===0?.19:.12);if(h.gain.exponentialRampToValueAtTime(.001,o+.19),l.connect(c),c.connect(h),l.start(o),l.stop(o+.2),this.bossStep%4===0){const d=this.ctx.createOscillator();d.type="sine",d.frequency.setValueAtTime(115,o),d.frequency.exponentialRampToValueAtTime(34,o+.12);const u=this._gain(.24);u.gain.exponentialRampToValueAtTime(.001,o+.13),d.connect(u),d.start(o),d.stop(o+.14)}this.bossStep++}if(i<.35&&i>0&&(this.heartbeatTimer-=e,this.heartbeatTimer<=0&&(this.heartbeatTimer=.55+i*.9,this._playHeartbeat())),n<18&&(this.groanTimer-=e,this.groanTimer<=0)){this.groanTimer=2.6+Math.random()*2.8;const r=Math.max(.15,1-n/18);this.playZombieGroan(r)}}}_playHeartbeat(){const e=this.ctx.currentTime;[0,.16].forEach((t,i)=>{const n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(i===0?64:52,e+t),n.frequency.exponentialRampToValueAtTime(28,e+t+.12);const r=this._gain(i===0?.32:.22);r.gain.exponentialRampToValueAtTime(.001,e+t+.13),n.connect(r),n.start(e+t),n.stop(e+t+.14)})}playZombieGroan(e=.5){if(!this.ctx||this.volume<=.01)return;const t=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="sawtooth";const n=92+Math.random()*55;i.frequency.setValueAtTime(n,t),i.frequency.linearRampToValueAtTime(n*.72,t+.48);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=340+Math.random()*140,r.Q.value=2.8;const a=this._gain(.13*e);a.gain.exponentialRampToValueAtTime(.001,t+.5),i.connect(r),r.connect(a),i.start(t),i.stop(t+.52)}playShot(e){if(!this.ctx||this.volume<=.01)return;const t=this.ctx.currentTime;if(e==="railgun"){const o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(1150,t),o.frequency.exponentialRampToValueAtTime(90,t+.34);const l=this._gain(.45);l.gain.exponentialRampToValueAtTime(.001,t+.35),o.connect(l),o.start(t),o.stop(t+.36);const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(160,t),c.frequency.exponentialRampToValueAtTime(34,t+.32);const h=this._gain(.5);h.gain.exponentialRampToValueAtTime(.001,t+.33),c.connect(h),c.start(t),c.stop(t+.34);return}const i={pistol:{dur:.12,freq:1400,q:1.1,punch:190,gain:.38},smg:{dur:.08,freq:1800,q:1.4,punch:230,gain:.28},shotgun:{dur:.26,freq:720,q:.7,punch:110,gain:.62},rifle:{dur:.14,freq:1250,q:.9,punch:155,gain:.42},lmg:{dur:.13,freq:1050,q:.85,punch:135,gain:.4},sentry:{dur:.07,freq:2100,q:1.5,punch:260,gain:.2}},n=i[e]||i.pistol;if(this.noiseBuffer){const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(n.freq*(.92+Math.random()*.16),t),l.Q.value=n.q;const c=this._gain(n.gain);c.gain.exponentialRampToValueAtTime(.001,t+n.dur),o.connect(l),l.connect(c),o.start(t),o.stop(t+n.dur+.02)}const r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(n.punch,t),r.frequency.exponentialRampToValueAtTime(42,t+Math.min(.14,n.dur));const a=this._gain(n.gain*.85);a.gain.exponentialRampToValueAtTime(.001,t+Math.min(.15,n.dur)),r.connect(a),r.start(t),r.stop(t+n.dur)}playHit(e=!1){if(!this.ctx||this.volume<=.01)return;const t=this.ctx.currentTime;if(e){const i=this.ctx.createOscillator();i.type="sine",i.frequency.setValueAtTime(1480,t),i.frequency.exponentialRampToValueAtTime(2250,t+.045),i.frequency.exponentialRampToValueAtTime(880,t+.14);const n=this._gain(.32);if(n.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(n),i.start(t),i.stop(t+.16),this.noiseBuffer){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=1800;const o=this._gain(.24);o.gain.exponentialRampToValueAtTime(.001,t+.07),r.connect(a),a.connect(o),r.start(t),r.stop(t+.08)}}else{const i=this.ctx.createOscillator();i.type="triangle",i.frequency.setValueAtTime(520,t),i.frequency.exponentialRampToValueAtTime(140,t+.055);const n=this._gain(.22);n.gain.exponentialRampToValueAtTime(.001,t+.06),i.connect(n),i.start(t),i.stop(t+.065)}}playReload(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime;[0,.22].forEach((t,i)=>{const n=this.ctx.createOscillator();n.type="square",n.frequency.setValueAtTime(i===0?320:640,e+t),n.frequency.exponentialRampToValueAtTime(i===0?180:920,e+t+.05);const r=this._gain(.14);r.gain.exponentialRampToValueAtTime(.001,e+t+.06),n.connect(r),n.start(e+t),n.stop(e+t+.07)})}playDodge(){if(!this.ctx||this.volume<=.01||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(700,e),i.frequency.exponentialRampToValueAtTime(240,e+.2);const n=this._gain(.28);n.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),i.connect(n),t.start(e),t.stop(e+.23)}playKnife(){if(!this.ctx||this.volume<=.01||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(2400,e),i.frequency.exponentialRampToValueAtTime(520,e+.14),i.Q.value=2;const n=this._gain(.32);n.gain.exponentialRampToValueAtTime(.001,e+.15),t.connect(i),i.connect(n),t.start(e),t.stop(e+.16)}playExplosion(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime;if(this.noiseBuffer){const n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(650,e),r.frequency.exponentialRampToValueAtTime(90,e+.72);const a=this._gain(.75);a.gain.exponentialRampToValueAtTime(.001,e+.75),n.connect(r),r.connect(a),n.start(e),n.stop(e+.78)}const t=this.ctx.createOscillator();t.type="sine",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(28,e+.65);const i=this._gain(.7);i.gain.exponentialRampToValueAtTime(.001,e+.68),t.connect(i),t.start(e),t.stop(e+.7)}playPlayerHurt(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(55,e+.2);const i=this._gain(.35);i.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),t.start(e),t.stop(e+.23)}playZombieDeath(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(185+Math.random()*50,e),t.frequency.exponentialRampToValueAtTime(65,e+.24);const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=520;const n=this._gain(.16);n.gain.exponentialRampToValueAtTime(.001,e+.26),t.connect(i),i.connect(n),t.start(e),t.stop(e+.27)}playPickup(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime;[520,780].forEach((t,i)=>{const n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(t,e+i*.07);const r=this._gain(.2);r.gain.exponentialRampToValueAtTime(.001,e+i*.07+.14),n.connect(r),n.start(e+i*.07),n.stop(e+i*.07+.15)})}playBuy(){if(!this.ctx||this.volume<=.01)return;const e=this.ctx.currentTime;[660,880,1175].forEach((t,i)=>{const n=this.ctx.createOscillator();n.type="triangle",n.frequency.setValueAtTime(t,e+i*.055);const r=this._gain(.18);r.gain.exponentialRampToValueAtTime(.001,e+i*.055+.12),n.connect(r),n.start(e+i*.055),n.stop(e+i*.055+.13)})}}class xo{constructor(e){this.camera=e,this.baseFov=46,this.adsFov=37,this.currentFov=this.baseFov,this.camera.fov=this.baseFov,this.camera.near=.4,this.camera.far=120,this.camera.updateProjectionMatrix(),this.distanceBack=8.4,this.heightAbove=14.6,this.lookAheadDist=2.1,this.adsBlend=0,this.currentPos=new U(0,14.6,12.4),this.currentLook=new U(0,.4,4),this.targetPos=new U,this.targetLook=new U,this.flyInTimer=0,this.flyInDuration=1.5,this.flyStartPos=new U(4,22,16),this.flyStartLook=new U(0,.2,0),this.shakeTrauma=0,this.recoilKick=0,this.bounds={minX:-15,maxX:15,minZ:-11,maxZ:17}}setArenaBounds(e,t){this.bounds.minX=-e*.44,this.bounds.maxX=e*.44,this.bounds.minZ=-t*.35,this.bounds.maxZ=t*.65+6}addShake(e){this.shakeTrauma=Math.min(1,this.shakeTrauma+e)}addRecoil(e){this.recoilKick=Math.min(.26,this.recoilKick+e*.2)}startFlyIn(e,t,i=0){this.adsBlend=0,this.currentFov=this.baseFov,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this._computeTargets(e,t,i),this.flyStartPos.set(e.x+5,this.heightAbove+7.5,e.z+this.distanceBack+6.5),this.flyStartLook.set(0,.3,-1.5),this.flyInTimer=this.flyInDuration,this.currentPos.copy(this.flyStartPos),this.currentLook.copy(this.flyStartLook),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}skipFlyIn(){this.flyInTimer=0}snapTo(e,t,i=0){this.flyInTimer=0,this.adsBlend=0,this.currentFov=this.baseFov,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this._computeTargets(e,t,i),this.currentPos.copy(this.targetPos),this.currentLook.copy(this.targetLook),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}_computeTargets(e,t){const i=-Math.sin(t),n=-Math.cos(t),r=this.adsBlend,a=this.lookAheadDist+r*1.9,o=e.x+i*a,l=e.z+n*a,c=this.heightAbove-r*2.2,h=this.distanceBack-r*1.1;let d=o*.85+e.x*.15,u=e.y+c,f=l*.85+e.z*.15+h;d=Math.max(this.bounds.minX,Math.min(this.bounds.maxX,d)),f=Math.max(this.bounds.minZ,Math.min(this.bounds.maxZ,f)),this.targetPos.set(d,u,f),this.targetLook.set(o,e.y+.55+this.recoilKick*.35,l)}update(e,t,i,n,r=!1,a=!1){if(this._computeTargets(t,i,n),this.flyInTimer>0){this.flyInTimer=Math.max(0,this.flyInTimer-e);const u=1-this.flyInTimer/this.flyInDuration,f=1-Math.pow(1-u,3);this.currentPos.lerpVectors(this.flyStartPos,this.targetPos,f),this.currentLook.lerpVectors(this.flyStartLook,this.targetLook,f),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook);return}const o=r?1:a?.65:0,l=1-Math.exp(-10*e);this.adsBlend+=(o-this.adsBlend)*l;const c=this.baseFov+(this.adsFov-this.baseFov)*this.adsBlend;Math.abs(c-this.currentFov)>.04&&(this.currentFov=c,this.camera.fov=c,this.camera.updateProjectionMatrix());const h=1-Math.exp(-8.5*e),d=1-Math.exp(-12*e);if(this.currentPos.lerp(this.targetPos,h),this.currentLook.lerp(this.targetLook,d),this.recoilKick=Math.max(0,this.recoilKick-e*1.6),this.shakeTrauma=Math.max(0,this.shakeTrauma-e*2.1),this.camera.position.copy(this.currentPos),this.shakeTrauma>.005){const u=this.shakeTrauma*this.shakeTrauma*.45;this.camera.position.x+=(Math.random()-.5)*u,this.camera.position.y+=(Math.random()-.5)*u*.5,this.camera.position.z+=(Math.random()-.5)*u}this.camera.lookAt(this.currentLook)}}const ki=new Map,Aa=new Map;function Mt(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,t}function Mi(s,e,t,i=18){const n=s.getImageData(0,0,e,t),r=n.data;for(let a=0;a<r.length;a+=4){const o=(Math.random()-.5)*i;r[a]=Math.max(0,Math.min(255,r[a]+o)),r[a+1]=Math.max(0,Math.min(255,r[a+1]+o)),r[a+2]=Math.max(0,Math.min(255,r[a+2]+o))}s.putImageData(n,0,0)}function hr(s,e=1,t=1,i=!0){const n=new ko(s);return n.wrapS=Ps,n.wrapT=Ps,n.repeat.set(e,t),i&&(n.colorSpace=Zt),n.anisotropy=4,n}function Mg(s){const e=s.width,t=s.height,i=Mt(e,t),n=i.getContext("2d"),a=s.getContext("2d").getImageData(0,0,e,t),o=a.data;for(let l=0;l<o.length;l+=4){const c=.299*o[l]+.587*o[l+1]+.114*o[l+2],h=Math.max(0,Math.min(255,(c-110)*1.65+128));o[l]=o[l+1]=o[l+2]=h,o[l+3]=255}return n.putImageData(a,0,0),i}const nc=new Set(["blood_decal","muzzle_sprite","contact_shadow","blast_crater","bullet_hole","drain_grate","cable_coil","relay_ring"]);class je{static _buildCanvas(e){switch(e){case"concourse_tile":return this._concourseTile("#444c54","#23282e","#1e252c");case"hospital_tile":return this._concourseTile("#455659","#253133","#1a2528");case"sci_wall_teal":return this._sciWall("#36414a","#1d252c","#14b8a6");case"concrete":return this._concourseTile("#3d4248","#22262b","#1b1f24");case"hazard_concrete":return this._hazardConcrete();case"metal_panel":return this._sciWall("#3a4554","#1c222b","#eab308");case"metal_grid":return this._metalGrid();case"bunker_panel":return this._sciWall("#2c3e3a","#16211f","#10b981");case"asphalt":return this._asphalt();case"concrete_parapet":return this._sciWall("#3e434f","#21242c","#38bdf8");case"wood_crate":return this._woodCrate();case"metal_crate":return this._metalCrate();case"medical_crate":return this._medicalCrate();case"barrel_red":return this._barrelRed();case"hvac_top":return this._hvacTop();case"battery_rack":return this._batteryRack();case"wall_terminal":return this._wallTerminal();case"drain_grate":return this._drainGrate();case"cable_coil":return this._cableCoil();case"relay_ring":return this._relayRing();case"blood_decal":return this._bloodDecal();case"muzzle_sprite":return this._muzzleSprite();case"contact_shadow":return this._contactShadow();case"blast_crater":return this._blastCrater();case"bullet_hole":return this._bulletHole();case"cover_cap":return this._coverCap();case"candy_cane":return this._candyCane();default:return this._concourseTile("#444c54","#23282e","#1e252c")}}static getTexture(e,t=1,i=1){const n=`${e}_${t}_${i}`;if(ki.has(n))return ki.get(n);const r=this._buildCanvas(e),a=hr(r,t,i,!0);if(nc.has(e)&&(a.wrapS=ni,a.wrapT=ni),ki.set(n,a),!nc.has(e)){const o=Mg(r);Aa.set(n,hr(o,t,i,!1))}return a}static getBumpMap(e,t=1,i=1){const n=`${e}_${t}_${i}`;return Aa.has(n)||this.getTexture(e,t,i),Aa.get(n)||null}static createStencilTexture(e,t){const i=`stencil_${e}_${t}`;if(ki.has(i))return ki.get(i);const n=Mt(512,256),r=n.getContext("2d");r.clearRect(0,0,512,256),r.fillStyle="rgba(203, 213, 225, 0.26)",r.font='900 132px "Segoe UI", Impact, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(e,256,108),r.fillStyle="rgba(203, 213, 225, 0.22)",r.font='800 42px "Segoe UI", sans-serif',r.fillText(t,256,198),r.globalCompositeOperation="destination-out";for(let o=0;o<18;o++)r.fillStyle=`rgba(0,0,0,${.18+Math.random()*.28})`,r.fillRect(Math.random()*480,Math.random()*230,18+Math.random()*46,5+Math.random()*14);const a=hr(n,1,1,!0);return a.wrapS=ni,a.wrapT=ni,ki.set(i,a),a}static createWallSignTexture(e,t,i="#2dd4bf"){const n=`wallsign_${e}_${t}`;if(ki.has(n))return ki.get(n);const r=Mt(512,96),a=r.getContext("2d");a.fillStyle="#0f172a",a.fillRect(0,0,512,96),a.strokeStyle="#334155",a.lineWidth=6,a.strokeRect(3,3,506,90),a.fillStyle=i,a.fillRect(14,16,108,64),a.fillStyle="#071018",a.font='900 40px "Segoe UI", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,68,50),a.fillStyle="#e2e8f0",a.font='800 28px "Segoe UI", sans-serif',a.textAlign="left",a.fillText(t.replace(e,"").trim(),138,50);const o=hr(r,1,1,!0);return o.wrapS=ni,o.wrapT=ni,ki.set(n,o),o}static _concourseTile(e,t,i){const n=Mt(256,256),r=n.getContext("2d");r.fillStyle=t,r.fillRect(0,0,256,256);const a=64;for(let o=0;o<256;o+=a)for(let l=0;l<256;l+=a){const c=(Math.random()-.5)*16;r.fillStyle=e,r.fillRect(l+2,o+2,a-4,a-4),r.fillStyle=c>0?`rgba(255,255,255,${c/220})`:`rgba(0,0,0,${-c/180})`,r.fillRect(l+2,o+2,a-4,a-4),r.fillStyle="rgba(255,255,255,0.06)",r.fillRect(l+2,o+2,a-4,2),r.fillRect(l+2,o+2,2,a-4)}for(let o=0;o<16;o++)r.fillStyle=i,r.globalAlpha=.14+Math.random()*.22,r.beginPath(),r.arc(Math.random()*256,Math.random()*256,12+Math.random()*34,0,Math.PI*2),r.fill();r.globalAlpha=1,r.strokeStyle="rgba(10, 14, 18, 0.45)",r.lineWidth=1.4;for(let o=0;o<4;o++){r.beginPath();let l=Math.random()*256,c=Math.random()*256;r.moveTo(l,c);for(let h=0;h<3;h++)l+=(Math.random()-.5)*38,c+=(Math.random()-.5)*38,r.lineTo(l,c);r.stroke()}return Mi(r,256,256,18),n}static _sciWall(e,t,i){const n=Mt(256,256),r=n.getContext("2d");r.fillStyle=e,r.fillRect(0,0,256,256),r.fillStyle=t,r.fillRect(0,0,256,30),r.fillRect(0,224,256,32),r.fillStyle=i,r.globalAlpha=.65,r.fillRect(0,108,256,16),r.globalAlpha=1,r.strokeStyle=t,r.lineWidth=4;for(let a=0;a<=256;a+=64)r.beginPath(),r.moveTo(a,30),r.lineTo(a,224),r.stroke();r.fillStyle="#0f172a",r.fillRect(76,142,104,64),r.fillStyle="#334155";for(let a=148;a<200;a+=8)r.fillRect(82,a,92,4);for(let a=0;a<20;a++)r.fillStyle="rgba(8, 12, 16, 0.18)",r.fillRect(Math.random()*256,30+Math.random()*140,2+Math.random()*4,25+Math.random()*75);return Mi(r,256,256,16),n}static _hazardConcrete(){const e=this._concourseTile("#3d434c","#21252b","#171b21"),t=e.getContext("2d");return t.fillStyle="rgba(202, 138, 4, 0.42)",t.fillRect(0,232,256,14),e}static _metalGrid(){const e=Mt(256,256),t=e.getContext("2d");t.fillStyle="#1e2829",t.fillRect(0,0,256,256),t.strokeStyle="#364a4c",t.lineWidth=3;for(let i=0;i<256;i+=32)t.beginPath(),t.moveTo(i,0),t.lineTo(i,256),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(256,i),t.stroke();t.fillStyle="#0f1718";for(let i=6;i<256;i+=32)for(let n=6;n<256;n+=32)t.fillRect(n,i,20,20);return Mi(t,256,256,14),e}static _asphalt(){return this._concourseTile("#2c323c","#1a1e26","#101319")}static _woodCrate(){const e=Mt(256,256),t=e.getContext("2d");t.fillStyle="#5c4128",t.fillRect(0,0,256,256);for(let i=0;i<256;i+=32)t.fillStyle=i%64===0?"#6e4f32":"#533923",t.fillRect(0,i+2,256,28);t.strokeStyle="#291d12",t.lineWidth=14,t.strokeRect(7,7,242,242),t.fillStyle="#ca8a04",t.fillRect(28,22,200,14),t.fillStyle="#18181b";for(let i=32;i<220;i+=22)t.fillRect(i,22,10,14);return Mi(t,256,256,16),e}static _metalCrate(){const e=Mt(256,256),t=e.getContext("2d");return t.fillStyle="#33414c",t.fillRect(0,0,256,256),t.strokeStyle="#141c24",t.lineWidth=14,t.strokeRect(7,7,242,242),t.fillStyle="#14b8a6",t.fillRect(24,114,208,22),t.fillStyle="#0f172a",t.font="bold 16px monospace",t.fillText("UNIT-04 // CARGO",44,130),Mi(t,256,256,14),e}static _medicalCrate(){const e=Mt(256,256),t=e.getContext("2d");return t.fillStyle="#cbd5e1",t.fillRect(0,0,256,256),t.strokeStyle="#334155",t.lineWidth=12,t.strokeRect(6,6,244,244),t.fillStyle="#dc2626",t.fillRect(108,66,40,124),t.fillRect(66,108,124,40),Mi(t,256,256,12),e}static _barrelRed(){const e=Mt(256,256),t=e.getContext("2d");return t.fillStyle="#991b1b",t.fillRect(0,0,256,256),t.fillStyle="#7f1d1d",t.fillRect(0,74,256,14),t.fillRect(0,168,256,14),t.fillStyle="#facc15",t.fillRect(0,108,256,40),t.fillStyle="#18181b",t.font="bold 28px sans-serif",t.fillText("FLAMMABLE",42,138),Mi(t,256,256,16),e}static _hvacTop(){const e=Mt(256,256),t=e.getContext("2d");return t.fillStyle="#242c34",t.fillRect(0,0,256,256),t.strokeStyle="#11161c",t.lineWidth=10,t.strokeRect(5,5,246,246),[72,184].forEach(i=>{t.fillStyle="#0d1218",t.beginPath(),t.arc(128,i,46,0,Math.PI*2),t.fill(),t.strokeStyle="#475569",t.lineWidth=4,t.beginPath(),t.arc(128,i,46,0,Math.PI*2),t.stroke(),t.fillStyle="#334155";for(let n=0;n<6;n++){const r=n/6*Math.PI*2;t.save(),t.translate(128,i),t.rotate(r),t.fillRect(-6,6,12,34),t.restore()}t.fillStyle="#64748b",t.beginPath(),t.arc(128,i,10,0,Math.PI*2),t.fill()}),Mi(t,256,256,14),e}static _batteryRack(){const e=Mt(256,256),t=e.getContext("2d");return t.fillStyle="#1f2730",t.fillRect(0,0,256,256),t.strokeStyle="#0f141a",t.lineWidth=10,t.strokeRect(5,5,246,246),t.fillStyle="#ca8a04",t.fillRect(28,22,200,24),t.fillStyle="#111827",t.font="bold 16px sans-serif",t.fillText("HIGH VOLTAGE",64,40),[76,128,180].forEach((i,n)=>{t.fillStyle="#0c1117",t.fillRect(30,i,196,36),t.fillStyle=n===1?"#2dd4bf":"#d97706",t.fillRect(44,i+8,168,20)}),Mi(t,256,256,12),e}static _wallTerminal(){const e=Mt(256,128),t=e.getContext("2d");return t.fillStyle="#0f172a",t.fillRect(0,0,256,128),t.strokeStyle="#334155",t.lineWidth=6,t.strokeRect(3,3,250,122),[18,96,174].forEach((i,n)=>{t.fillStyle="#082f49",t.fillRect(i,18,64,72),t.fillStyle=n===1?"#f59e0b":"#22d3ee",t.fillRect(i+8,28,42,8),t.fillRect(i+8,44,30,6),t.fillRect(i+8,56,48,6)}),t.fillStyle="#ca8a04",t.fillRect(18,102,220,10),e}static _drainGrate(){const e=Mt(128,128),t=e.getContext("2d");t.fillStyle="#181e24",t.fillRect(0,0,128,128),t.strokeStyle="#475569",t.lineWidth=8,t.strokeRect(4,4,120,120),t.fillStyle="#090d11";for(let i=18;i<110;i+=16)t.fillRect(16,i,96,8);return e}static _cableCoil(){const e=Mt(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128),t.strokeStyle="#1c1917",t.lineWidth=6;for(let i=20;i<=44;i+=9)t.beginPath(),t.arc(64,64,i,.2,Math.PI*1.85),t.stroke();return t.strokeStyle="#44403c",t.lineWidth=2,t.beginPath(),t.arc(64,64,32,.4,Math.PI*1.7),t.stroke(),e}static _relayRing(){const e=Mt(512,512),t=e.getContext("2d");t.clearRect(0,0,512,512);const i=t.createRadialGradient(256,256,40,256,256,240);i.addColorStop(0,"rgba(34, 211, 238, 0.10)"),i.addColorStop(.82,"rgba(34, 211, 238, 0.26)"),i.addColorStop(.96,"rgba(103, 232, 249, 0.85)"),i.addColorStop(1,"rgba(34, 211, 238, 0)"),t.fillStyle=i,t.beginPath(),t.arc(256,256,240,0,Math.PI*2),t.fill(),t.strokeStyle="#67e8f9",t.lineWidth=7,t.beginPath(),t.arc(256,256,224,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(165, 243, 252, 0.85)";for(let n=0;n<36;n++){const r=n/36*Math.PI*2,a=n%3===0?196:208;t.lineWidth=n%3===0?4:2,t.beginPath(),t.moveTo(256+Math.cos(r)*a,256+Math.sin(r)*a),t.lineTo(256+Math.cos(r)*222,256+Math.sin(r)*222),t.stroke()}return e}static _bloodDecal(){const e=Mt(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,8,64,64,52);i.addColorStop(0,"rgba(95, 10, 14, 0.92)"),i.addColorStop(.65,"rgba(72, 6, 10, 0.72)"),i.addColorStop(1,"rgba(50, 4, 8, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,52,0,Math.PI*2),t.fill();for(let n=0;n<12;n++){const r=Math.random()*Math.PI*2,a=24+Math.random()*34;t.fillStyle="rgba(80, 8, 12, 0.8)",t.beginPath(),t.arc(64+Math.cos(r)*a,64+Math.sin(r)*a,2+Math.random()*5,0,Math.PI*2),t.fill()}return e}static _muzzleSprite(){const e=Mt(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,2,64,64,58);return i.addColorStop(0,"rgba(255, 255, 240, 1)"),i.addColorStop(.3,"rgba(255, 210, 90, 0.85)"),i.addColorStop(.7,"rgba(255, 110, 20, 0.35)"),i.addColorStop(1,"rgba(255, 80, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128),e}static _contactShadow(){const e=Mt(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,6,64,64,58);return i.addColorStop(0,"rgba(0, 0, 0, 0.72)"),i.addColorStop(.6,"rgba(0, 0, 0, 0.36)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.fill(),e}static _blastCrater(){const e=Mt(128,128),t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,10,64,64,60);return i.addColorStop(0,"rgba(8, 8, 10, 0.94)"),i.addColorStop(.55,"rgba(24, 20, 18, 0.75)"),i.addColorStop(.82,"rgba(60, 42, 28, 0.32)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),e}static _coverCap(){const e=Mt(256,256),t=e.getContext("2d");t.fillStyle="#25303c",t.fillRect(0,0,256,256),t.strokeStyle="#475569",t.lineWidth=10,t.strokeRect(5,5,246,246),t.strokeStyle="#131a22",t.lineWidth=4,t.strokeRect(22,22,212,212),t.beginPath(),t.moveTo(128,22),t.lineTo(128,234),t.moveTo(22,128),t.lineTo(234,128),t.stroke();const i=(n,r,a,o)=>{t.fillStyle="#111821",t.fillRect(n,r,a,o),t.fillStyle="#334155";for(let l=r+6;l<r+o-4;l+=10)t.fillRect(n+6,l,a-12,4)};return i(36,36,78,76),i(142,142,78,76),t.fillStyle="#64748b",[[16,16],[240,16],[16,240],[240,240],[120,16],[136,16]].forEach(([n,r])=>{t.beginPath(),t.arc(n,r,4,0,Math.PI*2),t.fill()}),t.fillStyle="#2dd4bf",t.fillRect(146,44,68,8),t.fillStyle="#ca8a04",t.fillRect(40,200,68,8),Mi(t,256,256,14),e}static _candyCane(){const e=Mt(128,128),t=e.getContext("2d");t.fillStyle="#f8fafc",t.fillRect(0,0,128,128),t.strokeStyle="#dc2626",t.lineWidth=18;for(let i=-128;i<256;i+=36)t.beginPath(),t.moveTo(i,0),t.lineTo(i+128,128),t.stroke();t.strokeStyle="#7dd3fc",t.lineWidth=3;for(let i=-128;i<256;i+=36)t.beginPath(),t.moveTo(i+12,0),t.lineTo(i+140,128),t.stroke();return e}static _bulletHole(){const e=Mt(64,64),t=e.getContext("2d");return t.clearRect(0,0,64,64),t.fillStyle="rgba(15, 18, 24, 0.95)",t.beginPath(),t.arc(32,32,11,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(148, 163, 184, 0.45)",t.lineWidth=3,t.beginPath(),t.arc(32,32,14,0,Math.PI*2),t.stroke(),e}}const Qe={head:new mt(.18,12,10),neck:new _t(.065,.08,.12,8),torso:new Me(.46,.56,.26),vest:new Me(.5,.46,.3),pelvis:new Me(.42,.18,.24),upperArm:new Ji(.072,.24,4,8),foreArm:new Ji(.062,.22,4,8),hand:new mt(.065,8,6),thigh:new Ji(.095,.3,4,8),shin:new Ji(.078,.3,4,8),boot:new Me(.14,.11,.26),shoulderPad:new mt(.105,8,6),backpack:new Me(.32,.38,.16),eye:new mt(.032,6,6),boil:new mt(.09,8,6),spike:new is(.07,.26,6),weakCore:new mt(.11,8,6),shadowDisc:new pt(1.15,1.15),xmasBulb:new mt(.022,6,6),xmasWire:new Hi(.055,.008,5,10)},Ts=new Se({color:2765115,roughness:.42,metalness:.72}),Sr=new Se({color:4937059,roughness:.34,metalness:.82}),bg=new Se({color:8146985,roughness:.72,metalness:.1}),Zc=new Se({color:15046681,roughness:.36,metalness:.55}),sc=new Se({color:3718648,emissive:959977,emissiveIntensity:1.7,roughness:.2}),pn=new Se({color:16096779,emissive:16096779,emissiveIntensity:1.5,roughness:.25}),Sg=new Se({color:14412542,roughness:.2,metalness:.92}),Ms=new Se({color:2237998,roughness:.82,metalness:.12}),dr=new Se({color:16317180,emissive:14870768,emissiveIntensity:.22,roughness:.9}),ur=new Se({color:16498468,emissive:14251782,emissiveIntensity:.28,roughness:.25,metalness:.88}),wg=new Se({color:1332013,roughness:.75}),rc=[15680580,16436245,2282478,4906624,16020150].map(s=>new Se({color:s,emissive:s,emissiveIntensity:2.2,roughness:.15})),Kc=new Ne({visible:!1}),Tg=new mt(.28,8,6);let wr=null;function Ca(){return wr||(wr=new Ne({map:je.getTexture("contact_shadow",1,1),transparent:!0,depthWrite:!1})),wr}function fr(s,e=!0,t=!0){s.traverse(i=>{i.isMesh&&i.material!==Kc&&i.material!==wr&&(i.castShadow=e,i.receiveShadow=t)})}function Eg(s,e){const t=e?.gunSkins?.find(a=>a.id===s);if(!t||t.id==="default")return{dark:Ts,metal:Sr,wood:bg,accent:Zc,skin:null};if(t.striped){const a=je.getTexture("candy_cane",2,1),o=new Se({map:a,roughness:.28,metalness:.2,emissive:3346705,emissiveIntensity:.15}),l=new Se({color:14742270,emissive:3718648,emissiveIntensity:.35,roughness:.22,metalness:.5});return{dark:o,metal:l,wood:o,accent:l,skin:t}}const i=new Se({color:t.primary,roughness:t.metallic?.3:.45,metalness:t.metallic?.8:.5,emissive:t.primary,emissiveIntensity:.14}),n=new Se({color:t.secondary,roughness:t.metallic?.22:.35,metalness:t.metallic?.92:.65,emissive:t.neonStrips||t.secondary,emissiveIntensity:t.neonStrips?.55:.18}),r=new Se({color:t.accent,emissive:t.accent,emissiveIntensity:1.15,roughness:.22,metalness:.4});return{dark:i,metal:n,wood:i,accent:r,skin:t}}function Ag(s,e){const t={pistol:{zStart:-.02,zEnd:-.25,y:.065,r:.055,count:6},smg:{zStart:-.02,zEnd:-.4,y:.055,r:.065,count:8},shotgun:{zStart:-.04,zEnd:-.64,y:.06,r:.068,count:10},rifle:{zStart:-.04,zEnd:-.66,y:.06,r:.068,count:10},lmg:{zStart:-.04,zEnd:-.7,y:.075,r:.088,count:12},railgun:{zStart:-.06,zEnd:-.7,y:.07,r:.082,count:10}},i=t[e]||t.rifle,n=new it,r=Math.max(3,Math.floor(i.count/2));for(let a=0;a<r;a++){const o=a/Math.max(1,r-1),l=i.zStart+(i.zEnd-i.zStart)*o,c=new G(Qe.xmasWire,wg);c.scale.setScalar(i.r/.055),c.position.set(0,i.y,l),c.rotation.y=a%2?.28:-.28,n.add(c)}for(let a=0;a<i.count;a++){const o=a/Math.max(1,i.count-1),l=i.zStart+(i.zEnd-i.zStart)*o,c=a*1.45,h=Math.cos(c)*(i.r+.012),d=i.y+Math.sin(c)*(i.r+.008),u=new G(Qe.xmasBulb,rc[a%rc.length]);u.position.set(h,d,l),n.add(u)}s.add(n)}class zi{static createWeaponModel(e,t=null,i="default",n=null){const r=new it,a=new gt;let o=null,l=null;const c=t?.firepower||0,h=t?.handling||0,d=!!t?.mod,u=Eg(i,n);if(e==="pistol"){const f=new G(new Me(.065,.08,.28),u.metal);f.position.set(0,.06,-.06);const g=new G(new Me(.055,.15,.08),u.dark);g.position.set(0,-.03,.03),g.rotation.x=.22;const v=new G(new _t(.018,.018,.09,8),u.dark);if(v.rotation.x=Math.PI/2,v.position.set(0,.065,-.22),r.add(f,g,v),a.position.set(0,.065,-.28),c>=2){const m=new G(new _t(.026,.026,.18,8),u.dark);m.rotation.x=Math.PI/2,m.position.set(0,.065,-.34),r.add(m),a.position.z=-.44}if(h>=2){const m=new G(new Me(.04,.035,.06),pn);m.position.set(0,.115,-.05),r.add(m)}}else if(e==="smg"){const f=new G(new Me(.08,.11,.36),u.dark);f.position.set(0,.05,-.1);const g=new G(new _t(.022,.022,.18,8),u.metal);g.rotation.x=Math.PI/2,g.position.set(0,.055,-.34);const v=new G(new Me(d?.095:.045,.22,.065),d?pn:u.accent);v.position.set(0,-.09,-.14),v.rotation.x=-.12;const m=new G(new Me(.045,.045,.09),h>=2?pn:u.metal);m.position.set(0,.125,-.06);const p=new G(new Me(.055,.14,.065),u.dark);if(p.position.set(0,-.04,.03),p.rotation.x=.2,r.add(f,g,v,m,p),a.position.set(0,.055,-.45),c>=2){const M=new G(new _t(.032,.032,.2,8),u.dark);M.rotation.x=Math.PI/2,M.position.set(0,.055,-.5),r.add(M),a.position.z=-.61}}else if(e==="shotgun"){const f=new G(new Me(.085,.11,.3),u.dark);f.position.set(0,.05,-.06);const g=new G(new _t(.026,.026,.56,8),u.metal);g.rotation.x=Math.PI/2,g.position.set(0,.08,-.42);const v=new G(new _t(.022,.022,.46,8),u.dark);v.rotation.x=Math.PI/2,v.position.set(0,.03,-.37),l=new G(new Me(.075,.075,.22),d?pn:u.wood),l.position.set(0,.025,-.35);const m=new G(new Me(.068,.12,.26),u.wood);if(m.position.set(0,.01,.18),m.rotation.x=.12,r.add(f,g,v,l,m),a.position.set(0,.08,-.72),c>=2){const p=new G(new _t(.036,.032,.12,8),u.accent);p.rotation.x=Math.PI/2,p.position.set(0,.08,-.74),r.add(p)}}else if(e==="rifle"){const f=new G(new Me(.085,.12,.38),u.dark);f.position.set(0,.05,-.1);const g=new G(new Me(.072,.09,.3),u.metal);g.position.set(0,.055,-.4);const v=new G(new _t(.02,.02,.22,8),u.dark);v.rotation.x=Math.PI/2,v.position.set(0,.06,-.62);const m=new G(new Me(.065,.12,.25),u.dark);m.position.set(0,.04,.19);const p=new G(new Me(.048,.21,.075),d?pn:u.accent);p.position.set(0,-.09,-.18),p.rotation.x=-.18;const M=new G(new _t(.026,.026,h>=2?.24:.16,8),u.metal);if(M.rotation.x=Math.PI/2,M.position.set(0,.14,-.1),r.add(f,g,v,m,p,M),a.position.set(0,.06,-.74),c>=2){const _=new G(new Me(.05,.05,.14),u.metal);_.position.set(0,.06,-.78),r.add(_),a.position.z=-.86}}else if(e==="lmg"){const f=new G(new Me(.13,.15,.48),u.dark);f.position.set(0,.06,-.14),o=new Se({color:u.skin?u.skin.secondary:4937059,roughness:.36,metalness:.8,emissive:16729344,emissiveIntensity:0});const g=new G(new _t(.044,.044,.42,8),o);g.rotation.x=Math.PI/2,g.position.set(0,.075,-.54);const v=new G(new Me(d?.25:.19,.17,.17),d?pn:u.accent);v.position.set(.02,-.08,-.18);const m=new G(new Me(.08,.13,.26),u.dark);m.position.set(0,.04,.2);const p=new G(new Me(.035,.055,.18),u.metal);p.position.set(0,.165,-.22),r.add(f,g,v,m,p),a.position.set(0,.075,-.78)}else if(e==="railgun"){const f=new G(new Me(.12,.14,.42),u.metal);f.position.set(0,.06,-.12);const g=new G(new Me(.05,.038,.56),u.dark);g.position.set(0,.115,-.48);const v=new G(new Me(.05,.038,.56),u.dark);v.position.set(0,.025,-.48);const m=new G(new Me(.038,.042,.54),d?pn:u.skin?u.accent:sc);m.position.set(0,.07,-.46);const p=new G(new Me(.08,.14,.26),u.dark);p.position.set(0,.04,.19),r.add(f,g,v,m,p),a.position.set(0,.07,-.79)}if(u.skin?.wrappedLights)Ag(r,e);else if(u.skin?.neonStrips){const f=new Se({color:u.skin.neonStrips,emissive:u.skin.neonStrips,emissiveIntensity:1.8}),g=new G(new Me(.012,.018,.3),f);g.position.set(-.048,.065,-.16);const v=g.clone();v.position.x=.048,r.add(g,v)}return r.add(a),r.userData.muzzle=a,r.userData.heatMat=o,r.userData.pumpMesh=l,fr(r,!0,!1),r}static createKnifeModel(){const e=new it,t=new G(new _t(.022,.025,.14,6),Ts);t.position.set(0,-.02,0);const i=new G(new Me(.07,.02,.03),Sr);i.position.set(0,.05,0);const n=new G(new Me(.014,.24,.042),Sg);return n.position.set(0,.17,0),e.add(t,i,n),e.rotation.x=Math.PI/2,e}static createSurvivor(e,t){const i=t.outfits.find(z=>z.id===e.outfit)||t.outfits[0],n=t.skinTones.find(z=>z.id===e.skin)||t.skinTones[1],r=t.accentColors.find(z=>z.id===e.accent)||t.accentColors[0],a=e.gunSkin||"default",o=new Se({color:i.torso,roughness:.58,metalness:i.goldPlates?.45:.16,emissive:i.emissive||i.torso,emissiveIntensity:i.emissive?.36:.24}),l=new Se({color:i.pants,roughness:.72,metalness:.08,emissive:i.pants,emissiveIntensity:.16}),c=new Se({color:i.vest,roughness:.48,metalness:i.goldPlates?.72:.3,emissive:i.goldPlates?"#78350f":"#2c3d52",emissiveIntensity:.22}),h=new Se({color:n.color,roughness:.58,metalness:.02,emissive:n.color,emissiveIntensity:.12}),d=new Se({color:r.color,emissive:r.color,emissiveIntensity:1.35,roughness:.25}),u=new it,f=new ns(14412542,.85,4.8);f.position.set(0,2.35,.35),u.add(f);const g=new G(Qe.shadowDisc,Ca());g.rotation.x=-Math.PI/2,g.position.y=.016,u.add(g);const v=new it;v.position.y=.92,u.add(v);const m=new G(Qe.pelvis,l);v.add(m);const p=z=>{const $=new it;$.position.set(z*.13,-.05,0);const Q=new G(Qe.thigh,l);Q.position.y=-.22,$.add(Q);const ne=new it;ne.position.y=-.44,$.add(ne);const oe=new G(Qe.shin,l);oe.position.y=-.2;const Z=new G(Qe.boot,Ms);return Z.position.set(0,-.4,-.04),ne.add(oe,Z),{hip:$,knee:ne}},M=p(-1),_=p(1);v.add(M.hip,_.hip);const S=new it;S.position.y=.08,v.add(S);const w=new G(Qe.torso,o);w.position.y=.28;const A=new G(Qe.vest,i.goldPlates?ur:c);A.position.y=.3;const E=new G(Qe.backpack,c);E.position.set(0,.32,.2);const R=new G(new Me(.26,.055,.035),d);R.position.set(0,.43,.285);const N=new G(new Me(.34,.04,.03),d);if(N.position.set(0,.44,-.155),S.add(w,A,E,R,N),i.furTrim){const z=new G(new Hi(.18,.045,6,12),dr);z.rotation.x=Math.PI/2,z.position.set(0,.56,0);const $=new G(new Me(.52,.08,.32),dr);$.position.set(0,.03,0),S.add(z,$)}if(i.goldBuckle){const z=new G(new Me(.53,.075,.33),Ms);z.position.set(0,.09,0);const $=new G(new Me(.12,.095,.05),ur);$.position.set(0,.09,-.17),S.add(z,$)}const x=new it;x.position.y=.62,S.add(x);const b=new G(Qe.neck,h);b.position.y=.02;const P=new G(Qe.head,h);P.position.y=.18,x.add(b,P);const k=e.headgear||"helmet";if(k==="helmet"){const z=new G(new mt(.205,12,8,0,Math.PI*2,0,Math.PI*.62),c);z.position.y=.2;const $=new G(new Me(.26,.075,.08),d);$.position.set(0,.22,-.16),x.add(z,$)}else if(k==="visor"){const z=new G(new mt(.21,12,10),c);z.position.y=.19;const $=new G(new Me(.28,.11,.1),d);$.position.set(0,.2,-.16),x.add(z,$)}else if(k==="cap"){const z=new G(new mt(.195,10,6,0,Math.PI*2,0,Math.PI*.5),o);z.position.y=.21;const $=new G(new Me(.24,.025,.18),c);$.position.set(0,.22,-.18),x.add(z,$)}else if(k==="santa_hat"){const z=new Se({color:14427686,emissive:8330525,emissiveIntensity:.28,roughness:.65}),$=new G(new Hi(.195,.048,8,14),dr);$.rotation.x=Math.PI/2,$.position.y=.27;const Q=new G(new is(.19,.38,12),z);Q.position.set(.03,.44,.04),Q.rotation.z=-.22,Q.rotation.x=.18;const ne=new G(new mt(.062,8,6),dr);ne.position.set(.08,.62,.08),x.add($,Q,ne)}else if(k==="elf_cap"){const z=new Se({color:1409085,emissive:1332013,emissiveIntensity:.28,roughness:.65}),$=new Se({color:14427686,emissive:8330525,emissiveIntensity:.22,roughness:.6}),Q=new G(new Hi(.19,.042,6,12),$);Q.rotation.x=Math.PI/2,Q.position.y=.27;const ne=new G(new is(.18,.36,10),z);ne.position.set(0,.44,.02);const oe=new G(new mt(.052,8,6),ur);oe.position.set(0,.62,.02),x.add(Q,ne,oe)}else if(k==="halo_visor"){const z=new G(new mt(.21,12,10),c);z.position.y=.19;const $=new G(new Me(.34,.12,.13),d);$.position.set(0,.21,-.16),x.add(z,$)}else{const z=new G(new mt(.19,10,6,0,Math.PI*2,0,Math.PI*.52),Ms);z.position.y=.2,x.add(z)}const C=z=>{const $=new it;$.position.set(z*.3,.5,0);const Q=new G(Qe.shoulderPad,i.goldPlates?ur:c),ne=new G(Qe.upperArm,o);ne.position.y=-.17,$.add(Q,ne);const oe=new it;oe.position.y=-.34,$.add(oe);const Z=new G(Qe.foreArm,i.furTrim?o:h);Z.position.y=-.15;const te=new G(Qe.hand,Ms);return te.position.y=-.3,oe.add(Z,te),{shoulder:$,elbow:oe,hand:te}},B=C(-1),L=C(1);S.add(B.shoulder,L.shoulder);const W=new it;W.position.set(0,-.3,-.04),W.rotation.x=-Math.PI/2,L.elbow.add(W);const O=this.createKnifeModel();return O.visible=!1,W.add(O),fr(u,!0,!0),{root:u,hips:v,torsoGroup:S,headGroup:x,leftLeg:M,rightLeg:_,leftArm:B,rightArm:L,weaponMount:W,knifeMesh:O,currentWeaponMesh:null,palettes:t,gunSkinId:a,setWeapon(z,$=null,Q=null){this.currentWeaponMesh&&this.weaponMount.remove(this.currentWeaponMesh);const ne=Q||this.gunSkinId||"default";this.gunSkinId=ne,this.currentWeaponMesh=zi.createWeaponModel(z,$,ne,this.palettes),this.weaponMount.add(this.currentWeaponMesh)},getMuzzleWorldPosition(z){return this.currentWeaponMesh&&this.currentWeaponMesh.userData.muzzle?this.currentWeaponMesh.userData.muzzle.getWorldPosition(z):this.weaponMount.getWorldPosition(z)},setHeatGlow(z){this.currentWeaponMesh&&this.currentWeaponMesh.userData.heatMat&&(this.currentWeaponMesh.userData.heatMat.emissiveIntensity=z*2.2)},setPumpOffset(z){this.currentWeaponMesh&&this.currentWeaponMesh.userData.pumpMesh&&(this.currentWeaponMesh.userData.pumpMesh.position.z=-.35+z*.12)}}}static createZombie(e,t,i=null,n=null){const r=i?{...t,...i}:t,a=i?1:.94+Math.random()*.12,o=(r.scale||1)*a,l=!i&&n?n.cloth:r.clothColor,c=!i&&n?n.pants:r.pantsColor||"#2c3138",h=new Se({color:r.skinColor,roughness:.68,metalness:.06,emissive:r.skinColor,emissiveIntensity:.22}),d=new Se({color:l,roughness:.78,metalness:.06,emissive:l,emissiveIntensity:.16}),u=new Se({color:c,roughness:.85,emissive:c,emissiveIntensity:.1}),f=new Se({color:r.eyeColor||"#ff4444",emissive:r.eyeColor||"#ff4444",emissiveIntensity:2.6}),g=new Se({color:r.accentColor||"#ef4444",emissive:e==="exploder"||e==="spitter"||e==="brute"||i?r.accentColor||"#ff5500":r.eyeColor||"#ef4444",emissiveIntensity:e==="exploder"?2.1:e==="spitter"?1.7:e==="brute"?1.45:i?1.6:.45,roughness:.35}),v=new it;v.scale.setScalar(o);const m=new G(Qe.shadowDisc,Ca());m.rotation.x=-Math.PI/2,m.position.y=.014,v.add(m);const p=new it;p.position.y=.9,v.add(p);const M=new G(Qe.pelvis,u);M.userData.hitbox="body",p.add(M);const _=Q=>{const ne=new it;ne.position.set(Q*.13,-.05,0);const oe=new G(Qe.thigh,u);oe.position.y=-.22,oe.userData.hitbox="leg",ne.add(oe);const Z=new it;Z.position.y=-.44,ne.add(Z);const te=new G(Qe.shin,u);te.position.y=-.2,te.userData.hitbox="leg";const le=new G(Qe.boot,Ms);return le.position.set(0,-.4,-.03),le.userData.hitbox="leg",Z.add(te,le),{hip:ne,knee:Z}},S=_(-1),w=_(1);p.add(S.hip,w.hip);const A=new it;A.position.y=.08,p.add(A);const E=e==="brute"?1.38:e==="runner"?.88:e==="exploder"?1.25:1,R=e==="exploder"?1.55:e==="brute"?1.28:1,N=new G(Qe.torso,d);N.position.y=.28,N.scale.set(E,1,R),N.userData.hitbox="body",A.add(N);const x=[];if(e==="exploder"){const Q=new G(new mt(.29,10,8),g);Q.position.set(0,.24,-.14),Q.userData.hitbox="weakspot",A.add(Q),x.push(Q);for(let ne=0;ne<4;ne++){const oe=new G(Qe.boil,g);oe.position.set(ne%2?.16:-.16,.16+ne*.09,ne<2?-.24:.18),oe.userData.hitbox="body",A.add(oe),x.push(oe)}}else if(e==="spitter"){const Q=new G(Qe.boil,g);Q.scale.set(1.35,1.45,1.35),Q.position.set(-.14,.44,.16);const ne=new G(Qe.boil,g);ne.scale.set(1.25,1.35,1.25),ne.position.set(.14,.4,.16),A.add(Q,ne),x.push(Q,ne)}else if(e==="brute"){const Q=new G(new Me(.62,.28,.34),h);Q.position.set(0,.5,.04),Q.userData.hitbox="body";const ne=new G(Qe.weakCore,g);ne.position.set(0,.32,-.19),ne.userData.hitbox="weakspot",A.add(Q,ne),x.push(ne)}const b=new it;b.position.set(0,.6,e==="brute"?-.1:-.04),A.add(b);const P=new G(Qe.neck,h);P.position.y=.02;const k=new G(Qe.head,h);k.position.y=.18,k.scale.setScalar(e==="brute"?1.14:1.06),k.userData.hitbox="head";const C=new G(Tg,Kc);C.position.y=.18,C.userData.hitbox="head";const B=new G(Qe.eye,f);B.position.set(-.065,.2,-.16);const L=new G(Qe.eye,f);if(L.position.set(.065,.2,-.16),b.add(P,k,C,B,L),e==="spitter"){const Q=new G(new Me(.14,.08,.12),g);Q.position.set(0,.09,-.14),Q.userData.hitbox="head",b.add(Q)}i&&[-1,1].forEach(Q=>{const ne=new G(Qe.spike,g);ne.position.set(Q*.36,.62,0),ne.rotation.z=-Q*.35,A.add(ne);const oe=new G(Qe.spike,g);oe.scale.setScalar(.65),oe.position.set(Q*.12,.36,-.03),oe.rotation.z=-Q*.4,b.add(oe)});const W=e==="brute"?1.45:e==="runner"?.85:1,O=Q=>{const ne=new it;ne.position.set(Q*(.29*E),.5,0);const oe=new G(Qe.upperArm,d);oe.position.y=-.17,oe.scale.set(W,1,W),oe.userData.hitbox="body",ne.add(oe);const Z=new it;Z.position.y=-.34,ne.add(Z);const te=new G(Qe.foreArm,h);te.position.y=-.15,te.scale.set(W,1.05,W),te.userData.hitbox="body";const le=new G(Qe.hand,h);return le.position.y=-.3,le.scale.setScalar(W*1.1),le.userData.hitbox="body",Z.add(te,le),{shoulder:ne,elbow:Z}},z=O(-1),$=O(1);return A.add(z.shoulder,$.shoulder),fr(v,!0,!0),{root:v,contactShadow:m,hips:p,torsoGroup:A,headGroup:b,leftLeg:S,rightLeg:w,leftArm:z,rightArm:$,pulseMeshes:x,flashMaterials:[h,d,u],accentMaterial:g}}static createSentryModel(){const e=new it,t=new G(Qe.shadowDisc,Ca());t.rotation.x=-Math.PI/2,t.position.y=.014,e.add(t);for(let d=0;d<3;d++){const u=d/3*Math.PI*2,f=new G(new _t(.032,.04,.95,6),Ts);f.position.set(Math.cos(u)*.28,.42,Math.sin(u)*.28),f.rotation.z=Math.cos(u)*.48,f.rotation.x=-Math.sin(u)*.48,e.add(f)}const i=new G(new _t(.14,.18,.22,8),Sr);i.position.y=.84,e.add(i);const n=new it;n.position.y=1.02,e.add(n);const r=new G(new Me(.32,.24,.48),Sr),a=new G(new Me(.16,.2,.26),Zc);a.position.set(-.22,-.02,.02);const o=new G(new _t(.026,.026,.56,8),Ts);o.rotation.x=Math.PI/2,o.position.set(-.07,.02,-.46);const l=new G(new _t(.026,.026,.56,8),Ts);l.rotation.x=Math.PI/2,l.position.set(.07,.02,-.46);const c=new G(new mt(.055,8,6),sc);c.position.set(0,.13,-.2);const h=new gt;return h.position.set(0,.02,-.78),n.add(r,a,o,l,c,h),fr(e,!0,!0),{root:e,turretHead:n,muzzle:h}}}class bs{static updateSurvivor(e,t,i){const{moveSpeed:n,localMoveX:r=0,localMoveZ:a=0,spineTwist:o=0,aimPitch:l,recoil:c,reloadProgress:h,isReloading:d,meleeProgress:u,isMelee:f,isRolling:g,rollProgress:v,swapProgress:m=0,pumpProgress:p=0,weaponId:M,walkPhase:_}=t;if(g){const L=v;e.hips.rotation.x=-L*Math.PI*2,e.hips.rotation.z=0,e.hips.position.y=.92-Math.sin(L*Math.PI)*.44,e.torsoGroup.rotation.set(.55,0,0),e.leftLeg.hip.rotation.set(-.8,0,0),e.rightLeg.hip.rotation.set(-.8,0,0),e.leftLeg.knee.rotation.x=1.1,e.rightLeg.knee.rotation.x=1.1;return}else e.hips.rotation.x=0;const S=n>.15,w=S?Math.min(1,n/5.5):0,A=performance.now()*.0028;if(S){const L=a>.25?-1:1,W=Math.min(1,Math.abs(a)*1.15+.25),O=Math.min(1,Math.abs(r)*1.15),z=Math.sin(_)*.72*w*L*W,$=Math.sin(_)*.34*w*O,Q=Math.max(0,-Math.cos(_)*L)*.65*w,ne=Math.max(0,Math.cos(_)*L)*.65*w;e.leftLeg.hip.rotation.x=z,e.rightLeg.hip.rotation.x=-z,e.leftLeg.hip.rotation.z=Math.max(0,$)*(r<0?1:-.5),e.rightLeg.hip.rotation.z=-Math.max(0,-$)*(r>0?1:-.5),e.leftLeg.knee.rotation.x=-Q,e.rightLeg.knee.rotation.x=-ne,e.hips.position.y=.92+Math.abs(Math.sin(_))*.055*w,e.hips.rotation.z=-r*.075*w,e.torsoGroup.rotation.z=Math.cos(_)*.03*w+r*.055}else{const L=1-Math.exp(-12*i);e.leftLeg.hip.rotation.x*=1-L,e.rightLeg.hip.rotation.x*=1-L,e.leftLeg.hip.rotation.z*=1-L,e.rightLeg.hip.rotation.z*=1-L,e.leftLeg.knee.rotation.x*=1-L,e.rightLeg.knee.rotation.x*=1-L,e.hips.rotation.z*=1-L,e.hips.position.y=.92+Math.sin(A)*.015,e.torsoGroup.rotation.z*=1-L}const E=Math.sin(A)*.018;e.torsoGroup.rotation.x=.06+E+(S?.08*w:0),e.torsoGroup.rotation.y=.14+Math.max(-.42,Math.min(.42,o)),e.headGroup.rotation.y=-.12-Math.max(-.25,Math.min(.25,o*.5)),e.headGroup.rotation.x=Math.max(-.3,Math.min(.3,l*.65));const R=f;if(e.knifeMesh&&(e.knifeMesh.visible=R),e.currentWeaponMesh&&(e.currentWeaponMesh.visible=!R),f){const L=u,W=Math.sin(L*Math.PI);e.rightArm.shoulder.rotation.set(1.25,-1.1+L*2.35,-.35),e.rightArm.elbow.rotation.set(.35,0,-.4*W),e.leftArm.shoulder.rotation.set(.75,.35,.25),e.leftArm.elbow.rotation.set(.85,0,0),e.torsoGroup.rotation.y=-.45+L*1.1;return}if(m>0){const L=Math.sin(m*Math.PI);e.rightArm.shoulder.rotation.set(.85-L*.65,-.2,-.15),e.rightArm.elbow.rotation.set(.45+L*.3,0,0),e.leftArm.shoulder.rotation.set(.95-L*.5,.5,.1),e.leftArm.elbow.rotation.set(.5,0,0);return}if(d){const L=h,W=Math.sin(L*Math.PI),O=Math.sin(L*Math.PI*2);e.rightArm.shoulder.rotation.set(1.05-W*.45,-.25,-.3*W),e.rightArm.elbow.rotation.set(.55+W*.35,0,0),e.leftArm.shoulder.rotation.set(.95-Math.max(0,O)*.65,.55,.18),e.leftArm.elbow.rotation.set(.75+Math.abs(O)*.4,0,0);return}const N=Math.max(-.35,Math.min(.35,l)),x=M==="pistol",P=M==="lmg"?Math.sin(A*.9)*.035:0,k=c*.62,C=c*.22,B=p>0?Math.sin(p*Math.PI):0;e.setPumpOffset(B),e.rightArm.shoulder.rotation.set(1.42+N+k-C*.4+P,x?-.18:-.12,-.05),e.rightArm.elbow.rotation.set(x?.18:.24+C,0,0),e.leftArm.shoulder.rotation.set(1.32+N+k*.8-B*.28+P,x?.56:.62,.14),e.leftArm.elbow.rotation.set((x?.32:.42)+C*.7+B*.45,.15,0)}static updateZombie(e,t){const i=e.rig;if(e.hitFlashTimer>0){e.hitFlashTimer=Math.max(0,e.hitFlashTimer-t);const f=e.hitFlashTimer>0;for(let g=0;g<i.flashMaterials.length;g++){const v=i.flashMaterials[g];f?(v.emissive.setHex(e.burnTimer>0?16729344:e.cryoTimer>0?3718648:16777215),v.emissiveIntensity=.75):(v.emissive.setHex(e.burnTimer>0?16729344:e.cryoTimer>0?959977:0),v.emissiveIntensity=e.burnTimer>0||e.cryoTimer>0?.35:.05)}}if(e.state==="dying"){e.deathTime+=t;const f=Math.min(1,e.deathTime/.48),g=1-Math.pow(1-f,3),v=e.deathTime>.44?Math.sin((e.deathTime-.44)*18)*Math.exp(-(e.deathTime-.44)*5.5)*.14:0;if(e.deathCause==="explosion")i.hips.rotation.x=g*Math.PI*.55+v,i.hips.rotation.z=e.deathRoll*g*.9,i.hips.position.y=Math.max(.16,.9*(1-g*.82));else if(e.deathCause==="leg")i.hips.rotation.x=-g*Math.PI*.48-v,i.hips.position.y=.9*(1-g*.82),i.leftLeg.knee.rotation.x=g*1.1,i.rightLeg.knee.rotation.x=g*1.1;else{const m=e.deathFallDir||1;i.hips.rotation.x=m*g*(Math.PI*.48)+v,i.hips.rotation.z=e.deathRoll*g*.55,i.hips.position.y=.9*(1-g*.8)}i.leftArm.shoulder.rotation.x=1.2*(1-g)+g*2.1+v*1.4,i.leftArm.shoulder.rotation.z=g*.55,i.rightArm.shoulder.rotation.x=1.2*(1-g)+g*1.9-v*1.2,i.rightArm.shoulder.rotation.z=-g*.65,i.headGroup.rotation.x=-g*.45+v;return}if(i.pulseMeshes&&i.pulseMeshes.length>0){const f=e.telegraphTimer>0?1.38:1,g=(1+Math.sin(e.animPhase*4)*.14)*f;for(let v=0;v<i.pulseMeshes.length;v++)i.pulseMeshes[v].scale.setScalar(g)}if(e.isCrawler){const f=e.animPhase*1.25;i.hips.position.y=.24,i.hips.rotation.set(1.42,0,Math.sin(f)*.12),i.torsoGroup.rotation.set(-.25,Math.sin(f)*.15,0),i.headGroup.rotation.set(-.95,e.headLookYaw||0,Math.sin(f)*.18),i.leftArm.shoulder.rotation.set(1.8+Math.sin(f)*.65,.2,.25),i.rightArm.shoulder.rotation.set(1.8-Math.sin(f)*.65,-.2,-.25),i.leftArm.elbow.rotation.x=.4,i.rightArm.elbow.rotation.x=.4,i.leftLeg.hip.rotation.x=.15,i.rightLeg.hip.rotation.x=-.15;return}const n=e.typeId==="runner",r=e.typeId==="brute",a=n?1.35:r?.75:1,o=e.animPhase,l=Math.sin(o)*(n?.85:.55);i.leftLeg.hip.rotation.x=l,i.rightLeg.hip.rotation.x=-l,i.leftLeg.knee.rotation.x=-Math.max(0,-Math.cos(o))*.55,i.rightLeg.knee.rotation.x=-Math.max(0,Math.cos(o))*.55,i.hips.position.y=.9+Math.abs(Math.sin(o))*(r?.06:.04),i.hips.rotation.set(0,0,Math.sin(o)*(n?.06:.09));let c=n?.34:r?.24:.18,h=.05,d=Math.sin(o*.7)*.22;if(e.flinchTimer>0){e.flinchTimer=Math.max(0,e.flinchTimer-t);const f=e.flinchTimer/.24;c-=f*.45,i.torsoGroup.rotation.y=e.flinchTwist*f*.45}else i.torsoGroup.rotation.y*=.85;if(e.headSnapTimer>0){e.headSnapTimer=Math.max(0,e.headSnapTimer-t);const f=e.headSnapTimer/.28;h-=f*.95,d+=f*.45}i.torsoGroup.rotation.x=c;const u=Math.max(-.68,Math.min(.68,e.headLookYaw||0));if(i.headGroup.rotation.set(h,u+Math.cos(o*.5)*.08,d),e.telegraphTimer>0){i.leftArm.shoulder.rotation.set(2.55,.3,.45),i.rightArm.shoulder.rotation.set(2.55,-.3,-.45),i.torsoGroup.rotation.x=-.18;return}if(e.attackAnim>0){e.attackAnim=Math.max(0,e.attackAnim-t*2.8);const f=Math.sin(e.attackAnim*Math.PI);i.leftArm.shoulder.rotation.set(1.4+f*.9,.15,.2),i.rightArm.shoulder.rotation.set(1.4+f*.9,-.15,-.2),i.leftArm.elbow.rotation.x=.35,i.rightArm.elbow.rotation.x=.35}else if(n)i.leftArm.shoulder.rotation.set(1.15-l*.65,.1,.15),i.rightArm.shoulder.rotation.set(1.15+l*.65,-.1,-.15),i.leftArm.elbow.rotation.x=.65,i.rightArm.elbow.rotation.x=.65;else{const f=Math.sin(o*.9)*.16*a;i.leftArm.shoulder.rotation.set(1.38+f,.12,.12),i.rightArm.shoulder.rotation.set(1.48-f,-.12,-.12),i.leftArm.elbow.rotation.x=.28,i.rightArm.elbow.rotation.x=.24}}}class jc{static build(e,t,i="medium",n={}){const{modifier:r=null,levelSeed:a=1}=n,o=r==="blackout",l=r==="exploder_frenzy",c=new it,h=[],d=[],u=[],f=[],g=[];let v=null,m=null,p=null;const M=t.size.width,_=t.size.depth,S=3.1,w=i!=="low",A=t.accentHex||"#2dd4bf",E=new Ne({map:je.getTexture("contact_shadow",1,1),transparent:!0,opacity:.72,depthWrite:!1}),R=new pt(1,1);e.background=new $e(o?"#04070a":t.fogColor),e.fog=new Nr(o?"#04070a":t.fogColor,o?10:t.fogNear,o?32:t.fogFar);const N=new Oo(t.ambientSky,t.ambientGround,o?.34:1.15);c.add(N);const x=new ss(t.dirLightColor,o?.22:t.dirLightIntensity);if(x.position.set(10,22,12),i!=="low"){x.castShadow=!0;const ie=i==="high"?1024:512;x.shadow.mapSize.set(ie,ie),x.shadow.camera.near=2,x.shadow.camera.far=65;const be=Math.max(M,_)*.62;x.shadow.camera.left=-be,x.shadow.camera.right=be,x.shadow.camera.top=be,x.shadow.camera.bottom=-be,x.shadow.bias=-.0015}c.add(x);const b=Math.round(M/3.4),P=Math.round(_/3.4),k=je.getTexture(t.floorTexture,b,P),C=w?je.getBumpMap(t.floorTexture,b,P):null,B=new Se({map:k,bumpMap:C,bumpScale:w?.065:0,roughnessMap:C,roughness:.86,metalness:t.id==="bunker"?.32:.1}),L=new G(new pt(M,_),B);L.rotation.x=-Math.PI/2,L.receiveShadow=!0,c.add(L);const W=new Ne({color:13273604,transparent:!0,opacity:.32,depthWrite:!1}),O=(ie,be,ke,He)=>{const Ve=new G(new pt(ke,He),W);Ve.rotation.x=-Math.PI/2,Ve.position.set(ie,.011,be),c.add(Ve)},z=M/2-2.6,$=_/2-2.4;O(0,-$,M-5.2,.14),O(0,$,M-5.2,.14),O(-z,0,.14,_-4.8),O(z,0,.14,_-4.8);const Q=je.createStencilTexture(t.sectorCode||"S-01",t.stencilSub||"SECTOR"),ne=new Ne({map:Q,transparent:!0,depthWrite:!1}),oe=new pt(7.2,3.6),Z=new G(oe,ne);Z.rotation.x=-Math.PI/2,Z.position.set(-M*.25,.014,_*.26);const te=new G(oe,ne);te.rotation.x=-Math.PI/2,te.position.set(M*.25,.014,-_*.26),c.add(Z,te);const le=new Se({map:je.getTexture("drain_grate",1,1),roughness:.65,metalness:.72}),ue=new pt(1.15,1.15);for(const ie of t.drains||[]){const be=new G(ue,le);be.rotation.x=-Math.PI/2,be.position.set(ie.x,.013,ie.z),c.add(be)}const De=new Ne({map:je.getTexture("cable_coil",1,1),transparent:!0,depthWrite:!1,opacity:.85}),Le=new pt(1.6,1.6);for(const ie of t.cables||[]){const be=new G(Le,De);be.rotation.x=-Math.PI/2,be.rotation.z=(ie.x+ie.z)*.7,be.position.set(ie.x,.015,ie.z),c.add(be)}if(t.id==="rooftop"){const ie=new mt(72,16,10),be=new Ne({color:o?329226:856868,side:Xt,fog:!1});c.add(new G(ie,be)),v=new it,v.position.set(0,14,0);const ke=new G(new is(4.5,16,16,1,!0),new Ne({color:12248829,transparent:!0,opacity:.09,side:Ht,blending:Ti,depthWrite:!1}));ke.position.set(6,-7,0),ke.rotation.z=.45,v.add(ke),c.add(v);const He=new G(new Qi(4.4,4.9,32),new Ne({color:16436245,transparent:!0,opacity:.55,side:Ht}));He.rotation.x=-Math.PI/2,He.position.y=.018,c.add(He);const Ve=new Ne({color:16436245,transparent:!0,opacity:.55}),ht=new G(new pt(.6,3.8),Ve);ht.rotation.x=-Math.PI/2,ht.position.set(-1.2,.018,0);const T=ht.clone();T.position.set(1.2,.018,0);const V=new G(new pt(2.4,.6),Ve);V.rotation.x=-Math.PI/2,V.position.set(0,.018,0),c.add(ht,T,V)}const We=Math.round(M/4),et=Math.round(_/4),qe=je.getTexture(t.wallTexture,We,1),F=je.getTexture(t.wallTexture,et,1),Et=w?je.getBumpMap(t.wallTexture,We,1):null,Oe=w?je.getBumpMap(t.wallTexture,et,1):null,Xe=new Se({map:qe,bumpMap:Et,bumpScale:w?.075:0,roughness:.8,metalness:.2}),Ee=new Se({map:F,bumpMap:Oe,bumpScale:w?.075:0,roughness:.8,metalness:.2}),nt=je.getTexture("cover_cap",2,1),Ue=w?je.getBumpMap("cover_cap",2,1):null,D=new Se({map:nt,bumpMap:Ue,bumpScale:w?.05:0,color:14412542,roughness:.52,metalness:.55}),y=new Se({color:t.trimColor,roughness:.5,metalness:.45}),I=new Ne({color:13273604}),Y=new Ne({color:o?1461859:A}),K=(ie,be,ke,He,Ve,ht,T=!1)=>{const V=new G(new Me(ke,Ve,He),ht);V.position.set(ie,Ve/2,be),V.castShadow=!0,V.receiveShadow=!0,c.add(V),d.push(V),h.push({minX:ie-ke/2,maxX:ie+ke/2,minZ:be-He/2,maxZ:be+He/2,height:Ve,type:"wall",active:!0});const j=new G(new Me(ke+.14,.18,He+.14),D);if(j.position.set(ie,Ve+.08,be),c.add(j),ke>=3){const X=new G(new Me(Math.min(1.6,ke*.25),.04,.14),I);X.position.set(ie,Ve+.18,be+He/2-.1),c.add(X)}if(T&&ke>=4){const X=new G(new Me(Math.min(3.2,ke*.45),.1,.08),Y);X.position.set(ie,Ve-.55,be+He/2+.04),c.add(X)}const J=new G(new Me(ke+.06,.24,He+.06),y);J.position.set(ie,.12,be),c.add(J)},q=1;K(0,-_/2-q/2,M+q*2,q,S,Xe,!0),K(0,_/2+q/2,M+q*2,q,1.35,Xe,!1),K(-M/2-q/2,0,q,_,S,Ee,!1),K(M/2+q/2,0,q,_,S,Ee,!1);const ce=je.createWallSignTexture(t.sectorCode||"T-03",t.signText||t.name.toUpperCase(),A),se=new G(new pt(5.2,.96),new Ne({map:ce}));se.position.set(-M*.24,S-.85,-_/2+.05),c.add(se);const he=new Ne({map:je.getTexture("wall_terminal",1,1)}),Pe=new G(new pt(2.6,1.25),he);Pe.position.set(M*.24,S-1.15,-_/2+.05),c.add(Pe);const ae=new Se({map:je.getTexture(t.wallTexture,2,1),bumpMap:w?je.getBumpMap(t.wallTexture,2,1):null,bumpScale:w?.07:0,roughness:.78,metalness:.22});for(const ie of t.partitionWalls||[]){const be=t.id==="rooftop"?2.1:2.6;K(ie.x,ie.z,ie.w,ie.d,be,ae,!0)}const me=new Se({map:je.getTexture("hvac_top",1,1),roughness:.55,metalness:.6}),Re=new Se({color:1975597,roughness:.65,metalness:.5}),Ie=[Re,Re,me,Re,Re,Re];for(const ie of t.hvacUnits||[]){const be=Math.abs(Math.cos(ie.rotY||0))>.5?2.4:3.2,ke=Math.abs(Math.cos(ie.rotY||0))>.5?3.2:2.4,He=1.65,Ve=new G(new Me(be,He,ke),Ie);Ve.position.set(ie.x,He/2,ie.z),Ve.castShadow=!0,Ve.receiveShadow=!0,c.add(Ve),d.push(Ve);const ht=new G(R,E);ht.rotation.x=-Math.PI/2,ht.scale.set(be*1.35,ke*1.35,1),ht.position.set(ie.x,.012,ie.z),c.add(ht),h.push({minX:ie.x-be/2,maxX:ie.x+be/2,minZ:ie.z-ke/2,maxZ:ie.z+ke/2,height:He,type:"hvac",active:!0})}const _e=new Se({map:je.getTexture("battery_rack",1,1),roughness:.45,metalness:.65}),Ge=new Se({color:1712683,roughness:.55,metalness:.55}),ze=[Ge,Ge,_e,Ge,Ge,Ge];for(const ie of t.batteryRacks||[]){const be=Math.abs(Math.cos(ie.rotY||0))>.5?2.5:2.1,ke=Math.abs(Math.cos(ie.rotY||0))>.5?2.1:2.5,He=1.55,Ve=new G(new Me(be,He,ke),ze);Ve.position.set(ie.x,He/2,ie.z),Ve.castShadow=!0,Ve.receiveShadow=!0,c.add(Ve),d.push(Ve);const ht=new G(R,E);ht.rotation.x=-Math.PI/2,ht.scale.set(be*1.35,ke*1.35,1),ht.position.set(ie.x,.012,ie.z),c.add(ht),h.push({minX:ie.x-be/2,maxX:ie.x+be/2,minZ:ie.z-ke/2,maxZ:ie.z+ke/2,height:He,type:"battery",active:!0})}const Je=je.getTexture("wood_crate",1,1),H=w?je.getBumpMap("wood_crate",1,1):null,fe={wood:new Se({map:Je,bumpMap:H,bumpScale:w?.07:0,roughness:.84}),metal:new Se({map:je.getTexture("metal_crate",1,1),bumpMap:w?je.getBumpMap("metal_crate",1,1):null,bumpScale:w?.05:0,roughness:.5,metalness:.55}),medical:new Se({map:je.getTexture("medical_crate",1,1),bumpMap:w?je.getBumpMap("medical_crate",1,1):null,bumpScale:w?.04:0,roughness:.55,metalness:.15})},ee=[...t.crates||[]];a%2===0?ee.push({x:-7.8,z:-1.8,w:1.6,h:1.25,d:1.6,style:"metal"}):a>1&&ee.push({x:7.8,z:1.8,w:1.6,h:1.25,d:1.6,style:"wood"});for(const ie of ee){const be=!ie.style||ie.style==="wood",ke=be?fe.wood.clone():fe[ie.style]||fe.metal,He=new G(new Me(ie.w,ie.h,ie.d),ke);He.position.set(ie.x,ie.h/2,ie.z),He.castShadow=!0,He.receiveShadow=!0,c.add(He),d.push(He);const Ve=new G(R,E);Ve.rotation.x=-Math.PI/2,Ve.scale.set(ie.w*1.4,ie.d*1.4,1),Ve.position.set(ie.x,.012,ie.z),c.add(Ve);const ht={minX:ie.x-ie.w/2,maxX:ie.x+ie.w/2,minZ:ie.z-ie.d/2,maxZ:ie.z+ie.d/2,height:ie.h,type:"crate",active:!0};if(h.push(ht),be){const T={mesh:He,shadowMesh:Ve,pos:new U(ie.x,ie.h*.5,ie.z),hp:90,maxHp:90,destroyed:!1,collider:ht};He.userData.destructibleCrate=T,f.push(T)}}const re=new Se({color:3359061,roughness:.55,metalness:.65}),ge=new Se({map:Je,roughness:.8});for(const ie of t.shelves||[]){const be=new it;be.position.set(ie.x,0,ie.z),be.rotation.y=ie.rotY||0,[[-1.1,-.4],[1.1,-.4],[-1.1,.4],[1.1,.4]].forEach(([Ve,ht])=>{const T=new G(new Me(.08,2.3,.08),re);T.position.set(Ve,1.15,ht),be.add(T)}),[.55,1.3,2.05].forEach((Ve,ht)=>{const T=new G(new Me(2.3,.08,.88),re);T.position.y=Ve,be.add(T);const V=new G(new Me(.68,.48,.58),ht%2?fe.metal:ge);V.position.set(ht===1?-.45:.4,Ve+.28,0),be.add(V)}),c.add(be);const ke=Math.abs(Math.cos(ie.rotY||0))>.5?2.4:1,He=Math.abs(Math.cos(ie.rotY||0))>.5?1:2.4;h.push({minX:ie.x-ke/2,maxX:ie.x+ke/2,minZ:ie.z-He/2,maxZ:ie.z+He/2,height:2.3,type:"shelf",active:!0})}const xe=je.getTexture("barrel_red",1,1),tt=w?je.getBumpMap("barrel_red",1,1):null,bt=new Se({map:xe,bumpMap:tt,bumpScale:w?.05:0,roughness:.48,metalness:.42}),Bt=new Se({color:2042167,roughness:.45,metalness:.7}),st=new _t(.42,.42,1.18,12),zt=new Hi(.42,.035,6,12),si=[...t.barrels||[]];l&&si.push({x:-2.8,z:2.8},{x:2.8,z:-2.8},{x:-7.5,z:-5.5},{x:7.5,z:5.5});for(const ie of si){const be=new it;be.position.set(ie.x,0,ie.z);const ke=new G(st,bt);ke.position.y=.59,ke.castShadow=!0,ke.receiveShadow=!0;const He=new G(zt,Bt);He.rotation.x=Math.PI/2,He.position.y=1.16;const Ve=new G(R,E);Ve.rotation.x=-Math.PI/2,Ve.scale.set(1.25,1.25,1),Ve.position.y=.014,be.add(ke,He,Ve),c.add(be);const ht={minX:ie.x-.46,maxX:ie.x+.46,minZ:ie.z-.46,maxZ:ie.z+.46,height:1.2,type:"barrel",active:!0};h.push(ht);const T={mesh:be,hitMesh:ke,pos:new U(ie.x,.6,ie.z),hp:35,exploded:!1,collider:ht};ke.userData.barrel=T,u.push(T)}const Us=i==="low"?1:i==="medium"?2:3,Ns=t.id==="hospital"||t.id==="subway";if((t.accentLights||[]).forEach((ie,be)=>{if(!o&&be<Us){const ke=new ns(ie.color,ie.intensity,ie.distance,1.6);ke.position.set(ie.x,ie.y,ie.z),c.add(ke),Ns&&be===0&&g.push({light:ke,baseIntensity:ie.intensity,timer:0})}}),r==="hold_zone"){const ie=je.getTexture("relay_ring",1,1),be=new G(new pt(8.2,8.2),new Ne({map:ie,color:2282478,transparent:!0,opacity:.92,blending:Ti,depthWrite:!1}));be.rotation.x=-Math.PI/2,be.position.set(0,.03,-.5),c.add(be),m={mesh:be,pos:new U(0,0,-.5),radius:3.9,progress:0}}else if(r==="defend_crate"){const ie=new G(new Me(1.6,1.35,1.6),new Se({color:959977,emissive:440020,emissiveIntensity:.6,roughness:.35,metalness:.65}));ie.position.set(0,.675,-.5),ie.castShadow=!0,c.add(ie),p={mesh:ie,pos:new U(0,0,-.5),hp:400,maxHp:400,alive:!0}}const Ri=new Ne({map:je.getTexture("blood_decal",1,1),transparent:!0,depthWrite:!1,opacity:.58}),ls=new pt(1.8,1.8),cs=[[-5.5,-3.5],[6.5,4.5],[-10,5.5],[9.5,-6.5],[1.5,-8.5],[-2.5,7.5]];for(let ie=0;ie<cs.length;ie++){const[be,ke]=cs[ie];if(Math.abs(be)<M/2-2.2&&Math.abs(ke)<_/2-2.2){const He=new G(ls,Ri);He.rotation.x=-Math.PI/2,He.rotation.z=ie*1.1,He.scale.setScalar(.75+ie%3*.32),He.position.set(be,.016,ke),c.add(He)}}const Pi=M/2-2.4,fi=_/2-2.4,ks=[new U(-Pi,0,-fi),new U(Pi,0,-fi),new U(-Pi,0,fi),new U(Pi,0,fi),new U(0,0,-fi),new U(0,0,fi),new U(-Pi,0,0),new U(Pi,0,0)];return e.add(c),{id:t.id,sectorCode:t.sectorCode||"S-01",name:t.name,group:c,colliders:h,bulletBlockers:d,barrels:u,destructibleCrates:f,flickerLights:g,searchlightPivot:v,extractionZone:m,supplyCrate:p,spawnPoints:ks,width:M,depth:_,dispose(){e.remove(c)}}}}class Cg{constructor(e,t,i,n){this.scene=e,this.camera=t,this.dmgLayer=i,this.hpBarLayer=n,this.quality="medium",this.dynamicScale=1,this._dummy=new gt,this._color=new $e,this._vecA=new U,this._vecB=new U,this._proj=new U,this.maxParticles=240;const r=new Me(.11,.11,.11),a=new Ne({color:16777215});this.particleMesh=new As(r,a,this.maxParticles),this.particleMesh.instanceMatrix.setUsage(Vr),this.particleMesh.frustumCulled=!1,this.scene.add(this.particleMesh),this.pData=[];for(let N=0;N<this.maxParticles;N++)this.pData.push({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,g:11,scale:1,life:0,maxLife:.4}),this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.particleMesh.setMatrixAt(N,this._dummy.matrix),this.particleMesh.setColorAt(N,this._color.setHex(16777215));this.pCursor=0,this.maxCasings=24;const o=new _t(.018,.018,.065,5),l=new Se({color:16096779,roughness:.3,metalness:.85});this.casingMesh=new As(o,l,this.maxCasings),this.casingMesh.instanceMatrix.setUsage(Vr),this.casingMesh.frustumCulled=!1,this.scene.add(this.casingMesh),this.cData=[];for(let N=0;N<this.maxCasings;N++)this.cData.push({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,rx:0,rz:0,life:0}),this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.casingMesh.setMatrixAt(N,this._dummy.matrix);this.cCursor=0,this.tracers=[];const c=new _t(1,1,1,5);c.rotateX(Math.PI/2);for(let N=0;N<20;N++){const x=new Ne({color:16769674,transparent:!0,opacity:.9,blending:Ti}),b=new G(c,x);b.visible=!1,this.scene.add(b),this.tracers.push({mesh:b,active:!1,life:0,maxLife:.08})}this.tCursor=0,this.shockwaves=[];const h=new Qi(.45,.72,24);for(let N=0;N<8;N++){const x=new Ne({color:16754470,transparent:!0,opacity:.9,side:Ht,blending:Ti}),b=new G(h,x);b.rotation.x=-Math.PI/2,b.visible=!1,this.scene.add(b),this.shockwaves.push({mesh:b,active:!1,life:0,maxLife:.35,targetScale:6})}this.warnings=[];const d=new Qi(.15,1,24);for(let N=0;N<8;N++){const x=new Ne({color:15680580,transparent:!0,opacity:.5,side:Ht,depthWrite:!1}),b=new G(d,x);b.rotation.x=-Math.PI/2,b.visible=!1,this.scene.add(b),this.warnings.push({mesh:b,active:!1,life:0,maxLife:1,radius:3.5})}this.bloodPools=[];const u=new pt(1.6,1.6),f=je.getTexture("blood_decal",1,1);for(let N=0;N<24;N++){const x=new Ne({map:f,transparent:!0,opacity:.78,depthWrite:!1}),b=new G(u,x);b.rotation.x=-Math.PI/2,b.visible=!1,this.scene.add(b),this.bloodPools.push({mesh:b,active:!1,age:0,targetScale:1})}this.bloodCursor=0,this.craters=[];const g=new pt(3.2,3.2),v=je.getTexture("blast_crater",1,1);for(let N=0;N<10;N++){const x=new Ne({map:v,transparent:!0,opacity:.85,depthWrite:!1}),b=new G(g,x);b.rotation.x=-Math.PI/2,b.visible=!1,this.scene.add(b),this.craters.push({mesh:b,active:!1})}this.craterCursor=0,this.bulletHoles=[];const m=new pt(.18,.18),p=je.getTexture("bullet_hole",1,1);for(let N=0;N<28;N++){const x=new Ne({map:p,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),b=new G(m,x);b.visible=!1,this.scene.add(b),this.bulletHoles.push({mesh:b,active:!1})}this.holeCursor=0,this.smokeWisps=[];const M=new mt(.08,6,5);for(let N=0;N<12;N++){const x=new Ne({color:13358561,transparent:!0,opacity:.35,depthWrite:!1}),b=new G(M,x);b.visible=!1,this.scene.add(b),this.smokeWisps.push({mesh:b,active:!1,life:0,maxLife:.55,vx:0,vy:0,vz:0})}this.smokeCursor=0,this.maxMotes=70;const _=new Me(.06,.06,.06),S=new Ne({color:16777215,transparent:!0,opacity:.52,blending:Ti,depthWrite:!1});this.moteMesh=new As(_,S,this.maxMotes),this.moteMesh.instanceMatrix.setUsage(Vr),this.moteMesh.frustumCulled=!1,this.scene.add(this.moteMesh),this.moteBounds={w:28,d:28},this.moteRiseSpeed=.25,this.motes=[];for(let N=0;N<this.maxMotes;N++)this.motes.push({x:(Math.random()-.5)*26,y:.3+Math.random()*4.2,z:(Math.random()-.5)*26,phase:Math.random()*Math.PI*2,speed:.4+Math.random()*.7,scale:.65+Math.random()*.9});this.arcDots=[];const w=new mt(.09,6,6),A=new Ne({color:16436245,transparent:!0,opacity:.85});for(let N=0;N<14;N++){const x=new G(w,A);x.visible=!1,this.scene.add(x),this.arcDots.push(x)}this.grenadeRing=new G(new Qi(.88,1,28),new Ne({color:16347926,transparent:!0,opacity:.68,side:Ht,depthWrite:!1})),this.grenadeRing.rotation.x=-Math.PI/2,this.grenadeRing.visible=!1,this.scene.add(this.grenadeRing),this.slashes=[];const E=new Qi(.9,2.3,16,1,-Math.PI*.38,Math.PI*.76);for(let N=0;N<2;N++){const x=new Ne({color:14742270,transparent:!0,opacity:.9,side:Ht,blending:Ti}),b=new G(E,x);b.rotation.x=-Math.PI/2,b.visible=!1,this.scene.add(b),this.slashes.push({mesh:b,active:!1,life:0,maxLife:.18})}const R=new Hc({map:je.getTexture("muzzle_sprite",1,1),transparent:!0,blending:Ti,depthWrite:!1});if(this.muzzleSprite=new W0(R),this.muzzleSprite.visible=!1,this.scene.add(this.muzzleSprite),this.flashLight=new ns(16758605,0,12,1.5),this.scene.add(this.flashLight),this.flashTimer=0,this.floats=[],this.dmgLayer)for(let N=0;N<32;N++){const x=document.createElement("div");x.className="dmg-num",x.style.display="none",this.dmgLayer.appendChild(x),this.floats.push({el:x,active:!1,pos:new U,life:0,maxLife:.7})}if(this.floatCursor=0,this.eliteBars=[],this.hpBarLayer)for(let N=0;N<12;N++){const x=document.createElement("div");x.className="elite-hp-bar",x.style.display="none";const b=document.createElement("div");b.className="elite-hp-fill",x.appendChild(b),this.hpBarLayer.appendChild(x),this.eliteBars.push({wrap:x,fill:b})}}setQuality(e){this.quality=e,this.moteMesh.visible=e!=="low"}setDynamicScale(e){this.dynamicScale=Math.max(.35,Math.min(1,e))}setArenaAtmosphere(e,t,i){this.moteBounds.w=t-2,this.moteBounds.d=i-2;let n=14078929;this.moteRiseSpeed=.14,e==="rooftop"?(n=16347926,this.moteRiseSpeed=.65):e==="bunker"?(n=8702998,this.moteRiseSpeed=.22):e==="hospital"?(n=12248829,this.moteRiseSpeed=.1):e==="subway"?(n=9741240,this.moteRiseSpeed=.12):(n=16639626,this.moteRiseSpeed=.15),this.moteMesh.material.color.setHex(n);for(let r=0;r<this.maxMotes;r++)this.motes[r].x=(Math.random()-.5)*this.moteBounds.w,this.motes[r].y=.3+Math.random()*4.2,this.motes[r].z=(Math.random()-.5)*this.moteBounds.d}updateGrenadePreview(e,t,i,n=5.5){let r=e.x,a=e.y,o=e.z,l=t.x,c=t.y,h=t.z;const d=.085;let u=r,f=o;for(let g=0;g<this.arcDots.length;g++){c-=14*d;const v=r+l*d,m=o+h*d;let p=!1;for(let _=0;_<i.length;_++){const S=i[_];if(!(S.active===!1||S.height<a)&&v>S.minX-.2&&v<S.maxX+.2&&m>S.minZ-.2&&m<S.maxZ+.2){p=!0,l*=-.45,h*=-.45;break}}p||(r=v,o=m),a+=c*d,a<.14&&(a=.14,c=Math.abs(c)*.35,l*=.65,h*=.65);const M=this.arcDots[g];M.position.set(r,a,o),M.visible=!0,u=r,f=o}this.grenadeRing.position.set(u,.07,f),this.grenadeRing.scale.setScalar(n),this.grenadeRing.visible=!0}hideGrenadePreview(){for(let e=0;e<this.arcDots.length;e++)this.arcDots[e].visible=!1;this.grenadeRing.visible=!1}spawnMuzzleFlash(e,t="#ffcf70",i=.58){if(this.muzzleSprite.position.copy(e),this.muzzleSprite.scale.setScalar(i*(.85+Math.random()*.35)),this.muzzleSprite.material.color.set(t),this.muzzleSprite.material.rotation=Math.random()*Math.PI*2,this.muzzleSprite.visible=!0,this.flashLight.position.copy(e),this.flashLight.color.set(t),this.flashLight.intensity=4.2,this.flashTimer=.055,this.quality!=="low"){const n=this.smokeWisps[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%this.smokeWisps.length,n.active=!0,n.life=.52,n.maxLife=.52,n.mesh.position.copy(e),n.mesh.scale.setScalar(.65),n.mesh.material.opacity=.32,n.mesh.visible=!0,n.vx=(Math.random()-.5)*.45,n.vy=.9+Math.random()*.55,n.vz=(Math.random()-.5)*.45}}spawnBulletHole(e,t){if(this.quality==="low")return;const i=this.bulletHoles[this.holeCursor];this.holeCursor=(this.holeCursor+1)%this.bulletHoles.length,i.active=!0,i.mesh.position.copy(e).addScaledVector(t,.015),this._vecA.copy(i.mesh.position).add(t),i.mesh.lookAt(this._vecA),i.mesh.rotateZ(Math.random()*Math.PI*2),i.mesh.scale.setScalar(.8+Math.random()*.45),i.mesh.visible=!0}spawnBlastCrater(e,t=5.5){const i=this.craters[this.craterCursor];this.craterCursor=(this.craterCursor+1)%this.craters.length,i.active=!0,i.mesh.position.set(e.x,.016,e.z),i.mesh.rotation.z=Math.random()*Math.PI*2,i.mesh.scale.setScalar(Math.max(.75,t*.22)),i.mesh.visible=!0}spawnWoodSplinters(e){this._spawnParticles(e,18,10576391,5.8,4.6,13.5,1.8,.65),this._spawnParticles(e,10,7421714,4.2,3.2,12,1.3,.55)}spawnFootstepDust(e){this.quality!=="low"&&this._spawnParticles(e,4,9741240,1.8,.9,4,.95,.28)}spawnTracer(e,t,i="#ffe28a",n=.022,r=.08){this._vecA.subVectors(t,e);const a=this._vecA.length();if(a<.05)return;const o=this.tracers[this.tCursor];this.tCursor=(this.tCursor+1)%this.tracers.length,o.active=!0,o.life=r,o.maxLife=r,o.mesh.visible=!0,o.mesh.material.color.set(i),o.mesh.material.opacity=.92,o.mesh.position.copy(e).addScaledVector(this._vecA,.5),o.mesh.scale.set(n,n,a),o.mesh.lookAt(t)}spawnShellCasing(e,t){if(this.quality==="low")return;const i=this.cData[this.cCursor];this.cCursor=(this.cCursor+1)%this.maxCasings,i.active=!0,i.x=e.x,i.y=e.y,i.z=e.z;const n=2+Math.random()*1.4;i.vx=t.x*n+(Math.random()-.5)*.8,i.vy=2+Math.random()*1.2,i.vz=t.z*n+(Math.random()-.5)*.8,i.rx=Math.random()*6,i.rz=Math.random()*6,i.life=1.6}spawnBloodPool(e,t=1){const i=this.bloodPools[this.bloodCursor];this.bloodCursor=(this.bloodCursor+1)%this.bloodPools.length,i.active=!0,i.age=0,i.targetScale=t*(.75+Math.random()*.45),i.mesh.position.set(e.x,.018,e.z),i.mesh.rotation.z=Math.random()*Math.PI*2,i.mesh.scale.setScalar(.15),i.mesh.visible=!0}_spawnParticles(e,t,i,n,r=2.6,a=11.5,o=1,l=.42){const c=this.quality==="low"?.45:this.quality==="high"?1.2:.9,h=Math.max(2,Math.round(t*c*this.dynamicScale));this._color.setHex(i);for(let d=0;d<h;d++){const u=this.pData[this.pCursor],f=this.pCursor;this.pCursor=(this.pCursor+1)%this.maxParticles,u.active=!0,u.x=e.x,u.y=e.y,u.z=e.z;const g=Math.random()*Math.PI*2,v=n*(.35+Math.random()*.85);u.vx=Math.cos(g)*v,u.vz=Math.sin(g)*v,u.vy=r*(.4+Math.random()*.9),u.g=a,u.scale=o*(.65+Math.random()*.7),u.life=l*(.7+Math.random()*.5),u.maxLife=l,this.particleMesh.setColorAt(f,this._color)}this.particleMesh.instanceColor&&(this.particleMesh.instanceColor.needsUpdate=!0)}spawnBloodBurst(e,t=!1,i=!1){this._spawnParticles(e,i?22:t?13:6,t?14427686:8326162,i?6.2:t?4.8:3.2,i?4.8:t?3.6:2.3,12.5,i?1.5:t?1.3:1,t?.52:.38),t&&this._spawnParticles(e,i?9:4,16638023,5.5,3.8,10,.75,.25)}spawnDustPuff(e){this._spawnParticles(e,8,9741240,2.8,1.5,4.5,1.4,.36)}spawnWallSpark(e){this._spawnParticles(e,4,16638023,3.6,2.2,11,.65,.22)}spawnAcidSplash(e){this._spawnParticles(e,10,8702998,3.8,2.6,10,1.1,.42)}spawnWarningRing(e,t,i,n=15680580){for(let r=0;r<this.warnings.length;r++){const a=this.warnings[r];if(!a.active){a.active=!0,a.life=i,a.maxLife=i,a.radius=t,a.mesh.position.set(e.x,.06,e.z),a.mesh.material.color.setHex(n),a.mesh.scale.setScalar(.2),a.mesh.visible=!0;return}}}spawnExplosion(e,t=5.5,i=16754470){this.flashLight.position.set(e.x,e.y+1.1,e.z),this.flashLight.color.setHex(i),this.flashLight.intensity=11,this.flashTimer=.22,this.spawnBlastCrater(e,t),this._spawnParticles(e,18,16739072,7.5,5.8,8.5,2.1,.5),this._spawnParticles(e,12,2565930,4.5,4.2,2,2.6,.72),this._spawnParticles(e,8,16638023,9,6.2,13,1,.4);for(let n=0;n<this.shockwaves.length;n++){const r=this.shockwaves[n];if(!r.active){r.active=!0,r.life=.36,r.maxLife=.36,r.targetScale=t*1.4,r.mesh.position.set(e.x,.14,e.z),r.mesh.material.color.setHex(i),r.mesh.visible=!0;break}}}spawnKnifeSlash(e,t){for(let i=0;i<this.slashes.length;i++){const n=this.slashes[i];if(!n.active){n.active=!0,n.life=.18,n.maxLife=.18,n.mesh.rotation.z=t+Math.PI/2,n.mesh.position.set(e.x,e.y+1.15,e.z),n.mesh.visible=!0;break}}}spawnDamageNumber(e,t,i=!1,n=""){if(this.floats.length===0)return;const r=this.floats[this.floatCursor];this.floatCursor=(this.floatCursor+1)%this.floats.length,r.active=!0,r.life=.7,r.maxLife=.7,r.pos.set(e.x+(Math.random()-.5)*.4,e.y+.25,e.z+(Math.random()-.5)*.4),r.el.className=i?"dmg-num dmg-head":"dmg-num",r.el.textContent=n||(i?`${Math.round(t)}! HS`:`${Math.round(t)}`),r.el.style.display="block"}updateEliteBars(e){const t=Dt(),i=Ut();let n=0;for(let r=0;r<e.length&&n<this.eliteBars.length;r++){const a=e[r];if(a.state!=="alive"||!a.isElite||a.isBoss||a.hp>=a.maxHp||(this._proj.set(a.pos.x,2.1*a.rig.root.scale.y,a.pos.z).project(this.camera),this._proj.z>1))continue;const o=(this._proj.x*.5+.5)*t,l=(-this._proj.y*.5+.5)*i,c=this.eliteBars[n++];c.wrap.style.display="block",c.wrap.style.transform=`translate(-50%, -50%) translate(${o.toFixed(1)}px, ${l.toFixed(1)}px)`,c.fill.style.width=`${Math.max(0,Math.min(100,a.hp/a.maxHp*100)).toFixed(0)}%`,c.wrap.classList.toggle("telegraph",a.telegraphTimer>0)}for(let r=n;r<this.eliteBars.length;r++)this.eliteBars[r].wrap.style.display="none"}update(e){if(this.flashTimer>0&&(this.flashTimer-=e,this.flashTimer<=0?(this.muzzleSprite.visible=!1,this.flashLight.intensity=0):this.flashLight.intensity*=Math.pow(.05,e*8)),this.moteMesh.visible){const a=this.moteBounds.w*.5,o=this.moteBounds.d*.5;for(let l=0;l<this.maxMotes;l++){const c=this.motes[l];c.phase+=e*c.speed,c.x+=Math.sin(c.phase)*e*.32,c.z+=Math.cos(c.phase*.85)*e*.32,c.y+=this.moteRiseSpeed*e,c.y>4.6&&(c.y=.25),c.x>a&&(c.x=-a),c.x<-a&&(c.x=a),c.z>o&&(c.z=-o),c.z<-o&&(c.z=o),this._dummy.position.set(c.x,c.y,c.z),this._dummy.rotation.set(c.phase,c.phase*.5,0),this._dummy.scale.setScalar(c.scale),this._dummy.updateMatrix(),this.moteMesh.setMatrixAt(l,this._dummy.matrix)}this.moteMesh.instanceMatrix.needsUpdate=!0}for(let a=0;a<this.smokeWisps.length;a++){const o=this.smokeWisps[a];if(o.active)if(o.life-=e,o.life<=0)o.active=!1,o.mesh.visible=!1;else{const l=1-o.life/o.maxLife;o.mesh.position.x+=o.vx*e,o.mesh.position.y+=o.vy*e,o.mesh.position.z+=o.vz*e,o.mesh.scale.setScalar(.65+l*1.9),o.mesh.material.opacity=(1-l)*.3}}let t=!1;for(let a=0;a<this.maxParticles;a++){const o=this.pData[a];if(!o.active)continue;if(t=!0,o.life-=e,o.life<=0){o.active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.particleMesh.setMatrixAt(a,this._dummy.matrix);continue}o.vy-=o.g*e,o.x+=o.vx*e,o.y=Math.max(.05,o.y+o.vy*e),o.z+=o.vz*e;const l=o.scale*Math.max(.15,o.life/o.maxLife);this._dummy.position.set(o.x,o.y,o.z),this._dummy.rotation.set(0,0,0),this._dummy.scale.setScalar(l),this._dummy.updateMatrix(),this.particleMesh.setMatrixAt(a,this._dummy.matrix)}t&&(this.particleMesh.instanceMatrix.needsUpdate=!0);let i=!1;for(let a=0;a<this.maxCasings;a++){const o=this.cData[a];if(o.active){if(i=!0,o.life-=e,o.life<=0){o.active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.casingMesh.setMatrixAt(a,this._dummy.matrix);continue}o.vy-=14*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.y<.03?(o.y=.03,o.vy=Math.abs(o.vy)*.35,o.vx*=.65,o.vz*=.65):(o.rx+=e*16,o.rz+=e*12),this._dummy.position.set(o.x,o.y,o.z),this._dummy.rotation.set(o.rx,0,o.rz),this._dummy.scale.setScalar(1),this._dummy.updateMatrix(),this.casingMesh.setMatrixAt(a,this._dummy.matrix)}}i&&(this.casingMesh.instanceMatrix.needsUpdate=!0);for(let a=0;a<this.tracers.length;a++){const o=this.tracers[a];o.active&&(o.life-=e,o.life<=0?(o.active=!1,o.mesh.visible=!1):o.mesh.material.opacity=o.life/o.maxLife*.92)}for(let a=0;a<this.shockwaves.length;a++){const o=this.shockwaves[a];if(o.active)if(o.life-=e,o.life<=0)o.active=!1,o.mesh.visible=!1;else{const l=1-o.life/o.maxLife;o.mesh.scale.setScalar(.6+l*o.targetScale),o.mesh.material.opacity=(1-l)*.85}}for(let a=0;a<this.warnings.length;a++){const o=this.warnings[a];if(o.active)if(o.life-=e,o.life<=0)o.active=!1,o.mesh.visible=!1;else{const l=1-o.life/o.maxLife;o.mesh.scale.setScalar(o.radius*(.25+l*.75)),o.mesh.material.opacity=.25+l*.65}}for(let a=0;a<this.bloodPools.length;a++){const o=this.bloodPools[a];if(!o.active||o.age>=.45)continue;o.age+=e;const l=Math.min(1,o.age/.45);o.mesh.scale.setScalar(.15+l*(o.targetScale-.15))}for(let a=0;a<this.slashes.length;a++){const o=this.slashes[a];if(o.active)if(o.life-=e,o.life<=0)o.active=!1,o.mesh.visible=!1;else{const l=1-o.life/o.maxLife;o.mesh.scale.setScalar(.85+l*.45),o.mesh.material.opacity=(1-l)*.9}}const n=Dt(),r=Ut();for(let a=0;a<this.floats.length;a++){const o=this.floats[a];if(o.active){if(o.life-=e,o.life<=0){o.active=!1,o.el.style.display="none";continue}if(o.pos.y+=e*1.45,this._proj.copy(o.pos).project(this.camera),this._proj.z>1)o.el.style.display="none";else{const l=(this._proj.x*.5+.5)*n,c=(-this._proj.y*.5+.5)*r;o.el.style.display="block",o.el.style.transform=`translate(-50%, -50%) translate(${l.toFixed(1)}px, ${c.toFixed(1)}px)`,o.el.style.opacity=Math.min(1,o.life/o.maxLife*1.6).toFixed(2)}}}}clear(){for(let e=0;e<this.maxParticles;e++)this.pData[e].active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.particleMesh.setMatrixAt(e,this._dummy.matrix);this.particleMesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<this.maxCasings;e++)this.cData[e].active=!1,this._dummy.position.set(0,-50,0),this._dummy.scale.setScalar(.001),this._dummy.updateMatrix(),this.casingMesh.setMatrixAt(e,this._dummy.matrix);this.casingMesh.instanceMatrix.needsUpdate=!0,this.tracers.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.shockwaves.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.warnings.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.bloodPools.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.craters.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.bulletHoles.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.smokeWisps.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.slashes.forEach(e=>{e.active=!1,e.mesh.visible=!1}),this.floats.forEach(e=>{e.active=!1,e.el.style.display="none"}),this.eliteBars.forEach(e=>{e.wrap.style.display="none"}),this.hideGrenadePreview(),this.muzzleSprite.visible=!1,this.flashLight.intensity=0}}class Rg{constructor(e,t){this.canvas=e,this.cb=t,this.keys=new Set,this.lookDeltaX=0,this.lookDeltaY=0,this.mouseNDCX=0,this.mouseNDCY=0,this.hasMouseAim=!1,this.manualFireHeld=!1,this.adsHeld=!1,this.adsToggle=!1,this.grenadeAiming=!1,this.sensitivity=1,this.hapticsEnabled=!0,this.enabled=!1,this.botOverride=null,this.joyTouchId=null,this.joyOriginX=0,this.joyOriginY=0,this.joyVecX=0,this.joyVecY=0,this.aimTouchId=null,this.aimLastX=0,this.aimLastY=0,this.fireTouchId=null,this.fireLastX=0,this.fireLastY=0,this._bindKeyboard(),this._bindMouse(),this._bindTouchUI()}setSensitivity(e){this.sensitivity=e}setHaptics(e){this.hapticsEnabled=!!e}setBotOverride(e){this.botOverride=e}vibrate(e){if(this.hapticsEnabled)try{typeof navigator<"u"&&navigator.vibrate&&navigator.vibrate(e)}catch{}}setEnabled(e){this.enabled=e,e||(this.keys.clear(),this.manualFireHeld=!1,this.adsHeld=!1,this.adsToggle=!1,this.grenadeAiming=!1,this.joyTouchId=null,this.aimTouchId=null,this.fireTouchId=null,this.joyVecX=0,this.joyVecY=0,this._resetJoystick(),this._syncAdsBtn())}_syncAdsBtn(){const e=document.getElementById("btn-ads");e&&e.classList.toggle("active",this.adsToggle||this.adsHeld)}_bindKeyboard(){window.addEventListener("keydown",e=>{if(!this.enabled)return;this.cb.onAnyInteract?.();const t=e.code;if(this.keys.add(t),t==="KeyR"&&this.cb.onReload?.(),(t==="KeyF"||t==="KeyV")&&this.cb.onKnife?.(),t==="KeyG"&&!e.repeat&&(this.grenadeAiming=!0),t==="KeyT"&&this.cb.onSentry?.(),t==="KeyH"&&this.cb.onMedkit?.(),(t==="Space"||t==="ShiftLeft")&&this.cb.onRoll?.(),(t==="KeyQ"||t==="KeyE")&&this.cb.onSwitchWeapon?.(t==="KeyE"?1:-1),t.startsWith("Digit")){const i=parseInt(t.replace("Digit",""),10)-1;i>=0&&i<6&&this.cb.onSelectWeaponIndex?.(i)}t==="Escape"&&this.cb.onPause?.()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code),e.code==="KeyG"&&this.grenadeAiming&&(this.grenadeAiming=!1,this.enabled&&this.cb.onGrenade?.())})}_bindMouse(){this.canvas.addEventListener("mousedown",e=>{this.enabled&&(this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),e.button===0?this.manualFireHeld=!0:e.button===2&&(this.adsHeld=!0,this._syncAdsBtn()))}),window.addEventListener("mouseup",e=>{e.button===0&&(this.manualFireHeld=!1),e.button===2&&(this.adsHeld=!1,this._syncAdsBtn())}),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.enabled&&(this.hasMouseAim=!0,this.mouseNDCX=li(e.clientX)/Math.max(1,Dt())*2-1,this.mouseNDCY=-($t(e.clientY)/Math.max(1,Ut()))*2+1)})}_bindTouchUI(){const e=document.getElementById("touch-joy-zone");this.joyEl=document.getElementById("touch-joystick"),this.joyKnob=document.getElementById("joy-knob");const t=document.getElementById("touch-aim-zone"),i=document.getElementById("btn-fire"),n=document.getElementById("btn-grenade"),r=46;if(e&&this.joyEl){e.addEventListener("touchstart",l=>{if(!this.enabled||(l.preventDefault(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),this.joyTouchId!==null))return;const c=l.changedTouches[0];this.joyTouchId=c.identifier,this.joyOriginX=Math.max(70,Math.min(Dt()*.38,li(c.clientX))),this.joyOriginY=Math.max(95,Math.min(Ut()-70,$t(c.clientY))),this.joyEl.style.left=`${this.joyOriginX-59}px`,this.joyEl.style.top=`${this.joyOriginY-59}px`,this.joyEl.style.bottom="auto",this.joyEl.classList.add("active"),this._updateJoy(li(c.clientX),$t(c.clientY),r)},{passive:!1}),e.addEventListener("touchmove",l=>{if(this.enabled){l.preventDefault();for(const c of l.changedTouches)c.identifier===this.joyTouchId&&this._updateJoy(li(c.clientX),$t(c.clientY),r)}},{passive:!1});const o=l=>{for(const c of l.changedTouches)c.identifier===this.joyTouchId&&(this.joyTouchId=null,this.joyVecX=0,this.joyVecY=0,this._resetJoystick())};e.addEventListener("touchend",o),e.addEventListener("touchcancel",o)}if(t){t.addEventListener("touchstart",l=>{if(this.enabled&&(l.preventDefault(),this.hasMouseAim=!1,this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),this.aimTouchId===null)){const c=l.changedTouches[0];this.aimTouchId=c.identifier,this.aimLastX=li(c.clientX),this.aimLastY=$t(c.clientY)}},{passive:!1}),t.addEventListener("touchmove",l=>{if(this.enabled){l.preventDefault();for(const c of l.changedTouches)if(c.identifier===this.aimTouchId){const h=li(c.clientX)-this.aimLastX,d=$t(c.clientY)-this.aimLastY;this.aimLastX=li(c.clientX),this.aimLastY=$t(c.clientY);const u=this.adsToggle||this.adsHeld?.65:1,f=.0056*this.sensitivity*u;this.lookDeltaX+=h*f,this.lookDeltaY+=d*f}}},{passive:!1});const o=l=>{for(const c of l.changedTouches)c.identifier===this.aimTouchId&&(this.aimTouchId=null)};t.addEventListener("touchend",o),t.addEventListener("touchcancel",o)}if(i){i.addEventListener("touchstart",l=>{if(!this.enabled)return;l.preventDefault(),l.stopPropagation(),this.hasMouseAim=!1,this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.();const c=l.changedTouches[0];this.fireTouchId=c.identifier,this.fireLastX=li(c.clientX),this.fireLastY=$t(c.clientY),this.manualFireHeld=!0,i.classList.add("firing")},{passive:!1}),i.addEventListener("touchmove",l=>{if(this.enabled){l.preventDefault(),l.stopPropagation();for(const c of l.changedTouches)if(c.identifier===this.fireTouchId){const h=li(c.clientX)-this.fireLastX,d=$t(c.clientY)-this.fireLastY;this.fireLastX=li(c.clientX),this.fireLastY=$t(c.clientY);const u=this.adsToggle||this.adsHeld?.65:1,f=.0052*this.sensitivity*u;this.lookDeltaX+=h*f,this.lookDeltaY+=d*f}}},{passive:!1});const o=l=>{for(const c of l.changedTouches)c.identifier===this.fireTouchId&&(this.fireTouchId=null,this.manualFireHeld=!1,i.classList.remove("firing"))};i.addEventListener("touchend",o),i.addEventListener("touchcancel",o),i.addEventListener("mousedown",l=>{l.stopPropagation(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),this.manualFireHeld=!0}),i.addEventListener("mouseup",()=>{this.manualFireHeld=!1}),i.addEventListener("mouseleave",()=>{this.manualFireHeld=!1})}if(n){const o=c=>{this.enabled&&(c.preventDefault(),c.stopPropagation(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),this.grenadeAiming=!0,n.classList.add("active"))},l=c=>{this.grenadeAiming&&(c.preventDefault(),c.stopPropagation(),this.grenadeAiming=!1,n.classList.remove("active"),this.enabled&&this.cb.onGrenade?.())};n.addEventListener("touchstart",o,{passive:!1}),n.addEventListener("touchend",l,{passive:!1}),n.addEventListener("touchcancel",()=>{this.grenadeAiming=!1,n.classList.remove("active")}),n.addEventListener("mousedown",o),n.addEventListener("mouseup",l)}const a=(o,l)=>{const c=document.getElementById(o);c&&(c.addEventListener("touchstart",h=>{h.preventDefault(),h.stopPropagation(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),l()},{passive:!1}),c.addEventListener("click",h=>{h.stopPropagation(),this.cb.onAudioUnlock?.(),this.cb.onAnyInteract?.(),l()}))};a("btn-reload",()=>this.cb.onReload?.()),a("btn-knife",()=>this.cb.onKnife?.()),a("btn-roll",()=>this.cb.onRoll?.()),a("btn-ads",()=>{this.adsToggle=!this.adsToggle,this._syncAdsBtn()}),a("btn-sentry",()=>this.cb.onSentry?.()),a("btn-medkit",()=>this.cb.onMedkit?.())}_updateJoy(e,t,i){let n=e-this.joyOriginX,r=t-this.joyOriginY;const a=Math.hypot(n,r);a>i&&(n=n/a*i,r=r/a*i),this.joyVecX=n/i,this.joyVecY=r/i,this.joyKnob&&(this.joyKnob.style.transform=`translate(${n.toFixed(1)}px, ${r.toFixed(1)}px)`)}_resetJoystick(){this.joyKnob&&(this.joyKnob.style.transform="translate(0px, 0px)"),this.joyEl&&(this.joyEl.classList.remove("active"),this.joyEl.style.left="",this.joyEl.style.top="",this.joyEl.style.bottom="")}sample(){if(this.botOverride)return{moveX:this.botOverride.moveX||0,moveZ:this.botOverride.moveZ||0,lookDeltaX:this.botOverride.lookDeltaX||0,lookDeltaY:0,hasMouseAim:!1,mouseNDCX:0,mouseNDCY:0,manualFire:!!this.botOverride.manualFire,isADS:!!this.botOverride.isADS,grenadeAiming:!!this.botOverride.grenadeAiming};let e=0,t=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1);let i=e+this.joyVecX,n=t+this.joyVecY;const r=Math.hypot(i,n);r>1&&(i/=r,n/=r);const a=this.lookDeltaX,o=this.lookDeltaY;return this.lookDeltaX=0,this.lookDeltaY=0,{moveX:i,moveZ:n,lookDeltaX:a,lookDeltaY:o,hasMouseAim:this.hasMouseAim,mouseNDCX:this.mouseNDCX,mouseNDCY:this.mouseNDCY,manualFire:this.manualFireHeld,isADS:this.adsHeld||this.adsToggle,grenadeAiming:this.grenadeAiming}}}class Jc{constructor(e,t,i,n=1){this.cellSize=n,this.halfW=e/2,this.halfD=t/2,this.cols=Math.ceil(e/n),this.rows=Math.ceil(t/n);const r=this.cols*this.rows;this.blocked=new Uint8Array(r),this.dist=new Int16Array(r),this.flowX=new Float32Array(r),this.flowZ=new Float32Array(r),this.queue=new Int32Array(r),this.lastTargetCell=-1,this._bakeObstacles(i)}rebake(e){this._bakeObstacles(e),this.lastTargetCell=-1}_bakeObstacles(e){for(let i=0;i<this.rows;i++){const n=-this.halfD+(i+.5)*this.cellSize;for(let r=0;r<this.cols;r++){const a=-this.halfW+(r+.5)*this.cellSize;let o=0;for(let l=0;l<e.length;l++){const c=e[l];if(!(c.type==="barrel"||c.active===!1)&&a>=c.minX-.42&&a<=c.maxX+.42&&n>=c.minZ-.42&&n<=c.maxZ+.42){o=1;break}}this.blocked[i*this.cols+r]=o}}}worldToCell(e,t){const i=Math.max(0,Math.min(this.cols-1,Math.floor((e+this.halfW)/this.cellSize)));return Math.max(0,Math.min(this.rows-1,Math.floor((t+this.halfD)/this.cellSize)))*this.cols+i}updateTarget(e,t){let i=this.worldToCell(e,t);if(i===this.lastTargetCell)return;if(this.blocked[i]){const l=i%this.cols,c=i/this.cols|0,h=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];for(const[d,u]of h){const f=l+d,g=c+u;if(f>=0&&f<this.cols&&g>=0&&g<this.rows){const v=g*this.cols+f;if(!this.blocked[v]){i=v;break}}}}this.lastTargetCell=i,this.dist.fill(-1);let n=0,r=0;this.dist[i]=0,this.queue[r++]=i;const a=this.cols,o=this.rows;for(;n<r;){const l=this.queue[n++],c=this.dist[l]+1,h=l%a,d=l/a|0;if(h>0){const u=l-1;!this.blocked[u]&&this.dist[u]===-1&&(this.dist[u]=c,this.queue[r++]=u)}if(h+1<a){const u=l+1;!this.blocked[u]&&this.dist[u]===-1&&(this.dist[u]=c,this.queue[r++]=u)}if(d>0){const u=l-a;!this.blocked[u]&&this.dist[u]===-1&&(this.dist[u]=c,this.queue[r++]=u)}if(d+1<o){const u=l+a;!this.blocked[u]&&this.dist[u]===-1&&(this.dist[u]=c,this.queue[r++]=u)}}for(let l=0;l<o;l++)for(let c=0;c<a;c++){const h=l*a+c,d=this.dist[h];if(d<=0){this.flowX[h]=0,this.flowZ[h]=0;continue}let u=d,f=0,g=0;for(let m=-1;m<=1;m++){const p=l+m;if(!(p<0||p>=o))for(let M=-1;M<=1;M++){if(M===0&&m===0)continue;const _=c+M;if(_<0||_>=a||M!==0&&m!==0&&(this.blocked[l*a+_]||this.blocked[p*a+c]))continue;const S=this.dist[p*a+_];S>=0&&S<u&&(u=S,f=M,g=m)}}const v=Math.hypot(f,g);v>0?(this.flowX[h]=f/v,this.flowZ[h]=g/v):(this.flowX[h]=0,this.flowZ[h]=0)}}getDirection(e,t,i){const n=this.worldToCell(e,t),r=this.flowX[n],a=this.flowZ[n];return r!==0||a!==0?(i.set(r,0,a),!0):!1}}class Pg{constructor(e){this.game=e,this.enabled=!1,this.resetStats()}resetStats(){this.simTime=0,this.frames=0,this.levelsCleared=0,this.bossesDefeated=0,this.objectivesCompleted=0,this.shopPurchases=0,this.perksDrafted=0,this.rollsPerformed=0,this.grenadesThrown=0,this.sentriesPlaced=0,this.medkitsUsed=0,this.deaths=0,this.stuckEvents=0,this.errors=[],this.warnings=[],this._lastCheckPos={x:0,z:0},this._stuckTimer=0,this._unstuckTimer=0,this._unstuckDir={x:1,z:0},this._strafeSign=1,this._strafeTimer=2,this._grenadeCooldown=2,this._sentryCooldown=3,this._shopDelay=0,this._perkDelay=0}setEnabled(e){this.enabled=!!e,!this.enabled&&this.game?.input&&this.game.input.setBotOverride(null)}logError(e){this.errors.length<200&&this.errors.push(`[t=${this.simTime.toFixed(2)}s L${this.game.levelConfig?.level||this.game.save.level}] ${e}`)}logWarning(e){this.warnings.length<200&&this.warnings.push(`[t=${this.simTime.toFixed(2)}s L${this.game.levelConfig?.level||this.game.save.level}] ${e}`)}update(e){if(!this.enabled)return;this.simTime+=e,this.frames++;const t=this.game;if(t.mode==="perk"){this._perkDelay+=e,this._perkDelay>=.05&&(this._perkDelay=0,this._handlePerkDraft());return}if(t.mode==="shop"){this._shopDelay+=e,this._shopDelay>=.05&&(this._shopDelay=0,this._handleShop());return}if(t.mode!=="playing"){t.input.setBotOverride(null);return}this._auditInvariants(e),this._ensureBestWeaponEquipped();const i=this._pickTarget();let n=0,r=0;this._strafeTimer-=e,this._strafeTimer<=0&&(this._strafeSign=-this._strafeSign,this._strafeTimer=1.6+Math.random()*1.4);const a=t.playerPos,o=t.arena?.extractionZone,l=t.arena?.supplyCrate;let c=null;if(t.playerHp<t.playerMaxHp*.75&&t.pickups.length>0){for(const m of t.pickups)if(m.type==="medkit"&&m.pos.distanceTo(a)<7){c=m.pos;break}}if(this._unstuckTimer>0)this._unstuckTimer-=e,n=this._unstuckDir.x,r=this._unstuckDir.z;else if(c){const m=c.x-a.x,p=c.z-a.z,M=Math.hypot(m,p)||1;n=m/M,r=p/M}else if(o&&o.progress<100){const m=o.pos.x-a.x,p=o.pos.z-a.z,M=Math.hypot(m,p);if(M>o.radius*.65)n=m/(M||1),r=p/(M||1);else if(i){const _=a.x-i.pos.x,S=a.z-i.pos.z,w=Math.hypot(_,S)||1;n=_/w*.6+m/(M||1)*.4,r=S/w*.6+p/(M||1)*.4}}else if(l&&l.alive&&i&&i.pos.distanceTo(l.pos)<5.5){const m=l.pos.x-a.x,p=l.pos.z-a.z,M=Math.hypot(m,p)||1;if(M>4.5)n=m/M,r=p/M;else{const _=-(p/M)*this._strafeSign,S=m/M*this._strafeSign;n=_*.85,r=S*.85}}else if(i){const m=i.pos.x-a.x,p=i.pos.z-a.z,M=Math.hypot(m,p)||1,_=m/M,S=p/M,w=-S*this._strafeSign,A=_*this._strafeSign,E=i.isBoss?8.5:i.typeId==="exploder"?7.5:6;if(M<E*.72?(n=-_*.8+w*.45,r=-S*.8+A*.45):M>E*1.45?(n=_*.75+w*.35,r=S*.75+A*.35):(n=w*.85,r=A*.85),t.arena){const R=t.arena.width*.38,N=t.arena.depth*.38;Math.abs(a.x)>R&&(n-=Math.sign(a.x)*.7),Math.abs(a.z)>N&&(r-=Math.sign(a.z)*.7)}}const h=Math.hypot(n,r);h>.01&&(n/=h,r/=h);let d=t.playerYaw,u=!1;if(i){const m=i.pos.x-a.x,p=i.pos.z-a.z,M=Math.hypot(m,p);d=Math.atan2(-m,-p);const _=t._v1.set(i.pos.x,i.isCrawler?.45:1.15,i.pos.z),S=t._hasLineOfSight(a.x,1.15,a.z,_.x,_.y,_.z,M);let w=d-t.playerYaw;for(;w>Math.PI;)w-=Math.PI*2;for(;w<-Math.PI;)w+=Math.PI*2;if(S&&Math.abs(w)<.22&&M<t.getWeaponStats(t.save.equippedWeapon).range&&(u=!0),M<2.2&&t.rollCooldown<=0&&t.rollTimer<=0&&(t.performRoll(),this.rollsPerformed++),M<1.9&&t.meleeCooldown<=0&&t.isReloading&&t.performKnife(),this._grenadeCooldown=Math.max(0,this._grenadeCooldown-e),this._grenadeCooldown<=0&&t.save.grenades>0&&M>4.5&&M<12){let A=0;for(const E of t.zombies)E.state==="alive"&&E.pos.distanceTo(i.pos)<4&&A++;(A>=3||i.isBoss)&&(t.playerYaw=d,t.throwGrenade(),this.grenadesThrown++,this._grenadeCooldown=5)}}this._sentryCooldown=Math.max(0,this._sentryCooldown-e),this._sentryCooldown<=0&&t.save.sentries>0&&t.zombies.some(m=>m.state==="alive")&&(t.placeSentry(),this.sentriesPlaced++,this._sentryCooldown=8),t.playerHp<t.playerMaxHp*.5&&t.save.medkits>0&&(t.useMedkit(),this.medkitsUsed++);let f=d-t.playerYaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;const g=e*11,v=Math.max(-g,Math.min(g,f));t.input.setBotOverride({moveX:n,moveZ:r,lookDeltaX:-v,lookDeltaY:0,manualFire:u,isADS:!!(i&&(i.isBoss||i.typeId==="brute")),grenadeAiming:!1,hasMouseAim:!1,mouseNDCX:0,mouseNDCY:0})}_ensureBestWeaponEquipped(){const e=this.game,t=["railgun","lmg","rifle","shotgun","smg","pistol"];for(const i of t){if(!e.save.unlockedWeapons.includes(i))continue;const n=e.ammoState[i];if(e.getWeaponDef(i).infiniteReserve||n&&(n.mag>0||n.reserve>0)){e.save.equippedWeapon!==i&&e.equipWeapon(i);return}}}_pickTarget(){const e=this.game,t=e.playerPos;let i=null,n=1/0,r=null,a=1/0;for(let o=0;o<e.zombies.length;o++){const l=e.zombies[o];if(l.state!=="alive")continue;const c=t.distanceTo(l.pos);if(c<a&&(a=c,r=l),e._hasLineOfSight(t.x,1.15,t.z,l.pos.x,l.isCrawler?.45:1.15,l.pos.z,c)){const d=c-(l.typeId==="exploder"&&c<9?2.5:0)-(l.isBoss?1.5:0);d<n&&(n=d,i=l)}}return i||r}_handlePerkDraft(){const e=this.game,i=(e._lastOfferedPerks||[])[0]?.id||"heavy_frame";e.selectPerk(i),this.perksDrafted++}_handleShop(){const e=this.game,t=e.save,i=["smg","shotgun","rifle","lmg","railgun"];for(const g of i)if(!t.unlockedWeapons.includes(g)){const v=It.weapons.find(p=>p.id===g),m=v?.price??v?.cost;if(v&&Number.isFinite(m)&&e.spendMoney(m)){t.unlockedWeapons.push(g);const p=e.getWeaponStats(g);e.ammoState[g]={mag:p.magSize,reserve:e.getReserveCapacity(v.reserveAmmo)},e.equipWeapon(g),this.shopPurchases++;break}}const n=t.equippedWeapon,r=It.weapons.find(g=>g.id===n),a=t.weaponUpgrades[n];if(r&&a){const g=r.firepowerCosts[a.firepower],v=r.handlingCosts[a.handling];g!==void 0&&e.spendMoney(g)?(a.firepower++,this.shopPurchases++):v!==void 0&&e.spendMoney(v)?(a.handling++,this.shopPurchases++):r.specialMod&&!a.mod&&e.spendMoney(r.specialMod.cost)&&(a.mod=!0,this.shopPurchases++)}const o=Tt.armorTiers[t.armorLevel+1];o&&e.spendMoney(o.price)&&(t.armorLevel++,e.playerMaxArmor=o.maxArmor,e.playerArmor=o.maxArmor,this.shopPurchases++);for(const g of Tt.characterUpgrades||[]){const v=t.characterUpgrades?.[g.id]||0,m=g.prices[v];if(m!==void 0&&e.spendMoney(m)){t.characterUpgrades[g.id]=v+1,e.playerMaxHp=e.getPlayerMaxHp(),this.shopPurchases++;break}}const l=(g,v)=>{const m=Tt.items.find(p=>p.id===g);m&&t[v]<Math.min(2,m.maxCarry)&&e.spendMoney(m.price)&&(t[v]++,this.shopPurchases++)};l("medkit","medkits"),l("grenade","grenades"),l("sentry","sentries");const h=Tt.items.find(g=>g.id==="armor_repair")?.price??Tt.armorRefillPrice??85;e.playerMaxArmor>0&&e.playerArmor<e.playerMaxArmor*.65&&e.spendMoney(h)&&(e.playerArmor=e.playerMaxArmor,this.shopPurchases++);const d=e.getWeaponStats(n),u=e.ammoState[n],f=Tt.items.find(g=>g.id==="ammo_pack");u&&!d.infiniteReserve&&u.reserve<d.magSize*2&&f&&e.spendMoney(f.price)&&(e.refillAllAmmo(),this.shopPurchases++),this._ensureBestWeaponEquipped(),e.deployNextFromShop()}_auditInvariants(e){const t=this.game,i=t.playerPos;if((!Number.isFinite(i.x)||!Number.isFinite(i.y)||!Number.isFinite(i.z))&&this.logError(`Player position became NaN/Infinity: (${i.x}, ${i.y}, ${i.z})`),(!Number.isFinite(t.playerHp)||t.playerHp<0||t.playerHp>t.playerMaxHp+.01)&&this.logError(`Invalid playerHp: ${t.playerHp} / ${t.playerMaxHp}`),(!Number.isFinite(t.playerArmor)||t.playerArmor<0||t.playerArmor>t.playerMaxArmor+.01)&&this.logError(`Invalid playerArmor: ${t.playerArmor} / ${t.playerMaxArmor}`),(!Number.isFinite(t.save.money)||t.save.money<0)&&this.logError(`Invalid money: ${t.save.money}`),(t.save.grenades<0||t.save.medkits<0||t.save.sentries<0)&&this.logError(`Negative consumable count: G=${t.save.grenades} M=${t.save.medkits} S=${t.save.sentries}`),t.arena){const r=t.arena.width/2+.5,a=t.arena.depth/2+.5;(Math.abs(i.x)>r||Math.abs(i.z)>a)&&this.logError(`Player out of arena bounds: (${i.x.toFixed(2)}, ${i.z.toFixed(2)}) vs (${r}, ${a})`)}for(let r=0;r<t.zombies.length;r++){const a=t.zombies[r];(!Number.isFinite(a.pos.x)||!Number.isFinite(a.pos.z)||!Number.isFinite(a.hp))&&this.logError(`Zombie ${a.typeId} has NaN state`)}const n=t.arena?.extractionZone&&t.arena.extractionZone.progress<100&&i.distanceTo(t.arena.extractionZone.pos)<=t.arena.extractionZone.radius;if(this._stuckTimer+=e,this._stuckTimer>=2.2){if(Math.hypot(i.x-this._lastCheckPos.x,i.z-this._lastCheckPos.z)<.25&&!n&&t.zombies.some(a=>a.state==="alive")){this.stuckEvents++,this._unstuckTimer=.85;const a=Math.random()*Math.PI*2;this._unstuckDir={x:Math.cos(a),z:Math.sin(a)}}this._lastCheckPos.x=i.x,this._lastCheckPos.z=i.z,this._stuckTimer=0}}}const ac={off:{coneAngle:0,pullRate:0,maxRange:0,autoFireTol:.042},low:{coneAngle:.075,pullRate:2.2,maxRange:14,autoFireTol:.055},medium:{coneAngle:.115,pullRate:3.6,maxRange:17,autoFireTol:.075},high:{coneAngle:.165,pullRate:5.2,maxRange:20,autoFireTol:.095}};class Lg{constructor(e,t,i={}){this.canvas=e,this.ui=t,this.headless=!!i.headless,this.save=rt.load(),this.audio=new _g,this.audio.setVolume(this.save.settings.volume),this.renderer=new H0({canvas:e,antialias:this.save.settings.graphicsQuality!=="low",powerPreference:"high-performance"}),this.renderer.setSize(Dt(),Ut()),this.renderer.outputColorSpace=Zt,this.renderer.toneMapping=fc,this.renderer.toneMappingExposure=1.12,this.scene=new V0,this.camera=new Kt(46,Dt()/Ut(),.4,120),this.cameraRig=new xo(this.camera);const n=document.getElementById("damage-numbers-layer"),r=document.getElementById("elite-hp-layer");this.vfx=new Cg(this.scene,this.camera,n,r),this.raycaster=new fg,this.aimPlane=new Ki(new U(0,1,0),-1.15),this._v1=new U,this._v2=new U,this._v3=new U,this._v4=new U,this._flowDir=new U,this._normalMat=new Ye,this._aimPoint=new U(0,1.15,0),this._aimScreenX=Dt()*.5,this._aimScreenY=Ut()*.45,this._aimDist=10;const a=new _t(.008,.008,1,4);a.rotateX(Math.PI/2),this.laserMat=new Ne({color:2282478,transparent:!0,opacity:.42,blending:Ti}),this.laserBeam=new G(a,this.laserMat),this.laserBeam.visible=!1,this.laserDot=new G(new mt(.055,6,6),new Ne({color:6809849})),this.laserDot.visible=!1,this.scene.add(this.laserBeam,this.laserDot),this.flashlight=new hg(14678271,0,26,Math.PI*.25,.45,1.4),this.flashlightTarget=new gt,this.scene.add(this.flashlight,this.flashlightTarget),this.flashlight.target=this.flashlightTarget,this.baseDpr=1,this.autoScaleFactor=1,this.frameTimeAccum=0,this.frameSamples=0,this.currentFps=60,this.lastRenderTime=performance.now(),this.applyGraphicsQuality(this.save.settings.graphicsQuality),this.mode="title",this.gameMode="campaign",this.endlessWave=1,this.endlessScore=0,this.arena=null,this._arenaToken=0,this.pathfinder=null,this.previewGroup=null,this.previewRig=null,this.previewCameraMode="title",this.waveStartMoney=ii(this.save.money,150),this.playerPos=new U(0,0,4),this.playerVelX=0,this.playerVelZ=0,this.spineTwist=0,this.scuffCooldown=0,this.playerYaw=0,this.playerPitch=0,this.playerRadius=.44,this.playerWalkPhase=0,this.playerRig=null,this.playerHp=this.save.hp||100,this.playerMaxHp=this.getPlayerMaxHp(),this.playerArmor=this.save.armor||0,this.playerMaxArmor=this.getArmorMax(this.save.armorLevel),this.rollTimer=0,this.rollDuration=.36,this.rollCooldown=0,this.rollDir=new U,this.invulnTimer=0,this.ammoState={},this.fireCooldown=0,this.isReloading=!1,this.reloadTimer=0,this.reloadDuration=1.2,this.recoilAmount=0,this.lmgHeat=0,this.swapTimer=0,this.swapDuration=.24,this.pumpTimer=0,this.pumpDuration=.34,this.meleeCooldown=0,this.meleeTimer=0,this.meleeDuration=.28,this.crosshairSpread=0,this.autoFireDwell=0,this.aimTargetZombie=null,this.aimTargetBarrel=null,this.hitStopTimer=0,this.slowMoTimer=0,this.comboCount=0,this.comboTimer=0,this.zombies=[],this.sentries=[],this.grenades=[],this.projectiles=[],this.pickups=[],this.pendingBossEffects=[],this.pendingBarrelExplosions=[],this.levelConfig=null,this.zombiesToSpawn=[],this.spawnTimer=0,this.killsThisLevel=0,this.totalLevelZombies=0,this.bossEntity=null,this.levelClearTimer=0,this.pendingClearBonus=0,this._lastOfferedPerks=[],this.input=new Rg(e,{onAudioUnlock:()=>this.audio.unlock(),onAnyInteract:()=>this.cameraRig.skipFlyIn(),onReload:()=>this.startReload(),onKnife:()=>this.performKnife(),onRoll:()=>this.performRoll(),onGrenade:()=>this.throwGrenade(),onSentry:()=>this.placeSentry(),onMedkit:()=>this.useMedkit(),onSwitchWeapon:o=>this.cycleWeapon(o),onSelectWeaponIndex:o=>this.selectWeaponByIndex(o),onPause:()=>{this.mode==="playing"?this.pauseGame():this.mode==="paused"&&this.resumeGame()}}),this.input.setSensitivity(this.save.settings.sensitivity),this.input.setHaptics(this.save.settings.haptics),this.bot=new Pg(this),this._initAmmoState(),this._buildTitlePreview(),window.addEventListener("resize",()=>this._onResize()),this.lastTime=performance.now(),this.headless||this._loop(this.lastTime)}togglePlaytestBot(e=null){const t=e!==null?!!e:!this.bot.enabled;this.bot.setEnabled(t),this.ui.updateBotBadge?.(t),t&&this.mode==="title"&&this.startLevel(this.save.level)}stepSimulation(e=1/60){this.bot.enabled&&this.bot.update(e),this.mode==="playing"&&this._updatePlaying(e,e)}getPerkCount(e){return this.save.perks?.[e]||0}getCharacterUpgradeLevel(e){return this.save.characterUpgrades?.[e]||0}addMoney(e){const t=Number(e);return!Number.isFinite(t)||t<=0?this.save.money:(this.save.money=ii(this.save.money,0)+Math.floor(t),this.save.money)}spendMoney(e){const t=Number(e);if(!Number.isFinite(t)||t<0)return!1;const i=ii(this.save.money,0);return i<t?!1:(this.save.money=Math.max(0,Math.floor(i-t)),!0)}getPlayerMaxHp(){return 100+this.getPerkCount("heavy_frame")*25+this.getCharacterUpgradeLevel("vitality")*20}getReserveCapacity(e){const t=this.getCharacterUpgradeLevel("tactical_rig");return Math.round(e*(1+t*.2))}getWeaponDef(e){return It.weapons.find(t=>t.id===e)||It.weapons[0]}getWeaponStats(e){const t=this.getWeaponDef(e),i=this.save.weaponUpgrades[e]||{firepower:0,handling:0,mod:!1},n=It.upgradeMultipliers,r=this.getPerkCount("quick_hands"),a=i.mod?t.specialMod?.effect:null;let o=Math.round(t.damage*(1+i.firepower*n.damagePerFirepower)),l=Math.round(t.magSize*(1+i.handling*n.magPerHandling)),c=t.fireRate,h=t.headshotMultiplier,d=Math.max(.002,t.spread*(1-i.handling*n.spreadReductionPerHandling));const u=this.getCharacterUpgradeLevel("tactical_rig");let f=Math.max(.22,t.reloadTime*(1-i.handling*n.reloadReductionPerHandling)*Math.pow(.78,r)*Math.pow(.9,u));return a==="hollow_point"&&(h+=.9),a==="extended_drum"&&(l+=18,c*=1.2),a==="incendiary_drum"&&(l+=30),{...t,firepowerLevel:i.firepower,handlingLevel:i.handling,hasMod:!!i.mod,modEffect:a,damage:o,magSize:l,fireRate:c,headshotMultiplier:h,spread:d,reloadTime:f}}getArmorMax(e){return(Tt.armorTiers[e]||Tt.armorTiers[0]).maxArmor}_initAmmoState(){for(const e of It.weapons){const t=this.getWeaponStats(e.id);this.ammoState[e.id]={mag:t.magSize,reserve:this.getReserveCapacity(e.reserveAmmo)}}}refillAllAmmo(){for(const e of It.weapons){const t=this.getWeaponStats(e.id);this.ammoState[e.id]={mag:t.magSize,reserve:this.getReserveCapacity(e.reserveAmmo)}}}applyGraphicsQuality(e){this.save.settings.graphicsQuality=e;const t=window.devicePixelRatio||1;this.baseDpr=e==="low"?1:Math.min(e==="medium"?1.4:1.85,t),this.baseDpr=Math.min(1.5,this.baseDpr),this.autoScaleFactor=1,this.renderer.setPixelRatio(this.baseDpr),this.renderer.shadowMap.enabled=e!=="low",this.renderer.shadowMap.type=e==="high"?dc:Hh,this.vfx.setQuality(e),this.vfx.setDynamicScale(1)}_onResize(){this.camera.aspect=Dt()/Ut(),this.camera.updateProjectionMatrix(),this.renderer.setSize(Dt(),Ut()),this.previewGroup&&this._applyPreviewCameraFraming(this.previewCameraMode)}_buildTitlePreview(e="title"){this._clearWorld(),this.audio.stopAmbient(),this.scene.background=new $e("#0c1722"),this.scene.fog=new Nr("#0c1722",7,24),this.flashlight.intensity=0,this.laserBeam.visible=!1,this.laserDot.visible=!1,this.previewGroup=new it;const t=new Oo("#9ad8eb","#182534",1.45),i=new ss("#f4fbff",2.1);i.position.set(2.8,5.2,4.6);const n=new ss("#38bdf8",.95);n.position.set(-3.2,2.8,2.4);const r=new ns("#2dd4bf",4.2,14);r.position.set(-1.8,2.6,-2.4);const a=new ns("#e0f2fe",2.2,10);a.position.set(0,3.8,.8);const o=new G(new pt(18,18),new Se({map:je.getTexture("concourse_tile",4,4),roughness:.72,metalness:.25}));o.rotation.x=-Math.PI/2,o.position.y=-.24;const l=new G(new _t(1.45,1.7,.24,24),new Se({color:1912123,roughness:.45,metalness:.68}));l.position.y=-.12;const c=new G(new Hi(1.46,.032,8,36),new Ne({color:3003583}));c.rotation.x=Math.PI/2,c.position.y=.005;const h=new G(new pt(14,5.4),new Se({map:je.getTexture("sci_wall_teal",3,1),roughness:.68,metalness:.3}));h.position.set(0,2.4,-3.6);const d=new G(new Me(7.2,.1,.08),new Ne({color:3718648}));d.position.set(0,3.2,-3.52);const u=new G(new pt(2.2,1.05),new Ne({map:je.getTexture("wall_terminal",1,1)}));u.position.set(-2.3,1.75,-3.52);const f=this.save.equippedWeapon||"pistol";this.previewRig=zi.createSurvivor(this.save.customization,ci),this.previewRig.setWeapon(f,this.save.weaponUpgrades[f],this.save.customization.gunSkin),this.previewGroup.add(t,i,n,r,a,o,l,c,h,d,u,this.previewRig.root),this.scene.add(this.previewGroup),this.setPreviewCameraMode(e)}setPreviewCameraMode(e="title"){this.previewCameraMode=e,this.previewGroup&&this._applyPreviewCameraFraming(e)}_applyPreviewCameraFraming(e){const i=Dt()/Math.max(1,Ut())<1;e==="customize"||e==="shop"?i?(this.camera.fov=48,this.camera.updateProjectionMatrix(),this.camera.position.set(.35,1.55,4.35),this.camera.lookAt(0,.32,0)):(this.camera.fov=48,this.camera.updateProjectionMatrix(),this.camera.position.set(1.35,1.65,3.65),this.camera.lookAt(.92,1.02,0)):(this.camera.fov=50,this.camera.updateProjectionMatrix(),i?(this.camera.position.set(.4,1.75,4.1),this.camera.lookAt(0,.65,0)):(this.camera.position.set(.75,1.78,3.55),this.camera.lookAt(.25,1.02,0)))}refreshPreviewSurvivor(e=null){if(this.previewGroup&&this.previewRig){const t=this.previewRig.root.rotation.y,i=e||this.save.equippedWeapon||"pistol";this.previewGroup.remove(this.previewRig.root),this.previewRig=zi.createSurvivor(this.save.customization,ci),this.previewRig.setWeapon(i,this.save.weaponUpgrades[i],this.save.customization.gunSkin),this.previewRig.root.rotation.y=t,this.previewGroup.add(this.previewRig.root)}}previewWeapon(e){this.previewRig&&this.previewRig.setWeapon(e,this.save.weaponUpgrades[e],this.save.customization.gunSkin)}_clearWorld(){this._arenaToken++,this.previewGroup&&(this.scene.remove(this.previewGroup),this.previewGroup=null,this.previewRig=null),this.arena&&(this.arena.dispose(),this.arena=null),this.playerRig&&(this.scene.remove(this.playerRig.root),this.playerRig=null),this.zombies.forEach(e=>this.scene.remove(e.rig.root)),this.zombies=[],this.sentries.forEach(e=>this.scene.remove(e.model.root)),this.sentries=[],this.grenades.forEach(e=>this.scene.remove(e.mesh)),this.grenades=[],this.projectiles.forEach(e=>this.scene.remove(e.mesh)),this.projectiles=[],this.pickups.forEach(e=>this.scene.remove(e.mesh)),this.pickups=[],this.pendingBossEffects=[],this.pendingBarrelExplosions=[],this.vfx.clear()}startEndless(){this.gameMode="endless",this.endlessWave=1,this.endlessScore=0,this.playerMaxHp=this.getPlayerMaxHp(),this.playerHp=this.playerMaxHp,this.playerMaxArmor=this.getArmorMax(this.save.armorLevel),this.playerArmor=this.playerMaxArmor,this.refillAllAmmo(),this._startWaveInternal(1)}startLevel(e=this.save.level){this.gameMode="campaign",this.save.level=Math.max(1,Math.min(xt.totalLevels,e)),this._startWaveInternal(this.save.level)}_startWaveInternal(e){this.audio.unlock(),this.audio.startAmbient(),this.audio.setBossMusic(!1),this._clearWorld(),this.save.money=ii(this.save.money,0),this.waveStartMoney=this.save.money,this.playerMaxHp=this.getPlayerMaxHp(),this.playerMaxArmor=this.getArmorMax(this.save.armorLevel),this.mode==="gameover"||this.playerHp<=0?(this.playerHp=this.playerMaxHp,this.playerArmor=this.playerMaxArmor,this.refillAllAmmo()):this.playerHp=Math.max(Math.round(this.playerMaxHp*.45),Math.min(this.playerMaxHp,this.playerHp));const t=this.getPerkCount("demolitionist");t>0&&(this.save.grenades=Math.min(6+t,this.save.grenades+t));const i=this._pickModifier(e),n=Math.floor((e-1)/xt.arenaCycleEvery)%ic.arenas.length,r=ic.arenas[n];this.arena=jc.build(this.scene,r,this.save.settings.graphicsQuality,{modifier:i,levelSeed:e}),this.pathfinder=new Jc(this.arena.width,this.arena.depth,this.arena.colliders,1),this.vfx.setArenaAtmosphere(r.id,this.arena.width,this.arena.depth),this.cameraRig.setArenaBounds(this.arena.width,this.arena.depth),this.flashlight.intensity=i==="blackout"?7:this.save.settings.graphicsQuality==="low"?0:1.5;const a=this.save.equippedWeapon;this.playerRig=zi.createSurvivor(this.save.customization,ci),this.playerRig.setWeapon(a,this.save.weaponUpgrades[a],this.save.customization.gunSkin),this.playerPos.set(0,0,Math.min(5.2,this.arena.depth*.22)),this._resolveCircleColliders(this.playerPos,this.playerRadius),this.playerVelX=0,this.playerVelZ=0,this.spineTwist=0,this.playerYaw=0,this.playerPitch=0,this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,this.scene.add(this.playerRig.root),this.headless?this.cameraRig.snapTo(this.playerPos,this.playerYaw,this.playerPitch):this.cameraRig.startFlyIn(this.playerPos,this.playerYaw,this.playerPitch);const o=this.getWeaponStats(a);this.ammoState[o.id]||(this.ammoState[o.id]={mag:o.magSize,reserve:o.reserveAmmo}),this.isReloading=!1,this.reloadTimer=0,this.fireCooldown=0,this.swapTimer=0,this.pumpTimer=0,this.meleeTimer=0,this.rollTimer=0,this.rollCooldown=0,this.invulnTimer=0,this.autoFireDwell=0,this.lmgHeat=0,this.comboCount=0,this.comboTimer=0,this.slowMoTimer=0,this.hitStopTimer=0,this._prepareWave(e,r,i),this.mode="playing",this.input.setEnabled(!0);const l=this.gameMode==="endless"?`ENDLESS W${e}`:`${r.sectorCode||"S1"} • LVL ${e}/100`;this.ui.showHUD(l,r.name,this.levelConfig.title,i?xt.modifiers[i]:null),this.ui.renderWeaponBar(this.save.unlockedWeapons,a),this.ui.updateHUD(this.getHUDState()),rt.save(this.save)}_pickModifier(e){const t=this.gameMode==="campaign"?xt.specialMilestones[String(e)]:null;if(t?.modifier)return t.modifier;if(e%xt.bossEveryLevels===0||e<=2)return null;const i=[null,null,"hold_zone",null,"runner_rush",null,"blackout",null,"exploder_frenzy","defend_crate"];return i[e%i.length]}_prepareWave(e,t,i){const n=this.gameMode==="campaign"?xt.specialMilestones[String(e)]:null,r=n?.zombies?n.zombies:Math.round(xt.baseZombieCount+e*xt.zombiesPerLevel*(i==="runner_rush"?1.25:1)),a=[];for(let c=0;c<r;c++)i==="runner_rush"&&Math.random()<.72?a.push("runner"):i==="exploder_frenzy"&&Math.random()<.45?a.push("exploder"):a.push(this._pickZombieType(e));const o=e%xt.bossEveryLevels===0||n&&n.bossIndex!==void 0;if(o){const c=n?.bossIndex!==void 0?n.bossIndex:(Math.floor(e/xt.bossEveryLevels)-1)%fn.bosses.length;a.push({boss:fn.bosses[c]}),n?.extraBosses&&a.push({boss:fn.bosses[(c+3)%fn.bosses.length]})}this.zombiesToSpawn=a,this.totalLevelZombies=a.length,this.killsThisLevel=0,this.bossEntity=null,this.spawnTimer=.5,this.levelClearTimer=0;const l=i?xt.modifiers[i]:null;this.levelConfig={level:e,sectorCode:t.sectorCode||"T-03",arenaName:t.name,modifier:i,title:n?.title||(o?"BOSS ENCOUNTER":l?l.label:t.subtitle),isBossLevel:o,maxSimultaneous:Math.min(xt.maxSimultaneousCap,xt.maxSimultaneousBase+Math.floor(e*.22)),spawnInterval:n?.spawnInterval||Math.max(.5,1.5-e*.012)}}_pickZombieType(e){const t=xt.unlockLevels,i=Math.random();return e>=t.exploder&&i<.14?"exploder":e>=t.brute&&i<.28?"brute":e>=t.spitter&&i<.44?"spitter":e>=t.runner&&i<.68?"runner":"walker"}_spawnNextZombie(e=null,t=null){if(!this.arena||!this.levelConfig)return;let i=e;if(!i){if(this.zombiesToSpawn.length===0)return;i=this.zombiesToSpawn.shift()}const n=typeof i=="object"&&i.boss,r=n?i.boss:null,a=n?r.baseType:i,o=fn.types[a]||fn.types.walker,l=this.levelConfig.level,c=1+(l-1)*xt.hpScalePerLevel,h=Math.min(xt.maxSpeedMultiplier,1+(l-1)*xt.speedScalePerLevel),d=Math.min(2.4,1+(l-1)*xt.damageScalePerLevel),u=Math.round((r?o.hp*r.hpMultiplier:o.hp)*c),f=(r?r.speed:o.speed)*h,g=Math.round((r?r.damage:o.damage)*d),v=Math.round((r?r.reward:o.reward)*(1+(l-1)*.012)),m=(o.radius||.45)*(r?1.35:1),p=fn.arenaCostumes?.[this.arena.id],M=p&&!r&&(a==="walker"||a==="runner")?p[Math.floor(Math.random()*p.length)]:null;let _;if(t)_=t.clone();else{const E=[...this.arena.spawnPoints].sort((N,x)=>x.distanceToSquared(this.playerPos)-N.distanceToSquared(this.playerPos));_=E[Math.floor(Math.random()*Math.min(4,E.length))].clone(),_.x+=(Math.random()-.5)*1.4,_.z+=(Math.random()-.5)*1.4}this._resolveCircleColliders(_,m);const S=zi.createZombie(a,o,r,M);S.root.position.copy(_),this.scene.add(S.root);const w={id:Math.random().toString(36).slice(2),typeId:a,isBoss:!!r,isElite:!!(o.isElite||r),isCrawler:!1,name:r?r.name:o.name,rig:S,pos:_,posY:0,velY:0,airborne:!1,wallSlammed:!1,knockVel:new U,yaw:0,headLookYaw:0,hp:u,maxHp:u,speed:f,damage:g,attackRange:r?2.2:o.attackRange,attackCooldown:o.attackCooldown,attackTimer:.4,attackAnim:0,reward:v,radius:m,mass:(o.mass||1)*(r?2.5:1),ranged:!!(r?.ranged||o.ranged),projectileSpeed:o.projectileSpeed||13.5,explodesOnDeath:!!(r?.explodesOnDeath||o.explodesOnDeath),blastRadius:r?.blastRadius||o.blastRadius||4.8,blastDamage:r?.blastDamage||o.blastDamage||32,specialAttack:r?.specialAttack||null,specialCooldown:r?.specialCooldown||5.5,specialTimer:3,enrageHpPct:r?.enrageHpPct||0,enraged:!1,telegraphTimer:0,pendingAction:null,state:"alive",animPhase:Math.random()*Math.PI*2,flinchTimer:0,flinchTwist:1,headSnapTimer:0,hitFlashTimer:0,cryoTimer:0,burnTimer:0,burnTick:0,deathTime:0,deathCause:"chest",deathFallDir:1,deathRoll:0};S.root.traverse(A=>{A.isMesh&&(A.userData.zombie=w)}),this.zombies.push(w),w.isBoss&&(this.bossEntity=w,this.audio.setBossMusic(!0),this.ui.showBossBar(w.name,w.hp,w.maxHp))}cycleWeapon(e=1){if(this.mode!=="playing")return;const t=this.save.unlockedWeapons;if(t.length<=1)return;const i=t.indexOf(this.save.equippedWeapon);this.equipWeapon(t[(i+e+t.length)%t.length])}selectWeaponByIndex(e){if(this.mode!=="playing")return;const t=It.weapons[e];t&&this.save.unlockedWeapons.includes(t.id)&&this.equipWeapon(t.id)}equipWeapon(e){if(!this.save.unlockedWeapons.includes(e))return;this.save.equippedWeapon=e,this.isReloading=!1,this.reloadTimer=0,this.lmgHeat=0,this.swapTimer=this.swapDuration,this.pumpTimer=0;const t=this.save.weaponUpgrades[e];this.playerRig&&this.playerRig.setWeapon(e,t,this.save.customization.gunSkin),this.previewRig&&this.previewRig.setWeapon(e,t,this.save.customization.gunSkin),this.ui.renderWeaponBar(this.save.unlockedWeapons,e),this.ui.updateHUD(this.getHUDState())}startReload(){if(this.mode!=="playing"||this.isReloading)return;const e=this.getWeaponStats(this.save.equippedWeapon),t=this.ammoState[e.id];!t||t.mag>=e.magSize||!e.infiniteReserve&&t.reserve<=0||(this.isReloading=!0,this.reloadDuration=e.reloadTime,this.reloadTimer=e.reloadTime,this.audio.playReload())}_finishReloadStep(){const e=this.getWeaponStats(this.save.equippedWeapon),t=this.ammoState[e.id];if(!t){this.isReloading=!1;return}if(e.shellByShellReload){t.mag<e.magSize&&(e.infiniteReserve||t.reserve>0)&&(t.mag++,e.infiniteReserve||t.reserve--,this.audio.playReload()),t.mag<e.magSize&&(e.infiniteReserve||t.reserve>0)?this.reloadTimer=e.reloadTime:this.isReloading=!1;return}const i=e.magSize-t.mag;if(e.infiniteReserve)t.mag=e.magSize;else{const n=Math.min(i,t.reserve);t.mag+=n,t.reserve-=n}this.isReloading=!1}performRoll(){if(this.mode!=="playing"||this.rollTimer>0||this.rollCooldown>0)return;const e=this.getPerkCount("quick_hands");this.rollTimer=this.rollDuration,this.invulnTimer=.34;const t=this.getCharacterUpgradeLevel("agility");this.rollCooldown=Math.max(.62,1.8*Math.pow(.8,e)*Math.pow(.88,t));const i=this.input.sample();let n=i.moveX,r=i.moveZ;Math.hypot(n,r)<.1&&(n=-Math.sin(this.playerYaw),r=-Math.cos(this.playerYaw)),this.rollDir.set(n,0,r).normalize(),this.audio.playDodge(),this.input.vibrate(18),this.vfx.spawnDustPuff(this.playerPos)}performKnife(){if(this.mode!=="playing"||this.meleeCooldown>0||this.rollTimer>0)return;const e=It.melee;this.meleeCooldown=e.cooldown,this.meleeTimer=this.meleeDuration,this.audio.playKnife(),this.input.vibrate(14),this.vfx.spawnKnifeSlash(this.playerPos,this.playerYaw);const t=this._v1.set(-Math.sin(this.playerYaw),0,-Math.cos(this.playerYaw)),i=Math.cos(e.arcDegrees/2*Math.PI/180);for(const n of this.zombies){if(n.state!=="alive")continue;this._v2.subVectors(n.pos,this.playerPos).setY(0);const r=this._v2.length();if(r<=e.range+n.radius){const a=this._v2.clone().normalize();(a.dot(t)>=i||r<1.35)&&this._damageZombie(n,e.damage,!1,!1,a,e.knockback,n.pos.clone().setY(1.2),!0,"chest")}}}_getGrenadeLaunchParams(){const e=It.grenade,t=new U(-Math.sin(this.playerYaw),0,-Math.cos(this.playerYaw)),i=this.playerPos.clone().add(new U(0,1.45,0)).addScaledVector(t,.6),n=new U(t.x*e.throwSpeed,e.throwUpward,t.z*e.throwSpeed);return{startPos:i,vel:n,cfg:e}}throwGrenade(){if(this.vfx.hideGrenadePreview(),this.mode!=="playing"||this.save.grenades<=0)return;this.save.grenades--;const{startPos:e,vel:t,cfg:i}=this._getGrenadeLaunchParams(),n=new G(new mt(.14,8,6),new Se({color:3560212,roughness:.5,metalness:.5,emissive:15680580,emissiveIntensity:.45}));n.position.copy(e),this.scene.add(n),this.grenades.push({mesh:n,pos:e,vel:t,fuse:i.fuseTime}),this.ui.updateHUD(this.getHUDState())}placeSentry(){if(this.mode!=="playing"||this.save.sentries<=0)return;this.save.sentries--;const e=new U(-Math.sin(this.playerYaw),0,-Math.cos(this.playerYaw)),t=this.playerPos.clone().addScaledVector(e,2);t.y=0,this._resolveCircleColliders(t,.5);const i=zi.createSentryModel();i.root.position.copy(t),i.turretHead.rotation.y=this.playerYaw,this.scene.add(i.root);const n=this.getPerkCount("sentry_overclock");this.sentries.push({model:i,pos:t,yaw:this.playerYaw,ammo:Math.round(Tt.sentryStats.ammo*(1+n*.4)),fireRate:Tt.sentryStats.fireRate*(1+n*.35),lifetime:Tt.sentryStats.lifetime,cooldown:0}),this.audio.playPickup(),this.ui.updateHUD(this.getHUDState())}useMedkit(){if(this.mode!=="playing"||this.save.medkits<=0||this.playerHp>=this.playerMaxHp)return;const e=Tt.items.find(i=>i.id==="medkit");this.save.medkits--;const t=e?.healAmount||60;this.playerHp=Math.min(this.playerMaxHp,this.playerHp+t),this.audio.playPickup(),this.vfx.spawnDamageNumber(this.playerPos.clone().setY(2.1),t,!1,`+${t} HP`),this.ui.updateHUD(this.getHUDState())}_destroyCrate(e){if(!e||e.destroyed)return;e.destroyed=!0,e.collider.active=!1,e.mesh.visible=!1,e.shadowMesh&&(e.shadowMesh.visible=!1);const t=this.arena.bulletBlockers.indexOf(e.mesh);t!==-1&&this.arena.bulletBlockers.splice(t,1),this.vfx.spawnWoodSplinters(e.pos),this.audio.playHit(!1),this.cameraRig.addShake(.18),this.pathfinder&&this.pathfinder.rebake(this.arena.colliders)}_hasLineOfSight(e,t,i,n,r,a,o){if(!this.arena||o<.3)return!0;const l=n-e,c=r-t,h=a-i,d=Math.hypot(l,c,h)||1;return this.raycaster.set(this._v3.set(e,t,i),this._v4.set(l/d,c/d,h/d)),this.raycaster.near=.25,this.raycaster.far=Math.max(.3,d-.35),this.raycaster.intersectObjects(this.arena.bulletBlockers,!1).length===0}_evaluateCrosshairAndAim(e,t,i){const n=this.playerPos.x,r=1.15,a=this.playerPos.z,o=Math.min(i.range,36);if(t.hasMouseAim){this.raycaster.setFromCamera(new ve(t.mouseNDCX,t.mouseNDCY),this.camera);const N=this._v1;if(this.raycaster.ray.intersectPlane(this.aimPlane,N)){const x=N.x-n,b=N.z-a,P=Math.hypot(x,b);P>.35&&(this.playerYaw=Math.atan2(-x,-b),this._aimDist=Math.min(o,Math.max(1.8,P)))}}else this._aimDist=Math.min(o,11.5);const l=this.save.settings.aimAssistStrength||"low",c=ac[l]||ac.low;if(c.coneAngle>0&&c.pullRate>0){const N=Math.min(c.maxRange,i.range);let x=null,b=c.coneAngle;for(let P=0;P<this.zombies.length;P++){const k=this.zombies[P];if(k.state!=="alive")continue;const C=k.pos.x-n,B=k.pos.z-a,L=Math.hypot(C,B);if(L<.4||L>N)continue;let O=Math.atan2(-C,-B)-this.playerYaw;for(;O>Math.PI;)O-=Math.PI*2;for(;O<-Math.PI;)O+=Math.PI*2;const z=Math.abs(O);if(z<b){const $=(k.isCrawler?.45:1.15)*k.rig.root.scale.y;this._hasLineOfSight(n,r,a,k.pos.x,$,k.pos.z,L)&&(b=z,x={z:k,diff:O})}}x&&(this.playerYaw+=x.diff*Math.min(1,e*c.pullRate))}const h=-Math.sin(this.playerYaw),d=-Math.cos(this.playerYaw),u=this._v1.set(n,r,a),f=this._v2.set(h,0,d);this.raycaster.set(u,f),this.raycaster.near=.25,this.raycaster.far=o;const g=this.raycaster.intersectObjects(this.arena.bulletBlockers,!1),v=g.length>0?g[0].distance:o,m=[];for(let N=0;N<this.zombies.length;N++)this.zombies[N].state==="alive"&&m.push(this.zombies[N].rig.root);const p=this.arena.barrels.filter(N=>!N.exploded).map(N=>N.hitMesh),M=this.raycaster.intersectObjects(m,!0),_=this.raycaster.intersectObjects(p,!1);let S=null,w=null;const A=Math.min(18,i.range);let E=Math.min(v,t.hasMouseAim?this._aimDist:o);if(M.length>0&&M[0].distance<v){const N=M[0].object.userData.zombie||null;N&&M[0].distance<=A&&(S=N,E=M[0].distance)}else if(_.length>0&&_[0].distance<v){const N=_[0].object.userData.barrel||null;N&&_[0].distance<=A&&(w=N,E=_[0].distance)}if(!S&&!w){let N=null,x=c.autoFireTol;for(let b=0;b<this.zombies.length;b++){const P=this.zombies[b];if(P.state!=="alive")continue;const k=P.pos.x-n,C=P.pos.z-a,B=Math.hypot(k,C);if(B<.3||B>A||B>=v)continue;const L=Math.atan2(P.radius*.9,B);let O=Math.atan2(-k,-C)-this.playerYaw;for(;O>Math.PI;)O-=Math.PI*2;for(;O<-Math.PI;)O+=Math.PI*2;const z=Math.abs(O);if(z<=L+x){const $=(P.isCrawler?.45:1.15)*P.rig.root.scale.y;this._hasLineOfSight(n,r,a,P.pos.x,$,P.pos.z,B)&&(x=z,N={z:P,d:B})}}N&&(S=N.z,E=N.d)}this._aimPoint.set(n+h*E,r,a+d*E);const R=this._v3.copy(this._aimPoint).project(this.camera);if(this._aimScreenX=(R.x*.5+.5)*Dt(),this._aimScreenY=(-R.y*.5+.5)*Ut(),this.playerRig&&this.rollTimer<=0&&this.meleeTimer<=0&&this.swapTimer<=0){const N=this.playerRig.getMuzzleWorldPosition(this._v1),x=this._v2.subVectors(this._aimPoint,N),b=x.length();b>.2&&(this.laserBeam.visible=!0,this.laserBeam.position.copy(N).addScaledVector(x,.5),this.laserBeam.scale.set(1,1,b),this.laserBeam.lookAt(this._aimPoint),this.laserMat.color.setHex(S||w?15680580:2282478),this.laserMat.opacity=S||w?.85:.36,this.laserDot.visible=!0,this.laserDot.position.copy(this._aimPoint))}else this.laserBeam.visible=!1,this.laserDot.visible=!1;this.aimTargetZombie=S,this.aimTargetBarrel=w,this.save.settings.autoFire&&(S||w)?this.autoFireDwell=Math.min(.2,this.autoFireDwell+e):this.autoFireDwell=0}_tryFireWeapon(e){if(this.fireCooldown>0||this.meleeTimer>0||this.rollTimer>0||this.swapTimer>0)return;const t=this.getWeaponStats(this.save.equippedWeapon),i=this.ammoState[t.id];if(!i)return;if(this.isReloading)if(t.shellByShellReload&&i.mag>0)this.isReloading=!1;else return;if(i.mag<=0){if(!t.infiniteReserve&&i.reserve<=0){const h=[...this.save.unlockedWeapons].reverse().find(d=>{if(d===t.id)return!1;const u=this.getWeaponDef(d),f=this.ammoState[d];return u.infiniteReserve||f&&(f.mag>0||f.reserve>0)});if(h){this.equipWeapon(h);return}}this.startReload();return}i.mag--;let n=t.fireRate;t.spinUp&&(this.lmgHeat=Math.min(1,this.lmgHeat+.08),n*=1+this.lmgHeat*.28,this.playerRig.setHeatGlow(this.lmgHeat)),t.id==="shotgun"&&(this.pumpTimer=this.pumpDuration),this.fireCooldown=1/n,this.recoilAmount=Math.min(1,this.recoilAmount+t.recoil*(e?.72:1)),this.crosshairSpread=Math.min(1,this.crosshairSpread+t.recoil*(e?.65:.95)),this.cameraRig.addRecoil(t.recoil*(e?.65:1)),this.audio.playShot(t.id),this.input.vibrate(t.id==="shotgun"||t.id==="railgun"?22:10);const r=this.playerRig.getMuzzleWorldPosition(new U);if(this.vfx.spawnMuzzleFlash(r,t.tracerColor,t.id==="shotgun"?.85:.55),t.shellEject){const h=this._v2.set(Math.cos(this.playerYaw),0,-Math.sin(this.playerYaw));this.vfx.spawnShellCasing(r,h)}const a=this.zombies.filter(h=>h.state==="alive").map(h=>h.rig.root),o=this.arena.barrels.filter(h=>!h.exploded).map(h=>h.hitMesh),l=e?.52:1,c=new U(this.playerPos.x,1.15,this.playerPos.z);for(let h=0;h<t.pellets;h++){const d=(Math.random()-.5)*t.spread*2.2*l,u=(Math.random()-.5)*t.spread*.8*l,f=this.playerYaw+d,g=new U(-Math.sin(f),u,-Math.cos(f)).normalize();this.raycaster.set(c,g),this.raycaster.near=.2,this.raycaster.far=t.range;const v=this.raycaster.intersectObjects(this.arena.bulletBlockers,!1);let m=t.range,p=null;v.length>0&&v[0].distance<m&&(m=v[0].distance,p=v[0]);const M=this.raycaster.intersectObjects(o,!1);let _=null,S=m;M.length>0&&M[0].distance<m&&(_=M[0],S=M[0].distance);const w=t.piercing?99:t.modEffect==="pierce_one"?2:1,E=this.raycaster.intersectObjects(a,!0).filter(b=>b.distance<(w>1?m:S));let R=p?p.point:c.clone().addScaledVector(g,t.range);if(E.length>0){const b=new Set;let P=0;for(const k of E){const C=k.object.userData.zombie;if(!C||C.state!=="alive"||b.has(C.id))continue;b.add(C.id),P++;const B=k.object.userData.hitbox,W=Math.hypot(k.point.x-C.pos.x,k.point.z-C.pos.z)<=(C.radius||.45)*.48,O=t.id==="pistol"||t.id==="railgun"?.08:0,z=(e?.34:W?.2:.05)+O,$=B==="head"||B!=="leg"&&!C.isCrawler&&Math.random()<z,Q=B==="weakspot",ne=B==="leg";let oe=t.damage;$?oe*=t.headshotMultiplier:Q&&(oe*=1.85),t.heavyBonus&&(C.typeId==="brute"||C.isBoss)&&(oe*=1+t.heavyBonus);const Z=g.clone().setY(0).normalize(),te=t.id==="shotgun"||t.id==="railgun";(t.modEffect==="incendiary"||t.modEffect==="incendiary_drum")&&(C.burnTimer=3),this.getPerkCount("cryo_bullets")>0&&(C.cryoTimer=2);const le=$?"head":ne?"leg":"chest";if(this._damageZombie(C,oe,$,Q,Z,t.knockback/(t.pellets>1?2.6:1),k.point,te,le),t.modEffect==="overcharge"&&this._triggerExplosion(k.point,3.8,95,0,!1,3718648),R=k.point,P>=w)break}}else if(_){const b=_.object.userData.barrel;R=_.point,this.vfx.spawnWallSpark(_.point),b&&!b.exploded&&(b.hp-=t.damage,this.ui.triggerHitmarker(!1),b.hp<=0&&this._explodeBarrel(b))}else if(p){const b=p.object.userData.destructibleCrate;if(b&&!b.destroyed)if(b.hp-=t.damage,this.vfx.spawnWoodSplinters(p.point),this.ui.triggerHitmarker(!1),b.hp<=0)this._destroyCrate(b);else{const P=Math.max(.45,b.hp/b.maxHp);b.mesh.material.color.setRGB(P,P,P)}else if(this.vfx.spawnWallSpark(p.point),p.face){this._normalMat.getNormalMatrix(p.object.matrixWorld);const P=this._v3.copy(p.face.normal).applyMatrix3(this._normalMat).normalize();this.vfx.spawnBulletHole(p.point,P)}}const N=t.id==="railgun"?.055:.022,x=t.id==="railgun"?.24:.085;this.vfx.spawnTracer(r,R,t.tracerColor,N,x)}i.mag<=0&&this.startReload()}_damageZombie(e,t,i,n,r,a,o,l=!1,c="chest"){if(e.state!=="alive")return;e.hp-=t,e.flinchTimer=.24,e.flinchTwist=Math.random()>.5?1:-1,e.hitFlashTimer=.065,i&&(e.headSnapTimer=.28);const h=(a||1.5)/Math.max(.6,e.mass);e.knockVel.addScaledVector(r,h),h>4.2&&(e.wallSlammed=!1);const d=i||n,u=e.hp<=0,f=u&&i&&!e.isBoss;c==="leg"&&e.typeId==="walker"&&!e.isBoss&&!e.isCrawler&&!u&&e.hp<e.maxHp*.68?(e.isCrawler=!0,e.speed*=.48,e.attackRange=1.45,this.vfx.spawnDamageNumber(o,t,!1,"CRIPPLED!")):this.vfx.spawnDamageNumber(o,t,d,n?`${Math.round(t)}! CRIT`:""),this.vfx.spawnBloodBurst(o,d,f),this.audio.playHit(d),this.ui.triggerHitmarker(d),e.isBoss&&(this.ui.updateBossBar(Math.max(0,e.hp),e.maxHp),!e.enraged&&e.enrageHpPct>0&&e.hp>0&&e.hp/e.maxHp<=e.enrageHpPct&&(e.enraged=!0,e.speed*=1.32,e.specialCooldown*=.72,this.vfx.spawnExplosion(e.pos.clone().setY(1.2),5,11032055),this.vfx.spawnDamageNumber(e.pos.clone().setY(3),0,!0,"ENRAGED!"),this.cameraRig.addShake(.5))),u&&((f||l)&&(this.hitStopTimer=.036,this.input.vibrate(f?[15,25,20]:18)),this._killZombie(e,i,f,r,c))}_killZombie(e,t,i,n,r="chest"){e.state="dying",e.deathTime=0,e.deathCause=r,e.deathFallDir=t||Math.random()>.25?1:-1,e.deathRoll=(Math.random()-.5)*2,e.knockVel.addScaledVector(n,3.2/e.mass),i&&(e.rig.headGroup.visible=!1),this.vfx.spawnBloodPool(e.pos,e.isBoss?1.8:1),this.ui.triggerKillSkull(t),this.comboCount++,this.comboTimer=4.5,Math.min(5,1+Math.floor(this.comboCount/3));const a=this.getPerkCount("vampiric");a>0&&(this.playerHp=Math.min(this.playerMaxHp,this.playerHp+a*4)),t&&this.getPerkCount("explosive_hs")>0&&this._triggerExplosion(e.pos.clone().setY(1.2),3.6,85,0,!1,16436245);const o=1+this.getPerkCount("bounty_hunter")*.25,l=Math.min(2.2,1+Math.floor(this.comboCount/4)*.25),c=t?Math.round(e.reward*.25):0,h=Math.round((e.reward+c)*l*o);this.killsThisLevel++,this.save.totalKills++,t&&this.save.totalHeadshots++,this.addMoney(h),this.gameMode==="endless"&&(this.endlessScore+=h),this.audio.playZombieDeath(),e.isBoss&&(this.ui.hideBossBar(),this.audio.setBossMusic(!1),this.bossEntity=null,this.bot.enabled&&this.bot.bossesDefeated++),e.explodesOnDeath&&this._triggerExplosion(e.pos.clone().setY(.8),e.blastRadius,e.blastDamage*2.5,e.blastDamage,!0),Math.random()<(e.isBoss?1:.14)&&this._spawnPickup(e.pos,Math.random()<.45?"medkit":"ammo");const d=this.zombies.filter(u=>u.state==="alive").length;this.zombiesToSpawn.length===0&&d===0&&(this.slowMoTimer=.55)}_explodeBarrel(e){e.exploded||(e.exploded=!0,e.collider.active=!1,e.mesh.visible=!1,this._triggerExplosion(e.pos.clone(),6.8,280,32,!0))}_triggerExplosion(e,t,i,n,r,a=16754470){const o=1+this.getPerkCount("demolitionist")*.3,l=i*o;this.vfx.spawnExplosion(e,t,a),this.audio.playExplosion();const c=e.distanceTo(this.playerPos),h=Math.max(.12,1-c/24);this.cameraRig.addShake(.85*h),c<16&&this.input.vibrate(55);for(const d of this.zombies){if(d.state!=="alive")continue;const u=d.pos.distanceTo(e);if(u<t){const f=1-u/t*.65,g=new U().subVectors(d.pos,e).setY(0).normalize();d.isBoss||(d.velY=(4.8+f*4)/Math.max(.7,d.mass),d.airborne=!0,d.wallSlammed=!1),this._damageZombie(d,l*f,!1,!1,g,12.5*f,d.pos.clone().setY(1.1),!0,"explosion")}}if(this.arena?.destructibleCrates)for(const d of this.arena.destructibleCrates)!d.destroyed&&d.pos.distanceTo(e)<t*1.1&&this._destroyCrate(d);if(c<t*.85&&n>0){const d=1-c/(t*.85);this._damagePlayer(Math.round(n*d),e)}if(r&&this.arena?.barrels)for(const d of this.arena.barrels)!d.exploded&&d.pos.distanceTo(e)<t*1.05&&this.pendingBarrelExplosions.push({barrel:d,timer:.14,token:this._arenaToken})}_damagePlayer(e,t){if(e<=0||this.mode!=="playing"||this.invulnTimer>0)return;let i=e;if(this.playerArmor>0){const r=Math.min(.95,.72+this.getCharacterUpgradeLevel("nano_shield")*.06),a=Math.min(this.playerArmor,Math.ceil(i*r));this.playerArmor-=a,i-=a}this.playerHp=Math.max(0,this.playerHp-i),i>0&&(this.comboCount=0,this.comboTimer=0),this.audio.playPlayerHurt(),this.input.vibrate(45),this.cameraRig.addShake(.45);let n=0;t&&(n=-((Math.atan2(-(t.x-this.playerPos.x),-(t.z-this.playerPos.z))-this.playerYaw)*180)/Math.PI),this.ui.triggerPlayerDamage(n),this.playerHp<=0&&(this.mode="gameover",this.input.setEnabled(!1),this.audio.stopAmbient(),document.exitPointerLock?.(),this.bot.enabled&&this.bot.deaths++,this.gameMode==="endless"?(this.endlessWave>this.save.endlessBestWave&&(this.save.endlessBestWave=this.endlessWave),this.endlessScore>this.save.endlessBestScore&&(this.save.endlessBestScore=this.endlessScore),rt.save(this.save),this.ui.showGameOver(`ENDLESS WAVE ${this.endlessWave}`,this.killsThisLevel,this.endlessScore,!0)):(this.save.money=ii(this.waveStartMoney,0),rt.save(this.save),this.ui.showGameOver(`LEVEL ${this.save.level}`,this.killsThisLevel,this.save.money,!1)))}_spawnPickup(e,t){const i=t==="medkit"?2278750:16096779,n=new G(new Me(.42,.32,.42),new Se({color:i,emissive:i,emissiveIntensity:.65,roughness:.3}));n.position.set(e.x,.35,e.z),this.scene.add(n),this.pickups.push({mesh:n,type:t,pos:n.position.clone(),life:22})}_resolveCircleColliders(e,t){if(!this.arena)return!1;let i=!1;const n=this.arena.width/2-t-.15,r=this.arena.depth/2-t-.15;(e.x<-n||e.x>n)&&(e.x=Math.max(-n,Math.min(n,e.x)),i=!0),(e.z<-r||e.z>r)&&(e.z=Math.max(-r,Math.min(r,e.z)),i=!0);const a=this.arena.colliders;for(let o=0;o<a.length;o++){const l=a[o];if(l.active===!1)continue;const c=Math.max(l.minX,Math.min(e.x,l.maxX)),h=Math.max(l.minZ,Math.min(e.z,l.maxZ)),d=e.x-c,u=e.z-h,f=d*d+u*u;if(f<t*t){i=!0;const g=Math.sqrt(f);if(g>1e-4){const v=t-g;e.x+=d/g*v,e.z+=u/g*v}else e.z+=t}}return i}_loop(e){if(this.webSuspended)return;const t=requestAnimationFrame(o=>this._loop(o));this.webFrame=t;const i=this.save.settings.fpsCap||120,n=1e3/i*.88,r=e-this.lastRenderTime;if(i<120&&r<n)return;this.lastRenderTime=e;const a=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.bot.enabled&&this.bot.update(a),this.mode==="playing"&&this._updateAutoScaler(a*1e3,i),this.mode==="title"||this.mode==="shop"||this.mode==="perk"||this.mode==="victory"){this.previewRig&&(this.previewRig.root.rotation.y+=a*.45,bs.updateSurvivor(this.previewRig,{moveSpeed:0,localMoveX:0,localMoveZ:0,spineTwist:0,aimPitch:0,recoil:0,reloadProgress:0,isReloading:!1,meleeProgress:0,isMelee:!1,isRolling:!1,rollProgress:0,swapProgress:0,pumpProgress:0,weaponId:this.save.equippedWeapon,walkPhase:0},a)),this.renderer.render(this.scene,this.camera);return}if(this.mode==="playing"){if(this.hitStopTimer>0){this.hitStopTimer-=a,this.renderer.render(this.scene,this.camera);return}let o=1;this.slowMoTimer>0&&(this.slowMoTimer=Math.max(0,this.slowMoTimer-a),o=.28),this._updatePlaying(a*o,a)}this.renderer.render(this.scene,this.camera)}_updateAutoScaler(e,t){if(this.frameTimeAccum+=e,this.frameSamples++,this.frameSamples<45)return;const i=this.frameTimeAccum/this.frameSamples;if(this.currentFps=Math.round(1e3/Math.max(1,i)),this.frameTimeAccum=0,this.frameSamples=0,!this.save.settings.autoScaleQuality)return;const n=1e3/Math.min(t,120);i>n*1.32&&this.autoScaleFactor>.55?(this.autoScaleFactor=Math.max(.55,this.autoScaleFactor-.15),this.renderer.setPixelRatio(Math.max(.85,this.baseDpr*this.autoScaleFactor)),this.vfx.setDynamicScale(this.autoScaleFactor)):i<n*.78&&this.autoScaleFactor<1&&(this.autoScaleFactor=Math.min(1,this.autoScaleFactor+.1),this.renderer.setPixelRatio(this.baseDpr*this.autoScaleFactor),this.vfx.setDynamicScale(this.autoScaleFactor))}_updatePlaying(e,t){const i=this.input.sample(),n=this.getWeaponStats(this.save.equippedWeapon);i.hasMouseAim||(this.playerYaw-=i.lookDeltaX),this.spineTwist=this.spineTwist*Math.exp(-10*e)+Math.max(-.4,Math.min(.4,-i.lookDeltaX*4.5)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-e)),this.rollCooldown>0&&(this.rollCooldown=Math.max(0,this.rollCooldown-e)),this.swapTimer>0&&(this.swapTimer=Math.max(0,this.swapTimer-e)),this.pumpTimer>0&&(this.pumpTimer=Math.max(0,this.pumpTimer-e)),this.scuffCooldown>0&&(this.scuffCooldown=Math.max(0,this.scuffCooldown-e)),this.comboTimer>0&&(this.comboTimer-=e,this.comboTimer<=0&&(this.comboCount=0));const r=-Math.sin(this.playerYaw),a=-Math.cos(this.playerYaw),o=Math.cos(this.playerYaw),l=-Math.sin(this.playerYaw);let c=0,h=0,d=0;if(this.rollTimer>0){this.rollTimer=Math.max(0,this.rollTimer-e);const p=14.2;this.playerVelX=this.rollDir.x*p,this.playerVelZ=this.rollDir.z*p,this.playerPos.x+=this.playerVelX*e,this.playerPos.z+=this.playerVelZ*e,c=p}else{const p=(n.moveSpeedBonus||0)+this.getPerkCount("heavy_frame")*.1+this.getCharacterUpgradeLevel("agility")*.07,M=i.isADS?.72:1,_=6.4*(1+p)*M,S=i.moveX*_,w=i.moveZ*_,A=Math.hypot(this.playerVelX,this.playerVelZ),E=Math.hypot(S,w);A>3.2&&E>2&&this.scuffCooldown<=0&&(this.playerVelX*S+this.playerVelZ*w)/(A*E)<-.35&&(this.vfx.spawnFootstepDust(this.playerPos),this.scuffCooldown=.25);const R=E>.2?17.5:14,N=1-Math.exp(-R*e);this.playerVelX+=(S-this.playerVelX)*N,this.playerVelZ+=(w-this.playerVelZ)*N,this.playerPos.x+=this.playerVelX*e,this.playerPos.z+=this.playerVelZ*e,c=Math.hypot(this.playerVelX,this.playerVelZ),c>.15&&(this.playerWalkPhase+=e*c*1.95),h=(this.playerVelX*o+this.playerVelZ*l)/Math.max(1,_),d=-(this.playerVelX*r+this.playerVelZ*a)/Math.max(1,_)}this._resolveCircleColliders(this.playerPos,this.playerRadius),this.playerRig.root.position.copy(this.playerPos),this.playerRig.root.rotation.y=this.playerYaw,this.pathfinder.updateTarget(this.playerPos.x,this.playerPos.z),this.flashlight.intensity>0&&(this.flashlight.position.set(this.playerPos.x,1.45,this.playerPos.z),this.flashlightTarget.position.set(this.playerPos.x-Math.sin(this.playerYaw)*10,.9,this.playerPos.z-Math.cos(this.playerYaw)*10));for(let p=0;p<this.arena.flickerLights.length;p++){const M=this.arena.flickerLights[p];if(M.timer-=e,M.timer<=0){M.timer=.08+Math.random()*.25;const _=Math.random()<.22;M.light.intensity=_?M.baseIntensity*.25:M.baseIntensity}}if(this.arena.searchlightPivot&&(this.arena.searchlightPivot.rotation.y+=e*.55),i.grenadeAiming&&this.save.grenades>0){const{startPos:p,vel:M,cfg:_}=this._getGrenadeLaunchParams();this.vfx.updateGrenadePreview(p,M,this.arena.colliders,_.blastRadius)}else this.vfx.hideGrenadePreview();this.cameraRig.update(t,this.playerPos,this.playerYaw,0,i.isADS,this.slowMoTimer>0),this.camera.updateMatrixWorld(),this._evaluateCrosshairAndAim(e,i,n),this.fireCooldown>0&&(this.fireCooldown-=e),this.meleeCooldown>0&&(this.meleeCooldown-=e),this.meleeTimer>0&&(this.meleeTimer=Math.max(0,this.meleeTimer-e)),this.recoilAmount=Math.max(0,this.recoilAmount-e*4.8),this.crosshairSpread=Math.max(0,this.crosshairSpread-e*3.2),this.lmgHeat>0&&(this.lmgHeat=Math.max(0,this.lmgHeat-e*.35),this.playerRig.setHeatGlow(this.lmgHeat)),this.isReloading&&(this.reloadTimer-=e,this.reloadTimer<=0&&this._finishReloadStep());const u=this.save.settings.autoFire&&this.autoFireDwell>=.08&&!!(this.aimTargetZombie||this.aimTargetBarrel);(i.manualFire||u)&&this._tryFireWeapon(i.isADS),bs.updateSurvivor(this.playerRig,{moveSpeed:c,localMoveX:h,localMoveZ:d,spineTwist:this.spineTwist,aimPitch:0,recoil:this.recoilAmount,reloadProgress:this.isReloading?1-this.reloadTimer/this.reloadDuration:0,isReloading:this.isReloading,meleeProgress:this.meleeTimer>0?1-this.meleeTimer/this.meleeDuration:0,isMelee:this.meleeTimer>0,isRolling:this.rollTimer>0,rollProgress:this.rollTimer>0?1-this.rollTimer/this.rollDuration:0,swapProgress:this.swapTimer>0?1-this.swapTimer/this.swapDuration:0,pumpProgress:this.pumpTimer>0?1-this.pumpTimer/this.pumpDuration:0,weaponId:this.save.equippedWeapon,walkPhase:this.playerWalkPhase},e);const f=this.zombies.filter(p=>p.state==="alive").length;this.zombiesToSpawn.length>0&&f<this.levelConfig.maxSimultaneous&&(this.spawnTimer-=e,this.spawnTimer<=0&&(this._spawnNextZombie(),this.spawnTimer=this.levelConfig.spawnInterval));let g=!0;if(this.arena.extractionZone){const p=this.arena.extractionZone,M=this.playerPos.distanceTo(p.pos)<=p.radius;if(p.mesh&&(p.mesh.rotation.z+=e*(M?.55:.2)),M&&p.progress<100){const _=p.progress>=100;p.progress=Math.min(100,p.progress+e*9),!_&&p.progress>=100&&this.bot.enabled&&this.bot.objectivesCompleted++,p.mesh.material.color.setHex(3003583)}else p.mesh.material.color.setHex(p.progress>=100?2278750:2282478);g=p.progress>=100}for(let p=this.pendingBarrelExplosions.length-1;p>=0;p--){const M=this.pendingBarrelExplosions[p];if(M.token!==this._arenaToken){this.pendingBarrelExplosions.splice(p,1);continue}M.timer-=e,M.timer<=0&&(this.pendingBarrelExplosions.splice(p,1),M.barrel.exploded||this._explodeBarrel(M.barrel))}this._updateZombies(e),this._updateBossEffects(e),this._updateSentries(e),this._updateGrenades(e),this._updateProjectiles(e),this._updatePickups(e),this.vfx.update(e),this.vfx.updateEliteBars(this.zombies);let v=99;for(let p=0;p<this.zombies.length;p++)if(this.zombies[p].state==="alive"){const M=this.zombies[p].pos.distanceTo(this.playerPos);M<v&&(v=M)}if(this.audio.updateAtmosphere(t,!0,this.playerHp/this.playerMaxHp,v),this.zombiesToSpawn.length===0&&f===0&&g&&(this.levelClearTimer+=t,this.levelClearTimer>=(this.headless?.25:1.15))){this._completeLevel();return}const m=this.getHUDState();this.ui.updateHUD(m),this.ui.updateCrosshair(!!(this.aimTargetZombie||this.aimTargetBarrel),this.crosshairSpread,u,m.isReloading?m.reloadRatio:0,m.mag/Math.max(1,m.magSize),m.rollReadyRatio,this._aimScreenX,this._aimScreenY),this.ui.drawRadar(this.playerPos,this.playerYaw,this.arena,this.zombies,this.sentries,this.pickups)}_updateZombies(e){for(let t=this.zombies.length-1;t>=0;t--){const i=this.zombies[t];if((i.airborne||i.posY>0)&&(i.velY-=16.5*e,i.posY+=i.velY*e,i.posY<=0&&(i.posY=0,Math.abs(i.velY)>2.8?(i.velY=Math.abs(i.velY)*.28,this.vfx.spawnDustPuff(i.pos)):(i.velY=0,i.airborne=!1))),i.state==="dying"){bs.updateZombie(i,e),i.pos.addScaledVector(i.knockVel,e),i.knockVel.multiplyScalar(Math.pow(.04,e)),this._resolveCircleColliders(i.pos,i.radius),i.rig.root.position.set(i.pos.x,i.posY,i.pos.z),i.deathTime>2.4&&(i.rig.root.position.y-=(i.deathTime-2.4)*.9),i.deathTime>3.2&&(this.scene.remove(i.rig.root),this.zombies.splice(t,1));continue}if(i.cryoTimer>0&&(i.cryoTimer=Math.max(0,i.cryoTimer-e)),i.burnTimer>0&&(i.burnTimer=Math.max(0,i.burnTimer-e),i.burnTick+=e,i.burnTick>=.45&&(i.burnTick=0,this._damageZombie(i,14,!1,!1,this._v1.set(0,0,0),0,i.pos.clone().setY(1.2)),i.state!=="alive")))continue;if(i.telegraphTimer>0){if(i.telegraphTimer-=e,bs.updateZombie(i,e),i.telegraphTimer<=0&&i.pendingAction){const E=i.pendingAction;i.pendingAction=null,E()}continue}let n=this.playerPos;if(this.arena.supplyCrate&&this.arena.supplyCrate.alive){const E=i.pos.distanceToSquared(this.arena.supplyCrate.pos),R=i.pos.distanceToSquared(this.playerPos);E<R*.65&&(n=this.arena.supplyCrate.pos)}const r=n.x-i.pos.x,a=n.z-i.pos.z,o=Math.hypot(r,a),l=o>.01?r/o:0,c=o>.01?a/o:1;let h=l,d=c;n===this.playerPos&&o>2.8&&this.pathfinder.getDirection(i.pos.x,i.pos.z,this._flowDir)&&(h=this._flowDir.x,d=this._flowDir.z);const u=Math.hypot(i.knockVel.x,i.knockVel.z);let f=0,g=0;for(let E=0;E<this.zombies.length;E++){if(t===E)continue;const R=this.zombies[E];if(R.state!=="alive")continue;const N=i.pos.x-R.pos.x,x=i.pos.z-R.pos.z,b=i.radius+R.radius+.18,P=N*N+x*x;if(P>1e-4&&P<b*b){const k=Math.sqrt(P),C=(b-k)/b;f+=N/k*C*3.8,g+=x/k*C*3.8,u>4.6&&R.flinchTimer<=0&&(R.knockVel.x+=i.knockVel.x*.52,R.knockVel.z+=i.knockVel.z*.52,R.flinchTimer=.22,R.flinchTwist=Math.random()>.5?1:-1)}}const v=i.cryoTimer>0?.65:1;let m=1;if(i.ranged&&o<i.attackRange&&o>5?m=.25:!i.ranged&&o<i.attackRange*.9&&(m=.1),i.pos.x+=(h*i.speed*v*m+f+i.knockVel.x)*e,i.pos.z+=(d*i.speed*v*m+g+i.knockVel.z)*e,this._resolveCircleColliders(i.pos,i.radius)&&u>4.8&&!i.wallSlammed&&(i.wallSlammed=!0,i.knockVel.multiplyScalar(.15),this.vfx.spawnWallSpark(i.pos.clone().setY(1.1)),this.vfx.spawnDamageNumber(i.pos.clone().setY(1.8),35,!0,"WALL SLAM! +35"),this._damageZombie(i,35,!1,!1,this._v1.set(0,0,0),0,i.pos.clone().setY(1.1),!1,"chest"),i.state!=="alive"))continue;i.knockVel.multiplyScalar(Math.pow(.02,e));let _=Math.atan2(-h,-d)-i.yaw;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;i.yaw+=_*Math.min(1,e*7.5);let w=Math.atan2(-(this.playerPos.x-i.pos.x),-(this.playerPos.z-i.pos.z))-i.yaw;for(;w>Math.PI;)w-=Math.PI*2;for(;w<-Math.PI;)w+=Math.PI*2;const A=Math.max(-.65,Math.min(.65,w));if(i.headLookYaw+=(A-i.headLookYaw)*Math.min(1,e*10),i.rig.root.position.set(i.pos.x,i.posY,i.pos.z),i.rig.root.rotation.y=i.yaw,i.animPhase+=e*(2.6+i.speed*v*1.15),i.isBoss&&i.specialAttack&&(i.specialTimer-=e,i.specialTimer<=0&&o<16)){i.specialTimer=i.specialCooldown,this._triggerBossSpecial(i);continue}i.attackTimer>0&&(i.attackTimer-=e),o<=i.attackRange&&i.attackTimer<=0&&(i.attackTimer=i.attackCooldown,i.ranged?(i.telegraphTimer=.42,this.vfx.spawnWarningRing(i.pos,1.4,.42,8702998),i.pendingAction=()=>{i.state==="alive"&&(i.attackAnim=1,this._fireSpitterAcid(i))}):i.typeId==="exploder"&&!i.isBoss?(i.telegraphTimer=.45,this.vfx.spawnWarningRing(i.pos,i.blastRadius,.45,16739072),i.pendingAction=()=>{i.state==="alive"&&this._killZombie(i,!1,!1,this._v1.set(0,0,0),"explosion")}):(i.attackAnim=1,n===this.playerPos?this._damagePlayer(i.damage,i.pos):this.arena.supplyCrate&&this.arena.supplyCrate.alive&&(this.arena.supplyCrate.hp=Math.max(0,this.arena.supplyCrate.hp-i.damage),this.arena.supplyCrate.hp<=0&&(this.arena.supplyCrate.alive=!1,this.arena.supplyCrate.mesh.visible=!1,this.vfx.spawnExplosion(this.arena.supplyCrate.pos,4))))),bs.updateZombie(i,e)}}_triggerBossSpecial(e){const t=e.specialAttack;if(t==="ground_slam"||t==="overlord_wrath"){const i=e.pos.clone(),n=t==="overlord_wrath"?6.8:5.6;e.telegraphTimer=.95,this.vfx.spawnWarningRing(i,n,.95,t==="overlord_wrath"?11032055:15680580),e.pendingAction=()=>{e.state==="alive"&&(this.vfx.spawnExplosion(i.clone().setY(.4),n,t==="overlord_wrath"?11032055:15680580),this.audio.playExplosion(),this.cameraRig.addShake(.7),this.playerPos.distanceTo(i)<n&&this._damagePlayer(e.damage,i))}}else if(t==="leap_pounce"){const i=this.playerPos.clone();e.telegraphTimer=.65,this.vfx.spawnWarningRing(i,2.8,.65,16096779),e.pendingAction=()=>{e.state==="alive"&&(e.pos.lerp(i,.78),this._resolveCircleColliders(e.pos,e.radius),this.vfx.spawnDustPuff(e.pos),this.playerPos.distanceTo(e.pos)<3&&this._damagePlayer(e.damage,e.pos))}}else if(t==="acid_mortar"){e.telegraphTimer=.7;for(let i=0;i<3;i++){const n=this.playerPos.clone().add(new U((i-1)*3,0,(Math.random()-.5)*2.5));this.vfx.spawnWarningRing(n,2.6,1.15,8702998),this.pendingBossEffects.push({timer:1.15,fn:()=>{this.vfx.spawnAcidSplash(n.clone().setY(.5)),this.vfx.spawnExplosion(n.clone().setY(.2),2.6,8702998),this.playerPos.distanceTo(n)<2.6&&this._damagePlayer(e.damage,n)}})}}else t==="summon_exploders"&&(e.telegraphTimer=.8,this.vfx.spawnWarningRing(e.pos,3.6,.8,16733440),e.pendingAction=()=>{if(e.state==="alive")for(let i=-1;i<=1;i+=2){const n=e.pos.clone().add(new U(i*2.2,0,1));this._resolveCircleColliders(n,.6),this._spawnNextZombie("exploder",n)}})}_updateBossEffects(e){for(let t=this.pendingBossEffects.length-1;t>=0;t--)this.pendingBossEffects[t].timer-=e,this.pendingBossEffects[t].timer<=0&&this.pendingBossEffects.splice(t,1)[0].fn()}_fireSpitterAcid(e){const t=e.pos.clone().setY(1.45*e.rig.root.scale.y),i=this.playerPos.clone().setY(1.1),n=new U().subVectors(i,t).normalize(),r=new G(new mt(.18,8,6),new Ne({color:10741301}));r.position.copy(t),this.scene.add(r),this.projectiles.push({mesh:r,pos:t,vel:n.multiplyScalar(e.projectileSpeed),damage:e.damage,life:2.8,sourcePos:e.pos.clone()})}_updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const i=this.projectiles[t];i.life-=e,i.pos.addScaledVector(i.vel,e),i.mesh.position.copy(i.pos);let n=!1;if(i.pos.distanceTo(this._v1.set(this.playerPos.x,1.1,this.playerPos.z))<.72)this._damagePlayer(i.damage,i.sourcePos),this.vfx.spawnAcidSplash(i.pos),n=!0;else{const r=this.arena.colliders;for(let a=0;a<r.length;a++){const o=r[a];if(o.active!==!1&&i.pos.x>o.minX&&i.pos.x<o.maxX&&i.pos.z>o.minZ&&i.pos.z<o.maxZ&&i.pos.y<o.height){this.vfx.spawnAcidSplash(i.pos),n=!0;break}}}(n||i.life<=0)&&(this.scene.remove(i.mesh),this.projectiles.splice(t,1))}}_updateGrenades(e){const t=It.grenade;for(let i=this.grenades.length-1;i>=0;i--){const n=this.grenades[i];n.fuse-=e,n.vel.y-=14*e;const r=n.pos.x+n.vel.x*e,a=n.pos.z+n.vel.z*e;let o=!1;const l=this.arena.colliders;for(let d=0;d<l.length;d++){const u=l[d];if(!(u.active===!1||u.height<n.pos.y)&&r>u.minX-.18&&r<u.maxX+.18&&a>u.minZ-.18&&a<u.maxZ+.18){o=!0,n.vel.x*=-.45,n.vel.z*=-.45;break}}o||(n.pos.x=r,n.pos.z=a),n.pos.y+=n.vel.y*e,n.pos.y<.14&&(n.pos.y=.14,n.vel.y=Math.abs(n.vel.y)*.35,n.vel.x*=.65,n.vel.z*=.65);const c=this.arena.width/2-.3,h=this.arena.depth/2-.3;Math.abs(n.pos.x)>c&&(n.pos.x=Math.sign(n.pos.x)*c,n.vel.x*=-.5),Math.abs(n.pos.z)>h&&(n.pos.z=Math.sign(n.pos.z)*h,n.vel.z*=-.5),n.mesh.position.copy(n.pos),n.mesh.rotation.x+=e*8,n.mesh.rotation.z+=e*6,n.fuse<=0&&(this.scene.remove(n.mesh),this.grenades.splice(i,1),this._triggerExplosion(n.pos,t.blastRadius,t.damage,28,!0))}}_updateSentries(e){const t=Tt.sentryStats;for(let i=this.sentries.length-1;i>=0;i--){const n=this.sentries[i];if(n.lifetime-=e,n.cooldown>0&&(n.cooldown-=e),n.lifetime<=0||n.ammo<=0){this.scene.remove(n.model.root),this.sentries.splice(i,1);continue}let r=null,a=t.range;for(let o=0;o<this.zombies.length;o++){const l=this.zombies[o];if(l.state!=="alive")continue;const c=l.pos.distanceTo(n.pos);c<a&&this._hasLineOfSight(n.pos.x,1.1,n.pos.z,l.pos.x,1.1,l.pos.z,c)&&(a=c,r=l)}if(r){const o=r.pos.x-n.pos.x,l=r.pos.z-n.pos.z;let h=Math.atan2(-o,-l)-n.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;if(n.yaw+=h*Math.min(1,e*11),n.model.turretHead.rotation.y=n.yaw,n.cooldown<=0&&Math.abs(h)<.28){n.cooldown=1/n.fireRate,n.ammo--;const d=n.model.muzzle.getWorldPosition(this._v1),u=this._v2.set(r.pos.x,1.15,r.pos.z);this.vfx.spawnMuzzleFlash(d,"#22d3ee",.45),this.vfx.spawnTracer(d,u,"#22d3ee",.018,.07),this.audio.playShot("sentry"),this._damageZombie(r,t.damage,!1,!1,new U(o,0,l).normalize(),1.2,u.clone())}}}}_updatePickups(e){for(let t=this.pickups.length-1;t>=0;t--){const i=this.pickups[t];if(i.life-=e,i.mesh.rotation.y+=e*2.4,i.mesh.position.y=.35+Math.sin(performance.now()*.004+t)*.08,i.pos.distanceTo(this.playerPos)<1.35){if(i.type==="medkit")this.playerHp=Math.min(this.playerMaxHp,this.playerHp+30),this.vfx.spawnDamageNumber(this.playerPos.clone().setY(2),30,!1,"+30 HP");else{const n=this.getWeaponStats(this.save.equippedWeapon),r=this.ammoState[n.id];r&&!n.infiniteReserve&&(r.reserve=Math.min(n.reserveAmmo,r.reserve+n.magSize*2)),this.vfx.spawnDamageNumber(this.playerPos.clone().setY(2),0,!1,"+AMMO")}this.audio.playPickup(),this.scene.remove(i.mesh),this.pickups.splice(t,1);continue}i.life<=0&&(this.scene.remove(i.mesh),this.pickups.splice(t,1))}}_completeLevel(){this.input.setEnabled(!1),this.audio.stopAmbient(),document.exitPointerLock?.(),this.bot.enabled&&this.bot.levelsCleared++;const e=this.levelConfig.level,t=1+this.getPerkCount("bounty_hunter")*.3;let i=Math.round((xt.clearBonusBase+e*xt.clearBonusPerLevel)*t);this.arena?.supplyCrate&&this.arena.supplyCrate.alive&&(i+=150);const n=this.getCharacterUpgradeLevel("nano_shield");if(n>0&&this.playerMaxArmor>0&&(this.playerArmor=Math.min(this.playerMaxArmor,this.playerArmor+n*20)),this.addMoney(i),this.save.hp=this.playerHp,this.save.armor=this.playerArmor,this.gameMode==="endless"){if(this.endlessScore+=i,this.endlessWave>this.save.endlessBestWave&&(this.save.endlessBestWave=this.endlessWave),this.endlessScore>this.save.endlessBestScore&&(this.save.endlessBestScore=this.endlessScore),this.endlessWave++,rt.save(this.save),this._buildTitlePreview("shop"),(this.endlessWave-1)%xt.perkEveryLevels===0){this.mode="perk",this.pendingClearBonus=i;const a=this._rollPerks();this._lastOfferedPerks=a,this.ui.showPerkDraft(a)}else this.mode="shop",this.ui.showShop(i,!0);return}if(this.save.level>=xt.totalLevels){this.mode="victory",rt.save(this.save),this._buildTitlePreview(),this.ui.showVictory(this.save);return}const r=this.save.level;if(this.save.level++,this.save.highestLevel=Math.max(this.save.highestLevel,this.save.level),rt.save(this.save),this._buildTitlePreview("shop"),r%xt.perkEveryLevels===0){this.mode="perk",this.pendingClearBonus=i;const a=this._rollPerks();this._lastOfferedPerks=a,this.ui.showPerkDraft(a)}else this.mode="shop",this.ui.showShop(i,!1)}_rollPerks(){const e=[...yg.perks],t=[];for(let i=0;i<3&&e.length>0;i++){const n=Math.floor(Math.random()*e.length);t.push(e.splice(n,1)[0])}return t}selectPerk(e){this.save.perks[e]=(this.save.perks[e]||0)+1,e==="heavy_frame"&&(this.playerMaxHp=this.getPlayerMaxHp(),this.playerHp=Math.min(this.playerMaxHp,this.playerHp+25)),this.audio.playBuy(),rt.save(this.save),this.mode="shop",this.ui.showShop(this.pendingClearBonus,this.gameMode==="endless")}deployNextFromShop(){this.gameMode==="endless"?this._startWaveInternal(this.endlessWave):this.startLevel(this.save.level)}pauseGame(){this.mode==="playing"&&(this.mode="paused",this.input.setEnabled(!1),document.exitPointerLock?.(),this.ui.showPause())}resumeGame(){this.mode==="paused"&&(this.mode="playing",this.input.setEnabled(!0),this.ui.hidePause())}returnToTitle(){this.mode="title",this.input.setEnabled(!1),this.audio.stopAmbient(),document.exitPointerLock?.(),rt.save(this.save),this._buildTitlePreview(),this.ui.showTitle()}newRun(){this.save=rt.reset(),this.playerMaxHp=100,this.playerHp=100,this.playerArmor=0,this.playerMaxArmor=0,this._initAmmoState(),this.startLevel(1)}getHUDState(){const e=this.getWeaponStats(this.save.equippedWeapon),t=this.ammoState[e.id]||{mag:e.magSize,reserve:e.reserveAmmo},n=this.zombies.filter(o=>o.state==="alive").length+this.zombiesToSpawn.length;let r="",a=null;if(this.arena?.extractionZone){const o=Math.floor(this.arena.extractionZone.progress);r=`HOLD THE RELAY ${o}%`,a=o}else if(this.arena?.supplyCrate){const o=Math.max(0,Math.round(this.arena.supplyCrate.hp/this.arena.supplyCrate.maxHp*100));r=this.arena.supplyCrate.alive?`DEFEND CRATE ${o}%`:"CRATE LOST",a=o}else if(this.totalLevelZombies>0){const o=Math.min(100,Math.round(this.killsThisLevel/this.totalLevelZombies*100));r=`CLEAR SECTOR ${this.killsThisLevel}/${this.totalLevelZombies}`,a=o}return{hp:Math.ceil(this.playerHp),maxHp:this.playerMaxHp,armor:Math.ceil(this.playerArmor),maxArmor:this.playerMaxArmor,money:this.save.money,remaining:n,weaponName:e.name,mag:t.mag,magSize:e.magSize,reserve:e.infiniteReserve?"∞":t.reserve,lowAmmo:t.mag<=Math.max(2,Math.ceil(e.magSize*.22)),isReloading:this.isReloading,reloadRatio:this.isReloading?1-this.reloadTimer/this.reloadDuration:0,rollReadyRatio:this.rollCooldown>0?Math.max(0,1-this.rollCooldown/1.8):1,grenades:this.save.grenades,sentries:this.save.sentries,medkits:this.save.medkits,autoFire:this.save.settings.autoFire,aimAssistStrength:this.save.settings.aimAssistStrength||"low",comboCount:this.comboCount,comboMult:Math.min(5,1+Math.floor(this.comboCount/3)),comboRatio:this.comboTimer/4.5,objText:r,objProgress:a,fps:this.currentFps,botActive:this.bot.enabled}}}function Ig(){document.documentElement.classList.add("iphone-web");const s=document.createElement("div");for(s.id="iphone-viewport";document.body.firstChild;)s.append(document.body.firstChild);document.body.append(s),Qc()}function Qc(){const s=document.getElementById("iphone-viewport"),e=window.visualViewport;s.style.setProperty("--view-width",`${Dt()}px`),s.style.setProperty("--view-height",`${Ut()}px`),s.style.transform=`translate3d(${e?.offsetLeft||0}px, ${e?.offsetTop||0}px, 0)`,s.classList.toggle("portrait",Ut()>Dt())}function Es(s){const e=new Set;for(const t of s)t?.traverse?.(i=>{i.geometry&&e.add(i.geometry);for(const n of Array.isArray(i.material)?i.material:[i.material])n&&e.add(n)});return e}function Ra(s,e){const t=Es([e]);for(const i of s)t.has(i)||i.dispose()}function Dg(s,e){const t=document.getElementById("iphone-viewport"),i=[];let n=0,r=!1,a=null;const o=new Set,l=(R,N,x,b)=>{R.addEventListener(N,x,b),i.push(()=>R.removeEventListener(N,x,b))},c=()=>{for(const R of["bannerTimer","hitmarkerTimer","killSkullTimer","damageTimer"])clearTimeout(e[R]),e[R]=null;for(const R of["wave-banner","hitmarker","kill-skull"])document.getElementById(R)?.classList.add("hidden");for(const R of["damage-vignette","damage-indicator"])document.getElementById(R)?.classList.remove("active");document.getElementById("btn-fire")?.classList.remove("firing"),document.getElementById("btn-grenade")?.classList.remove("active")},h=()=>{t.classList.toggle("playing",s.mode==="playing"),s.mode==="playing"&&e._applySavedHudLayout()},d=()=>{n||r||(n=requestAnimationFrame(()=>{n=0,Qc(),s._onResize(),e._applySavedHudLayout()}))};l(window,"resize",d),l(window,"orientationchange",d),window.visualViewport&&(l(window.visualViewport,"resize",d),l(window.visualViewport,"scroll",d));const u=s.pauseGame.bind(s);s.pauseGame=()=>{u(),s.audio.stopAmbient(),c(),h()};const f=s.resumeGame.bind(s);s.resumeGame=()=>{v(),f(),s.mode==="playing"&&(e.screens.hud?.classList.remove("hidden"),s.audio.startAmbient(),s.audio.setBossMusic(!!s.bossEntity&&s.bossEntity.state==="alive")),h()};const g=()=>{s.audio.ctx?.state!=="running"&&s.mode==="playing"&&s.pauseGame()},v=()=>{document.hidden||r||(s.audio.unlock(),s.audio.ctx!==a&&(a?.removeEventListener("statechange",g),a=s.audio.ctx,a?.addEventListener("statechange",g)))};for(const R of["pointerdown","pointerup","touchend","keydown"])l(document,R,v,{capture:!0,passive:!0});const m=()=>{s.pauseGame(),s.webSuspended=!0,cancelAnimationFrame(s.webFrame),cancelAnimationFrame(n),n=0,s.input.setEnabled(!1),s.input.lookDeltaX=s.input.lookDeltaY=0,s.audio.stopAmbient();for(const R of s.audio.webSources||[])try{R.stop(),R.disconnect()}catch{}s.audio.webSources?.clear(),s.audio.ctx?.suspend().catch(()=>{}),c()},p=()=>{!s.webSuspended||r||document.hidden||(s.webSuspended=!1,s.lastTime=s.lastRenderTime=performance.now(),s._loop(s.lastTime),d())};l(document,"visibilitychange",()=>document.hidden?m():p()),l(window,"blur",()=>{s.mode==="playing"&&s.pauseGame()}),l(window,"pageshow",p),l(window,"pagehide",R=>{if(m(),!R.persisted){r=!0,A.disconnect(),i.forEach(N=>N()),a?.removeEventListener("statechange",g),s.audio.ctx?.close().catch(()=>{});for(const N of new Set([...Es([s.scene]),...o]))N.dispose();o.clear(),s.renderer.dispose()}});const M=s.scene.remove.bind(s.scene);s.scene.remove=(...R)=>{for(const N of Es(R))o.add(N);return M(...R)};const _=s.renderer.render.bind(s.renderer);s.renderer.render=(...R)=>(o.size&&(Ra(o,s.scene),o.clear()),_(...R));const S=s.refreshPreviewSurvivor.bind(s);s.refreshPreviewSurvivor=(...R)=>{const N=Es([s.previewRig?.root]);S(...R),Ra(N,s.scene)};for(const R of["equipWeapon","previewWeapon"]){const N=s[R].bind(s);s[R]=(...x)=>{const b=Es([s.previewRig?.currentWeaponMesh,s.playerRig?.currentWeaponMesh]),P=N(...x);return Ra(b,s.scene),P}}const w=document.createElement("div");w.id="rotate-tip",w.setAttribute("role","status"),w.textContent="Rotate for more room. Portrait works too.",t.append(w);const A=new MutationObserver(h);for(const R of Object.values(e.screens))R&&A.observe(R,{attributes:!0,attributeFilter:["class"]});h(),d();let E=0;l(document,"touchstart",R=>{E=R.touches[0]?.clientY||0},{passive:!0}),l(document,"touchmove",R=>{const N=R.touches[0]?.clientY||0,x=N-E;E=N;const b=R.target.closest?.(".modal-card, .shop-grid, .title-panel, .hud-editor-bar"),P=b&&b.scrollHeight>b.clientHeight&&(x>0&&b.scrollTop>0||x<0&&b.scrollTop+b.clientHeight<b.scrollHeight-1);if(R.touches.length>1||!P){if(R.touches.length===1&&R.target.closest?.("input, select")&&s.mode!=="playing")return;R.cancelable&&R.preventDefault()}},{passive:!1}),l(document,"gesturestart",R=>R.preventDefault(),{passive:!1})}const oc="deadzone100_v5_save",eh=256*1024;function lc(s){if(typeof s!="string"||new TextEncoder().encode(s).length>eh)throw new Error("Choose a v5 JSON backup smaller than 256 KB.");const e=JSON.parse(s),t=c=>c&&typeof c=="object"&&!Array.isArray(c),i=(c,h=0)=>{if(h>12)throw new Error("Backup is too deeply nested.");if(typeof c=="number"&&!Number.isFinite(c))throw new Error("Invalid number.");if(t(c)||Array.isArray(c))for(const[d,u]of Object.entries(c)){if(["__proto__","prototype","constructor"].includes(d))throw new Error("Invalid backup field.");i(u,h+1)}},n=(c,h)=>Array.isArray(h)?Array.isArray(c)&&c.every(d=>typeof d=="string"&&d.length<100):t(h)?t(c)&&Object.keys(h).every(d=>n(c[d],h[d])):typeof c==typeof h&&(typeof c!="number"||Number.isFinite(c)),r=(c,h,d)=>Number.isSafeInteger(c)&&c>=h&&c<=d;i(e);const a=Xn();if(!n(e,a)||e.version!==5||!r(e.level,1,100)||!r(e.highestLevel,e.level,100)||!r(e.money,0,Number.MAX_SAFE_INTEGER))throw new Error("This is not a complete v5 save backup.");const o=It.weapons.map(c=>c.id);if(!e.unlockedWeapons.length||!e.unlockedWeapons.includes(e.equippedWeapon)||e.unlockedWeapons.some(c=>!o.includes(c)))throw new Error("Invalid weapon selection.");for(const c of["totalKills","totalHeadshots","endlessBestWave","endlessBestScore","armorLevel","medkits","grenades","sentries"])if(!r(e[c],0,Number.MAX_SAFE_INTEGER))throw new Error(`Invalid ${c}.`);for(const c of["hp","armor"])if(!Number.isFinite(e[c])||e[c]<0)throw new Error(`Invalid ${c}.`);if(e.armorLevel>4)throw new Error("Invalid armor tier.");for(const c of Object.values(e.weaponUpgrades))if(!t(c)||!r(c.firepower,0,4)||!r(c.handling,0,4)||typeof c.mod!="boolean")throw new Error("Invalid weapon upgrade.");for(const c of Object.values(e.characterUpgrades))if(!r(c,0,4))throw new Error("Invalid character upgrade.");for(const c of Object.values(e.perks))if(!r(c,0,1e4))throw new Error("Invalid perk count.");if(e.hudLayout.scale<.5||e.hudLayout.scale>2)throw new Error("Invalid touch scale.");for(const c of Object.values(e.hudLayout.positions))if(!t(c)||!Number.isFinite(c.x)||!Number.isFinite(c.y)||c.x<0||c.x>100||c.y<0||c.y>100)throw new Error("Invalid touch position.");const l=e.settings;if(!["off","low","medium","high"].includes(l.aimAssistStrength)||!["low","medium","high"].includes(l.graphicsQuality)||![30,60,120].includes(l.fpsCap)||l.volume<0||l.volume>1||l.sensitivity<.4||l.sensitivity>2)throw new Error("Invalid settings.");return e}function Ug(s){const e=document.querySelector("#screen-settings .modal-card"),t=document.createElement("div");t.className="web-tools",t.innerHTML=`<p>Sound starts after a tap. If it stays quiet, check iPhone volume, Silent Mode and audio output. Volume 0 mutes the game.</p>
    <p>Browser storage may be cleared or evicted. Export a backup to Files to protect progress. Home Screen and Safari saves may be separate.</p>
    <div class="btn-row"><button id="btn-export-save" class="btn btn-secondary">EXPORT SAVE</button><button id="btn-persist-save" class="btn btn-secondary">KEEP STORAGE</button></div>
    <p>Import replaces this browser’s campaign. Close other DeadZone tabs first; export your current save before importing.</p>
    <label for="import-save">Import a complete v5 JSON backup</label><input id="import-save" type="file" accept=".json,application/json" />
    <p id="save-status" role="status" aria-live="polite"></p>`,e.append(t);const i=document.getElementById("save-status");(async()=>{try{localStorage.getItem(oc);const r=await navigator.storage?.persisted?.();i.textContent=r?"Persistent storage granted. Keep a backup too.":"Saves stay on this device. Export a backup regularly."}catch{i.textContent="Storage is unavailable. Progress may not survive closing this page. Export your save."}})(),window.addEventListener("deadzone-save-error",()=>{i.textContent="Your last save could not be stored. Export now before closing the game."}),document.getElementById("btn-persist-save").onclick=async()=>{try{const r=await navigator.storage?.persist?.();i.textContent=r?"Persistent storage granted. Keep a backup too.":"Persistent storage was not granted. Export to Files; adding to Home Screen may help."}catch{i.textContent="Persistent storage is unavailable. Export to Files instead."}},document.getElementById("btn-export-save").onclick=()=>{try{const r=JSON.stringify(s.save,null,2);lc(r);const a=URL.createObjectURL(new Blob([r],{type:"application/json"})),o=document.createElement("a");o.href=a,o.download="deadzone100-v5-save.json",document.body.append(o),o.click(),o.remove();const l=()=>{clearTimeout(c),URL.revokeObjectURL(a),window.removeEventListener("pagehide",l)},c=setTimeout(l,1e3);window.addEventListener("pagehide",l,{once:!0}),i.textContent="Backup prepared. Keep the JSON file in Files or another safe location."}catch{i.textContent="Backup could not be prepared. Your current save was left unchanged."}},document.getElementById("import-save").onchange=async r=>{const a=r.target.files[0];if(a)try{if(a.size>eh)throw new Error("Choose a backup smaller than 256 KB.");const o=await a.text(),l=lc(o);if(!confirm(`Replace this browser’s campaign with level ${l.level}, $${l.money}? Export your current save first. The game will reload.`))return;localStorage.setItem(oc,o),location.reload()}catch(o){i.textContent=`Import failed: ${o.message}. Your current save was left unchanged.`}finally{r.target.value=""}}}function Ng(){const s=document.querySelector("#screen-settings .modal-card"),e=document.createElement("p");if(e.className="offline-status",e.setAttribute("role","status"),s.append(e),!("serviceWorker"in navigator)||!window.isSecureContext){e.textContent="Offline play needs HTTPS. Online play is available.";return}e.textContent="Preparing offline play…",navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(t=>{const i=()=>{t.waiting?e.textContent="Update downloaded. Finish playing, then close every DeadZone tab and Home Screen window and reopen to update.":t.active&&(e.textContent="Offline files ready. Open the game once online before travelling. Browser storage can still be cleared; export your save.")},n=()=>{const a=t.installing;a?.addEventListener("statechange",()=>{a.state==="redundant"?e.textContent="Offline download failed. Keep playing online and reopen later to retry.":i()})};t.addEventListener("updatefound",n),n(),i();let r=Date.now();document.addEventListener("visibilitychange",()=>{!document.hidden&&Date.now()-r>3e5&&(r=Date.now(),t.update().catch(()=>{})),i()})}).catch(()=>{e.textContent="Offline storage is unavailable. You can keep playing online; export your save for backup."})}const kg=[["Switchyard","#7ee5e2","#8bbace",36,28,[[-7,-5,6,1],[7,5,6,1],[-6,4,2,3],[6,-4,2,3]]],["East Line","#ffb455","#819ebe",34,30,[[-6,-3,1,7],[6,3,1,7],[-9,6,4,1],[9,-6,4,1]]],["Triage","#89d9ff","#aac7da",34,28,[[-6,0,2,3],[6,0,2,3],[-9,-6,4,1],[9,6,4,1]]],["Isolation","#ff7280","#a8b6cf",32,32,[[-7,-7,4,1],[7,-7,4,1],[-7,6,4,1],[7,6,4,1],[-9,0,2,3],[9,0,2,3]]],["Dry Dock","#ffa45f","#d4ae86",40,28,[[-10,-3,2,3],[10,3,2,3],[-7,5,6,1],[7,-5,6,1]]],["Freight Lift","#fad26d","#bab6a0",34,32,[[-9,0,1,8],[9,0,1,8],[-5,-7,2,3],[5,7,2,3]]],["Cold Storage","#8ef2ff","#91bfff",34,30,[[-8,-5,2,3],[8,5,2,3],[-8,4,1,6],[8,-4,1,6]]],["Core Array","#9ef375","#87bcb1",36,30,[[-11,0,2,3],[11,0,2,3],[-5,0,1,5],[5,0,1,5]]],["Skybridge","#a99fff","#b2b6ff",38,28,[[-8,-5,7,1],[8,-5,7,1],[-11,3,2,3],[11,3,2,3]]],["Landing Pad","#ffc57e","#f7b7b1",38,32,[[-10,5,2,3],[10,5,2,3],[-10,-5,2,3],[10,-5,2,3]]]],Bg=["Central","Riverside","West End","Canal","North Gate","Harbor","Summit","Old City","Red Ridge","Terminus"],zg=[[0,0],[1,0],[0,-1],[1,1],[0,1],[1,-1],[.5,1.5],[1.5,-.5],[.5,-1.5],[1.5,1]];function th(s){const e=Math.floor((s-1)/10),t=(s-1)%10,[i,n,r,a,o,l]=kg[t],[c,h]=zg[e],d=s===100?"Final Extraction":i,u=e%2?-1:1,f=l.map(([g,v,m,p],M)=>({x:u*(g+Math.sign(g)*c),z:v+(M%2?h:-h),w:m,d:p}));return{area:e,slot:t,title:d,accent:n,sky:r,objects:f,district:Bg[e],width:a+2*(e%3),depth:o+2*(Math.floor(e/3)%3)}}function Fg(s,e,t,i,n){const r=n.levelSeed,a=th(r),{width:o,depth:l,accent:c,slot:h,area:d}=a,u=n.modifier==="blackout",f={...t,name:a.title,signText:a.title.toUpperCase(),sectorCode:"S"+(h+1),stencilSub:a.title.toUpperCase(),size:{width:o,depth:l},accentHex:c,ambientSky:a.sky,ambientGround:"#624f52",dirLightIntensity:1.95,dirLightColor:d%2?"#fbd6b8":"#e5f5ff",fogColor:u?"#0a1019":"#132937",fogNear:11,fogFar:42,accentLights:[],partitionWalls:[],hvacUnits:[],batteryRacks:[],crates:[],shelves:[],barrels:[],drains:[],cables:[]};for(const P of a.objects)P.w===2?f[h>=8||h===1?"hvacUnits":"batteryRacks"].push(P):f.crates.push({...P,h:h<4?1.14:1.35,style:"metal"});const g=d%2?-1:1,v=d%3===0?1:-1;for(const P of[-1,1])f.crates.push({x:P*(4.2+d%3*.45),z:(l/2-4)*v*(d%3===1?P:1),w:1.45,h:1.22,d:1.45,style:"wood"}),f.barrels.push({x:P*(o/2-3.2),z:P*g*5});if(d>=3&&f.crates.push({x:-g*(o/2-4.7),z:-v*(l/2-4.6),w:1.5,h:1.16,d:1.5,style:"wood"}),n.modifier==="exploder_frenzy")for(const P of[-1,1])f.barrels.push({x:P*3,z:-P*3},{x:P*2.4,z:P*(l/2-6)});const m=s(e,f,i,{...n,levelSeed:1,modifier:n.modifier==="exploder_frenzy"?null:n.modifier});m.sector=a;const p=m.group,M=new ss(c,u?1.06:1.68);M.position.set(-4,4,-7),p.add(M);const _=document.createElement("canvas");_.width=1024,_.height=768;const S=_.getContext("2d");S.scale(_.width/o,_.height/l),S.translate(o/2,l/2);function w(P,k,C,B){const L=S.createRadialGradient(P,k,0,P,k,C);L.addColorStop(0,B),L.addColorStop(1,B.slice(0,7)+"00"),S.fillStyle=L,S.fillRect(P-C,k-C,C*2,C*2)}const A=[];function E(P,k,C,B,L,W){A.push(new Ke().makeScale(B,L,W).setPosition(P,k,C))}S.lineWidth=.085,S.strokeStyle=c+"bc",S.fillStyle=c+"ad";for(const P of[-1,1]){const k=P*(h<2?2.1:3.2);h<6&&(S.setLineDash(h<2?[]:[.72,.45]),S.beginPath(),S.moveTo(k,-l/2),S.lineTo(k,l/2),S.stroke(),S.setLineDash([]));for(let C=-l/2+2;C<l/2;C+=5)E(P*(o/2-.1),1.8,C,.12,.1,2.6),w(P*(o/2-1),C,4.8,c+"99");for(let C=-2;C<=2;C++)E(C*6,P===1?.85:1.72,P*(l/2-.08),3.7,.12,.08),w(C*6,P*(l/2-.2),4.6,c+"aa");if(h<2){S.fillRect(k+P*.32,-l/2,.055,l);for(let C=-l/2;C<l/2;C+=.55)S.fillRect(k-.03,C,.44*P,.05)}else if(h<4)for(const C of[-4,5])S.fillRect(P*2-.18,C-.65,.36,1.3),S.fillRect(P*2-.65,C-.18,1.3,.36);else if(h<6)for(let C=-8;C<9;C++)S.save(),S.translate(P*2.7,C),S.rotate(P*.52),S.fillRect(-.28,0,.56,.24),S.restore();else if(S.beginPath(),S.arc(0,0,P===1?4.3:4.65,0,Math.PI*2),S.stroke(),h>=8)S.fillRect(P*1.42-.23,-2,.46,4);else for(let C=0;C<16;C++)S.rotate(Math.PI/8),S.fillRect(-.15,4.7,.3,.46)}h>=8&&S.fillRect(-1.42,-.25,2.84,.5);for(const P of a.objects){w(P.x+.43,P.z-.35,2.6,"#010509ee"),w(P.x,P.z+P.d*.6,3,c+"66");const k=P.w===2?h>=8||h===1?1.65:1.55:h<4?1.14:1.35,C=k+.025;if(h<2){for(const B of[-1,1])E(P.x,C,P.z+B*P.d*.4,P.w*.9,.034,.057);for(let B=-1;B<=1;B++)E(P.x+B*P.w*.29,k*.75,P.z+P.d*.5+.01,.32,.095,.05)}else if(h<4){E(P.x,C,P.z,.76,.035,.19),E(P.x,C,P.z,.19,.035,.76);for(const B of[-1,1])E(P.x+B*P.w*.41,C,P.z,.044,.035,P.d*.89)}else if(h<6)for(const B of[-1,1])for(let L=0;L<3;L++)E(P.x+B*(P.w*.5-.16-L*.21),C,P.z,.088,.026,P.d*.94);else if(h<8)for(let B=-2;B<=2;B++)E(P.x,C,P.z+B*P.d*.17,P.w*.67,.026,.08);else for(const B of[-1,1])for(const L of[-1,1])E(P.x+B*P.w*.41,C,P.z+L*P.d*.38,.18,.06,.18)}S.font="bold .36px sans-serif",S.textAlign="center";for(const P of[-1,1]){for(let k=-l/2+3;k<l/2-1;k+=4){const C=P*(o/2-2.3);S.fillStyle=c+"94",S.fillText(a.district.toUpperCase()+"    "+String(r).padStart(2,"0"),C,k,3.2)}for(let k=0;k<18;k++)S.fillStyle=c+(k%4?"4a":"ac"),S.fillRect(P*(2+k*.18),7.6,.09,k%4?.24:.42);w(P*4.4,1.2,4.2,c+"62")}if(r===100){for(let P=0;P<32;P++)S.rotate(Math.PI/16),S.fillStyle=P%4?"#ef9762aa":"#fff7cd",S.fillRect(-.105,4.9,.21,P%4?.34:.64);S.fillStyle="#fff3c9",S.font="bold .58px sans-serif",S.fillText("LAST FLIGHT",0,-3.2)}w(0,5.2,6,c+(u?"66":"98")),S.textAlign="center",S.font="bold .68px sans-serif",S.fillStyle="#f4ebd9cf",S.fillText(a.title.toUpperCase()+"   /   "+String(r).padStart(2,"0"),0,3.25,6.3);const R=new ko(_);R.colorSpace=Zt;const N=new G(new pt(o,l),new Ne({map:R,transparent:!0,depthWrite:!1,opacity:u?.72:.85}));N.rotation.x=-Math.PI/2,N.position.y=.019,p.add(N);const x=new As(new Me,new Ne({color:c}),A.length);A.forEach((P,k)=>x.setMatrixAt(k,P)),p.add(x);const b=m.dispose;return m.dispose=()=>{R.dispose(),x.dispose(),b()},m}function pr(s="survivor",e={}){const t=s==="survivor",i=s==="runner",n=new it,r=[],a=[],o=[],l=[],c=[],h=[],d=(z,$,Q,ne=0)=>{const oe=new Gc;return oe.position.set($,Q,ne),z.add(oe),oe.slot=r.length,r.push(oe),oe},u=d(n,0,.92),f=d(u,0,.11),g=d(f,0,.48,-.018),v=e.coat??(t?3238252:i?12208422:9536368),m=e.dark??(t?1650488:i?4531505:4408139),p=e.skin??(t?11235927:i?15314308:11778469),M=e.trim??(t?16758091:i?16741677:7354172),_=1515820;function S(z,$,Q,ne=0,oe=0,Z=10,te=z){const le=new $e($);z.updateWorldMatrix(!0,!1);const ue=new U().setFromMatrixPosition(z.matrixWorld);for(let De=0;De<Q.length;De++){const[Le,We,et=We,qe=0,F=0,Et=0]=Q[De];for(let Oe=0;Oe<Z;Oe++){const Xe=Oe*2*Math.PI/Z,Ee=a.length/3;if(a.push(ue.x+ne+Et+We*Math.cos(Xe),ue.y+Le,ue.z+oe+qe+et*Math.sin(Xe)),o.push(le.r,le.g,le.b),l.push(z.slot,te.slot,0,0),c.push(1-F,F,0,0),De){const nt=Oe===Z-1?Ee-Z+1:Ee+1;h.push(Ee-Z,Ee,nt-Z,nt-Z,Ee,nt)}}}}function w(z,$,Q,ne,oe,Z,te,le,ue=8){S(z,$,[[-te,.001],[-te*.71,Z*.79,le*.79],[0,Z,le],[te*.71,Z*.79,le*.79],[te,.001]],Q,oe,ue)}const A=i?.78:1;if(S(u,v,[[-.14,.01],[-.11,.217,.158],[0,.211,.15,0,.18],[.14,.18,.123,0,.73],[.26,.205*A,.143,-.012,1],[.4,.254*A,.153,-.018,1],[.49,.262*A,.124,0,1],[.54,.12,.094,0,1],[.55,.02,.02,0,1]],0,0,14,f),S(u,m,[[-.027,.216,.16],[.049,.217,.157]]),S(f,p,[[.365,.085],[.57,.073]]),S(g,p,[[-.019,.012,.017,-.067],[.011,.074,.081,-.045],[.076,.102,.111,-.025],[.141,.114,.128],[.208,.11,.116],[.247,.063,.078],[.26,.006]],0,0,14),w(g,p,0,.092,-.138,.021,.031,.023),t){S(g,m,[[.088,.117,.141],[.154,.134,.159,-.006],[.235,.119,.137],[.284,.055,.069],[.292,.004]],0,0,14),w(g,_,0,.115,-.118,.109,.049,.046),w(g,8773084,0,.126,-.151,.093,.023,.018),w(g,m,0,.041,-.126,.083,.061,.055),w(f,M,0,.455,.041,.197,.087,.164,12),w(g,m,0,.102,.06,.134,.149,.112,12),S(g,3825254,[[.118,.135,.159],[.137,.14,.163]],0,.003,14);for(const z of[-1,1])w(g,_,z*.119,.101,.022,.041,.072,.058);w(g,11070433,0,.136,.171,.04,.012,.006),w(f,2111553,0,.399,.141,.221,.066,.074,12);for(const z of[-1,1])w(f,8740667,z*.104,.382,.17,.022,.07,.069),w(f,6125438,z*.074,.124,.241,.056,.063,.029),w(f,1454906,z*.077,.142,.26,.051,.016,.019),w(u,2439745,z*.215,-.11,.01,.051,.096,.086);S(f,_,[[.003,.09,.04],[.042,.17,.081],[.28,.163,.082],[.365,.105,.061],[.37,.01]],0,.174,12),w(f,v,0,.216,.23,.149,.11,.043),w(f,M,0,.217,.273,.091,.018,.008);for(const z of[-1,1])S(f,m,[[.02,.028,.03,-.116],[.26,.034,.026,-.144],[.4,.039,.038,-.085],[.418,.03,.1]],z*.128),w(u,_,z*.172,.009,-.099,.067,.076,.056)}else{for(const z of[-1,1])w(g,4464938,.048*z,.112,-.121,.047,.037,.023),w(g,16748853,.048*z,.112,-.142,.018,.011,.007),w(f,M,.127*z,.35,-.133,.052,.076,.022);if(w(g,4659235,0,.045,-.13,.05,.023,.01),w(g,m,0,.2,.052,.116,.084,.1),i){for(let z=0;z<5;z++)w(f,15424557,0,.12+z*.067,.153,.042,.046,.062+z*.018);w(g,M,0,.221,.04,.046,.098,.145)}else w(f,m,-.176,.373,.038,.155,.141,.169)}if(s==="brute"){for(const z of[-1,1])w(f,m,.275*z,.39,0,.19,.17,.2),w(f,M,.302*z,.42,.08,.18,.08,.155);w(f,v,0,.265,.15,.28,.28,.18)}else if(s==="spitter"){for(const z of[-1,1])w(g,M,.125*z,-.055,.025,.096,.14,.12);w(f,M,0,.365,.165,.16,.2,.128)}else if(s==="exploder"){w(f,M,0,.16,-.095,.29,.25,.21);for(const z of[-1,1])w(f,16755266,.145*z,.26,.145,.134,.2,.122)}if(e.boss)for(let z=-2;z<=2;z++)w(f,16762461,z*.12,.45,.16,.074,.235-.042*Math.abs(z),.085);function E(z){const $=d(u,z*.111,-.04),Q=d($,0,-.395,.007);S($,m,[[-.802,.059,.069,0,1],[-.722,.069,.066,0,1],[-.578,.087,.101,.023,1],[-.437,.077,.075,0,.95],[-.395,.087,.09,-.015,.5],[-.33,.093,.093,0,.04],[-.135,.111,.126],[.01,.108,.12],[.05,.02]],0,0,9,Q),S(Q,_,[[-.479,.005],[-.473,.093,.157,-.059],[-.41,.093,.155,-.063],[-.366,.077,.1,-.02],[-.292,.082]],0,0,9);const ne=d(f,z*.235*A,.329),oe=d(ne,0,-.302);return S(ne,v,[[-.322,.063],[-.243,.086],[-.09,.102],[0,.093],[.061,.061],[.073,.012]],0,0,9),S(ne,t?m:p,[[-.567,.048,.045,0,1],[-.47,.057,.064,0,1],[-.374,.072,.069,0,.96],[-.302,.069,.068,0,.5],[-.238,.069]],0,0,8,oe),t&&S(ne,M,[[-.175,.096],[-.13,.1]]),w(oe,t?_:p,0,-.595+.302,0,.057,.09,.06),{hip:$,knee:Q,shoulder:ne,elbow:oe}}const R=E(-1),N=E(1),x=new Yt;x.setAttribute("position",new ft(a,3)),x.setAttribute("color",new ft(o,3)),x.setAttribute("skinIndex",new Lo(l,4)),x.setAttribute("skinWeight",new ft(c,4)),x.setIndex(h),x.computeVertexNormals();const b=new Se({vertexColors:!0,roughness:.78}),P=new Y0(x,b);n.add(P),n.updateMatrixWorld(!0),P.bind(new No(r)),P.frustumCulled=!1,P.raycast=()=>{},x.addEventListener("dispose",()=>P.skeleton.dispose());const k=new G(new kr(.51,18),new Ne({color:133387,transparent:!0,opacity:.44,depthWrite:!1}));k.rotation.x=-Math.PI/2,k.scale.y=.68,k.position.y=.022,k.raycast=()=>{},n.add(k);const C={root:n,hips:u,torsoGroup:f,headGroup:g,leftArm:R,rightArm:N,leftLeg:R,rightLeg:N,flashMaterials:[b],setPumpOffset(){},setHeatGlow(){}};if(!t){const z=new G(new Ji(.315,.75,3,8),new Ne({visible:!1}));if(z.position.y=1.02,n.add(z),n.scale.setScalar(i?.96:1.04),e.scale){n.scale.setScalar(e.scale),z.userData.hitbox="body";const $=(Q,ne,oe,Z)=>{const te=new G(new mt(Z,8,6),z.material);te.position.set(0,ne,oe),te.userData.hitbox=Q,n.add(te)};$("head",1.65,-.055,.176),$("leg",.36,0,.24),(s==="exploder"||s==="spitter")&&$("weakspot",1.14,-.24,.19)}return C.warn=k,C}const B=new it;N.elbow.add(B),B.position.set(0,-.301,0);const L=new G(new Ji(.057,.25,4,8),new Se({color:2504262})),W=new G(new Hi(.069,.016,6,14),new Ne);W.rotation.x=Math.PI/2,B.add(L,W);const O=new gt;return B.add(O),C.currentWeaponMesh=B,C.setWeapon=z=>{const $=z==="smg";L.scale.set($?1.35:1,$?1.45:.85,1),L.position.y=$?-.145:-.084,W.position.y=$?-.304:-.172;const Q={shotgun:[1.8,1.16,16744809],rifle:[1.12,1.65,9629340],lmg:[1.92,1.64,13998847],railgun:[1.4,1.95,8109567]}[z];Q&&(L.scale.set(Q[0],Q[1],Q[0]),L.position.y=-Q[1]*.102,W.position.y=-Q[1]*.209),O.position.y=W.position.y-.08,W.material.color.set(e.cell??Q?.[2]??($?7274495:16759383)),e.shell&&L.material.color.set(e.shell)},C.getMuzzleWorldPosition=z=>O.getWorldPosition(z),C.setWeapon("pistol"),C}function cc(s,e,t,i,n,r=0){const a=Math.hypot(e,t),o=Math.min(1,a/Math.max(i,.001)/4.4);if(s.phase=(s.phase||0)+Math.min(.68,a*3.32),r){s.root.rotation.y=Math.atan2(-e,-t),s.hips.rotation.x=r*2*Math.PI,s.hips.position.y=.92-.38*Math.sin(Math.PI*r);for(const u of[s.leftArm,s.rightArm])u.shoulder.rotation.x=2.3;return}const l=e/Math.max(.001,a),c=t/Math.max(.001,a),h=-l*Math.sin(n)-c*Math.cos(n),d=l*Math.cos(n)-c*Math.sin(n);s.hips.position.y=.92+o*(.018-.026*Math.cos(2*s.phase));for(const[u,f]of[[s.leftLeg,1],[s.rightLeg,-1]]){const g=f*Math.sin(s.phase)*o,v=Math.max(0,f*Math.cos(s.phase))*.88*o;u.hip.rotation.set(g*h*.61+v*.49,0,g*d*.47),u.knee.rotation.x=-v-.046}}const Og=[{room:"Ticket hall",task:"Restore the ticket gates",x:0,z:21,seconds:23},{room:"Ticket hall",task:"Power the service lift",x:3,z:14,seconds:27},{room:"Service passage",task:"Reset the breakers",x:-1.7,z:5,seconds:26},{room:"Service passage",task:"Release the shutters",x:1.7,z:-5,seconds:30},{room:"Platform 03",task:"Send the distress call",x:-4,z:-16,seconds:30},{room:"Platform 03",task:"Keep the rescue signal live",x:3,z:-22,seconds:36},{room:"Platform 03",task:"Board the rescue train",x:0,z:-27,seconds:3}];function yo(s,e,t){const i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);const n=new ko(i);return n.colorSpace=Zt,n.anisotropy=2,n}function Hg(){return yo(768,1920,(s,e,t)=>{let i=309;const n=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;s.fillStyle="#233035",s.fillRect(0,0,e,t),s.translate(e/2,t/2),s.scale(32,32);for(let a=-30;a<30;a++){const o=Math.abs(a)<10;for(let l=-12;l<12;l+=o?1:2){const c=24+n()*6;if(s.fillStyle="hsl("+(o?188:196)+" 12% "+c+"%)",s.fillRect(l+.012,a+.012,o?.979:1.978,.973),s.fillStyle="#cbe0e326",s.fillRect(l+.02,a+.02,.97,.023),n()<.19){s.beginPath(),s.moveTo(l,a+.1);for(let h=1;h<=5;h++)s.lineTo(l+h*.18,a+.2+h*.09+n()*.24);s.lineWidth=.016,s.strokeStyle="#181e2390",s.stroke()}}}const r=(a,o,l,c)=>{const h=s.createRadialGradient(a,o,.03,a,o,l);h.addColorStop(0,c),h.addColorStop(1,"transparent"),s.fillStyle=h,s.fillRect(a-l,o-l,2*l,2*l)};s.fillStyle="#d09c50";for(const a of[-1,1]){s.fillRect(a*2.36,-11,.072,23),s.fillRect(a*6.8,10,.1,20),s.fillRect(-12,-26.7+a*.26,24,.09);for(let o=-12;o<12;o+=.28)s.fillRect(o,-26.8,.16,.2);for(let o=-8;o<10;o+=4)r(4*a,o,4.6,"#030b11f5");for(let o=-28;o<30;o+=4)r(11*a,o,6,"#020813ee")}for(let a=0;a<4800;a++){const o=n()*24-12,l=n()*60-30;s.fillStyle=n()<.08?"#e2e3c853":"#05080836",s.fillRect(o,l,.03+n()*.16,.012+n()*.052)}for(const a of[-1,1]){for(const o of[18,23])r(5.6*a+.4,o-.46,2.25,"#06131ced");for(const o of[25,13,-14,-23])r(8.65*a+.42,o-.38,2.3,"#020a0fef");for(const o of[-18,-24])for(let l=-1;l<=1;l++)r(6.7*a+l,o-.35,1.23,"#021320dc");for(let o=0;o<3;o++)r((3.7+o*1.65)*a+.12,15.53,1.42,"#011319b2");for(let o=0;o<56;o++)s.save(),s.translate((2.6+n()*6.1)*a,n()*57-27),s.rotate(n()*4),s.fillStyle=o%2?"#aa9a76ac":"#677d7bca",s.fillRect(0,0,.19+n()*.13,.35),s.fillStyle="#1a3538ba",s.fillRect(.021,.091,.137,.04),s.restore()}s.globalCompositeOperation="screen";for(let a=-28;a<30;a+=5.25)r(Math.sin(a)*1.9,a,4.7,a<10&&a>-10?"#c274325e":"#54b4be6b");for(const a of[-1,1])for(let o=-27;o<29;o+=7)r(a*(Math.abs(o)<10?3.6:8),o,3.4,"#f3944066");s.globalCompositeOperation="source-over",s.textAlign="center",s.font="bold .77px sans-serif";for(const[a,o]of[[25,"01   /   TICKETS"],[10.7,"02   /   SERVICE"],[-11.7,"03   /   PLATFORM"],[-25.1,"STAND CLEAR"]])s.fillStyle="#f5db9eac",s.fillText(o,0,a);s.strokeStyle="#aefde492",s.lineWidth=.07;for(let a=-24;a<25;a+=3)s.beginPath(),s.moveTo(-.31,a),s.lineTo(0,a-.24),s.lineTo(.31,a),s.stroke()})}function Vg(s){const e=new it,t=[],i=[],n=[],r=[];s.add(e),s.background=new $e(529696),s.fog=new Uo(1123378,.034);const a=new Oo(13233663,9005923,1.85),o=new ss(16770243,2.12);o.position.set(-5,8,4);const l=new ss(8121343,2.1);l.position.set(1,2,-6),e.add(a,o,l);const c=(C,B=!0)=>(n.push(C),B?new Ne({map:C,toneMapped:!1}):new Se({map:C,roughness:.77})),h=new G(new pt(24,60),c(Hg(),!1));h.rotation.x=-Math.PI/2,e.add(h);const d=[[],[]],u=new Me,f=new Ne({visible:!1});function g(C,B,L,W,O,z,$,Q=0){d[Q].push([C,B,L,W,O,z,$])}function v(C,B,L,W,O=1.4){const z={active:!0,minX:C-L/2,maxX:C+L/2,minZ:B-W/2,maxZ:B+W/2};t.push(z);const $=new G(u,f);return $.position.set(C,O/2,B),$.scale.set(L,O,W),e.add($),i.push($),g(C,.011,B,L+.33,.012,W+.34,1516070),{col:z,mesh:$}}const m=3844012,p=1123636,M=4348770,_=15178053,S=9961460;function w(C,B,L,W,O,z,$,Q=!1){const ne=yo(512,128,(Z,te,le)=>{Z.fillStyle="#0c2027",Z.fillRect(0,0,te,le),Z.fillStyle=Q?"#ffb958":"#70e4e0",Z.fillRect(0,0,12,le),Z.font="bold 53px sans-serif",Z.fillText(z,30,65,462),Z.font="bold 24px sans-serif",Z.fillStyle="#e8eee0",Z.fillText($,33,106)}),oe=new G(new pt(W,O),c(ne));oe.position.set(C,B,L),e.add(oe)}for(const C of[-1,1]){for(let L=-29;L<30;L+=2){const W=Math.abs(L)<10,O=C*(W?4.6:11.94);if(g(O,1.55,L,.32,3.1,1.98,p),g(O-C*.19,.85,L,.09,1.45,1.94,M),g(O-C*.25,1.48,L,.05,.13,1.98,W?_:m),g(O-C*.32,1.7,L-.92,.22,3.4,.15,p),g(O-C*.34,.21,L,.12,.08,1.7,W?_:S,1),(L+29)%4===0&&g(O-C*.27,2.6,L,.14,.16,1.38,16769706,1),W)for(let z=0;z<3;z++)g(O-C*.29,1.85+z*.18,L,.135,.135,2,z===0?_:M)}v(C*8.06,0,7.88,20,3.6),v(C*11.77,0,.46,60,3.6);for(const L of[10,-10]){g(C*7.43,1.17,L,8.86,2.34,.5,p),g(C*7.43,2.34,L,8.86,.14,.55,m),v(C*7.43,L,8.86,.58,2.4);for(let W=0;W<8;W++)g(C*(3.4+W),1.12,L+.29,.96,1.93,.1,M);g(C*3.09,1.27,L,.38,2.54,.74,p),g(C*3.09,1.67,L+.39,.21,1.2,.03,S,1)}for(const L of[18,23])v(C*5.6,L,1.68,1.25,2),g(C*5.6,1,L,1.6,2,1.16,p),g(C*5.6,1.96,L,1.67,.16,1.2,_),w(C*5.6,1.35,L+.59,1.5,.53,"TICKETS","LINE 03   /   B1",!0),g(C*5.6,.69,L+.61,.83,.14,.16,M);for(const L of[3.7,5.35,7])v(C*L,16,.53,1.9),g(C*L,.6,16,.51,1.2,1.88,M),g(C*L,1.19,16,.54,.11,1.71,p),g(C*L,1.26,16.55,.34,.03,.4,S,1);for(const L of[25,13,-14,-23]){const W=C*8.65;v(W,L,1.14,1.14,3.3),g(W,1.63,L,1,3.26,1,M);for(const O of[.15,1.9,3.13])g(W,O,L,1.08,.18,1.08,O===1.9?_:p);g(W-C*.52,1.21,L,.04,.93,.21,S,1)}for(const L of[-18,-24]){const W=C*6.7;v(W,L,3.2,.91);for(let O=-1;O<2;O++)g(W+O,.52,L,.95,.15,.85,m),g(W+O,.87,L-.37,.95,.74,.13,M),g(W+O,.25,L,.1,.51,.61,p)}const B=3*C;v(C*3.72,B,1.14,2.12,1.85),g(C*3.72,.93,B,1.12,1.86,2.07,M);for(let L=0;L<7;L++)g(C*3.14,.9+L*.1,B,.05,.047,1.49,p);w(C*5.42,1.51,10.38,3.91,1,"02   SERVICE","NORTHBOUND    ↑"),w(C*5.42,1.51,-9.62,3.91,1,"03   PLATFORM","RESCUE LINE    ↑",!0)}for(const C of[10,-10]){const{mesh:B,col:L}=v(0,C,6,.48,1.8),W=new G(u,new Se({color:p}));W.scale.set(6,1.46,.35),W.position.set(0,.73,C),e.add(W);const O=new G(u,new Ne({color:16746074}));O.scale.set(6,.08,.39),O.position.set(0,1.47,C),e.add(O),r.push(()=>{L.active=!1,i.splice(i.indexOf(B),1),W.visible=O.visible=!1})}v(0,-29,24,2,4),g(0,1.74,-29,24,3.48,1.95,11387070),g(0,1.99,-28.01,24,1.46,.08,p),g(0,.98,-27.96,24,.3,.04,_);for(let C=-5;C<=5;C++){const B=C*2.18;if(C%4===0){for(const L of[-1,1])g(B+L*.51,1.45,-27.91,.99,2.9,.1,3426638),g(B+L*.51,1.88,-27.84,.71,1.1,.06,9623503,1);g(B,2.94,-27.88,2.04,.08,.16,S,1)}else g(B,2,-27.94,1.91,1.04,.1,C%3===0?3757154:14270348,1),g(B,2,-27.84,.069,1.06,.08,p)}w(0,3.46,-27.65,4.35,1.02,"03   EVACUATION","LAST TRAIN   /   23:40",!0);for(const C of[-1,1]){for(let B=0;B<8;B++){const L=(5.32+B*.7)*C;g(L,.095,0,.44,.16,19.1,B%2?728613:1650487),B<3&&g(L,.22,0,.11,.14,18.95,B===0?9590578:4413020)}for(let B=-8;B<=8;B+=4)g(7.6*C,.39,B,6,.24,.22,p),g(5.7*C,.56,B,1.5,.09,.14,9653287,1);for(const B of[18,23]){const L=C*5.6;g(L,2.06,B,1.39,.028,.98,M);for(let W=-2;W<3;W++)g(L+W*.19,2.083,B,.066,.034,.6,p);g(L,1.4,B+.603,1.42,.033,.047,_,1)}for(const B of[-18,-24])for(let L=-1;L<2;L++){const W=C*6.7+L;g(W,.66,B-.24,.9,.24,.17,m),g(W+.43,.66,B,.055,.19,.62,M)}}const A=yo(1536,256,(C,B,L)=>{let W=91;const O=()=>(W=Math.imul(W,1664525)+1013904223>>>0)/4294967296;for(let z=0;z<11;z++){const $=z*139.6,Q=C.createLinearGradient(0,42,0,146);Q.addColorStop(0,"#1a2635cc"),Q.addColorStop(.42,"#d3f5e115"),Q.addColorStop(1,"#13232eef"),C.fillStyle=Q,C.fillRect($+6,47,128,108);for(let ne=0;ne<6;ne++)C.fillStyle="#0c1f2bcc",C.fillRect($+14+ne*19,116+O()*11,16,25);if(C.fillStyle="#101e2aae",C.fillRect($+12,54,116,4),C.fillRect($+31,57,2,73),C.fillRect($+102,57,2,73),C.fillStyle="#eeffdb",C.fillRect($+22,55,47,2),C.fillStyle="#edfef124",C.beginPath(),C.moveTo($+45,53),C.lineTo($+70,53),C.lineTo($+102,131),C.lineTo($+87,131),C.fill(),C.fillStyle="#07172285",C.fillRect($+1,0,2,L),z%4!==1){C.fillStyle="#1b273a",C.fillRect($+9,191,117,4);for(let ne=0;ne<11;ne++)C.fillRect($+27+ne*6,208,3,18)}}for(let z=0;z<4800;z++){const $=O()*B,Q=O()*L;C.fillStyle=z%3?"#1c120e29":"#fefbda18",C.fillRect($,Q,.4+O(),O()**4*52)}for(let z=0;z<7;z++)C.fillStyle="#0a141ce8",C.fillRect(0,5*z,B,2);C.fillStyle="#192933",C.fillRect(0,239,B,16)}),E=c(A);E.transparent=!0,E.depthWrite=!1;const R=new G(new pt(24,3.48),E);R.position.set(0,1.74,-27.78),e.add(R);for(const C of[-1,1])g(C*1.19,1.52,-27.75,.08,3,.07,p),g(C*1.19,1.83,-27.69,.038,1.93,.03,S,1),g(C*.19,1.22,-27.71,.064,.55,.055,_),g(C*2.75,3.52,-28.18,1.7,.16,.35,p),g(C*2.75,3.52,-27.98,1.54,.068,.1,16770989,1);const N=new G(u,new Ne({color:12648428}));N.position.set(0,1.42,-27.6),N.visible=!1,e.add(N);for(const[C,B]of d.entries()){if(!B.length)continue;const L=new As(u,C?new Ne:new Se({roughness:.65}),B.length);B.forEach(([W,O,z,$,Q,ne,oe],Z)=>{L.setMatrixAt(Z,new Ke().makeScale($,Q,ne).setPosition(W,O,z)),L.setColorAt(Z,new $e(oe))}),e.add(L)}const x=new it;e.add(x);const b=new G(new Qi(1.37,1.46,48),new Ne({color:7405542,side:Ht}));b.rotation.x=-Math.PI/2,x.add(b);const P=new G(new kr(1.36,36),new Ne({color:4517583,transparent:!0,opacity:.22,depthWrite:!1}));P.rotation.x=-Math.PI/2,x.add(P);const k=new ns(5898207,6,4.3);return k.position.y=1.2,x.add(k),x.position.set(0,.034,21),e.updateMatrixWorld(!0),{group:e,colliders:t,bulletBlockers:i,gates:r,portal:N,beacon:x,ring:b,wash:P,id:"first-contact",width:24,depth:60,barrels:[],destructibleCrates:[],flickerLights:[],spawnPoints:[],dispose(){s.remove(e),n.forEach(C=>C.dispose()),e.traverse(C=>{C.isInstancedMesh&&C.dispose()})}}}const Ss={pistol:"Ember",smg:"Echo"},Wn=s=>JSON.parse(JSON.stringify(s)),mr=matchMedia("(prefers-reduced-motion: reduce)"),oi=s=>document.getElementById(s),mn=(s,e)=>{const t=oi(s);t.textContent!==e&&(t.textContent=e)};function bi(s,e,t,i,n,r="sine",a=0){const o=s.ctx;if(!o||o.state!=="running"||!s.volume)return;const l=o.createOscillator(),c=s._gain(0),h=o.currentTime+a;l.type=r,l.frequency.setValueAtTime(e,h),l.frequency.exponentialRampToValueAtTime(t,h+i),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(n*s.volume,h+.007),c.gain.exponentialRampToValueAtTime(1e-4,h+i),l.connect(c),l.addEventListener("ended",()=>c.disconnect(),{once:!0}),l.start(h),l.stop(h+i+.01)}function Gg(s,e,t){const i=s.save,n=(i.highestLevel>1||i.level>1)&&new URLSearchParams(location.search).has("trial");let r=n||!1||i.level===1;const a=oi("iphone-viewport");a.classList.toggle("sectors",!r);function o(y,I,Y){const K=y[I];return y[I]=Y,K.bind(y)}let l=0,c=0,h=!1,d=0,u=0,f,g=0,v,m,p,M=!1,_=0,S=0;const w=s.cameraRig,A=s.ammoState,E=new U,R=new U;n&&(s.save=Wn(i));const N=s.save,x=o(rt,"save",y=>{if(!(n&&(y===N||y===f))){if(!r||y!==f)return x(y);i.settings=Wn(f.settings),i.hudLayout=Wn(f.hudLayout),x(i)}});s.backupProfile=i;function b(){s._clearWorld(),p=s.arena=Vg(s.scene),m=s.playerRig=pr(),s.scene.add(m.root),s.laserBeam.visible=s.laserDot.visible=!1,s.flashlight.intensity=0,s.vfx.setArenaAtmosphere("subway",24,60)}b();function P(){if(M||s.previewGroup)return;const y=s.camera.aspect<1,I=s.camera;m.root.position.set(y?.16:1.26,0,-23.3),m.root.rotation.y=.77,m.rightArm.shoulder.rotation.x=.52,m.leftArm.shoulder.rotation.x=.24,m.torsoGroup.rotation.y=.17,p.beacon.visible=!1,I.fov=y?51:41,I.position.set(y?.35:.24,1.26,y?-19.4:-19.72),I.lookAt(y?.12:-.19,y?.57:1.19,-23.7),I.updateProjectionMatrix()}P();const k=o(s,"_onResize",()=>{k(),P()}),C=o(e,"showTitle",()=>{C(),P()});o(zi,"createZombie",(y,I,Y)=>{if(r)return pr(y);const K={brute:15307573,spitter:11923521,exploder:16737583}[y];return pr(y,{scale:I.scale*(Y?1.27:1),boss:!!Y,trim:K,coat:K?I.clothColor:void 0,skin:K?I.skinColor:void 0})});{const y=o(zi,"createSurvivor",(Y,K)=>{if(s.previewGroup)return y(Y,K);const q=K.outfits.find(se=>se.id===Y.outfit),ce=K.gunSkins.find(se=>se.id===Y.gunSkin);return pr("survivor",{coat:Y.outfit==="swat"?void 0:q?.torso,dark:q?.pants,skin:K.skinTones.find(se=>se.id===Y.skin)?.color,trim:Y.outfit==="swat"?void 0:q?.trim,cell:Y.gunSkin==="default"?void 0:ce?.accent,shell:ce?.primary})}),I=o(jc,"build",(...Y)=>Fg(I,...Y))}const B=o(s,"getWeaponDef",y=>{const I=B(y);return r&&Ss[y]?{...I,name:Ss[y],shortName:Ss[y],tracerColor:y==="smg"?"#6dfffa":"#ffb54b"}:I});o(e,"renderWeaponBar",(y,I)=>{const Y=oi("weapon-bar");Y.replaceChildren();for(const K of y){const q=document.createElement("button");q.className="wbar-btn"+(I===K?" active":""),q.textContent=r?Ss[K]:B(K).shortName,q.setAttribute("aria-label",r?Ss[K]:B(K).name),q.setAttribute("aria-pressed",String(I===K)),q.onclick=()=>{s.mode==="playing"&&K!==s.save.equippedWeapon&&s.equipWeapon(K)},Y.append(q)}});const L=o(s,"getWeaponStats",y=>r?{...L(y),range:6.45}:L(y)),W=o(e,"updateHUD",y=>{const I=[y.hp,y.armor,y.grenades,y.sentries,y.remaining,y.mag,y.reserve,y.isReloading,y.weaponName,y.medkits,y.rollReadyRatio].join("/");I!==e.contactKey&&(e.contactKey=I,W(y))}),O=o(s,"_evaluateCrosshairAndAim",(y,I,Y)=>{O(y,I,Y);const K=Math.min(s._aimPoint.distanceTo(s.playerPos),s.aimTargetZombie?6.5:3.75);R.set(s.playerPos.x-Math.sin(s.playerYaw)*K,1.15,s.playerPos.z-Math.cos(s.playerYaw)*K).project(s.camera),s._aimScreenX=(R.x*.5+.5)*Dt(),s._aimScreenY=(.5-R.y*.5)*Ut(),s.laserBeam.visible=s.laserDot.visible=!1,m.root.rotation.y=s.playerYaw}),z=o(s.input,"sample",()=>{const y=z();if(!y.hasMouseAim){const I=s.input;if(I.aimTouchId!==null&&I.aimTouchId===ne){const Y=I.aimLastX-$,K=I.aimLastY-Q;if(Math.hypot(Y,K)>Math.max(5,10/I.sensitivity)){const q=s.playerYaw-Math.atan2(-Y,-K);y.lookDeltaX=Math.atan2(Math.sin(q),Math.cos(q))}else y.lookDeltaX=0}}return y});let $=0,Q=0,ne=null;const oe=()=>{$=s.input.aimLastX,Q=s.input.aimLastY,ne=s.input.aimTouchId};oi("touch-aim-zone").addEventListener("touchstart",oe,{passive:!0}),o(s.audio,"playShot",y=>{const I={shotgun:168,rifle:486,lmg:320,railgun:1140}[y];I?(bi(s.audio,I,I*.21,.21,.14,"triangle"),bi(s.audio,I*1.4,I*.6,.18,.07,"sine",.042)):y==="smg"?(bi(s.audio,780,163,.118,.12,"triangle"),bi(s.audio,227,82,.13,.12)):(bi(s.audio,264,49,.26,.28,"triangle"),bi(s.audio,1300,370,.12,.055,"sine",.017))}),o(s.audio,"playReload",()=>{const y=f.equippedWeapon==="smg";bi(s.audio,y?330:220,y?700:440,.19,.09,"triangle"),bi(s.audio,y?700:440,y?1100:620,.21,.07,"triangle",.18)});const te=o(s.vfx,"spawnMuzzleFlash",(y,I)=>{te(y,I,f.equippedWeapon==="smg"?.45:.81),s.vfx.flashLight.intensity=mr.matches?0:2.4});o(s.vfx,"spawnBloodPool",()=>{}),o(s.vfx,"spawnBloodBurst",y=>s.vfx._spawnParticles(y,6,15904621,3,1.5,8,.63,.27)),o(s.vfx,"spawnDamageNumber",()=>{});const le=o(s,"_killZombie",(y,I,Y,K,q)=>{r&&(y.reward=g++<6?18:0),le(y,I,!1,K,q),y.rig.warn.material.color.setHex(133387),s.hitStopTimer=0}),ue=o(s,"_resolveCircleColliders",(y,I)=>{const Y=y.x,K=y.z,q=ue(y,I);if(q&&(ue(y,I),y===s.playerPos)){const ce=y.x-Y,se=y.z-K,he=ce*ce+se*se,Pe=ce*s.playerVelX+se*s.playerVelZ;he>1e-9&&Pe<0&&(s.playerVelX-=ce*Pe/he,s.playerVelZ-=se*Pe/he)}return q}),De=o(s,"performKnife",()=>{r||De()});function Le(y){if(s.rollTimer>0)return;const I=y.pos.x-s.playerPos.x,Y=y.pos.z-s.playerPos.z,K=s.playerRadius+y.radius+.18;if(I*I+Y*Y>=K*K)return;const q=I||Y?Math.atan2(I,Y):y.yaw;for(const ce of[0,.65,-.65,1.3,-1.3,1.95,-1.95,Math.PI]){const se=s.playerPos.x+Math.sin(q+ce)*K,he=s.playerPos.z+Math.cos(q+ce)*K;if(R.set(se,0,he),!s._resolveCircleColliders(R,y.radius)){y.pos.x=y.rig.root.position.x=se,y.pos.z=y.rig.root.position.z=he;break}}}const We=o(s,"_updateZombies",y=>{for(const I of s.zombies){if(I.state!=="alive")continue;I.prevX=I.pos.x,I.prevZ=I.pos.z;const Y=I.pos.distanceTo(s.playerPos),K=I.typeId==="runner";if(!r&&(I.isBoss||I.ranged||I.typeId==="exploder"||p.supplyCrate?.alive&&I.pos.distanceToSquared(p.supplyCrate.pos)<Y*Y*.65))continue;I.attackTimer=r?10:.12;const q=r?1.65:I.attackRange;Y<q&&I.telegraphTimer<=0&&I.rest<=0&&(I.telegraphTimer=K?.48:.79,I.pendingAction=()=>{I.attackAnim=1,I.rest=r?K?1.08:1.48:I.attackCooldown,I.state==="alive"&&I.pos.distanceTo(s.playerPos)<q+.11&&s._hasLineOfSight(I.pos.x,1,I.pos.z,s.playerPos.x,1,s.playerPos.z,q+.11)&&s._damagePlayer(I.damage,I.pos)}),I.rest-=y}We(y);for(const I of s.zombies){if(I.state!=="alive")continue;Le(I);const Y=I.telegraphTimer>0,K=I.rig.warn;K.material.color.setHex(Y?16735784:133387),K.scale.set(Y?2.15:1,Y?2.15:.68,1),K.material.opacity=Y?.67:.44,!I.isCrawler&&(cc(I.rig,I.pos.x-I.prevX,I.pos.z-I.prevZ,y,I.yaw),I.typeId==="runner"?I.rig.torsoGroup.rotation.x+=.22:I.typeId==="brute"?I.rig.torsoGroup.rotation.z=.12*Math.sin(I.animPhase*.72):I.typeId==="spitter"?I.rig.torsoGroup.rotation.x+=.13*Math.cos(I.animPhase):I.rig.torsoGroup.rotation.z=.135+.08*Math.sin(I.animPhase))}});function et(){const y=l>0&&(u+l)%3===1,I=l===0?2.24:l===1?4.65:l<4?2.4:4.2,Y=l===1&&u%2?20:l<2?11.7:l===3&&u%2?2.8:l<4?-8.65:l===5&&u%2?-15:-26;let K=l===0&&u===0?0:I*(u%2?-1:1);Math.hypot(s.playerPos.x-K,s.playerPos.z-Y)<4&&(K=-K);const q=new U(K,0,Y);q.distanceTo(s.playerPos)<3.6&&(q.z+=7),l<2&&q.z<12&&Math.abs(q.x)>3&&(q.z=12),s._spawnNextZombie(y?"runner":"walker",q);const ce=s.zombies.at(-1);ce.rest=.35,ce.speed*=y?.84:.76,ce.damage=y?7:9,u++}function qe(y){l=y,v=Og[y],c=0,h=!1,u=0,d=.15,p.beacon.position.set(v.x,.035,v.z),(y===2||y===4)&&(p.gates[y===2?0:1](),s.pathfinder.rebake(p.colliders),s.playerHp=Math.min(s.playerMaxHp,s.playerHp+35))}function F(y){l===6&&(p.portal.visible=!0,p.portal.scale.set(mr.matches?2:Math.min(2,p.portal.scale.x+y*2),2.8,.04));const I=Math.hypot(s.playerPos.x-v.x,s.playerPos.z-v.z);let Y=0,K=1/0,q=null;for(const he of s.zombies){if(he.state!=="alive")continue;Y++;const Pe=s.playerPos.distanceTo(he.pos);Pe<K&&(K=Pe,q=he)}if(Et(q,K),!h&&I<1.6&&(h=!0,bi(s.audio,390,780,.43,.15)),h&&(I<5.5&&(c=Math.min(v.seconds,c+y)),l===6&&I>=1.6&&(c=0,h=!1),d-=y,l<6&&d<=0&&c<v.seconds-2&&Y<3&&u<4+l&&(et(),d=Math.max(3.5,6.2-l*.49)),c>=v.seconds&&Y===0)){if(bi(s.audio,500,1050,.44,.13),l===6){Ue();return}qe(l+1);return}const ce=c/v.seconds;p.wash.scale.setScalar(.1+.9*ce),p.ring.material.color.setHex(h?16626772:7864305),E.set(v.x-s.playerPos.x,0,v.z-s.playerPos.z),oi("fc-arrow").style.transform="rotate("+Math.atan2(E.x,-E.z)+"rad)",oi("fc-arrow").style.visibility=h&&I<(l===6?1.6:5.5)?"hidden":"visible",mn("fc-room","0"+(1+Math.floor(Math.min(5,l)/2))+"   /   "+v.room.toUpperCase()),mn("fc-task",h?ce>=1?"Clear the remaining infected":I>=5.5?"Return to the signal":v.task+" · "+Math.ceil(v.seconds-c)+"s":v.task+" · "+Math.ceil(I)+" m"),oi("fc-meter").style.transform="scaleX("+ce+")";let se="";h?l===0&&c<12?se=f.settings.autoFire?"Right thumb · Drag toward a threat":"Right thumb to aim · Hold FIRE":l===0&&c<20?se="Tap Echo to switch · Tap RLD to recharge":l===1&&s.playerHp<45&&f.medkits?se="Tap MED to recover":l===1&&K<2.5?se="Orange warning · Roll away, then turn":l===1&&c<10?se="Drag on the right to turn · Watch both sides":l===2&&c<7?se="Stay near the signal while it charges":l===3&&c<5?se="Look behind you · Watch the red arrows":l===4&&c<5?se="Rescue line open · Stay near the signal":l===5&&c<6?se="Last call · Watch both ends of the platform":s.playerHp<45&&f.medkits&&(se="Tap MED to recover"):se=l===0?"Left thumb · Move to the light":l===6?"Stay in the ring to board":"Follow the arrow to the next signal",mn("fc-hint",se)}function Et(y,I){const Y=oi("fc-threat");Y.hidden=!0,y&&I<9&&(R.copy(y.pos).setY(1.1).project(s.camera),(Math.abs(R.x)>.89||R.y<-.79||R.y>.9)&&(Y.hidden=!1,Y.style.left=50+Math.max(-37,Math.min(37,R.x*45))+"%",Y.style.top=50+Math.max(-28,Math.min(29,-R.y*42))+"%",Y.style.transform="rotate("+Math.atan2(R.x,R.y)+"rad)"))}let Oe=0;function Xe(y){Oe+=y;const{level:I,modifier:Y,title:K}=s.levelConfig;let q=1/0,ce=null,se=0,he=null;for(const H of s.zombies){if(H.state!=="alive")continue;se++,H.isBoss&&(he=H);const fe=H.pos.distanceTo(s.playerPos);fe<q&&(q=fe,ce=H)}Et(ce,q);const Pe=p.extractionZone,ae=p.supplyCrate,me=se+s.zombiesToSpawn.length,Re=Pe&&Pe.progress<100?Pe:ae?.alive?ae:null,Ie=Re?.pos||ce?.pos,_e=oi("fc-arrow");_e.style.visibility=Ie?"visible":"hidden",Ie&&(_e.style.transform="rotate("+Math.atan2(Ie.x-s.playerPos.x,s.playerPos.z-Ie.z)+"rad)"),mn("fc-room",String(I).padStart(2,"0")+"   /   "+p.name.toUpperCase());const Ge=Pe&&Pe.progress<100?"Hold relay "+Math.floor(Pe.progress)+"%":ae?.alive?"Defend "+Math.ceil(ae.hp/4)+"%":me?"Clear sector":"Sector clear";mn("fc-task",Ge+(me?"  ·  "+me+" left":"")),oi("fc-meter").style.transform="scaleX("+(Pe?Pe.progress/100:ae?ae.hp/400:Math.max(0,1-me/s.totalLevelZombies))+")";const ze=oi("fc-hint");let Je="";he?Je=he.name+"   /   "+Math.ceil(he.hp/he.maxHp*100)+"%":s.playerHp<35&&f.medkits?Je="Tap MED to recover":Oe<4.5?Je={blackout:"Power down · Watch the perimeter",runner_rush:"Rush · Watch both sides",exploder_frenzy:"Volatile infected · Avoid orange rings",defend_crate:"Protect the blue supply drop · +$150",hold_zone:"Stand in the blue ring to charge it"}[Y]||(s.levelConfig.isBossLevel?K:p.sector.district+"  /  "+p.name):!me&&Pe&&Re===Pe?Je="Follow the arrow to finish charging":ae&&!ae.alive&&(Je="Supply drop lost"),ze.classList.toggle("boss-warning",!!he),mn("fc-hint",Je)}{const y=o(s,"_spawnNextZombie",(...Y)=>{const K=s.zombies.length;if(y(...Y),r||K===s.zombies.length)return;const q=s.zombies.at(-1);q.rest=.35;const ce=3+p.sector.slot%4,se=s.totalLevelZombies-s.zombiesToSpawn.length;Y.length||(s.levelConfig.spawnInterval=p.cadence*(se%ce===0?1+.16*(ce-1):.84))}),I=o(s,"startLevel",(Y=s.save.level)=>{if(Y===1)return i.highestLevel>1?location.assign("?trial"):nt();M=!0,r=!1,f=i,a.classList.add("sectors"),s.cameraRig=new xo(s.camera),mr.matches&&(s.cameraRig.addShake=()=>{}),s.input.hasMouseAim=!1,e.contactKey=null,I(Y),m=s.playerRig,p=s.arena,p.cadence=s.levelConfig.spawnInterval,s.levelConfig.arenaName=p.name,s.cameraRig.heightAbove=s.camera.aspect<1?10.8:8.65,s.cameraRig.distanceBack=s.camera.aspect<1?8.85:8.3,s.cameraRig.lookAheadDist=1.62,s.cameraRig.snapTo(s.playerPos,0),Oe=0,Xe(0)})}const Ee=o(s,"_updatePlaying",(y,I)=>{_=s.playerPos.x,S=s.playerPos.z,!s.input.joyVecX&&!s.input.joyVecY&&!s.input.keys.size&&!s.rollTimer&&(s.playerVelX*=Math.exp(-15*y),s.playerVelZ*=Math.exp(-15*y));const Y=s.cameraRig;if(Y.heightAbove=s.camera.aspect<1?10.8:8.65,Y.distanceBack=s.camera.aspect<1?8.85:8.3,Y.lookAheadDist=1.62,Ee(y,I),s.mode!=="playing")return;cc(m,s.playerPos.x-_,s.playerPos.z-S,y,s.playerYaw,s.rollTimer?1-s.rollTimer/s.rollDuration:0);const K=f.equippedWeapon==="smg";if(s.isReloading){const q=Math.sin(Math.PI*s.reloadTimer/s.reloadDuration);m.rightArm.shoulder.rotation.z=q*(K?-.74:.38),m.torsoGroup.rotation.y+=q*(K?.34:-.23)}else s.rollTimer||(m.rightArm.shoulder.rotation.x+=s.recoilAmount*(K?.24:1.24),m.leftArm.shoulder.rotation.x-=K?.06:.78);r?F(y):Xe(y)});function nt(){if(!r)return s.startLevel(i.level);M&&b(),M=!0,g=0,f=n?Xn():Wn(i),f.settings=Wn(N.settings),f.hudLayout=Wn(N.hudLayout),f.unlockedWeapons=["pistol","smg"],f.equippedWeapon="pistol",f.grenades=0,f.sentries=0,s.save=f,s.ammoState={},s._initAmmoState(),p.beacon.visible=!0,s.input.setSensitivity(f.settings.sensitivity),s.input.setHaptics(f.settings.haptics),s.audio.setVolume(f.settings.volume),s.pathfinder=new Jc(24,60,p.colliders,.5),s.playerPos.set(0,0,26.3),s.playerVelX=s.playerVelZ=s.playerYaw=s.playerPitch=s.spineTwist=s.rollTimer=s.rollCooldown=0,s.invulnTimer=s.fireCooldown=s.meleeTimer=s.swapTimer=s.pumpTimer=s.hitStopTimer=s.slowMoTimer=s.autoFireDwell=0,s.isReloading=!1,s.playerMaxHp=s.playerHp=s.getPlayerMaxHp(),s.playerArmor=f.armor,s.playerMaxArmor=s.getArmorMax(f.armorLevel),m.root.position.copy(s.playerPos),s.gameMode="campaign",s.mode="playing",s.input.setEnabled(!0),s.input.lookDeltaX=s.input.lookDeltaY=0,s.input.hasMouseAim=!1,s.cameraRig=new xo(s.camera),Object.assign(s.cameraRig,{heightAbove:8.65,distanceBack:8.3,lookAheadDist:1.62}),s.cameraRig.setArenaBounds(24,60),mr.matches&&(s.cameraRig.addShake=()=>{}),s.cameraRig.snapTo(s.playerPos,0),s.waveStartMoney=f.money,s.killsThisLevel=s.comboCount=s.comboTimer=0,s._prepareWave(1,{name:"Transit Concourse",sectorCode:"T-03"},null),s.zombiesToSpawn=["walker"],s.spawnTimer=1/0,s.audio.unlock(),s.audio.startAmbient(),e.showHUD("01","Transit Concourse","First Contact"),e.contactKey=null,e.renderWeaponBar(f.unlockedWeapons,"pistol"),e.updateHUD(s.getHUDState()),qe(0),F(0)}function Ue(){if(s.input.setEnabled(!1),s.audio.stopAmbient(),n){s.mode="practice-complete",e._hideAllScreens(),oi("fc-complete").classList.remove("hidden");return}i.money=f.money,i.totalKills=f.totalKills,i.totalHeadshots=f.totalHeadshots,i.medkits=f.medkits,s.save=i,s.ammoState=A,s.cameraRig=w,delete s.backupProfile,r=!1,f=i,a.classList.add("sectors"),s._completeLevel()}o(s,"returnToTitle",()=>location.reload());const D=o(e,"showGameOver",(...y)=>{if(!r)return D(...y);e._hideAllScreens(),e.screens.gameover.classList.remove("hidden"),mn("go-stats","Signal lost in "+v.room+" · "+s.killsThisLevel+" cleared")});return{start:nt,practice:n}}const ih=location.hostname==="appassets.androidplatform.net";Ig();const Si=new zh,qt=new Lg(document.getElementById("game-canvas"),Si);Si.attachGame(qt);if(Dg(qt,Si),ih){const s=document.querySelector("#screen-settings .modal-card");s.insertAdjacentHTML("beforeend",`
      <div class="web-tools"><p>Tap to start sound. Use your phone’s media volume. Volume 0 mutes the game.</p>
      <p>This preview saves separately on this device. Updating retains your progress. Uninstalling removes it.</p></div>
      <p class="offline-status" role="status">Ready to play offline.</p>`),window.addEventListener("deadzone-save-error",()=>{s.querySelector(".offline-status").textContent="Could not save. Check available storage."})}else Ug({get save(){return qt.backupProfile??qt.save}});ih||Ng();if(!new URLSearchParams(location.search).has("classic"))Wg();else{const s=document.createElement("button");s.className="btn btn-primary",s.textContent="Back to First Contact",s.onclick=()=>location.assign(location.pathname),document.querySelector("#screen-title .btn-stack").prepend(s)}function Wg(){const s=A=>document.getElementById(A),e=s("iphone-viewport");e.classList.add("fc");const t=(A,E,R,N)=>{const x=document.createElement(E);return x.id=R,x.innerHTML=N,A.append(x),x},i=(A,E)=>{const R=s(A);R.onclick,R.onclick=E},n=(A,E)=>{const R=s(A);R.textContent,R.textContent=E},{start:r,practice:a}=Gg(qt,Si),o=()=>location.assign("?classic"),l=t(Si.screens.title,"section","fc-title",`
    <div class="fc-brand">DEADZONE <b>100</b></div>
    <div class="fc-eyebrow"><i>01</i> TRANSIT CONCOURSE</div>
    <h1>First Contact</h1>
    <p>Restore power. Catch the last train.</p>
    <button id="fc-play">${a?"Play trial":"Play Level 1"} <span>→</span></button>
    <div class="fc-links"><button id="fc-settings">Settings</button>
    <button id="fc-classic">${a?"Campaign · LVL "+qt.save.level:"Classic game"}</button></div>
    <small>${a?"Practice only · Campaign progress stays intact":"3–5 min   /   Headphones recommended"}</small>`);if(l.className="title-panel",!a){const A=qt.save.level;if(A>1){const R=th(A);l.querySelector(".fc-eyebrow").innerHTML="<i>"+A+"</i> "+R.district.toUpperCase(),l.querySelector("h1").textContent=R.title,l.querySelector("p").textContent="Campaign  /  "+A+" of 100   ·   $"+qt.save.money,l.querySelector("small").textContent="Highest level "+qt.save.highestLevel+"   /   "+qt.save.totalKills+" cleared",s("fc-play").innerHTML="Continue Level "+A+" <span>→</span>"}const E=l.querySelector(".fc-links");if(A>1||qt.save.highestLevel>1){const R=t(E,"button","fc-levels","Levels");R.onclick=()=>Si.showLevels(),E.prepend(R);const N=t(E,"button","fc-shop","Armory");N.onclick=()=>{qt._buildTitlePreview("shop"),qt.mode="shop",Si.showShop()},E.prepend(N),s("fc-classic").textContent="More",l.classList.add("returning")}}i("fc-play",r),i("fc-settings",()=>Si.showSettings("title")),i("fc-classic",a?()=>location.assign(location.pathname):o),i("btn-retry",r),i("btn-controls-pause",()=>{w("Controls"),Si.showSettings("pause")});const c=t(e,"div","fc-complete",`<div class="modal-card modal-sm">
    <div class="fc-eyebrow">PLATFORM 03</div><h2>Train boarded</h2><p>Practice complete. Your campaign is unchanged.</p>
    <button class="btn btn-primary" id="fc-back">Return to campaign</button></div>`);c.className="screen modal-backdrop hidden",i("fc-back",()=>location.assign(location.pathname));const h=Si.screens.settings.querySelector(".modal-card"),d=t(h,"nav","fc-tabs","");h.prepend(d);const u=Array.from(h.querySelectorAll(".set-row")),f=["Controls","Controls","Controls","Display","Display","Display","Controls","Audio"],g=h.querySelector(".web-tools"),v=h.querySelector(".offline-status"),m=t(h,"p","fc-audio",g.firstElementChild.textContent),p=t(h,"p","fc-help","Move with your left thumb. Drag anywhere on the right toward an infected to aim. Tap Ember or Echo to switch. Roll when the floor turns orange.");!a&&qt.save.level>1&&(p.textContent="Move on the left. Drag on the right to aim. Tap a slot to switch, RLD to reload or ROLL to dodge. The arrow tracks the objective or nearest infected.");const M=s("set-fps").previousElementSibling;M.textContent,M.textContent="Frame rate limit",a&&(p.textContent+=" Practice settings last until you leave.");const _=s("btn-set-back"),S=_.parentNode;_.textContent,_.textContent="Done",d.append(_);function w(A){for(const E of d.querySelectorAll("[data-section]"))E.setAttribute("aria-pressed",String(A===E.dataset.section));u.forEach((E,R)=>E.hidden=f[R]!==A),g.hidden=v.hidden=A!=="Saves",p.hidden=S.hidden=A!=="Controls",m.hidden=A!=="Audio",h.scrollTop=0}for(const A of["Controls","Display","Audio","Saves"]){const E=document.createElement("button");E.textContent=A,E.dataset.section=A,E.onclick=()=>w(A),d.insertBefore(E,_)}w("Controls"),t(s("hud"),"div","fc-goal",'<div id="fc-arrow">↑</div><div><b id="fc-room"></b><div id="fc-task"></div><div id="fc-meter"></div></div>'),t(s("hud"),"div","fc-hint",""),t(s("hud"),"div","fc-threat","▲").hidden=!0,n("btn-ads","FOCUS"),s("btn-reload").setAttribute("aria-label","Recharge")}
