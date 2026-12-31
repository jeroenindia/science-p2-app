/*
 * book1-facts.js — facts about everyday things and materials, and the
 * question makers that use them. Games and labs use the same facts.
 *
 *   SP.THINGS  what things are made of, and whether they soak up water
 *   SP.JOBS    which material suits which job, and why
 *   SP.WASTE   which bin (Thai colours) and why
 *   SP.RULES   pairs of groups and the rule that made them
 *   SP.make    question makers; every call gives a new question
 */
"use strict";

(function () {
  const { rnd, art: A, t } = SP;
  const C = SP.q.choice;

  /** [picture, name, material, soaks up water?] */
  SP.THINGS = [
    ["towel", "ผ้าขนหนู|towel", "ผ้า|cloth", 1], ["shirt", "เสื้อ|shirt", "ผ้า|cloth", 1], ["clothbag", "ถุงผ้า|cloth bag", "ผ้า|cloth", 1],
    ["tissue", "กระดาษเยื่อ|tissue paper", "กระดาษ|paper", 1], ["news", "หนังสือพิมพ์|newspaper", "กระดาษ|paper", 1], ["cardbox", "กล่องกระดาษ|cardboard box", "กระดาษ|paper", 1],
    ["sponge", "ฟองน้ำ|sponge", "ฟองน้ำ|sponge", 1],
    ["bottle", "ขวดน้ำพลาสติก|plastic bottle", "พลาสติก|plastic", 0], ["bag", "ถุงพลาสติก|plastic bag", "พลาสติก|plastic", 0], ["raincoat", "เสื้อกันฝน|raincoat", "พลาสติก|plastic", 0], ["lunchbox", "กล่องข้าวพลาสติก|plastic lunch box", "พลาสติก|plastic", 0],
    ["foil", "แผ่นอะลูมิเนียม|aluminium foil", "โลหะ|metal", 0], ["spoon", "ช้อนโลหะ|metal spoon", "โลหะ|metal", 0], ["pot", "หม้อโลหะ|metal pot", "โลหะ|metal", 0], ["key", "กุญแจ|key", "โลหะ|metal", 0],
    ["glass", "แก้วน้ำใส|drinking glass", "แก้ว|glass", 0], ["glove", "ถุงมือยาง|rubber glove", "ยาง|rubber", 0], ["boots", "รองเท้าบูตยาง|pair of rubber boots", "ยาง|rubber", 0], ["tyre", "ยางรถ|tyre", "ยาง|rubber", 0],
    ["plate", "จานกระเบื้อง|ceramic plate", "กระเบื้อง|ceramic", 0],
  ].map(([pic, name, mat, wet]) => ({ pic, name: t(name), mat: t(mat), wet: !!wet }));
  SP.wetThings = SP.THINGS.filter((x) => x.wet);
  SP.dryThings = SP.THINGS.filter((x) => !x.wet);

  /** [picture, job, right material, wrong, wrong, why] */
  SP.JOBS = [
    ["raincoat", "ทำเสื้อกันฝน|make a raincoat", "พลาสติก|plastic", "ผ้าฝ้าย|cotton cloth", "กระดาษ|paper", "พลาสติกไม่ดูดซับน้ำ น้ำฝนจึงไม่ซึมถึงตัว|Plastic does not soak up water, so the rain stays off your skin."],
    ["towel", "ทำผ้าเช็ดตัว|make a bath towel", "ผ้าขนหนู|towelling cloth", "พลาสติก|plastic", "แผ่นอะลูมิเนียม|aluminium foil", "ผ้าขนหนูนุ่มและดูดซับน้ำได้ดี|Towelling is soft and soaks up water well."],
    ["window", "ทำหน้าต่างที่มองเห็นข้างนอก|make a window you can see through", "กระจกใส|clear glass", "ไม้|wood", "โลหะ|metal", "กระจกใสแสงผ่านได้ จึงมองเห็นข้างนอก และแข็ง|Clear glass lets light through, so you can see out, and it is hard."],
    ["glove", "ทำถุงมือล้างห้องน้ำ|make gloves for washing the bathroom", "ยาง|rubber", "ผ้า|cloth", "กระดาษ|paper", "ยางไม่ดูดซับน้ำ มือจึงไม่เปียก และยืดได้ จึงสวมพอดีมือ|Rubber does not soak up water, and it stretches to fit your hand."],
    ["pot", "ทำหม้อต้มแกง|make a pot for cooking soup", "โลหะ|metal", "พลาสติก|plastic", "ไม้|wood", "โลหะแข็งแรงและร้อนเร็ว ไม่ละลายหรือไหม้บนเตา|Metal is strong and heats up fast, and it does not melt or burn on the stove."],
    ["tyre", "ทำล้อรถจักรยานที่เกาะถนน|make a bicycle tyre that grips the road", "ยาง|rubber", "แก้ว|glass", "กระดาษ|paper", "ยางยืดหยุ่นและเหนียว จึงเกาะถนนและไม่แตกง่าย|Rubber is springy and tough, so it grips the road and does not break."],
    ["boots", "ทำรองเท้าใส่ลุยน้ำ|make shoes for walking in puddles", "ยาง|rubber", "ผ้า|cloth", "กระดาษแข็ง|cardboard", "ยางไม่ดูดซับน้ำ เท้าจึงแห้ง|Rubber does not soak up water, so your feet stay dry."],
    ["chair", "ทำเก้าอี้ที่นั่งแล้วไม่ยุบ|make a chair that does not sag", "ไม้|wood", "ฟองน้ำ|sponge", "กระดาษ|paper", "ไม้แข็งแรง รับน้ำหนักได้|Wood is hard and strong, so it can hold you up."],
    ["bottle", "ทำขวดน้ำที่เบาและตกไม่แตก|make a light bottle that will not break when dropped", "พลาสติก|plastic", "แก้ว|glass", "กระดาษ|paper", "พลาสติกเบา ไม่แตกง่าย และไม่ดูดซับน้ำ|Plastic is light, does not break easily and does not soak up water."],
    ["band", "ทำของที่ใช้รัดถุงให้แน่น|make something that holds a bag shut tightly", "ยาง|rubber", "แก้ว|glass", "ไม้|wood", "ยางยืดได้ แล้วหดกลับมารัดถุงไว้|Rubber stretches and then pulls back, so it holds the bag."],
  ].map(([pic, job, right, w1, w2, why]) => ({ pic, job: t(job), right: t(right), wrong: [t(w1), t(w2)], why: t(why) }));

  SP.BINS = {
    green: t("ถังสีเขียว: เศษอาหาร ย่อยสลายได้|Green bin: food waste that rots"), yellow: t("ถังสีเหลือง: ขยะรีไซเคิล|Yellow bin: recycling"),
    blue: t("ถังสีน้ำเงิน: ขยะทั่วไป|Blue bin: general waste"), red: t("ถังสีแดง: ขยะอันตราย|Red bin: dangerous waste"),
  };
  SP.BIN_KEYS = ["green", "yellow", "blue", "red"];
  SP.WASTE = [
    ["peel", "เปลือกกล้วย|banana peel", "green", "เปลือกผลไม้เน่าเปื่อยได้ ทำปุ๋ยหมักได้|Peel rots, so it can become compost."],
    ["bone", "ก้างปลา|fish bones", "green", "เศษอาหารเน่าเปื่อยได้|Food scraps rot away."],
    ["rice", "ข้าวที่กินเหลือ|leftover rice", "green", "เศษอาหารเน่าเปื่อยได้ ทำปุ๋ยหมักได้|Food scraps rot and can become compost."],
    ["bottle", "ขวดน้ำพลาสติก|plastic water bottle", "yellow", "ขวดพลาสติกนำไปหลอมทำของใหม่ได้|Plastic bottles can be melted and made into new things."],
    ["can", "กระป๋องน้ำอัดลม|drink can", "yellow", "โลหะนำไปหลอมทำของใหม่ได้|Metal can be melted and made into new things."],
    ["news", "หนังสือพิมพ์เก่า|old newspaper", "yellow", "กระดาษสะอาดนำไปทำกระดาษใหม่ได้|Clean paper can be made into new paper."],
    ["cardbox", "กล่องกระดาษแห้ง|dry cardboard box", "yellow", "กล่องกระดาษแห้งนำไปทำกระดาษใหม่ได้|Dry cardboard can be made into new paper."],
    ["battery", "ถ่านไฟฉายเก่า|old battery", "red", "ถ่านไฟฉายมีสารพิษ ต้องแยกทิ้ง|Batteries hold poison, so they go in their own bin."],
    ["bulb", "หลอดไฟเก่า|old light bulb", "red", "หลอดไฟแตกแล้วบาดมือ และบางชนิดมีสารพิษ|A broken bulb cuts, and some bulbs hold poison."],
    ["spray", "กระป๋องสเปรย์ฉีดยุง|mosquito spray can", "red", "กระป๋องสเปรย์มีสารพิษ และระเบิดได้ถ้าโดนความร้อน|Spray cans hold poison and can explode when hot."],
    ["wrapper", "ซองขนม|snack wrapper", "blue", "ซองขนมไม่เน่าเปื่อย และรีไซเคิลยาก|Snack wrappers do not rot and are hard to recycle."],
    ["foam", "กล่องโฟมเปื้อนอาหาร|foam box with food on it", "blue", "โฟมเปื้อนอาหารไม่เน่าเปื่อย และรีไซเคิลยาก|Dirty foam does not rot and is hard to recycle."],
  ].map(([pic, name, bin, why]) => ({ pic, name: t(name), bin, why: t(why) }));

  /** [rule, wrong rule, wrong rule, group 1, group 2, why] */
  SP.RULES = [
    ["การมีปีก|having wings", "การมีชีวิต|being alive", "จำนวนหัว|the number of heads", [["bird", "นก|bird"], ["butterfly", "ผีเสื้อ|butterfly"], ["bee", "ผึ้ง|bee"]], [["cat", "แมว|cat"], ["elephant", "ช้าง|elephant"], ["frog", "กบ|frog"]], "กลุ่มที่ 1 มีปีกทุกตัว กลุ่มที่ 2 ไม่มีปีกเลย|Every animal in group 1 has wings. None in group 2 has."],
    ["จำนวนขา|the number of legs", "การมีหาง|having a tail", "จำนวนตา|the number of eyes", [["hen", "ไก่|hen"], ["duck", "เป็ด|duck"], ["bird", "นก|bird"]], [["dog", "สุนัข|dog"], ["buffalo", "ควาย|buffalo"], ["cat", "แมว|cat"]], "กลุ่มที่ 1 มี 2 ขา กลุ่มที่ 2 มี 4 ขา ส่วนหางและตามีเหมือนกันทั้งสองกลุ่ม|Group 1 has 2 legs and group 2 has 4. Both groups have tails and two eyes."],
    ["วัสดุที่ใช้ทำ|what they are made of", "จำนวนของ|how many there are", "รสชาติ|taste", [["shirt", "เสื้อ|shirt"], ["towel", "ผ้าขนหนู|towel"], ["clothbag", "ถุงผ้า|cloth bag"]], [["pot", "หม้อ|pot"], ["spoon", "ช้อน|spoon"], ["key", "กุญแจ|key"]], "กลุ่มที่ 1 ทำจากผ้า กลุ่มที่ 2 ทำจากโลหะ|Group 1 is made of cloth, group 2 of metal."],
    ["สีของผิว|the colour of the skin", "จำนวนผล|how many there are", "การกินได้|whether you can eat them", [["apple", "แอปเปิล|apple"], ["strawberry", "สตรอว์เบอร์รี|strawberry"], ["tomato", "มะเขือเทศ|tomato"]], [["cucumber", "แตงกวา|cucumber"], ["broccoli", "บรอกโคลี|broccoli"], ["melon", "แตงโม|watermelon"]], "กลุ่มที่ 1 ผิวสีแดง กลุ่มที่ 2 ผิวสีเขียว|Group 1 is red outside, group 2 is green outside."],
    ["การดูดซับน้ำ|whether they soak up water", "เสียงของสิ่งของ|the sound they make", "จำนวนของ|how many there are", [["sponge", "ฟองน้ำ|sponge"], ["towel", "ผ้าขนหนู|towel"], ["tissue", "กระดาษเยื่อ|tissue"]], [["bottle", "ขวดพลาสติก|plastic bottle"], ["foil", "แผ่นอะลูมิเนียม|foil"], ["glove", "ถุงมือยาง|rubber glove"]], "กลุ่มที่ 1 ดูดซับน้ำ กลุ่มที่ 2 ไม่ดูดซับน้ำ|Group 1 soaks up water, group 2 does not."],
    ["การใช้ประโยชน์|what they are used for", "การมีชีวิต|being alive", "รสชาติ|taste", [["raincoat", "เสื้อกันฝน|raincoat"], ["umbrella", "ร่ม|umbrella"], ["boots", "รองเท้าบูต|boots"]], [["pot", "หม้อ|pot"], ["spoon", "ช้อน|spoon"], ["plate", "จาน|plate"]], "กลุ่มที่ 1 ใช้เมื่อฝนตก กลุ่มที่ 2 ใช้กับอาหาร|Group 1 is for rainy days, group 2 is for food."],
    ["รูปร่าง|shape", "การกินได้|whether you can eat them", "จำนวนผล|how many there are", [["orange", "ส้ม|orange"], ["tomato", "มะเขือเทศ|tomato"], ["melon", "แตงโม|watermelon"]], [["carrot", "แคร์รอต|carrot"], ["cucumber", "แตงกวา|cucumber"], ["bananas", "กล้วย|banana"]], "กลุ่มที่ 1 กลม กลุ่มที่ 2 ยาว|Group 1 is round, group 2 is long."],
  ].map(([rule, w1, w2, g1, g2, why]) => ({ rule: t(rule), wrong: [t(w1), t(w2)], g1, g2, why: t(why) }));

  /* ---------- Question makers ---------- */

  const M = {};
  SP.make = M;
  const opt = (x) => ({ ...x.name, pic: x.pic });
  const MAT = ["วัสดุ ก|Material A", "วัสดุ ข|Material B", "วัสดุ ค|Material C"];

  M.whichWet = () => {
    const y = rnd.pick(SP.wetThings), [n1, n2] = rnd.sample(SP.dryThings, 2);
    const ask = rnd.pick(["สิ่งใดดูดซับน้ำได้|Which one soaks up water?", "ทำน้ำหกบนโต๊ะ ควรใช้สิ่งใดซับน้ำ|You spilled water on the table. Which one can soak it up?", "จุ่มของ 3 อย่างลงในน้ำ น้ำจะซึมเข้าไปในสิ่งใด|Three things are dipped in water. Which one does the water soak into?"]);
    return C(ask, [opt(y), opt(n1), opt(n2)], [
      { th: `${y.name.th}มีรูพรุนเล็ก ๆ น้ำจึงซึมเข้าไปได้`, en: `The ${y.name.en} has many tiny holes, so water can get in.` },
      { th: `${n1.name.th}ทำจาก${n1.mat.th} ${n2.name.th}ทำจาก${n2.mat.th} น้ำซึมเข้าไปไม่ได้`, en: `The ${n1.name.en} is made of ${n1.mat.en} and the ${n2.name.en} of ${n2.mat.en}. Water cannot get in.` }]);
  };

  M.whichDry = () => {
    const n = rnd.pick(SP.dryThings), [y1, y2] = rnd.sample(SP.wetThings, 2);
    const ask = rnd.pick(["สิ่งใดไม่ดูดซับน้ำ|Which one does NOT soak up water?", "หยดน้ำลงบนของ 3 อย่าง หยดน้ำจะค้างอยู่บนผิวของสิ่งใด|Drops of water fall on three things. On which one do the drops stay on top?"]);
    return C(ask, [opt(n), opt(y1), opt(y2)], [
      { th: `${n.name.th}ทำจาก${n.mat.th} ไม่มีรูพรุนให้น้ำซึมเข้าไป`, en: `The ${n.name.en} is made of ${n.mat.en}. It has no tiny holes for water to enter.` },
      { th: `${y1.name.th}และ${y2.name.th}มีรูพรุน น้ำจึงซึมเข้าไปได้`, en: `The ${y1.name.en} and the ${y2.name.en} have tiny holes, so they soak up water.` }]);
  };

  /** Read the water level after the soaking test. */
  M.beakerTest = () => {
    const most = rnd.pick([true, false]), set = rnd.pick([[3, 5, 7], [2, 4, 8], [3, 6, 8], [2, 5, 7]]), levels = rnd.shuffle(set);
    const target = levels.indexOf(most ? set[0] : set[2]), rest = [0, 1, 2].filter((i) => i !== target);
    const draw = () => A.beakers(levels.map((level, i) => ({ name: ["ก|A", "ข|B", "ค|C"][i], level })), 8);
    const start = "จุ่มวัสดุ 3 ชนิดที่มีขนาดเท่ากันลงในน้ำ แล้วยกขึ้น เส้นประคือระดับน้ำตอนเริ่ม ", startEn = "Three materials of the same size were dipped in water and lifted out. The dashed line shows the water at the start. ";
    const why = most ? "น้ำในแก้วเหลือน้อยที่สุด แปลว่าวัสดุนั้นดูดซับน้ำได้มากที่สุด|The least water left means that material soaked up the most."
      : set[2] === 8 ? "น้ำยังอยู่ที่เส้นประเท่าเดิม แปลว่าวัสดุนั้นไม่ดูดซับน้ำเลย|The water is still at the dashed line, so that material soaked up none."
        : "น้ำในแก้วเหลือมากที่สุด แปลว่าวัสดุนั้นดูดซับน้ำได้น้อยที่สุด|The most water left means that material soaked up the least.";
    return C({ th: start + (most ? "วัสดุใดดูดซับน้ำได้มากที่สุด" : "วัสดุใดดูดซับน้ำได้น้อยที่สุด"), en: startEn + (most ? "Which material soaked up the most?" : "Which material soaked up the least?") },
      [MAT[target], MAT[rest[0]], MAT[rest[1]]],
      ["น้ำที่หายไปจากแก้ว ถูกวัสดุดูดซับไว้|The water missing from the glass is now inside the material.", why, { th: `ดังนั้นคำตอบคือ${t(MAT[target]).th}`, en: `So the answer is ${t(MAT[target]).en}.` }],
      { art: draw, exArt: draw, key: levels.join() });
  };

  M.jobQ = () => {
    const j = rnd.pick(SP.JOBS);
    return C({ th: `ถ้าต้องการ${j.job.th} ควรเลือกวัสดุใด`, en: `You want to ${j.job.en}. Which material should you choose?` }, [j.right, ...j.wrong],
      [j.why, "เลือกวัสดุจากสมบัติที่ตรงกับการใช้งาน|Choose a material by the properties the job needs."], { exArt: () => A.pic(j.pic) });
  };

  M.whyJob = () => {
    const j = rnd.pick(SP.JOBS);
    return C({ th: `เพราะเหตุใดจึงใช้${j.right.th}${j.job.th}`, en: `Why do we use ${j.right.en} to ${j.job.en}?` },
      [j.why, "เพราะเป็นวัสดุที่แพงที่สุดในร้าน|Because it is the most expensive material in the shop.", "เพราะมีสีสวยกว่าวัสดุอื่นทุกชนิด|Because its colour is prettier than any other material."],
      [j.why, "ราคาหรือความสวยไม่ได้บอกว่าวัสดุเหมาะกับงาน ต้องดูที่สมบัติ|Price and beauty do not tell you if a material suits the job. Look at its properties."], { art: () => A.pic(j.pic) });
  };

  /** Three unknown materials in a table; choose by properties. */
  M.abc = () => {
    const HARD = ["แข็ง|hard", "นุ่ม|soft"], WATER = ["ดูดซับน้ำ|soaks up water", "ไม่ดูดซับน้ำ|does not soak up water"], SEE = ["ทึบ|not see-through", "ใส|see-through"];
    const [job, good, bad, why] = rnd.pick([
      ["ทำผ้าเช็ดหน้า|make a handkerchief", [1, 0, 0], [[0, 1, 0], [0, 1, 1]], "ผ้าเช็ดหน้าต้องนุ่มและดูดซับน้ำ|A handkerchief must be soft and soak up water."],
      ["ทำตู้ปลาที่มองเห็นปลา|make a fish tank to watch fish", [0, 1, 1], [[1, 0, 0], [0, 1, 0]], "ตู้ปลาต้องแข็ง ไม่ดูดซับน้ำ และใส จึงมองเห็นปลา|A fish tank must be hard, keep water in, and be see-through."],
      ["ทำหลังคาบ้านสุนัข|make the roof of a dog house", [0, 1, 0], [[1, 0, 0], [0, 0, 0]], "หลังคาต้องแข็งแรงและไม่ดูดซับน้ำ ฝนจึงไม่รั่ว|A roof must be hard and not soak up water, to keep rain out."],
      ["ทำผ้าถูพื้น|make a floor cloth", [1, 0, 0], [[1, 1, 0], [0, 1, 1]], "ผ้าถูพื้นต้องนุ่มและดูดซับน้ำ|A floor cloth must be soft and soak up water."],
    ]);
    const rows = rnd.shuffle([good, ...bad]), hit = rows.indexOf(good), rest = [0, 1, 2].filter((i) => i !== hit), j = t(job);
    const table = () => A.table(["วัสดุ|Material", "ความแข็ง|Hard or soft", "น้ำ|Water", "การมองผ่าน|See-through"], rows.map((r, i) => [MAT[i], HARD[r[0]], WATER[r[1]], SEE[r[2]]]));
    return C({ th: `จากตาราง ควรเลือกวัสดุใดมา${j.th}`, en: `Look at the table. Which material would you choose to ${j.en}?` }, [MAT[hit], MAT[rest[0]], MAT[rest[1]]],
      [why, { th: `${t(MAT[hit]).th}มีสมบัติครบตามที่ต้องการ`, en: `${t(MAT[hit]).en} has every property we need.` }], { art: table, exArt: table, key: job + hit });
  };

  M.ruleArt = (r) => A.groups([["กลุ่มที่ 1|Group 1", r.g1], ["กลุ่มที่ 2|Group 2", r.g2]]);
  M.ruleQ = () => {
    const r = rnd.pick(SP.RULES);
    return C("การจัดกลุ่มนี้ใช้อะไรเป็นเกณฑ์|Which rule was used to make these groups?", [r.rule, ...r.wrong], [r.why, "เกณฑ์ คือสิ่งที่เราใช้ตัดสินว่าของชิ้นใดอยู่กลุ่มใด|The rule (criterion) decides which group each thing goes into."], { art: () => M.ruleArt(r), key: r.rule.th });
  };

  M.whereQ = () => {
    const [ask, g1, g2, x, first, why] = rnd.pick([
      ["ผีเสื้อควรอยู่กลุ่มใด|Which group should the butterfly join?", [["bird", "นก|bird"], ["bee", "ผึ้ง|bee"]], [["dog", "สุนัข|dog"], ["snake", "งู|snake"]], ["butterfly", "ผีเสื้อ|butterfly"], 1, "เกณฑ์คือการมีปีก ผีเสื้อมีปีก จึงอยู่กลุ่มที่ 1|The rule is having wings. A butterfly has wings, so it joins group 1."],
      ["ผ้าขนหนูควรอยู่กลุ่มใด|Which group should the towel join?", [["bottle", "ขวดพลาสติก|plastic bottle"], ["lunchbox", "กล่องข้าวพลาสติก|plastic lunch box"]], [["shirt", "เสื้อ|shirt"], ["clothbag", "ถุงผ้า|cloth bag"]], ["towel", "ผ้าขนหนู|towel"], 0, "เกณฑ์คือวัสดุที่ใช้ทำ ผ้าขนหนูทำจากผ้า จึงอยู่กลุ่มที่ 2|The rule is the material. A towel is cloth, so it joins group 2."],
      ["เป็ดควรอยู่กลุ่มใด|Which group should the duck join?", [["hen", "ไก่|hen"], ["bird", "นก|bird"]], [["cat", "แมว|cat"], ["tiger", "เสือ|tiger"]], ["duck", "เป็ด|duck"], 1, "เกณฑ์คือจำนวนขา เป็ดมี 2 ขา จึงอยู่กลุ่มที่ 1|The rule is the number of legs. A duck has 2 legs, so it joins group 1."],
      ["แก้วน้ำใสควรอยู่กลุ่มใด|Which group should the clear glass join?", [["pot", "หม้อโลหะ|metal pot"], ["wood", "แผ่นไม้|wooden board"]], [["window", "กระจกใส|clear window"], ["bottle", "ขวดใส|clear bottle"]], ["glass", "แก้วน้ำใส|clear glass"], 0, "เกณฑ์คือการมองผ่านได้ แก้วใสมองผ่านได้ จึงอยู่กลุ่มที่ 2|The rule is see-through or not. The glass is see-through, so it joins group 2."],
    ]);
    const G = ["กลุ่มที่ 1|Group 1", "กลุ่มที่ 2|Group 2"];
    return C(ask, [G[first ? 0 : 1], G[first ? 1 : 0], "อยู่ไม่ได้ทั้งสองกลุ่ม|Neither group"], ["ดูก่อนว่าของในกลุ่มเดียวกันเหมือนกันตรงไหน|First see how the things in one group are alike.", why],
      { art: () => A.groups([[G[0], g1], [G[1], g2], ["ของใหม่|New one", [x]]]) });
  };

  M.binQ = () => {
    const w = rnd.pick(SP.WASTE), others = rnd.sample(SP.BIN_KEYS.filter((k) => k !== w.bin), 2);
    return C({ th: `ควรทิ้ง${w.name.th}ลงถังใด`, en: `Which bin is right for this: ${w.name.en}?` }, [w.bin, ...others].map((k) => SP.BINS[k]), [w.why, SP.BINS[w.bin]], { art: () => A.pic(w.pic), exArt: () => A.bin(w.bin) });
  };

  /* Longer questions made from the same facts */

  M.sortWater = () => SP.q.sort("สิ่งใดดูดซับน้ำ สิ่งใดไม่ดูดซับน้ำ|Which things soak up water and which do not?", ["ดูดซับน้ำ|soaks up water", "ไม่ดูดซับน้ำ|does not soak up water"],
    [...rnd.sample(SP.wetThings, 3).map((x) => [opt(x), 0]), ...rnd.sample(SP.dryThings, 3).map((x) => [opt(x), 1])],
    ["ผ้า กระดาษ และฟองน้ำมีรูพรุน น้ำซึมเข้าไปได้|Cloth, paper and sponge have tiny holes that let water in.", "พลาสติก โลหะ แก้ว ยาง และกระเบื้องเคลือบ น้ำซึมเข้าไปไม่ได้|Water cannot get into plastic, metal, glass, rubber or glazed tile."]);

  M.matchJobs = () => {
    const js = rnd.shuffle(SP.JOBS).filter((j, i, a) => a.findIndex((x) => x.right.th === j.right.th) === i).slice(0, 3);
    return SP.q.sort("จับคู่งานกับวัสดุที่เหมาะสม|Match each job with the right material", js.map((j) => j.right), js.map((j, i) => [{ ...j.job, pic: j.pic }, i]), js.map((j) => j.why));
  };

  M.sortWaste = () => {
    const items = SP.BIN_KEYS.flatMap((b, g) => rnd.sample(SP.WASTE.filter((w) => w.bin === b), g < 2 ? 2 : 1));
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    return SP.q.sort("แยกขยะลงถังให้ถูกสี|Put the waste into the right bin", ["เขียว: เศษอาหาร|Green: food", "เหลือง: รีไซเคิล|Yellow: recycling", "น้ำเงิน: ทั่วไป|Blue: general", "แดง: อันตราย|Red: dangerous"],
      items.map((w) => [{ ...w.name, pic: w.pic }, SP.BIN_KEYS.indexOf(w.bin)]), items.map((w) => ({ th: `${w.name.th}: ${w.why.th}`, en: `${cap(w.name.en)}: ${w.why.en}` })));
  };
})();
