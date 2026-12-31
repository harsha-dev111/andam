/* Real products read from Nykaa's public category pages. Every claim here comes from the product's own listing name.
   Prices are the price shown on the date given. type|brand|name|kind|skin|wear claim|water claim|easy|price|path|shades|date */
{
const T=globalThis.VT,A='31 Dec 2026',O='Oct 2026';
const R=`
primer|Maybelline|Shine Stopper 3-in-1 Serum Primer|matte|o||||359|maybelline-new-york-shine-stopper-3-in-1-serum-primer/p/27129601||A
primer|e.l.f.|Power Grip Primer|grip||grip||1|1300|e-l-f-cosmetics-power-grip-primer/p/27404328||A
primer|Nykaa Cosmetics|Grip It Up Primer|grip||12 hours||1|449|nykaa-cosmetics-grip-it-up-primer/p/26816255||A
primer|MARS|Illuminati Base Primer + Strobe Cream|glow|||||319|mars-illuminati-base/p/5855807||A
primer|MARS|Zero Face Primer Pore Perfection|pore|||||239|mars-zero-face-primer/p/15739965||A
primer|RENEE|Bollywood Filter Pore Blurring Primer|pore|||||399|renee-cosmetics-bollywood-filter-face-primer/p/17446233||A
primer|Insight Cosmetics|Pore Minimizer Primer|pore|||||133|insight-cosmetics-pore-minimizer-primer/p/12199394||A
primer|Lakmé|Unreal Blurfect Long Stay Primer, mini|matte||long stay|||315|lakme-absolute-blur-perfect-makeup-primer-10-g/p/799168||A
primer|Flicka|Silk Touch Milk Cream Primer|hydrate|||||836|flicka-silk-touch-milk-cream-concentrate-primer-moisturizer/p/17051860||A
primer|Embryolisse|Lait-Crème Concentré|hydrate|||||1607|embryolisse-lait-creme-concentre/p/403564||A
corrector|Insight Cosmetics|Pro Concealer Palette, Corrector|palette|||||242|insight-cosmetics-pro-concealer-palette-corrector/p/728630||A
corrector|Swiss Beauty|Cover Play Concealer Palette|palette|||||254|swiss-beauty-cover-play-concealer-palette/p/27687379|2|A
foundation|Maybelline|Fit Me Matte + Poreless 16H Oil Control|matte|o|16 hours|||475|maybelline-new-york-fit-me-matte-poreless-foundation/p/31074|21|A
foundation|Maybelline|Fit Me Matte + Poreless, tube|matte|o|16 hours|||263|maybelline-new-york-fit-me-matte-poreless-liquid-foundation-tube/p/408011|6|A
foundation|Maybelline|Super Stay Lumi-Matte|satin||30 hours|||719|maybelline-new-york-super-stay-lumi-matte-liquid-foundation/p/14527793|15|A
foundation|Maybelline|Super Stay Lumi-Matte, small|satin||30 hours|||299|maybelline-new-york-super-stay-lumi-matte-liquid-foundation/p/21971571|10|A
foundation|Nykaa Cosmetics|All Day Matte Long Wear|matte||long wear|||509|nykaa-cosmetics-all-day-matte-liquid-foundation-with-pump/p/4992170|15|A
foundation|Kay Beauty|Full Coverage Cloud Cushion, SPF 40|natural||||1|1039|kay-beauty-hydra-cloud-cushion-foundation/p/21855514|18|A
foundation|L'Oréal Paris|Infallible 24H Tinted Serum, Dewy & Radiant|dewy||24 hours|||849|l-oreal-paris-infallible-24h-tinted-serum-foundation-light-weight-coverage-dewy-radiant-finish/p/19873680|12|A
foundation|Flicka|The Base Story, Satin Matte|satin|||||929|flicka-the-base-story/p/15306413|8|A
foundation|Maybelline|Super Stay Matte Max Cushion|matte||long wear||1|899|maybelline-new-york-super-stay-matte-max-cushion-foundation/p/28532404|11|A
foundation|Estée Lauder|Double Wear Matte, travel size|matte||long wear|||2500|estee-lauder-double-wear-tavel-size-stay-in-place-longwear-matte-foundation-spf-10/p/25074459|7|A
foundation|Charlotte Tilbury|Airbrush Flawless Foundation|natural|||||4548|charlotte-tilbury-aff-foundation/p/20595581|33|A
foundation|Insight Cosmetics|Skin Tint 5-in-1 Serum Foundation|natural|||||303|insight-cosmetics-skin-tint-5in1-multifunctional-serum-foundation/p/22664907|8|A
skin_tint|House of Makeup|Face Anything Luminous Skin Tint, SPF 25|dewy|s||||699|house-of-makeup-face-anything-skin-tint/p/12342932|11|A
skin_tint|Kay Beauty|Hydra Glow Serum Skin Tint, SPF 40|dewy|||||959|kay-beauty-hydra-glow-tinted-sunscreen-broad-spectrum-protection/p/25764507|8|A
skin_tint|Maybelline|Fit Me Glow BB Skin Tint, SPF 50|dewy|dn||||429|maybelline-new-york-fit-me-bb-nude-glow-bb-cream/p/25122640|9|A
skin_tint|M.A.C|Studio Radiance Skin Tint Stick|satin||||1|3300|m-a-c-studio-radiance-casual-skin-tint-stick/p/28410242|12|A
skin_tint|Insight Cosmetics|Skin Tint 5-in-1 Serum|natural|||||303|insight-cosmetics-skin-tint-5in1-multifunctional-serum-foundation/p/22664907|8|A
skin_tint|Pilgrim|Glow BB Cream SPF 50, Matte Finish|matte|odn||||356|pilgrim-bb-cream-with-spf-50-pa-instant-spot-coverage/p/13077114|3|A
bb|Pilgrim|Glow BB Cream SPF 50, Matte Finish|matte|odn||||356|pilgrim-bb-cream-with-spf-50-pa-instant-spot-coverage/p/13077114|3|A
bb|MARS|Lightweight BB Cream Foundation|natural|||||334|mars-lightweight-bb-cream-foundation/p/3685503|6|A
bb|RENEE|Everyday CC + BB Hybrid Cream|natural|||||225|renee-cosmetics-everyday-cc-bb-hybrid-cream/p/22494070|4|A
bb|Lakmé|Complexion Care CC Cream|natural|||||370|lakme-complexion-care-face-cream-37836/p/37835|5|A
bb|Maybelline|Fit Me Glow BB Skin Tint, SPF 50|dewy|dn||||429|maybelline-new-york-fit-me-bb-nude-glow-bb-cream/p/25122640|9|A
concealer|Maybelline|Fit Me Concealer, Oil-free|liquid|o||||509|maybelline-new-york-fit-me-concealer/p/31069|9|A
concealer|Maybelline|Instant Age Rewind Eraser|liquid||||1|447|maybelline-new-york-instant-age-rewind-concealer/p/189967|10|A
concealer|L'Oréal Paris|Infallible Full Wear|liquid||long wear|||629|l-oreal-paris-infallible-full-wear-concealer/p/648645|15|A
concealer|e.l.f.|Hydrating Camo Concealer|liquid|d||||880|e-l-f-cosmetics-hydrating-camo-concealer/p/2774024|10|A
concealer|e.l.f.|16HR Camo Concealer|liquid||16 hours|||863|e-l-f-cosmetics-16hr-camo-concealer/p/856721|11|A
concealer|Swiss Beauty|Full Coverage Liquid Concealer|liquid|||||199|swiss-beauty-liquid-concealer/p/419682|13|A
concealer|Insight Cosmetics|Buildable Long-lasting Concealer|liquid||long lasting|||131|insight-cosmetics-concealer/p/1264720|6|A
concealer|Nykaa Cosmetics|Matte To Last Full Coverage|liquid||long lasting|||454|nykaa-cosmetics-matte-to-last-concealer/p/11774917|9|A
concealer|Kay Beauty|Soft Matte Full Coverage|liquid|||||1079|kay-beauty-soft-matte-full-coverage-concealer/p/22778630|9|A
powder|Maybelline|Fit Me Matte + Poreless 16H Compact|pressed|o|16 hours||1|215|maybelline-new-york-fit-me-12hr-oil-control-compact/p/1131613|6|O
powder|Nykaa Cosmetics|All Day Matte 12HR Compact|pressed|o|12 hours||1|155|nykaa-all-day-matte-compact/p/1332859|7|O
powder|Lakmé|Forever Matte Compact|pressed||12 hours||1|229|lakme-face-it-compact/p/2732714|5|O
powder|MARS|HD Mattifying Compact|pressed||||1|261|mars-hd-mattifying-compact-powder/p/11766575|10|O
powder|Kay Beauty|Soft Matte Pressed Powder|pressed||||1|1079|kay-beauty-soft-matte-pressed-powder/p/23053290|10|O
powder|Huda Beauty|Easy Bake Airbrush Pressed Powder|pressed||||1|3250|huda-beauty-easy-bake-airbrush-matte-pressed-setting-powder/p/25385817|9|O
blush|Lakmé|Face It Blush|powder|||||248|lakme-face-it-blush/p/13340064|3|O
blush|MARS|Flush Of Love Blusher|powder|||||269|mars-flush-of-love/p/6955059|12|O
blush|Swiss Beauty|Cream It Up Blusher|cream||||1|224|swiss-beauty-cream-it-up-blusher-with-shea-butter/p/11772290|5|O
blush|Nykaa Cosmetics|Get Cheeky Blush Stick|stick||||1|389|nykaa-cosmetics-get-cheeky-blush-stick/p/16837897|6|O
blush|MARS|Liquid Blush Hour|liquid|||||254|mars-liquid-blush-hour-effortless-application/p/16520152|6|O
blush|e.l.f.|Camo Liquid Blush|liquid|||||935|e-l-f-cosmetics-camo-liquid-blush/p/18307817|9|O
blush|Insight Cosmetics|Lip & Cheek Tint|cream||||1|112|insight-cosmetics-lip-cheek-tint/p/12510832|5|O
blush|Kay Beauty|Velvet Dream Multi-Use Blush|cream||||1|959|kay-beauty-velvet-dream-multi-use-blush/p/17395669|4|O
blush|PIXI|On The Glow Blush, mini|stick|d|||1|1350|pixi-on-the-glow-blush-tinted-moisture-stick/p/22571303|3|O
blush|Rare Beauty|Soft Pinch Luminous Powder Blush|powder|||||3450|rare-beauty-soft-pinch-luminous-powder-blush/p/26114765|6|O
blush|Rare Beauty|Soft Pinch Matte Liquid Blush|liquid|||||3200|rare-beauty-soft-pinch-matte-liquid-blush/p/26114760|18|O
highlighter|Nykaa Cosmetics|Strobe & Glow Liquid|liquid|||||471|nykaa-strobe-glow-liquid-highlighter/p/551016|3|A
highlighter|Kay Beauty|Liquid Luminizing Highlighter|liquid|||||854|kay-beauty-liquid-highlighter/p/12918364|3|A
highlighter|MARS|Glowzilla Highlighter Palette|powder|||||341|mars-glowzilla-6-shade-face-highlighter-palette/p/13340653|3|A
highlighter|Insight Cosmetics|5 Shades Of Shine Brick|powder|||||228|insight-cosmetics-5-shades-of-shine-brick-highlighter/p/25419846|2|A
highlighter|L'Oréal Paris|Lumi Le Glass Stick|balm||||1|1249|l-oreal-paris-lumi-le-glass-multi-use-highlighter-stick/p/29888506|4|A
highlighter|FAE Beauty|Mirror Glaze Glass Balm|balm||||1|585|fae-beauty-mirror-glaze-glass-balm-illuminator-lunar/p/25046569||A
highlighter|Rare Beauty|Silky Touch Highlighter|powder|||||3550|rare-beauty-positive-light-silky-touch-highlighter/p/26114792|6|A
shadow|Nykaa Cosmetics|Eyes On Me! Quad Palette|palette|||||244|nykaa-cosmetics-eyes-on-me-4-in-1-quad-eyeshadow-palette/p/5692185|12|O
shadow|Nykaa Cosmetics|Eyes On Me! 10-in-1 Palette|palette|||||419|nykaa-eyes-on-me-10-in-1-eyeshadow-palette/p/713143|5|O
shadow|Nykaa Cosmetics|9-in-1 Multi Texture Palette|palette|||||629|nykaa-cosmetics-eye-go-bare-9-in-1-eyeshadow-palette/p/20792068|5|O
shadow|Kay Beauty|Discover Eyeshadow Quad|palette|||||699|kay-beauty-eye-kanvas-discover-eyeshadow-palette/p/18267040|7|O
shadow|Swiss Beauty|Ultimate 9 Colors Palette|palette|||||214|swiss-beauty-ultimate-shadow-palette/p/8423343|8|O
shadow|MORPHE|ChromaPlus 6-Pan Palette|palette|||||1800|morphe-chromaplus-6-pan-eyeshadow-palette/p/22036315|6|O
shadow_stick|Swiss Beauty|Jelly Verse Glow Eyeshadow Stick|stick||crease-proof||1|359|swiss-beauty-jelly-verse-glow-multi-use-stick-rich-color-payoff-crease-proof/p/23121453|6|O
shadow_stick|HYUE|AmplifEYE 3-in-1 Eye Crayon|stick||||1|879|hyue-amplifeyetm-eye-crayon-multi-use-eye-stick/p/25049764||O
shadow_stick|MORPHE|Mixed Signals Dual Ended Stick|stick||||1|1700|morphe-mixed-signals-dual-ended-cream-liquid-shadow-stick/p/22036311|8|O
shadow_stick|Charlotte Tilbury|Exaggereyes Shadow Stick|stick||||1|3500|charlotte-tilbury-exagger-eyes-easy-eyeshadow-stick/p/26557202|12|O
kajal|Maybelline|The Colossal Kajal 24 Hour|pencil||24 hours||1|180|maybelline-the-colossal-kajal-12-hour-smudge-free/p/12153||A
kajal|Kay Beauty|Waterproof 24 Hour Kajal|pencil||24 hours|1|1|279|kay-kohlstar-kajal-spade/p/573594||A
kajal|MARS|Kohl of Fame, Waterproof|pencil||long lasting|1|1|168|mars-kohl-of-fame-kajal-black/p/17108614||A
kajal|Blue Heaven|24hr Stay Kajal, Waterproof|pencil||24 hours|1|1|95|blue-heaven-walkfree-kajal-roll-on/p/821979||A
kajal|SUGAR|Kohl Of Honour, Waterproof|pencil||12 hours|1|1|199|sugar-kohl-of-honour-intense-kajal/p/1330905||A
kajal|Bobbi Brown|24 Hour Waterproof Kajal Liner|pencil||24 hours|1|1|1250|bobbi-brown-24-hr-waterproof-kajal-liner/p/21170416||A
kajal|FAE Beauty|Eye-Deal Kajal|pencil||||1|349|fae-beauty-eye-deal-kajal/p/28093395||A
liner|Maybelline|Tattoo Pen Liner, Water-proof|pen||48 hours|1|1|358|maybelline-new-york-line-tattoo-high-impact-liner-black/p/648700||O
liner|Maybelline|The Colossal Bold Liner, Waterproof|liquid|||1||239|maybelline-new-york-colossal-bold-eyeliner-black/p/492633||O
liner|KIRO|Waterproof Soft-Matte Pen|pen|||1|1|810|kiro-waterproof-soft-matte-eyeliner-pen/p/23507269||O
liner|Biotique|Magicliner Water Resistant|liquid|||1||67|biotique-magicliner-water-resistant-eyeliner-midnight-black/p/579100||O
liner|NYX|Epic Ink Liner|pen||||1|743|nyx-professional-makeup-epic-ink-liner/p/638706||O
liner|Kay Beauty|Quick Dry Liquid Eyeliner|liquid|||||479|kay-beauty-eye-stylist-liquid-eyeliner/p/692836||O
liner|Swiss Beauty|Liquid Eyeliner, Jet Black|liquid|||||172|swiss-beauty-bold-eyes-liquid-eyeliner-black/p/745370||O
liner|Rare Beauty|Perfect Strokes Matte Liquid Liner|pen||||1|2800|rare-beauty-perfect-strokes-longwear-gel-eyeliner/p/26114772||O
mascara|Maybelline|Lash Sensational Sky High, Waterproof|length|||1||456|maybelline-new-york-lash-sensational-sky-high-waterproof-mascara/p/13421590||A
mascara|L'Oréal Paris|Telescopic Extensionist, Waterproof|length|||1||934|l-oreal-paris-telescopic-extensionist-waterproof-mascara/p/25274628||A
mascara|Swiss Beauty|Precision Long Lash, Waterproof|length|||1||230|swiss-beauty-precision-thickening-long-lash-mascara/p/745371||A
mascara|MARS|Double Trouble, Waterproof|volume|||1||309|mars-double-trouble-mascara/p/6955038||A
mascara|MARS|Fabulash Volumising, 18hr|volume||18 hours|||224|mars-fabulash-mascara/p/3685428||A
mascara|Maybelline|The Colossal Volum' Express|volume|||||399|maybelline-the-colossal-volum-express-mascara/p/806||A
mascara|Insight Cosmetics|Light Weight Curl Mascara|length|||||143|insight-cosmetics-mascara/p/415918||A
mascara|Charlotte Tilbury|Exagger-Eyes Volume Mascara|volume|||||2933|charlotte-tilbury-exagger-eyes-volume-mascara/p/19423757||A
brow|MARS|Micro Precision Brow Pencil|pencil||||1|199|mars-micro-precision-brow-pencil/p/5855813||A
brow|MARS|Brow Better Eyebrow Pencil|pencil||||1|79|mars-brow-better-eyebrow-pencil/p/15262727||A
brow|Maybelline|Define & Blend Brow Pencil|pencil||||1|349|maybelline-new-york-define-blend-brow-pencil/p/861356||A
brow|Insight Cosmetics|Smudge Free 2-in-1 Brow Pencil|pencil||12 hours||1|162|insight-cosmetics-smudge-free-eyebrow-pencil/p/4422013||A
brow|Swiss Beauty|Browmance Pen|pen||8 hours|||254|swiss-beauty-browmance-pen-fills-in-sparse-hair-for-8-hour-stay/p/22653040||A
brow|RENEE|Browfill Eyebrow Pen|pen|||||399|renee-cosmetics-browfill-micro-pen/p/14314327||A
brow|Ruby's Organics|Tinted Eyebrow Gel|gel||||1|560|ruby-s-organics-tinted-eyebrow-gel/p/15446170||A
brow|Nykaa Cosmetics|Oh My Brow! Eyebrow Mascara|gel||||1|454|nykaa-oh-my-brow-eyebrow-mascara-sirius-brown/p/448344||A
brow|Benefit|Precisely, My Brow Pencil|pencil||||1|2900|benefit-cosmetics-precisely-my-brow-pencil/p/302838||A
lipstick|Nykaa Cosmetics|Matte to Last, No Transfer|matte||long lasting|||389|nykaa-cosmetics-matte-to-last-lipstick/p/21317427|25|A
lipstick|Lakmé|9 To 5 Powerplay Priming Matte|matte||long lasting|||520|lakme-9-to-5-primer-matte-lipstick/p/1037767|32|A
lipstick|Swiss Beauty|Pure Matte, Non-drying|matte|||||160|swiss-beauty-pure-matte-lipstick/p/367160|29|A
lipstick|Insight Cosmetics|24 Hrs Non Transfer Matte|matte||24 hours|||295|insight-cosmetics-24-hrs-non-transfer-matte-lipstick-ll-03/p/4286476|24|A
lipstick|M.A.C|MACximal Matte, mini|matte|||||1150|m-a-c-matte-mini-lipstick/p/15100008|12|A
lipstick|Maybelline|Color Sensational Creamy Matte|creamy||12 hours|||349|maybelline-new-york-color-sensational-creamy-matte-lipsticks/p/353926|26|A
lipstick|Nykaa Cosmetics|So Creme! Creamy Matte|creamy|||||197|nykaa-so-creme-creamy-matte-lipstick/p/683166|35|A
lipstick|MARS|Creamy Matte, Soft Feather Glide|creamy|||||195|mars-creamy-matte-lipstick/p/8608943|24|A
lipstick|Kay Beauty|Hydra Creme Serum Lipstick|creamy|||||879|kay-beauty-signature-creme-lipstick-panache/p/16439255|20|A
lipstick|L'Oréal Paris|Color Riche Satin|satin|||||637|l-oreal-paris-paris-color-riche-satin-lipstick/p/18445019|11|A
lipstick|Nykaa Cosmetics|Ultra Silk Hydrating Satin|satin|||||489|nykaa-cosmetics-ultra-silk-hydrating-lipstick/p/22537242|12|A
lipstick|Swiss Beauty|Satin Comfort|satin|||||212|swiss-beauty-satin-comfort-lipstick/p/20483723|11|A
lipstick|Lakmé|Ultimate Glam Satin Matte|satin|||||350|lakme-ultimat-glam-satin-matte-lipstick/p/17816748|11|A
lipstick|M.A.C|MACximal Satin|satin|||||2550|m-a-c-macximal-satin-lipstick/p/16946133|38|A
lipstick|Charlotte Tilbury|Matte Revolution|matte|||||3273|charlotte-tilbury-matte-revolution/p/985204|14|A
gloss|Nykaa Cosmetics|Lip Glaze High Shine Gloss Oil|gloss|||||359|nykaa-cosmetics-lip-glaze/p/15400474|6|O
gloss|Swiss Beauty|Pure Lustre High Shine|gloss|||||314|swiss-beauty-pure-lustre-lipstick-high-shine-finish-smooth-glide-with-olive-oil-vitamin-e/p/17868927|12|A
gloss|Swiss Beauty|Glaze Days Lip Tint|gloss|||||254|swiss-beauty-glaze-days-lip-tint/p/25953200|6|O
lip_tint|Maybelline|Superstay Teddy Tint|tint||long wear|||524|maybelline-new-york-superstay-teddy-tint-lip-and-cheek-color/p/16807301|23|O
lip_tint|ETUDE|Dear Darling Water Gel Tint|tint|||||360|etude-house-dear-daring-water-tint/p/1342271|9|O
lip_tint|L'Oréal Paris|Hyaluron Tint Lip Stain Serum|tint|||||712|l-oreal-paris-hyaluron-tint-lip-stain-serum-weightless-color/p/26636069|6|O
lip_tint|Earth Rhythm|Tender Tint, 10 H Stay|tint||10 hours|||412|earth-rhythm-lip-cheek-tint/p/4778562|8|O
lip_tint|MARS|Lip & Cheek Tint|tint|||||278|mars-lip-cheek-tint-for-bold-pop-color/p/17640960|6|O
lip_tint|Insight Cosmetics|Lip & Cheek Tint|tint|||||112|insight-cosmetics-lip-cheek-tint/p/12510832|5|O
lip_tint|Benefit|Benetint, Raspberry|tint|||||2565|benefit-cosmetics-benetint-lip-cheek-tint-raspberry/p/20771488|3|O
setting_spray|L'Oréal Paris|Infallible 3-Second Mist|natural||36 hours||1|799|l-oreal-paris-infaillible-3-second-setting-mist/p/18950086||A
setting_spray|NYX|Setting Spray, Matte|matte||16 hours||1|799|nyx-professional-makeup-long-lasting-makeup-setting-spray-matte-finish/p/42087||A
setting_spray|NYX|Setting Spray, Dewy|dewy||16 hours||1|999|nyx-professional-makeup-long-lasting-makeup-setting-spray-dewy-finish/p/42088||A
setting_spray|Swiss Beauty|Matte Makeup Fixer Spray|matte||||1|231|swiss-beauty-matte-makeup-fixer-spray/p/15110016||A
setting_spray|MARS|Seal the Deal Fixer Spray|natural||long lasting||1|286|mars-seal-the-deal-makeup-fixer/p/5855789||A
setting_spray|Swiss Beauty|Glow Up Makeup Fixer|dewy||||1|332|swiss-beauty-glow-up-makeup-fixer-with-vitamin-c-hyaluronic-acid/p/23121454||A
setting_spray|Urban Decay|All Nighter Waterproof, Natural|natural||all night|1|1|3500|urban-decay-all-nighter-waterproof-makeup-setting-spray-natural-finish/p/25261149||A
setting_spray|M.A.C|Prep + Prime Fix+|natural||||1|2300|m-a-c-fix-setting-spray/p/16833845||A
remover|Simple|Kind To Skin Micellar Water|micellar|s|||1|237|simple-kind-to-skin-micellar-cleansing-water/p/947978||A
remover|Nykaa SKINRX|Micellar Melter Cleansing Water|micellar||||1|209|nykaa-skin-micellar-melter-cleansing-water/p/30484657||A
remover|Bioderma|Sensibio H2O Micellar Water|micellar|s|||1|1319|bioderma-sensibio-h2o/p/9739||A
remover|Earth Rhythm|Cleansing Balm|balm|||||279|earth-rhythm-cleansing-balm/p/22312594||A
remover|Deconstruct|Soothing Cleansing Balm|balm|s||||307|deconstruct-soothing-cleansing-balm-0-1percent-bisabolol-1percent-avena-sativa-oil-oats-oil/p/7833212||A
remover|Nykaa Skin|Makeup Melter Cleansing Balm|balm|o||1||524|nykaa-cosmetics-cleansing-balm/p/17462655||A
remover|Clinique|Take The Day Off Balm|balm|||||1550|clinique-take-the-day-off-cleansing-balm/p/509071||A
eye_remover|Maybelline|Biphase Eye + Lip Remover|biphase|||1|1|150|maybelline-new-york-bi-phase-micellar-watermakeup-remover/p/375076||A
`.trim().split('\n');
T.catalogue=R.map(l=>{const[type,brand,name,kind,skin,wear,wr,easy,price,path,shades,d]=l.split('|');return{id:type+'-'+path.split('/').pop(),type,brand:brand==='Nykaa SKINRX'?'Nykaa Skin':brand,name,kind,skin,wear,wr:!!wr,easy:!!easy,price:+price,url:'https://www.nykaa.com/'+path,shades:+shades||0,checked:d==='A'?A:O}});
/* Types with no checked product: the shopper can use their own, or browse the category. */
const c=p=>'https://www.nykaa.com/'+p;
T.own={cleanser:c('skin/cleansers/face-wash/c/8379'),serum:c('skin/serums/c/73006'),moisturiser:c('skin/moisturizers/c/8393'),sunscreen:c('skin/sun-care/c/8428'),lip_balm:c('skin/lip-care/lip-balm/c/8409'),contour:c('makeup/face/contour/c/4140'),bronzer:c('makeup/face/face-bronzer/c/236'),eye_primer:c('makeup/eyes/eye-primer/c/1995'),lashes:c('makeup/eyes/false-eyelashes/c/247'),lash_glue:c('makeup/eyes/false-eyelashes/c/247'),lip_liner:c('makeup/lips/lip-liner/c/251'),blotting:'',sponge:c('makeup/tools-brushes/sponges-applicators/c/271'),brushes:c('makeup/tools-brushes/brush-sets/c/266')};
T.browse={primer:c('makeup/face/face-primer/c/233'),corrector:c('makeup/face/face-concealer/c/234'),foundation:c('makeup/face/face-foundation/c/228'),skin_tint:c('makeup/face/bb-cc-cream/c/232'),bb:c('makeup/face/bb-cc-cream/c/232'),concealer:c('makeup/face/face-concealer/c/234'),powder:c('makeup/face/compact/c/231'),blush:c('makeup/face/face-blush/c/235'),highlighter:c('makeup/face/face-illuminator/c/237'),shadow:c('makeup/eyes/eyeshadow/c/242'),shadow_stick:c('makeup/eyes/eyeshadow/c/242'),kajal:c('makeup/eyes/kajal/c/687'),liner:c('makeup/eyes/eyeliner/c/240'),mascara:c('makeup/eyes/eye-mascara/c/241'),brow:c('makeup/eyes/eye-brow-enhancer/c/245'),lipstick:c('makeup/lips/lipstick/c/249'),gloss:c('makeup/lips/lip-gloss/c/250'),lip_tint:c('makeup/lips/lip-stain/c/253'),setting_spray:c('makeup/face/setting-spray/c/6761'),remover:c('makeup/face/face-makeup-remover/c/239'),eye_remover:c('makeup/eyes/eye-makeup-remover/c/931'),...T.own};
}
