/**
 * questions.js
 * ฐานข้อมูลข้อสอบใบขับขี่ญี่ปุ่น
 * categories: "signs" | "safety" | "full"
 */

const QUESTIONS = {

  // ════════════════════════════════════════
  // ป้ายจราจร (道路標識)
  // ════════════════════════════════════════
  signs: [
    {
      id: "s01",
      question: { th: "ป้ายวงกลมสีแดงขอบขาว หมายถึงอะไร?", en: "What does a red circle with white border sign mean?", ja: "赤い円に白い縁の標識はどんな意味ですか？" },
      choices: {
        th: ["บังคับให้ทำ", "ห้ามผ่าน / หยุด", "เส้นทางพิเศษ", "เขตก่อสร้าง"],
        en: ["Mandatory action", "Prohibition / Stop", "Special route", "Construction zone"],
        ja: ["義務", "禁止・規制", "特別ルート", "工事区間"]
      },
      answer: 1,
      explanation: { th: "ป้ายวงกลมสีแดงในญี่ปุ่นเป็นป้าย 'ห้าม' (禁止) เช่น ห้ามเข้า ห้ามแซง ฯลฯ", en: "Red circle signs in Japan indicate prohibition, such as no entry or no passing.", ja: "赤い円の標識は規制標識で、進入禁止や追い越し禁止などを意味します。" }
    },
    {
      id: "s02",
      question: { th: "ป้ายสามเหลี่ยมสีเหลืองหมายถึงอะไร?", en: "What does a yellow triangle sign indicate?", ja: "黄色い三角形の標識は何を意味しますか？" },
      choices: {
        th: ["บังคับ", "ห้าม", "เตือน", "แนะนำ"],
        en: ["Mandatory", "Prohibition", "Warning", "Advisory"],
        ja: ["義務", "禁止", "警告", "案内"]
      },
      answer: 2,
      explanation: { th: "ป้ายสามเหลี่ยมสีเหลืองเป็นป้ายเตือน (警戒標識) เตือนให้ระวังอันตรายข้างหน้า", en: "Yellow triangle signs are warning signs (警戒標識) alerting drivers to potential hazards ahead.", ja: "黄色い三角形は警戒標識で、前方の危険を知らせます。" }
    },
    {
      id: "s03",
      question: { th: "ป้าย '一時停止' หมายความว่าอะไร?", en: "What does '一時停止' sign mean?", ja: "「一時停止」標識の意味は何ですか？" },
      choices: {
        th: ["ลดความเร็ว", "หยุดชั่วคราว", "ห้ามจอด", "เลี้ยวได้"],
        en: ["Slow down", "Temporary stop", "No parking", "Turn allowed"],
        ja: ["速度を落とす", "一時停止", "駐車禁止", "曲がれる"]
      },
      answer: 1,
      explanation: { th: "一時停止 หมายถึงต้องหยุดรถสนิทก่อนเส้นหยุด แล้วมองซ้ายขวาก่อนขับต่อ", en: "一時停止 means you must come to a complete stop before the stop line, then check both sides before proceeding.", ja: "一時停止標識は停止線の手前で完全に停車し、安全確認後に発進することを義務付けています。" }
    },
    {
      id: "s04",
      question: { th: "ป้ายเส้นเหลืองกลางถนนแบบต่อเนื่อง หมายความว่าอะไร?", en: "What does a continuous yellow center line mean?", ja: "黄色い実線の中央線の意味は？" },
      choices: {
        th: ["แซงได้", "ห้ามแซง", "เลนสำหรับรถหนัก", "ช่องทางพิเศษ"],
        en: ["Passing allowed", "No passing", "Heavy vehicle lane", "Special lane"],
        ja: ["追い越し可能", "追い越し禁止", "大型車専用", "特別レーン"]
      },
      answer: 1,
      explanation: { th: "เส้นเหลืองต่อเนื่องกลางถนน ห้ามข้ามไปแซงรถคันหน้าโดยเด็ดขาด", en: "A solid yellow center line means absolutely no overtaking by crossing the line.", ja: "黄色い実線は追い越しのための中央線はみ出し禁止を意味します。" }
    },
    {
      id: "s05",
      question: { th: "ป้ายวงกลมสีน้ำเงินพร้อมลูกศรชี้ขึ้น หมายความว่าอะไร?", en: "A blue circle with upward arrow means?", ja: "青い円に上向き矢印の標識の意味は？" },
      choices: {
        th: ["ห้ามเลี้ยว", "ต้องตรงไปเท่านั้น", "ทางเบี่ยง", "เลนด่วน"],
        en: ["No turning", "Go straight only", "Detour", "Fast lane"],
        ja: ["曲がれない", "直進のみ", "迂回路", "追い越し車線"]
      },
      answer: 1,
      explanation: { th: "ป้ายวงกลมน้ำเงินคือป้ายบังคับ (指定方向外進行禁止) ต้องตรงไปเท่านั้น ห้ามเลี้ยว", en: "Blue circle signs are mandatory signs. Upward arrow means go straight only — no turning allowed.", ja: "青い指示標識で、直進のみ通行可能であることを示します。" }
    },
    {
      id: "s06",
      question: { th: "ป้าย '徐行' ในญี่ปุ่นกำหนดความเร็วสูงสุดไว้เท่าใด?", en: "What speed does '徐行' sign require in Japan?", ja: "「徐行」標識では最高速度は何km/hですか？" },
      choices: {
        th: ["30 กม./ชม.", "20 กม./ชม.", "10 กม./ชม. หรือน้อยกว่า", "ไม่มีกำหนด"],
        en: ["30 km/h", "20 km/h", "10 km/h or less", "No specified limit"],
        ja: ["30km/h", "20km/h", "10km/h以下", "制限なし"]
      },
      answer: 2,
      explanation: { th: "徐行 หมายถึงต้องขับช้าพอที่จะหยุดรถได้ทันที โดยทั่วไปคือ 10 กม./ชม. หรือช้ากว่า", en: "徐行 means you must drive slowly enough to stop immediately — generally 10 km/h or less.", ja: "徐行とは、すぐに停止できる速度（おおむね10km/h以下）で走行することを意味します。" }
    },
    {
      id: "s07",
      question: { th: "ป้ายสีน้ำเงินรูปตัว P หมายความว่าอะไร?", en: "What does a blue 'P' sign mean?", ja: "青いPの標識の意味は？" },
      choices: {
        th: ["ห้ามจอด", "จอดได้", "พื้นที่ชำระเงิน", "จอดฉุกเฉิน"],
        en: ["No parking", "Parking allowed", "Pay area", "Emergency stop"],
        ja: ["駐車禁止", "駐車可能", "有料区域", "緊急停車"]
      },
      answer: 1,
      explanation: { th: "ป้าย P สีน้ำเงินหมายถึงบริเวณที่อนุญาตให้จอดรถได้ (駐車可)", en: "Blue P sign indicates a designated parking area where parking is permitted.", ja: "青いP標識は駐車可能な場所を示す指示標識です。" }
    },
    {
      id: "s08",
      question: { th: "ไฟเหลืองที่สัญญาณไฟจราจรหมายถึงอะไร?", en: "What does a yellow traffic light mean?", ja: "黄色信号の意味は？" },
      choices: {
        th: ["รีบผ่านแยก", "หยุดถ้าหยุดได้อย่างปลอดภัย", "เร่งความเร็ว", "จอดรถ 3 วินาที"],
        en: ["Rush through intersection", "Stop if you can safely", "Accelerate", "Stop for 3 seconds"],
        ja: ["急いで交差点を通過", "安全に停止できれば停まる", "加速する", "3秒停車"]
      },
      answer: 1,
      explanation: { th: "ไฟเหลืองหมายถึงให้หยุดถ้าหยุดได้อย่างปลอดภัย ไม่ใช่สัญญาณให้รีบเร่ง", en: "Yellow light means stop if you can safely do so — it is not a signal to accelerate or rush.", ja: "黄色信号は安全に停止できる場合は停止することを意味します。急いで通過するのではありません。" }
    },
    {
      id: "s09",
      question: { th: "ป้าย 'STOP' สีแดงในญี่ปุ่นมีรูปร่างอย่างไร?", en: "What shape is the red 'STOP' sign in Japan?", ja: "日本の赤い「止まれ」標識の形は？" },
      choices: {
        th: ["วงกลม", "สามเหลี่ยม", "แปดเหลี่ยม (Octagon)", "สี่เหลี่ยม"],
        en: ["Circle", "Triangle", "Octagon", "Square"],
        ja: ["円", "三角形", "八角形", "四角形"]
      },
      answer: 2,
      explanation: { th: "ป้ายหยุดในญี่ปุ่น (止まれ) มีรูปแปดเหลี่ยมสีแดงเหมือนกับหลายประเทศทั่วโลก", en: "Japan's STOP sign (止まれ) has an octagonal shape in red, similar to international standards.", ja: "日本の「止まれ」標識は赤い八角形で、国際基準に沿った形状です。" }
    },
    {
      id: "s10",
      question: { th: "ป้ายสีขาวมีตัวเลขในวงกลมสีแดง หมายความว่าอะไร?", en: "A white sign with numbers in a red circle means?", ja: "赤い円の中に数字がある白い標識の意味は？" },
      choices: {
        th: ["ความเร็วขั้นต่ำ", "ความเร็วสูงสุด", "ระยะทาง", "น้ำหนักบรรทุก"],
        en: ["Minimum speed", "Maximum speed limit", "Distance", "Weight limit"],
        ja: ["最低速度", "最高速度制限", "距離", "重量制限"]
      },
      answer: 1,
      explanation: { th: "ตัวเลขในวงกลมสีแดงบนป้ายสีขาว คือป้ายจำกัดความเร็วสูงสุด เช่น 50 หมายถึงห้ามเกิน 50 กม./ชม.", en: "Numbers in a red circle indicate the maximum speed limit. E.g., 50 means do not exceed 50 km/h.", ja: "赤い円の中の数字は最高速度制限を示します。例えば50は50km/h以下を意味します。" }
    },
  ],

  // ════════════════════════════════════════
  // ความปลอดภัย (安全運転)
  // ════════════════════════════════════════
  safety: [
    {
      id: "sf01",
      question: { th: "ขณะขับรถในญี่ปุ่น ต้องขับชิดซ้ายหรือขวา?", en: "In Japan, do you drive on the left or right side?", ja: "日本では左側通行ですか、右側通行ですか？" },
      choices: {
        th: ["ชิดขวา", "ชิดซ้าย", "กลางถนน", "ขึ้นอยู่กับสภาพถนน"],
        en: ["Right side", "Left side", "Center", "Depends on road"],
        ja: ["右側通行", "左側通行", "中央", "状況による"]
      },
      answer: 1,
      explanation: { th: "ญี่ปุ่นขับชิดซ้าย (左側通行) ผู้ขับขี่นั่งด้านขวา ต่างจากหลายประเทศในยุโรปและอเมริกา", en: "Japan drives on the left side (左側通行). The driver sits on the right side of the vehicle.", ja: "日本は左側通行です。運転席は右側にあります。" }
    },
    {
      id: "sf02",
      question: { th: "ความเร็วสูงสุดบนทางด่วน (高速道路) ในญี่ปุ่นคือเท่าใด?", en: "What is the maximum speed on Japanese expressways?", ja: "日本の高速道路の最高速度は何km/hですか？" },
      choices: {
        th: ["80 กม./ชม.", "100 กม./ชม.", "120 กม./ชม.", "150 กม./ชม."],
        en: ["80 km/h", "100 km/h", "120 km/h", "150 km/h"],
        ja: ["80km/h", "100km/h", "120km/h", "150km/h"]
      },
      answer: 1,
      explanation: { th: "ความเร็วสูงสุดบนทางด่วนทั่วไปคือ 100 กม./ชม. (บางเส้นทาง 120 กม./ชม.) และขั้นต่ำคือ 50 กม./ชม.", en: "General expressway limit is 100 km/h (some routes 120 km/h), with a minimum of 50 km/h.", ja: "一般的な高速道路は100km/h（一部120km/h）で、最低速度は50km/hです。" }
    },
    {
      id: "sf03",
      question: { th: "ในเขตชุมชนทั่วไป ความเร็วสูงสุดคือเท่าใด?", en: "In general urban areas, what is the speed limit?", ja: "一般の市街地での最高速度は？" },
      choices: {
        th: ["30 กม./ชม.", "40 กม./ชม.", "60 กม./ชม.", "80 กม./ชม."],
        en: ["30 km/h", "40 km/h", "60 km/h", "80 km/h"],
        ja: ["30km/h", "40km/h", "60km/h", "80km/h"]
      },
      answer: 2,
      explanation: { th: "ในเขตชุมชนที่ไม่มีป้ายจำกัดความเร็ว ขีดจำกัดทั่วไปคือ 60 กม./ชม.", en: "In urban areas without specific speed limit signs, the general limit is 60 km/h.", ja: "速度制限標識がない市街地の一般道路では、最高速度は60km/hです。" }
    },
    {
      id: "sf04",
      question: { th: "ก่อนเปลี่ยนเลนควรทำอะไรก่อน?", en: "Before changing lanes, what should you do first?", ja: "車線変更の前にまず何をすべきですか？" },
      choices: {
        th: ["เร่งเครื่อง", "เปิดไฟเลี้ยวและตรวจสอบกระจก", "กดแตร", "ชะลอรถทันที"],
        en: ["Accelerate", "Signal and check mirrors", "Honk", "Brake immediately"],
        ja: ["加速する", "合図を出してミラーを確認", "クラクションを鳴らす", "すぐにブレーキ"]
      },
      answer: 1,
      explanation: { th: "ต้องเปิดไฟเลี้ยว (ล่วงหน้าอย่างน้อย 3 วินาที) ตรวจกระจกและมองจุดบอด ก่อนเปลี่ยนเลน", en: "Signal at least 3 seconds in advance, check mirrors and blind spots before changing lanes.", ja: "車線変更の少なくとも3秒前にウィンカーを出し、ミラーと死角を確認してから変更します。" }
    },
    {
      id: "sf05",
      question: { th: "ระยะห่างจากรถคันหน้าที่ปลอดภัยในขณะขับด้วยความเร็ว 60 กม./ชม. ควรเป็นเท่าใด?", en: "Safe following distance at 60 km/h?", ja: "60km/hで走行時の安全な車間距離は？" },
      choices: {
        th: ["10 เมตร", "30 เมตร", "ความยาวรถ 1 คัน", "ไม่มีกำหนด"],
        en: ["10 meters", "30 meters", "1 car length", "No rule"],
        ja: ["10m", "30m", "車1台分", "規定なし"]
      },
      answer: 1,
      explanation: { th: "ที่ความเร็ว 60 กม./ชม. ควรเว้นระยะห่างอย่างน้อย 30 เมตร หรือใช้หลัก '2 วินาที'", en: "At 60 km/h, maintain at least 30 meters or follow the 2-second rule.", ja: "60km/hでは少なくとも30m、または2秒ルールを守ることが推奨されます。" }
    },
    {
      id: "sf06",
      question: { th: "หากพบคนข้ามถนนที่ทางม้าลาย (横断歩道) ต้องทำอย่างไร?", en: "When pedestrians are at a crosswalk (横断歩道), what must you do?", ja: "横断歩道に歩行者がいる場合は？" },
      choices: {
        th: ["บีบแตรเตือน", "หยุดให้คนข้ามก่อนเสมอ", "ขับผ่านอย่างระวัง", "รอให้รถข้างหน้าผ่านก่อน"],
        en: ["Honk to warn", "Always stop and yield", "Drive carefully past", "Wait for leading car"],
        ja: ["クラクションで警告", "必ず停止して待つ", "注意して通過", "前の車を待つ"]
      },
      answer: 1,
      explanation: { th: "กฎหมายญี่ปุ่นกำหนดชัดเจนว่าต้องหยุดให้คนเดินเท้าข้ามก่อนเสมอ ฝ่าฝืนมีโทษหนัก", en: "Japanese law requires all vehicles to stop and yield to pedestrians at crosswalks — heavy penalties for violations.", ja: "日本の道路交通法では、横断歩道での歩行者優先が義務付けられており、違反は重い罰則があります。" }
    },
    {
      id: "sf07",
      question: { th: "การดื่มแอลกอฮอล์แล้วขับรถในญี่ปุ่น มีโทษสูงสุดเท่าใด?", en: "Maximum penalty for drunk driving in Japan?", ja: "飲酒運転の最高刑罰は？" },
      choices: {
        th: ["ปรับ 5,000 เยน", "จำคุก 5 ปี และปรับ 1 ล้านเยน", "ตักเตือน", "พักใช้ใบขับขี่ 1 เดือน"],
        en: ["Fine 5,000 yen", "5 years imprisonment + 1M yen fine", "Warning", "License suspended 1 month"],
        ja: ["罰金5,000円", "懲役5年・罰金100万円", "警告", "免許停止1ヶ月"]
      },
      answer: 1,
      explanation: { th: "โทษเมาแล้วขับในญี่ปุ่นรุนแรงมาก: จำคุกสูงสุด 5 ปี หรือปรับสูงสุด 1,000,000 เยน และผู้โดยสารที่รู้เห็นก็มีโทษด้วย", en: "Drunk driving in Japan carries severe penalties: up to 5 years imprisonment or 1,000,000 yen fine. Passengers who knowingly ride can also be penalized.", ja: "飲酒運転は5年以下の懲役または100万円以下の罰金。同乗者も処罰対象となります。" }
    },
    {
      id: "sf08",
      question: { th: "ควรเปิดไฟหน้ารถเมื่อใด?", en: "When should headlights be turned on?", ja: "ヘッドライトはいつ点灯すべきですか？" },
      choices: {
        th: ["เฉพาะตอนกลางคืน", "เมื่อทัศนวิสัยต่ำกว่า 200 เมตร รวมถึงฝนตก/หมอก", "เมื่อรถสวนมา", "ไม่จำเป็น"],
        en: ["Nighttime only", "When visibility < 200m, rain, fog included", "When oncoming car", "Not necessary"],
        ja: ["夜間のみ", "視界200m以下・雨・霧を含む", "対向車が来たとき", "不要"]
      },
      answer: 1,
      explanation: { th: "ต้องเปิดไฟหน้าเมื่อทัศนวิสัยต่ำกว่า 200 เมตร เช่น ตอนกลางคืน ฝนตกหนัก หมอกลงจัด หรืออุโมงค์", en: "Headlights required when visibility drops below 200m — nighttime, heavy rain, dense fog, or tunnels.", ja: "視界が200m未満の場合（夜間・大雨・濃霧・トンネル等）はヘッドライトの点灯が義務です。" }
    },
    {
      id: "sf09",
      question: { th: "เมื่อรถฉุกเฉินมีเสียงไซเรน วิ่งผ่านมา ควรทำอย่างไร?", en: "When an emergency vehicle approaches with sirens, what should you do?", ja: "緊急車両がサイレンを鳴らして近づいてきたら？" },
      choices: {
        th: ["เร่งความเร็วหนี", "ชิดซ้ายและหยุดรถให้ทาง", "กดแตรบอกรถข้างหน้า", "ขับต่อเพราะมีสิทธิ์ก่อน"],
        en: ["Speed away", "Pull left and stop to yield", "Honk at cars ahead", "Continue — you have right of way"],
        ja: ["加速して避ける", "左に寄って停止し道を譲る", "前の車にクラクション", "優先権があるので続行"]
      },
      answer: 1,
      explanation: { th: "ต้องชิดซ้ายสุดและหยุดรถ หรือลดความเร็วให้ทางรถฉุกเฉินผ่านก่อน นี่คือกฎหมายในญี่ปุ่น", en: "You must pull to the left and stop — or slow down to yield — to emergency vehicles. This is required by law.", ja: "緊急車両が接近した場合、左側に寄って停止し道を譲ることが法律で義務付けられています。" }
    },
    {
      id: "sf10",
      question: { th: "การใช้โทรศัพท์มือถือขณะขับรถในญี่ปุ่น (ไม่ใช้แฮนด์ฟรี) มีโทษอย่างไร?", en: "Penalty for using a handheld phone while driving in Japan?", ja: "運転中の携帯電話使用（ハンズフリーなし）の罰則は？" },
      choices: {
        th: ["ตักเตือนเท่านั้น", "ปรับ 1,000 เยน", "ปรับสูงสุด 180,000 เยน และตัดคะแนน 6 แต้ม", "ไม่มีโทษถ้าหยุดที่ไฟแดง"],
        en: ["Warning only", "1,000 yen fine", "Up to 180,000 yen + 6 penalty points", "No penalty at red light"],
        ja: ["警告のみ", "罰金1,000円", "最高18万円・違反点数6点", "赤信号停車中はOK"]
      },
      answer: 2,
      explanation: { th: "ญี่ปุ่นมีกฎหมายเข้มงวดมาก โทษสูงสุด 180,000 เยน ตัดคะแนน 6 แต้ม และถ้าเกิดอุบัติเหตุเพิ่มอีก", en: "Japan's strict phone law: up to 180,000 yen and 6 demerit points. Additional penalties if an accident occurs.", ja: "日本では運転中の携帯電話使用は厳しく規制されており、最高18万円の罰金と6点の減点があります。" }
    },
  ],
};

