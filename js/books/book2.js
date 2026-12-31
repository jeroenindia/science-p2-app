/*
 * book2.js — book 2 (term 2), units 3 and 4: PREVIEW.
 *
 * The scanned book 2 is not here yet. The chapter list below is the official
 * one from IPST; the questions follow the national indicators (2560) and are
 * enough for the end-of-year test and for practice. Still to come with the
 * book: cartoons (video), games, labs and the workbook helper.
 *
 * To finish it: see docs/ADDING_BOOK_2.md. Set ready: true when done.
 */
"use strict";

(function () {
  const { t, art: A, rnd } = SP;
  const { choice: C, tick, sort, order, fill } = SP.q;

  /** [picture, name, alive?] */
  const ALIVE = [["cat", "แมว|cat", 1], ["fish", "ปลา|fish", 1], ["tree", "ต้นไม้|tree", 1], ["flower", "ต้นชบา|hibiscus plant", 1], ["mushroom", "เห็ด|mushroom", 1], ["ant", "มด|ant", 1], ["snake", "งู|snake", 1], ["stone", "ก้อนหิน|stone", 0], ["robot", "หุ่นยนต์|robot", 0], ["water", "น้ำ|water", 0], ["chair", "เก้าอี้|chair", 0], ["candle", "เทียนที่จุดไฟ|burning candle", 0], ["pot", "หม้อ|pot", 0]];
  const pic = ([p, n]) => `${n}|#${p}`;
  const whichAlive = () => {
    const yes = rnd.pick([true, false]), a = rnd.pick(ALIVE.filter((x) => !!x[2] === yes)), b = rnd.sample(ALIVE.filter((x) => !!x[2] !== yes), 2);
    return C(yes ? "ข้อใดเป็นสิ่งมีชีวิต|Which one is a living thing?" : "ข้อใดเป็นสิ่งไม่มีชีวิต|Which one is NOT a living thing?", [pic(a), pic(b[0]), pic(b[1])],
      ["สิ่งมีชีวิตกินหรือสร้างอาหาร หายใจ เติบโต และสืบพันธุ์ได้|Living things need food, breathe, grow and have young.", { th: `${t(a[1]).th}${yes ? "ทำได้ครบ จึงเป็นสิ่งมีชีวิต" : "ทำไม่ได้ จึงเป็นสิ่งไม่มีชีวิต"}`, en: `A ${t(a[1]).en} ${yes ? "does all of this, so it is living." : "does not do all of this, so it is not living."}`.replace("A water", "Water").replace("A ant", "An ant") }]);
  };
  const SOURCE = [["sun", "ดวงอาทิตย์|the Sun", 1], ["candle", "เทียนที่จุดไฟ|a burning candle", 1], ["bulb", "หลอดไฟที่เปิดอยู่|a lamp that is on", 1], ["torch", "ไฟฉายที่เปิดอยู่|a torch that is on", 1], ["mirror", "กระจกเงา|a mirror", 0], ["spoon", "ช้อนโลหะ|a metal spoon", 0], ["moon", "ดวงจันทร์|the Moon", 0], ["foil", "แผ่นอะลูมิเนียม|aluminium foil", 0], ["glass", "แก้วน้ำใส|a drinking glass", 0]];
  const lightSource = () => {
    const yes = rnd.pick([1, 0]), a = rnd.pick(SOURCE.filter((x) => x[2] === yes)), b = rnd.sample(SOURCE.filter((x) => x[2] !== yes), 2);
    return C(yes ? "ข้อใดเป็นแหล่งกำเนิดแสง|Which one is a source of light?" : "ข้อใดไม่ใช่แหล่งกำเนิดแสง|Which one is NOT a source of light?", [pic(a), pic(b[0]), pic(b[1])],
      ["แหล่งกำเนิดแสงมีแสงในตัวเอง เช่น ดวงอาทิตย์ และเทียนที่จุดไฟ|A source of light makes its own light, like the Sun or a burning candle.", "ของมันวาวและดวงจันทร์แค่สะท้อนแสงจากสิ่งอื่น|Shiny things and the Moon only bounce back light from something else."]);
  };
  const STAGES = ["เมล็ด|seed", "ต้นอ่อน|seedling", "ต้นที่โตเต็มที่|grown plant", "ออกดอก|flowering", "ออกผล|fruiting"];
  /** Which stage comes next in the life of a flowering plant? */
  const stageQ = () => {
    const i = rnd.int(0, 3), wrong = rnd.sample([0, 1, 2, 3, 4].filter((x) => x !== i && x !== i + 1), 2), n = (k) => t(STAGES[k]);
    return C({ th: `จากรูป พืชอยู่ในช่วง${n(i).th} ช่วงต่อไปคืออะไร`, en: `The picture shows this stage: ${n(i).en}. What comes next?` }, [STAGES[i + 1], STAGES[wrong[0]], STAGES[wrong[1]]],
      ["เมล็ด → ต้นอ่อน → ต้นที่โตเต็มที่ → ออกดอก → ออกผล|Seed → seedling → grown plant → flowering → fruiting.", { th: `หลังจาก${n(i).th} จึงเป็น${n(i + 1).th}`, en: `After ${n(i).en} comes ${n(i + 1).en}.` }],
      { art: () => A.plant(i), exArt: () => `<div class="picrow">${A.plant(i)}<b class="op">→</b>${A.plant(i + 1)}</div>` });
  };
  const SOIL = {
    loam: ["ดินร่วน|loam", ["สีคล้ำ มีซากพืชซากสัตว์มาก|is dark, with a lot of plant and animal remains", "อุ้มน้ำพอดี เหมาะปลูกผักหลายชนิด|holds just enough water for many vegetables"]],
    clay: ["ดินเหนียว|clay", ["เนื้อละเอียดมาก เปียกแล้วเหนียว|is very fine, and sticky when wet", "ปั้นเป็นรูปต่าง ๆ ได้|can be shaped into many things", "น้ำซึมผ่านได้ช้าที่สุด|lets water through most slowly"]],
    sand: ["ดินทราย|sandy soil", ["เม็ดหยาบ ไม่จับตัวเป็นก้อน|has coarse grains that do not hold together", "น้ำซึมผ่านได้เร็วที่สุด|lets water through fastest"]],
  };
  const soilQ = () => {
    const k = rnd.pick(Object.keys(SOIL)), [name, facts] = SOIL[k], f = t(rnd.pick(facts)), rest = Object.keys(SOIL).filter((x) => x !== k).map((x) => SOIL[x][0]);
    return C({ th: `ดินชนิดใด${f.th}`, en: `Which soil ${f.en}?` }, [name, ...rest], [{ th: `${t(name).th}${f.th}`, en: `${t(name).en[0].toUpperCase()}${t(name).en.slice(1)} ${f.en}.` }, "ดินต่างชนิดกัน มีเนื้อดินและการจับตัวต่างกัน|Different soils have different grains and hold together differently."], { exArt: () => A.soil(k) });
  };
  const POTS = [{ name: "ก|A", water: 1, light: 1, ok: 1 }, { name: "ข|B", water: 0, light: 1 }, { name: "ค|C", water: 1, light: 0 }];
  const SOILS = () => `<div class="picrow named">${[["sand", "ก|A"], ["clay", "ข|B"], ["loam", "ค|C"]].map(([k, n]) => `<figure>${A.soil(k)}<figcaption>${SP.L(t(n))}</figcaption></figure>`).join("")}</div>`;

  const stations = [
    {
      id: "light", unit: 3, sec: "1", ipst: [1, 2, 3, 4], color: "#d98200", icon: "bulb",
      name: "แสงและการมองเห็น|Light and seeing", goal: "แสงเคลื่อนที่อย่างไร เรามองเห็นได้อย่างไร (ว 2.3 ป.2/1–2)|How light travels and how we see",
      questions: [
        lightSource, lightSource, lightSource,
        () => C("ปิดไฟในห้องตอนกลางคืนจนมืดสนิท ทำอย่างไรจึงจะมองเห็นของเล่น|At night the room is completely dark. How can you see your toys?", ["เปิดไฟฉายส่องไปที่ของเล่น|shine a torch on them", "ลืมตาให้กว้างที่สุด|open your eyes very wide", "สวมแว่นขยาย|put on a magnifying glass"], ["ต้องมีแสงตกกระทบของเล่น แล้วสะท้อนเข้าตา|Light must fall on the toys and bounce into your eyes."]),
        () => C("กลางวันแดดจ้า ควรทำอย่างไรเพื่อถนอมดวงตา|The sun is very bright at midday. How do you look after your eyes?", ["สวมหมวกปีกหรือแว่นกันแดด|wear a hat with a brim or sunglasses", "แหงนมองดวงอาทิตย์|look up at the Sun", "ขยี้ตาบ่อย ๆ|rub your eyes often"], ["หมวกและแว่นกันแดดช่วยลดแสงที่เข้าตา|A hat and sunglasses cut down the light entering your eyes."]),
        () => C("เพราะเหตุใดเราจึงเห็นดวงจันทร์ในเวลากลางคืน|Why can we see the Moon at night?", ["ดวงจันทร์สะท้อนแสงจากดวงอาทิตย์|It bounces sunlight back to us.", "ดวงจันทร์มีแสงในตัวเอง|It makes its own light.", "ดวงจันทร์มีไฟฟ้า|It has electricity."], ["ดวงจันทร์ไม่ใช่แหล่งกำเนิดแสง|The Moon is not a source of light.", "แสงดวงอาทิตย์กระทบดวงจันทร์แล้วสะท้อนมาที่ตาเรา|Sunlight hits the Moon and bounces to our eyes."], { art: () => A.pic("moon") }),
        () => C("แสงจากหลอดไฟเคลื่อนที่อย่างไร|How does light from a bulb travel?", ["เป็นเส้นตรง ไปทุกทิศทาง|in straight lines, in every direction", "เป็นวงกลมรอบหลอดไฟ|in circles around the bulb", "ลงด้านล่างอย่างเดียว|only downwards"], ["แสงออกจากแหล่งกำเนิดแสงไปทุกทิศทางเป็นแนวตรง|Light leaves its source in every direction, in straight lines.", "ทุกมุมห้องจึงสว่าง|That is why every corner of the room gets light."], { exArt: A.lightLines }),
        () => C("ข้อใดเป็นแหล่งกำเนิดแสง|Which one is a source of light?", ["เทียนที่จุดไฟ|a burning candle|#candle", "กระจกเงา|a mirror|#mirror", "ช้อนโลหะ|a metal spoon|#spoon"], ["เทียนที่จุดไฟมีแสงในตัวเอง|A burning candle makes its own light.", "กระจกและช้อนแค่สะท้อนแสงจากสิ่งอื่น|A mirror and a spoon only bounce back other light."]),
        () => C("เรามองเห็นกระป๋องได้เพราะเหตุใด|Why can we see the can?", ["แสงจากดวงอาทิตย์กระทบกระป๋อง แล้วสะท้อนเข้าตา|Sunlight hits the can and bounces into our eyes.", "มีแสงออกจากตาไปหากระป๋อง|Light goes from our eyes to the can.", "กระป๋องมีแสงในตัวเอง|The can makes its own light."], ["กระป๋องไม่มีแสงในตัวเอง ต้องมีแสงมากระทบ|The can has no light of its own. Light must fall on it.", "แสงสะท้อนจากกระป๋องเข้าตา เราจึงมองเห็น|The light bounces off the can into our eyes, and we see it."], { exArt: () => A.rays("right") }),
        () => C("ในห้องที่มืดสนิท ไม่มีแสงเลย จะมองเห็นหนังสือไหม|A room is completely dark, with no light at all. Can you see a book?", ["ไม่เห็น เพราะไม่มีแสงสะท้อนเข้าตา|No, because no light bounces into our eyes.", "เห็น ถ้าเพ่งนาน ๆ|Yes, if you stare for a long time.", "เห็น เพราะหนังสือสีขาว|Yes, because the book is white."], ["ต้องมีแสง เราจึงมองเห็นสิ่งของ|We need light to see things."]),
        () => C("เรามองเห็นหลอดไฟที่เปิดอยู่ได้เพราะเหตุใด|Why can we see a lamp that is switched on?", ["แสงจากหลอดไฟเข้าตาโดยตรง|Its light goes straight into our eyes.", "แสงจากตาไปที่หลอดไฟ|Light goes from our eyes to the lamp.", "หลอดไฟสะท้อนแสงดวงจันทร์|It bounces back moonlight."], ["หลอดไฟเป็นแหล่งกำเนิดแสง แสงจึงเข้าตาได้เลย|A lamp is a source of light, so its light goes straight to our eyes."], { art: () => A.pic("bulb") }),
        () => C("ควรอ่านหนังสือในที่แบบใด|Where should you read a book?", ["ที่มีแสงสว่างพอดี|where the light is just right", "ที่มืดสลัว|where it is dim", "กลางแดดจ้า|in very bright sunshine"], ["แสงน้อยไปทำให้ปวดตา แสงมากไปทำให้แสบตา|Too little light tires the eyes, too much hurts them."]),
        () => C("เพราะเหตุใดจึงไม่ควรจ้องมองดวงอาทิตย์|Why must you never stare at the Sun?", ["แสงจ้ามากทำอันตรายต่อตา|Its very bright light harms your eyes.", "ดวงอาทิตย์จะดับ|The Sun will go out.", "จะทำให้ง่วงนอน|It makes you sleepy."], ["แสงที่สว่างมากทำให้ดวงตาเสียหาย ถึงกับตาบอดได้|Very bright light can damage your eyes, even make you blind."], { art: () => A.pic("sun") }),
        () => C("ช่างเชื่อมเหล็กต้องใส่หน้ากากกรองแสง เพราะอะไร|Why does a welder wear a dark face mask?", ["เพื่อป้องกันตาจากแสงจ้ามาก|to protect the eyes from very bright light", "เพื่อให้ร้อนขึ้น|to feel hotter", "เพื่อให้ดูเท่|to look cool"], ["แสงจากการเชื่อมสว่างจ้ามาก เป็นอันตรายต่อตา|Welding light is so bright that it harms the eyes."]),
        () => C("ต๊กโตถือไฟฉายส่องกำแพงในห้องมืด แต่มีแผ่นไม้กั้นอยู่ จะเกิดอะไร|Tok-To shines a torch at a wall in a dark room, but a wooden board is in the way. What happens?", ["แสงผ่านไม้ไม่ได้ ไปไม่ถึงกำแพง|The light cannot pass the wood or reach the wall.", "แสงโค้งอ้อมแผ่นไม้|The light bends around the board.", "แสงทะลุไม้ไปได้หมด|All the light goes through the wood."], ["แสงเดินทางเป็นเส้นตรง จึงอ้อมแผ่นไม้ไม่ได้|Light travels in straight lines, so it cannot go around the board."], { art: () => A.row("torch", "wood") }),
        () => C("รูปใดบอกทางเดินของแสงเมื่อเรามองเห็นกระป๋องได้ถูกต้อง|Which picture shows how light travels when we see the can?", [{ th: "ดวงอาทิตย์ → กระป๋อง → ตา", en: "Sun → can → eye" }, { th: "ตา → กระป๋อง → ดวงอาทิตย์", en: "eye → can → Sun" }, { th: "กระป๋อง → ดวงอาทิตย์ → ตา", en: "can → Sun → eye" }], ["แสงเริ่มจากแหล่งกำเนิดแสง คือดวงอาทิตย์|Light starts at its source, the Sun.", "กระทบกระป๋อง แล้วสะท้อนเข้าตา|It hits the can and bounces into the eye."], { exArt: () => A.rays("right") }),
      ],
      written: [
        () => fill("เลือกคำไปเติมในช่องว่าง|Choose words for the gaps", "เรามองเห็นสิ่งของได้เพราะมี{0}ตกกระทบสิ่งของ แล้ว{1}เข้าสู่{2}|We see things because {0} falls on them and then {1} into our {2}.", ["แสง|light", "สะท้อน|bounces", "ตา|eyes"], ["เสียง|sound", "หู|ears"], ["ไม่มีแสง ก็มองไม่เห็น|Without light we cannot see.", "แสงสะท้อนจากสิ่งของเข้าตา|Light bounces from the thing into our eyes."], { exArt: () => A.rays("right") }),
        () => sort("สิ่งใดเป็นแหล่งกำเนิดแสง|Which ones are sources of light?", ["เป็นแหล่งกำเนิดแสง|source of light", "ไม่เป็น|not a source"], [["ดวงอาทิตย์|the Sun|#sun", 0], ["หลอดไฟที่เปิดอยู่|lamp that is on|#bulb", 0], ["เทียนที่จุดไฟ|burning candle|#candle", 0], ["กระจกเงา|mirror|#mirror", 1], ["หนังสือ|book|#book", 1], ["ดวงจันทร์|the Moon|#moon", 1]], ["แหล่งกำเนิดแสงมีแสงในตัวเอง|A source makes its own light.", "ดวงจันทร์สว่างเพราะสะท้อนแสงดวงอาทิตย์|The Moon is bright because it bounces back sunlight."]),
        () => tick("ข้อใดช่วยถนอมดวงตา (เลือกได้มากกว่า 1 ข้อ)|What helps to look after your eyes? (Choose more than one)", ["อ่านหนังสือในที่สว่างพอดี|read in good light", "ใส่แว่นกันแดดกลางแดดจ้า|wear sunglasses in bright sun", "พักสายตาเมื่อดูจอนาน|rest your eyes after looking at a screen"], ["จ้องดวงอาทิตย์|stare at the Sun", "อ่านหนังสือในห้องมืด|read in the dark"], ["แสงจ้าไปหรือมืดไปทำร้ายดวงตา|Too bright or too dark is bad for the eyes."]),
      ],
    },
    {
      id: "living", unit: 3, sec: "2.1", ipst: [5, 6], color: "#d1477a", icon: "mushroom",
      name: "สิ่งมีชีวิตและสิ่งไม่มีชีวิต|Living and non-living things", goal: "ลักษณะของสิ่งมีชีวิต (ว 1.3 ป.2/1)|What makes a thing alive",
      questions: [
        () => C("ลูกไก่ฟักจากไข่ของแม่ไก่ แสดงลักษณะใดของสิ่งมีชีวิต|A chick hatches from a hen's egg. What does this show?", ["สืบพันธุ์|living things reproduce", "ขับถ่าย|living things get rid of waste", "กินอาหาร|living things eat"], ["แม่ไก่มีลูกที่คล้ายพ่อแม่ คือการสืบพันธุ์|The hen has young that look like her. That is reproducing."], { art: () => A.pic("hen") }),
        () => C("รถยนต์เคลื่อนที่ได้ ทำไมจึงไม่ใช่สิ่งมีชีวิต|A car can move. Why is it not a living thing?", ["ไม่เติบโตและไม่มีลูก|It does not grow or have young.", "มันมีล้อ|It has wheels.", "มันมีหลายสี|It comes in many colours."], ["การเคลื่อนที่อย่างเดียวยังไม่พอ|Moving is not enough.", "สิ่งมีชีวิตต้องกิน หายใจ เติบโต และสืบพันธุ์ได้|Living things must also need food, breathe, grow and reproduce."]),
        () => C("ใครพูดถูกเรื่องสิ่งมีชีวิต|Who is right about living things?", ["ต๊กโต: พืชและสัตว์เป็นสิ่งมีชีวิต|Tok-To: plants and animals are alive", "ทุย: สัตว์เท่านั้นที่มีชีวิต|Tui: only animals are alive", "หิ่งหิ่ง: ทุกอย่างที่ขยับได้มีชีวิต|Hing-Hing: everything that moves is alive"], ["พืชเติบโต หายใจ และสืบพันธุ์ จึงมีชีวิต|Plants grow, breathe and reproduce, so they are alive.", "ของบางอย่างขยับได้แต่ไม่มีชีวิต เช่น พัดลม|Some things move but are not alive, such as a fan."]),
        whichAlive, whichAlive, whichAlive, whichAlive,
        () => C("ลักษณะใดพบในสิ่งมีชีวิตเท่านั้น|What do only living things do?", ["ออกลูกหรือมีต้นใหม่ที่คล้ายพ่อแม่|have young that look like their parents", "มีสี|have a colour", "เคลื่อนที่ได้|move about"], ["สิ่งมีชีวิตสืบพันธุ์ได้ลูกที่คล้ายพ่อแม่|Living things have young that look like their parents.", "สิ่งไม่มีชีวิตก็มีสี และบางอย่างเคลื่อนที่ได้ เช่น รถ|Non-living things have colours too, and some move, like cars."]),
        () => C("หุ่นยนต์เดินได้และพูดได้ แต่ไม่ใช่สิ่งมีชีวิต เพราะอะไร|A robot can walk and talk, but it is not alive. Why?", ["ไม่หายใจและไม่เจริญเติบโต|It does not breathe or grow.", "มันมีสีเทา|It is grey.", "มันเสียงดัง|It is noisy."], ["หุ่นยนต์ใช้ไฟฟ้า ไม่กินอาหาร ไม่หายใจ ไม่โต และไม่มีลูก|A robot runs on electricity. It does not eat, breathe, grow or have young."], { art: () => A.pic("robot") }),
        () => C("ต้นไมยราบหุบใบเมื่อถูกแตะ แสดงลักษณะใดของสิ่งมีชีวิต|A mimosa plant folds its leaves when touched. What does this show?", ["ตอบสนองต่อสิ่งเร้า|Living things react.", "ขับถ่าย|Living things get rid of waste.", "กินอาหาร|Living things eat."], ["เมื่อมีสิ่งมาแตะ ต้นไมยราบตอบสนองโดยหุบใบ|When it is touched, the mimosa reacts by folding its leaves."]),
        () => C("ลูกแมวตัวเล็ก ผ่านไปหลายเดือนตัวใหญ่ขึ้น แสดงลักษณะใด|A small kitten is much bigger after some months. What does this show?", ["เจริญเติบโต|growing", "หายใจ|breathing", "ขับถ่าย|getting rid of waste"], ["ตัวใหญ่ขึ้น คือการเจริญเติบโต|Getting bigger is growing."], { art: () => A.pic("cat") }),
        () => C("ต้นไม้เดินไม่ได้ แต่เป็นสิ่งมีชีวิต เพราะอะไร|A tree cannot walk, but it is alive. Why?", ["เติบโต หายใจ และมีต้นใหม่ได้|It grows, breathes and makes new trees.", "มีสีเขียว|It is green.", "สูงมาก|It is very tall."], ["พืชสร้างอาหาร หายใจ เติบโต และสืบพันธุ์|Plants make food, breathe, grow and reproduce."], { art: () => A.pic("tree") }),
      ],
      written: [
        () => { const y = rnd.sample(ALIVE.filter((x) => x[2]), 3), n = rnd.sample(ALIVE.filter((x) => !x[2]), 3); return sort("จัดกลุ่มสิ่งมีชีวิตและสิ่งไม่มีชีวิต|Sort into living and non-living things", ["สิ่งมีชีวิต|living", "สิ่งไม่มีชีวิต|non-living"], [...y.map((x) => [pic(x), 0]), ...n.map((x) => [pic(x), 1])], ["สัตว์ พืช และเห็ด เป็นสิ่งมีชีวิต|Animals, plants and mushrooms are living.", "สิ่งไม่มีชีวิตไม่หายใจ ไม่เติบโต และไม่มีลูก|Non-living things do not breathe, grow or have young."]); },
        () => tick("ข้อใดเป็นลักษณะของสิ่งมีชีวิต (เลือกได้มากกว่า 1 ข้อ)|What do all living things do? (Choose more than one)", ["ต้องการอาหาร|need food", "หายใจ|breathe", "เจริญเติบโต|grow", "สืบพันธุ์ได้|reproduce"], ["ใช้ถ่านไฟฉาย|run on batteries", "ทำจากพลาสติก|are made of plastic"], ["สิ่งมีชีวิตต้องการอาหาร หายใจ เติบโต ขับถ่าย ตอบสนอง และสืบพันธุ์|Living things need food, breathe, grow, get rid of waste, react and reproduce."]),
      ],
    },
    {
      id: "plants", unit: 3, sec: "2.2", ipst: [7, 8, 9, 10], color: "#4c9f38", icon: "tree",
      name: "ชีวิตของพืช|The life of plants", goal: "สิ่งที่พืชต้องการ และวัฏจักรชีวิตพืชดอก (ว 1.2 ป.2/1–3)|What plants need and how they live",
      questions: [
        stageQ, stageQ, stageQ,
        () => C("ทดลองว่าแสงจำเป็นต่อพืชไหม สิ่งใดต้องจัดให้ต่างกัน|We test if plants need light. What must be different?", ["การได้รับแสง|the light they get", "ปริมาณน้ำที่รด|the amount of water", "ชนิดของพืช|the kind of plant"], ["อยากรู้เรื่องแสง จึงเปลี่ยนแค่แสง อย่างอื่นต้องเหมือนกัน|We want to know about light, so only the light changes."], { exArt: () => A.pots([POTS[0], { ...POTS[2], name: "ข|B" }]) }),
        () => C("ต้นถั่วในห้องเอนเข้าหาหน้าต่าง เพราะอะไร|A bean plant indoors leans towards the window. Why?", ["พืชต้องการแสง|Plants need light.", "พืชกลัวความมืด|Plants are afraid of the dark.", "ลมในห้องพัดแรง|The wind in the room is strong."], ["พืชเติบโตเข้าหาแสง เพราะใช้แสงสร้างอาหาร|Plants grow towards light, because they use it to make food."]),
        () => C("พืชต้องการอะไรในการเจริญเติบโต|What do plants need to grow?", ["น้ำและแสง|water and light", "น้ำหวานและลม|syrup and wind", "ความมืดและทราย|darkness and sand"], ["พืชต้องการน้ำและแสง และอากาศด้วย|Plants need water and light, and air too."], { exArt: () => A.pots(POTS) }),
        () => C("ต้นไม้ 3 กระถางดูแลต่างกันดังรูป กระถางใดจะเติบโตดีที่สุด|Three plants are cared for as shown. Which one grows best?", ["กระถางที่ได้ทั้งน้ำและแสง|the one with water and light", "กระถางที่ได้แสงแต่ไม่ได้น้ำ|the one with light but no water", "กระถางที่ได้น้ำแต่ไม่ได้แสง|the one with water but no light"], ["พืชต้องได้ทั้งน้ำและแสง|A plant needs both water and light."], { art: () => A.pots(POTS.map((p) => ({ ...p, ok: 1 }))), exArt: () => A.pots(POTS) }),
        () => C("อยากรู้ว่าน้ำจำเป็นต่อพืชไหม ควรทดลองอย่างไร|You want to know if plants need water. What test is best?", ["กระถางหนึ่งรดน้ำ อีกกระถางไม่รด อย่างอื่นเหมือนกัน|water one plant and not the other, all else the same", "รดน้ำทั้งสองกระถาง|water both plants", "กระถางหนึ่งรดน้ำ อีกกระถางไม่รดและไว้ในที่มืด|water one; keep the other dry and in the dark"], ["เปลี่ยนแค่อย่างเดียว คือน้ำ จึงรู้ว่าผลมาจากน้ำ|Change only one thing, the water, so you know what made the difference."]),
        () => C("วัฏจักรชีวิตของพืชดอกเริ่มจากเมล็ด แล้วเป็นอะไรต่อ|A flowering plant starts as a seed. What comes next?", ["ต้นอ่อนงอกออกมา|a seedling sprouts", "ออกผล|fruit grows", "ออกดอก|flowers open"], ["เมล็ด → ต้นอ่อน → ต้นที่โต → ดอก → ผลและเมล็ด|Seed → seedling → grown plant → flower → fruit and seeds."], { exArt: () => `<div class="picrow">${[0, 1, 2, 3, 4].map(A.plant).join("")}</div>` }),
        () => C("ส่วนใดของพืชเปลี่ยนไปเป็นผล|Which part of the plant turns into fruit?", ["ดอก|the flower", "ใบ|the leaf", "ราก|the root"], ["ดอกที่ได้รับการผสมแล้วจะกลายเป็นผล|After pollination, the flower turns into fruit."], { exArt: () => `<div class="picrow">${A.plant(3)}${A.plant(4)}</div>` }),
        () => C("ข้างในผลมีอะไรที่งอกเป็นต้นใหม่ได้|What is inside a fruit that can grow into a new plant?", ["เมล็ด|seeds", "ใบ|leaves", "ดอก|flowers"], ["เมล็ดในผลงอกเป็นต้นใหม่ วัฏจักรจึงเริ่มใหม่|Seeds in the fruit grow into new plants, and the cycle starts again."], { exArt: () => A.plant(5) }),
        () => C("เก็บต้นไม้ไว้ในกล่องทึบหลายวัน ต้นไม้จะเป็นอย่างไร|A plant is kept in a dark box for many days. What happens to it?", ["ใบเหลืองซีดและไม่แข็งแรง|Its leaves turn pale yellow and it gets weak.", "ใบเขียวสดขึ้น|Its leaves get greener.", "ออกดอกมากขึ้น|It makes more flowers."], ["พืชใช้แสงสร้างอาหาร ถ้าไม่มีแสงจะอ่อนแอ|Plants use light to make food. Without light they get weak."]),
        () => C("ใบเหี่ยว ดินแห้งแตก ควรดูแลต้นไม้อย่างไร|The leaves droop and the soil is dry and cracked. What does the plant need?", ["รดน้ำ|water", "ย้ายไปที่มืด|a dark place", "เด็ดใบออก|its leaves picked off"], ["ดินแห้งแสดงว่าขาดน้ำ|Dry soil shows there is not enough water."]),
      ],
      written: [
        () => order("แตะเรียงวัฏจักรชีวิตของพืชดอก|Tap the life of a flowering plant in the right order", ["เมล็ด|seed", "ต้นอ่อน|seedling", "ต้นที่โตเต็มที่|grown plant", "ออกดอก|flowers", "ออกผลและมีเมล็ด|fruit with seeds"], ["เมล็ดงอกเป็นต้นอ่อน แล้วโตขึ้น|The seed sprouts into a seedling and grows.", "ออกดอก ดอกกลายเป็นผลที่มีเมล็ด แล้วเริ่มใหม่|It flowers, the flower turns into fruit with seeds, and it starts again."], { exArt: () => `<div class="picrow">${[0, 1, 2, 3, 4].map(A.plant).join("")}</div>` }),
        () => fill("เลือกคำไปเติมในช่องว่าง|Choose words for the gaps", "พืชต้องการ{0}และ{1} เมื่อโตเต็มที่จะออก{2} ซึ่งเปลี่ยนไปเป็นผล ข้างในมี{3}|Plants need {0} and {1}. When grown they have a {2}, which turns into fruit with {3} inside.", ["น้ำ|water", "แสง|light", "ดอก|flower", "เมล็ด|seeds"], ["ทราย|sand", "ราก|roots"], ["น้ำและแสงช่วยให้พืชเติบโต|Water and light help plants grow.", "ดอก → ผล → เมล็ด → ต้นใหม่|Flower → fruit → seeds → new plant."], { key: "need", exArt: () => A.plant(5) }),
      ],
    },
    {
      id: "soil", unit: 4, sec: "1–2", ipst: [11, 12, 13, 14, 15, 16], color: "#8a5527", icon: "clay",
      name: "ดินรอบตัวเรา|The soil around us", goal: "ส่วนประกอบ ชนิด และประโยชน์ของดิน (ว 3.2 ป.2/1–2)|What soil is made of, its kinds and uses",
      questions: [
        soilQ, soilQ, soilQ, soilQ,
        () => C("เทน้ำเท่ากันลงบนดิน 3 ชนิด ดินใดจะอุ้มน้ำไว้ได้มากที่สุด|The same water is poured on three soils. Which one holds the most water?", ["ดินเหนียว|clay", "ดินทราย|sandy soil", "ดินร่วน|loam"], ["ดินเหนียวเนื้อละเอียด ช่องว่างเล็กมาก น้ำจึงผ่านช้าและค้างอยู่|Clay is very fine with tiny gaps, so water passes slowly and stays."], { exArt: () => A.soil("clay") }),
        () => C("ทำอย่างไรให้ดินในกระถางเหมาะกับปลูกผักมากขึ้น|How can you make the soil in a pot better for vegetables?", ["ใส่ปุ๋ยหมักจากเศษใบไม้|add compost from old leaves", "ใส่เศษพลาสติก|add bits of plastic", "ใส่น้ำยาล้างจาน|add washing-up liquid"], ["ปุ๋ยหมักคือซากพืชที่เน่าเปื่อย เป็นอาหารของพืช|Compost is rotted plants. It feeds new plants."]),
        () => C("ในดินมีอะไรผสมอยู่|What is soil made of?", ["เศษหิน ซากพืชซากสัตว์ น้ำ และอากาศ|bits of rock, dead plants and animals, water and air", "พลาสติกและแก้ว|plastic and glass", "น้ำอย่างเดียว|only water"], ["ดินมีเศษหินเล็ก ๆ ซากพืชซากสัตว์ น้ำ และอากาศแทรกอยู่|Soil has tiny bits of rock, remains of plants and animals, and water and air between them."]),
        () => C("ใส่ก้อนดินแห้งลงในน้ำ มีฟองผุดขึ้นมา แสดงว่าในดินมีอะไร|You drop a dry lump of soil in water and bubbles come up. What was in the soil?", ["อากาศ|air", "น้ำมัน|oil", "น้ำตาล|sugar"], ["ฟองที่ผุดขึ้นคืออากาศที่แทรกอยู่ในดิน|The bubbles are the air that was inside the soil."]),
        () => C("ดินใดเหมาะกับการปลูกผักมากที่สุด|Which soil is best for growing vegetables?", ["ดินร่วน|loam", "ดินทราย|sandy soil", "ดินเหนียว|clay"], ["ดินร่วนมีซากพืชซากสัตว์มาก อุ้มน้ำพอดี|Loam has a lot of plant and animal remains and holds just enough water.", "ดินทรายน้ำผ่านเร็ว ดินเหนียวน้ำขัง|Water runs through sandy soil too fast, and it stays on clay."], { exArt: () => A.soil("loam") }),
        () => C("ดินใดเหมาะกับการปั้นหม้อและโอ่ง|Which soil is best for making pots and jars?", ["ดินเหนียว|clay", "ดินทราย|sandy soil", "ดินร่วน|loam"], ["ดินเหนียวเนื้อละเอียด เปียกแล้วจับตัวกันดี จึงปั้นได้|Clay is very fine. When wet it holds together, so it can be shaped."], { exArt: () => A.soil("clay") }),
        () => C("ดินใดน้ำซึมผ่านได้เร็วที่สุด|Through which soil does water run fastest?", ["ดินทราย|sandy soil", "ดินเหนียว|clay", "ดินร่วน|loam"], ["ดินทรายเม็ดใหญ่ มีช่องว่างมาก น้ำจึงผ่านเร็ว|Sandy soil has big grains with big gaps, so water runs through fast."], { exArt: () => A.soil("sand") }),
        () => C("ดินก้อนหนึ่งเปียกแล้วเหนียวติดมือ ปั้นเป็นเส้นยาวได้ คือดินชนิดใด|A wet lump of soil sticks to your hand and rolls into a long string. Which soil is it?", ["ดินเหนียว|clay", "ดินทราย|sandy soil", "ดินร่วน|loam"], ["ดินเหนียวจับตัวกันดี จึงปั้นเป็นเส้นได้|Clay holds together well, so it can be rolled.", "ดินทรายปั้นแล้วแตก|Sandy soil falls apart."]),
        () => C("ดินกำมือหนึ่ง เนื้อหยาบสากมือ ร่วน ไม่จับตัวเป็นก้อน คือดินชนิดใด|A handful of soil feels rough and loose and will not make a lump. Which soil is it?", ["ดินทราย|sandy soil", "ดินเหนียว|clay", "ดินร่วน|loam"], ["ดินทรายเม็ดหยาบ ไม่จับตัวกัน|Sandy soil has rough grains that do not hold together."]),
        () => C("ข้อใดไม่ใช่ประโยชน์ของดิน|Which one is NOT a use of soil?", ["ใช้ทำแสงสว่าง|to make light", "ใช้ปลูกพืช|to grow plants", "ใช้ทำอิฐและเครื่องปั้น|to make bricks and pots"], ["ดินใช้ปลูกพืช เป็นที่อยู่ของสัตว์ และทำอิฐหรือเครื่องปั้น|Soil grows plants, is a home for animals, and makes bricks and pots."]),
        () => C("ดินสีดำคล้ำ มีไส้เดือนและเศษใบไม้ผุ มีอะไรมาก|Dark soil with earthworms and rotting leaves is rich in what?", ["ซากพืชซากสัตว์|remains of plants and animals", "เกลือ|salt", "แก้ว|glass"], ["ซากพืชซากสัตว์ที่เน่าเปื่อยทำให้ดินมีสีคล้ำ และเป็นอาหารของพืช|Rotted remains make soil dark and feed the plants."], { exArt: () => A.soil("loam") }),
        () => C("จากรูป ดินใดเป็นดินเหนียว|Look at the picture. Which one is clay?", ["ข เนื้อละเอียด|B, very fine", "ก เม็ดหยาบ|A, coarse grains", "ค มีเศษใบไม้|C, with bits of leaves"], ["ดินเหนียวเนื้อละเอียด ดินทรายเม็ดหยาบ ดินร่วนมีซากพืชซากสัตว์|Clay is very fine, sandy soil is coarse, loam has plant remains."], { art: SOILS, exArt: SOILS }),
      ],
      written: [
        () => sort("จับคู่การใช้งานกับชนิดของดิน|Match each use with the kind of soil", ["ดินร่วน|loam", "ดินเหนียว|clay", "ดินทราย|sandy soil"], [["ปลูกผักสวนครัว|grow vegetables|#broccoli", 0], ["ปลูกไม้ดอก|grow flowers|#flower", 0], ["ปั้นโอ่ง|make water jars|#clay", 1], ["ปลูกข้าวในนาที่มีน้ำขัง|grow rice in flooded fields|#rice", 1], ["ผสมปูนก่อสร้าง|mix into concrete|#sand", 2]], ["ดินร่วนมีอาหารของพืชมาก|Loam has plenty of plant food.", "ดินเหนียวปั้นได้ และเก็บน้ำไว้ในนาได้|Clay can be shaped, and it keeps water in the rice field.", "ทรายใช้ในงานก่อสร้าง|Sand is used for building."]),
        () => fill("เลือกคำไปเติมในช่องว่าง|Choose words for the gaps", "ดิน{0}น้ำผ่านเร็ว ดิน{1}ปั้นเป็นรูปได้ ส่วนดิน{2}เหมาะกับการปลูกผัก|Water runs fast through {0}. You can shape {1}. And {2} is best for vegetables.", ["ทราย|sandy soil", "เหนียว|clay", "ร่วน|loam"], ["พลาสติก|plastic", "กระดาษ|paper"], ["ดินทรายเม็ดใหญ่ ดินเหนียวเนื้อละเอียด ดินร่วนมีอาหารของพืช|Sandy soil has big grains, clay is fine, loam has plant food."], { exArt: SOILS }),
      ],
    },
  ];

  SP.addBook({
    no: 2, term: 2, ready: false,
    name: t("เล่ม 2 (เทอม 2)|Book 2 (term 2)"),
    units: { 3: t("หน่วยที่ 3 แสงและสิ่งมีชีวิต|Unit 3 Light and living things"), 4: t("หน่วยที่ 4 ดินรอบตัวเรา|Unit 4 The soil around us") },
    // IPST's page for video 1 has the number 01, and video 5 sits under another path.
    video: (n) => n === 1 ? "https://proj14.ipst.ac.th/p2/p2-sci-book2/sci-p2b2-01/" : n === 5 ? "https://proj14.ipst.ac.th/p1/p1-sci-book2/sci-p2b2-005/" : `https://proj14.ipst.ac.th/p2/p2-sci-book2/sci-p2b2-${String(n).padStart(3, "0")}/`,
    stations: SP.prepare(stations),
    workbook: [],
  });
})();
