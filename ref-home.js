(function () {
  const data = window.ENORA_DESIGNS;
  const base = "images/ref-home/";
  const menuLinks = [
    ["home", "ホーム"],
    ["studio", "工房"],
    ["popular", "人気作品"],
    ["shop", "現品セレクト"],
    ["blog", "ブログ"],
    ["cart", "カート"],
    ["account", "アカウント"],
  ];
  const iconPaths = {
    home: '<path d="m3 10 9-8 9 8v11h-6v-7H9v7H3z"/>',
    studio: '<path d="m4 20 1-12 3-5 3 5v12m2 0V8l3-6 3 6 1 12M7 9v7m9-7v7"/>',
    popular:
      '<path d="M13 2c2 6 6 6 6 12a7 7 0 0 1-14 0c0-3 2-6 5-9-.4 4 .8 5 2 6 1-3 1.5-5 1-9z"/>',
    shop: '<path d="M3 10h18v11H3zM2 10l2-7h16l2 7M3 10c0 3 4 3 5 0 1 3 5 3 6 0 1 3 5 3 7 0M8 21v-6h4v6"/>',
    cart: '<path d="M2 3h3l3 13h10l3-9H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',
    account:
      '<circle cx="12" cy="7" r="4"/><path d="M3 22v-3a9 9 0 0 1 18 0v3"/>',
    blog:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',
    zodiac:'<path d="m3 17 6-11 5 9 7-7"/><circle cx="3" cy="17" r="2"/><circle cx="9" cy="6" r="2"/><circle cx="14" cy="15" r="2"/><circle cx="21" cy="8" r="2"/>',
    elements:'<path d="M4 18C2 8 11 4 21 3c0 10-5 18-15 16m-2 3L16 9"/>',
    sparkle:
      '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
    birthday:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/>',
    chat: '<path d="M4 18.2a8.7 8.7 0 1 1 3 2L2 22l2-4z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 5 10 8L22 5"/>',
  };
  const ico = (k) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" class="mvIcon">${iconPaths[k]}</svg>`;
  const navKey = (key) =>
    ({
      quiz: "studio", zodiac:"studio", elements:"studio",
      birthday: "studio",
      "size-guide": "studio",
      checkout: "cart",
      login: "account",
      register: "account",
      forgot: "account",
      tracking: "account",
      product: "shop",
    })[key] || key;
  const tickerPages = ["home", "studio", "shop", "quiz", "zodiac", "elements", "birthday", "size-guide"];
  const independent = ["product", "checkout"];
  const noFoot = [
    "studio",
    "quiz", "zodiac", "elements",
    "birthday",
    "size-guide",
    "popular",
    "account",
    "login",
    "register",
    "forgot",
    "tracking",
    "product",
    "checkout",
    "guide",
    "post",
  ];
  let slideIndex = 0,
    carouselTimer = null,
    sortBy = "recent",
    chatOpen = false;
  function header(key) {
    if (independent.includes(key)) return "";
    const ticker = tickerPages.includes(key);
    const line =
      "沖縄県を除く日本国内への配送は送料無料。　|　ギフトラッピングは一注文につき ¥500。";
    return `${ticker ? `<aside class="mvTicker" aria-label="配送のご案内"><span>${Array.from({ length: 7 }, () => `<b>${line}</b>`).join("")}</span></aside>` : ""}<nav class="mvDock ${ticker ? "withTicker" : ""}" aria-label="メインナビゲーション">${menuLinks.map(([url, t]) => `<a href="#${url}" ${navKey(key) === url ? 'aria-current="page"' : ""}>${ico(url)}<span>${t}</span></a>`).join("")}</nav>`;
  }
  const policyLinks = [
    ["shipping", "配送について"],
    ["returns", "返品・交換"],
    ["custom", "オーダーメイド"],
    ["privacy", "プライバシー"],
    ["terms", "利用規約"],
    ["contact", "お問い合わせ"],
  ];
  function footer(key) {
    return `${noFoot.includes(key) ? "" : `<footer class="mvFoot"><div class="mvFootRow"><section><h3>公式SNS</h3><p><a href="https://line.me/ti/p/tF6X-zFmbj" target="_blank" rel="noopener">LINEで友だち追加</a></p><small>ENORADIY-OFFICIAL</small><div class="mvSocials">${["Facebook","Instagram","TikTok","YouTube","X"].map(name=>woo?.contacts?.[name] ? `<a href="${e(woo.contacts[name])}" rel="noopener" target="_blank">${name}</a>` : `<span>${name}</span>`).join("")}</div></section><section><h3>お問い合わせ</h3><a href="mailto:enoradiyshop@gmail.com">enoradiyshop@gmail.com</a>${woo?.contacts?.phone ? `<a href="tel:${e(woo.contacts.phone.replace(/[^0-9+]/g,""))}">${e(woo.contacts.phone)}</a>` : ""}<small>12:00〜21:00（日本時間）</small></section><section><h3>お支払い方法</h3><div class="mvPay"><span>${woo ? "ローカルテスト決済" : "プレビュー"}</span><span>JPY</span></div></section></div><div class="mvFootLinks">${policyLinks.map(([slug, t]) => `<button data-act="rp-policy" data-policy="${slug}">${t}</button>`).join("")}<a href="#blog">ブログ</a><a href="#guide">ご利用ガイド</a></div><small class="mvPreviewNote">参考画像・参考価格によるプレビューです。決済は行われません。</small></footer>`}${["home", "shop","blog","guide","popular"].includes(key) ? `<a class="mvLine" target="_blank" rel="noopener" aria-label="公式LINEで友だち追加" href="https://line.me/ti/p/tF6X-zFmbj">LINE</a>` : ""}${["home", "shop"].includes(key) ? `<button class="mvChatBtn" aria-label="お問い合わせ" data-act="mv-chat">${ico("chat")}</button>` : ""}${chatOpen ? `<div class="mvChatShade" data-act="mv-chat-close"><section role="dialog" aria-modal="true" aria-label="カスタマーサポート" class="mvChatCard">${ico("chat")}<h2>カスタマーサポート</h2><p>下記のメールアドレスからお問い合わせください。</p><a class="mvMail" href="${woo ? e(woo.contact) : "mailto:enoradiyshop@gmail.com"}">${ico("mail")}<span><b>メール</b><small>enoradiyshop@gmail.com</small></span></a><button class="mvDark" data-act="mv-chat-close">閉じる</button></section></div>` : ""}`;
  }
  const stoneNames =
    "ブラックアゲート|水晶|グリーンアベンチュリン|スカルチャーム|アメジスト|グリーンルチル|ゴールドスペーサー|フラワーチャーム|ブラックルチル|オブシディアン|アクアマリン|クロス|アマゾナイト|ムーンストーン|スモーキークォーツ|ライオンヘッド|レッドアゲート|スターチャーム|ブラックトルマリン|ウィッチハット|ホワイトチャーム|ジェイド|スノーフレークオブシディアン|ジルコニアスペーサー|ナイフチャーム|ガーネット|ゴールドルチル|カイヤナイト|スター|ラピスラズリ|アイチャーム|ハートドロップ|キャットチャーム|ホワイトデビル|デビルチャーム|スギライト|スカル|パンプキン|シルバースペーサー|ハートウィング|リフレクション|イニシャル J|レインボーオブシディアン|タイガーアイ|エンジェルウィング|オウル|シルバーハート|ブラックウィッチ|イニシャル P|イニシャル A|イニシャル H|イニシャル Y|ストロベリークォーツ|ブラックキャット|ローズクォーツ|ゴールドスペーサー|パープルラビットヘア|ピンクジルコニアチェーン|サンチャーム|ピンクオパール|ロードクロサイト|ロードナイト|モスアゲート|バットチャーム|レッドタイガーアイ|ブラックムーン|ピンクジルコニアドロップ|イニシャル S|ブルータイガーアイ|ブルームーンストーン|リバティチャーム|イニシャル D|シトリン|サン＆スター|サンストーン|レッドラビットヘア|グリーンファントム|シルバーオブシディアン|ゴールドチャーム".split(
      "|",
    );
  const gemImage = (i) =>
    base + "beads/gem-" + String(i).padStart(2, "0") + ".webp";
  const designParts = (item) =>
    item.beads.map(([asset, name, , , w], slot) => {
      const match = stones.findIndex((s) => s.name.includes(stoneNames[name]));
      return {
        id: match >= 0 ? match : 0,
        mm: w > 0.19 ? 10 : w < 0.109 ? 6 : 8,
        refSlot: slot,
        refName: stoneNames[name],
        refImage: gemImage(asset),
      };
    });
  function artwork(item) {
    return `<span class="mvArt" role="img" aria-label="${e(item.title)}">${item.beads.map(([asset, , x, y, w, h, ang]) => `<img src="${gemImage(asset)}" alt="" draggable="false" loading="lazy" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%;transform:translate(-50%,-50%) rotate(${ang}rad)">`).join("")}</span>`;
  }
  function card(item) {
    const index = data.items.indexOf(item);
    return `<article class="mvDesignCard"><button class="mvImageLink" data-act="mv-clone" data-i="${index}" aria-label="${e(item.title)}を工房で開く">${artwork(item)}</button><div class="mvCardText"><h3>${e(item.title)}</h3><p>Moonvein Studio · ${item.date}</p><p>${item.beads.length}粒</p><button class="mvDark" data-act="mv-clone" data-i="${index}">デザインを複製 · ${yen(total(designParts(item)))}</button><small>参考作品 · ${item.views} 閲覧 · ${item.likes} いいね</small></div></article>`;
  }
  function gallery(items) {
    return `<div class="mvGrid">${items.map(card).join("")}</div>`;
  }
  function storeGallery() {
    const items = woo.popular || [];
    if (!items.length) return '<p class="mvCatalogEmpty">人気作品は現在準備中です。</p>';
    return `<div class="mvGrid">${items.map(p=>`<article class="mvDesignCard"><a href="${e(p.url)}"><img class="mvProductCover" src="${e(p.image)}" alt="${e(p.name)}"><h3>${e(p.name)}</h3><span>${yen(p.price)}</span></a></article>`).join("")}</div>`;
  }
  function popular() {
    if (woo) return `<div class="mvPage mvPopular"><h1>人気作品</h1>${storeGallery()}</div>`;
    const items =
      sortBy === "recent"
        ? data.items.slice()
        : data.hot.map((i) => data.items[i]);
    return `<div class="mvPage mvPopular"><div class="mvPopHead"><div><h1>人気作品</h1><p>人気のブレスレットデザイン</p></div><div class="mvSort">${[
      ["recent", "新着"],
      ["hot", "人気順"],
    ]
      .map(
        ([k, t]) =>
          `<button data-act="mv-sort" data-sort="${k}" aria-pressed="${sortBy === k}">${t}</button>`,
      )
      .join("")}</div></div>${gallery(items)}</div>`;
  }
  const slides = [
    ["banner-studio", "一粒ずつ選ぶ、私だけのブレスレット", "工房でデザインする", "studio"],
    ["banner-gift", "大切な人へ、想いを込めた一本を", "ギフトを探す", "shop"],
  ];
  function hero() {
    return `<section class="mvHero mvEnoraHero" aria-label="ENORA-DIY"><h1 class="sr">ENORA-DIY 天然石ブレスレット工房</h1>${slides.map(([image, title, cta, url], i) => `<div class="mvSlide ${i === slideIndex ? "active" : ""}" aria-hidden="${i !== slideIndex}"><img src="images/${image}.webp" alt="${title}" fetchpriority="${i ? "auto" : "high"}"><a href="#${url}" aria-label="${title}・${cta}" ${i === slideIndex ? "" : 'tabindex="-1"'}><span>${cta} →</span></a></div>`).join("")}<div class="mvDots">${slides.map((_, i) => `<button data-act="mv-slide" data-i="${i}" aria-label="スライド ${i+1}" aria-pressed="${i === slideIndex}"></button>`).join("")}</div></section>`;
  }
  let lookbook, loadingLookbook, stopReviews, resumeReviewsAt=0;
  const prefersStill=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  let reviewPaused=prefersStill();
  async function getLookbook() {
    const site="https://daily-palegoldenrod-boar-31.hostingersite.com";
    const response=await fetch(site+"/?rest_route=/enora/v1/lookbook");
    if(!response.ok)throw Error("lookbook");
    const data=await response.json();
    data.styles=data.styles.map(s=>({...s,image:new URL(s.image,site+"/atelier/").href}));
    return data;
  }

  function reviewCard(r) {
    const image=`<img src="${e(r.image)}" loading="lazy" width="74" height="74" alt="${e(r.name)}">`;
    return `<article class="mvReviewCard"><div class="mvReviewIdentity">${r.url?`<a href="${e(r.url)}">${image}</a>`:image}<div><small>${r.example?"購入アイテム · レビュー例":r.verified?"購入アイテム":"アイテム"}</small><strong>${e(r.name)}</strong></div></div><p>${e(r.text)}</p></article>`;
  }
  function reviews() {
    if(!lookbook) return '<section class="mvFeedback" aria-busy="true"><h2>お客様の声</h2></section>';
    const rows=lookbook.reviews.length ? lookbook.reviews : lookbook.styles.flatMap(s=>s.notes.map(text=>({...s,text,example:true})));
    if(!rows.length)return "";
    return `<section class="mvFeedback" aria-label="お客様の声"><header><h2>お客様の声</h2><nav aria-label="レビューを切り替える"><button type="button" data-act="mv-review-prev" aria-label="前の行">↑</button><button type="button" data-act="mv-review-pause" aria-label="自動スクロール" aria-pressed="${!reviewPaused}">${reviewPaused?"▶":"Ⅱ"}</button><button type="button" data-act="mv-review-next" aria-label="次の行">↓</button></nav></header><div class="mvReviewTrack" tabindex="0" aria-label="レビュー一覧"><div class="mvReviewRows">${rows.map(reviewCard).join("")}</div></div></section>`;
  }
  function scrollReview(direction) {
    const track=document.querySelector(".mvReviewTrack");
    if(!track || !track.firstElementChild)return;
    const offsets=[...new Set([...track.firstElementChild.children].map(card=>card.offsetTop))];
    const current=track.scrollTop;
    const target=direction>0 ? offsets.find(y=>y>current+2) ?? 0
                             : offsets.reverse().find(y=>y<current-2) ?? offsets[0];
    resumeReviewsAt=performance.now()+1400;
    track.scrollTo({top:target,behavior:prefersStill() ? "instant" : "smooth"});
  }
  function setupReviews() {
    stopReviews?.();
    const track=document.querySelector(".mvReviewTrack");
    if(!track)return;
    const rows=track.firstElementChild, nav=track.closest("section").querySelector("nav");
    // Repeat the leading rows below the last row so crossing the loop boundary is seamless.
    const tail=rows.cloneNode(false);
    tail.setAttribute("aria-hidden","true");
    track.append(tail);
    let period=0, frame=0, previous=0, fraction=0;
    function measure(){
      const cards=[...rows.children];
      const starts=[...new Set(cards.map(card=>card.offsetTop))];
      const visibleRows=matchMedia("(max-width:600px)").matches ? 2 : 1;
      const boundary=starts[visibleRows];
      nav.hidden=boundary===undefined;
      track.style.maxHeight=(nav.hidden ? rows.offsetHeight : boundary-parseFloat(getComputedStyle(rows).rowGap))+"px";
      tail.replaceChildren();
      if(nav.hidden){period=0;tail.hidden=true;return;}
      tail.hidden=false;
      for(const card of cards.filter(card=>card.offsetTop<boundary)){
        const copy=card.cloneNode(true);
        copy.querySelectorAll("a,button").forEach(el=>el.tabIndex=-1);
        tail.append(copy);
      }
      period=tail.offsetTop;
    }
    function advance(now){
      const elapsed=previous ? Math.min(now-previous,64) : 0;
      previous=now;
      if(period && !reviewPaused && now>=resumeReviewsAt && !document.hidden &&
         !track.contains(document.activeElement?.closest("a")) && !document.querySelector("dialog[open]")){
        fraction+=elapsed*.024;
        const pixels=Math.floor(fraction);
        fraction-=pixels;
        if(pixels)track.scrollTop=(track.scrollTop+pixels)%period;
      }
      frame=requestAnimationFrame(advance);
    }
    function suspend(){cancelAnimationFrame(frame);frame=previous=0;}
    const observer=new ResizeObserver(measure);
    observer.observe(rows);
    const visibility=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){if(!frame)frame=requestAnimationFrame(advance);}
      else suspend();
    });
    visibility.observe(track);
    track.onwheel=track.onpointerdown=track.ontouchmove=()=>{resumeReviewsAt=performance.now()+1400;};
    track.onkeydown=ev=>{
      if(!["ArrowUp","ArrowDown"].includes(ev.key))return;
      ev.preventDefault();scrollReview(ev.key==="ArrowDown"?1:-1);
    };
    measure();
    stopReviews=()=>{
      visibility.disconnect();observer.disconnect();suspend();tail.remove();
      stopReviews=null;
    };
  }
  function archiveCard(style) {
    const index=style.design;
    return `<article class="mvDesignCard"><button class="mvImageLink" data-act="mv-clone" data-i="${index}" aria-label="${e(style.name)}を工房で見る"><img class="mvArchivePhoto" src="${e(style.image)}" alt="${e(style.name)}" loading="lazy"></button><div class="mvCardText"><h3>${e(style.name)}</h3><div class="mvArchiveStats"><span>閲覧数 <b>${style.views.toLocaleString("ja-JP")}</b></span><span>購入数 <b>${style.purchases.toLocaleString("ja-JP")}</b></span></div><button class="mvDark" data-act="mv-clone" data-i="${index}">工房で見る</button></div></article>`;
  }
  function archiveContent(home=false) {
    if(!lookbook)return "";
    const styles=home ? lookbook.styles.slice(0,8) : lookbook.styles;
    return `<p class="mvArchiveNote">アーカイブ 8 選 · 閲覧数・購入数は表示例です。</p><div class="mvGrid">${styles.map(archiveCard).join("")}</div>`;
  }
  function homePopular() {
    return `<section class="mvPopularHome"><h2>人気作品</h2>${archiveContent(true)}</section>`;
  }
  function home() {
    return `<div class="mvHome">${hero()}${woo?.activity ? `<p class="mvActivity">${e(woo.activity.label)} · ご注文 ${woo.activity.orders}件 ／ 工房を利用中 ${woo.activity.visitors}人（直近5分）</p>` : ""}<section class="mvMatch"><h2>自分に合うブレスレットを見つける</h2><p>今のあなたの心に、そっと寄り添う天然石。</p><div>${[
      [
        "quiz",
        "エネルギー診断",
        "5つの質問から、今のあなたに似合う石へ",
        "sparkle",
      ],
      [
        "zodiac", "星座診断", "誕生日と性格から、あなたの星座にちなんだ石へ", "zodiac",
      ],
      [
        "elements", "五行診断", "木・火・土・金・水から、心に合う組み合わせへ", "elements",
      ],
      [
        "size-guide",
        "手首サイズガイド",
        "手首の測り方とサイズの目安を見る",
        "birthday",
      ],
    ]
      .map(
        ([url, t, d, k], i) =>
          `<a class="mvMatch-${url}" href="#${url}" style="--bg:url('${base}quiz-${[1,2,1,2][i]}.webp')"><i>${ico(k)}</i><strong>${t}</strong><small>${d}</small></a>`,
      )
      .join(
        "",
      )}</div></section>${homePopular()}${reviews()}<section class="mvReasons"><h2>ENORAが選ばれる理由</h2><p>あなたのデザインが、ブレスレットになるまで</p><div>${["天然石を選び、順番を決める", "デザインに沿って一粒ずつ仕立てる", "完成写真をメールで確認する"].map((s, i) => `<figure><img src="images/craft${i + 1}.webp" loading="lazy" alt=""><figcaption>${s}</figcaption></figure>`).join("")}</div></section></div>`;
  }
  function switchSlide(i) {
    slideIndex = i;
    const node = document.querySelector(".mvHero");
    if (!node) return;
    node.querySelectorAll(".mvSlide").forEach((n, j) => {
      n.classList.toggle("active", j === i);
      n.setAttribute("aria-hidden", String(j !== i));
      n.querySelector("a").tabIndex = j === i ? 0 : -1;
    });
    node
      .querySelectorAll(".mvDots button")
      .forEach((n, j) => n.setAttribute("aria-pressed", String(j === i)));
  }
  function afterRender(key) {
    stopReviews?.();
    if(key==="home" && !lookbook){
      if(!loadingLookbook)loadingLookbook=getLookbook().then(data=>{
        lookbook=data;
        const featured=document.querySelector(".mvPopularHome");
        if(featured)featured.outerHTML=homePopular();
        const el=document.querySelector(".mvFeedback");
        if(el){el.outerHTML=reviews();setupReviews();}
      }).catch(()=>{
        loadingLookbook=null;
        const el=document.querySelector(".mvFeedback");
        if(el){el.removeAttribute("aria-busy");el.insertAdjacentHTML("beforeend",'<button data-act="mv-reload">再読み込み</button>');}
      });
    }else if(key==="home")setupReviews();
    clearInterval(carouselTimer);
    if (
      key === "home" &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      carouselTimer = setInterval(() => {
        if (
          !document.hidden &&
          !chatOpen &&
          !document.querySelector("dialog[open]") &&
          !document.querySelector(".mvHero:focus-within")
        )
          switchSlide(1 - slideIndex);
      }, 6500);
  }
  function click(action, el, event) {
    switch (action) {
      case "mv-review-prev":scrollReview(-1);return true;
      case "mv-review-next":scrollReview(1);return true;
      case "mv-review-pause":
        reviewPaused=!reviewPaused;
        el.setAttribute("aria-pressed",String(!reviewPaused));
        el.textContent=reviewPaused?"▶":"Ⅱ";
        return true;
      case "mv-reload": render();return true;
      case "mv-slide":
        switchSlide(Number(el.dataset.i));
        afterRender("home");
        return true;
      case "mv-sort":
        sortBy = el.dataset.sort;
        render();
        return true;
      case "mv-clone": {
        const item = data.items[Number(el.dataset.i)];
        if (!item) return true;
        if (woo) {
          localStorage.setItem("enora-preview-design",JSON.stringify({beads:designParts(item),templateIndex:Number(el.dataset.i),thread:0,wrist:16}));
          location.assign("index.html#studio");return true;
        }
        snapshot();
        design = {
          beads: designParts(item),
          templateIndex: Number(el.dataset.i),
          thread: 0,
          wrist: 16,
        };
        selected = -1;
        write("design", design);
        go("studio");
        return true;
      }
      case "mv-rail": {
        const rail = el.parentElement.querySelector(".mvRail");
        rail.scrollBy({
          left: Math.round(rail.clientWidth * 0.8) * Number(el.dataset.i),
          behavior: "smooth",
        });
        return true;
      }
      case "mv-chat":
        chatOpen = true;
        render();
        document.querySelector(".mvChatCard button")?.focus();
        return true;
      case "mv-chat-close":
        if (
          el.classList.contains("mvChatShade") &&
          event.target.closest(".mvChatCard")
        )
          return true;
        chatOpen = false;
        render();
        document.querySelector(".mvChatBtn")?.focus();
        return true;
      default:
        return false;
    }
  }
  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && chatOpen) {
      chatOpen = false;
      render();
      document.querySelector(".mvChatBtn")?.focus();
    }
  });
  window.addEventListener("hashchange", () => {
    chatOpen = false;
  });
  window.RefHome = { home, popular, header, footer, click, afterRender };
})();