// ════════════════════════════════════════
// สร้างชุดข้อสอบ "สอบจริง" 50 ข้อ
// รวมจากทุก category + เพิ่มเติม
// ════════════════════════════════════════
const EXTRA_QUESTIONS = [
  {
    id: "e01",
    question: { th: "ในญี่ปุ่น อายุขั้นต่ำสำหรับใบขับขี่รถยนต์ธรรมดาคือกี่ปี?", en: "Minimum age for a standard car license in Japan?", ja: "普通自動車免許の最低年齢は？" },
    choices: { th: ["16 ปี", "18 ปี", "20 ปี", "21 ปี"], en: ["16", "18", "20", "21"], ja: ["16歳", "18歳", "20歳", "21歳"] },
    answer: 1,
    explanation: { th: "อายุขั้นต่ำสำหรับใบขับขี่รถยนต์ (普通免許) ในญี่ปุ่นคือ 18 ปี", en: "Minimum age for a regular car license (普通免許) in Japan is 18 years old.", ja: "普通免許の取得最低年齢は18歳です。" }
  },
  {
    id: "e02",
    question: { th: "สัญลักษณ์ใบไม้สีเขียว (若葉マーク) บนรถยนต์ หมายความว่าอะไร?", en: "Green leaf symbol (若葉マーク) on a car means?", ja: "車の若葉マークの意味は？" },
    choices: {
      th: ["รถที่เป็นมิตรกับสิ่งแวดล้อม", "ผู้ขับขี่มือใหม่ (อายุใบขับขี่ไม่ถึง 1 ปี)", "รถพลังงานไฟฟ้า", "รถส่งของ"],
      en: ["Eco-friendly car", "New driver (< 1 year license)", "Electric vehicle", "Delivery vehicle"],
      ja: ["環境に優しい車", "初心者マーク（免許取得1年未満）", "電気自動車", "配送車"]
    },
    answer: 1,
    explanation: { th: "若葉マーク (โชชินชะมาร์ก) ต้องติดบนรถทั้งหน้าและหลังเมื่อผู้ขับขี่ถือใบขับขี่ไม่ถึง 1 ปี", en: "若葉マーク must be displayed front and rear by drivers who have held a license for less than 1 year.", ja: "免許取得から1年未満の運転者は、車の前後に若葉マーク（初心者マーク）を表示する義務があります。" }
  },
  {
    id: "e03",
    question: { th: "สัญลักษณ์ใบไม้สีส้มและเหลือง (もみじマーク) หมายความว่าอะไร?", en: "Orange/yellow leaf mark (もみじマーク) means?", ja: "もみじマーク（高齢者マーク）の意味は？" },
    choices: {
      th: ["รถท่องเที่ยว", "ผู้ขับขี่สูงอายุ (70 ปีขึ้นไป)", "รถขนส่งพิเศษ", "รถฝึกหัดขับ"],
      en: ["Tourist car", "Elderly driver (70+)", "Special transport", "Learner car"],
      ja: ["観光車両", "高齢運転者（70歳以上）", "特殊輸送", "教習車"]
    },
    answer: 1,
    explanation: { th: "もみじマーク (โคเรฉะมาร์ก) แนะนำให้ผู้ขับขี่อายุ 70 ปีขึ้นไปติดบนรถ เพื่อให้รถอื่นระมัดระวัง", en: "もみじマーク is recommended for drivers 70+ to alert others to be more careful.", ja: "70歳以上の高齢運転者には、もみじマーク（高齢者マーク）の表示が推奨されています。" }
  },
  {
    id: "e04",
    question: { th: "กฎหมายบังคับให้ผู้โดยสารทุกคนในรถต้องคาดเข็มขัดนิรภัยหรือไม่?", en: "Are all passengers required to wear seatbelts in Japan?", ja: "全乗客のシートベルト着用は義務ですか？" },
    choices: {
      th: ["เฉพาะคนขับเท่านั้น", "คนขับและผู้โดยสารด้านหน้า", "ทุกคนในรถทุกที่นั่ง", "เฉพาะทางด่วน"],
      en: ["Driver only", "Driver and front passenger", "Everyone in all seats", "Expressways only"],
      ja: ["運転者のみ", "運転者と助手席", "全員すべての座席", "高速道路のみ"]
    },
    answer: 2,
    explanation: { th: "กฎหมายญี่ปุ่นบังคับให้ผู้โดยสารทุกที่นั่งต้องคาดเข็มขัดนิรภัย ทั้งในเมืองและทางด่วน", en: "Japanese law requires all passengers in all seats to wear seatbelts at all times, in city and on expressways.", ja: "日本の道路交通法では、一般道路・高速道路を問わず全席でのシートベルト着用が義務付けられています。" }
  },
  {
    id: "e05",
    question: { th: "รถยนต์สามารถหยุดจอดในเขต 'ห้ามจอด' ชั่วคราวเพื่อรับส่งผู้โดยสารได้หรือไม่?", en: "Can you briefly stop in a 'no parking' zone to drop off passengers?", ja: "駐車禁止区域での一時停車（乗降のため）は可能ですか？" },
    choices: {
      th: ["ได้ ถ้าไม่เกิน 5 นาที", "ได้ ถ้าเป็นการรับส่งเท่านั้น", "ไม่ได้เลย", "ขึ้นอยู่กับเวลา"],
      en: ["Yes, if under 5 minutes", "Yes, for pick-up/drop-off only", "Not at all", "Depends on time"],
      ja: ["5分以内ならOK", "乗降のみなら可能", "完全に不可", "時間による"]
    },
    answer: 1,
    explanation: { th: "เขต 'ห้ามจอด' (駐車禁止) ยังอนุญาตให้หยุดชั่วคราวเพื่อรับส่งผู้โดยสารได้ แต่เขต 'ห้ามหยุด' (停車禁止) ห้ามทั้งหมด", en: "No parking (駐車禁止) still allows brief stops for passengers. No stopping (停車禁止) prohibits all stops.", ja: "駐車禁止では乗降のための一時停車は可能ですが、停車禁止区域では一切の停車が禁止されています。" }
  },
  {
    id: "e06",
    question: { th: "เมื่อขับรถผ่านทางรถไฟ (踏切) ต้องทำอย่างไร?", en: "What must you do at a railway crossing (踏切)?", ja: "踏切での正しい行動は？" },
    choices: {
      th: ["ขับผ่านได้เลยถ้าไม่มีรถไฟ", "หยุดก่อนเส้น มองซ้ายขวา แล้วจึงผ่าน", "ลดความเร็วแล้วผ่าน", "รอให้ไฟเขียวก่อน"],
      en: ["Pass if no train visible", "Stop, look both ways, then cross", "Slow down and pass", "Wait for green light"],
      ja: ["列車が見えなければ通過", "一時停止し左右確認後に通過", "徐行して通過", "青信号まで待つ"]
    },
    answer: 1,
    explanation: { th: "บังคับหยุดก่อนเส้นหยุดทุกครั้ง มองซ้ายขวาตรวจสอบรถไฟ และห้ามหยุดบนทางรถไฟ", en: "Always stop before the line, look both ways for trains, then cross without stopping on the tracks.", ja: "踏切では必ず一時停止し、左右の安全を確認してから通過します。踏切上で停車してはいけません。" }
  },
  {
    id: "e07",
    question: { th: "ห้ามใช้ไฟไฮบีม (遠目) เมื่ออยู่ใกล้รถคันหน้าหรือรถสวนมาในระยะเท่าใด?", en: "Switch to low beam when within what distance of another vehicle?", ja: "対向車や前走車がいる場合、何m以内で減光すべきですか？" },
    choices: {
      th: ["50 เมตร", "100 เมตร", "200 เมตร", "500 เมตร"],
      en: ["50m", "100m", "200m", "500m"],
      ja: ["50m", "100m", "200m", "500m"]
    },
    answer: 2,
    explanation: { th: "ต้องสลับเป็นไฟต่ำเมื่ออยู่ในระยะ 200 เมตรจากรถคันหน้า หรือรถที่วิ่งสวนทางมา", en: "Switch to low beam headlights within 200 meters of vehicles ahead or oncoming traffic.", ja: "前走車や対向車が200m以内にいる場合は、ヘッドライトを減光（ロービーム）にする必要があります。" }
  },
  {
    id: "e08",
    question: { th: "สัญญาณมือของตำรวจจราจร มีผลบังคับใช้สูงกว่าสัญญาณไฟจราจรหรือไม่?", en: "Do police hand signals override traffic lights?", ja: "警察官の手信号は信号機より優先されますか？" },
    choices: {
      th: ["ไม่ ไฟจราจรสำคัญกว่า", "ใช่ สัญญาณมือตำรวจมีผลสูงสุด", "เท่ากัน", "ขึ้นอยู่กับสถานการณ์"],
      en: ["No, traffic lights prevail", "Yes, police signals are highest priority", "Equal", "Situational"],
      ja: ["いいえ、信号機が優先", "はい、警察官の手信号が最優先", "同等", "状況による"]
    },
    answer: 1,
    explanation: { th: "สัญญาณมือของตำรวจจราจรมีผลบังคับสูงสุด เหนือกว่าสัญญาณไฟจราจรใดๆ", en: "Police officer hand signals have the highest authority — they override all traffic lights.", ja: "警察官の手信号・誘導は、信号機よりも優先されます。" }
  },
  {
    id: "e09",
    question: { th: "เมื่อเกิดอุบัติเหตุต้องโทรหาเบอร์ใดก่อน?", en: "Which number to call first in a traffic accident in Japan?", ja: "交通事故が起きたら最初にどこに電話しますか？" },
    choices: {
      th: ["119 (รถพยาบาล)", "110 (ตำรวจ)", "ทั้ง 110 และ 119 ตามความจำเป็น", "118 (หน่วยยามชายฝั่ง)"],
      en: ["119 (ambulance)", "110 (police)", "Both 110 & 119 as needed", "118 (coast guard)"],
      ja: ["119（救急）", "110（警察）", "必要に応じて110・119の両方", "118（海上保安庁）"]
    },
    answer: 2,
    explanation: { th: "ในกรณีอุบัติเหตุ ต้องโทรทั้ง 110 (ตำรวจ) และ 119 (รถพยาบาล) ตามความจำเป็น และต้องไม่ทิ้งที่เกิดเหตุ", en: "In an accident, call both 110 (police) and 119 (ambulance) as needed. Never flee the scene.", ja: "交通事故では状況に応じて110番（警察）と119番（救急）の両方に通報し、現場を離れてはいけません。" }
  },
  {
    id: "e10",
    question: { th: "ในญี่ปุ่น ใบขับขี่ต้องต่ออายุทุกกี่ปี?", en: "How often must you renew a Japanese driver's license?", ja: "日本の運転免許の更新は何年ごとですか？" },
    choices: {
      th: ["ทุก 2 ปี", "ทุก 3 ปี", "ทุก 5 ปี (ทั่วไป)", "ไม่ต้องต่ออายุ"],
      en: ["Every 2 years", "Every 3 years", "Every 5 years (general)", "No renewal needed"],
      ja: ["2年ごと", "3年ごと", "5年ごと（一般）", "更新不要"]
    },
    answer: 2,
    explanation: { th: "โดยทั่วไปต้องต่ออายุทุก 5 ปี (ผู้มีประวัติดีอาจต้องทุก 5 ปี ผู้ที่มีใบขับขี่สีทองต้องทุก 5 ปีเช่นกัน)", en: "Generally every 5 years; gold license holders with clean records renew every 5 years too.", ja: "一般的には5年ごと（優良運転者のゴールド免許も5年ごと）に更新が必要です。" }
  },
];

// รวม questions สำหรับ full exam
QUESTIONS.full = [
  ...QUESTIONS.signs,
  ...QUESTIONS.safety,
  ...EXTRA_QUESTIONS,
  // เพิ่มข้อสอบพิเศษอีกเพื่อให้ครบ 50
  ...QUESTIONS.signs.map(q => ({ ...q, id: q.id + "_r" })).slice(0, 10),
  ...QUESTIONS.safety.map(q => ({ ...q, id: q.id + "_r" })).slice(0, 10),
  ...EXTRA_QUESTIONS.map(q => ({ ...q, id: q.id + "_r" })),
].slice(0, 50);

// Export
window.QUESTIONS = QUESTIONS;
