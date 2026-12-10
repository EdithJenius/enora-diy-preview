(function () {
  const assetMap = [
    0, 4, 1, 3, 0, 5, 2, 6, 6, 7, 6, 7, 7, 8, 7, 9, 10, 10, 10, 12, 11, 12, 10,
    10, 13, 14, 15, 16, 17, 18, 19, 21, 20, 22, 23, 24, 8, 25, 26, 27, 27, 28,
    29, 30, 31,
  ];
  const extras = [
    ["ジルコンスペーサー", 36, 6, 7],
    ["ゴールドスペーサー", 35, 6, 15],
    ["シルバースペーサー", 37, 6, 7],
    ["ハートチャーム", 33, 10, 0],
    ["スターチャーム", 34, 10, 15],
    ["フラワーパーツ", 32, 8, 7],
  ];
  const groups = ["石の意味", "カラー", "パーツ", "サイズ", "紐（ひも）"];
  const subgroups = [
    meanings,
    colors,
    woo?.groups || ["スペーサー", "チャーム", "ビーズキャップ", "回転パーツ"],
    [], ["ゴム紐"],
  ];
  const refFile = (n) =>
    "images/ref-studio/bead-" + String(n).padStart(2, "0") + ".webp";
  function stoneImage(id) {
    return refFile(assetMap[id] ?? 6);
  }
  function partImage(b) {
    return (
      b.refImage ||
      (extras[b.accessory] ? refFile(extras[b.accessory][1]) : stoneImage(b.id))
    );
  }
  function partName(b) {
    return (
      b.refName || extras[b.accessory]?.[0] || stones[b.id]?.name || "天然石"
    );
  }
  const symbol = {
    photo:
      '<path d="M3 7h5l2-3h4l2 3h5v13H3z"/><circle cx="12" cy="13" r="4"/>',
    loose: '<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>',
    clear: '<path d="M4 6h16M9 3h6m-9 3 1 15h10l1-15"/>',
    undo: '<path d="M4 10c4-5 13-4 16 6M4 5v5h5"/>',
    bag: '<path d="m3 4 2 1 3 12h11l2-9H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
    energy:
      '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
    birth:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
    settings:
      '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="9" cy="18" r="2"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  };
  const ic = (k) =>
    `<svg viewBox="0 0 24 24" class="rfIc" aria-hidden="true">${symbol[k] || ""}</svg>`;
  const btn = (a, t, cls = "", attrs = "") =>
    `<button type="button" class="${cls}" data-act="rf-${a}" ${attrs}>${t}</button>`;
  const at = (i) => `data-i="${i}"`;
  let tab = 0,
    sub = 0,
    sizeFilter = 0,
    loose = false,
    layer = "",
    roll = 0,
    tilt = 12,
    bom = false,
    picked = -1,
    quizStep = 0,
    quizHint = "",
    bStep = 0,
    birth = ["", "", ""],
    birthStyle = -1,
    gender = -1;
  let scatteredPositions = new WeakMap();
  const birthdayStone = [43, 40, 25, 7, 27, 14, 42, 30, 26, 0, 17, 24];
  const inspiration = (a, icon, title, desc = "") =>
    btn(
      a,
      `<i>${ic(icon)}</i><span><b>${title}</b>${desc ? `<small>${desc}</small>` : ""}</span>`,
      "rfInspire",
    );
  function snapshotAndSave(fn) {
    snapshot();
    fn();
    write("design", design);
  }
  function redraw(keep = true) {
    const panel = document.querySelector(".rfProductScroll"),
      side = document.querySelector(".rfSide");
    const top = keep ? panel?.scrollTop : 0,
      left = keep ? side?.scrollTop : 0;
    const id = document.activeElement?.dataset.rfFocus;
    render();
    const next = document.querySelector(".rfProductScroll");
    if (next) next.scrollTop = top || 0;
    const nextSide = document.querySelector(".rfSide");
    if (nextSide) nextSide.scrollTop = left || 0;
    if (id)
      document
        .querySelector(`[data-rf-focus="${CSS.escape(id)}"]`)
        ?.focus({ preventScroll: true });
    if (document.querySelector(".rfDialog"))
      requestAnimationFrame(() => {
        if (!document.activeElement?.closest(".rfDialog"))
          document
            .querySelector('.rfDialog [data-act="rf-close"]')
            ?.focus({ preventScroll: true });
      });
  }
  const shortNames = {
    ブラックオブシディアン: "黒曜石",
    ゴールデンオブシディアン: "金曜石",
    シルバーオブシディアン: "銀曜石",
    スモーキークォーツ: "煙水晶",
  };
  function beadTile(id, mm, acc) {
    const b = { id, mm, accessory: acc },
      n = design.beads.filter(
        (x) => x.id === id && x.mm === mm && x.accessory === acc && !x.refName,
      ).length;
    return btn(
      "add",
      `<span class="rfTileImg${acc != null ? " rfFittingThumb" : ""}" style="--stone-px:${mm*3.5}px"><img src="${e(partImage(b))}" style="--px:${mm * 3.5}px" alt=""></span>${n ? `<sup>${n}</sup>` : ""}<b>${e(shortNames[partName(b)] || partName(b))}</b><span><em>${mm}mm</em><i> · </i>${yen(price(id, mm))}</span>`,
      "rfTile",
      `${at(id)} data-mm="${mm}" ${acc == null ? "" : `data-accessory="${acc}"`} title="${e(partName(b))} · ${mm}mm" data-rf-focus="tile-${id}-${mm}-${acc ?? "s"}" aria-label="${e(partName(b))} ${mm}mm を追加"`,
    );
  }
  function materials() {
    if (tab === 4)
      return `<div class="rfUtility"><h3>紐（ひも）</h3>${threads.map(([n, c], i) => btn("thread", `<i style="background:${c}"></i>${e(n)} <small>¥0</small>`, "rfThread", `${at(i)} aria-pressed="${design.thread === i}"`)).join("")}</div>`;
    if (woo) {
      const tiles = woo.materials.flatMap(m => {
        const matches = (tab===2 ? m.group===subgroups[2][sub] : tab===0 ? tagList(m).includes(meanings[sub]) : m.colors.includes(colors[sub]));
        if (!matches) return [];
        return m.variants.filter(v=>!sizeFilter || v.mm===sizeFilter).map(v=>btn("live-add",`<span class="rfTileImg${m.group ? " rfFittingThumb" : ""}" style="--stone-px:${v.mm*3.5}px"><img src="${e(v.image)}" alt="" style="--px:${Math.min(46,3.5*v.mm)}px"></span><b>${e(m.name)}</b><span>${v.mm}mm · ${yen(v.price)}</span>`,"rfTile",`${at(v.vid)} aria-label="${e(m.name)} ${v.mm}mm を追加"`));
      });
      return tiles.length ? '<div class="rfGrid">'+tiles.join('')+'</div>' : '<div class="rfNoMatches">現在、この条件で販売中の素材はありません。<a href="index.html#studio">参考素材でデザインを試す</a></div>';
    }
    if (tab === 2) {
      const ids = [[0, 1, 2], [3, 4], [5], []][sub] || [];
      const visible = ids.filter(
        (i) => !sizeFilter || extras[i][2] === sizeFilter,
      );
      return visible.length
        ? `<div class="rfGrid">${visible.map((i) => beadTile(extras[i][3], extras[i][2], i)).join("")}</div>`
        : '<p class="rfNoMatches">このサイズの素材はありません</p>';
    }
    const ids = stones
      .map((_, i) => i)
      .filter((i) =>
        tab === 0
          ? tagList(stones[i]).includes(meanings[sub])
          : tab === 1
            ? stones[i].colors.includes(colors[sub])
            : true,
      );
    if (tab === 0 && sub === 0)
      ids.sort(
        (a, b) =>
          Number(b >= 33 && b <= 37) - Number(a >= 33 && a <= 37) || a - b,
      );
    const mm = sizeFilter ? [sizeFilter] : [6, 8, 10];
    return `<div class="rfGrid">${ids.flatMap((i) => mm.map((s) => beadTile(i, s))).join("")}</div>`;
  }
  function library() {
    const tabs = groups
      .map((name, i) =>
        btn(
          "tab",
          i === 3 ? `${ic("search")}${sizeFilter ? sizeFilter + "mm" : name}` : name,
          "",
          `${at(i)} aria-pressed="${i === 3 ? !!sizeFilter : tab === i}"`,
        ),
      )
      .join("");
    const sizes = sizeFilter
      ? `<div class="rfSizes">${[6, 8, 10].map((mm) => btn("diameter", mm + "mm", "", `${at(mm)} aria-pressed="${mm === sizeFilter}"`)).join("")}${btn("settings", "手首サイズ")}</div>`
      : "";
    return `<aside class="rfLibrary"><div class="rfTabs">${tabs}</div>${sizes}<div class="rfCatalogBody"><div class="rfSide">${subgroups[tab].map((v, i) => btn("sub", e(v), "", `${at(i)} aria-pressed="${sub === i}"`)).join("")}</div><div class="rfProductScroll">${materials()}</div></div></aside>`;
  }
  // All contact points lie on a common circle. At each contact the two bead
  // centres lie on the same tangent, one half-width on either side. Reordering
  // cannot change the circle: its radius depends only on the set of widths.
  function contactSectors(halfWidths) {
    if(halfWidths.length===1)return {radii:[0],spans:[2*Math.PI]};
    let low=0, high=halfWidths.reduce((sum,w)=>sum+w,0);
    for(let step=0;step<40;step++){
      const mid=(low+high)/2;
      const turn=halfWidths.reduce((sum,w)=>sum+2*Math.atan2(w,mid),0);
      if(turn>2*Math.PI)low=mid;
      else high=mid;
    }
    const radius=halfWidths.length===2 ? 0 : (low+high)/2;
    return {spans:halfWidths.map(w=>2*Math.atan2(w,radius)),radii:halfWidths.map(w=>Math.hypot(radius,w))};
  }
  // Recover the share of the string occupied by each original part. The centre
  // of a pendant image lies outside the string, and a spacer can have wide transparent margins.
  function templateSectors(source) {
    const full=2*Math.PI;
    const slots=source.map(([, ,x,y,w,h,rotation])=>({
      bearing:Math.atan2(y-.5,x-.5),distance:Math.hypot(x-.5,y-.5),w,h,rotation
    }));
    const count=slots.length;
    const median=values=>values.sort((a,b)=>a-b)[Math.floor(values.length/2)];
    const strandRadius=median(slots.map(s=>s.distance));
    const commonWidth=median(slots.map(s=>s.w));
    const gaps=slots.map((s,i)=>(slots[(i+1)%count].bearing-s.bearing+full)%full);
    const regular=s=>Math.abs(s.w-commonWidth)<.003 && Math.abs(s.distance-strandRadius)<.005;
    const pair=slots.findIndex((s,i)=>regular(s) && regular(slots[(i+1)%count]));
    const start=Math.max(0,pair), pitch=pair<0?Math.max(...gaps):gaps[pair];
    const half=[];
    half[start]=pitch/2;
    for(let k=1;k<count;k++){
      const prev=(start+k-1)%count;
      half[(prev+1)%count]=gaps[prev]-half[prev];
    }
    // Split the measured gap at contact. Even a thin jump ring gets a small
    // share, so that placing two charms side by side doesn't superimpose their holes.
    slots.forEach((slot,i)=>{
      const next=(i+1)%count, first=Math.max(pitch*.04,half[i]), second=Math.max(pitch*.04,half[next]);
      slot.after=gaps[i]*first/(first+second);
      slots[next].before=gaps[i]-slot.after;
    });
    const normalMm=commonWidth>.19?10:commonWidth<.109?6:8;
    return {slots,strandRadius,contactRadius:strandRadius*Math.cos(pitch/2),scale:2.836*normalMm/commonWidth};
  }
  let accessoryDisplay={percent:125,dimensions:{}};
  function currentVariant(b) {
    if (!b.variationId) return null;
    for (const material of woo?.materials || []) {
      const variant=material.variants.find(v=>v.vid===b.variationId);
      if (variant) return variant;
    }
    return null;
  }
  function occupiedWidth(b) {
    return accessoryDisplay.dimensions[b.collectionKey]?.thread_mm ?? currentVariant(b)?.length ?? b.threadLength ?? b.mm;
  }
  function circumferenceText(list) {
    return (list.reduce((sum,b)=>sum+occupiedWidth(b),0)/10).toFixed(1)+"cm";
  }
  function configuredShape(b) {
    const overrides=accessoryDisplay.dimensions[b.collectionKey];
    if (!overrides) return currentVariant(b)?.shape || b.shape;
    const shape={...b.shape,...overrides};
    if (shape.mount_mm != null) shape.anchor_y=Math.min(100,100*shape.mount_mm/(shape.height || b.mm));
    return shape;
  }
  const templateFittings=new Set("绞刑骷髅 金色皓石隔离 蝴蝶小花朵 十字架 狮子头 星星五角 巫师帽 白色僵尸 单锆石隔离 三把刀 独立五角星 恶魔之眼挂坠 水滴爱心 金小猫 白色魔鬼 魔鬼 骷髅头 南瓜 银锆石隔片 爱心翅膀 倒影 金J 天使翅膀 黑猫头鹰 银色爱心锆石隔片 黑巫师 金P 金A 金H 金Y 黑猫 金锆石隔片 金色粉锆石长链提溜 太阳 黑蝙蝠 黑月亮 金色粉锆石提溜 银S 自由女神 金D 星星太阳 金色双葫芦提溜".split(" "));
  function ringImages(preview = false) {
    const list = design.beads;
    if (!list.length) return "";
    // Cropped accessory images, with the eyelet measured from their upper edge.
    const fittings = [[119/210,52],[91/153,14],[123/184,13],[53/110,50],[95/204,50],[55/115,50]];
    const shapes = list.map(b=>{
      if(b.shape || b.refImage || !extras[b.accessory])return configuredShape(b);
      const file=extras[b.accessory][1], [aspect,anchor]=fittings[file-32];
      return {width:b.mm*aspect,height:b.mm,anchor_x:50,anchor_y:anchor,file};
    });
    const source=window.ENORA_DESIGNS?.items[design.templateIndex]?.beads;
    const template=source && list.some(b=>Number.isInteger(b.refSlot) && source[b.refSlot]) ? templateSectors(source) : null;
    const slots=list.map(b=>template?.slots[b.refSlot]);
    const baseWidths=list.map((b,i)=>slots[i] ? slots[i].w*template.scale : 2.836*(shapes[i]?.width || b.mm));
    const baseHeights=list.map((b,i)=>slots[i] ? slots[i].h*template.scale : 2.836*(shapes[i]?.height || b.mm));
    const lengths = list.map((b,i)=>{
      // Use the cropped stone silhouette for visual contact. Saved thread lengths
      // still measure the physical design, and fittings keep their own hole spacing.
      const shape=shapes[i];
      if(shape?.file)return baseWidths[i]*(shape.anchor_y<25 ? 0.55 : 0.98);
      return 2.836*Math.max(0.1,occupiedWidth(b)+(shape?.gap || 0))*(shape ? 1 : 0.95);
    });
    // Scale the image about its hole independently of string length and bead contact.
    const scales=list.map((b,i)=>{
      const templateName=slots[i] && window.ENORA_DESIGNS.names[source[b.refSlot][1]];
      const liveGroup=b.accessoryGroup ?? (b.variationId && woo?.materials?.find(m=>m.variants.some(v=>v.vid===b.variationId))?.group);
      return liveGroup || extras[b.accessory] || templateFittings.has(templateName) ? accessoryDisplay.percent/100 : 1;
    });
    const diameters=baseWidths.map((w,i)=>w*scales[i]);
    const heights=baseHeights.map((h,i)=>h*scales[i]);
    const nativeContact=template ? template.contactRadius*template.scale : 0;
    const halfWidths=lengths.map((length,i)=>slots[i]
      ? nativeContact*Math.tan((slots[i].before+slots[i].after)/2) : length/2);
    const {spans,radii}=contactSectors(halfWidths);
    const radialOffsets=slots.map((slot,i)=>slot
      ? (slot.distance*template.scale-Math.hypot(nativeContact,halfWidths[i]))*scales[i] : 0);
    let boundary=template ? template.slots[0].bearing-template.slots[0].before : 0;
    const angles=spans.map((span,i)=>{
      const slot=slots[i],fraction=slot ? slot.before/(slot.before+slot.after) : .5;
      const angle=boundary+span*fraction;
      boundary+=span;
      return angle;
    });
    const scattered=loose && !preview;
    const largest=Math.max(...diameters,...heights);
    const anchorOffsets=shapes.map((shape,i)=>!shape ? 0 : Math.hypot(
      diameters[i]*(.5-shape.anchor_x/100), heights[i]*(.5-shape.anchor_y/100)));
    const outer=Math.max(...diameters.map((w,i)=>radii[i]+Math.abs(radialOffsets[i])+anchorOffsets[i]+Math.max(w,heights[i])/2));
    const side=Math.max(outer*2,1);
    const board=scattered ? Math.max(side,document.querySelector(".rfTray")?.clientWidth || Math.min(innerWidth*.7,420)) : side;
    // Tightly clustered hanging ornaments may share almost the same hole in an
    // imported layout. Spread their attachment points within the neighbouring
    // bead shoulders and keep each image aligned to its own radial direction.
    const hangs=slots.map((slot,i)=>slot && radialOffsets[i]>baseWidths[i]*scales[i]*.12);
    if(!scattered && hangs.some(Boolean)){
      const start=hangs.indexOf(false)+1;
      for(let k=0;k<list.length;){
        let run=0;
        while(k+run<list.length && hangs[(start+k+run)%list.length])run++;
        if(run>1 && run<list.length){
          const left=(start+k-1+list.length)%list.length,right=(start+k+run)%list.length;
          const spread=.31*Math.min(spans[left],spans[right]);
          for(let j=0;j<run;j++)angles[(start+k+j)%list.length]+=spread*(2*j/(run-1)-1);
        }
        k+=run+1;
      }
    }
    const points=list.map((bead,i)=>{
      const angle=scattered ? i*2.39996 : angles[i];
      if(scattered && scatteredPositions.has(bead))return {...scatteredPositions.get(bead),angle};
      const r=scattered ? Math.sqrt((i+.5)/list.length)*(board-largest)*.46 : radii[i];
      const dx=100*Math.cos(angle)/board,dy=100*Math.sin(angle)/board;
      const offset=scattered || list.length===1 ? 0 : radialOffsets[i];
      return {x:50+(r+offset)*dx,y:50+(r+offset)*dy,
        cordX:50+radii[i]*dx,cordY:50+radii[i]*dy,angle};
    });
    const extent=100*outer/board;
    const trayWidth=4700*Math.min(1,(list.length+2)/16)/extent;
    const photoWidth=5000*Math.min(1,list.length/14)/extent;
    const rope =
      !scattered && list.length > 1
        ? `<svg class="rfCord" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${points.map((p) => p.cordX + "," + p.cordY).join(" ")}" fill="none" stroke="${e(threads[design.thread]?.[1] || "#fff")}" stroke-width="${230 / board}" stroke-linejoin="round"/></svg>`
        : "";
    const beads = list
      .map((b, i) => {
        const { x, y, angle } = points[i];
        const width=100*diameters[i]/board, fitted=shapes[i], slot=slots[i];
        const templateOffset=slot ? slot.rotation-slot.bearing-Math.PI/2 : 0;
        const ratio=diameters[i]/heights[i];
        return btn(
          "pick",
          `<img draggable="false" src="${e(fitted?.file ? "https://daily-palegoldenrod-boar-31.hostingersite.com/atelier/atelier-part-"+fitted.file+".webp" : partImage(b))}" alt="">`,
          fitted ? "rfOnTray rfCalibrated" : "rfOnTray",
          `${at(i)} style="left:${x}%;top:${y}%;width:${width}%;aspect-ratio:${ratio};--angle:${angle + Math.PI / 2 + templateOffset + (fitted?.angle || 0)*Math.PI/180}rad;--ax:${fitted?.anchor_x ?? 50}%;--ay:${fitted?.anchor_y ?? 50}%" aria-label="${e(partName(b))} ${i + 1}粒目" ${preview ? 'tabindex="-1"' : ""}`,
        );
      })
      .join("");
    return `<div class="rfRing ${preview ? "rfRaised" : ""}" style="--span:${board}px;--span-units:${board};--tray-width:${scattered ? 100 : trayWidth}%;--photo-width:${photoWidth}%;--turn:${roll}deg;--tilt:${tilt}deg">${rope}${beads}</div>`;
  }
  function bill() {
    const items = new Map();
    for (const bead of design.beads) {
      const key = partName(bead) + " " + bead.mm + "mm";
      if (!items.has(key)) items.set(key, { bead, count: 0 });
      items.get(key).count++;
    }
    return [...items.values()];
  }
  function billRows(items) {
    return `<ul class="rfBillRows">${items.map(({ bead: b, count }) => `<li><img src="${e(partImage(b))}" alt=""><b>${e(partName(b))}</b><small>${b.mm}mm</small><small>${yen(beadPrice(b))}</small><span>×${count}</span><strong>${yen(count * beadPrice(b))}</strong></li>`).join("")}</ul>`;
  }
  function summary() {
    const list = design.beads,
      items = bill();
    return `<section class="rfSummary rfGlass"><div class="rfSumHead"><small>デザイン概要</small>${btn("settings", ic("settings"), "rfSettingsIcon", 'aria-label="デザイン設定" title="紐・手首サイズ・操作音"')}</div><div class="rfStats"><strong><small>¥</small>${total(list).toLocaleString("ja-JP")}</strong><div><span>素材数　 <b>${list.length} / 35</b></span><span>推定周長　 <b data-rf-length>${circumferenceText(list)}</b></span></div></div>${items.length ? `<div class="rfBom">${btn("bill", `使用素材 <small>${items.length}種類</small> <i>${bom ? "⌃" : "⌄"}</i>`, "", `aria-expanded="${bom}"`)}${bom ? billRows(items) : ""}</div>` : ""}<div class="rfSummaryActions">${btn("buy", (woo ? "購入手続きへ" : "見積もりを見る"), "rfDark")}${btn("cart", "カートに入れる", "rfDark rfSoftDark")}</div></section>`;
  }
  const scatterLabel = () => loose ? "ブレスレットに戻す" : "ビーズをほどく";
  function toolsPanel() {
    const rows = [
      ["preview", "photo", "作品プレビュー"],
      ["loosen", "loose", scatterLabel()],
      ["clear", "clear", "すべてクリア"],
      ["undo", "undo", "元に戻す"],
      ["buy", "bag", (woo ? "購入手続きへ" : "見積もりを見る")],
    ];
    return `<section class="rfTools rfGlass"><h3>操作ツール</h3>${rows.map(([a, k, t]) => btn(a, `<i>${ic(k)}</i>${t}`, "rfTool " + (a === "buy" ? "rfBlack" : ""), (!design.beads.length && ["preview", "loosen", "clear"].includes(a)) || (a === "undo" && !designUndo.length) ? "disabled" : "")).join("")}</section>`;
  }
  function mobileBar() {
    const list = design.beads;
    const materialList = list.length ? btn("mobileBill", "☷　使用素材　⌄", "rfBillToggle", `aria-expanded="${layer === "mobileBill"}"`) : "";
    const scatter = btn("loosen", scatterLabel(), "rfBillToggle rfScatter", list.length ? "" : "disabled");
    return `<div class="rfMobileTop"><div class="rfMiniStats">${[
      ["価格", yen(total(list))],
      ["周長", `<span data-rf-length>${circumferenceText(list)}</span>`],
      ["粒数", list.length],
    ]
      .map(([t, v]) => `<span><small>${t}</small>${v}</span>`)
      .join(
        "",
      )}</div><div>${btn("cart", "カートに入れる", "rfDark")}${btn("buy", (woo ? "購入手続きへ" : "見積もりを見る"), "rfDark rfHot")}</div></div><div class="rfMobileBill">${materialList}${scatter}</div><div class="rfMobileTools"><div>${inspiration("energy", "energy", "エネルギー")}${inspiration("guide", "birth", "手首サイズ")}</div><div>${design.beads.length ? `<div class="rfMobileExtra">${btn("preview", ic("photo"), "rfRound", 'aria-label="作品プレビュー"')}${btn("actions", ic("settings"), "rfRound", 'aria-label="操作ツール"')}</div>` : ""}${btn("undo", ic("undo"), "rfRound", 'aria-label="元に戻す"')}${btn("clear", ic("clear"), "rfRound", 'aria-label="すべてクリア"')}</div></div>`;
  }
  function panel(inner, title, foot = "") {
    return `<div class="rfOverlay"><section role="dialog" aria-modal="true" aria-labelledby="rfModalTitle" class="rfDialog"><header><h2 id="rfModalTitle">${title}</h2>${btn("close", "×", "rfX", 'aria-label="閉じる"')}</header><div class="rfDialogBody">${inner}</div><div class="rfDialogFoot">${foot}</div></section></div>`;
  }
  function quizModal() {
    const mode = EnoraDiagnoses[mainPage()];
    const title = mode?.title || "エネルギー診断";
    const bank = mode?.questions || questions;
    if (quizStep === 5) {
      const result = mode?.result(answers);
      const supply = woo ? woo.materials.filter(s => !s.group) : stones;
      const recommended = result ? supply.map((s,id)=>({s,id}))
        .filter(({s})=>result.names.includes(s.name))
        .map(row=>({...row,score:result.preferences.filter(tag=>tagList(row.s).includes(tag)).length}))
        .sort((a,b)=>b.score-a.score || result.names.indexOf(a.s.name)-result.names.indexOf(b.s.name)).slice(0,3) : recommendations();
      const cards = recommended
        .map(({ id, s }) =>
          btn(
            "match",
            `<img src="${e(woo ? s.variants[0].image : stoneImage(id))}" alt=""><span><b>${e(s.name)}</b><small>工房で試す</small></span>`,
            "rfAnswer",
            at(id),
          ),
        )
        .join("");
      return panel(
        `<h3>${e(result?.title || meanings[answers[2]])}</h3><p>${e(result?.text || "あなたの願いと色の好みに合わせた天然石です。")}</p>${result?.scores ? `<p>${e(result.scores)}</p>` : ""}${cards || `<p>該当する販売中の素材は現在ありません。</p><a class="rfLight" href="#studio">工房を見る</a>`}<p class="rfTiny">石言葉に基づく提案です。特定の効果を保証するものではありません。</p>`,
        title,
        btn("quizReset", "もう一度診断する", "rfLight"),
      );
    }
    const emojis = ["🌿", "✨", "🌙", "☀️", "💎", "🌸", "🌱", "💫", "🍃", "💜"];
    const [prompt, options] = bank[quizStep];
    const date = answers[0] || {};
    const selectDate = (key, count, unit) => `<label>${unit}<select data-field="rf-sign-${key}"><option value="">選択</option>${Array.from({length:count},(_,i)=>`<option value="${i+1}" ${date[key]===i+1?"selected":""}>${i+1}</option>`).join("")}</select></label>`;
    const dateFields = options ? "" : `<div class="rfSignDate">${selectDate("month",12,"月")}${selectDate("day",new Date(2024,date.month || 1,0).getDate(),"日")}</div>`;
    return panel(
      `<h3>${prompt}</h3>${dateFields}<div class="rfAnswers">${(options || []).map((s, i) => btn("answer", `<span>${emojis[i]}</span>${e(s)}`, "rfAnswer", `${at(i)} aria-pressed="${answers[quizStep] === i}"`)).join("")}</div><p class="rfTiny" role="status">${quizHint}</p>`,
      title,
      `${quizStep ? btn("prev", "前の質問", "rfLight") : ""}<small>${quizStep + 1} / 5</small>${btn("nextAnswer",quizStep===4?"結果を見る":"次の質問","rfDark")}`,
    );
  }
  function birthModal() {
    const year = new Date().getFullYear(),
      months = Array.from({ length: 12 }, (_, i) => i + 1),
      days = new Date(
        Number(birth[0]) || year,
        Number(birth[1]) || 1,
        0,
      ).getDate();
    let content,
      foot = "";
    const options = (nums, i, label) =>
      `<select aria-label="${label}" data-field="rf-date${i}"><option value="">${label}</option>${nums.map((v) => `<option value="${v}" ${String(v) === birth[i] ? "selected" : ""}>${v}</option>`).join("")}</select>`;
    if (bStep === 0) {
      content = `<h3>あなたの誕生日はいつですか？</h3><div class="rfDate">${options(
        Array.from({ length: 110 }, (_, i) => year - i),
        0,
        "年",
      )}${options(months, 1, "月")}${options(
        Array.from({ length: days }, (_, i) => i + 1),
        2,
        "日",
      )}</div>`;
      foot = btn(
        "birthNext",
        "次へ",
        "rfDark",
        birth.every(Boolean) ? "" : "disabled",
      );
    }
    if (bStep === 1) {
      content = `<h3>朝型ですか、それとも夜型ですか？</h3>${["🌅　朝型", "🌙　夜型"].map((s, i) => btn("birthStyle", s, "rfAnswer", at(i))).join("")}`;
      foot = btn("birthPrev", "前へ", "rfLight");
    }
    if (bStep === 2) {
      content = `<h3>性別を教えてください</h3>${["女性", "男性", "回答しない"].map((s, i) => btn("gender", s, "rfAnswer", `${at(i)} aria-pressed="${gender === i}"`)).join("")}`;
      foot =
        btn("birthPrev", "前へ", "rfLight") +
        btn(
          "birthNext",
          "ブレスレットを提案する",
          "rfDark",
          gender < 0 ? "disabled" : "",
        );
    }
    if (bStep === 3) {
      const id = birthdayStone[Number(birth[1]) - 1];
      content = `<h3>${Number(birth[1])}月生まれの方へ</h3><div class="rfBirthResult"><img src="${e(stoneImage(id))}" alt=""><b>${e(stones[id].name)}</b></div><p>誕生月をイメージしたおすすめの組み合わせです。</p><small>デザイン見本</small>`;
      foot = btn("birthApply", "このデザインを工房で見る", "rfDark");
    }
    return panel(content, "誕生日診断", foot);
  }
  function sizeGuide() {
    const rows=[["150～160","40～50","13.5～14.5"],["158～168","48～58","14.5～15.5"],["165～175","56～68","15.5～16.5"],["170～180","66～80","16.5～17.5"],["175以上","78以上","17.5～18.5"]];
    return panel(`<p>手首のいちばん細い部分にメジャーを軽く巻き、実際の手首周りを測ってください。</p><table class="rfMeasure"><caption>身長・体重から見る手首サイズの目安</caption><thead><tr><th>身長 (cm)</th><th>体重 (kg)</th><th>手首周り (cm)</th></tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table><p>表の値は目安です。実測値を優先してください。</p><img class="rfGuide" src="images/size-guide.webp" alt="手首の測り方とサイズの目安"><p>予備の天然石2粒・交換用ゴム・通し針を同封します。</p>`, "手首サイズガイド");
  }
  function utilities() {
    if (layer === "mobileBill") {
      const items = bill();
      return `<div class="rfBillShade" data-act="rf-close"></div><section class="rfBillCard rfDialog" role="dialog" aria-modal="true" aria-labelledby="rfBillHeading"><header><b id="rfBillHeading">使用素材</b><small>${items.length}種類</small>${btn("close", "×", "rfX", 'aria-label="閉じる"')}</header>${billRows(items)}</section>`;
    }
    if (layer === "preview") {
      return `<section class="rfShowcase rfDialog" role="dialog" aria-modal="true" aria-label="作品プレビュー"><div class="rfPhotoBrand"><b>ENORA-DIY</b><small>DIY Crystal Bracelet Builder</small></div>${btn("close", "×", "rfPhotoClose", 'aria-label="閉じる"')}<div class="rfPhotoStage" tabindex="0" role="group" aria-label="ブレスレット。ドラッグまたは矢印キーで回転">${ringImages(true)}</div><div class="rfPhotoWatermark">ENORA-DIY</div><aside class="rfPhotoNotes"><p>ひと粒ずつ想いをつないで、<br>あなただけのブレスレットに。</p><small>使用素材</small><div>${bill()
        .map(
          ({ bead: b }) =>
            `<figure><img src="${e(partImage(b))}" alt=""><figcaption><b>${e(partName(b))}</b><small>${b.mm}mm</small></figcaption></figure>`,
        )
        .join(
          "",
        )}</div></aside><div class="rfPhotoCredit"><small>デザイン</small><b>マイデザイン</b></div></section>`;
    }
    if (layer === "guide") return sizeGuide();
    if (layer === "edit") {
      const b = design.beads[picked];
      if (!b) return "";
      return panel(
        `<div class="rfBirthResult"><img src="${e(partImage(b))}" alt=""><b>${e(partName(b))}　${b.mm} mm</b></div><div class="rfEdit">${btn("left", "前へ移動", "rfLight", picked === 0 ? "disabled" : "")}${btn("right", "後ろへ移動", "rfLight", picked === design.beads.length - 1 ? "disabled" : "")}${btn("remove", "一粒外す", "rfLight")}</div>`,
        "配列を編集",
      );
    }
    if (layer === "clear")
      return panel(
        "<p>選んだ素材をすべて外しますか？</p>",
        "デザインをクリア",
        btn("close", "キャンセル", "rfLight") +
          btn("doClear", "クリアする", "rfDark"),
      );
    if (layer === "empty")
      return panel(
        "<p>右または下の素材パネルから、お好きな石を選んでください。</p>",
        "素材を選んでください",
        btn("close", "工房に戻る", "rfDark"),
      );
    if (layer === "max")
      return panel(
        "<p>選べる素材は35点までです。デザインを編集してから追加してください。</p>",
        "材料数の上限",
        btn("close", "閉じる", "rfDark"),
      );
    if (layer === "actions")
      return panel(
        `${toolsPanel()}${btn("settings", "紐と手首サイズ", "rfLight")}`,
        "デザインの操作",
      );
    if (layer === "settings")
      return panel(
        `<label>手首周り <select data-field="rf-wrist">${opts(
          Array.from({ length: 21 }, (_, i) => 12 + i / 2),
          design.wrist,
        )}</select> cm</label>${btn("guide", "サイズガイド", "rfLight")}<h3>紐（ひも）</h3><div class="rfUtility">${threads.map(([n, c], i) => btn("thread", `<i style="background:${c}"></i>${n} <small>¥0</small>`, "rfThread", `${at(i)} aria-pressed="${design.thread === i}"`)).join("")}</div>${btn("sound", sound ? "操作音をオフにする" : "操作音をオンにする", "rfLight")}`,
        "デザイン設定",
      );
    return "";
  }
  function workspace(modal = "") {
    const bg = layer === "preview" ? "rfPhotoMode" : "";
    return `<div class="rfStudio ${bg}"><div class="rfLeftColumn"><div class="rfBrand"><h1>ENORA-DIY</h1><small>DIY Crystal Bracelet Builder</small></div><div class="rfIdeas rfGlass"><small>デザインのヒント</small>${inspiration("energy", "energy", "エネルギー診断", "5つの質問で天然石を選ぶ")}${inspiration("guide", "birth", "手首サイズガイド", "測り方とサイズの目安を見る")}</div>${toolsPanel()}</div><div class="rfTray"><span class="rfWord">ENORA-DIY</span>${design.beads.length ? ringImages() : `<span class="rfHint"><b class="rfDeskHint">右のビーズを選んで追加</b><b class="rfMobHint">下のビーズを選んで追加</b><i>→</i></span>`}</div>${summary()}${mobileBar()}${library()}${modal || utilities()}</div>`;
  }
  function noteFocus() {
    requestAnimationFrame(() =>
      document
        .querySelector('.rfDialog [data-act="rf-close"]')
        ?.focus({ preventScroll: true }),
    );
  }
  function beadRects() {
    return [...document.querySelectorAll(".rfTray .rfOnTray")].map((el) =>
      el.getBoundingClientRect(),
    );
  }
  function settleBeads(previous, newIndex) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".rfTray .rfOnTray").forEach((node, i) => {
      if (!previous[i] || i === newIndex) return;
      const now = node.getBoundingClientRect();
      node.animate(
        [
          {
            translate: `${previous[i].x - now.x}px ${previous[i].y - now.y}px`,
          },
          { translate: "0 0" },
        ],
        { duration: 360, easing: "cubic-bezier(.17,.75,.28,1)" },
      );
    });
  }
  function animateNewBead(origin) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = document.querySelector(".rfTray .rfOnTray:last-child");
    if (!target || !target.animate) return;
    const end = target.getBoundingClientRect();
    const dx = origin.x + origin.width / 2 - end.x - end.width / 2;
    const dy = origin.y + origin.height / 2 - end.y - end.height / 2;
    target.animate(
      [
        { translate: `${dx}px ${dy}px`, scale: 0.75, opacity: 0.8 },
        { translate: "0 -6px", scale: 1.08, offset: 0.78 },
        { translate: "0 0", scale: 1, opacity: 1 },
      ],
      { duration: 370, easing: "cubic-bezier(.2,.72,.3,1)" },
    );
  }
  function liveBead(vid) {
    for(const m of woo.materials) {
      const v=m.variants.find(value=>value.vid===vid);
      if(v) return {id:0,variationId:vid,accessoryGroup:m.group,refName:m.name,refImage:v.image,mm:v.mm,shape:v.shape,threadLength:v.length,unitPrice:v.price};
    }
  }
  async function submitDesign(buy, el) {
    el.disabled=true;
    try {
      const body=new URLSearchParams({action:"enora_add_design",nonce:woo.nonce,buy:buy?"1":"",design:JSON.stringify({thread:design.thread,wrist:design.wrist,beads:design.beads.map(b=>b.variationId)})});
      const response=await fetch(woo.ajax,{method:"POST",body});
      const result=await response.json();
      if(!result.success) throw new Error(typeof result.data==="string"?result.data:"工房を更新してもう一度お試しください。");
      location.assign(result.data.url);
    } catch(err) {show("<p>"+e(err.message)+"</p>");el.disabled=false;}
  }
  function click(action, el) {
    if (!action?.startsWith("rf-")) return false;
    const a = action.slice(3),
      i = Number(el.dataset.i),
      list = design.beads;
    let keep = true;
    let origin;
    const prior = ["add", "loosen", "undo", "doClear", "remove"].includes(a)
      ? beadRects()
      : [];
    switch (a) {
      case "diameter":
        sizeFilter = i;
        keep = false;
        break;
      case "tab":
        if (i === 3) sizeFilter = sizeFilter ? 0 : 6;
        else {
          tab = i;
          sub = 0;
          sizeFilter = 0;
        }
        keep = false;
        break;
      case "sub":
        sub = i;
        keep = false;
        break;
      case "live-add": {
        if(list.length>=35){layer="max";break;}
        const bead=liveBead(i);if(!bead)return true;
        origin=el.querySelector("img").getBoundingClientRect();
        snapshotAndSave(()=>list.push(bead));
        playBeadSound();
        break;
      }
      case "add":
        if (list.length >= 35) {
          layer = "max";
          break;
        }
        size = Number(el.dataset.mm);
        origin = el.querySelector("img").getBoundingClientRect();
        add(i);
        if (el.dataset.accessory != null) {
          list.at(-1).accessory = Number(el.dataset.accessory);
          write("design", design);
        }
        break;
      case "pick":
        if (layer === "preview") return true;
        picked = i;
        layer = "edit";
        break;
      case "loosen":
        loose = !loose;
        scatteredPositions = new WeakMap();
        layer = "";
        break;
      case "left":
      case "right": {
        const to = picked + (a === "left" ? -1 : 1);
        if (to < 0 || to >= list.length) return true;
        snapshotAndSave(() => {
          [list[picked], list[to]] = [list[to], list[picked]];
        });
        picked = to;
        break;
      }
      case "remove":
        snapshotAndSave(() => list.splice(picked, 1));
        picked = -1;
        layer = "";
        break;
      case "doClear":
        snapshotAndSave(() => {
          design.beads = [];
        });
        picked = -1;
        layer = "";
        break;
      case "clear":
        if (!list.length) return true;
        layer = "clear";
        break;
      case "undo":
        if (designUndo.length) {
          design = designUndo.pop();
          picked = -1;
          selected = -1;
          write("design", design);
        }
        layer = "";
        break;
      case "mobileBill":
        layer = layer === "mobileBill" ? "" : "mobileBill";
        break;
      case "bill":
        bom = !bom;
        break;
      case "preview":
        if (list.length) {
          roll = 0;
          tilt = 12;
          layer = "preview";
        } else layer = "empty";
        break;
      case "settings":
      case "actions":
      case "guide":
        layer = a;
        break;
      case "sound":
        sound = !sound;
        write("sound",sound);
        window.EnoraSound?.setEnabled(sound);
        if(sound)playBeadSound();
        break;
      case "thread":
        snapshotAndSave(() => {
          design.thread = i;
        });
        break;
      case "energy":
        layer = "";
        quizStep = 0;
        quizHint = "";
        answers = [];
        go("quiz");
        noteFocus();
        return true;
      case "birthday":
        layer = "";
        bStep = 0;
        birth = ["", "", ""];
        gender = -1;
        go("birthday");
        noteFocus();
        return true;
      case "answer":
        answers[quizStep] = i;
        quizHint = "";
        break;
      case "nextAnswer":
        if(mainPage()==="zodiac" && quizStep===0 && !(answers[0]?.day && answers[0]?.month)) quizHint="誕生月と日を選んでください。";
        else if(answers[quizStep] == null) quizHint = "選択肢をひとつ選んでください。";
        else {quizHint="";quizStep = Math.min(5, quizStep + 1);}
        break;
      case "prev":
        quizHint="";quizStep = Math.max(0, quizStep - 1);
        break;
      case "quizReset":
        quizStep = 0;
        quizHint = "";
        answers = [];
        break;
      case "match":
        if (list.length >= 35) {
          go("studio");
          requestAnimationFrame(() => {
            layer = "max";
            redraw();
          });
          return true;
        }
        size = 8;
        if(woo){
          const m=woo.materials.filter(s=>!s.group)[i], v=m?.variants.find(v=>v.mm===8) || m?.variants[0];
          if(!v)return true;
          snapshotAndSave(()=>list.push(liveBead(v.vid)));
          playBeadSound();
        }else add(i);
        layer = "";
        go("studio");
        return true;
      case "birthNext":
        if (bStep === 0 && !birth.every(Boolean)) return true;
        if (bStep === 2 && gender < 0) return true;
        bStep++;
        break;
      case "birthPrev":
        bStep = Math.max(0, bStep - 1);
        break;
      case "birthStyle":
        birthStyle = i;
        bStep = 2;
        break;
      case "gender":
        gender = i;
        break;
      case "birthApply": {
        const primary = birthdayStone[Number(birth[1]) - 1],
          companion = birthStyle === 0 ? 7 : 12;
        snapshotAndSave(() => {
          design.beads = Array.from({ length: 20 }, (_, n) => ({
            id: n % 4 === 0 ? companion : primary,
            mm: 8,
          }));
        });
        loose = false;
        layer = "";
        go("studio");
        return true;
      }
      case "close":
        layer = "";
        if (["quiz","zodiac","elements","birthday","size-guide"].includes(mainPage())) {
          go("studio");
          return true;
        }
        break;
      case "buy":
      case "cart":
        if (!list.length) {
          layer = "empty";
          break;
        }
        if(woo){submitDesign(a==="buy",el);return true;}
        cart.push(structuredClone(design));
        write("cart", cart);
        layer = "";
        go(a === "buy" ? "checkout" : "cart");
        return true;
      default:
        return false;
    }
    redraw(keep);
    if (prior.length) settleBeads(prior, origin ? list.length - 1 : -1);
    if (origin) animateNewBead(origin);
    return true;
  }
  function change(field, el) {
    if (!field?.startsWith("rf-")) return false;
    if (field === "rf-sign-month" || field === "rf-sign-day") {
      const date = answers[0] || {};
      date[field.slice(8)] = Number(el.value);
      if (date.day > new Date(2024,date.month || 1,0).getDate()) date.day = 0;
      answers[0] = date; quizHint = "";
    } else if (field === "rf-wrist")
      snapshotAndSave(() => {
        design.wrist = Number(el.value);
      });
    else if (field.startsWith("rf-date")) {
      birth[Number(field.slice(-1))] = el.value;
      const maxDay = new Date(
        Number(birth[0]) || 2024,
        Number(birth[1]) || 1,
        0,
      ).getDate();
      if (Number(birth[2]) > maxDay) birth[2] = "";
    } else return false;
    redraw();
    return true;
  }
  function turnPhoto(angle, incline) {
    roll = angle;
    tilt = Math.max(-45, Math.min(58, incline));
    const ring = document.querySelector(".rfRaised");
    ring?.style.setProperty("--turn", roll + "deg");
    ring?.style.setProperty("--tilt", tilt + "deg");
  }
  let gesture = null;
  let ignoreDragClick = false;
  // Touch browsers can send the drag's click to the replacement bead after redraw.
  document.addEventListener("click", ev => {
    if (!ignoreDragClick || ev.detail === 0) return;
    ignoreDragClick = false;
    ev.preventDefault();
    ev.stopImmediatePropagation();
  }, true);
  document.addEventListener("pointerdown", (ev) => {
    ignoreDragClick = false;
    const node = ev.target.closest(".rfPhotoStage, .rfTray .rfOnTray");
    if (!node || !ev.isPrimary || ev.button !== 0) return;
    gesture = {
      node,
      id: ev.pointerId,
      x: ev.clientX,
      y: ev.clientY,
      roll,
      tilt,
      moved: false,
    };
    node.setPointerCapture(ev.pointerId);
  });
  document.addEventListener("pointermove", (ev) => {
    if (ev.pointerId !== gesture?.id) return;
    const { node, x, y } = gesture;
    const dx = ev.clientX - x,
      dy = ev.clientY - y;
    if (!gesture.moved && Math.hypot(dx, dy) < 5) return;
    gesture.moved = true;
    if (node.matches(".rfPhotoStage"))
      turnPhoto(gesture.roll + dx * 0.65, gesture.tilt - dy * 0.3);
    else {
      node.style.translate = dx + "px " + dy + "px";
      node.style.zIndex = 4;
    }
  });
  function finishGesture(ev) {
    if (ev.pointerId !== gesture?.id) return;
    const { node, moved } = gesture;
    gesture = null;
    if (node.hasPointerCapture(ev.pointerId))
      node.releasePointerCapture(ev.pointerId);
    node.style.translate = node.style.zIndex = "";
    if (!moved || ev.type !== "pointerup" || node.matches(".rfPhotoStage"))
      return;
    ignoreDragClick = true;
    const from = Number(node.dataset.i);
    if (loose) {
      const board = node.closest(".rfRing").getBoundingClientRect();
      const pct = (n, start) =>
        Math.max(5, Math.min(95, (100 * (n - start)) / board.width));
      scatteredPositions.set(design.beads[from], {
        x: pct(ev.clientX, board.x),
        y: pct(ev.clientY, board.y),
      });
      redraw();
      return;
    }
    const targets = beadRects();
    let to = from,
      closest = Infinity;
    targets.forEach((r, i) => {
      const d = Math.hypot(
        r.x + r.width / 2 - ev.clientX,
        r.y + r.height / 2 - ev.clientY,
      );
      if (d < closest && d < Math.max(20, r.width)) {
        to = i;
        closest = d;
      }
    });
    if (from !== to) {
      snapshotAndSave(() => {
        const [bead] = design.beads.splice(from, 1);
        design.beads.splice(to, 0, bead);
      });
      redraw();
    }
  }
  document.addEventListener("pointerup", finishGesture);
  document.addEventListener("pointercancel", finishGesture);
  document.addEventListener("keydown", (ev) => {
    const dlg = document.querySelector(".rfDialog");
    if (!dlg) return;
    if (ev.target.matches(".rfPhotoStage") && ev.key.startsWith("Arrow")) {
      ev.preventDefault();
      turnPhoto(
        roll +
          (ev.key === "ArrowRight" ? 10 : ev.key === "ArrowLeft" ? -10 : 0),
        tilt + (ev.key === "ArrowDown" ? 5 : ev.key === "ArrowUp" ? -5 : 0),
      );
      return;
    }
    if (ev.key === "Escape") {
      ev.preventDefault();
      dlg.querySelector('[data-act="rf-close"]').click();
    } else if (ev.key === "Tab") {
      const els = [
        ...dlg.querySelectorAll(
          'button:not(:disabled),input,select,[tabindex="0"]',
        ),
      ].filter((n) => n.tabIndex !== -1);
      if (!els.length) return;
      if (ev.shiftKey && document.activeElement === els[0]) {
        ev.preventDefault();
        els.at(-1).focus();
      } else if (!ev.shiftKey && document.activeElement === els.at(-1)) {
        ev.preventDefault();
        els[0].focus();
      }
    }
  });
  window.addEventListener("hashchange", () => {
    layer = "";
    gesture = null;
    if (["#quiz","#zodiac","#elements","#birthday","#size-guide"].includes(location.hash)) noteFocus();
  });
  if (location.protocol.startsWith("http")) {
    const settingsOrigin=location.hostname.endsWith(".github.io") ? "https://daily-palegoldenrod-boar-31.hostingersite.com" : location.origin;
    fetch(settingsOrigin+"/?rest_route=/enora/v1/accessory-display",{cache:"no-store"})
      .then(response=>response.ok ? response.json() : null)
      .then(settings=>{
        if (!settings || !Number.isFinite(settings.percent) || !settings.dimensions) return;
        accessoryDisplay=settings;
        document.documentElement.style.setProperty("--accessory-scale",String(settings.percent/100));
        document.querySelectorAll("[data-rf-length]").forEach(el=>el.textContent=circumferenceText(design.beads));
        if (gesture || (settings.percent===125 && !Object.keys(settings.dimensions).length)) return;
        const ring=document.querySelector(".rfTray .rfRing"),photo=document.querySelector(".rfPhotoStage .rfRing");
        if (ring) ring.outerHTML=ringImages();
        if (photo) photo.outerHTML=ringImages(true);
      }).catch(()=>{});
  }
  window.RefStudio = {
    studio: () => workspace(),
    sizeGuide: () => workspace(sizeGuide()),
    resetQuiz: () => {quizStep=0;quizHint="";answers=[];},
    quiz: () => workspace(quizModal()),
    birthday: () => workspace(birthModal()),
    click,
    change,
    stoneImage,
    partName,
    partImage,
  };
})();
