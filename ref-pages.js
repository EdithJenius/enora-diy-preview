/** Public account screens, policy sheets and crystal journal. */
(() => {
  "use strict";
  const articleData=[
 [
  "how-to-choose-crystal-beads-for-your-bracelet",
  "入門",
  "ブレスレットに使う天然石の選び方",
  "まずは好きな色をひとつ。主役の石、合わせる石、珠の大きさを順に選ぶと、最初の一本がまとまります。",
  "色味を二、三色に絞り、主石の隣に透明な水晶を置いてみましょう。",
  []
 ],
 [
  "wrist-size-measuring-guide",
  "サイズ",
  "ブレスレットの手首サイズの測り方",
  "柔らかいメジャーか紙があれば、一分ほどで手首周りを測れます。",
  "手首の骨のすぐ下にメジャーを一周させ、締めつけずに目盛りを読みます。",
  [
   59,
   56,
   54
  ]
 ],
 [
  "why-design-your-own",
  "私たちの考え",
  "自分でデザインした一本が特別な理由",
  "誰かを思いながら石を選ぶ時間も、ブレスレットをつくる楽しみのひとつです。",
  "好きな景色を三色で思い浮かべ、同じ色調の石をトレイに置くところから始めてみてください。",
  [
   18,
   60,
   57
  ]
 ],
 [
  "what-is-quartz-crystal-family-guide",
  "天然石の知識",
  "石英とは？ クォーツの仲間を知る",
  "透明な水晶、紫水晶、ローズクォーツ。色は違っても、同じ石英の仲間です。",
  "一色で揃えるときも、透明感の異なる珠を挟むと柔らかな奥行きが生まれます。",
  [
   53,
   25,
   59
  ]
 ],
 [
  "virgo-zodiac-crystal",
  "星座と石",
  "乙女座とクリアクォーツ",
  "澄んだ透明感を持つ水晶を、乙女座をテーマにしたデザインに取り入れます。",
  "白月光石の淡い光と合わせ、すっきりした印象に仕立てます。",
  [
   32,
   31
  ]
 ],
 [
  "valentines-day-gift-guide-crystal-bracelet",
  "ギフト",
  "バレンタインに贈る天然石ブレスレット",
  "花やチョコレートに、日々身につけられる小さな贈り物を添えて。",
  "淡いピンクを主役にしたり、相手の好きな色を一粒だけ添えたりしてみましょう。",
  [
   49,
   14,
   55
  ]
 ],
 [
  "tigers-eye-meaning",
  "石の意味",
  "タイガーアイの石言葉と縞模様",
  "金褐色の縞が光の角度で動いて見える、表情の豊かな天然石です。",
  "黒い石を隣に置くと金色の縞が引き立ちます。仕事の日にも馴染む配色です。",
  [
   64,
   27,
   53
  ]
 ],
 [
  "taurus-zodiac-crystal",
  "星座と石",
  "牡牛座とローズクォーツ",
  "牡牛座の穏やかなイメージを、優しいピンクと乳白色で表現します。",
  "同じ大きさの珠を交互に並べると、落ち着いたリズムが生まれます。",
  [
   71,
   41
  ]
 ],
 [
  "strawberry-quartz-meaning",
  "石の意味",
  "ストロベリークォーツの石言葉",
  "小さな果実を思わせる内包物が、柔らかなピンクの中にきらめきます。",
  "透明な水晶を両隣に置くと、ひと粒の中の色や模様を楽しめます。",
  [
   39,
   9,
   53
  ]
 ],
 [
  "smoky-quartz-meaning",
  "石の意味",
  "スモーキークォーツの色と意味",
  "淡い茶色から深いブラウンまで、煙のような透明感が特徴です。",
  "濃淡を交互に配置したり、ゴールド系のパーツを添えたりすると輪郭が際立ちます。",
  [
   8,
   15,
   53
  ]
 ],
 [
  "shipping-returns-faq",
  "配送とよくある質問",
  "制作・配送・返品について",
  "注文後にいつ制作が始まり、どのように届くかをまとめました。",
  "オーダーメイド品は入金確認後に制作。完成写真をメールでお送りし、原則として翌発送日に発送します。",
  [
   1,
   25,
   58
  ]
 ],
 [
  "september-birthstone",
  "誕生石",
  "9月の誕生石 サファイア",
  "深い青色が印象的な、9月を代表する誕生石です。",
  "ブルーを基調に、透明な水晶を少し加えると軽やかになります。",
  [
   70,
   19
  ]
 ],
 [
  "scorpio-zodiac-crystal",
  "星座と石",
  "蠍座とオブシディアン",
  "黒曜石を中心に、深い色合いで蠍座のテーマを表現します。",
  "ブラックの濃淡に赤い石を一粒添えると、引き締まったアクセントになります。",
  [
   31,
   13
  ]
 ],
 [
  "sagittarius-zodiac-crystal",
  "星座と石",
  "射手座とグリーンファントム",
  "透明な石の中に浮かぶ緑の模様を、一本の主役に。",
  "グリーン系の珠を集めた中に、クリアな石を挟んで模様を引き立てます。",
  [
   12,
   67
  ]
 ],
 [
  "rose-quartz-vs-strawberry-quartz",
  "石の比較",
  "ローズクォーツとストロベリークォーツ",
  "同じピンクでも、ミルキーな透け感と粒状の内包物では異なる表情を楽しめます。",
  "柔らかく統一するなら前者、細かな赤色を効かせたいなら後者を選んでみましょう。",
  [
   61,
   57
  ]
 ],
 [
  "rose-quartz-meaning",
  "石の意味",
  "ローズクォーツの石言葉",
  "淡いピンクのローズクォーツは、愛や優しさを象徴する石として親しまれています。",
  "白やグレーの石と合わせると、甘さを抑えた日常使いの一本になります。",
  [
   9,
   75,
   53
  ]
 ],
 [
  "qixi-festival-crystal-bracelet-guide",
  "ギフト",
  "七夕に願いを込めるブレスレット",
  "夜空や短冊の色を思い浮かべ、自分だけの組み合わせを選んでみましょう。",
  "青や紫を基調に、水晶を少しだけ加えると星のように光を拾います。",
  [
   49,
   5,
   14
  ]
 ],
 [
  "pisces-zodiac-crystal",
  "星座と石",
  "魚座とストロベリークォーツ",
  "淡いピンクや透明な珠で、柔らかな魚座のデザインに。",
  "ストロベリークォーツの隣に水色の珠を置き、春の空のような配色に整えます。",
  [
   72,
   71
  ]
 ],
 [
  "our-brand-story",
  "私たちの物語",
  "私たちの工房について",
  "一粒の色や光に惹かれた気持ちを、自分だけの一本にできるように。",
  "選んだ配列を確認しながら、職人が順番に手作業でつないでいきます。",
  [
   2,
   60,
   56
  ]
 ],
 [
  "october-birthstone",
  "誕生石",
  "10月の誕生石 オパールとトルマリン",
  "光の中で表情を変えるオパールと、色の幅が豊かなトルマリン。",
  "一色に決めきれないときは、透明な珠とカラフルな珠を交互に並べてみましょう。",
  [
   11,
   22
  ]
 ],
 [
  "obsidian-vs-smoky-quartz",
  "石の比較",
  "オブシディアンとスモーキークォーツ",
  "艶のある黒と、光を通すブラウン。落ち着いた二色の違いを比べます。",
  "輪郭をはっきり見せるには黒曜石、透ける軽やかさにはスモーキークォーツが似合います。",
  [
   63,
   46
  ]
 ],
 [
  "obsidian-meaning",
  "石の意味",
  "オブシディアンの石言葉",
  "深く落ち着いた黒色。お守りをテーマにした一本にもよく選ばれます。",
  "明るい色とのコントラストを生かし、他の珠を縁取るように配置できます。",
  [
   62,
   64,
   53
  ]
 ],
 [
  "november-birthstone",
  "誕生石",
  "11月の誕生石 シトリンとトパーズ",
  "黄から金色の温かな印象が、秋のギフトにも似合います。",
  "黄色系に淡いブラウンの珠を混ぜて、やわらかなグラデーションに。",
  [
   19,
   44
  ]
 ],
 [
  "new-year-crystal-bracelet-guide",
  "ギフト",
  "新年に選ぶブレスレット",
  "これからの一年に大切にしたい色を決めて、手元に小さな目印を。",
  "願いを表す主石を先に決め、周囲を白や透明な珠で整えます。",
  [
   47,
   27,
   64
  ]
 ],
 [
  "new-job-promotion-gift-guide-crystal-bracelet",
  "ギフト",
  "就職・昇進のお祝いに天然石を",
  "仕事の日にも着けやすい、色数を絞ったシンプルな一本を考えます。",
  "時計と一緒に着ける場合は小さめの珠を選び、金属の色と揃えるとまとまります。",
  [
   47,
   51,
   40
  ]
 ],
 [
  "natural-crystal-variation-guide",
  "天然石の知識",
  "天然石の色・模様が一粒ずつ異なる理由",
  "濃淡、縞、内包物。天然石には、形成された環境に由来する違いがあります。",
  "同じ石を数粒並べるときも、明るい珠から濃い珠へ並べる楽しみがあります。",
  [
   58,
   59,
   18
  ]
 ],
 [
  "mothers-day-gift-guide-crystal-bracelet",
  "ギフト",
  "母の日に贈る天然石",
  "普段よく身につけている服やアクセサリーの色が、ギフト選びの手掛かりになります。",
  "お好みの石を中心に、白やピンクを添えて明るい印象に仕上げます。",
  [
   55,
   35,
   54
  ]
 ],
 [
  "moonstone-meaning",
  "石の意味",
  "ムーンストーンの石言葉",
  "角度によって浮かぶやさしい光が、月を思わせる天然石です。",
  "乳白色の珠を近くに置くと、青みや白い光の違いが引き立ちます。",
  [
   6,
   39,
   53
  ]
 ],
 [
  "mens-crystal-bracelet-guide",
  "デザイン",
  "メンズブレスレットの配色とサイズ",
  "黒やブラウン、深い青を使ったデザインから細身の一本まで。",
  "使う色を二色に絞り、主役だけ大きい珠にすると手元に馴染みます。",
  [
   20,
   51,
   54
  ]
 ],
 [
  "may-birthstone",
  "誕生石",
  "5月の誕生石 エメラルド",
  "みずみずしい深緑が、若葉の季節を思わせます。",
  "緑の石を主役に、白や透明な珠をそっと添えます。",
  [
   73,
   33
  ]
 ],
 [
  "march-birthstone",
  "誕生石",
  "3月の誕生石 アクアマリン",
  "淡い水色のアクアマリンで、爽やかな春の色を楽しみます。",
  "水色から白へと順に並べると、波のようなやさしい配色になります。",
  [
   42,
   73
  ]
 ],
 [
  "libra-zodiac-crystal",
  "星座と石",
  "天秤座とスモーキークォーツ",
  "淡いブラウンを取り入れ、軽やかさと落ち着きのバランスを取ります。",
  "左右に同じ数の珠を置けば、穏やかな対称のデザインになります。",
  [
   4,
   12
  ]
 ],
 [
  "leo-zodiac-crystal",
  "星座と石",
  "獅子座とタイガーアイ",
  "光を集める金色の縞が、獅子座のモチーフに映えます。",
  "大きな主石を一粒だけ使い、両側に小さな同系色の珠を添えます。",
  [
   68,
   4
  ]
 ],
 [
  "june-birthstone",
  "誕生石",
  "6月の誕生石 真珠とムーンストーン",
  "なめらかな艶と淡い光。二つの異なる表情で白い一本をつくります。",
  "透け感のある水晶を間に入れると、白い珠の質感の違いがよく分かります。",
  [
   29,
   34
  ]
 ],
 [
  "july-birthstone",
  "誕生石",
  "7月の誕生石 ルビー",
  "深みのある赤を差し色に、夏らしく印象的なデザインに。",
  "赤を少量だけ使うと、日常の服にも合わせやすくなります。",
  [
   33,
   70
  ]
 ],
 [
  "january-birthstone",
  "誕生石",
  "1月の誕生石 ガーネット",
  "熟した果実のような赤を、落ち着いた新年の色に。",
  "黒や透明な珠と並べ、光が通るときの表情を楽しみましょう。",
  [
   44,
   42
  ]
 ],
 [
  "how-to-tell-if-crystal-is-real",
  "天然石の知識",
  "天然石を選ぶときに確認したいこと",
  "写真だけでは分かりにくい処理や素材。表示と販売元の説明を確かめましょう。",
  "色や内包物だけで真偽を断定せず、商品名や仕様、必要に応じて鑑別情報を確認します。",
  [
   25,
   3,
   10
  ]
 ],
 [
  "how-to-cleanse-crystals",
  "天然石のお手入れ",
  "天然石の浄化と日々のお手入れ",
  "まずは乾いた柔らかい布で、やさしく汗や汚れを落とします。",
  "水や塩、長時間の直射日光に弱い素材もあります。石ごとの性質を確かめましょう。",
  [
   58,
   75,
   27
  ]
 ],
 [
  "housewarming-gift-guide-crystal-bracelet",
  "ギフト",
  "引っ越し祝いに贈る天然石",
  "新しい住まいに合う色を選ぶように、贈る相手らしい配色を考えます。",
  "落ち着きのある茶色や緑を中心に、透明な石で明るさを添えます。",
  [
   47,
   27,
   55
  ]
 ],
 [
  "green-phantom-quartz-meaning",
  "石の意味",
  "グリーンファントムと成長のモチーフ",
  "緑の内包物が見せる景色を、一粒ずつ見比べてみましょう。",
  "透明な珠と交互に並べると、石の内部の輪郭が引き立ちます。",
  [
   27,
   8,
   53
  ]
 ],
 [
  "graduation-gift-guide-crystal-bracelet",
  "ギフト",
  "卒業のお祝いに贈る一本",
  "新たな暮らしの節目に、思い出の色を手元に残します。",
  "学校や季節を思い出す色を小さな差し色として入れてみましょう。",
  [
   47,
   51,
   55
  ]
 ],
 [
  "gemini-zodiac-crystal",
  "星座と石",
  "双子座とシトリン",
  "明るい黄色を使って軽快なリズムをつくる、双子座の一本。",
  "小さめの珠を二粒ずつ置くと、軽やかで表情豊かな配列になります。",
  [
   7,
   68
  ]
 ],
 [
  "february-birthstone",
  "誕生石",
  "2月の誕生石 アメジスト",
  "薄いラベンダーから濃い紫まで、幅広い色調を楽しめます。",
  "同じ紫でも濃淡を組み合わせると、単色に奥行きが生まれます。",
  [
   35,
   30
  ]
 ],
 [
  "fathers-day-gift-guide-crystal-bracelet",
  "ギフト",
  "父の日に選ぶブレスレット",
  "身につけやすいサイズと、いつもの洋服に合う色を優先しましょう。",
  "黒曜石を基調にタイガーアイを少し混ぜると、自然な色の変化が生まれます。",
  [
   28,
   20,
   55
  ]
 ],
 [
  "december-birthstone",
  "誕生石",
  "12月の誕生石 ターコイズとジルコン",
  "青空のような色と、透明感のある輝きが冬の手元に映えます。",
  "シルバーカラーのパーツと合わせ、冷たく澄んだ色の組み合わせに。",
  [
   22,
   35
  ]
 ],
 [
  "crystals-for-sleep",
  "クリスタル",
  "休息の時間に選びたい色",
  "穏やかに過ごしたい時間を思い浮かべ、淡い色の石を選びます。",
  "枕元では外して保管し、アクセサリーとして日中のコーディネートで楽しみましょう。",
  [
   48,
   50
  ]
 ],
 [
  "crystals-for-protection",
  "クリスタル",
  "守護をテーマにした天然石",
  "黒曜石や水晶など、伝統的にお守りのモチーフとして親しまれる石を見てみましょう。",
  "深い黒の間に透明な石を一粒だけ置くと、表情にメリハリが生まれます。",
  [
   47,
   48
  ]
 ],
 [
  "crystals-for-new-beginnings",
  "クリスタル",
  "新しい一歩をテーマにした石",
  "節目の一本には、これからの自分に似合うと感じる色を。",
  "ムーンストーンの柔らかい白と、若葉を思わせる緑を合わせてみましょう。",
  [
   49,
   46
  ]
 ],
 [
  "crystals-for-luck",
  "クリスタル",
  "幸運を願う色と石",
  "金色や黄色の石は、さまざまな文化で豊かさの象徴として選ばれてきました。",
  "落ち着いたブラウンを加えると、明るい黄の印象がまとまります。",
  [
   46,
   45
  ]
 ],
 [
  "crystals-for-love",
  "クリスタル",
  "愛と自分らしさを表す天然石",
  "優しいピンクの石で、日常に寄り添う色の組み合わせをつくります。",
  "ローズクォーツに深い赤を少量合わせると、淡い色が引き立ちます。",
  [
   51,
   47
  ]
 ],
 [
  "crystals-for-focus",
  "クリスタル",
  "集中したい日に選ぶクリアな石",
  "透明感のある水晶や淡い青で、すっきりした手元に。",
  "色の数を減らし、同じサイズの珠で揃えると整った印象になります。",
  [
   45,
   52
  ]
 ],
 [
  "crystals-for-confidence",
  "クリスタル",
  "自信をテーマにしたブレスレット",
  "タイガーアイの縞や明るい太陽の色を、自分の好きな形で取り入れます。",
  "印象の強い一粒を先に置き、両側の珠を少し小さくします。",
  [
   52,
   49
  ]
 ],
 [
  "crystals-for-anxiety",
  "クリスタル",
  "穏やかに過ごしたい日の天然石",
  "柔らかな光や淡いグラデーションを楽しむ、日常のアクセサリー。",
  "乳白色とラベンダーを交互に並べ、落ち着いたリズムを作ります。",
  [
   50,
   51
  ]
 ],
 [
  "crystal-color-pairing-guide",
  "天然石の知識",
  "天然石の色合わせを楽しむ",
  "主役の色、支える色、少しだけ使う差し色の三つに分けて考えます。",
  "緑と青なら透明な水晶を間に置くと、二色が自然につながります。",
  [
   57,
   59,
   54
  ]
 ],
 [
  "crystal-bracelet-stacking-guide",
  "デザイン",
  "ブレスレットの重ね着け",
  "太さや質感が異なる一本を重ねると、手元の印象を変えられます。",
  "石同士や時計がぶつかりにくいよう、厚みと余裕を確認しましょう。",
  [
   1,
   53,
   57
  ]
 ],
 [
  "crystal-bracelet-gift-guide",
  "ギフト",
  "天然石ブレスレットのギフトガイド",
  "贈る相手の手首のサイズ、好きな色、普段の服装から考えてみましょう。",
  "サイズが不明なときは、注文前に採寸方法を案内して確認すると安心です。",
  [
   57,
   1,
   53
  ]
 ],
 [
  "crystal-bracelet-diy-beginners-guide",
  "入門",
  "はじめての天然石ブレスレット作り",
  "珠を選んで並べ、紐の色を決める。工房での流れを順番に紹介します。",
  "途中で違う色に挑戦しても、戻す操作で元の配列を見比べられます。",
  [
   1,
   57,
   58
  ]
 ],
 [
  "crystal-bracelet-design-inspiration",
  "デザイン",
  "天然石ブレスレットのデザインアイデア",
  "ミニマルな一色使いから、複数の石を使うリズミカルな配列まで。",
  "同じ色でサイズだけ変える、主石を中央に置く、対称に並べるという三つの方法から試せます。",
  [
   53,
   2,
   54
  ]
 ],
 [
  "crystal-bracelet-care-guide",
  "天然石のお手入れ",
  "ブレスレットの日常のお手入れ",
  "外したあとは柔らかい布で軽く拭き、一点ずつ保管します。",
  "入浴や運動の前は外し、ゴムやパーツに負担が掛からないようにしましょう。",
  [
   25,
   1,
   56
  ]
 ],
 [
  "crystal-bead-size-guide",
  "天然石の知識",
  "天然石の珠サイズを比べる",
  "6・8・10 mm では、同じ手首サイズでも見え方と必要な数が変わります。",
  "6 mm は繊細に、8 mm は日常使いに、10 mm は一粒の模様を楽しむ配列に向いています。",
  [
   1,
   56,
   53
  ]
 ],
 [
  "community-design-stories",
  "コミュニティ",
  "デザインに込めた小さな物語",
  "同じ天然石を使っても、並べ方と色でまったく違う印象になります。",
  "できあがった一本に、モチーフにした季節や景色を思い出す名前をつけてみましょう。",
  [
   57,
   2,
   18
  ]
 ],
 [
  "clear-quartz-vs-moonstone",
  "石の比較",
  "クリアクォーツとムーンストーン",
  "透明な水晶と、淡い光が浮かぶムーンストーンの違いを見比べます。",
  "光を通す二つの素材を隣に置くと、透明感と乳白色の違いが楽しめます。",
  [
   20,
   53
  ]
 ],
 [
  "clear-quartz-meaning",
  "石の意味",
  "クリアクォーツの石言葉",
  "透き通った水晶は、色同士をつなぐ組み合わせや主役の石にも使えます。",
  "明るい色にも暗い色にも合わせやすく、最初のデザインに取り入れやすい石です。",
  [
   75,
   21,
   53
  ]
 ],
 [
  "citrine-vs-tigers-eye",
  "石の比較",
  "シトリンとタイガーアイ",
  "透明な黄と艶のある金褐色。二つの石を光に当てて見比べましょう。",
  "軽やかな印象にはシトリン、輪郭を強調したいときにはタイガーアイを添えます。",
  [
   14,
   51
  ]
 ],
 [
  "citrine-meaning",
  "石の意味",
  "シトリンの明るい色と石言葉",
  "やわらかな黄から深い黄金色に広がる、温かい色合いの石です。",
  "水晶と合わせて透明感を出したり、スモーキークォーツで深みを加えたりできます。",
  [
   21,
   6,
   53
  ]
 ],
 [
  "christmas-gift-guide-crystal-bracelet",
  "ギフト",
  "クリスマスに贈る天然石",
  "赤と緑の季節色も、透明な石を足すと日常の装いに合わせやすくなります。",
  "赤や緑を差し色にし、残りを白や透明にすると控えめなギフトに仕上がります。",
  [
   55,
   54,
   1
  ]
 ],
 [
  "chinese-new-year-crystal-bracelet-guide",
  "ギフト",
  "春節に贈る天然石ブレスレット",
  "新しい年の門出に、赤と金色を添えた小さな贈り物を。",
  "温かみのある赤を主役に、黄色や茶色の珠で色をつなげます。",
  [
   48,
   64,
   55
  ]
 ],
 [
  "capricorn-zodiac-crystal",
  "星座と石",
  "山羊座とアメジスト",
  "深い紫を使った、落ち着きのある山羊座のデザインに。",
  "黒曜石と合わせれば引き締まり、水晶と合わせれば軽やかな色合いになります。",
  [
   13,
   72
  ]
 ],
 [
  "cancer-zodiac-crystal",
  "星座と石",
  "蟹座とムーンストーン",
  "柔らかい月の光をテーマに、乳白色と青みのある石を並べます。",
  "白い珠の間に淡いブルーを少し添えると、月光を思わせる配色に。",
  [
   41,
   32
  ]
 ],
 [
  "bridesmaid-gift-guide-crystal-bracelet",
  "ギフト",
  "ブライズメイドに贈るブレスレット",
  "お揃いのテーマを決めて、それぞれの好きな色で少しずつ変えてみましょう。",
  "共通の主石をひとつ選び、アクセントの珠だけ相手ごとに変えるのがおすすめです。",
  [
   53,
   54,
   27
  ]
 ],
 [
  "august-birthstone",
  "誕生石",
  "8月の誕生石 ペリドット",
  "光を含むオリーブグリーンが、夏の明るい装いに映えます。",
  "黄色みのある緑に白いパーツを合わせると、軽やかで爽やかです。",
  [
   34,
   11
  ]
 ],
 [
  "aries-zodiac-crystal",
  "星座と石",
  "牡羊座とカーネリアン",
  "赤や暖色の石で、春の始まりを思わせる一本に。",
  "主石の両側に小さな透明の珠を置くと、色の濃さが印象的に見えます。",
  [
   17,
   7
  ]
 ],
 [
  "aquarius-zodiac-crystal",
  "星座と石",
  "水瓶座をテーマにした天然石",
  "冬の空気を思わせる澄んだ色を使い、自由な配列を楽しみましょう。",
  "透明な水晶と紫系の石を並べ、好きな場所に一粒だけ青を添えます。",
  [
   67,
   17
  ]
 ],
 [
  "april-birthstone",
  "誕生石",
  "4月の誕生石 ダイヤモンド",
  "澄んだ輝きが印象的な4月の誕生石を、色合わせのヒントに。",
  "透明な水晶で光の通り道を作ると、周囲の石の色も引き立ちます。",
  [
   30,
   29
  ]
 ],
 [
  "anniversary-gift-guide-crystal-bracelet",
  "ギフト",
  "記念日に選ぶ天然石ブレスレット",
  "一緒に訪れた場所や思い出の色を、自分たちらしい配列に。",
  "同じ主石で紐の色だけ変えたり、二人分の差し色を交換したりして楽しめます。",
  [
   49,
   54,
   5
  ]
 ],
 [
  "amethyst-meaning",
  "石の意味",
  "アメジストの紫と石言葉",
  "薄いラベンダーから濃い紫まで穏やかな表情を楽しめる、紫水晶のガイドです。",
  "白や透明な水晶を少し加えると、紫の濃淡がより美しく見えます。",
  [
   15,
   62,
   53
  ]
 ]
];
  const posts=articleData.map(([slug,category,title,intro,tip,related],index)=>({slug,category,title,intro,tip,related,date:index===0?'2026年11月1日':'2026年8月12日'}));
  const categories=['すべて','サイズ','私たちの考え','天然石の知識','星座と石','ギフト','石の意味','配送とよくある質問','誕生石','石の比較','私たちの物語','デザイン','天然石のお手入れ','クリスタル','入門','コミュニティ'];
  const groupInfo={
    'サイズ':['手首から考える','同じ長さの配列でも、珠の直径でフィット感が変わります。実際の手首を測ってから、お好みの余裕を考えましょう。','工房でサイズを試す'],
    '私たちの考え':['身につける人を思い浮かべる','思い出の景色、好きな季節、いつも選ぶ洋服の色。一本に込めたいテーマが決まると、天然石選びが楽しくなります。','自分の一本を作る'],
    '天然石の知識':['天然石を見比べる','自然にできた石には、一粒ごとに模様や透明感の違いがあります。明るいところで角度を変えて見比べてください。','石の組み合わせを試す'],
    '星座と石':['星座を配色のヒントに','星座と天然石の結びつきは、伝統やデザインのテーマのひとつです。決められた組み合わせにとらわれず、自分が好きな色を添えてください。','星座カラーでデザインする'],
    'ギフト':['贈る相手に合わせて','普段身につけているアクセサリー、好きな色、手首のサイズを思い浮かべてみましょう。ご注文時にギフトラッピングもお選びいただけます。','贈り物をデザインする'],
    '石の意味':['石言葉を楽しむ','石言葉は古くからの伝承や文化に由来します。願いや好きな雰囲気を思い浮かべながら選ぶ、デザインの参考としてお楽しみください。','石を選んでみる'],
    '配送とよくある質問':['お届けまでの流れ','発送時には追跡番号をメールでご案内します。日本国内はヤマト運輸（クロネコヤマト）または佐川急便がお届けします。','工房を見る'],
    '誕生石':['誕生月の色を取り入れる','誕生石は月ごとの記念や贈り物のヒントになります。該当する石がないときは、似た色の天然石を「誕生月をイメージした配色」として楽しめます。','誕生月の色でデザインする'],
    '石の比較':['色と質感の違い','写真を見るときは、色だけでなく、光の通り方や粒ごとの模様にも注目してみてください。','工房で並べてみる'],
    '私たちの物語':['お客様のデザインから','ENORA-DIYでは、お選びいただいた石を一本ずつ手作業でつないでいます。仕上がった手元が思い浮かぶ配列を、工房でぜひお試しください。','工房をのぞく'],
    'デザイン':['組み合わせを考える','ひとつ主役を決め、周りの色や珠のサイズを少しずつ変えてみましょう。配列を入れ替えながら比べると、好みが見つかります。','配列を試す'],
    '天然石のお手入れ':['長く楽しむために','硬さや水への強さは石によって違います。外したあとはこすりすぎず、ひとつずつやさしく扱いましょう。','工房を見る'],
    'クリスタル':['色と石言葉を選ぶ','石にまつわる伝承を、日々の装いや配色のヒントとして楽しみます。','テーマに合わせて選ぶ'],
    '入門':['工房で最初の一粒を','色や石の意味で珠を探し、サイズを選んで配列に加えます。紐の色と手首サイズも、順に確認できます。','最初の一本をデザインする'],
    'コミュニティ':['一本に表情をつくる','同じ石を使う二本でも、珠の並び方や紐の色で雰囲気が変わります。気になった配色を工房で試してみましょう。','デザインを試す']
  };
  const policyMap={contact:0,custom:1,privacy:2,terms:3,shipping:4,returns:5};
  const titles={contact:'お問い合わせ',custom:'オーダーメイドについて',privacy:'プライバシーポリシー',terms:'利用規約',shipping:'発送・配送・送料について',returns:'返品・交換・修理について'};
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const part=()=>{try{return decodeURIComponent(location.hash.slice(1).split('/')[1] || '')}catch{return ''}};
  const route=()=>location.hash.slice(1).split('/')[0] || 'home';
  const link=(to,text,cls='')=>'<a class="'+cls+'" href="#'+to+'">'+esc(text)+'</a>';
  const act=(action,text,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-act="rp-'+action+'" '+attrs+'>'+esc(text)+'</button>';
  const cta=(to,text)=>link(to,text,'rp-dark rp-cta');
  let category='すべて';
  let focusBeforeSheet=null;
  function userIcon(){
    return '<span class="rp-avatar" aria-hidden="true"><span></span><i></i></span>';
  }
  function accountIntro(){
    return '<div class="rp-account-intro">'+userIcon()+'<h1>ログインしていません</h1><p>ログインして、デザインの保存や注文の管理ができます。</p>'+link('login','ログイン','rp-dark rp-login-link')+act('tracking','ゲストで注文した方はこちら','rp-guest')+'</div>';
  }
  function account(){
    return '<div class="rp-account-wrap"><section class="rp-account-card">'+accountIntro()+'</section></div>';
  }
  const field=(label,type,placeholder,name,autocomplete)=>'<label class="rp-field"><span>'+esc(label)+'</span><input required type="'+type+'" name="'+name+'" autocomplete="'+autocomplete+'" placeholder="'+esc(placeholder)+'"></label>';
  function login(mode){
    const register=mode==='register',forgot=mode==='forgot';
    const form=forgot?
      '<h1 class="rp-reset-title">パスワードをお忘れですか？</h1><p class="rp-reset-copy">登録時のメールアドレスを入力してください。再設定リンクをお送りします。</p>'+field('メールアドレス','email','メールアドレスを入力','email','email')+'<button type="submit" class="rp-dark rp-submit">再設定リンクを送る</button>'+link('login','ログインに戻る','rp-cancel'):
      '<nav class="rp-auth-tabs" aria-label="アカウント">'+link('login','ログイン',!register?'active':'')+link('register','新規登録',register?'active':'')+'</nav>'+field('ユーザー名 / メールアドレス','text','ユーザー名またはメールアドレス','username','username')+field('パスワード','password','パスワードを入力','password',register?'new-password':'current-password')+(register?field('ニックネーム','text','ニックネームを入力','nickname','nickname'):link('forgot','パスワードをお忘れですか？','rp-forgot-link'))+'<button type="submit" class="rp-dark rp-submit">'+(register?'新規登録':'ログイン')+'</button><button type="button" class="rp-google" data-act="rp-google"><b>G</b> Google でログイン</button>'+link('account','キャンセル','rp-cancel rp-desktop');
    return '<div class="rp-account-wrap"><section class="rp-account-card rp-auth-card"><div class="rp-mobile-ghost" inert aria-hidden="true">'+accountIntro()+'</div><div class="rp-auth-layer"><a href="#account" class="rp-mobile-close" aria-label="閉じる">×</a><form class="rp-auth-form" data-rp-form="'+mode+'">'+form+'<p class="rp-result" aria-live="polite" hidden></p></form></div></section></div>';
  }
  function policyKey(id){return Object.hasOwn(policyMap,id)?id:Object.keys(policyMap).find(k=>String(policyMap[k])===id)||'shipping'}
  function policyBody(id){
    id=policyKey(id);
    const data=window.ENORA_DATA.policies[policyMap[id]][1];
    const lines=data.filter((x,i)=>i>0&&x!==titles[id]);
    return lines.map(s=>{const isTitle=s.length<25&&!/[。、＠@]/.test(s)&&!s.includes('ENORADIY-');let text=esc(s).replaceAll('enoradiyshop@gmail.com','<a href="mailto:enoradiyshop@gmail.com">enoradiyshop@gmail.com</a>');
      if(id==='shipping' && s.includes('20,000円を超える'))text+=' 送料無料の判定には割引後の商品小計を使用し、ラッピング代は含みません。';
      return isTitle?'<h3>'+text+'</h3>':'<p>'+text+'</p>'}).join('')+(id==='contact'?'<img class="rp-line" src="images/line.webp" alt="公式LINEのQRコード">':'');
  }
  function sheetInner(kind){
    const tracking=kind==='tracking';
    if(tracking)return '<header><h2>注文を確認する</h2>'+act('close','×','rp-x','aria-label="閉じる"')+'</header><form class="rp-lookup" data-rp-form="tracking"><input required placeholder="注文番号" aria-label="注文番号" name="order" autocomplete="off"><input type="email" required placeholder="注文時のメールアドレス" aria-label="注文時のメールアドレス" name="email" autocomplete="email"><button type="submit" class="rp-dark rp-submit">検索</button><p class="rp-result" aria-live="polite" hidden></p></form>';
    const key=policyKey(kind);
    return '<header><h2>'+titles[key]+'</h2>'+act('close','×','rp-x','aria-label="閉じる"')+'</header><div class="rp-policy-text">'+policyBody(key)+'</div><div class="rp-sheet-foot">'+act('close','閉じる','rp-dark')+'</div>';
  }
  function closeSheet(){
    const dlg=document.querySelector('dialog.rp-sheet');
    if(!dlg)return;
    dlg.close();
  }
  function openSheet(kind,deep=false){
    let dlg=document.querySelector('dialog.rp-sheet');
    if(dlg && dlg.dataset.kind===kind && dlg.open)return;
    if(dlg){dlg.close();dlg.remove()}
    const origin=location.hash;
    focusBeforeSheet=document.activeElement;
    dlg=document.createElement('dialog');
    dlg.className='rp-sheet'+(kind==='tracking'?' rp-track':'');
    dlg.dataset.kind=kind;
    dlg.dataset.origin=location.hash;
    dlg.setAttribute('aria-label',kind==='tracking'?'注文を確認する':titles[policyKey(kind)]);
    dlg.innerHTML='<div class="rp-sheet-box">'+sheetInner(kind)+'</div>';
    dlg.addEventListener('click',ev=>{if(ev.target===dlg)closeSheet()});
    dlg.addEventListener('close',()=>{dlg.remove();if(deep&&location.hash===origin)go(kind==='tracking'?'account':'home');else if(focusBeforeSheet?.isConnected)focusBeforeSheet.focus({preventScroll:true})},{once:true});
    document.body.appendChild(dlg);
    dlg.showModal();
  }
  window.addEventListener('hashchange',()=>{const dlg=document.querySelector('dialog.rp-sheet[open]');if(dlg&&dlg.dataset.origin!==location.hash)dlg.close()});
  function deepSheet(kind){const key=route();setTimeout(()=>{if(route()===key)openSheet(kind,true)},0);return key==='tracking'?account():'<div class="rp-direct"></div>'}
  function tracking(){return deepSheet('tracking')}
  function blog(){
    const available=category==='すべて'?posts:posts.filter(p=>p.category===category);
    const filters=categories.map(c=>act('cat',c,'rp-filter'+(category===c?' active':''),'aria-pressed="'+(category===c)+'" data-cat="'+esc(c)+'"')).join('');
    const cards=available.map(p=>'<a class="rp-post-card" href="#post/'+encodeURIComponent(p.slug)+'"><time>'+p.date+'</time><h2>'+esc(p.title)+'</h2><p>'+esc(p.intro)+'</p><span class="rp-read">続きを読む</span></a>').join('');
    return '<section class="rp-blog" aria-label="天然石の読みもの"><nav class="rp-filters" aria-label="記事カテゴリー">'+filters+'</nav><div class="rp-posts">'+cards+'</div></section>';
  }
  function stepList(arr){return '<ol class="rp-steps">'+arr.map(([label,body])=>'<li><strong>'+esc(label)+'</strong><p>'+esc(body)+'</p></li>').join('')+'</ol>'}
  const firstSteps=[['テーマを決める','贈り物、毎日の装い、願いを込めたお守り。仕上げたい雰囲気を思い浮かべましょう。'],['主役の石を選ぶ','気になる石を一粒選び、その色をデザインの軸にします。'],['合わせる色を選ぶ','同系色は穏やかに、反対の色は華やかに。透明な石を間に置くと自然につながります。'],['珠のサイズを比べる','6 mm、8 mm、10 mm の見え方を比べてみましょう。'],['手首を測る','メジャーを手首に軽く一周させてから、好みのフィット感を考えます。'],['一粒ごとの違いを楽しむ','天然石には自然な色の濃淡、内包物、模様の違いがあります。全体を少し離れて見て、配列を整えてください。']];
  const wristSteps=[['手首の周囲を測る','柔らかいメジャーを普段ブレスレットを着ける位置に一周させます。'],['好みのゆとりを考える','手首に沿う、普段使い、ゆったりなど、お好みのフィット感を決めてください。'],['珠の大きさと数を選ぶ','珠の直径と配列によって内周は変わります。工房で全体を見ながら調整しましょう。']];
  const stones={
    'tigers-eye':['タイガーアイ','勇気と決断','光の向きに沿って金色の縞が動きます。'],
    'strawberry-quartz':['ストロベリークォーツ','愛情と喜び','細かな赤色の内包物が見どころです。'],
    'smoky-quartz':['スモーキークォーツ','安定と落ち着き','煙がかった茶色の中にも、透ける部分が見られます。'],
    'rose-quartz':['ローズクォーツ','思いやりと愛','淡い紅色で、やや乳白がかった表情があります。'],
    'obsidian':['オブシディアン','守護','火山由来の天然ガラスで、磨くと強い艶が出ます。'],
    'moonstone':['ムーンストーン','新しい始まり','石の向きを変えると、内部を柔らかな光が横切ります。'],
    'green-phantom-quartz':['グリーンファントム','成長','結晶の成長跡が、緑の山影のように見えることがあります。'],
    'clear-quartz':['水晶','明晰さ','無色で透明な部分があり、他の石の色をよく引き立てます。'],
    'citrine':['シトリン','豊かさと喜び','明るい黄からはちみつ色まで幅のある石英です。'],
    'amethyst':['アメジスト','心の穏やかさ','紫色の石英で、淡い藤色から濃い紫まで色幅があります。']
  };
  const zodiac={
    virgo:['8月23日〜9月22日','clear-quartz'],taurus:['4月20日〜5月20日','rose-quartz'],
    scorpio:['10月23日〜11月21日','obsidian'],sagittarius:['11月22日〜12月21日','green-phantom-quartz'],
    pisces:['2月19日〜3月20日','strawberry-quartz'],libra:['9月23日〜10月22日','smoky-quartz'],
    leo:['7月23日〜8月22日','tigers-eye'],gemini:['5月21日〜6月20日','citrine'],
    capricorn:['12月22日〜1月19日','amethyst'],cancer:['6月21日〜7月22日','moonstone'],
    aries:['3月21日〜4月19日','carnelian'],aquarius:['1月20日〜2月18日','aquarius']
  };
  const birthWords=['実りと誠実','平穏と調和','航海と澄んだ海','永く続く絆','希望と若葉','月と移ろい','情熱と生命力','太陽と幸福','誠実と知恵','創造性と多彩さ','豊かさと喜び','旅と守護'];
  const themes={
    sleep:'アメジストの薄紫やムーンストーンの白が、静かな夜を想わせます。',protection:'黒曜石の艶とスモーキークォーツの落ち着いた茶色が、お守りをテーマにした装いに合います。',
    'new-beginnings':'ムーンストーンは新しい始まり、グリーンファントムは成長のモチーフで知られています。',luck:'シトリンの温かい黄やタイガーアイの金色は、豊かさを願う装飾に用いられてきました。',
    love:'ローズクォーツは愛情や優しさを表す石として、贈り物にも選ばれます。',focus:'透明な水晶は、澄んだ気持ちや明晰さの象徴です。',confidence:'タイガーアイは決断や勇気を表す模様石として親しまれています。',anxiety:'アメジストの淡い紫や乳白色の珠が、柔らかな配色を作ります。'
  };
  const occasionIdeas={
    valentines:'付き合い始めの贈り物|相手がよく着る服から一色選び、ピンクの石を一粒だけ添えます。',
    qixi:'二人で身につける配色|共通の石を一種類だけ決め、残りはそれぞれの好みで選びましょう。',
    'new-year':'一年のテーマを決める|挑戦を表す金色や、成長を表す緑から、今年取り入れたい色を決めます。',
    'new-job':'仕事に合わせた贈り物|オフィスでは袖口に収まる小さめの珠と落ち着いた配色が使いやすいです。',
    mothers:'誕生石を差し色に|お母さまの誕生月の色を一粒添えるだけで、その方らしい一本になります。',
    housewarming:'新しい住まいを思わせる石|木や観葉植物を思わせる茶色と緑を基調にすると、穏やかな贈り物になります。',
    graduation:'新しい暮らしへ|進学、就職、遠方への引っ越しなど、これからの生活で着けやすいデザインを考えます。',
    fathers:'普段の時計に合わせる|ベルトの革や金具の色を目安に、珠の色と太さを合わせてみましょう。',
    christmas:'冬の装いに合う色|ニットやコートの袖口から見える深い緑、赤、白を組み合わせます。',
    chinese:'春節を祝う色|赤を中心にゴールドの差し色を控えめに使うと、お祝いの雰囲気が伝わります。',
    bridesmaid:'全員でひとつの色を|ドレスの色と一種類の石を共通にし、他の珠を一人ずつ変えるのも素敵です。',
    anniversary:'記念日の意味を込める|思い出の季節や場所を表す色を選び、一緒に時間を重ねた印にしましょう。'
  };
  const sections={
    'why-design-your-own':[['選ぶ時間も思い出に','色から選ぶ人も、旅先で見た景色から考える人もいます。好きな珠を手にする場面を想像してみましょう。'],['作る順番を自分で決める','同じ珠でも、中央にひとつ置くか繰り返し並べるかで印象が変わります。']],
    'what-is-quartz-crystal-family-guide':[['石英の仲間','ロッククリスタル、アメジスト、シトリン、ローズクォーツは石英の変種です。'],['色が生まれる理由','微量な元素や結晶の状態により、同じ石英でも異なる色に見えます。'],['石英と異なる石','ムーンストーンは長石の仲間、オブシディアンは天然ガラスです。']],
    'shipping-returns-faq':[['制作と発送の流れ','入金確認後に製作し、完成写真をメールでご案内します。'],['返品・交換について','破損や誤配送の場合は、組み直す前にご連絡ください。'],['写真と石の違い','色合い、内包物、模様には天然素材ならではの個体差があります。']],
    'our-brand-story':[['好みはひとりずつ違う','淡い色に惹かれる人も、深い黒を好む人もいます。選んだひと粒から始められるようにしました。'],['一本に込める思い','自分のための記念にも、大切な方への贈り物にも。'],['工房でデザインする','作る色や順番を決めたら、画面で配列を確認します。']],
    'natural-crystal-variation-guide':[['自然の中で生まれた結晶','育った環境や微量な成分で色と模様が変わります。'],['よく見られる特徴','小さな内包物、縞模様、透明感の違いを見比べてみてください。'],['掲載写真との違い','写真は色の傾向を知る目安です。実物は一粒ずつ表情が異なります。']],
    'mens-crystal-bracelet-guide':[['落ち着いた色を選ぶ','黒曜石、スモーキークォーツ、タイガーアイなら普段着に合わせやすいです。'],['珠の比率','腕時計の厚さや袖口の幅を参考にサイズを決めます。'],['重ね着けのコツ','時計の文字盤に石が当たらない位置で着けてください。']],
    'how-to-tell-if-crystal-is-real':[['模様を観察する','天然石では、隣り合う珠にも濃淡や内包物の違いが見られます。'],['処理の表示を確認','染色や加熱などの処理は見た目だけで判別しにくいため、表示や説明を参考にしてください。'],['購入前に質問する','素材名、処理の有無、産地など気になる点を販売店に確認します。']],
    'how-to-cleanse-crystals':[['月明かりや音','天然石を楽しむ文化には、月明かりや音を使ったさまざまな習慣があります。'],['日光と水に注意','石によっては退色しやすく、水が糸や金属を傷める場合もあります。'],['日常のお手入れ','外した時に乾いた柔らかい布でそっと拭いてください。']],
    'crystal-bracelet-stacking-guide':[['本数と太さ','まず二本で、片方を細めにすると手元がまとまります。'],['色をひとつ揃える','両方に共通の色を取り入れると、異なる石でも自然につながります。'],['傷を防ぐ','硬さの違う素材が強くぶつからないようにご注意ください。']],
    'crystal-bracelet-diy-beginners-guide':[['工房で使うもの','選ぶのは珠、紐の色、手首サイズ。画面上でひとつずつ確認できます。'],['最初の珠を選ぶ','まず好みの石をひとつ置き、隣に置く色を考えます。'],['仕上がりを確認','全体の配列とサイズを確認し、色の偏りがあれば順番を調整します。']],
    'crystal-bracelet-care-guide':[['衝撃を避ける','石や金具が床・机の角などに強く当たらないようにします。'],['薬品に注意','香水や洗剤を使うときは外してください。'],['保管する','柔らかな袋に一本ずつ入れ、直射日光や高湿度を避けます。'],['乾拭きする','強くこすらず、乾いた柔らかい布で汗や汚れを拭き取ります。']],
    'crystal-bead-size-guide':[['小さめの珠','6〜8 mmは繊細な印象で、時計や他のブレスレットとも合わせやすいサイズです。'],['中くらいの珠','10〜14 mmになると模様が見やすく、一粒の存在感が増します。'],['大きな珠','16〜20 mmは主役の一粒として使うと、全体の重さを抑えやすくなります。']],
    'community-design-stories':[['配色の見本から','気に入った組み合わせは、石を一種類変えるだけでも新鮮に見えます。'],['月の庭を思わせる一本','乳白色をベースに淡い緑を散らして、夜の庭と月明かりを表現します。']]
  };
  const sectionHTML=([h,t])=>'<section><h2>'+esc(h)+'</h2><p>'+esc(t)+'</p></section>';
  const questions=items=>'<section class="rp-article-faq"><h2>よくあるご質問</h2>'+items.map(([q,a])=>'<h3>'+esc(q)+'</h3><p>'+esc(a)+'</p>').join('')+'</section>';
  const pick=(q,a)=>[q,a];
  function postBody(p){
    const group=groupInfo[p.category];
    let rows=[],extra='',qa;
    if(p===posts[0]){
      rows=firstSteps.map(([h,t],i)=>[(i+1)+'. '+h,t]);
      qa=[pick('初心者におすすめの石は？','透明な水晶は他の色と合わせやすく、最初の一本に取り入れやすい石です。'),pick('違う種類の石を混ぜてもよいですか？','はい。色、透明感、粒の大きさの繰り返しを考えると、まとまって見えます。'),pick('ブレスレットのサイズはどう選びますか？',wristSteps[0][1])];
    }else if(p===posts[1]){
      extra='<h2>3つのステップ</h2>'+stepList(wristSteps)+'<h2>フィット感の目安</h2><table><thead><tr><th>着け心地</th><th>選ぶポイント</th></tr></thead><tbody><tr><td>手首に沿う</td><td>動きの少ないフィット感</td></tr><tr><td>日常使い</td><td>指先が入る程度の余裕</td></tr><tr><td>ゆったり</td><td>抜け落ちないかを確認</td></tr></tbody></table>';
    }else if(p.category==='星座と石'){
      const [period,key]=zodiac[p.slug.split('-')[0]],stone=stones[key],sign=p.title.match(/^.*?座/)[0];
      rows=[[sign+'　'+period,p.intro],[stone?stone[0]+'が象徴するもの':'星座と天然石の組み合わせ',stone?stone[2]+stone[0]+'は、'+stone[1]+'の象徴として親しまれています。':group[1]],['ブレスレットに取り入れる',p.tip]];
      qa=[pick(sign+'の期間は？',period+'が目安です。'),pick('他の星座の石も使えますか？','好きな色や模様の石を自由に合わせられます。'),pick('どんな配色が合いますか？',p.tip)];
    }else if(p.category==='誕生石'){
      const month=Number.parseInt(p.title),name=p.title.split(' ').slice(1).join(' ');
      rows=[[month+'月の誕生石',p.intro],[name+'に込める意味',month+'月を表す石は「'+birthWords[month-1]+'」を想わせ、誕生日の記念に選ばれます。'],['誕生月の色を身につける',p.tip]];
      qa=[pick(month+'月の誕生石は？',name+'が代表的です。'),pick('誕生石の色だけでデザインできますか？',group[1]),pick('誕生日の贈り物に選ぶには？','相手の普段の服や腕時計に合わせて珠のサイズを選びます。')];
    }else if(p.category==='石の意味'){
      const [name,meaning,texture]=stones[p.slug.replace(/-meaning$/,'')];
      rows=[[name+'とは',texture],[name+'の石言葉',name+'は「'+meaning+'」を象徴する石として親しまれています。'],['伝統と装い',group[1]],['手元で生かす',p.tip],['お手入れ','着用後は柔らかい布で軽く拭き、他のアクセサリーと分けて保管してください。']];
      qa=[pick(name+'は何を象徴しますか？',meaning+'を表します。'),pick('どんな見た目の石ですか？',texture),pick('何色と合わせるのがおすすめですか？',p.tip)];
    }else if(p.category==='石の比較'){
      const [a,b]=p.slug.split('-vs-').map(key=>stones[key]);
      rows=[['二つの石を比べる',p.intro],['色や質感の違い',a[0]+'は'+a[2]+' 一方、'+b[0]+'は'+b[2]],['石が象徴するもの',a[0]+'は「'+a[1]+'」、'+b[0]+'は「'+b[1]+'」を表すとされています。'],['どちらを選ぶ？',p.tip]];
      if(a[0]==='オブシディアン')rows.push(['耐久性について','火山ガラスの黒曜石は割れやすいので、固いものとの衝突を避けてください。']);
    }else if(p.category==='クリスタル'){
      rows=[[p.title,themes[p.slug.slice('crystals-for-'.length)]],['身につけ方',p.tip]];
    }else if(p.category==='ギフト'){
      const idea=Object.entries(occasionIdeas).find(([key])=>p.slug.startsWith(key));
      rows=[idea?idea[1].split('|'):[group[0],group[1]],['色や模様で選ぶ',p.tip],['相手に合うサイズを','普段のブレスレットや手首を測り、着け心地を確かめましょう。'],['贈る日を決めたら','お届けに必要な日数と、ギフトラッピングの内容を注文前に確認してください。']];
    }else if(p.slug==='crystal-color-pairing-guide'||p.slug==='crystal-bracelet-design-inspiration'){
      const colours=[['クリアと乳白色',['#e6e9e9','#f3f0e7','#d5d3cc']],['淡いピンク',['#f1ced7','#eae1de','#f5f2ea']],['深い緑',['#698676','#c5cec0','#e9e7db']],['ゴールドとブラウン',['#c9a05c','#805637','#554540']],['モノトーン',['#242529','#7f8388','#ececea']]];
      extra='<div class="rp-palette-grid">'+colours.map(([name,cs])=>'<div><span>'+cs.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span><strong>'+name+'</strong></div>').join('')+'</div>';
      rows=[[group[0],p.tip]];
    }else{
      rows=sections[p.slug]||[[group[0],group[1]],['デザインのポイント',p.tip]];
    }
    qa ||= [pick('初めて選ぶときのポイントは？',p.tip),pick('どこで組み合わせを試せますか？','DIY工房で珠を選び、並べ替えながら確認できます。')];
    return {body:extra+rows.map(sectionHTML).join(''),faq:questions(qa)};
  }
  function post(){
    const p=posts.find(x=>x.slug===part())||posts.find(x=>x.slug==='our-brand-story');
    const {body,faq}=postBody(p), first=p===posts[0];
    const related=p.related.map(i=>posts[i]);
    const cover=first?'':'<div class="rp-cover"><img src="images/ref-pages/article-cover.webp" alt=""></div>';
    const links=related.length?'<h2>あわせて読みたい</h2><ul>'+related.map(r=>'<li>'+link('post/'+r.slug,r.title)+'</li>').join('')+'</ul>':'';
    return '<article class="rp-post"><div class="rp-post-back">'+link('blog','← 戻る')+'</div>'+cover+'<h1>'+esc(p.title)+'</h1><div class="rp-prose"><p>'+esc(p.intro)+'</p>'+body+(first?'':'<div class="rp-article-cta"><h3>自分だけの一本を作る</h3>'+cta('studio',groupInfo[p.category][2]+' →')+'</div>')+links+faq+'</div></article>';
  }
  const faq=[
    ['オンラインでオリジナルのブレスレットを作れますか？','DIY工房で石、順番、サイズ、紐の色を選んでデザインできます。'],
    ['天然石と珠のサイズを選べますか？','色や意味で石を選べます。使えるサイズは石ごとに異なります。'],
    ['注文前にデザインは見られますか？','工房の2Dプレビューで並び順や見た目を確認できます。'],
    ['完成後、いつ発送されますか？','通常は入金確認後1〜3日で制作し、完成写真をご案内します。注文が集中する場合は4〜7日ほど頂きます。'],
    ['オーダーメイドの返品はできますか？','商品の間違いや破損があった場合は、組み直す前にご連絡ください。詳細は返品・交換の案内で確認できます。'],
    ['天然石はすべて同じ色ですか？','天然素材のため、色、模様、内包物は一粒ごとに異なります。']
  ];
  function guide(){
    return '<div class="rp-guide"><div class="rp-guide-inner"><nav class="rp-breadcrumb">'+link('home','ホーム')+' / 天然石ブレスレットの作り方</nav><div class="rp-guide-hero"><div><h1>自分だけの天然石ブレスレットを作る</h1><p>天然石を一粒ずつ選び、トレイに並べてデザイン。ENORA-DIY が仕上がりを確認しながら手作業でお仕立てします。</p><p>淡い色も、鮮やかな色も。あなたらしい一本を作りましょう。</p>'+cta('studio','デザインを始める')+'</div><img src="images/ref-pages/guide-bracelet.png" alt="色とりどりの珠を並べたブレスレット"></div><section><h2>4つのステップで作る</h2><div class="rp-guide-grid">'+[['天然石を選ぶ','石の意味や色、サイズを見ながら、気になる珠を選びます。'],['デザインを並べる','トレイで順番を調整し、紐の色を決めます。'],['仕上がりを確認','プレビューで全体を見て、手首サイズと配列を確認します。'],['注文して、お仕立て','デザインに沿って一粒ずつ手作業でつなぎます。']].map(([h,b],i)=>'<div><h3>'+(i+1)+'. '+h+'</h3><p>'+b+'</p></div>').join('')+'</div>'+cta('studio','自分のブレスレットを作る')+'</section><section><h2>天然石の選び方</h2><p>天然石の色や質感は種類ごとに異なります。代表的な四つの石を見比べてみましょう。</p><ul class="rp-stone-cards"><li><b>ローズクォーツ</b>　柔らかなピンク</li><li><b>オブシディアン</b>　艶やかな黒</li><li><b>タイガーアイ</b>　金褐色の縞</li><li><b>スモーキークォーツ</b>　透き通った茶色</li></ul><p>似た色を合わせると穏やかに、明るさが違う石を組み合わせると輪郭が引き立ちます。模様や色合いは一粒ごとに異なります。</p>'+link('post/'+posts[0].slug,'初めての石選びを読む')+'</section><section><h2>エネルギー診断と守護星診断</h2><p>迷ったときは、工房の二つの診断から石選びのヒントを探しましょう。</p><div class="rp-guide-grid"><div><h3>'+link('quiz','エネルギー診断')+'</h3><p>5つの質問から、その日の気分や願いに寄り添う色や天然石を提案します。</p></div><div><h3>'+link('birthday','守護星診断')+'</h3><p>誕生日をもとに星座や守護星を調べ、自分に似合う石や色を見つけます。</p></div></div><p class="rp-guide-note">診断はブレスレットのデザインや石選びの参考としてお楽しみください。</p></section><section><h2>手首サイズを選ぶ</h2><p>柔らかいメジャーを手首に一周させ、お好みのゆとりを考えてサイズを選びます。珠の直径によって着けた時の印象やフィット感が変わります。配列を調整し、ゴム紐の色と仕上がりも工房でご確認ください。</p>'+link('post/wrist-size-measuring-guide','手首の測り方を見る')+'</section><section><h2>配送とオーダーメイドについて</h2><ul class="rp-delivery-facts"><li>入金確認後、お選びの石と配列に合わせて一本ずつ手作業でつなぎます。</li><li>完成後は実物の写真をメールでお送りし、発送時に追跡番号をご案内します。</li><li>日本国内はヤマト運輸（クロネコヤマト）または佐川急便でお届けします。</li><li>オーダーメイド品に破損や誤配送があった場合は、組み直す前にご連絡ください。</li></ul><p class="rp-guide-note">制作・配送・返品の詳しい条件は、ホーム下部の各ご案内からもご確認いただけます。</p>'+act('policy','発送・配送・送料について','rp-inline','data-policy="shipping"')+'</section><section><h2>よくあるご質問</h2>'+faq.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</section><div class="rp-guide-last"><h2>あなたのデザインを始めましょう</h2><p>好きな珠を一粒ずつ並べ、あなただけのブレスレットを工房で組み立ててみてください。</p>'+cta('studio','DIY工房へ')+'</div></div></div>';
  }
  document.addEventListener('submit',ev=>{
    const f=ev.target.closest('form[data-rp-form]');if(!f)return;
    ev.preventDefault();
    if(!f.reportValidity())return;
    const note=f.querySelector('.rp-result');
    const messages={login:'画面プレビューのため、ログイン情報は送信されません。',register:'画面プレビューのため、アカウントは作成されません。',forgot:'画面プレビューのため、再設定メールは送信されません。',tracking:'画面プレビューのため、実際の注文情報は照会できません。'};
    note.hidden=false;note.textContent=messages[f.dataset.rpForm];f.reset();
  });
  function click(action,el){
    if(!action?.startsWith('rp-'))return false;
    switch(action){
      case 'rp-close':closeSheet();return true;
      case 'rp-policy': {
        const slug=policyKey(el.dataset.policy||'contact');
        if (woo?.policies?.[slug]) location.assign(woo.policies[slug]);
        else openSheet(slug);
        return true;
      }
      case 'rp-tracking':if (woo?.tracking) location.assign(woo.tracking); else openSheet('tracking');return true;
      case 'rp-cat':{category=el.dataset.cat;
        const scroller=el.parentElement,offset=scroller.scrollLeft;
        render();const nav=document.querySelector('.rp-filters');
        if(nav){nav.scrollLeft=offset;nav.querySelector('.active')?.focus({preventScroll:true})}return true}
      case 'rp-google':{const m=el.closest('form').querySelector('.rp-result');m.hidden=false;m.textContent='画面プレビューのため、Googleへの認証リクエストは送信されません。';return true}
      default:return false;
    }
  }
  window.RefPages={routes:{account,login:()=>login('login'),register:()=>login('register'),forgot:()=>login('forgot'),tracking,blog,post,guide,about:()=>post(),contact:()=>deepSheet('contact'),policy:()=>deepSheet(part())},click,change:()=>false};
})();
