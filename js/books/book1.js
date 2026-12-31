/*
 * book1.js — registers book 1 and holds the workbook helper: for every page of
 * the IPST activity workbook (แบบบันทึกกิจกรรม) a hint, a model answer and the
 * reason. The book's questions are described in our own words, not copied.
 */
"use strict";

(function () {
  const { t } = SP;

  /** [pages, title, what the page is about, hint, answers (one per line), why, station] */
  const workbook = [
    ["2–5", "สำรวจความรู้ก่อนเรียน|Before you start", "ขนบนใบพืช ของ 2 กลุ่ม และวิธีสืบเสาะ|Leaf hairs, two groups of things, and how scientists find out", "ข้อ 2 ดูว่าของในแต่ละกลุ่มทำจากอะไร|For question 2, see what the things in each group are made of.",
      ["ข้อ 1 ใช้แว่นขยายช่วยดู|1. Use a magnifying glass.", "ข้อ 2 เกณฑ์คือวัสดุที่ใช้ทำ กลุ่ม 1 ผ้า กลุ่ม 2 พลาสติก แก้วพลาสติกอยู่กลุ่ม 2 กระเป๋าผ้าอยู่กลุ่ม 1|2. The rule is the material: group 1 cloth, group 2 plastic. The plastic mug joins group 2, the cloth bag group 1.", "ข้อ 3 ตั้งคำถาม รวบรวมข้อมูล สร้างคำอธิบายจากข้อมูล และสื่อสารให้ผู้อื่นรู้|3. Ask a question, collect data, explain from the data, and share it."],
      "คำตอบก่อนเรียนผิดได้ กลับมาแก้หลังเรียนจบ|It is fine to be wrong here. Come back and correct it after the chapter.", "classify"],
    ["6", "จัดสินค้าในตลาด|Goods in the market", "การจัดประเภทสินค้าดีอย่างไร|Why sorting goods is useful", "นึกถึงตอนไปซื้อของ|Think of when you go shopping.",
      ["ตลาดเป็นระเบียบ และผู้ซื้อหาของได้ง่ายและเร็ว|The market is tidy, and buyers find things quickly and easily."], "ของชนิดเดียวกันอยู่ด้วยกัน|The same kinds of things are together.", "classify"],
    ["7–10", "กิจกรรม 1.1 ใช้แว่นขยาย|Activity 1.1 Using a magnifying glass", "เปรียบเทียบการดูด้วยตาเปล่ากับแว่นขยาย|Bare eyes compared with a magnifying glass", "อะไรเหมือนเดิม อะไรเปลี่ยน|What stays the same and what changes?",
      ["ฝึกทักษะการสังเกต โดยใช้แว่นขยาย|We practise observing, with a magnifying glass.", "เหมือนกัน: สี รูปร่าง|Same: colour and shape.", "แตกต่างกัน: ขนาด ส่วนต่าง ๆ ของร่างกาย|Different: size and the parts of the body.", "แว่นขยายทำให้ได้ข้อมูลที่ละเอียดและชัดเจนขึ้น|The lens gives more detailed and clearer data."],
      "แว่นขยายขยายภาพ แต่ไม่เปลี่ยนสีของสิ่งนั้น|The lens enlarges the picture but does not change the colour.", "observe"],
    ["11–15", "กิจกรรม 1.2 จำแนกผักและผลไม้|Activity 1.2 Sorting fruit and vegetables", "สังเกตบัตรภาพ 20 ใบ แล้วจัดกลุ่ม|Observe 20 picture cards and make groups", "เลือกเกณฑ์เดียวก่อน เช่น สี|Choose one rule first, such as colour.",
      ["จัดได้หลายแบบ เช่น ใช้สี รูปร่าง หรือเป็นผักหรือผลไม้|Many answers are right: by colour, by shape, or fruit and vegetable.", "ข้อ 1 พิจารณาความเหมือนหรือความแตกต่าง แล้วกำหนดเกณฑ์|1. Look at likeness or difference, then set the rule.", "ข้อ 3 เกณฑ์เหมือนกัน ผลเหมือนกัน เกณฑ์แตกต่างกัน ผลแตกต่างกัน|3. Same rule, same result. Different rule, different result.", "ข้อ 5 ถ้าเกณฑ์เปลี่ยนไป ผลการจำแนกจะเปลี่ยนไป|5. If the rule changes, the result changes."],
      "คำตอบถูก ถ้าทุกอย่างในกลุ่มตรงกับเกณฑ์|An answer is right when everything in a group fits the rule.", "classify"],
    ["16–22", "กิจกรรม 2 ใครเอาปลาย่างไป|Activity 2 Who took the grilled fish?", "ใช้หลักฐานจากเรื่องในหนังสือเรียนหาคำตอบ|Use evidence from the textbook story", "ขีดเส้นใต้หลักฐานในเรื่อง เช่น รอยเท้า|Underline the evidence in the story, such as footprints.",
      ["ข้อ 1 สิ่งที่ต้องรวบรวมคือ ข้อมูล|1. What we must collect is data.", "ข้อ 2 สอบถาม สังเกต และสืบค้นข้อมูล|2. By asking, observing and searching.", "ข้อ 3 ถ้าคำตอบต่างจากกลุ่มอื่น ควรหาข้อมูลเพิ่มเติม|3. If your answer differs from another group, find more data.", "ข้อ 4 ระบุปัญหา รวบรวมข้อมูล อธิบายจากข้อมูล เปรียบเทียบ และสื่อสาร|4. Name the problem, collect data, explain from data, compare, and share.", "ข้อ 6 คำตอบ → ข้อมูล → แหล่งข้อมูล → สื่อสาร|6. answer → data → sources → share"],
      "ใครเป็นขโมย ขึ้นอยู่กับหลักฐานในหนังสือเรียน ต้องบอกเหตุผลด้วยเสมอ|Who did it depends on the evidence in the textbook story. Always give your reasons.", "inquiry"],
    ["23, 28", "มือและลายนิ้วมือ|Hands and fingerprints", "แยกแต่ละคนจากมือได้อย่างไร|How to tell people apart by their hands", "ส่องปลายนิ้วด้วยแว่นขยาย|Look at a fingertip with a lens.",
      ["ใช้ลายนิ้วมือ|Use fingerprints.", "ถูดินสอบนกระดาษ แตะนิ้ว แล้วใช้เทปใสลอกลาย นำมาเทียบกัน|Rub pencil on paper, press a finger on it, lift the print with clear tape, and compare."],
      "ลายนิ้วมือของแต่ละคนไม่ซ้ำกัน|No two people have the same fingerprints.", "inquiry"],
    ["25–27", "แบบฝึกหัดท้ายบท หน่วย 1|End-of-chapter exercise, unit 1", "ดอกไม้ ชั้นวางรองเท้า คำเติม และข้าวมันไก่|A flower, a shoe rack, gap words, and chicken rice", "ข้อ 1 คิดว่าใช้ประสาทสัมผัสใด|For question 1, think which sense you use.",
      ["ข้อ 1 สีกลีบดอก: ดูด้วยตาเปล่าหรือแว่นขยาย ขน: ดูด้วยตาเปล่า แว่นขยาย หรือสัมผัส กลิ่น: ดม|1. Petal colour: bare eyes or lens. Hairs: bare eyes, lens or touch. Smell: smelling.", "ข้อ 2 เกณฑ์คือชนิดของรองเท้า ได้ 3 กลุ่ม คือ รองเท้าแตะ รองเท้านักเรียน รองเท้าผ้าใบ|2. The rule is the kind of shoe. 3 groups: sandals, school shoes, trainers.", "ข้อ 3 การตั้งคำถาม → คำตอบ → ข้อมูล → สื่อสาร|3. asking questions → answer → data → share", "ข้อ 4 อ่านหนังสือ ค้นอินเทอร์เน็ต ถามครูหรือผู้รู้|4. Read books, search online, ask a teacher or an expert."],
      "ข้อ 2 ตอบต่างได้ ถ้าเกณฑ์ตรงกับทุกชั้น|Question 2 may differ if your rule fits every shelf.", "observe"],
    ["32–34", "สำรวจความรู้ก่อนเรียน|Before you start unit 2", "ทดสอบการดูดซับน้ำ วัสดุของสิ่งของ และแป้งผสมน้ำ|Testing with water, what things are made of, flour and water", "น้ำซึมเข้าไปในของชิ้นนั้นไหม|Does water go into it?",
      ["ข้อ 2 ดูดซับน้ำ: ผ้าเช็ดโต๊ะ (ผ้า) หนังสือ (กระดาษ)|2. Soak up water: table cloth (cloth), book (paper).", "ข้อ 2 ไม่ดูดซับน้ำ: จานกระเบื้อง กล่องพลาสติก กล่องโฟม|2. Do not: ceramic plate, plastic box, foam box.", "ข้อ 3 เปลี่ยนแปลง จากผงแป้งเป็นก้อนเหนียว|3. It changes, from powder to a sticky lump.", "ข้อ 4 ใช้ซ้ำ หรือดัดแปลงเป็นของใหม่ เช่น ขวดเป็นกระถาง|4. Use it again or change it into something else, such as a bottle into a plant pot."],
      "ข้อ 1 สองวิธีแรกเห็นการดูดซับน้ำชัด การจับเวลาที่วัสดุแห้งไม่ได้บอกตรง ๆ ว่าดูดซับน้ำเท่าไร|In question 1, the first two ways show it clearly. Timing how long a thing takes to dry does not directly show how much water it took up.", "absorb"],
    ["35", "ผ้าปูโต๊ะ|Tablecloth", "ผ้าปูโต๊ะที่ทำจากผ้ามีประโยชน์อย่างไร|Why a cloth tablecloth is useful", "ถ้าน้ำหกจะเกิดอะไรขึ้น|What happens when water spills?",
      ["ดูดซับน้ำที่หกได้ น้ำจึงไม่ไหลเปื้อนไปทั่ว|It soaks up spills, so they do not run everywhere."], "ผ้ามีรูพรุน|Cloth has tiny holes.", "absorb"],
    ["36–37, 40–41", "กิจกรรม 1 ตอนที่ 1 วัสดุ 4 ชนิด|Activity 1 part 1 Four materials", "วางแผนทดลอง แล้วดูระดับน้ำสี|Plan the test, then read the water level", "อะไรเปลี่ยน อะไรต้องเท่ากัน|What changes and what must stay equal?",
      ["มีรูพรุน: ผ้าฝ้าย กระดาษเยื่อ ไม่มีรูพรุน: พลาสติก อะลูมิเนียมฟอยล์|Tiny holes: cotton, tissue. None: plastic, foil.", "ข้อ 1 จัดให้แตกต่าง: ชนิดของวัสดุ|1. Different: the kind of material.", "ข้อ 2 จัดให้เหมือน: ขนาดวัสดุ ปริมาณน้ำสี ขนาดแก้ว เวลาที่จุ่ม|2. Same: size of the pieces, amount of water, size of glass, time in the water.", "ข้อ 3 สังเกตระดับน้ำสีที่เหลือในแก้ว|3. Observe the water left in the glass.", "ข้อ 4–5 น้ำเหลือน้อยที่สุด คือดูดซับได้ดีที่สุด น้ำเท่าเดิม คือไม่ดูดซับ|4–5. Least water left: soaked up the most. Same as before: soaked up none."],
      "ผ้าฝ้ายกับกระดาษเยื่อใครดูดได้มากกว่า ขึ้นอยู่กับความหนา ให้ใช้ผลที่ทดลองได้จริง|Whether cotton or tissue wins depends on how thick they are. Use your own result.", "absorb"],
    ["38–39, 42–43", "กิจกรรม 1 ตอนที่ 2 กล่องนม|Activity 1 part 2 Milk carton", "หยดน้ำสีบนกล่องนมและวัสดุแต่ละชั้น|Drip coloured water on a carton and its layers", "ลอกกล่องออกเป็นชั้น ๆ|Peel the carton into layers.",
      ["กล่องนมไม่ดูดซับน้ำสี ทั้งด้านนอกและด้านใน|The carton does not soak up water, outside or inside.", "ชั้นกระดาษดูดซับน้ำ ชั้นพลาสติกและอะลูมิเนียมไม่ดูดซับน้ำ|The paper layer does. The plastic and aluminium layers do not.", "สรุป: ดูดซับ → ไม่ดูดซับ → ดูดซับน้ำ → วัตถุ → สมบัติ|Summary: soaks up → does not soak up → soak up water → object → property"],
      "ชั้นพลาสติกปิดกระดาษไว้ น้ำจึงไปไม่ถึงกระดาษ|The plastic covers the paper, so water cannot reach it.", "absorb"],
    ["44–48", "กิจกรรม 2 กระดาษกับกาว|Activity 2 Paper and glue", "กระดาษก่อนและหลังผสมกาว|Paper before and after glue", "ลองฉีกและหยดน้ำดู|Try tearing it and dripping water on it.",
      ["ก่อน: ฉีกได้ง่าย ดูดซับน้ำ|Before: easy to tear, soaks up water.", "หลัง: ฉีกได้ยาก ไม่ดูดซับน้ำ (เมื่อกาวแห้งและเคลือบทั่ว)|After: hard to tear, does not soak up water (when dry glue covers it).", "กาวทำให้วัสดุอื่นเชื่อมติดกัน|Glue makes other materials stick together.", "ข้อ 3 ผสมกัน → แตกต่าง → วัสดุ|3. mixed → different → material"],
      "ถ้าทากาวไม่ทั่ว น้ำอาจยังซึมได้ ให้บันทึกตามที่เห็นจริง|If the glue does not cover everything, water may still get in. Write what you really saw.", "mix"],
    ["49", "จักรยานทำจากอะไร|What is a bicycle made of?", "บอกวัสดุของแต่ละส่วน|Name the material of each part", "ส่วนใดต้องแข็ง ส่วนใดต้องยืดหยุ่น|Which part must be hard, and which springy?",
      ["ยางรถ: ยาง มือจับ: ยางหรือพลาสติก|Tyres: rubber. Handle: rubber or plastic.", "ซี่ล้อ: โลหะ ตัวรถ: โลหะ|Spokes: metal. Frame: metal.", "ข้อ 2 ได้อีก โดยใช้ซ้ำ หรือดัดแปลงเป็นของใหม่|2. Yes: use them again or change them into something new."],
      "ตัวรถต้องแข็งแรง ล้อต้องยืดหยุ่น|The frame must be strong and the tyres springy.", "choose"],
    ["50–53", "กิจกรรม 3.1 เลือกวัสดุ|Activity 3.1 Choosing materials", "สมบัติของวัสดุ 8 ชนิด และ 5 สถานการณ์|Properties of 8 materials and 5 situations", "ถามตัวเองว่างานนี้ต้องการสมบัติใด|Ask yourself which properties the job needs.",
      ["1 กล่องดินสอ: พลาสติกแข็งหรือโลหะ เพราะแข็ง ไม่ดูดซับน้ำ|1. Pencil box: hard plastic or metal. Hard, does not soak up water.", "2 ประตูมองผ่านได้: กระจก เพราะแข็งและใส|2. See-through door: glass. Hard and clear.", "3 ชุดกันเปื้อน: พลาสติก เพราะไม่ดูดซับน้ำ หรือผ้า เพราะนุ่ม|3. Apron: plastic, does not soak up water, or cloth, soft.", "4 ถุงมือล้างห้องน้ำ: ยาง เพราะไม่ดูดซับน้ำและยืดได้|4. Bathroom gloves: rubber. Does not soak up water, and stretches.", "5 กระปุกรูปรถ: กระดาษผสมกาว เพราะปั้นได้ แห้งแล้วแข็ง|5. Car money box: paper and glue. Can be shaped, and dries hard."],
      "ตอบต่างได้ ถ้าเหตุผลเรื่องสมบัติถูกต้อง|Other answers are fine if the reason about properties is right.", "choose"],
    ["54–57", "กิจกรรม 3.2 ของใช้แล้ว|Activity 3.2 Used things", "สำรวจของใช้แล้ว และประดิษฐ์ของใหม่|Look for used things and make something new", "เลือกของที่สะอาดและยังแข็งแรง|Choose things that are clean and still strong.",
      ["ตัวอย่าง: ขวดพลาสติก แข็ง ไม่ดูดซับน้ำ ทำกระถางหรือที่ใส่ดินสอ|Example: a plastic bottle is hard and keeps water in. Make a plant pot or pencil holder.", "ทำได้โดยใช้ซ้ำ หรือดัดแปลงเป็นของเล่นของใช้|Use it again as it is, or change it into a toy or something useful.", "ประโยชน์: ลดขยะ ประหยัด ใช้วัสดุคุ้มค่า|Good because: less waste, money saved, full use of the material."],
      "ใช้สมบัติเดิมของวัสดุให้เป็นประโยชน์|Make use of the properties the material already has.", "reuse"],
    ["59–61", "แบบฝึกหัดท้ายบท หน่วย 2|End-of-chapter exercise, unit 2", "รองเท้ากันน้ำ กระทง ผ้าอ้อม ปูนปลาสเตอร์ ขวดนม|Waterproof shoes, krathong, nappy, plaster, milk bottle", "ดูดซับน้ำไหม ย่อยสลายได้ไหม|Does it soak up water? Does it rot away?",
      ["ข้อ 1 ยางหรือพลาสติก เพราะไม่ดูดซับน้ำ|1. Rubber or plastic, because they do not soak up water.", "ข้อ 2 ต้นกล้วย: เลือก ลอยน้ำและย่อยสลายได้|2. Banana trunk: yes, it floats and rots away.", "ข้อ 2 โฟม พลาสติก: ไม่เลือก ย่อยสลายช้า กระดาษ: ไม่เลือก ดูดซับน้ำแล้วเปื่อย|2. Foam, plastic: no, very slow to break down. Paper: no, it soaks up water and falls apart.", "ข้อ 3 วัสดุ C เพราะนุ่มและดูดซับน้ำได้ดี|3. Material C, soft and soaks up water well.", "ข้อ 4 เปลี่ยนแปลง จากผงเป็นของแข็ง|4. It changes, from powder to a hard solid.", "ข้อ 5 ได้ เช่น ล้างแล้วทำกระถางหรือที่ใส่ดินสอ|5. Yes: wash it and make a plant pot or pencil holder."],
      "ข้อ 2 คิดทั้งการลอยน้ำและผลต่อแม่น้ำ|In question 2, think about floating and about the river.", "choose"],
    ["62–65", "แบบทดสอบท้ายเล่ม 15 ข้อ|Test at the end of the book, 15 questions", "ทำเองก่อน แล้วค่อยเปิดเฉลย|Try it yourself before you open the answers", "ข้อที่มี (*) ยากกว่า อ่านช้า ๆ|Questions marked (*) are harder. Read slowly.",
      ["1 ค    2 ก    3 ค    4 ข    5 ค", "6 ค    7 ข    8 ข    9 ก    10 ก", "11 ก    12 ข    13 ค    14 ค    15 ก", "ข้อ 2 จุดเล็ก ๆ บนเปลือก แว่นขยายช่วยให้เห็นชัด|2. A lens shows the tiny dots on the peel.", "ข้อ 5 2 ขา 4 ขา และไม่มีขา|5. Two legs, four legs and no legs.", "ข้อ 10 น้ำเหลือน้อยที่สุด คือดูดซับมากที่สุด|10. Least water left means it soaked up the most.", "ข้อ 14 ถุงใช้แล้วและหมึกพิมพ์ไม่ปลอดภัยกับอาหาร|14. Used bags and printing ink are not safe with food."],
      "เฉลยนี้แอปคิดเอง ไม่ใช่เฉลยของ สสวท. ถ้าไม่ตรงกับครู ให้ถามครู|This key was worked out for the app and is not the official IPST key. If your teacher disagrees, ask your teacher.", "choose"],
  ].map(([page, title, about, hint, answers, why, station]) => ({ key: `b1p${page}`, page, title: t(title), about: t(about), hint: t(hint), answers: answers.map(t), why: t(why), station }));

  SP.addBook({
    no: 1, term: 1, ready: true,
    name: t("เล่ม 1 (เทอม 1)|Book 1 (term 1)"),
    units: { 1: t("หน่วยที่ 1 การเรียนรู้สิ่งต่าง ๆ รอบตัว|Unit 1 Learning about things around us"), 2: t("หน่วยที่ 2 วัสดุและการใช้ประโยชน์|Unit 2 Materials and how we use them") },
    video: (n) => `https://proj14.ipst.ac.th/p2/p2-sci-book1/sci-p2b1-${String(n).padStart(3, "0")}/`,
    stations: SP.prepare([...SP.unit1, ...SP.unit2]),
    workbook,
  });
})();
