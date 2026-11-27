/*
  Product library (UK)
  ---------------------
  Each row: [brand, name, category, approx price in GBP, skin types, gentle?, concerns, note, key ingredients]

  category:    cleanser, acnecleanser, moist, spf, vitc, retinoid, bha, aha,
               azelaic, niacin, spots, hydra, barrier, eye, spot
  skin types:  'a' = all, or any mix of d (dry), o (oily), c (combination), n (normal), e.g. 'dn'
  gentle?:     1 if suitable for sensitive skin, 0 if not
  concerns:    any of acne, darkspots, aging, redness, dullness, texture, dehydration, darkcircles
  key ingredients: words used by the "leave out" filter (e.g. 'salicylic bha niacinamide')

  Price tiers are worked out automatically: under £15, £15 to £35, over £35.
*/
/* ---------- UK product library ---------- */
// [brand, name, category, approx GBP price, skin types (a=all, d/o/c/n), gentle for sensitive skin, concerns it suits, note, key ingredients]
const RAW = [
 ['Simple','Kind to Skin Refreshing Facial Wash','cleanser',4,'ocn',1,[],'No-fuss gel wash with no perfume or colour. Great value.',''],
 ['CeraVe','Hydrating Cleanser','cleanser',12,'dn',1,['dehydration'],'Creamy, non-foaming wash with ceramides. Leaves skin soft, not tight.','ceramides hyaluronic'],
 ['CeraVe','Foaming Cleanser','cleanser',12,'ocn',1,[],'Light gel-foam that lifts oil without stripping.','ceramides niacinamide'],
 ['Byoma','Creamy Jelly Cleanser','cleanser',11,'a',1,['dehydration'],'Bouncy jelly-to-milk wash with ceramides.','ceramides'],
 ['Cetaphil','Gentle Skin Cleanser','cleanser',11,'dn',1,['redness'],'Very mild, low-foam cleanser for reactive skin.',''],
 ['La Roche-Posay','Toleriane Hydrating Gentle Cleanser','cleanser',15,'dnc',1,['redness','dehydration'],'Milky cleanser with ceramides and niacinamide.','ceramides niacinamide'],
 ['La Roche-Posay','Effaclar Purifying Foaming Gel','cleanser',15,'oc',1,['texture'],'Gel cleanser for oily skin that’s also easily irritated.','zinc'],
 ['Krave Beauty','Matcha Hemp Hydrating Cleanser','cleanser',17,'a',1,['dehydration'],'Low-foam gel that keeps skin comfortable.',''],
 ['Paula’s Choice','CALM Redness Relief Cleanser','cleanser',22,'dnc',1,['redness'],'Ultra-gentle and fragrance-free, made for redness-prone skin.',''],
 ['Tatcha','The Rice Wash','cleanser',38,'dnc',0,['dullness'],'Cream-to-foam wash with rice powder for a soft, polished feel.',''],
 ['Elemis','Pro-Collagen Cleansing Balm','cleanser',48,'dn',0,['dehydration','aging'],'Melting balm that takes off makeup and SPF. Contains essential oils.',''],

 ['CeraVe','Blemish Control Cleanser','acnecleanser',14,'ocn',0,['acne'],'2% salicylic acid gel with ceramides; unclogs without over-drying.','salicylic bha ceramides niacinamide'],
 ['CeraVe','SA Smoothing Cleanser','acnecleanser',13,'a',0,['texture','acne'],'Salicylic acid wash that smooths bumps; gentler than most.','salicylic bha ceramides'],
 ['The INKEY List','Salicylic Acid Cleanser','acnecleanser',11,'oc',0,['acne','texture'],'Budget salicylic wash for blackheads and congestion.','salicylic bha'],
 ['Acnecide','Face Wash 4% Benzoyl Peroxide','acnecleanser',15,'oc',0,['acne'],'Pharmacy wash that kills acne-causing bacteria. Can bleach towels.','benzoyl peroxide'],
 ['La Roche-Posay','Effaclar Micro-Peeling Purifying Gel','acnecleanser',18,'oc',0,['acne','texture'],'Salicylic acid and LHA gel wash for oily, breakout-prone skin.','salicylic bha lha'],
 ['Paula’s Choice','Clear Pore Normalizing Cleanser','acnecleanser',22,'oc',0,['acne','texture'],'Salicylic acid gel that also removes makeup.','salicylic bha'],

 ['Simple','Kind to Skin Hydrating Light Moisturiser','moist',6,'ocn',1,[],'Basic, light and perfume-free. Good when budget matters most.',''],
 ['Cetaphil','Moisturising Cream','moist',12,'dn',1,['redness','dehydration'],'Thick, comforting cream for dry, sensitive skin.',''],
 ['Byoma','Moisturising Gel Cream','moist',13,'ocn',1,['dehydration'],'Light gel-cream with a barrier-repairing ceramide complex.','ceramides'],
 ['CeraVe','Moisturising Cream','moist',14,'dn',1,['dehydration'],'Rich ceramide cream in a tub; also great for body.','ceramides hyaluronic'],
 ['CeraVe','PM Facial Moisturising Lotion','moist',14,'a',1,['acne','redness'],'Lightweight lotion with niacinamide. Works day or night.','ceramides niacinamide'],
 ['Neutrogena','Hydro Boost Water Gel','moist',15,'ocn',0,['dehydration'],'Bouncy hyaluronic acid gel that feels like water.','hyaluronic'],
 ['La Roche-Posay','Toleriane Double Repair Moisturiser','moist',20,'a',1,['redness'],'Barrier-repairing lotion with ceramides and niacinamide.','ceramides niacinamide'],
 ['Avène','Tolerance Control Soothing Skin Recovery Cream','moist',25,'dnc',1,['redness'],'Minimal-ingredient cream for very reactive skin.',''],
 ['Clinique','Dramatically Different Moisturizing Gel','moist',30,'oc',1,[],'Oil-free gel that hydrates without shine.',''],
 ['Kiehl’s','Ultra Facial Cream','moist',31,'a',1,[],'Balanced all-day hydration with squalane.','squalane'],
 ['First Aid Beauty','Ultra Repair Cream','moist',32,'dn',1,['redness','dehydration'],'Thick colloidal oatmeal cream for dry, irritated patches.',''],
 ['Drunk Elephant','Protini Polypeptide Cream','moist',56,'a',1,['aging'],'Peptide-packed gel-cream aimed at firmness.','peptides'],
 ['Tatcha','The Water Cream','moist',63,'oc',0,['texture'],'Oil-free water cream that refines the look of pores.',''],

 ['Altruist','Dermatologist Sunscreen SPF 50','spf',8,'a',1,[],'Very affordable with high UVA protection; made by UK dermatologists.',''],
 ['Garnier','Ambre Solaire Super UV Invisible Serum SPF 50+','spf',12,'ocn',0,[],'Watery, invisible finish that sits well under makeup.',''],
 ['CeraVe','AM Facial Moisturising Lotion SPF 50','spf',16,'dnc',1,[],'Moisturiser and sunscreen in one: handy for short routines.','ceramides niacinamide'],
 ['Beauty of Joseon','Relief Sun: Rice + Probiotics SPF 50+','spf',18,'a',1,[],'Feels like a light moisturiser; no white cast.',''],
 ['La Roche-Posay','Anthelios UVMune 400 Invisible Fluid SPF 50+','spf',22,'a',1,[],'Very high UVA protection in a light fluid.',''],
 ['ISDIN','Fusion Water Magic SPF 50','spf',26,'ocn',1,['acne'],'Ultra-light and non-greasy; suits oily and breakout-prone skin.',''],
 ['Heliocare','360° Color Gel Oil-Free SPF 50','spf',30,'ocn',1,['darkspots','redness'],'Tinted. The tint also blocks visible light, which helps stubborn dark patches.',''],
 ['Supergoop!','Unseen Sunscreen SPF 40','spf',34,'ocn',0,['texture'],'Invisible gel that doubles as a makeup primer.',''],
 ['Ultra Violette','Queen Screen SPF 50','spf',37,'a',1,['aging'],'Silky serum-sunscreen with no white cast on any skin tone.',''],
 ['ISDIN','Eryfotona Actinica SPF 50+','spf',45,'a',1,['darkspots','aging'],'Light mineral fluid with DNA-repair enzymes.',''],

 ['The Ordinary','Ascorbyl Glucoside Solution 12%','vitc',11,'a',1,[],'Gentle vitamin C derivative; a low-risk first vitamin C.',''],
 ['Garnier','Vitamin C Brightening Serum','vitc',13,'a',0,['dullness'],'Easy high-street vitamin C with niacinamide for glow.','niacinamide'],
 ['Medik8','C-Tetra','vitc',35,'a',1,['dullness','aging'],'Gentle, stable vitamin C serum; a UK favourite.',''],
 ['La Roche-Posay','Pure Vitamin C10 Serum','vitc',40,'ocn',0,['aging','dullness'],'10% pure vitamin C with salicylic acid for smoothness.','salicylic'],
 ['SkinCeuticals','C E Ferulic','vitc',165,'ocn',0,['aging','darkspots'],'The benchmark vitamin C serum with the most research behind it.',''],

 ['The Ordinary','Granactive Retinoid 2% Emulsion','retinoid',10,'a',1,['aging'],'Gentle retinoid; a good first one to try.',''],
 ['The INKEY List','Retinol Serum','retinoid',12,'a',0,['aging','texture'],'Affordable retinol for beginners.',''],
 ['CeraVe','Resurfacing Retinol Serum','retinoid',22,'a',1,['texture','darkspots','acne'],'Encapsulated retinol with niacinamide, aimed at post-blemish marks.','niacinamide'],
 ['La Roche-Posay','Retinol B3 Serum','retinoid',40,'a',1,['aging'],'Pure retinol with niacinamide and soothing panthenol.','niacinamide panthenol'],
 ['Medik8','Crystal Retinal','retinoid',45,'a',1,['aging','acne'],'Retinal works faster than retinol; comes in graded strengths.',''],
 ['Paula’s Choice','Clinical 1% Retinol Treatment','retinoid',55,'ocn',0,['aging','texture'],'High-strength retinol for experienced users.',''],

 ['The Ordinary','Salicylic Acid 2% Solution','bha',7,'oc',0,['acne','texture'],'Simple, cheap salicylic serum for congestion and blackheads.',''],
 ['COSRX','BHA Blackhead Power Liquid','bha',22,'oc',1,['texture'],'Uses betaine salicylate, a gentler form of BHA.',''],
 ['Paula’s Choice','Skin Perfecting 2% BHA Liquid Exfoliant','bha',35,'a',0,['texture','acne'],'Cult-favourite leave-on BHA for pores and blackheads.',''],

 ['The Ordinary','Lactic Acid 5% + HA','aha',8,'dn',1,['dullness'],'Mild lactic acid that hydrates while it smooths.','lactic hyaluronic'],
 ['The Ordinary','Glycolic Acid 7% Exfoliating Toner','aha',10,'ocn',0,['dullness','texture'],'Glycolic toner for glow and smoother texture.','glycolic'],
 ['The INKEY List','PHA Toner','aha',11,'a',1,['dullness','dehydration'],'The gentlest acid type; a good first exfoliant for sensitive skin.','pha'],
 ['Pixi','Glow Tonic','aha',24,'ocn',0,['dullness'],'5% glycolic toner; a long-time high-street favourite.','glycolic'],
 ['Paula’s Choice','Skin Perfecting 8% AHA Gel Exfoliant','aha',31,'dnc',0,['dullness','texture','aging'],'Glycolic gel with soothing extras.','glycolic'],
 ['Drunk Elephant','T.L.C. Framboos Glycolic Night Serum','aha',76,'ocn',0,['dullness','texture'],'Potent AHA and BHA blend for a fast glow.','glycolic salicylic bha'],

 ['The Ordinary','Azelaic Acid Suspension 10%','azelaic',9,'a',1,['acne','redness','darkspots'],'Budget azelaic acid; slightly chalky, sits well under moisturiser.',''],
 ['Paula’s Choice','10% Azelaic Acid Booster','azelaic',35,'a',1,['redness','acne','darkspots'],'Cream-gel azelaic acid that also helps breakouts.','salicylic'],

 ['The Ordinary','Niacinamide 10% + Zinc 1%','niacin',6,'oc',0,['texture','acne'],'Oil-balancing serum; very cheap. Can sting sensitive skin.','zinc'],
 ['The INKEY List','Niacinamide','niacin',8,'a',1,['texture','darkspots'],'Lightweight niacinamide serum.',''],
 ['Paula’s Choice','10% Niacinamide Booster','niacin',42,'a',1,['texture','darkspots'],'Concentrated niacinamide; can be mixed into moisturiser.',''],

 ['The Ordinary','Alpha Arbutin 2% + HA','spots',9,'a',1,['darkspots'],'Budget brightening serum that targets dark marks.','arbutin hyaluronic'],
 ['The INKEY List','Tranexamic Acid Night Treatment','spots',15,'a',1,['darkspots'],'Tranexamic acid for marks and patches.','tranexamic'],
 ['La Roche-Posay','Mela B3 Serum','spots',40,'a',1,['darkspots'],'Targets dark spots with niacinamide and Melasyl.','niacinamide'],
 ['Eucerin','Anti-Pigment Dual Serum','spots',45,'a',1,['darkspots'],'Thiamidol serum with strong evidence for fading pigmentation.','thiamidol hyaluronic'],
 ['Paula’s Choice','Clinical Discoloration Repair Serum','spots',48,'a',1,['darkspots'],'High-strength tranexamic acid plus niacinamide.','tranexamic niacinamide'],

 ['The Ordinary','Hyaluronic Acid 2% + B5','hydra',8,'a',1,['dehydration'],'Classic, simple hydrating serum.','hyaluronic panthenol'],
 ['The INKEY List','Hyaluronic Acid Serum','hydra',8,'a',1,['dehydration'],'Lightweight, fragrance-free hydration.','hyaluronic'],
 ['Krave Beauty','Great Barrier Relief','hydra',24,'a',1,['redness','dehydration'],'Barrier-repair serum with tamanu oil.',''],
 ['Vichy','Minéral 89 Booster','hydra',28,'a',1,['dehydration'],'Mineral water and hyaluronic acid booster.','hyaluronic'],
 ['La Roche-Posay','Hyalu B5 Serum','hydra',38,'a',1,['dehydration','aging'],'Plumping serum with two types of hyaluronic acid.','hyaluronic panthenol'],

 ['Eucerin','Aquaphor Soothing Skin Balm','barrier',8,'dn',1,['redness','dehydration'],'Ointment that seals in moisture on very dry or cracked patches.',''],
 ['La Roche-Posay','Cicaplast Baume B5+','barrier',11,'a',1,['redness'],'Thick balm for irritated or over-exfoliated spots.','panthenol'],
 ['Avène','Cicalfate+ Repairing Protective Cream','barrier',14,'a',1,['redness'],'Soothing repair cream for cracked or irritated skin.',''],

 ['The Ordinary','Caffeine Solution 5% + EGCG','eye',8,'a',1,['darkcircles'],'Light serum that helps with puffiness.','caffeine'],
 ['The INKEY List','Caffeine Eye Cream','eye',11,'a',1,['darkcircles'],'Simple caffeine cream for morning puffiness.','caffeine'],
 ['CeraVe','Eye Repair Cream','eye',14,'a',1,['darkcircles','dehydration'],'Hydrating and fragrance-free; good for dry under-eyes.','ceramides'],
 ['Kiehl’s','Creamy Eye Treatment with Avocado','eye',30,'dn',1,['dehydration'],'Rich and nourishing for a dry eye area.',''],

 ['Hero Cosmetics','Mighty Patch Original','spot',12,'a',1,['acne'],'Hydrocolloid stickers that flatten spots overnight and stop picking.',''],
 ['Acnecide','5% Benzoyl Peroxide Gel','spot',14,'a',0,['acne'],'Pharmacy gel that kills acne-causing bacteria. Can bleach fabric.','benzoyl peroxide']
];
const CAT_ING = {retinoid:'retinoid retinol retinal vitamin a',vitc:'vitamin c ascorbic',bha:'salicylic bha beta hydroxy',aha:'aha alpha hydroxy exfoliating acid',azelaic:'azelaic',niacin:'niacinamide'};
const SK = {d:'dry',o:'oily',c:'combination',n:'normal'};
const P = RAW.map((r,i)=>({id:'p'+i,brand:r[0],name:r[1],cat:r[2],price:r[3],
  sk:r[4]==='a'?'all':r[4].split('').map(x=>SK[x]),sens:!!r[5],fits:r[6],note:r[7],
  kw:(r[0]+' '+r[1]+' '+(CAT_ING[r[2]]||'')+' '+(r[8]||'')).toLowerCase().replace(/[’']/g,"'"),
  tier:r[3]<15?1:r[3]<=35?2:3}));
const TIER = {1:'£',2:'££',3:'£££'};
