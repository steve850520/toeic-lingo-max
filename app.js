/* TOEIC Lingo Max — iOS PWA Core Engine (Zero External Dependencies) */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => document.querySelectorAll(sel);
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_STANDALONE = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const LETTERS = ['A', 'B', 'C', 'D'];

  const ACCENTS = {
    'en-US': { label: '🇺🇸 美音', pre: ['en-US', 'en_US'], pref: ['Ava (Premium)', 'Samantha (Enhanced)', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Samantha', 'Ava', 'Alex', 'David'] },
    'en-GB': { label: '🇬🇧 英音', pre: ['en-GB', 'en_GB'], pref: ['Daniel (Enhanced)', 'Serena (Enhanced)', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Daniel', 'Kate', 'Martha'] },
    'en-AU': { label: '🇦🇺 澳音', pre: ['en-AU', 'en_AU'], pref: ['Karen (Enhanced)', 'Lee (Enhanced)', 'Microsoft Natasha', 'Karen', 'Lee', 'Matilda'] },
    'en-CA': { label: '🇨🇦 加音', pre: ['en-CA', 'en_CA'], pref: ['Tessa', 'Clara', 'Liam', 'Samantha'] },
    'mixed': { label: '🌍 四國混音', pre: [], pref: [] }
  };
  const REAL_ACCENTS = ['en-US', 'en-GB', 'en-AU', 'en-CA'];
  const MALE_HINTS = ['david', 'mark', 'george', 'daniel', 'alex', 'tom', 'oliver', 'arthur', 'aaron', 'ryan', 'liam', 'james', 'lee', 'guy', 'christopher', 'male'];
  const FEMALE_HINTS = ['samantha', 'ava', 'serena', 'karen', 'kate', 'martha', 'matilda', 'aria', 'jenny', 'zira', 'sonia', 'natasha', 'clara', 'victoria', 'susan', 'female'];
  const BANNED_VOICES = ['albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'compact', 'eddy', 'espeak', 'flo', 'fred', 'good news', 'grandma', 'grandpa', 'jester', 'junior', 'kathy', 'organ', 'ralph', 'reed', 'rocko', 'sandy', 'shelley', 'superstar', 'trinoids', 'whisper', 'wobble', 'zarvox'];

  const PART_LABELS = {
    '1': 'Part 1 照片描述',
    '2': 'Part 2 應答問題',
    '3': 'Part 3 簡短對話',
    '4': 'Part 4 簡短獨白',
    '5': 'Part 5 句子填空',
    '6': 'Part 6 段落填空',
    '7': 'Part 7 閱讀測驗'
  };

  /* -------------------- Built-in 5,000 Dynamic Zero-Repeat Bank -------------------- */
  const B5K = {
    subj: 'The regional manager|區域經理;Our finance director|財務總監;The marketing team|行銷團隊;The senior engineer|資深工程師;Human resources|人資部門;The operations lead|營運負責人;Our Taipei branch|台北分公司;The procurement officer|採購專員;The executive board|執行董事會;The project coordinator|專案協調員;Our legal department|法務部;The warehouse supervisor|倉庫主管;The IT support desk|資訊服務台;The quality control unit|品管小組;Our overseas distributor|海外經銷商;The logistics partner|物流夥伴;The customer care team|客服團隊;The chief architect|首席架構師;The accounting office|會計辦公室;The product strategist|產品策略師;Our Tokyo headquarters|東京總部;The facilities manager|總務經理;The external auditor|外部稽核員;The sales representative|業務代表;The compliance committee|法遵委員會'.split(';').map((x) => x.split('|')),
    time: 'before Friday afternoon|在週五下午前;during the next quarter|在下一季度;by the end of this month|在本月底前;ahead of the annual summit|在年度峰會前;prior to the product launch|在產品發表會前;following the board review|在董事會審核後;within ten business days|在十個工作天內;starting next Monday morning|從下週一早上起'.split(';').map((x) => x.split('|')),
    gf: [
      ['approve', 'approval', 'approved', 'approvingly', 'the revised travel budget', '修訂差旅預算', '核准', 1],
      ['review', 'reviewer', 'reviewed', 'reviewing', 'the quarterly sales report', '季度銷售報告', '審閱', 1],
      ['confirm', 'confirmation', 'confirmed', 'confirming', 'the hotel reservation list', '飯店預訂清單', '確認', 1],
      ['submit', 'submission', 'submitted', 'submitting', 'the expense reimbursement form', '費用報銷單', '提交', 1],
      ['organize', 'organization', 'organized', 'organizing', 'the client seminar', '客戶研討會', '籌辦', 1],
      ['install', 'installation', 'installed', 'installing', 'the upgraded security software', '資安軟體', '安裝', 2],
      ['inspect', 'inspection', 'inspected', 'inspecting', 'the incoming warehouse shipment', '進場貨物', '檢驗', 2],
      ['negotiate', 'negotiation', 'negotiable', 'negotiating', 'the supplier pricing contract', '供應商合約', '協商', 2],
      ['allocate', 'allocation', 'allocated', 'allocating', 'additional research funding', '額外研發資金', '撥款分配', 2],
      ['streamline', 'streamlining', 'streamlined', 'smoothly', 'the online order workflow', '線上訂單流程', '精簡優化', 2],
      ['finalize', 'finalization', 'finalized', 'finally', 'the international shipping schedule', '國際貨運排程', '敲定', 2],
      ['revise', 'revision', 'revised', 'revising', 'the employee safety handbook', '員工安全手冊', '修訂', 2],
      ['implement', 'implementation', 'implemented', 'implementing', 'the new data privacy policy', '資料隱私政策', '實施', 3],
      ['expedite', 'expedition', 'expedited', 'expeditiously', 'the urgent replacement delivery', '緊急補寄貨物', '加急處理', 3],
      ['reimburse', 'reimbursement', 'reimbursable', 'reimbursing', 'all approved airfare receipts', '核准機票收據', '報銷補償', 3]
    ],
    vs: [
      ['complimentary', ['confidential', 'consecutive', 'defective'], '免費招待的', 'Guests attending {ev} will receive a ______ welcome kit at {loc}.', '參加{evZh}的賓客將在{locZh}獲得免費迎賓禮包。', 1],
      ['mandatory', ['tentative', 'temporary', 'optional'], '強制的', 'Attendance at {ev} is ______ for all staff stationed at {loc}.', '派駐{locZh}的員工皆須強制參加{evZh}。', 1],
      ['eligible', ['capable', 'suitable', 'available'], '符合資格的', 'Employees completing {ev} are ______ for a voucher at {loc}.', '完成{evZh}的員工符合資格在{locZh}領取禮券。', 1],
      ['promptly', ['hardly', 'rarely', 'formerly'], '準時地', 'Please arrive ______ for {ev} scheduled to begin at {loc}.', '請準時抵達在{locZh}開始的{evZh}。', 1],
      ['postponed', ['enclosed', 'exceeded', 'recruited'], '被延期', 'Due to a conflict, {ev} at {loc} has been ______ until next week.', '因行程衝突，{locZh}的{evZh}已延期至下週。', 1],
      ['confidential', ['complimentary', 'preliminary', 'substantial'], '機密的', 'All documents distributed during {ev} at {loc} must remain strictly ______.', '{locZh}{evZh}發放的文件須嚴格保密。', 2],
      ['substantial', ['defective', 'tentative', 'inaccessible'], '大幅的', 'After {ev} at {loc}, our division recorded a ______ increase in orders.', '在{locZh}舉辦{evZh}後，部門訂單大幅成長。', 2],
      ['tentative', ['unanimous', 'consecutive', 'defective'], '暫定的', 'The timetable for {ev} at {loc} is currently ______ and may change.', '{locZh}{evZh}的時間表目前為暫定。', 2],
      ['comply', ['obey', 'follow', 'observe'], '遵守（配 with）', 'Vendors joining {ev} at {loc} must ______ with all fire safety rules.', '參與{locZh}{evZh}的廠商須遵守消防規定。', 2],
      ['accommodate', ['fluctuate', 'hesitate', 'incur'], '容納', 'The renovated hall at {loc} can ______ 300 guests for {ev}.', '{locZh}翻修後的會堂可容納三百位{evZh}賓客。', 2],
      ['incur', ['renew', 'inspect', 'enclose'], '招致費用', 'Late cancellations for {ev} at {loc} will ______ a processing fee.', '逾期取消{locZh}{evZh}將產生手續費。', 3],
      ['feasible', ['unanimous', 'defective', 'temporary'], '可行的', 'Consultants confirmed hosting {ev} at {loc} is financially ______.', '顧問確認在{locZh}舉辦{evZh}財務可行。', 3],
      ['unanimous', ['tentative', 'preliminary', 'defective'], '全體一致的', 'The committee reached a ______ decision to host {ev} at {loc}.', '委員會一致決議於{locZh}舉辦{evZh}。', 3],
      ['outstanding', ['outdated', 'outgoing', 'outspoken'], '傑出的', 'Team leaders were honored at {loc} during {ev} for ______ service.', '主管在{locZh}{evZh}因傑出服務獲表揚。', 2],
      ['shortage', ['warranty', 'revenue', 'receipt'], '短缺', 'A temporary staff ______ forced organizers to adjust {ev} at {loc}.', '暫時人力短缺迫使主辦方調整{locZh}{evZh}。', 2],
      ['warranty', ['shortage', 'itinerary', 'vacancy'], '保固', 'Devices showcased during {ev} at {loc} include a two-year ______.', '{locZh}{evZh}展示裝置皆附兩年保固。', 2],
      ['credentials', ['recipes', 'receipts', 'vacancies'], '憑證', 'Please present digital ______ before entering {ev} at {loc}.', '進入{locZh}{evZh}前請出示數位憑證。', 3],
      ['defective', ['effective', 'consecutive', 'comprehensive'], '有瑕疵的', 'Technicians replaced two ______ projectors prior to {ev} at {loc}.', '技師於{locZh}{evZh}前更換兩台故障投影機。', 2],
      ['comprehensive', ['consecutive', 'defective', 'tentative'], '詳盡的', 'A ______ summary of {ev} at {loc} will be emailed to directors.', '{locZh}{evZh}的詳盡摘要將寄給總監。', 3],
      ['disruption', ['promotion', 'demonstration', 'acquisition'], '中斷', 'Backup generators prevented any power ______ during {ev} at {loc}.', '備用發電機防止{locZh}{evZh}電力中斷。', 3]
    ],
    ev: 'the annual trade summit|年度貿易峰會;the Q4 budget review|第四季預算會;the cybersecurity workshop|資安研討會;the leadership training|領導力培訓;the product demonstration|產品展示會;the regional sales forum|區域業務論壇;the supplier conference|供應商大會;the design exhibition|設計展覽會;the new-hire orientation|新人說明會;the sustainability briefing|永續簡報會'.split(';').map((x) => x.split('|')),
    loc: 'the Taipei Convention Center|台北會議中心;Conference Room B|B 會議室;our downtown headquarters|市中心總部;the East Wing Auditorium|東翼演講廳;the Grand Harbor Hotel|海港大飯店'.split(';').map((x) => x.split('|')),
    p2: [
      ['Where will {ev} be held {day}?', '{dayZh}的{evZh}將在哪裡舉行？', 'At {loc} on the {floor}.', '在{floorZh}的{locZh}。', 'Yes, I printed the agenda.', 'About forty managers attended.', 'Where 問地點，應直接答場所位置。', 1],
      ['Who is coordinating {ev} at {loc} {day}?', '誰正在統籌{dayZh}在{locZh}的{evZh}？', '{subj} is handling all arrangements.', '由{subjZh}負責所有安排。', 'It starts at nine sharp.', 'No, the room is booked.', 'Who 問負責人，應答人名或單位。', 1],
      ['When does {ev} at {loc} begin {day}?', '{dayZh}在{locZh}的{evZh}幾點開始？', 'Right after lunch at 1:30 PM.', '午餐後下午一點半開始。', 'In the main auditorium.', 'Yes, it was informative.', 'When 問時間，應答具體時間點。', 1],
      ['Did {subj} confirm the schedule for {ev} at {loc}?', '{subjZh}確認{locZh}{evZh}的行程了嗎？', 'Yes, an updated email went out ten minutes ago.', '是的，十分鐘前已寄出更新信。', 'In the lobby downtown.', 'About twenty-five copies.', 'Yes/No 問句詢問是否已確認。', 1],
      ['Could you send {subj} the slide deck for {ev} at {loc}?', '你能把{locZh}{evZh}簡報寄給{subjZh}嗎？', 'Sure, I will attach and email it right away.', '沒問題，我立刻附上寄出。', 'The projector is on the {floor}.', 'No, the deck is wood.', '回應請求，答應立刻寄出最自然。', 2],
      ['Why was {ev} moved to {loc} {day}?', '為什麼{dayZh}的{evZh}改到{locZh}？', 'Because registration exceeded room capacity.', '因為報名人數超過原本容納上限。', 'Next Thursday afternoon.', 'Yes, I moved the boxes.', 'Why 問原因，答場地人數超額。', 2],
      ['Hasn’t {subj} submitted the budget for {ev} at {loc} yet?', '{subjZh}還沒交{locZh}{evZh}的預算嗎？', 'They are waiting for one final vendor quote.', '他們還在等最後一家廠商報價。', 'It is on the {floor}.', 'Yes, fifty dollars.', '否定問句的間接回應。', 2],
      ['Should we finalize catering for {ev} at {loc} {day} or wait?', '我們該{dayZh}敲定{locZh}{evZh}外燴，還是再等？', 'Let’s confirm early; the caterer needs 48 hours notice.', '提早確認吧，廠商需提前 48 小時通知。', 'Yes, I ordered lunch.', 'On the {floor}.', 'A or B 選擇問句不可答 Yes/No。', 3],
      ['How long will {ev} at {loc} last {day}?', '{dayZh}{locZh}的{evZh}會持續多久？', 'Roughly two hours, including Q&A.', '大約兩小時含問答。', 'Two kilometers away.', 'Yes, the last session.', 'How long 問持續時間長度。', 2],
      ['Would you mind proofreading the notice for {ev} at {loc} for {subj}?', '介意幫{subjZh}校對{locZh}{evZh}公告嗎？', 'Not at all; forward the draft to my inbox now.', '一點也不介意，現在轉寄給我吧。', 'Yes, on the {floor}.', 'Announced last month.', 'Would you mind 答 Not at all 表樂意。', 3]
    ]
  };
  const DYNAMIC_5000_COUNT = 5000;

  /* -------------------- 7-Unit Full TOEIC Curriculum -------------------- */
  const UNITS = [
    {
      id: 'u1', title: 'Unit 1：Part 1 照片與 Part 2 應答基礎', sub: '實景照片聽力、Wh- 問句與高頻辦公室用語', min: 0, color: '#58CC02', shadow: '#46A302',
      guide: {
        g: [
          ['Part 1 照片描述秘訣', '先看人物動作（is + V-ing）再看物品狀態（has been / is being + Vpp），留意同音陷阱字。'],
          ['Part 2 Wh- 問句', 'Where 問地點、Who 問人、When 問時間，聽到 Yes/No 選項直接刪除。']
        ],
        v: ['agenda', 'approve', 'confirm', 'conference']
      },
      lessons: [
        { id: 'u1-l1', title: 'Part 1 職場照片聽力', part: '1', diff: '400', label: 'Part 1 照片', xp: 35, count: 5 },
        { id: 'u1-l2', title: 'Part 2 基礎應答問題', part: '2', diff: '400', label: 'Part 2 聽力', xp: 35, count: 6 },
        { id: 'u1-l3', title: 'Part 5 核心詞性基礎', part: '5', diff: '400', label: 'Part 5 文法', xp: 40, count: 6 }
      ]
    },
    {
      id: 'u2', title: 'Unit 2：Part 3 商務對話與 Part 5 文法', sub: '男女雙聲道實境對話、採購物流與動詞時態', min: 520, color: '#1CB0F6', shadow: '#1482B8',
      guide: {
        g: [
          ['Part 3 對話搶分策略', '播音前先掃讀 3 題題幹！題目順序通常與對話時間軸一致。'],
          ['be responsible for / comply with', '介系詞固定搭配是 Part 5 必考送分題。']
        ],
        v: ['invoice', 'inventory', 'warranty', 'delivery']
      },
      lessons: [
        { id: 'u2-l1', title: 'Part 3 雙人商務對話', part: '3', diff: '600', label: 'Part 3 對話', xp: 45, count: 6 },
        { id: 'u2-l2', title: 'Part 5 時態與連接詞', part: '5', diff: '600', label: 'Part 5 文法', xp: 40, count: 6 },
        { id: 'u2-l3', title: 'Part 2 進階間接應答', part: '2', diff: '600', label: 'Part 2 聽力', xp: 40, count: 6 }
      ]
    },
    {
      id: 'u3', title: 'Unit 3：Part 4 簡短獨白與 Part 6 段落填空', sub: '機場/會議廣播獨白、商務信件插入句訓練', min: 650, color: '#CE82FF', shadow: '#9333EA',
      guide: {
        g: [
          ['Part 4 獨白關鍵字', '開頭 2 句常考「講者身分 / 目的」，結尾常考「聽眾接下來要做什麼」。'],
          ['Part 6 句子插入題', '抓緊空格前後的代名詞（this / they / for that reason）與轉折詞。']
        ],
        v: ['mandatory', 'confidential', 'feasible', 'schedule']
      },
      lessons: [
        { id: 'u3-l1', title: 'Part 4 公告與簡報獨白', part: '4', diff: '600', label: 'Part 4 獨白', xp: 45, count: 6 },
        { id: 'u3-l2', title: 'Part 6 商務書信克漏字', part: '6', diff: '600', label: 'Part 6 段落', xp: 45, count: 4 },
        { id: 'u3-l3', title: 'Part 5 進階商務字彙', part: '5', diff: '800', label: 'Part 5 字彙', xp: 50, count: 6 }
      ]
    },
    {
      id: 'u4', title: 'Unit 4：Part 7 閱讀測驗與 800+ 金色證書衝刺', sub: '單篇/雙篇商務文件、證據句定位與誘答破解', min: 760, color: '#FF9600', shadow: '#CC7800',
      guide: {
        g: [
          ['Part 7 同義替換定位', '先讀問題關鍵字回原文找證據句；注意 NOT / EXCEPT 與日期條件限制。'],
          ['多篇文章交叉比對', '雙篇/三篇文章至少有一題需要將 A 文日期或品項對照 B 文價格或表格。']
        ],
        v: ['reimburse', 'expedite', 'disruption', 'unanimous']
      },
      lessons: [
        { id: 'u4-l1', title: 'Part 7 商務公告與郵件', part: '7', diff: '600', label: 'Part 7 閱讀', xp: 50, count: 4 },
        { id: 'u4-l2', title: 'Part 7 金色證書證據判讀', part: '7', diff: '800', label: 'Part 7 高階', xp: 60, count: 4 },
        { id: 'u4-l3', title: 'Part 1–7 全題型衝刺', part: 'all', diff: '800', label: '全題型衝刺', xp: 65, count: 8 }
      ]
    }
  ];

  const ROLEPLAY = [
    {
      id: 'rp1', title: '商務會議臨時改期', partner: 'David（產品部經理）', avatar: '👨‍💼', level: 'TOEIC 600–700', desc: '練習禮貌提出會議改期並主動確認新議程。',
      turns: [
        { p: 'Hi! Are we still on for the quarterly budget review at 2:00 PM today?', pZ: '嗨！我們今天下午兩點的季度預算會照常嗎？', ch: [['Actually, could we reschedule it to 4:00 PM? A client call just came up.', '最佳商務回應', '非常道地！reschedule 與 came up 展現專業度。', 100], ['No, I am busy at 2:00 PM. Change to 4:00 PM.', '語氣偏直接', '建議加上 Could we... 會更有職場禮貌。', 75]] },
        { p: '4:00 PM works for me. Should I update the calendar invite?', pZ: '下午四點可以，要我更新行事曆邀請嗎？', ch: [["That would be great, thank you! I'll send out the revised agenda shortly.", '滿分回應', '主動補充 revised agenda（修訂版議程），非常加分！', 100], ['Yes, please tell everyone.', '可再更具體', '加上感謝與議程更新會更完整。', 80]] }
      ]
    },
    {
      id: 'rp2', title: '供應商貨物延遲交涉', partner: 'Claire（物流供應商）', avatar: '👩‍💼', level: 'TOEIC 700–800', desc: '處理海外出貨延誤，要求加急配送（expedite）。',
      turns: [
        { p: 'Hello, this is Claire from Apex Logistics. Your shipment will be delayed by three business days due to port congestion.', pZ: '你好，我是 Apex 物流的 Claire。因港口壅塞，貴公司貨物將延誤三個工作天。', ch: [['Thanks for the prompt update. Is there any way to expedite at least half of the order?', '高分協商回應', '先致謝再提出分段加急（expedite），極具談判專業度！', 100], ['That is terrible! Send it tomorrow.', '語氣過於強硬', '職場溝通宜先確認替代方案或加急可行性。', 70]] },
        { p: 'We can ship fifty units by air freight tomorrow morning at no extra charge.', pZ: '我們可以明天一早免費空運五十組給您。', ch: [['We appreciate your flexibility. Please email me the tracking number once it departs.', '滿分收尾', 'appreciate your flexibility 與 tracking number 是多益高頻職場用語。', 100], ['Okay, thank you.', '略顯簡短', '確認追蹤編號（tracking number）能確保後續追蹤。', 80]] }
      ]
    },
    {
      id: 'rp3', title: '客戶瑕疵商品退換貨', partner: 'Marcus（企業客戶）', avatar: '🧑‍💻', level: 'TOEIC 650–750', desc: '安撫客戶情緒並說明免費補寄與保固流程。',
      turns: [
        { p: 'Two of the projectors we ordered for Friday’s seminar arrived defective.', pZ: '我們為週五研討會訂購的投影機有兩台送來時就有瑕疵。', ch: [['I sincerely apologize for the inconvenience. We will dispatch two replacement units today.', '滿分客服應對', 'sincerely apologize + dispatch replacement units 完美命中多益客服場景！', 100], ['You can return them next week for a refund.', '無法解決急迫需求', '客戶週五就要開研討會，當日補寄才是最佳解。', 72]] },
        { p: 'Will they arrive before Thursday afternoon? We need time to test them.', pZ: '它們會在週四下午前送達嗎？我們需要時間測試。', ch: [['Yes, we are upgrading your order to overnight courier at our expense.', '滿分承諾', 'at our expense（由我方負擔費用）非常道地。', 100], ['I hope so, maybe Thursday.', '缺乏把握', '面對客戶應提供明確配送方式（overnight courier）。', 75]] }
      ]
    },
    {
      id: 'rp4', title: '出差費用報銷確認', partner: 'Hannah（會計專員）', avatar: '👩‍💻', level: 'TOEIC 550–650', desc: '確認收據截止日與報銷入帳時間。',
      turns: [
        { p: 'Hi, I noticed your Tokyo trip expense form is missing the hotel receipt.', pZ: '嗨，我注意到你東京出差的報銷單少了飯店收據。', ch: [['Sorry about that! I just located the digital copy and will upload it within an hour.', '滿分回應', '明確告知補件時間（within an hour）與電子收據。', 100], ['Do I really need the receipt?', '不符合規定', '公司報銷通常強制要求收據憑證。', 70]] },
        { p: 'Once uploaded before Friday at 5 PM, reimbursement will appear in next month’s payroll.', pZ: '只要週五下午五點前上傳，報銷金額就會隨下個月薪資發放。', ch: [['Got it, I will submit it right away so it stays on schedule. Thanks for checking!', '滿分結尾', '簡潔有禮且確認截止時程。', 100], ['Fine, thanks.', '可更友善', '加上感謝對方提醒會更自然。', 82]] }
      ]
    }
  ];

  const BOTS = [
    ['Kevin_Taipei', '🦊', 520],
    ['Emily_860Up', '🐱', 430],
    ['Jason_Eng', '🐼', 340],
    ['Yuki_TOEIC', '🐰', 260],
    ['Alex_PM', '🦁', 195],
    ['Chloe_TW', '🐨', 140]
  ];

  /* -------------------- Storage & Migration -------------------- */
  const STORAGE_KEY = 'toeic_lingo_ios_v5';
  const LEGACY_KEY = 'toeic_lingo_final_v4';
  const DEF = {
    isMaxMember: true,
    hasTakenPlacement: false,
    hasDismissedOnboarding: false,
    dismissedIosBanner: false,
    placementScore: null,
    placementListening: null,
    placementReading: null,
    targetScore: 750,
    accent: 'en-US',
    blindPart1: true,
    blindPart2: false,
    darkMode: false,
    xp: 120,
    weeklyXp: 120,
    todayXp: 0,
    todayLessons: 0,
    maxComboToday: 0,
    todayReviews: 0,
    lastActiveDate: '',
    lastPracticeDate: '',
    streak: 1,
    streakFreezes: 2,
    gems: 500,
    hearts: 5,
    xpBoostUntil: 0,
    completedLessons: [],
    passedUnitExams: [],
    legendaryLessons: [],
    seenQuestions: [],
    mistakes: [],
    masteredVocab: [],
    claimedQuests: [],
    soundEnabled: true,
    activeTab: 'learn',
    practiceSubTab: 'drill',
    drillPart: 'all',
    drillDiff: 'all',
    vocabFilter: 'all',
    vocabQuery: ''
  };

  let state = { ...DEF };
  let BANK = [];
  let BANK_BY_ID = new Map();
  let VOCAB = {};
  let bankLoaded = false;
  let swReady = false;
  let session = null;
  let _timerId = null;
  let _recentPt = new Set();
  let _lastVocab = null;
  let _lastMistake = null;
  let flashcardState = null;

  /* -------------------- Helpers -------------------- */
  const escapeHtml = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const todayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const shuffle = (a) => {
    const c = [...a];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };
  const boostOn = () => state.xpBoostUntil > Date.now();
  const totalBankCount = () => BANK.length + DYNAMIC_5000_COUNT;

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
      if (raw) state = { ...DEF, ...JSON.parse(raw) };
    } catch {}
    const td = todayStr();
    if (!state.lastActiveDate) {
      state.lastActiveDate = td;
      save();
    } else if (state.lastActiveDate !== td) {
      state.todayXp = state.todayLessons = state.maxComboToday = state.todayReviews = 0;
      state.claimedQuests = [];
      if (state.lastPracticeDate) {
        const diff = Math.round((new Date(td + 'T00:00:00') - new Date(state.lastPracticeDate + 'T00:00:00')) / 864e5);
        if (diff === 2 && state.streakFreezes > 0) state.streakFreezes--;
        else if (diff > 1) state.streak = 0;
      }
      state.lastActiveDate = td;
      save();
    }
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.classList.toggle('dark', Boolean(state.darkMode));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.darkMode ? '#131c31' : '#ffffff');
  }

  function touchStreak() {
    const td = todayStr();
    if (state.lastPracticeDate !== td) {
      state.streak = (state.streak || 0) + 1;
      state.lastPracticeDate = td;
    }
  }

  function toast(msg) {
    $('toast-msg').textContent = msg;
    $('toast-box').classList.remove('hidden');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => $('toast-box').classList.add('hidden'), 2600);
  }

  /* -------------------- Built-in Confetti (Zero CDN) -------------------- */
  function fireConfetti() {
    const canvas = $('confetti-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.remove('hidden');
    const ctx = canvas.getContext('2d');
    const colors = ['#58CC02', '#1CB0F6', '#FFC800', '#CE82FF', '#FF4B4B', '#14B8A6'];
    const parts = Array.from({ length: 70 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 12 - 4,
      g: 0.34,
      size: 6 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));
    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.rot += p.vrot; p.life -= 0.013;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      }
      if (alive && ++frames < 110) requestAnimationFrame(tick);
      else canvas.classList.add('hidden');
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- Pro iOS Multi-Speaker & Dictionary Audio Engine -------------------- */
  let voicesCache = [];
  let _speechSeq = 0;
  let _isSpeaking = false;
  let _lastVoiceStatus = '就緒（點擊測試）';
  let _activeTurnIdx = -1;
  const _dictAudioCache = new Map();
  window._activeUtterance = null;
  window._activeAudio = null;

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length) {
      voicesCache = list.filter((v) => /^en[-_]/i.test(v.lang) && !BANNED_VOICES.some((b) => v.name.toLowerCase().includes(b)));
      if (!voicesCache.length) voicesCache = list.filter((v) => /^en[-_]/i.test(v.lang));
    }
    return voicesCache;
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      refreshVoices();
      if (state.activeTab === 'stats') renderStats();
    };
  }

  function resolveAccent(overrideAccent) {
    const raw = overrideAccent || state.accent || 'en-US';
    if (raw === 'mixed') return REAL_ACCENTS[Math.floor(Math.random() * REAL_ACCENTS.length)];
    return ACCENTS[raw] ? raw : 'en-US';
  }

  function pickBestVoice(accent, gender = null) {
    const vs = voicesCache.length ? voicesCache : refreshVoices();
    if (!vs.length) return null;
    const cfg = ACCENTS[accent] || ACCENTS['en-US'];
    const langPool = vs.filter((v) => cfg.pre.some((p) => v.lang.replace('_', '-').toLowerCase().startsWith(p.toLowerCase())));
    const pool = langPool.length ? langPool : vs;
    return pool.reduce((best, v) => {
      const low = v.name.toLowerCase();
      let sc = (cfg.pref.some((p) => v.name.includes(p)) ? 55 : 0)
        + (/enhanced|premium|natural|neural/i.test(v.name) ? 50 : 0)
        + (/google|online|microsoft/i.test(v.name) ? 25 : 0);
      if (gender === 'M') {
        if (MALE_HINTS.some((h) => low.includes(h))) sc += 45;
        if (FEMALE_HINTS.some((h) => low.includes(h))) sc -= 25;
      } else if (gender === 'W') {
        if (FEMALE_HINTS.some((h) => low.includes(h))) sc += 45;
        if (MALE_HINTS.some((h) => low.includes(h))) sc -= 25;
      }
      return sc > best.sc ? { v, sc } : best;
    }, { v: pool[0], sc: -999 }).v;
  }

  function setSpeakingUI(playing, label = '') {
    _isSpeaking = playing;
    const wave = $('audio-wave');
    const st = $('audio-status-text');
    const stopBtn = $('audio-stop-btn');
    if (wave) wave.classList.toggle('playing', playing);
    if (st && label) st.textContent = label;
    if (stopBtn) stopBtn.classList.toggle('hidden', !playing);
    $$('.dialogue-turn').forEach((el) => {
      el.classList.toggle('speaking', playing && Number(el.dataset.turn) === _activeTurnIdx);
    });
  }

  function stopAllAudio() {
    _speechSeq++;
    _activeTurnIdx = -1;
    if (window._activeAudio) {
      try { window._activeAudio.pause(); window._activeAudio.currentTime = 0; } catch {}
      window._activeAudio = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    window._activeUtterance = null;
    setSpeakingUI(false, '點擊上方按鈕開始播放');
  }

  function parseDialogueTurns(text) {
    if (!text) return [];
    const regex = /(?:^|\s+)(M[12]?|W[12]?|Man|Woman|Speaker\s*\d?)\s*:\s*/gi;
    const matches = [...text.matchAll(regex)];
    if (matches.length < 2) return [];
    const turns = [];
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      const tag = m[1].toUpperCase();
      const start = m.index + m[0].length;
      const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
      const line = text.slice(start, end).trim();
      if (line) {
        const gender = tag.startsWith('W') ? 'W' : tag.startsWith('M') ? 'M' : (i % 2 === 0 ? 'W' : 'M');
        turns.push({ tag: gender === 'W' ? '女' : '男', gender, text: line });
      }
    }
    return turns;
  }

  function splitSentences(text, maxLen = 175) {
    const raw = String(text || '').trim();
    if (!raw) return [];
    if (raw.length <= maxLen) return [raw];
    const parts = raw.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [raw];
    const out = [];
    let buf = '';
    for (const p of parts) {
      const t = p.trim();
      if (!t) continue;
      if ((buf + ' ' + t).trim().length <= maxLen) buf = (buf + ' ' + t).trim();
      else {
        if (buf) out.push(buf);
        buf = t;
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  // Synchronous first-segment Web Speech queue (prevents iOS Safari async-gesture block & 15s cutoff!)
  function speakSegments(segments, rate = 0.96, overrideAccent = null) {
    if (!('speechSynthesis' in window) || !segments.length) {
      _lastVoiceStatus = '此瀏覽器不支援語音';
      toast('此瀏覽器不支援語音合成');
      return;
    }
    stopAllAudio();
    const mySeq = _speechSeq;
    const ss = window.speechSynthesis;
    const accent = resolveAccent(overrideAccent);
    const clampedRate = Math.max(0.62, Math.min(1.2, rate));
    if (ss.paused) { try { ss.resume(); } catch {} }

    let idx = 0;
    function next() {
      if (mySeq !== _speechSeq) return;
      if (idx >= segments.length) {
        _activeTurnIdx = -1;
        setSpeakingUI(false, `播放完畢 (${ACCENTS[accent]?.label || accent})`);
        return;
      }
      const seg = segments[idx++];
      const voice = pickBestVoice(accent, seg.gender || null);
      const u = new SpeechSynthesisUtterance(seg.text);
      if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = accent; }
      u.rate = clampedRate;
      u.pitch = seg.gender === 'M' ? 0.94 : seg.gender === 'W' ? 1.04 : 1.0;
      u.volume = 1.0;
      _activeTurnIdx = seg.turnIdx ?? -1;
      u.onstart = () => {
        if (mySeq !== _speechSeq) return;
        const vName = voice ? voice.name.split(' ')[0] : accent;
        _lastVoiceStatus = `播放中 (${vName} · ${ACCENTS[accent]?.label || accent})`;
        setSpeakingUI(true, `${ACCENTS[accent]?.label || ''} ${seg.label ? `· ${seg.label} ` : ''}播音中... (${clampedRate.toFixed(2)}x)`);
      };
      u.onerror = () => {
        if (mySeq !== _speechSeq) return;
        _lastVoiceStatus = '語音受阻（請確認未靜音）';
        setSpeakingUI(false, '若無聲請關閉 iPhone 側邊靜音開關');
      };
      u.onend = () => {
        if (mySeq !== _speechSeq) return;
        window._activeUtterance = null;
        if (idx < segments.length) {
          const pauseMs = seg.pauseAfter || 120;
          setTimeout(next, pauseMs);
        } else {
          _activeTurnIdx = -1;
          setSpeakingUI(false, `播放完畢 (${ACCENTS[accent]?.label || accent})`);
        }
      };
      window._activeUtterance = u;
      ss.speak(u);
    }
    // Kick off synchronously within user click/tap gesture!
    next();
  }

  function speakEnglish(text, rate = 0.96, overrideAccent = null) {
    if (!text) return;
    const turns = parseDialogueTurns(text);
    if (turns.length >= 2) {
      const segs = [];
      turns.forEach((t, ti) => {
        const chunks = splitSentences(t.text, 165);
        chunks.forEach((ch, ci) => {
          segs.push({
            text: ch,
            gender: t.gender,
            turnIdx: ti,
            label: t.gender === 'W' ? '👩 女聲' : '👨 男聲',
            pauseAfter: ci === chunks.length - 1 ? 300 : 90
          });
        });
      });
      speakSegments(segs, rate, overrideAccent);
      return;
    }
    const chunks = splitSentences(text, 175).map((ch) => ({ text: ch, pauseAfter: 110 }));
    speakSegments(chunks, rate, overrideAccent);
  }

  // Real studio human MP3 pronunciation via Free Dictionary API (with offline native fallback!)
  async function speakWord(word, rate = 0.96, onSource = null) {
    const clean = String(word || '').toLowerCase().replace(/[^a-z-]/g, '');
    if (!clean) return;
    stopAllAudio();
    const mySeq = _speechSeq;

    // Slow speed or offline: immediate native speech so iOS gesture never expires
    if (!navigator.onLine || rate < 0.8) {
      if (onSource) onSource('系統離線語音 (Web Speech)');
      speakEnglish(clean, rate);
      return;
    }

    // If cached audio URL exists, play synchronously right away!
    if (_dictAudioCache.has(clean)) {
      const url = _dictAudioCache.get(clean);
      if (url) {
        playDirectAudio(url, rate, mySeq, clean, onSource);
        return;
      }
      if (onSource) onSource('系統語音 (Web Speech)');
      speakEnglish(clean, rate);
      return;
    }

    // On iOS Safari, async fetch breaks user-gesture audio unlock, so play system immediately while pre-fetching MP3 for next tap!
    if (IS_IOS) {
      if (onSource) onSource('iOS 原生語音（背景快取真人音檔）');
      speakEnglish(clean, rate);
      fetchDictAudioUrl(clean).catch(() => {});
      return;
    }

    try {
      const url = await fetchDictAudioUrl(clean);
      if (mySeq !== _speechSeq) return;
      if (url) {
        playDirectAudio(url, rate, mySeq, clean, onSource);
      } else {
        if (onSource) onSource('系統語音 (Web Speech)');
        speakEnglish(clean, rate);
      }
    } catch {
      if (mySeq === _speechSeq) {
        if (onSource) onSource('系統離線語音');
        speakEnglish(clean, rate);
      }
    }
  }

  async function fetchDictAudioUrl(word) {
    if (_dictAudioCache.has(word)) return _dictAudioCache.get(word);
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 1600);
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, { signal: controller.signal });
      clearTimeout(t);
      if (!res.ok) { _dictAudioCache.set(word, null); return null; }
      const data = await res.json();
      const phonetics = (Array.isArray(data) ? data : []).flatMap((e) => e.phonetics || []);
      const prefSuffix = state.accent === 'en-GB' ? '-uk.mp3' : state.accent === 'en-AU' ? '-au.mp3' : '-us.mp3';
      const pick = phonetics.find((p) => p.audio && p.audio.includes(prefSuffix)) || phonetics.find((p) => p.audio && /^https?:/.test(p.audio));
      const url = pick ? pick.audio : null;
      _dictAudioCache.set(word, url);
      return url;
    } catch {
      clearTimeout(t);
      return null;
    }
  }

  function playDirectAudio(url, rate, mySeq, fallbackWord, onSource) {
    const a = new Audio(url);
    a.setAttribute('playsinline', '');
    a.playbackRate = Math.max(0.65, Math.min(1.2, rate));
    if ('preservesPitch' in a) a.preservesPitch = true;
    if ('webkitPreservesPitch' in a) a.webkitPreservesPitch = true;
    window._activeAudio = a;
    a.onplaying = () => {
      if (mySeq !== _speechSeq) { try { a.pause(); } catch {} return; }
      _lastVoiceStatus = '真人辭典音檔 (Free Dictionary)';
      if (onSource) onSource('🎙️ 真人辭典錄音（已離線快取）');
    };
    a.onerror = () => {
      if (mySeq === _speechSeq) {
        if (onSource) onSource('系統語音 (Web Speech)');
        speakEnglish(fallbackWord, rate);
      }
    };
    const p = a.play();
    if (p && p.catch) {
      p.catch(() => {
        if (mySeq === _speechSeq) {
          if (onSource) onSource('系統語音 (Web Speech)');
          speakEnglish(fallbackWord, rate);
        }
      });
    }
  }

  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) audioCtx = new C();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }
  document.addEventListener('touchstart', () => { try { getAudioCtx(); refreshVoices(); } catch {} }, { once: true, passive: true });

  function playTone(type) {
    if (!state.soundEnabled) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = type === 'correct' ? [523, 659] : type === 'complete' ? [523, 659, 784, 1046] : [200, 165];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type === 'wrong' ? 'triangle' : 'sine';
        o.frequency.setValueAtTime(f, now + i * 0.08);
        g.gain.setValueAtTime(0.11, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.2);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + i * 0.08);
        o.stop(now + i * 0.08 + 0.22);
      });
    } catch {}
  }

  /* -------------------- Vocabulary Interactive Text -------------------- */
  function lookupWord(raw) {
    const c = String(raw || '').toLowerCase().replace(/[^a-z]/g, '');
    if (!c || c.length < 3) return null;
    if (VOCAB[c]) return { key: c, ...VOCAB[c] };
    const stems = [
      c.replace(/ies$/, 'y'),
      c.replace(/ied$/, 'y'),
      c.replace(/es$/, ''),
      c.replace(/s$/, ''),
      c.replace(/ed$/, ''),
      c.replace(/ed$/, 'e'),
      c.replace(/ing$/, ''),
      c.replace(/ing$/, 'e')
    ];
    for (const st of stems) {
      if (st.length >= 3 && VOCAB[st]) return { key: st, ...VOCAB[st] };
    }
    return null;
  }

  function renderInteractiveText(text, highlightEvidence = '') {
    if (!text) return '';
    if (highlightEvidence && text.includes(highlightEvidence)) {
      const idx = text.indexOf(highlightEvidence);
      const before = text.slice(0, idx);
      const mid = text.slice(idx, idx + highlightEvidence.length);
      const after = text.slice(idx + highlightEvidence.length);
      return `${renderInteractiveText(before)}<mark class="evidence-mark">${renderInteractiveText(mid)}</mark>${renderInteractiveText(after)}`;
    }
    return escapeHtml(text).replace(/([A-Za-z]+(?:['’][A-Za-z]+)?)/g, (m) => {
      const e = lookupWord(m);
      return e ? `<span class="word-token ${state.masteredVocab.includes(e.key) ? '' : 'unfamiliar'}" data-lookup="${e.key}">${m}</span>` : m;
    });
  }

  /* -------------------- Question Normalization & Sampling -------------------- */
  function normalizeRealItem(raw) {
    const part = String(raw.p);
    const isListening = ['1', '2', '3', '4'].includes(part);
    const tier = raw.d === '400' ? 1 : raw.d === '600' ? 2 : 3;
    return {
      id: raw.id,
      part,
      difficulty: raw.d || '600',
      skill: isListening ? 'listening' : 'reading',
      tier,
      weight: tier === 1 ? 45 : tier === 2 ? 65 : 80,
      type: isListening ? 'listening' : 'choice',
      tag: `${PART_LABELS[part] || 'TOEIC'} · ${raw.cat || (raw.d + '分級')}`,
      prompt: raw.pr || (part === '1' ? 'Look at the picture and select the sentence that best describes it.' : 'Choose the best answer.'),
      passage: raw.ps || '',
      audioText: raw.au || '',
      audioTranslation: raw.atr || '',
      answerTranslation: raw.antr || '',
      zhTranslation: raw.tr || raw.atr || '',
      options: [...raw.ch],
      answer: raw.ans,
      explanation: raw.exp || '',
      image: raw.img || '',
      imageAlt: raw.alt || 'TOEIC Part 1 photograph',
      groupId: raw.gid || '',
      evidence: raw.ev || '',
      evidenceLocation: raw.evLoc || '',
      choiceNotes: Array.isArray(raw.cn) ? [...raw.cn] : null,
      source: 'mit'
    };
  }

  function getDynamicQuestionByIndex(idx) {
    if (idx < 3000) {
      const f = B5K.gf[Math.floor(idx / 200)];
      const rem = idx % 200;
      const [sEn, sZh] = B5K.subj[Math.floor(rem / 8)];
      const [tEn, tZh] = B5K.time[rem % 8];
      const aux = ['will', 'must', 'should', 'plans to'][idx % 4];
      const auxZh = ['將會', '必須', '應該', '計畫要'][idx % 4];
      return {
        id: `b5k_g_${idx}`, part: '5', difficulty: f[7] === 1 ? '400' : f[7] === 2 ? '600' : '800',
        skill: 'reading', tier: f[7], weight: f[7] === 1 ? 45 : f[7] === 2 ? 65 : 80, type: 'choice',
        tag: `5000 動態題庫 #${idx + 1} · Part 5 文法`,
        prompt: `${sEn} ${aux} ______ ${f[4]} ${tEn}.`,
        zhTranslation: `${sZh}${auxZh}${tZh}${f[6]}${f[5]}。`,
        options: [f[0], f[1], f[2], f[3]],
        answer: 0,
        explanation: `「${aux}」後必接原形動詞「${f[0]}（${f[6]}）」。`,
        choiceNotes: [
          `正解：${f[0]} 為原形動詞，置於 ${aux} 後文法完全正確。`,
          `${f[1]} 為名詞型態，不可接於助動詞後。`,
          `${f[2]} 為形容詞/過去分詞，不符格位。`,
          `${f[3]} 為副詞/動名詞，不符格位。`
        ],
        source: 'dynamic'
      };
    } else if (idx < 4000) {
      const vL = idx - 3000;
      const v = B5K.vs[Math.floor(vL / 50)];
      const rem = vL % 50;
      const [eEn, eZh] = B5K.ev[Math.floor(rem / 5)];
      const [lEn, lZh] = B5K.loc[rem % 5];
      const p = v[3].replace('{ev}', eEn).replace('{loc}', lEn);
      const zh = v[4].replace('{evZh}', eZh).replace('{locZh}', lZh);
      return {
        id: `b5k_v_${idx}`, part: '5', difficulty: v[5] === 1 ? '400' : v[5] === 2 ? '600' : '800',
        skill: 'reading', tier: v[5], weight: v[5] === 1 ? 45 : v[5] === 2 ? 65 : 80, type: 'choice',
        tag: `5000 動態題庫 #${idx + 1} · Part 5 字彙`,
        prompt: p, zhTranslation: zh, options: [v[0], ...v[1]], answer: 0,
        explanation: `依語意選「${v[0]}（${v[2]}）」。`,
        choiceNotes: [
          `正解：${v[0]}（${v[2]}）最符合商務語境。`,
          `${v[1][0]} 與句意不符。`,
          `${v[1][1]} 與句意不符。`,
          `${v[1][2]} 與句意不符。`
        ],
        source: 'dynamic'
      };
    } else {
      const pL = idx - 4000;
      const tI = Math.floor(pL / 100);
      const rem = pL % 100;
      const eI = Math.floor(rem / 10);
      const lI = Math.floor((rem % 10) / 2);
      const vr = rem % 2;
      const [eEn, eZh] = B5K.ev[eI];
      const [lEn, lZh] = B5K.loc[lI];
      const [sEn, sZh] = B5K.subj[(eI * 2 + lI + vr * 11 + tI) % B5K.subj.length];
      const [dEn, dZh] = vr ? ['next Tuesday', '下週二'] : ['this Friday', '這週五'];
      const [flEn, flZh] = vr ? ['fifth floor', '五樓'] : ['third floor', '三樓'];
      const t = B5K.p2[tI];
      const rep = (s) => s.replace('{ev}', eEn).replace('{loc}', lEn).replace('{subj}', sEn).replace('{day}', dEn).replace('{floor}', flEn);
      const repZ = (s) => s.replace('{evZh}', eZh).replace('{locZh}', lZh).replace('{subjZh}', sZh).replace('{dayZh}', dZh).replace('{floorZh}', flZh);
      return {
        id: `b5k_l_${idx}`, part: '2', difficulty: t[7] === 1 ? '400' : t[7] === 2 ? '600' : '800',
        skill: 'listening', tier: t[7], weight: t[7] === 1 ? 45 : t[7] === 2 ? 65 : 80, type: 'listening',
        tag: `5000 動態題庫 #${idx + 1} · Part 2 聽力`,
        audioText: rep(t[0]),
        prompt: '請點擊播放鍵聆聽問句，並選出最適合的回應：',
        zhTranslation: `問句翻譯：「${repZ(t[1])}」`,
        answerTranslation: repZ(t[3]),
        options: [rep(t[2]), rep(t[4]), rep(t[5])],
        answer: 0,
        explanation: `${t[6]}（正解：${repZ(t[3])}）`,
        source: 'dynamic'
      };
    }
  }

  function randomizeQuestion(q) {
    const c = { ...q };
    if (Array.isArray(c.options) && c.options.length) {
      const items = c.options.map((text, orig) => ({
        text,
        ok: orig === c.answer,
        note: Array.isArray(c.choiceNotes) ? c.choiceNotes[orig] : null
      }));
      const sh = shuffle(items);
      c.options = sh.map((x) => x.text);
      c.answer = sh.findIndex((x) => x.ok);
      if (Array.isArray(c.choiceNotes)) c.choiceNotes = sh.map((x) => x.note || '');
      // Keep Part 1 spoken A-D audio strictly synced to the newly shuffled choice order!
      if (c.part === '1') {
        c.audioText = c.options.map((opt, idx) => `${LETTERS[idx]}. ${opt}`).join(' ');
      }
    }
    return c;
  }

  // Group-aware sampler for real MIT Part 1-7 bank
  function sampleRealQuestions(part = 'all', diff = 'all', count = 6) {
    if (!BANK.length) return sampleDynamic(part === '2' ? 'listening' : 'all', count, diff === '400' ? 1 : diff === '600' ? 2 : 3);
    const seen = new Set([...state.seenQuestions, ..._recentPt]);
    let pool = BANK.filter((q) => (part === 'all' || q.p === String(part)) && (diff === 'all' || q.d === String(diff)));
    if (!pool.length) pool = BANK.filter((q) => part === 'all' || q.p === String(part));
    if (!pool.length) pool = BANK;

    const unseen = pool.filter((q) => !seen.has(q.id));
    const ordered = [...shuffle(unseen), ...shuffle(pool.filter((q) => seen.has(q.id)))];

    // If Part 3, 4, 6, or 7, preserve cohesive passage/dialogue groups!
    if (['3', '4', '6', '7'].includes(String(part))) {
      const groupMap = new Map();
      for (const q of pool) {
        const g = q.gid || q.id;
        if (!groupMap.has(g)) groupMap.set(g, []);
        groupMap.get(g).push(q);
      }
      const groupList = [...groupMap.values()];
      const hasEv = (g) => g.some((q) => Boolean(q.ev));
      const unseenEv = shuffle(groupList.filter((g) => hasEv(g) && g.some((q) => !seen.has(q.id))));
      const unseenRest = shuffle(groupList.filter((g) => !hasEv(g) && g.some((q) => !seen.has(q.id))));
      const seenEv = shuffle(groupList.filter((g) => hasEv(g) && g.every((q) => seen.has(q.id))));
      const seenRest = shuffle(groupList.filter((g) => !hasEv(g) && g.every((q) => seen.has(q.id))));
      const out = [];
      for (const grp of [...unseenEv, ...unseenRest, ...seenEv, ...seenRest]) {
        if (out.length >= count) break;
        const sorted = [...grp].sort((a, b) => a.id.localeCompare(b.id));
        for (const item of sorted) {
          out.push(randomizeQuestion(normalizeRealItem(item)));
          if (out.length >= count && !['3', '4', '6'].includes(String(part))) break;
        }
      }
      return out;
    }

    const picked = [];
    const used = new Set();
    for (const item of ordered) {
      if (picked.length >= count) break;
      if (!used.has(item.id)) {
        used.add(item.id);
        picked.push(randomizeQuestion(normalizeRealItem(item)));
      }
    }
    return picked;
  }

  function sampleDynamic(filter = 'all', count = 10, maxTier = 3) {
    const seen = new Set([...state.seenQuestions, ..._recentPt]);
    const out = [];
    const ids = new Set();
    const rs = filter === 'listening' ? 4000 : 0;
    const span = filter === 'listening' ? 1000 : filter === 'grammar' ? 4000 : 5000;
    for (const allowSeen of [false, true]) {
      for (let t = 0; out.length < count && t < 400; t++) {
        const q = getDynamicQuestionByIndex(rs + Math.floor(Math.random() * span));
        if (!ids.has(q.id) && (allowSeen || !seen.has(q.id)) && q.tier <= maxTier) {
          out.push(randomizeQuestion(q));
          ids.add(q.id);
        }
      }
    }
    return shuffle(out);
  }

  function buildPlacementSet() {
    // 12 questions: 6 Listening (Part 1, 2, 3, 4 across 400/600/800) + 6 Reading (Part 5, 6, 7 across 400/600/800)
    if (!BANK.length) {
      return [...sampleDynamic('listening', 6, 3), ...sampleDynamic('grammar', 6, 3)];
    }
    const sel = [
      ...sampleRealQuestions('1', '400', 1),
      ...sampleRealQuestions('2', '400', 1),
      ...sampleRealQuestions('2', '600', 2),
      ...sampleRealQuestions('3', '600', 1).slice(0, 1),
      ...sampleRealQuestions('4', '800', 1).slice(0, 1),
      ...sampleRealQuestions('5', '400', 2),
      ...sampleRealQuestions('5', '600', 1),
      ...sampleRealQuestions('5', '800', 1),
      ...sampleRealQuestions('6', '600', 1).slice(0, 1),
      ...sampleRealQuestions('7', '800', 1).slice(0, 1)
    ].slice(0, 12);
    sel.forEach((q) => _recentPt.add(q.id));
    if (_recentPt.size > 300) _recentPt.clear();
    return sel;
  }

  function buildMiniMockSet() {
    // 20-question authentic balanced Part 1-7 mini mock (10 Listening + 10 Reading)
    return [
      ...sampleRealQuestions('1', 'all', 2),
      ...sampleRealQuestions('2', 'all', 2),
      ...sampleRealQuestions('3', 'all', 3).slice(0, 3),
      ...sampleRealQuestions('4', 'all', 3).slice(0, 3),
      ...sampleRealQuestions('5', 'all', 4),
      ...sampleRealQuestions('6', 'all', 3).slice(0, 3),
      ...sampleRealQuestions('7', 'all', 3).slice(0, 3)
    ];
  }

  /* -------------------- Progression & Quests -------------------- */
  const isUnitOpen = (i) => i === 0 || (state.placementScore || 0) >= UNITS[i].min || state.passedUnitExams.includes(UNITS[i - 1].id);
  const isExamReady = (i) => isUnitOpen(i) && UNITS[i].lessons.every((l) => state.completedLessons.includes(l.id));
  const isLessonOpen = (u, l) => isUnitOpen(u) && (l === 0 || state.completedLessons.includes(UNITS[u].lessons[l - 1].id) || state.completedLessons.includes(UNITS[u].lessons[l].id));
  const estScore = () => state.hasTakenPlacement
    ? Math.min(990, Math.round((state.placementScore + state.completedLessons.length * 12 + state.legendaryLessons.length * 10) / 5) * 5)
    : Math.min(990, 420 + state.completedLessons.length * 20);
  const dailyQuests = () => [
    ['dq_xp', '今日獲得 50 XP', state.todayXp, 50, 30],
    ['dq_lesson', '完成 1 個多益關卡或刷題', state.todayLessons, 1, 25],
    ['dq_combo', '單場達成 3 題連擊', state.maxComboToday, 3, 35],
    ['dq_review', '完成 1 次錯題複習或 AI 對話', state.todayReviews, 1, 30]
  ];

  /* -------------------- Header & Navigation -------------------- */
  function updateHeader() {
    $('stat-streak').textContent = state.streak;
    $('stat-gems').textContent = state.gems;
    $('stat-xp').textContent = state.xp;
    const h = state.isMaxMember ? '∞' : state.hearts;
    $('stat-hearts').textContent = h;
    $('lesson-hearts').textContent = h;
    $('max-pill').classList.toggle('hidden', !state.isMaxMember);
    $('header-est-score').textContent = state.hasTakenPlacement ? `預估 ${estScore()} 分` : '測多益幾分';

    const mCount = state.mistakes.length;
    $('mistake-badge').textContent = mCount;
    $('mistake-badge').classList.toggle('hidden', !mCount);
    $('mistake-badge-mobile').textContent = mCount > 9 ? '9+' : mCount;
    $('mistake-badge-mobile').classList.toggle('hidden', !mCount);

    const claimable = dailyQuests().some((q) => q[2] >= q[3] && !state.claimedQuests.includes(q[0]));
    $('quest-badge').classList.toggle('hidden', !claimable);
    $('quest-badge-mobile').classList.toggle('hidden', !claimable);

    $('toggle-sound-btn').textContent = state.soundEnabled ? '🔊' : '🔇';
    $$('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.activeTab));
    $$('.nav-tab-mobile').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.activeTab));
    ['learn', 'review', 'quests', 'league', 'shop', 'stats'].forEach((t) => $(`view-${t}`).classList.toggle('hidden', state.activeTab !== t));

    if (boostOn()) {
      const r = Math.max(0, Math.floor((state.xpBoostUntil - Date.now()) / 1000));
      $('boost-timer-text').textContent = `${String(Math.floor(r / 60)).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}`;
      $('boost-banner-mini').classList.remove('hidden');
    } else {
      $('boost-banner-mini').classList.add('hidden');
    }

    // Show iOS Home Screen install banner if on iOS Safari and not yet installed
    const showInstall = !IS_STANDALONE && !state.dismissedIosBanner && (IS_IOS || window.innerWidth < 680);
    $('ios-install-wrap').classList.toggle('hidden', !showInstall);
  }
  setInterval(() => { if (boostOn()) updateHeader(); }, 1000);

  function renderTab() {
    updateHeader();
    const views = { learn: renderLearn, review: renderReview, quests: renderQuests, league: renderLeague, shop: renderShop, stats: renderStats };
    (views[state.activeTab] || renderLearn)();
  }

  /* -------------------- View 1: Learn Path -------------------- */
  function renderLearn() {
    const c = $('view-learn');
    const offlinePill = swReady
      ? '<span class="pill pill-score">✓ 離線可用</span>'
      : '<span class="pill pill-muted">載入快取中</span>';
    c.innerHTML = `
      <div class="card stack-md">
        <div class="row-between" style="flex-wrap:wrap;gap:12px">
          <div class="stack-xs">
            <div class="row-wrap">
              <span class="pill pill-score">目標 ${state.targetScore} 分</span>
              <span class="pill pill-sky">${state.hasTakenPlacement ? `預估 ${estScore()} 分` : '尚未定級'}</span>
              <span class="pill pill-muted">${ACCENTS[state.accent]?.label || '🇺🇸 美音'}</span>
              ${offlinePill}
            </div>
            <h1 class="t-xl fw-black" style="margin:4px 0 0">Part 1–7 多益全真闖關</h1>
            <p class="t-xs c-muted" style="margin:0">
              已刷 <b>${state.seenQuestions.length}</b> / ${totalBankCount().toLocaleString()} 題（含 ${BANK.length.toLocaleString()} 題開源真題模擬＋5,000 動態題）
            </p>
          </div>
          <div class="row-wrap">
            <button id="open-pt-home" class="btn btn-3d btn-sky btn-sm" type="button">🎯 12 題定級</button>
            <button id="quick-mock-btn" class="btn btn-3d btn-indigo btn-sm" type="button">⏱️ 20 題迷你模考</button>
            <button id="quick-5k-btn" class="btn btn-3d btn-green btn-sm" type="button">🔀 隨機刷題</button>
          </div>
        </div>
      </div>

      ${UNITS.map((u, ui) => {
        const open = isUnitOpen(ui);
        const passed = state.passedUnitExams.includes(u.id);
        const ready = isExamReady(ui);
        return `
          <div class="stack-md">
            <div class="unit-banner" style="background:${u.color};box-shadow:0 5px 0 ${u.shadow}">
              <div>
                <h2>${u.title}</h2>
                <p>${u.sub}</p>
              </div>
              <button data-g="${ui}" class="gb-btn btn btn-xs" style="background:rgba(255,255,255,.22);color:#fff" type="button">📖 文法指南</button>
            </div>
            <div class="node-path">
              ${u.lessons.map((l, li) => {
                const done = state.completedLessons.includes(l.id);
                const leg = state.legendaryLessons.includes(l.id);
                const uo = isLessonOpen(ui, li);
                const bg = leg ? '#9333EA' : done ? '#FFC800' : uo ? u.color : 'var(--surface-3)';
                const sh = leg ? '#6B21A8' : done ? '#D9A300' : uo ? u.shadow : 'var(--border-strong)';
                const icon = leg ? '👑' : done ? '✓' : uo ? (['1', '2', '3', '4'].includes(l.part) ? '🎧' : '⭐') : '🔒';
                const off = li % 3 === 1 ? 'node-offset-r' : li % 3 === 2 ? 'node-offset-l' : '';
                return `
                  <div class="node-wrap ${off}">
                    <button data-u="${ui}" data-l="${li}" data-leg="${done && !leg ? 1 : 0}" ${uo ? '' : 'disabled'}
                      class="ls-btn node-btn" style="background:${bg};--node-shadow:${sh};color:${uo || done ? '#fff' : 'var(--text-4)'};font-size:28px" type="button">
                      ${icon}
                      ${done && !leg ? '<span class="node-tag">傳奇挑戰</span>' : ''}
                    </button>
                    <div style="text-align:center;margin-top:8px">
                      <div class="t-sm fw-black" style="color:${uo ? 'var(--text)' : 'var(--text-4)'}">${l.title}</div>
                      <div class="t-xs c-dim fw-bold">${l.label} · ${l.count} 題</div>
                    </div>
                  </div>`;
              }).join('')}
              <button data-ex="${ui}" ${ready || passed ? '' : 'disabled'}
                class="ex-btn exam-btn ${passed ? 'btn-amber' : ready ? 'max-gradient' : ''}"
                style="${!passed && !ready ? 'background:var(--surface-3);color:var(--text-4);' : ''}--node-shadow:${passed ? '#b45309' : ready ? '#1e1b4b' : 'var(--border-strong)'}" type="button">
                <span class="t-xl">${passed ? '🛡️' : ready ? '⚔️' : '🔒'}</span>
                <div>
                  <div>Unit ${ui + 1} 階級晉級考（8 題實戰）</div>
                  <div class="t-xs" style="opacity:.88">${passed ? '已通過 ≥80% ✓（點此重考）' : ready ? '考過 ≥80% 立即解鎖下一階！' : '完成本階關卡後解鎖'}</div>
                </div>
              </button>
              ${!open && ui > 0 ? `<button data-jp="${ui}" class="jp-btn btn btn-outline btn-xs" type="button">直接參加跳級考（≥80% 解鎖 Unit ${ui + 1}）</button>` : ''}
            </div>
          </div>`;
      }).join('')}
    `;

    $('open-pt-home').onclick = startPlacement;
    $('quick-mock-btn').onclick = startMiniMock;
    $('quick-5k-btn').onclick = () => startCustomDrill('all', 'all', 10);
    c.querySelectorAll('.gb-btn').forEach((b) => (b.onclick = () => openGuide(Number(b.dataset.g))));
    c.querySelectorAll('.ls-btn').forEach((b) => (b.onclick = () => startLesson(Number(b.dataset.u), Number(b.dataset.l), b.dataset.leg === '1')));
    c.querySelectorAll('.ex-btn').forEach((b) => (b.onclick = () => startUnitExam(Number(b.dataset.ex), false)));
    c.querySelectorAll('.jp-btn').forEach((b) => (b.onclick = () => startUnitExam(Number(b.dataset.jp) - 1, true)));
  }

  function openGuide(ui) {
    const u = UNITS[ui];
    $('guidebook-header').style.background = u.color;
    $('guidebook-title').textContent = u.title;
    const b = $('guidebook-body');
    b.innerHTML = `
      ${u.guide.g.map(([t, d]) => `<div class="box-muted"><div class="fw-black t-sm">${escapeHtml(t)}</div><p class="t-xs c-muted" style="margin:4px 0 0">${escapeHtml(d)}</p></div>`).join('')}
      <div class="stack-xs">
        <div class="t-xs fw-black c-muted">核心高頻單字（點擊發音）</div>
        ${u.guide.v.filter((k) => VOCAB[k]).map((k) => {
          const v = VOCAB[k];
          return `<button data-sp="${k}" class="gsp card card-tight row-between" style="text-align:left;width:100%" type="button">
            <div>
              <div><span class="fw-black">${k}</span> <span class="t-xs mono c-dim">${escapeHtml(v.ipa)}</span> <span class="t-xs fw-black c-green">${escapeHtml(v.zh)}</span></div>
              <div class="t-xs c-muted" style="margin-top:2px">${escapeHtml(v.tip)}</div>
            </div>
            <span class="t-lg">🔊</span>
          </button>`;
        }).join('')}
      </div>`;
    b.querySelectorAll('.gsp').forEach((x) => (x.onclick = () => speakWord(x.dataset.sp, 0.96)));
    $('guidebook-modal').classList.remove('hidden');
  }

  /* -------------------- View 2: Practice Center (All Parts + Vocab Flashcards + Mistakes + Roleplay + Sources) -------------------- */
  function renderReview() {
    const c = $('view-review');
    const sub = state.practiceSubTab || 'drill';
    const subTabs = [
      ['drill', '🎯 刷題'],
      ['mistakes', `❌ 錯題${state.mistakes.length ? `(${state.mistakes.length})` : ''}`],
      ['vocab', '📚 單字'],
      ['roleplay', '💬 對話'],
      ['sources', '🌐 來源']
    ];

    let body = '';
    if (sub === 'drill') {
      const partCounts = {};
      for (const q of BANK) partCounts[q.p] = (partCounts[q.p] || 0) + 1;
      const parts = [['all', `全部 (${BANK.length})`], ['1', `P1 照片 (${partCounts['1'] || 0})`], ['2', `P2 應答 (${partCounts['2'] || 0})`], ['3', `P3 對話 (${partCounts['3'] || 0})`], ['4', `P4 獨白 (${partCounts['4'] || 0})`], ['5', `P5 填空 (${partCounts['5'] || 0})`], ['6', `P6 段落 (${partCounts['6'] || 0})`], ['7', `P7 閱讀 (${partCounts['7'] || 0})`]];
      const diffs = [['all', '全難度'], ['400', '400 基礎'], ['600', '600 進階'], ['800', '800 金色證書']];
      body = `
        <div class="card stack-md">
          <div>
            <div class="row-between">
              <h2 class="t-lg fw-black" style="margin:0">自由篩選多益真題模擬</h2>
              <span class="pill pill-sky">MIT 開源 ${BANK.length.toLocaleString()} 題</span>
            </div>
            <p class="t-xs c-muted" style="margin:4px 0 0">優先抽取未做過的新題；Part 3/4/6/7 自動保留完整題組與雙聲道音檔。</p>
          </div>
          <div class="stack-xs">
            <div class="t-xs fw-black c-muted">選擇題型 Part</div>
            <div class="row-wrap">${parts.map(([k, l]) => `<button data-dp="${k}" class="dp-chip chip ${state.drillPart === k ? 'active' : ''}" type="button">${l}</button>`).join('')}</div>
          </div>
          <div class="stack-xs">
            <div class="t-xs fw-black c-muted">選擇難度等級</div>
            <div class="row-wrap">${diffs.map(([k, l]) => `<button data-dd="${k}" class="dd-chip chip ${state.drillDiff === k ? 'active-green' : ''}" type="button">${l}</button>`).join('')}</div>
          </div>
          <div class="grid-2">
            <button id="start-filtered-6" class="btn btn-3d btn-green" type="button">▶ 開始精選練習（6 題）</button>
            <button id="start-filtered-12" class="btn btn-3d btn-sky" type="button">🔥 強化刷題（12 題）</button>
          </div>
        </div>

        <div class="grid-2">
          <div class="card stack-sm">
            <div class="row-between"><span class="fw-black t-md">⏱️ 20 題全真迷你模考</span><span class="pill pill-amber">Part 1–7</span></div>
            <p class="t-xs c-muted" style="margin:0">完整模擬 10 題聽力（P1–P4）＋10 題閱讀（P5–P7），結束後自動產出聽讀分項分析。</p>
            <button id="start-mini-mock" class="btn btn-3d btn-indigo btn-full btn-sm" type="button">開始 20 題計時模考</button>
          </div>
          <div class="card stack-sm">
            <div class="row-between"><span class="fw-black t-md">♾️ 5,000 動態零重複題庫</span><span class="pill pill-score">無限刷</span></div>
            <p class="t-xs c-muted" style="margin:0">針對高頻商務文法、必考字彙與 Part 2 聽力應答進行大量自動化抽題訓練。</p>
            <div class="row" style="gap:8px">
              <button id="dyn-mix" class="btn btn-3d btn-amber-soft btn-sm" style="flex:1" type="button">混合 10 題</button>
              <button id="dyn-lis" class="btn btn-3d btn-sky btn-sm" style="flex:1" type="button">聽力 10 題</button>
            </div>
          </div>
        </div>`;
    } else if (sub === 'mistakes') {
      if (_lastMistake) {
        body += `<div class="card card-tight row-between" style="background:#0f172a;color:#fff">
          <span class="t-xs fw-bold">剛才移除了 1 題錯題，按錯了嗎？</span>
          <button id="undo-m-btn" class="btn btn-xs btn-amber" type="button">↩️ 復原</button>
        </div>`;
      }
      body += !state.mistakes.length
        ? `<div class="card" style="text-align:center;padding:36px 20px"><div style="font-size:40px">🎉</div><h2 class="t-lg fw-black" style="margin:8px 0 4px">目前沒有錯題！</h2><p class="t-sm c-muted" style="margin:0">刷題答錯的題目會自動收錄在這裡，隨時可進行消除特訓。</p></div>`
        : `<div class="row-between"><span class="t-sm fw-black c-muted">共 ${state.mistakes.length} 題待複習</span><button id="md-btn" class="btn btn-3d btn-green btn-sm" type="button">🔥 錯題消除特訓</button></div>
           <div class="stack-sm">${state.mistakes.map((m, i) => `
             <div class="card card-tight stack-xs">
               <div class="row-between">
                 <span class="pill pill-rose">${escapeHtml(m.tag)}</span>
                 <button data-rm="${i}" class="rm-m btn btn-xs btn-ghost c-green" type="button">✓ 我已掌握</button>
               </div>
               <div class="t-sm fw-bold" style="white-space:pre-line">${escapeHtml(m.prompt)}</div>
               <div class="box-green t-xs fw-black">正解：${escapeHtml(m.correctText)}</div>
               <div class="t-xs c-muted">${escapeHtml(m.explanation)}</div>
             </div>`).join('')}</div>`;
    } else if (sub === 'vocab') {
      const renderVocabGridHtml = () => {
        const q = (state.vocabQuery || '').trim().toLowerCase();
        const entries = Object.entries(VOCAB)
          .filter(([k, v]) => {
            const mastered = state.masteredVocab.includes(k);
            if (state.vocabFilter === 'unfamiliar' && mastered) return false;
            if (state.vocabFilter === 'mastered' && !mastered) return false;
            if (q && !k.includes(q) && !String(v.zh).toLowerCase().includes(q)) return false;
            return true;
          })
          .sort((a, b) => a[0].localeCompare(b[0]));
        if (!entries.length) {
          return `<div class="card" style="text-align:center;padding:28px"><div class="t-sm fw-bold c-muted">找不到符合「${escapeHtml(state.vocabQuery)}」的單字</div></div>`;
        }
        return `<div class="grid-2">
            ${entries.slice(0, 80).map(([k, v]) => {
              const m = state.masteredVocab.includes(k);
              return `
                <div class="card card-tight row-between" style="align-items:flex-start;border-color:${m ? 'var(--green-border)' : 'var(--border)'}">
                  <div style="min-width:0">
                    <div><span class="fw-black t-md">${escapeHtml(k)}</span> <span class="t-xs mono c-dim">${escapeHtml(v.ipa || '')}</span></div>
                    <div class="t-xs fw-black c-green" style="margin-top:2px">${escapeHtml(v.pos)} ${escapeHtml(v.zh)}</div>
                    ${v.tip ? `<div class="t-xs c-muted" style="margin-top:3px">${escapeHtml(v.tip)}</div>` : ''}
                  </div>
                  <div class="stack-xs" style="flex-shrink:0">
                    <button data-vs="${escapeHtml(k)}" class="vs-b btn btn-xs btn-sky" type="button" aria-label="播放發音">🔊</button>
                    <button data-vm="${escapeHtml(k)}" class="vm-b btn btn-xs ${m ? 'btn-green' : 'btn-slate'}" type="button">${m ? '已熟' : '標記'}</button>
                  </div>
                </div>`;
            }).join('')}
          </div>
          ${entries.length > 80 ? `<div class="t-xs c-dim" style="text-align:center;margin-top:8px">顯示前 80 筆（共 ${entries.length} 筆），請輸入關鍵字篩選或點「🃏 閃卡背單字」隨機複習。</div>` : ''}`;
      };

      if (flashcardState) {
        const fcList = flashcardState.list;
        const cur = fcList[flashcardState.idx];
        const mastered = cur ? state.masteredVocab.includes(cur[0]) : false;
        body = !cur
          ? `<div class="card" style="text-align:center;padding:30px"><div class="t-lg fw-black">沒有可複習的單字</div><button id="fc-exit" class="btn btn-sky btn-sm" style="margin-top:12px" type="button">返回單字列表</button></div>`
          : `
            <div class="row-between">
              <button id="fc-exit" class="btn btn-outline btn-xs" type="button">← 回列表</button>
              <span class="pill pill-sky">閃卡 ${flashcardState.idx + 1} / ${fcList.length}</span>
            </div>
            <div id="fc-card" class="flashcard">
              <div class="pill pill-muted">${escapeHtml(cur[1].pos || 'TOEIC')}</div>
              <div class="t-2xl fw-black">${escapeHtml(cur[0])}</div>
              <div class="t-sm mono c-dim">${escapeHtml(cur[1].ipa || '')}</div>
              ${flashcardState.flipped
                ? `<div class="box-green" style="width:100%;margin-top:8px"><div class="t-md fw-black">${escapeHtml(cur[1].zh)}</div><div class="t-xs" style="margin-top:4px;opacity:.9">${escapeHtml(cur[1].tip || '')}</div></div>`
                : `<div class="t-xs c-dim" style="margin-top:10px">👆 點擊卡片翻面看中文與例句</div>`}
            </div>
            <div class="row" style="gap:8px">
              <button id="fc-speak" class="btn btn-3d btn-sky" style="flex:1" type="button">🔊 發音</button>
              <button id="fc-slow" class="btn btn-3d btn-amber-soft" type="button">🐢 慢速</button>
              <button id="fc-master" class="btn btn-3d ${mastered ? 'btn-slate' : 'btn-green'}" style="flex:1" type="button">${mastered ? '✓ 已熟' : '標記已熟'}</button>
            </div>
            <div class="row" style="gap:8px">
              <button id="fc-prev" class="btn btn-outline" style="flex:1" type="button">← 上一個</button>
              <button id="fc-next" class="btn btn-3d btn-indigo" style="flex:1" type="button">下一個 →</button>
            </div>`;
      } else {
        body = `
          <div class="card card-tight stack-sm">
            <div class="row" style="gap:8px">
              <input id="vocab-search" class="input" type="search" autocomplete="off" value="${escapeHtml(state.vocabQuery)}" placeholder="搜尋英文單字或中文釋義（共 ${Object.keys(VOCAB).length} 字）..." />
              <button id="start-flashcards" class="btn btn-3d btn-indigo btn-sm" style="flex-shrink:0" type="button">🃏 閃卡背單字</button>
            </div>
            <div class="row-wrap">
              <button data-vf="all" class="vf-b chip ${state.vocabFilter === 'all' ? 'active' : ''}" type="button">全部 (${Object.keys(VOCAB).length})</button>
              <button data-vf="unfamiliar" class="vf-b chip ${state.vocabFilter === 'unfamiliar' ? 'active' : ''}" type="button">待背 (${Object.keys(VOCAB).length - state.masteredVocab.length})</button>
              <button data-vf="mastered" class="vf-b chip ${state.vocabFilter === 'mastered' ? 'active-green' : ''}" type="button">已熟 (${state.masteredVocab.length})</button>
            </div>
          </div>
          <div id="vocab-grid-wrap">${renderVocabGridHtml()}</div>`;
      }
      c._renderVocabGrid = renderVocabGridHtml;
    } else if (sub === 'roleplay') {
      body = `<div class="grid-2">${ROLEPLAY.map((r, i) => `
        <div class="card stack-sm">
          <div class="row-between"><span style="font-size:28px">${r.avatar}</span><span class="pill pill-sky">${r.level}</span></div>
          <div class="fw-black t-md">${r.title}</div>
          <div class="t-xs c-muted">${r.partner} · ${r.desc}</div>
          <button data-rp="${i}" class="srp btn btn-3d btn-indigo btn-full btn-sm" type="button">開始商務對話 (+40 XP)</button>
        </div>`).join('')}</div>`;
    } else {
      body = `
        <div class="card stack-sm">
          <h2 class="t-md fw-black" style="margin:0">✅ 本 App 整合之免費合法開源題庫與語音</h2>
          <div class="box-green t-xs">
            <b>1. TOEIC Question Ocean（MIT License）</b><br />
            已整合 <b>${BANK.length.toLocaleString()} 題</b>涵蓋 Part 1–7 人工審校模擬題、25 張合法授權實景照片（含 Pexels 授權出處）、159 題閱讀證據句與誘答解析，以及 360+ 核心多益字彙。
          </div>
          <div class="box-sky t-xs">
            <b>2. 內建 5,000+ 零重複動態題庫</b><br />
            針對高頻 Part 5 詞性文法、商務字彙與 Part 2 聽力應答提供無上限組合抽題。
          </div>
          <div class="box-amber t-xs">
            <b>3. 雙引擎語音（真人辭典音檔 ＋ iOS 四國多口音男女雙聲道）</b><br />
            單字查詞自動串接免費開源 <b>Free Dictionary API</b> 真人錄音並離線快取；長篇 Part 1–4 聽力採用專為 iPhone Safari 優化的同步分段多語者引擎（美/英/澳/加＋男女聲分軌）。
          </div>
        </div>
        <div class="card stack-xs">
          <div class="fw-black t-sm">🔗 其他官方免費多益練習外連</div>
          <a class="box-muted t-xs fw-bold" href="https://www.toeic.com.tw/sample-test/toeic-listening-reading/sample01.html" target="_blank" rel="noopener">台灣多益官方 Part 1–7 題型範例 ↗</a>
          <a class="box-muted t-xs fw-bold" href="https://www.ets.org/toeic/test-takers/prepare.html" target="_blank" rel="noopener">ETS 官方多益備考手冊與示範題 ↗</a>
        </div>`;
    }

    c.innerHTML = `
      <div class="seg-bar">
        ${subTabs.map(([k, t]) => `<button data-sub="${k}" class="psub seg-btn ${sub === k ? (k === 'roleplay' ? 'active-max' : 'active') : ''}" type="button">${t}</button>`).join('')}
      </div>
      ${body}`;

    c.querySelectorAll('.psub').forEach((b) => (b.onclick = () => { state.practiceSubTab = b.dataset.sub; flashcardState = null; save(); renderReview(); }));
    c.querySelectorAll('.dp-chip').forEach((b) => (b.onclick = () => { state.drillPart = b.dataset.dp; save(); renderReview(); }));
    c.querySelectorAll('.dd-chip').forEach((b) => (b.onclick = () => { state.drillDiff = b.dataset.dd; save(); renderReview(); }));
    if ($('start-filtered-6')) $('start-filtered-6').onclick = () => startCustomDrill(state.drillPart, state.drillDiff, 6);
    if ($('start-filtered-12')) $('start-filtered-12').onclick = () => startCustomDrill(state.drillPart, state.drillDiff, 12);
    if ($('start-mini-mock')) $('start-mini-mock').onclick = startMiniMock;
    if ($('dyn-mix')) $('dyn-mix').onclick = () => launch({ mode: 'drill', title: '5,000 動態混合刷題', questions: sampleDynamic('all', 10, 3), xpReward: 60, replay: () => launch({ mode: 'drill', title: '5,000 動態混合刷題', questions: sampleDynamic('all', 10, 3), xpReward: 60 }) });
    if ($('dyn-lis')) $('dyn-lis').onclick = () => launch({ mode: 'drill', title: '5,000 動態聽力刷題', questions: sampleDynamic('listening', 10, 3), xpReward: 60, replay: () => launch({ mode: 'drill', title: '5,000 動態聽力刷題', questions: sampleDynamic('listening', 10, 3), xpReward: 60 }) });

    c.querySelectorAll('.rm-m').forEach((b) => (b.onclick = () => {
      const i = Number(b.dataset.rm);
      _lastMistake = { item: state.mistakes.splice(i, 1)[0], idx: i };
      state.todayReviews++;
      save(); updateHeader(); renderReview();
    }));
    if ($('undo-m-btn')) $('undo-m-btn').onclick = () => {
      if (_lastMistake) { state.mistakes.splice(_lastMistake.idx, 0, _lastMistake.item); _lastMistake = null; save(); updateHeader(); renderReview(); }
    };
    if ($('md-btn')) $('md-btn').onclick = startMistakeDrill;
    c.querySelectorAll('.srp').forEach((b) => (b.onclick = () => startRoleplay(Number(b.dataset.rp))));

    // Vocab bindings (updates ONLY #vocab-grid-wrap so iOS Safari keyboard & Zhuyin IME never flicker!)
    const bindVocabGridButtons = () => {
      const wrap = $('vocab-grid-wrap');
      if (!wrap) return;
      wrap.querySelectorAll('.vs-b').forEach((b) => (b.onclick = () => speakWord(b.dataset.vs, 0.96)));
      wrap.querySelectorAll('.vm-b').forEach((b) => (b.onclick = () => {
        const w = b.dataset.vm;
        state.masteredVocab = state.masteredVocab.includes(w) ? state.masteredVocab.filter((x) => x !== w) : [...state.masteredVocab, w];
        save(); renderReview();
      }));
    };
    bindVocabGridButtons();
    if ($('vocab-search')) {
      $('vocab-search').oninput = (e) => {
        state.vocabQuery = e.target.value;
        const wrap = $('vocab-grid-wrap');
        if (wrap && typeof c._renderVocabGrid === 'function') {
          wrap.innerHTML = c._renderVocabGrid();
          bindVocabGridButtons();
        }
      };
    }
    c.querySelectorAll('.vf-b').forEach((b) => (b.onclick = () => { state.vocabFilter = b.dataset.vf; save(); renderReview(); }));
    if ($('start-flashcards')) {
      $('start-flashcards').onclick = () => {
        const pool = Object.entries(VOCAB).filter(([k]) => state.vocabFilter === 'mastered' ? state.masteredVocab.includes(k) : state.vocabFilter === 'unfamiliar' ? !state.masteredVocab.includes(k) : true);
        flashcardState = { list: shuffle(pool), idx: 0, flipped: false };
        renderReview();
        if (flashcardState.list[0]) speakWord(flashcardState.list[0][0], 0.96);
      };
    }
    if (flashcardState) {
      if ($('fc-exit')) $('fc-exit').onclick = () => { stopAllAudio(); flashcardState = null; renderReview(); };
      if ($('fc-card')) $('fc-card').onclick = () => { flashcardState.flipped = !flashcardState.flipped; renderReview(); };
      const cur = flashcardState.list[flashcardState.idx];
      if (cur && $('fc-speak')) $('fc-speak').onclick = () => speakWord(cur[0], 0.96);
      if (cur && $('fc-slow')) $('fc-slow').onclick = () => speakWord(cur[0], 0.65);
      if (cur && $('fc-master')) $('fc-master').onclick = () => {
        const w = cur[0];
        state.masteredVocab = state.masteredVocab.includes(w) ? state.masteredVocab.filter((x) => x !== w) : [...state.masteredVocab, w];
        save(); renderReview();
      };
      if ($('fc-prev')) $('fc-prev').onclick = () => {
        flashcardState.idx = (flashcardState.idx - 1 + flashcardState.list.length) % flashcardState.list.length;
        flashcardState.flipped = false; renderReview();
        speakWord(flashcardState.list[flashcardState.idx][0], 0.96);
      };
      if ($('fc-next')) $('fc-next').onclick = () => {
        flashcardState.idx = (flashcardState.idx + 1) % flashcardState.list.length;
        flashcardState.flipped = false; renderReview();
        speakWord(flashcardState.list[flashcardState.idx][0], 0.96);
      };
    }
  }

  /* -------------------- Views 3–6: Quests, League, Shop, Stats -------------------- */
  function renderQuests() {
    const c = $('view-quests');
    c.innerHTML = `<div class="stack-sm">${dailyQuests().map(([id, t, cur, tgt, rw]) => {
      const done = cur >= tgt;
      const cl = state.claimedQuests.includes(id);
      const pct = Math.min(100, Math.round((cur / tgt) * 100));
      return `<div class="card card-tight row-between">
        <div style="flex:1" class="stack-xs">
          <div class="row-between t-sm fw-black"><span>${t}</span><span class="c-dim">${Math.min(cur, tgt)}/${tgt}</span></div>
          <div class="progress-track" style="height:10px"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <button data-cq="${id}" data-rw="${rw}" ${!done || cl ? 'disabled' : ''} class="cq btn btn-3d btn-sm ${cl ? 'btn-slate' : done ? 'btn-amber' : 'btn-slate'}" type="button">${cl ? '已領取 ✓' : `+${rw} 💎`}</button>
      </div>`;
    }).join('')}</div>`;
    c.querySelectorAll('.cq').forEach((b) => (b.onclick = () => {
      state.claimedQuests.push(b.dataset.cq);
      state.gems += Number(b.dataset.rw);
      save(); playTone('complete'); toast(`領取 +${b.dataset.rw} 💎`); renderTab();
    }));
  }

  function renderLeague() {
    const bd = [...BOTS.map(([n, a, x]) => ({ n, a, x, me: false })), { n: '你 (TOEIC Max)', a: '⭐', x: state.weeklyXp, me: true }].sort((a, b) => b.x - a.x);
    $('view-league').innerHTML = `<div class="card" style="padding:0;overflow:hidden">${bd.map((r, i) => `
      <div class="row-between" style="padding:14px 18px;${i ? 'border-top:1px solid var(--border);' : ''}${r.me ? 'background:var(--sky-soft);' : ''}">
        <div class="row" style="gap:12px">
          <span class="fw-black" style="width:22px;text-align:center">${i + 1}</span>
          <span class="t-lg">${r.a}</span>
          <span class="t-sm fw-black ${r.me ? 'c-sky' : ''}">${r.n}</span>
        </div>
        <span class="t-sm fw-black">${r.x} XP</span>
      </div>`).join('')}</div>`;
  }

  function renderShop() {
    const c = $('view-shop');
    c.innerHTML = `
      <div class="card max-gradient row-between">
        <div><div class="t-xs fw-black" style="color:#fde047">SUPER + MAX 全功能解鎖</div><div class="t-md fw-black">無限愛心 · 深度解析 · 角色扮演</div></div>
        <button id="t-max" class="btn btn-3d btn-sm" style="background:#4ade80;color:#052e16;border-bottom-color:#15803d" type="button">${state.isMaxMember ? '已啟用 ✓' : '開啟 Max'}</button>
      </div>
      <div class="card card-tight row-between">
        <div><div class="fw-black t-sm">愛心補滿 (${state.isMaxMember ? 'Max 無限 ∞' : `${state.hearts}/5`})</div><div class="t-xs c-muted">關閉 Max 時可補滿愛心</div></div>
        <button id="b-hp" ${state.isMaxMember || state.hearts >= 5 ? 'disabled' : ''} class="btn btn-3d btn-sm ${state.isMaxMember || state.hearts >= 5 ? 'btn-slate' : 'btn-rose'}" type="button">${state.isMaxMember ? '無限' : state.hearts >= 5 ? '已滿' : '100 💎'}</button>
      </div>
      <div class="card card-tight row-between">
        <div><div class="fw-black t-sm">雙倍經驗藥水 (15 分鐘)</div><div class="t-xs c-muted">所有關卡獲得 2 倍 XP</div></div>
        <button id="b-xp" ${boostOn() ? 'disabled' : ''} class="btn btn-3d btn-purple btn-sm" type="button">${boostOn() ? '生效中 ⚡' : '150 💎'}</button>
      </div>
      <div class="card card-tight row-between">
        <div><div class="fw-black t-sm">連勝凍結 (持有 ${state.streakFreezes}/2)</div><div class="t-xs c-muted">漏練一天自動保住連續天數</div></div>
        <button id="b-fr" ${state.streakFreezes >= 2 ? 'disabled' : ''} class="btn btn-3d btn-sky btn-sm" type="button">${state.streakFreezes >= 2 ? '已滿' : '200 💎'}</button>
      </div>`;
    $('t-max').onclick = () => { state.isMaxMember = !state.isMaxMember; if (state.isMaxMember) state.hearts = 5; save(); toast(state.isMaxMember ? '已開啟 Max 無限愛心 ∞' : '已切換一般 5 愛心模式'); renderTab(); };
    $('b-hp').onclick = () => { if (state.gems < 100) return toast('寶石不足'); state.gems -= 100; state.hearts = 5; save(); toast('愛心已補滿 ❤️'); renderTab(); };
    $('b-xp').onclick = () => { if (state.gems < 150) return toast('寶石不足'); state.gems -= 150; state.xpBoostUntil = Date.now() + 9e5; save(); toast('雙倍經驗啟動 ⚡'); renderTab(); };
    $('b-fr').onclick = () => { if (state.gems < 200) return toast('寶石不足'); state.gems -= 200; state.streakFreezes++; save(); toast('已裝備連勝凍結 ❄️'); renderTab(); };
  }

  function renderStats() {
    const c = $('view-stats');
    const av = pickBestVoice(resolveAccent());
    c.innerHTML = `
      <div class="card row-between" style="flex-wrap:wrap">
        <div>
          <div class="t-xs fw-black c-green">多益預估落點</div>
          <div class="t-2xl fw-black">${estScore()} <span class="t-sm c-dim">/ 990</span></div>
          <div class="t-xs c-muted">${state.hasTakenPlacement ? `聽力 ${state.placementListening} · 閱讀 ${state.placementReading}` : '尚未完成 12 題定級測驗'}</div>
        </div>
        <button id="rt-pt" class="btn btn-3d btn-green btn-sm" type="button">🎯 重新 12 題定級</button>
      </div>

      <div class="card stack-sm">
        <div class="row-between">
          <div>
            <div class="fw-black t-sm">📲 iOS 主畫面 App 與離線模式</div>
            <div class="t-xs c-muted">${IS_STANDALONE ? '已於主畫面獨立 App 模式執行 ✓' : '可加到 iPhone 主畫面全螢幕使用'} · 離線快取：${swReady ? '已就緒 ✓' : '準備中'}</div>
          </div>
          <button id="st-ios-guide" class="btn btn-outline btn-xs" type="button">安裝教學</button>
        </div>
        <hr class="divider" />
        <div class="row-between">
          <div><div class="fw-black t-sm">🌙 深色護眼模式</div><div class="t-xs c-muted">適合通勤與夜間刷題</div></div>
          <button id="st-dark" class="btn btn-sm ${state.darkMode ? 'btn-indigo' : 'btn-slate'}" type="button">${state.darkMode ? '已開啟 🌙' : '淺色 ☀️'}</button>
        </div>
        <div class="row-between">
          <div><div class="fw-black t-sm">🙈 Part 1 照片盲聽模式</div><div class="t-xs c-muted">比照真實考場，作答前隱藏選項文字</div></div>
          <button id="st-bp1" class="btn btn-sm ${state.blindPart1 ? 'btn-green' : 'btn-slate'}" type="button">${state.blindPart1 ? '盲聽中 ✓' : '顯示文字'}</button>
        </div>
        <div class="row-between">
          <div><div class="fw-black t-sm">🎧 Part 2 應答盲聽模式</div><div class="t-xs c-muted">搭配「問句＋ABC選項」練真實考場聽力</div></div>
          <button id="st-bp2" class="btn btn-sm ${state.blindPart2 ? 'btn-green' : 'btn-slate'}" type="button">${state.blindPart2 ? '盲聽中 ✓' : '顯示文字'}</button>
        </div>
      </div>

      <div class="card stack-sm">
        <div class="fw-black t-sm">目標多益分數</div>
        <div class="grid-4">${[550, 650, 750, 860].map((sc) => `<button data-tg="${sc}" class="tg-b chip ${state.targetScore === sc ? 'active-green' : ''}" type="button">${sc}</button>`).join('')}</div>
      </div>

      <div class="card stack-sm">
        <div class="row-between" style="flex-wrap:wrap">
          <div>
            <div class="fw-black t-sm">🔊 發音引擎與四國口音設定</div>
            <div id="voice-diag" class="t-xs c-muted">裝置：${IS_IOS ? 'iPhone/iPad (同步多聲道)' : '桌面瀏覽器'} · 語音：${av ? av.name : '系統預設'} · ${_lastVoiceStatus}</div>
          </div>
          <div class="row" style="gap:6px">
            <button id="tv1" class="btn btn-3d btn-sky btn-xs" type="button">🔊 1.0x 測試</button>
            <button id="tv-dlg" class="btn btn-3d btn-indigo btn-xs" type="button">👥 雙聲道測試</button>
          </div>
        </div>
        <div class="row-wrap">${Object.entries(ACCENTS).map(([k, v]) => `<button data-ac="${k}" class="ac-b chip ${state.accent === k ? 'active' : ''}" type="button">${v.label}</button>`).join('')}</div>
        <div class="box-amber t-xs">💡 iPhone 請關閉左側靜音開關（勿露橘色）。單字發音會優先使用免費真人辭典錄音，離線時自動切換 iOS 原生語音。</div>
      </div>

      <div class="card stack-sm">
        <div class="fw-black t-sm">💾 進度備份與還原（JSON）</div>
        <div class="row-wrap">
          <button id="exp-b" class="btn btn-3d btn-slate btn-sm" type="button">📋 複製備份碼</button>
          <button id="imp-t" class="btn btn-outline btn-sm" type="button">📥 貼上還原</button>
        </div>
        <div id="imp-box" class="hidden stack-xs">
          <textarea id="imp-txt" rows="3" class="input mono t-xs" placeholder="貼上備份 JSON..."></textarea>
          <button id="imp-ok" class="btn btn-3d btn-green btn-sm" type="button">確認還原</button>
        </div>
      </div>
      <div style="text-align:center;padding-bottom:6px"><button id="open-rst" class="btn btn-ghost btn-xs c-muted" style="text-decoration:underline" type="button">重設所有學習進度</button></div>`;

    $('rt-pt').onclick = startPlacement;
    $('st-ios-guide').onclick = () => $('ios-guide-modal').classList.remove('hidden');
    $('st-dark').onclick = () => { state.darkMode = !state.darkMode; applyTheme(); save(); renderStats(); };
    $('st-bp1').onclick = () => { state.blindPart1 = !state.blindPart1; save(); renderStats(); };
    $('st-bp2').onclick = () => { state.blindPart2 = !state.blindPart2; save(); renderStats(); };
    c.querySelectorAll('.tg-b').forEach((b) => (b.onclick = () => { state.targetScore = Number(b.dataset.tg); save(); toast(`目標已更新為 ${state.targetScore} 分`); renderStats(); }));
    $('tv1').onclick = () => { speakEnglish('Good morning! Welcome to your TOEIC listening practice.', 0.96); setTimeout(() => { if ($('voice-diag')) renderStats(); }, 450); };
    $('tv-dlg').onclick = () => { speakEnglish('W: Excuse me, has the quarterly meeting started yet? M: Not yet, it was moved to Conference Room B.', 0.96); };
    c.querySelectorAll('.ac-b').forEach((b) => (b.onclick = () => { state.accent = b.dataset.ac; save(); speakEnglish('Welcome to TOEIC Lingo Max.', 0.96); renderStats(); }));
    $('exp-b').onclick = async () => {
      const json = JSON.stringify(state);
      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(json);
        else { const ta = document.createElement('textarea'); ta.value = json; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); }
        toast('已複製進度備份碼！');
      } catch {
        $('imp-box').classList.remove('hidden'); $('imp-txt').value = json; $('imp-txt').select(); toast('已顯示備份碼，請手動複製');
      }
    };
    $('imp-t').onclick = () => $('imp-box').classList.toggle('hidden');
    $('imp-ok').onclick = () => {
      try {
        const p = JSON.parse($('imp-txt').value.trim());
        state = { ...DEF, ...p }; applyTheme(); save(); renderTab(); toast('進度還原成功 🎉');
      } catch { toast('備份碼格式錯誤'); }
    };
    $('open-rst').onclick = () => $('reset-modal').classList.remove('hidden');
  }

  /* -------------------- Lesson & Exam Runner -------------------- */
  function startTimer() {
    stopTimer();
    const s = Date.now();
    if (session) session.startedAt = s;
    const b = $('lesson-timer-badge');
    b.textContent = '00:00';
    b.classList.remove('hidden');
    _timerId = setInterval(() => {
      if (!session || session.finished) return;
      const sec = Math.floor((Date.now() - s) / 1000);
      b.textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }, 1000);
  }
  const stopTimer = () => { if (_timerId) { clearInterval(_timerId); _timerId = null; } };

  function launch(cfg) {
    if (!cfg.questions || !cfg.questions.length) return toast('此篩選條件目前無題目');
    if (!state.isMaxMember && state.hearts <= 0 && !['placement', 'unit_exam', 'mock'].includes(cfg.mode)) {
      $('hearts-modal').classList.remove('hidden');
      return;
    }
    session = {
      ...cfg,
      qIndex: 0,
      correctCount: 0,
      lCorrect: 0,
      lTotal: 0,
      rCorrect: 0,
      rTotal: 0,
      combo: 0,
      maxCombo: 0,
      checked: false,
      isCorrect: false,
      selectedOption: null,
      revealZh: false,
      revealBlind: false,
      finished: false,
      audioRate: 0.96
    };
    $('replay-session-btn').classList.add('hidden');
    $('lesson-overlay').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    startTimer();
    renderQuestion();
  }

  const startPlacement = () => {
    state.hasDismissedOnboarding = true;
    save();
    $('placement-intro-modal').classList.add('hidden');
    launch({ mode: 'placement', title: '12 題全真多益定級測驗', questions: buildPlacementSet(), xpReward: 80, lPts: 0, rPts: 0, replay: startPlacement });
  };
  const startMiniMock = () => launch({ mode: 'mock', title: '20 題全真迷你模考', questions: buildMiniMockSet(), xpReward: 120, replay: startMiniMock });
  const startCustomDrill = (part = 'all', diff = 'all', count = 6) => launch({
    mode: 'drill',
    title: `${part === 'all' ? '全題型' : PART_LABELS[part]} 刷題`,
    questions: sampleRealQuestions(part, diff, count),
    xpReward: count * 6,
    replay: () => startCustomDrill(part, diff, count)
  });
  const startUnitExam = (ui, jp = false) => {
    const u = UNITS[ui];
    const diff = ui === 0 ? '400' : ui <= 2 ? '600' : '800';
    const qs = [
      ...sampleRealQuestions(ui === 0 ? '1' : ui === 1 ? '3' : '4', diff, 3).slice(0, 3),
      ...sampleRealQuestions('2', diff, 1),
      ...sampleRealQuestions('5', diff, 2),
      ...sampleRealQuestions(ui >= 2 ? '7' : '6', diff, 2).slice(0, 2)
    ];
    launch({
      mode: 'unit_exam', isJump: jp, unitIdx: ui, unitId: u.id,
      title: jp ? `跳級考：解鎖 Unit ${ui + 2}` : `Unit ${ui + 1} 階級晉級考試`,
      questions: qs, xpReward: 100, replay: () => startUnitExam(ui, jp)
    });
  };
  const startLesson = (ui, li, leg = false) => {
    const l = UNITS[ui].lessons[li];
    launch({
      mode: leg ? 'legendary' : 'lesson',
      unitIdx: ui,
      lessonId: l.id,
      title: leg ? `傳奇挑戰：${l.title}` : l.title,
      questions: sampleRealQuestions(leg ? 'all' : l.part, l.diff, l.count),
      xpReward: leg ? l.xp * 2 : l.xp,
      replay: () => startLesson(ui, li, leg)
    });
  };

  function startMistakeDrill() {
    const qs = state.mistakes.map((m) => {
      if (BANK_BY_ID.has(m.id)) return randomizeQuestion(normalizeRealItem(BANK_BY_ID.get(m.id)));
      const mm = String(m.id || '').match(/^b5k_[gvl]_(\d+)$/);
      return mm ? randomizeQuestion(getDynamicQuestionByIndex(Number(mm[1]))) : null;
    }).filter(Boolean);
    if (!qs.length) return toast('目前沒有可特訓的錯題');
    launch({ mode: 'mistake_drill', title: '錯題消除特訓', questions: shuffle(qs), xpReward: qs.length * 10, replay: startMistakeDrill });
  }

  function startRoleplay(idx) {
    const rp = ROLEPLAY[idx];
    session = { mode: 'roleplay', rp, title: `AI 對話：${rp.title}`, tIdx: 0, sel: null, checked: false, score: 0, finished: false, replay: () => startRoleplay(idx) };
    stopTimer();
    $('lesson-timer-badge').classList.add('hidden');
    $('replay-session-btn').classList.add('hidden');
    $('lesson-overlay').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderRoleplay();
  }

  function renderRoleplay() {
    const rp = session.rp;
    const t = rp.turns[session.tIdx];
    $('lesson-progress-bar').style.width = `${Math.round((session.tIdx / rp.turns.length) * 100)}%`;
    $('lesson-hearts-wrap').classList.add('hidden');
    $('combo-banner').classList.add('hidden');
    $('lesson-mode-badge').textContent = '✨ 商務對話';
    $('lesson-mode-badge').classList.remove('hidden');
    const b = $('lesson-body');
    b.innerHTML = `
      <div class="stack-md pop-in">
        <div class="box-indigo row" style="align-items:flex-start;gap:12px">
          <span style="font-size:32px">${rp.avatar}</span>
          <div style="flex:1">
            <div class="t-xs fw-black" style="color:var(--indigo)">${rp.partner}</div>
            <div class="t-md fw-bold" style="margin-top:2px">${renderInteractiveText(t.p)}</div>
            <div class="t-xs c-muted" style="margin-top:4px">${escapeHtml(t.pZ)}</div>
          </div>
          <div class="stack-xs">
            <button id="rp1" class="btn btn-xs btn-sky" type="button">🔊 1.0x</button>
            <button id="rp06" class="btn btn-xs btn-amber-soft" type="button">🐢 0.7x</button>
          </div>
        </div>
        <div class="stack-sm">
          ${t.ch.map((ch, i) => `<button data-ro="${i}" ${session.checked ? 'disabled' : ''} class="ro option-btn ${session.sel === i ? 'selected' : ''}" type="button"><span class="option-letter">${LETTERS[i]}</span><span style="flex:1">${escapeHtml(ch[0])}</span></button>`).join('')}
        </div>
      </div>`;
    $('rp1').onclick = () => speakEnglish(t.p, 0.96);
    $('rp06').onclick = () => speakEnglish(t.p, 0.72);
    b.querySelectorAll('.ro').forEach((x) => (x.onclick = () => {
      session.sel = Number(x.dataset.ro);
      speakEnglish(t.ch[session.sel][0], 0.96);
      renderRoleplay();
    }));
    const btn = $('lesson-action-btn');
    $('explain-answer-btn').classList.add('hidden');
    $('lesson-footer').className = 'lesson-footer';
    if (!session.checked) {
      $('feedback-area').innerHTML = '<div class="t-xs c-dim">點擊選項可試聽發音</div>';
      btn.textContent = '送出回覆';
      btn.disabled = session.sel === null;
      btn.className = `btn btn-3d ${session.sel !== null ? 'btn-indigo' : 'btn-slate'}`;
    } else {
      const ch = t.ch[session.sel];
      $('feedback-area').innerHTML = `<div class="t-sm fw-bold">✨ ${ch[1]} (${ch[3]}分)：${ch[2]}</div>`;
      btn.textContent = session.tIdx + 1 === rp.turns.length ? '完成對話' : '下一回合';
      btn.disabled = false;
      btn.className = 'btn btn-3d btn-green';
    }
  }

  function renderTranscript(audioText) {
    const turns = parseDialogueTurns(audioText);
    if (turns.length >= 2) {
      return `<div class="stack-xs">${turns.map((t, i) => `
        <div data-turn="${i}" class="dialogue-turn" role="button" tabindex="0">
          <span class="speaker-badge ${t.gender === 'W' ? 'speaker-w' : 'speaker-m'}">${t.gender === 'W' ? '👩 女' : '👨 男'}</span>
          <div style="flex:1">${renderInteractiveText(t.text)}</div>
        </div>`).join('')}</div>`;
    }
    return `<div class="t-sm fw-bold">${renderInteractiveText(audioText)}</div>`;
  }

  function renderQuestion() {
    const q = session.questions[session.qIndex];
    $('lesson-progress-bar').style.width = `${Math.round((session.qIndex / session.questions.length) * 100)}%`;
    $('lesson-hearts-wrap').classList.toggle('hidden', ['placement', 'unit_exam', 'mock'].includes(session.mode));
    const mb = $('lesson-mode-badge');
    const mLbl = { placement: '🎯 12 題定級', unit_exam: '🏆 晉級考 ≥80%', legendary: '👑 傳奇挑戰', mock: '⏱️ 20 題模考' }[session.mode];
    if (mLbl) { mb.textContent = mLbl; mb.classList.remove('hidden'); } else mb.classList.add('hidden');
    if (session.combo >= 2) { $('combo-text').textContent = `連對 ${session.combo} 題！`; $('combo-banner').classList.remove('hidden'); }
    else $('combo-banner').classList.add('hidden');

    const showZh = Boolean(session.revealZh || session.checked);
    const isBlindP1 = q.part === '1' && state.blindPart1 && !session.checked && !session.revealBlind;
    const isBlindP2 = q.part === '2' && state.blindPart2 && !session.checked && !session.revealBlind;
    const isBlind = isBlindP1 || isBlindP2;
    const isDialogue = parseDialogueTurns(q.audioText).length >= 2;
    const prevSameGroup = session.qIndex > 0 && q.groupId && session.questions[session.qIndex - 1]?.groupId === q.groupId;
    const b = $('lesson-body');

    b.innerHTML = `
      <div class="stack-md pop-in">
        <div class="row-between" style="flex-wrap:wrap">
          <span class="pill pill-muted">${escapeHtml(q.tag)} · ${session.qIndex + 1}/${session.questions.length}</span>
          <div class="row" style="gap:6px">
            ${prevSameGroup ? '<span class="pill pill-sky">同題組續題</span>' : ''}
            ${q.difficulty ? `<span class="pill ${q.difficulty === '800' ? 'pill-amber' : q.difficulty === '600' ? 'pill-sky' : 'pill-score'}">${q.difficulty} 分級</span>` : ''}
          </div>
        </div>

        ${q.image ? `<div class="part1-frame"><img src="./${escapeHtml(q.image)}" alt="${escapeHtml(q.imageAlt)}" loading="eager" /></div>` : ''}

        ${q.passage ? `<div class="passage-box">${renderInteractiveText(q.passage, session.checked && q.evidence ? q.evidence : '')}</div>` : ''}

        ${q.type === 'listening' && q.audioText ? `
          <div class="audio-panel">
            <div class="audio-status">
              <div class="row">
                <div id="audio-wave" class="wave-bars"><span></span><span></span><span></span><span></span></div>
                <span id="audio-status-text">${isDialogue ? '雙聲道對話已就緒，點擊播放' : '聽力題目已就緒，點擊播放'}</span>
              </div>
              <button id="audio-stop-btn" class="btn btn-xs btn-rose hidden" type="button">⏹ 停止</button>
            </div>
            <div class="row-wrap">
              <button id="p1x" class="btn btn-3d btn-sky btn-sm" type="button">🔊 1.0x 考場</button>
              ${q.part === '2' ? '<button id="p2-full" class="btn btn-3d btn-indigo btn-sm" type="button">🎧 問句＋ABC選項</button>' : ''}
              <button id="p85" class="btn btn-3d btn-outline btn-sm" type="button">0.85x</button>
              <button id="p65" class="btn btn-3d btn-amber-soft btn-sm" type="button">🐢 0.65x</button>
              <button id="p115" class="btn btn-3d btn-outline btn-sm" type="button">⚡ 1.15x</button>
            </div>
            <div class="row-wrap">
              ${Object.entries(ACCENTS).map(([k, v]) => `<button data-ia="${k}" class="ia btn btn-xs ${state.accent === k ? 'btn-sky' : 'btn-outline'}" type="button">${v.label}</button>`).join('')}
            </div>
            ${session.checked ? `
              <div class="box-sky stack-xs">
                <div class="row-between">
                  <span class="t-xs fw-black">🎧 聽力逐字稿${isDialogue ? '（點任一句可單句重播）' : ''}</span>
                  ${['1', '2'].includes(q.part) ? `<button id="play-ans-btn" class="btn btn-xs btn-green" type="button">🔊 聽正解發音</button>` : ''}
                </div>
                ${renderTranscript(q.audioText)}
                ${q.audioTranslation ? `<div class="t-xs c-muted" style="border-top:1px solid var(--sky-border);padding-top:6px">🌐 ${escapeHtml(q.audioTranslation)}</div>` : ''}
              </div>` : ''}
          </div>` : ''}

        <h2 class="t-lg fw-black" style="margin:0;line-height:1.45;white-space:pre-line">${renderInteractiveText(q.prompt)}</h2>

        <div class="row-between" style="flex-wrap:wrap">
          <span class="t-xs fw-bold c-amber">👆 點擊橘色虛線單字可即時查詞發音</span>
          <div class="row" style="gap:6px">
            ${((q.part === '1' && state.blindPart1) || (q.part === '2' && state.blindPart2)) && !session.checked ? `<button id="toggle-blind-btn" class="btn btn-xs btn-outline" type="button">${session.revealBlind ? '🙈 切回盲聽' : '👁 顯示選項文字'}</button>` : ''}
            ${q.zhTranslation && (!q.audioText || session.checked) ? `<button id="tz-b" class="btn btn-xs ${showZh ? 'btn-green' : 'btn-outline'}" type="button">🌐 ${showZh ? '隱藏翻譯' : '中文翻譯'}</button>` : ''}
          </div>
        </div>

        ${q.zhTranslation && showZh && !q.audioText ? `<div class="box-green t-xs fw-bold">🌐 ${escapeHtml(q.zhTranslation)}</div>` : ''}
        ${session.checked && q.evidence ? `<div class="box-amber t-xs"><b>📌 原文證據定位（${escapeHtml(q.evidenceLocation || '關鍵句')}）：</b>已於上方文章黃底標出</div>` : ''}

        <div class="stack-sm">
          ${q.options.map((o, i) => {
            const sel = session.selectedOption === i;
            let cls = sel ? 'selected' : '';
            if (session.checked) cls = i === q.answer ? 'is-correct' : sel ? 'is-wrong' : '';
            return `<button data-o="${i}" ${session.checked ? 'disabled' : ''} class="opt option-btn ${cls}" type="button">
              <span class="option-letter">${LETTERS[i] || i + 1}</span>
              <span style="flex:1">${isBlind ? `選項 (${LETTERS[i]}) — 請聽語音作答` : escapeHtml(o)}</span>
            </button>`;
          }).join('')}
        </div>
      </div>`;

    if ($('tz-b')) $('tz-b').onclick = () => { session.revealZh = !session.revealZh; renderQuestion(); };
    if ($('toggle-blind-btn')) $('toggle-blind-btn').onclick = () => { session.revealBlind = !session.revealBlind; renderQuestion(); };
    if ($('audio-stop-btn')) $('audio-stop-btn').onclick = stopAllAudio;
    if ($('p1x')) $('p1x').onclick = () => speakEnglish(q.audioText, 0.96);
    if ($('p2-full')) $('p2-full').onclick = () => {
      const segs = [
        { text: q.audioText, gender: 'W', label: '問句', pauseAfter: 650 },
        ...q.options.map((opt, idx) => ({ text: `${LETTERS[idx]}. ${opt}`, gender: 'M', label: `選項 ${LETTERS[idx]}`, pauseAfter: 450 }))
      ];
      speakSegments(segs, 0.96);
    };
    if ($('p85')) $('p85').onclick = () => speakEnglish(q.audioText, 0.85);
    if ($('p65')) $('p65').onclick = () => speakEnglish(q.audioText, 0.65);
    if ($('p115')) $('p115').onclick = () => speakEnglish(q.audioText, 1.15);
    if ($('play-ans-btn')) $('play-ans-btn').onclick = () => speakEnglish(q.options[q.answer], 0.95);
    b.querySelectorAll('.ia').forEach((x) => (x.onclick = () => { state.accent = x.dataset.ia; save(); speakEnglish(q.audioText, 0.96); renderQuestion(); }));
    b.querySelectorAll('.dialogue-turn').forEach((el) => (el.onclick = () => {
      const turns = parseDialogueTurns(q.audioText);
      const t = turns[Number(el.dataset.turn)];
      if (t) speakSegments([{ text: t.text, gender: t.gender, turnIdx: Number(el.dataset.turn), label: t.gender === 'W' ? '👩 女聲' : '👨 男聲' }], 0.95);
    }));
    b.querySelectorAll('.opt').forEach((x) => (x.onclick = () => {
      if (!session.checked) { session.selectedOption = Number(x.dataset.o); renderQuestion(); }
    }));

    updateFooter();
  }

  function updateFooter() {
    const q = session.questions[session.qIndex];
    const ft = $('lesson-footer');
    const fb = $('feedback-area');
    const btn = $('lesson-action-btn');
    const exp = $('explain-answer-btn');

    if (!session.checked) {
      exp.classList.add('hidden');
      ft.className = 'lesson-footer';
      fb.innerHTML = '<div class="t-xs c-dim">選擇答案後點「檢查答案」（電腦可用 1–4 鍵）</div>';
      const ok = session.selectedOption !== null;
      btn.textContent = '檢查答案';
      btn.disabled = !ok;
      btn.className = `btn btn-3d ${ok ? 'btn-green' : 'btn-slate'}`;
    } else {
      if (state.isMaxMember) exp.classList.remove('hidden');
      ft.className = `lesson-footer ${session.isCorrect ? 'correct' : 'wrong'}`;
      fb.innerHTML = `<div class="t-sm fw-bold ${session.isCorrect ? 'c-green' : 'c-rose'}">
        <span class="fw-black">${session.isCorrect ? '✅ 答對了！' : `❌ 正解：(${LETTERS[q.answer]}) ${escapeHtml(q.options[q.answer])}`}</span>
        <div class="t-xs" style="margin-top:2px;color:var(--text-2)">${escapeHtml(q.explanation)}</div>
      </div>`;
      btn.textContent = session.qIndex + 1 === session.questions.length ? '查看成績結果' : '繼續下一題 →';
      btn.disabled = false;
      btn.className = `btn btn-3d ${session.isCorrect ? 'btn-green' : 'btn-rose'}`;
    }
  }

  function openExplain() {
    if (!session?.questions) return;
    const q = session.questions[session.qIndex];
    const words = [];
    const seen = new Set();
    ([q.passage || '', q.prompt || '', q.audioText || '', ...(q.options || [])].join(' ').match(/[A-Za-z]+/g) || []).forEach((w) => {
      const e = lookupWord(w);
      if (e && !seen.has(e.key)) { seen.add(e.key); words.push(e); }
    });
    words.sort((a, b) => Number(state.masteredVocab.includes(a.key)) - Number(state.masteredVocab.includes(b.key)));

    const b = $('explain-modal-body');
    b.innerHTML = `
      ${q.passage ? `<div class="box-muted t-xs" style="white-space:pre-line;max-height:170px;overflow-y:auto">${renderInteractiveText(q.passage, q.evidence || '')}</div>` : ''}
      <div class="box-muted stack-xs">
        <div class="t-sm fw-bold">${renderInteractiveText(q.prompt)}</div>
        ${q.zhTranslation ? `<div class="box-green t-xs fw-bold">🌐 ${escapeHtml(q.zhTranslation)}</div>` : ''}
        ${q.audioText ? `<div class="box-sky stack-xs"><div class="t-xs fw-bold">🎧 ${renderInteractiveText(q.audioText)}</div><div class="row"><button id="es1" class="btn btn-xs btn-sky" type="button">🔊 1.0x</button><button id="es06" class="btn btn-xs btn-amber-soft" type="button">🐢 0.65x</button></div></div>` : ''}
      </div>
      <div class="stack-xs">
        <div class="t-xs fw-black c-muted">逐選項診斷分析</div>
        ${q.options.map((o, i) => {
          const isAns = i === q.answer;
          const isSelWrong = !session.isCorrect && i === session.selectedOption;
          const note = Array.isArray(q.choiceNotes) && q.choiceNotes[i] ? q.choiceNotes[i] : '';
          return `<div class="${isAns ? 'box-green' : isSelWrong ? 'box-rose' : 'box-muted'} t-xs">
            <div class="row-between fw-black"><span>(${LETTERS[i]}) ${escapeHtml(o)}</span><span>${isAns ? '✅ 正解' : isSelWrong ? '❌ 你的選擇' : ''}</span></div>
            ${note ? `<div style="margin-top:3px;opacity:.92">${escapeHtml(note)}</div>` : ''}
          </div>`;
        }).join('')}
      </div>
      <div class="box-indigo t-sm"><b>💡 核心考點：</b>${escapeHtml(q.explanation)}</div>
      ${q.evidence ? `<div class="box-amber t-xs"><b>📌 原文證據（${escapeHtml(q.evidenceLocation || '重點句')}）：</b>「${escapeHtml(q.evidence)}」</div>` : ''}
      ${words.length ? `
        <div class="stack-xs">
          <div class="row-between">
            <span class="t-xs fw-black c-amber">本題核心單字 (${words.length})</span>
            ${_lastVocab ? `<button id="exp-uv" class="btn btn-xs btn-slate" type="button">↩️ 復原「${escapeHtml(_lastVocab.w)}」</button>` : ''}
          </div>
          ${words.slice(0, 12).map((w) => {
            const m = state.masteredVocab.includes(w.key);
            return `<div class="card card-tight row-between" style="align-items:flex-start;opacity:${m ? 0.72 : 1}">
              <div>
                <div class="t-sm fw-black">${escapeHtml(w.key)} <span class="t-xs mono c-dim">${escapeHtml(w.ipa)}</span> <span class="t-xs c-green">${escapeHtml(w.zh)}</span></div>
                <div class="t-xs c-muted">${escapeHtml(w.tip)}</div>
              </div>
              <div class="stack-xs" style="flex-shrink:0">
                <button data-esw="${escapeHtml(w.key)}" class="esw btn btn-xs btn-sky" type="button">🔊</button>
                <button data-em="${escapeHtml(w.key)}" class="em btn btn-xs ${m ? 'btn-slate' : 'btn-green'}" type="button">${m ? '已熟' : '標記'}</button>
              </div>
            </div>`;
          }).join('')}
        </div>` : ''}`;

    if ($('es1')) $('es1').onclick = () => speakEnglish(q.audioText, 0.96);
    if ($('es06')) $('es06').onclick = () => speakEnglish(q.audioText, 0.65);
    b.querySelectorAll('.esw').forEach((x) => (x.onclick = () => speakWord(x.dataset.esw, 0.96)));
    b.querySelectorAll('.em').forEach((x) => (x.onclick = () => {
      const w = x.dataset.em;
      const was = state.masteredVocab.includes(w);
      state.masteredVocab = was ? state.masteredVocab.filter((k) => k !== w) : [...state.masteredVocab, w];
      _lastVocab = { w, was };
      save(); openExplain(); renderQuestion();
    }));
    if ($('exp-uv')) $('exp-uv').onclick = () => {
      if (!_lastVocab) return;
      const { w, was } = _lastVocab;
      state.masteredVocab = was ? [...new Set([...state.masteredVocab, w])] : state.masteredVocab.filter((k) => k !== w);
      _lastVocab = null; save(); openExplain(); renderQuestion();
    };
    $('explain-modal').classList.remove('hidden');
  }

  function openWordPopup(key) {
    const e = lookupWord(key);
    if (!e) return;
    $('wp-word').textContent = e.key;
    $('wp-pos').textContent = e.pos || 'TOEIC';
    $('wp-ipa').textContent = e.ipa || '';
    $('wp-zh').textContent = e.zh;
    $('wp-tip').textContent = e.tip || '多益高頻核心字彙';
    $('wp-audio-source').textContent = '載入語音中...';
    const upd = () => { $('wp-toggle-master').textContent = state.masteredVocab.includes(e.key) ? '↩️ 取消已熟' : '✓ 標記已熟'; };
    upd();
    $('wp-play-1x').onclick = () => speakWord(e.key, 0.96, (s) => { $('wp-audio-source').textContent = `語音來源：${s}`; });
    $('wp-play-05x').onclick = () => speakWord(e.key, 0.65, (s) => { $('wp-audio-source').textContent = `語音來源：${s}`; });
    $('wp-toggle-master').onclick = () => {
      const was = state.masteredVocab.includes(e.key);
      state.masteredVocab = was ? state.masteredVocab.filter((k) => k !== e.key) : [...state.masteredVocab, e.key];
      _lastVocab = { w: e.key, was };
      save(); upd();
      if (session && session.mode !== 'roleplay') renderQuestion();
      if (!$('explain-modal').classList.contains('hidden')) openExplain();
    };
    $('word-popup-modal').classList.remove('hidden');
    speakWord(e.key, 0.96, (s) => { $('wp-audio-source').textContent = `語音來源：${s}`; });
  }

  function handleAction() {
    if (!session) return;
    if (session.mode === 'roleplay') {
      const rp = session.rp;
      if (!session.checked) {
        session.checked = true;
        session.score += rp.turns[session.tIdx].ch[session.sel][3];
        playTone('correct');
        renderRoleplay();
      } else if (session.tIdx + 1 < rp.turns.length) {
        session.tIdx++; session.sel = null; session.checked = false; renderRoleplay();
      } else {
        state.xp += 40; state.weeklyXp += 40; state.todayXp += 40; state.todayReviews++; state.gems += 25;
        touchStreak(); save();
        showFinish('AI 商務對話通關！', 40, 25, Math.round(session.score / rp.turns.length));
      }
      return;
    }

    const q = session.questions[session.qIndex];
    if (!session.checked) {
      stopAllAudio();
      const ok = session.selectedOption === q.answer;
      session.checked = true;
      session.isCorrect = ok;
      if (q.skill === 'listening') { session.lTotal++; if (ok) session.lCorrect++; }
      else { session.rTotal++; if (ok) session.rCorrect++; }

      if (q.id && !state.seenQuestions.includes(q.id)) state.seenQuestions.push(q.id);
      if (ok) {
        session.correctCount++;
        session.combo++;
        session.maxCombo = Math.max(session.maxCombo, session.combo);
        if (session.mode === 'placement') {
          if (q.skill === 'listening') session.lPts += q.weight;
          else session.rPts += q.weight;
        }
        if (session.mode === 'mistake_drill') {
          state.mistakes = state.mistakes.filter((m) => m.id !== q.id);
          state.todayReviews++;
        }
        playTone('correct');
      } else {
        session.combo = 0;
        playTone('wrong');
        if (!state.isMaxMember && !['placement', 'unit_exam', 'mock'].includes(session.mode)) {
          state.hearts = Math.max(0, state.hearts - 1);
        }
        if (!state.mistakes.some((m) => m.id === q.id)) {
          state.mistakes.push({
            id: q.id,
            tag: q.tag,
            prompt: q.prompt + (q.audioText ? `\n(${q.audioText.slice(0, 140)})` : ''),
            correctText: q.options[q.answer],
            explanation: q.explanation
          });
        }
      }
      save(); updateHeader(); renderQuestion();
    } else {
      if (!state.isMaxMember && state.hearts <= 0 && !['placement', 'unit_exam', 'mock'].includes(session.mode)) {
        stopAllAudio(); stopTimer(); $('lesson-overlay').classList.add('hidden'); document.body.style.overflow = ''; $('hearts-modal').classList.remove('hidden'); session = null; return;
      }
      if (session.qIndex + 1 < session.questions.length) {
        stopAllAudio();
        session.qIndex++;
        session.checked = false;
        session.selectedOption = null;
        session.revealZh = false;
        session.revealBlind = false;
        renderQuestion();
        $('lesson-body').scrollTop = 0;
      } else {
        finishSession();
      }
    }
  }

  function finishSession() {
    const tot = session.questions.length;
    const acc = Math.round((session.correctCount / tot) * 100);
    const xp = session.xpReward * (boostOn() ? 2 : 1);
    const gems = session.mode === 'placement' || session.mode === 'mock' ? 60 : 25;
    state.xp += xp; state.weeklyXp += xp; state.todayXp += xp; state.gems += gems;
    state.maxComboToday = Math.max(state.maxComboToday, session.maxCombo);
    state.todayLessons++;
    touchStreak();

    let head = '練習完成！';
    let sub = '';
    if (session.mode === 'placement') {
      const eL = Math.min(495, Math.round((105 + session.lPts) / 5) * 5);
      const eR = Math.min(495, Math.round((105 + session.rPts) / 5) * 5);
      state.hasTakenPlacement = true;
      state.placementListening = eL;
      state.placementReading = eR;
      state.placementScore = Math.min(990, eL + eR);
      head = `多益預估落點：${state.placementScore} 分`;
      sub = `聽力約 ${eL} 分 · 閱讀約 ${eR} 分`;
    } else if (session.mode === 'mock') {
      const lPct = session.lTotal ? Math.round((session.lCorrect / session.lTotal) * 100) : 0;
      const rPct = session.rTotal ? Math.round((session.rCorrect / session.rTotal) * 100) : 0;
      head = `20 題迷你模考完成 (${acc}%)`;
      sub = `聽力 ${session.lCorrect}/${session.lTotal} (${lPct}%) · 閱讀 ${session.rCorrect}/${session.rTotal} (${rPct}%)`;
    } else if (session.mode === 'unit_exam') {
      if (acc >= 80) {
        if (!state.passedUnitExams.includes(session.unitId)) state.passedUnitExams.push(session.unitId);
        if (session.isJump) UNITS[session.unitIdx].lessons.forEach((l) => { if (!state.completedLessons.includes(l.id)) state.completedLessons.push(l.id); });
        head = `🎉 晉級考通過 (${acc}%)！已解鎖下一階`;
      } else {
        head = `未達 80% 及格線 (${acc}%)，複習後再戰！`;
      }
    } else if (session.mode === 'lesson' || session.mode === 'legendary') {
      if (!state.completedLessons.includes(session.lessonId)) state.completedLessons.push(session.lessonId);
      if (session.mode === 'legendary' && acc >= 66 && !state.legendaryLessons.includes(session.lessonId)) {
        state.legendaryLessons.push(session.lessonId);
        head = '👑 傳奇挑戰制霸！';
      }
    }
    save(); updateHeader(); showFinish(head, xp, gems, acc, sub);
  }

  function showFinish(head, xp, gems, acc, sub = '') {
    stopAllAudio();
    stopTimer();
    session.finished = true;
    playTone('complete');
    fireConfetti();
    $('lesson-progress-bar').style.width = '100%';
    $('explain-answer-btn').classList.add('hidden');
    $('lesson-footer').className = 'lesson-footer';
    $('feedback-area').innerHTML = '';
    if (session.replay) $('replay-session-btn').classList.remove('hidden');
    $('lesson-body').innerHTML = `
      <div class="stack-md pop-in" style="text-align:center;padding:32px 0">
        <div style="font-size:58px">🏆</div>
        <div>
          <h2 class="t-xl fw-black" style="margin:0">${escapeHtml(head)}</h2>
          ${sub ? `<p class="t-sm fw-bold c-sky" style="margin:6px 0 0">${escapeHtml(sub)}</p>` : ''}
        </div>
        <div class="grid-3" style="max-width:420px;margin:0 auto;width:100%">
          <div class="box-amber"><div class="t-xs fw-black">經驗值</div><div class="t-lg fw-black">+${xp}</div></div>
          <div class="box-sky"><div class="t-xs fw-black">寶石</div><div class="t-lg fw-black">+${gems} 💎</div></div>
          <div class="box-green"><div class="t-xs fw-black">正確率</div><div class="t-lg fw-black">${acc}%</div></div>
        </div>
      </div>`;
    const btn = $('lesson-action-btn');
    btn.textContent = '回到主畫面';
    btn.disabled = false;
    btn.className = 'btn btn-3d btn-sky';
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    $$('.nav-tab,.nav-tab-mobile').forEach((b) => (b.onclick = () => { state.activeTab = b.dataset.tab; save(); renderTab(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    $('header-score-pill').onclick = () => (state.hasTakenPlacement ? (state.activeTab = 'stats', save(), renderTab()) : startPlacement());
    $('toggle-sound-btn').onclick = () => { state.soundEnabled = !state.soundEnabled; save(); updateHeader(); };
    $('open-ios-guide-btn').onclick = () => $('ios-guide-modal').classList.remove('hidden');
    $('dismiss-ios-banner-btn').onclick = () => { state.dismissedIosBanner = true; save(); updateHeader(); };
    $('close-ios-guide-btn').onclick = $('ok-ios-guide-btn').onclick = () => $('ios-guide-modal').classList.add('hidden');
    $('start-placement-btn').onclick = startPlacement;
    $('skip-placement-btn').onclick = () => { state.hasDismissedOnboarding = true; save(); $('placement-intro-modal').classList.add('hidden'); };
    $('explain-answer-btn').onclick = openExplain;
    $('replay-session-btn').onclick = () => { const fn = session?.replay; if (fn) fn(); };
    $('close-guidebook-btn').onclick = () => $('guidebook-modal').classList.add('hidden');
    $('close-explain-btn').onclick = () => { stopAllAudio(); $('explain-modal').classList.add('hidden'); };
    $('close-word-popup-btn').onclick = () => { stopAllAudio(); $('word-popup-modal').classList.add('hidden'); };
    $('refill-hearts-free').onclick = () => { state.hearts = 5; save(); updateHeader(); $('hearts-modal').classList.add('hidden'); toast('已補滿 5 顆愛心 ❤️'); };
    $('close-hearts-modal').onclick = () => $('hearts-modal').classList.add('hidden');
    $('cancel-reset-btn').onclick = () => $('reset-modal').classList.add('hidden');
    $('confirm-reset-btn').onclick = () => { state = { ...DEF }; applyTheme(); save(); $('reset-modal').classList.add('hidden'); renderTab(); $('placement-intro-modal').classList.remove('hidden'); };
    $('exit-lesson-btn').onclick = () => { stopAllAudio(); stopTimer(); $('lesson-overlay').classList.add('hidden'); document.body.style.overflow = ''; session = null; renderTab(); };
    $('lesson-action-btn').onclick = () => {
      if (!session) return;
      if (session.finished) { stopAllAudio(); stopTimer(); $('lesson-overlay').classList.add('hidden'); document.body.style.overflow = ''; session = null; renderTab(); }
      else handleAction();
    };
    $$('[data-close-backdrop]').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) { stopAllAudio(); m.classList.add('hidden'); } }));
    document.addEventListener('click', (e) => {
      const tok = e.target.closest?.('.word-token');
      if (tok?.dataset.lookup) { e.stopPropagation(); openWordPopup(tok.dataset.lookup); }
    });
    document.addEventListener('keydown', (e) => {
      const openModals = ['word-popup-modal', 'explain-modal', 'guidebook-modal', 'ios-guide-modal', 'hearts-modal', 'reset-modal'].filter((id) => !$(id).classList.contains('hidden'));
      if (e.key === 'Escape' && openModals.length) { stopAllAudio(); $(openModals[0]).classList.add('hidden'); return; }
      if (openModals.length || !session || $('lesson-overlay').classList.contains('hidden')) return;
      if (session.mode !== 'roleplay' && !session.checked && !session.finished) {
        const n = Number(e.key);
        if (n >= 1 && n <= session.questions[session.qIndex].options.length) { session.selectedOption = n - 1; renderQuestion(); }
      }
      if (e.key === 'Enter' && !$('lesson-action-btn').disabled) $('lesson-action-btn').click();
    });
  }

  /* -------------------- Bootstrap & Offline Service Worker -------------------- */
  async function init() {
    loadState();
    bindEvents();
    renderTab();

    // Load 1,443 MIT Part 1-7 Bank + 427 Vocab Dictionary
    try {
      const [bRes, vRes] = await Promise.all([fetch('./data/bank.json'), fetch('./data/vocab.json')]);
      if (bRes.ok) {
        BANK = await bRes.json();
        BANK_BY_ID = new Map(BANK.map((q) => [q.id, q]));
        bankLoaded = true;
      }
      if (vRes.ok) VOCAB = await vRes.json();
    } catch {
      // Gracefully falls back to built-in 5,000 dynamic bank
    }

    renderTab();
    if (!state.hasTakenPlacement && !state.hasDismissedOnboarding) {
      $('placement-intro-modal').classList.remove('hidden');
    }

    // Register Offline Service Worker & silently precache Part 1 images
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        swReady = true;
        renderTab();
        const imgs = [...new Set(BANK.filter((q) => q.img).map((q) => `./${q.img}`))];
        if (imgs.length && reg.active) reg.active.postMessage({ type: 'PRECACHE_PART1', urls: imgs });
        navigator.serviceWorker.ready.then((r) => {
          swReady = true;
          if (imgs.length && r.active) r.active.postMessage({ type: 'PRECACHE_PART1', urls: imgs });
        });
      }).catch(() => {});
    }
  }

  init();
})();
