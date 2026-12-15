/* TOEIC Lingo Max v3.0 — Duolingo-Grade Adaptive Engine, 11,000+ Bank & Full Translations */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => document.querySelectorAll(sel);
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_STANDALONE = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const LETTERS = ['A', 'B', 'C', 'D'];

  const ACCENTS = {
    'en-US': { label: '🇺🇸 美音', pre: ['en-US', 'en_US'], pref: ['Ava (Premium)', 'Ava (Enhanced)', 'Samantha (Enhanced)', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Samantha', 'Ava'] },
    'en-GB': { label: '🇬🇧 英音', pre: ['en-GB', 'en_GB'], pref: ['Daniel (Enhanced)', 'Serena (Enhanced)', 'Google UK English Female', 'Microsoft Sonia', 'Daniel', 'Serena', 'Kate'] },
    'en-AU': { label: '🇦🇺 澳音', pre: ['en-AU', 'en_AU'], pref: ['Karen (Enhanced)', 'Lee (Enhanced)', 'Microsoft Natasha', 'Karen', 'Matilda'] },
    'en-CA': { label: '🇨🇦 加音', pre: ['en-CA', 'en_CA'], pref: ['Clara', 'Samantha'] },
    'mixed': { label: '🌍 四國混音', pre: [], pref: [] }
  };
  const REAL_ACCENTS = ['en-US', 'en-GB', 'en-AU', 'en-CA'];
  const BANNED_VOICES = [
    'albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'compact',
    'eddy', 'espeak', 'flo', 'fred', 'good news', 'grandma', 'grandpa', 'jester',
    'junior', 'kathy', 'organ', 'ralph', 'reed', 'rocko', 'sandy', 'shelley',
    'superstar', 'trinoids', 'whisper', 'wobble', 'zarvox', 'eloquence', 'aaron', 'nicky'
  ];

  const PART_LABELS = {
    '1': 'Part 1 照片描述',
    '2': 'Part 2 應答問題',
    '3': 'Part 3 簡短對話',
    '4': 'Part 4 簡短獨白',
    '5': 'Part 5 句子填空',
    '6': 'Part 6 段落填空',
    '7': 'Part 7 閱讀測驗'
  };

  /* -------------------- Built-in 5,000 Dynamic Bank (100% Translated Options & Full Sentences!) -------------------- */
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
      ['complimentary', ['confidential', 'consecutive', 'defective'], '免費招待的', ['機密的', '連續的', '有瑕疵的'], 'Guests attending {ev} will receive a ______ welcome kit at {loc}.', '參加{evZh}的賓客將在{locZh}獲得免費招待的迎賓禮包。', 1],
      ['mandatory', ['tentative', 'temporary', 'optional'], '強制必修的', ['暫定的', '暫時的', '選修非強制的'], 'Attendance at {ev} is ______ for all staff stationed at {loc}.', '所有派駐於{locZh}的員工皆須強制參加{evZh}。', 1],
      ['eligible', ['capable', 'suitable', 'available'], '符合資格的', ['有能力的（配 of）', '合適的', '可取得的'], 'Employees completing {ev} are ______ for a voucher at {loc}.', '完成{evZh}的員工符合資格在{locZh}領取禮券。', 1],
      ['promptly', ['hardly', 'rarely', 'formerly'], '準時迅速地', ['幾乎不', '很少', '以前、先前'], 'Please arrive ______ for {ev} scheduled to begin at {loc}.', '請準時抵達預定於{locZh}開始的{evZh}。', 1],
      ['postponed', ['enclosed', 'exceeded', 'recruited'], '被延期', ['隨信附上', '超過', '招募'], 'Due to a conflict, {ev} at {loc} has been ______ until next week.', '由於行程衝突，在{locZh}舉行的{evZh}已延期至下週。', 1],
      ['confidential', ['complimentary', 'preliminary', 'substantial'], '嚴格機密的', ['免費招待的', '初步的', '可觀的'], 'All documents distributed during {ev} at {loc} must remain strictly ______.', '在{locZh}{evZh}期間發放的所有文件都必須維持嚴格機密。', 2],
      ['substantial', ['defective', 'tentative', 'inaccessible'], '大幅可觀的', ['有瑕疵的', '暫定的', '難以到達的'], 'After {ev} at {loc}, our division recorded a ______ increase in orders.', '在{locZh}舉辦{evZh}後，我們部門的訂單量出現了大幅成長。', 2],
      ['tentative', ['unanimous', 'consecutive', 'defective'], '暫定的', ['全體一致的', '連續的', '有瑕疵的'], 'The timetable for {ev} at {loc} is currently ______ and may change.', '{locZh}{evZh}的時間表目前為暫定，仍可能變動。', 2],
      ['comply', ['obey', 'follow', 'observe'], '遵守（搭 with）', ['服從（及物動詞不加 with）', '跟隨（不加 with）', '遵守（不加 with）'], 'Vendors joining {ev} at {loc} must ______ with all fire safety rules.', '參與{locZh}{evZh}的廠商必須遵守所有消防安全規定。', 2],
      ['accommodate', ['fluctuate', 'hesitate', 'incur'], '容納', ['波動起伏', '猶豫', '招致費用'], 'The renovated hall at {loc} can ______ 300 guests for {ev}.', '{locZh}翻修後的會堂可為{evZh}容納三百位賓客。', 2],
      ['incur', ['renew', 'inspect', 'enclose'], '招致（費用）', ['續約更新', '檢查視察', '隨函附上'], 'Late cancellations for {ev} at {loc} will ______ a processing fee.', '逾期取消{locZh}的{evZh}將會產生一筆手續費。', 3],
      ['feasible', ['unanimous', 'defective', 'temporary'], '切實可行的', ['全體一致的', '有瑕疵的', '暫時的'], 'Consultants confirmed hosting {ev} at {loc} is financially ______.', '顧問確認在{locZh}舉辦{evZh}在財務上是可行的。', 3],
      ['unanimous', ['tentative', 'preliminary', 'defective'], '全體一致的', ['暫定的', '初步的', '有瑕疵的'], 'The committee reached a ______ decision to host {ev} at {loc}.', '委員會達成全體一致的決議，將於{locZh}舉辦{evZh}。', 3],
      ['outstanding', ['outdated', 'outgoing', 'outspoken'], '傑出卓越的', ['過時老舊的', '外向的／即將卸任的', '直言不諱的'], 'Team leaders were honored at {loc} during {ev} for ______ service.', '團隊主管們在{locZh}的{evZh}上因傑出服務而獲表揚。', 2],
      ['shortage', ['warranty', 'revenue', 'receipt'], '短缺不足', ['保固', '營收', '收據'], 'A temporary staff ______ forced organizers to adjust {ev} at {loc}.', '暫時性的人力短缺迫使主辦單位調整在{locZh}的{evZh}。', 2],
      ['warranty', ['shortage', 'itinerary', 'vacancy'], '保固期', ['短缺', '行程表', '職缺／空房'], 'Devices showcased during {ev} at {loc} include a two-year ______.', '於{locZh}{evZh}展示的裝置皆包含兩年保固。', 2],
      ['credentials', ['recipes', 'receipts', 'vacancies'], '資格憑證', ['食譜', '收據', '職缺／空房'], 'Please present digital ______ before entering {ev} at {loc}.', '進入{locZh}的{evZh}前，請先出示數位憑證。', 3],
      ['defective', ['effective', 'consecutive', 'comprehensive'], '故障有瑕疵的', ['有效的', '連續的', '詳盡全面的'], 'Technicians replaced two ______ projectors prior to {ev} at {loc}.', '技師在{locZh}的{evZh}開始前更換了兩台故障的投影機。', 2],
      ['comprehensive', ['consecutive', 'defective', 'tentative'], '詳盡全面的', ['連續的', '有瑕疵的', '暫定的'], 'A ______ summary of {ev} at {loc} will be emailed to directors.', '關於{locZh}{evZh}的詳盡摘要將以電子郵件寄給各位總監。', 3],
      ['disruption', ['promotion', 'demonstration', 'acquisition'], '中斷干擾', ['促銷／升遷', '產品展示', '企業併購'], 'Backup generators prevented any power ______ during {ev} at {loc}.', '備用發電機防止了{locZh}{evZh}期間發生任何電力中斷。', 3]
    ],
    ev: 'the annual trade summit|年度貿易峰會;the Q4 budget review|第四季預算會;the cybersecurity workshop|資安研討會;the leadership training|領導力培訓;the product demonstration|產品展示會;the regional sales forum|區域業務論壇;the supplier conference|供應商大會;the design exhibition|設計展覽會;the new-hire orientation|新人說明會;the sustainability briefing|永續簡報會'.split(';').map((x) => x.split('|')),
    loc: 'the Taipei Convention Center|台北會議中心;Conference Room B|B 會議室;our downtown headquarters|市中心總部;the East Wing Auditorium|東翼演講廳;the Grand Harbor Hotel|海港大飯店'.split(';').map((x) => x.split('|')),
    p2: [
      ['Where will {ev} be held {day}?', '{dayZh}的{evZh}將在哪裡舉行？', 'At {loc} on the {floor}.', '在{floorZh}的{locZh}。', 'Yes, I printed the agenda.', '是的，我把議程印出來了。', 'About forty managers attended.', '大約有四十位經理出席。', 'Where 問地點，應直接答場所位置。', 1],
      ['Who is coordinating {ev} at {loc} {day}?', '誰正在統籌{dayZh}在{locZh}的{evZh}？', '{subj} is handling all arrangements.', '由{subjZh}負責所有安排。', 'It starts at nine sharp.', '九點整準時開始。', 'No, the room is booked.', '不，房間已經被訂走了。', 'Who 問負責人，應答人名或單位。', 1],
      ['When does {ev} at {loc} begin {day}?', '{dayZh}在{locZh}的{evZh}幾點開始？', 'Right after lunch at 1:30 PM.', '午餐過後下午一點半開始。', 'In the main auditorium.', '在主演講廳裡。', 'Yes, it was informative.', '是的，內容非常豐富。', 'When 問時間，應答具體時間點。', 1],
      ['Did {subj} confirm the schedule for {ev} at {loc}?', '{subjZh}確認{locZh}{evZh}的行程了嗎？', 'Yes, an updated email went out ten minutes ago.', '有的，十分鐘前已寄出更新通知信。', 'In the lobby downtown.', '在市中心的大廳。', 'About twenty-five copies.', '大約二十五份。', 'Yes/No 問句詢問是否已確認。', 1],
      ['Could you send {subj} the slide deck for {ev} at {loc}?', '你能把{locZh}{evZh}的簡報寄給{subjZh}嗎？', 'Sure, I will attach and email it right away.', '沒問題，我立刻附加檔案寄出。', 'The projector is on the {floor}.', '投影機在{floorZh}。', 'No, the deck is wood.', '不，甲板是木頭做的。', '回應請求，答應立刻寄出最自然。', 2],
      ['Why was {ev} moved to {loc} {day}?', '為什麼{dayZh}的{evZh}改到{locZh}舉行？', 'Because registration exceeded room capacity.', '因為報名人數超過原本會議室的容納上限。', 'Next Thursday afternoon.', '下週四下午。', 'Yes, I moved the boxes.', '是的，我搬了那些箱子。', 'Why 問原因，答場地人數超額。', 2],
      ['Hasn’t {subj} submitted the budget for {ev} at {loc} yet?', '{subjZh}還沒提交{locZh}{evZh}的預算嗎？', 'They are waiting for one final vendor quote.', '他們還在等最後一家廠商的報價。', 'It is on the {floor}.', '它在{floorZh}。', 'Yes, fifty dollars.', '是的，五十美元。', '否定問句的間接回應。', 2],
      ['Should we finalize catering for {ev} at {loc} {day} or wait?', '我們該{dayZh}敲定{locZh}{evZh}的外燴，還是再等等？', 'Let’s confirm early; the caterer needs 48 hours notice.', '我們提早確認吧，外燴廠商需要提前 48 小時通知。', 'Yes, I ordered lunch.', '是的，我訂了午餐。', 'On the {floor}.', '在{floorZh}。', 'A or B 選擇問句不可答 Yes/No。', 3],
      ['How long will {ev} at {loc} last {day}?', '{dayZh}在{locZh}的{evZh}會持續多久？', 'Roughly two hours, including Q&A.', '大約兩個小時，包含問答時間。', 'Two kilometers away.', '距離兩公里遠。', 'Yes, the last session.', '是的，最後一場。', 'How long 問持續時間長度。', 2],
      ['Would you mind proofreading the notice for {ev} at {loc} for {subj}?', '你介意幫{subjZh}校對{locZh}{evZh}的公告嗎？', 'Not at all; forward the draft to my inbox now.', '一點也不介意，現在把草稿轉寄到我信箱吧。', 'Yes, on the {floor}.', '是的，在{floorZh}。', 'Announced last month.', '上個月宣布的。', 'Would you mind 答 Not at all 表樂意。', 3]
    ]
  };
  const DYNAMIC_5000_COUNT = 5000;

  /* -------------------- 10-Section Duolingo Progressive Escalation Curriculum (300 -> 990!) -------------------- */
  const SECTIONS = [
    {
      id: 's1', num: 1, title: '第 1 區：職場破冰暖身', badge: 'TOEIC 300–380', min: 0, baseScore: 330, color: '#58CC02', shadow: '#46A302',
      sub: '從零建立信心！基礎辦公單字配對、短句拼組與直球問答',
      guide: {
        g: [['破冰建立信心原則', '多益初學不用背長難句！先抓準 Who（誰）、Where（哪裡）、When（何時）三個關鍵詞就能穩拿基本分。'], ['助動詞 + 原形動詞', 'will / can / please 後方永遠接原形動詞（例如 leave / approve / confirm）。']],
        v: ['office', 'meeting', 'confirm', 'schedule']
      },
      lessons: [
        { id: 's1-l1', title: '辦公室打招呼與時間', parts: ['2', '5'], score: 320, icon: '🌱' },
        { id: 's1-l2', title: '地點位置與日常請求', parts: ['2', '5'], score: 345, icon: '📍' },
        { id: 's1-l3', title: '兩行簡訊與門市告示', parts: ['7', '5'], score: 370, icon: '📱' }
      ]
    },
    {
      id: 's2', num: 2, title: '第 2 區：會議與日常行程', badge: 'TOEIC 380–460', min: 380, baseScore: 415, color: '#1CB0F6', shadow: '#1482B8',
      sub: '職場實景照片聽力、會議室預訂與日常雙人短對話',
      guide: {
        g: [['Part 1 照片聽力訣竅', '聽到正在進行的動作（is/are + V-ing），先確認照片裡真的「有人」在做這件事！'], ['選擇問句 A or B', '聽到 or 的選擇問句，看到 Yes / No 開頭的選項直接刪掉！']],
        v: ['agenda', 'approve', 'chair', 'printer']
      },
      lessons: [
        { id: 's2-l1', title: '職場實景照片入門', parts: ['1', '2'], score: 395, icon: '📷' },
        { id: 's2-l2', title: '會議安排與選擇問答', parts: ['2', '3'], score: 425, icon: '📅' },
        { id: 's2-l3', title: '茶水間與備忘錄短讀', parts: ['6', '7'], score: 450, icon: '☕' }
      ]
    },
    {
      id: 's3', num: 3, title: '第 3 區：訂單、採購與接待', badge: 'TOEIC 460–540', min: 460, baseScore: 495, color: '#14B8A6', shadow: '#0F766E',
      sub: '飯店入住、包裹簽收、基礎詞性（名詞/形容詞）直覺判斷',
      guide: {
        g: [['冠詞 a/an/the + 名詞', '看到空格前有 a / the / 所有格（your/our），後面接著介系詞（of/in/for），空格 95% 填名詞！'], ['Would you mind...?', '回答 Not at all! 代表「一點也不介意＝很樂意幫忙」。']],
        v: ['delivery', 'package', 'hotel', 'invoice']
      },
      lessons: [
        { id: 's3-l1', title: '包裹快遞與櫃台接待', parts: ['3', '2'], score: 475, icon: '📦' },
        { id: 's3-l2', title: '名詞與形容詞秒殺位', parts: ['5'], score: 500, icon: '🧩' },
        { id: 's3-l3', title: '出貨通知信與折價券', parts: ['6', '7'], score: 525, icon: '🏷️' }
      ]
    },
    {
      id: 's4', num: 4, title: '第 4 區：商務書信與雙人對話', badge: 'TOEIC 540–610', min: 540, baseScore: 575, color: '#8B5CF6', shadow: '#6D28D9',
      sub: '真人男女雙聲道對話、電話留言廣播、時態與常用介系詞',
      guide: {
        g: [['Part 3 雙聲道對話節奏', '第一題通常在對話前兩句就出現答案，第二題在中間，第三題常考「接下來要做什麼」。'], ['by vs. until', 'by Friday＝週五前「完成」；until Friday＝狀態「持續到」週五為止。']],
        v: ['schedule', 'reservation', 'confirm', 'client']
      },
      lessons: [
        { id: 's4-l1', title: '雙聲道會議與聚餐協調', parts: ['3'], score: 555, icon: '🎧' },
        { id: 's4-l2', title: '電話留言與商場廣播', parts: ['4', '2'], score: 575, icon: '📢' },
        { id: 's4-l3', title: '動詞時態與介系詞搭配', parts: ['5', '6'], score: 600, icon: '✉️' }
      ]
    },
    {
      id: 's5', num: 5, title: '第 5 區：人資招募與差旅報銷', badge: 'TOEIC 610–670', min: 610, baseScore: 640, color: '#F59E0B', shadow: '#B45309',
      sub: 'Part 2 間接應答入門、同字根四選一詞性變化、報銷與招生公告',
      guide: {
        g: [['Part 2 間接應答黃金句', '聽到「我還在等資料 / 尚未決定 (hasn\'t been decided) / 請問某人」，往往就是高分正解！'], ['be eligible for', '符合……資格，人資福利與補助題必考片語。']],
        v: ['eligible', 'reimburse', 'candidate', 'receipts']
      },
      lessons: [
        { id: 's5-l1', title: '間接應答與直述句回應', parts: ['2'], score: 620, icon: '💬' },
        { id: 's5-l2', title: '同字根詞性變化特訓', parts: ['5'], score: 640, icon: '🔤' },
        { id: 's5-l3', title: '工作坊招生與保固信件', parts: ['7', '6'], score: 665, icon: '💼' }
      ]
    },
    {
      id: 's6', num: 6, title: '第 6 區：廣播獨白與物流營運', badge: 'TOEIC 670–730', min: 670, baseScore: 700, color: '#EC4899', shadow: '#BE185D',
      sub: '機場登機與內部公告獨白、連接詞 vs 介系詞分流、營運管理字彙',
      guide: {
        g: [['because vs. because of', 'because / although 後接「主詞＋動詞完整子句」；because of / despite 後接「名詞片語」。'], ['Part 4 機場/交通廣播', '特別留意班機超賣補償（voucher）、月台或登機門變更與延誤分鐘數。']],
        v: ['inventory', 'shipment', 'disruption', 'warranty']
      },
      lessons: [
        { id: 's6-l1', title: '機場與廠區廣播獨白', parts: ['4', '1'], score: 685, icon: '✈️' },
        { id: 's6-l2', title: '連接詞與副詞精準判斷', parts: ['5'], score: 705, icon: '🔗' },
        { id: 's6-l3', title: '會籍續約與客服克漏字', parts: ['6', '7'], score: 725, icon: '📋' }
      ]
    },
    {
      id: 's7', num: 7, title: '第 7 區：供應商協商與客訴處理', badge: 'TOEIC 730–790', min: 730, baseScore: 760, color: '#0EA5E9', shadow: '#0369A1',
      sub: '商展與門市動線對話、Part 6 句子插入題、退換貨條件閱讀',
      guide: {
        g: [['Part 6 句子插入題', '先看選項句裡的代名詞（this / they / also / for that reason）能否精準扣住前後句因果！'], ['expedite / defective', '客訴題兩大高頻字：defective（有瑕疵）→ expedite replacement（加急補寄）。']],
        v: ['expedite', 'defective', 'negotiate', 'complimentary']
      },
      lessons: [
        { id: 's7-l1', title: '供應商急件與排程協商', parts: ['3', '2'], score: 745, icon: '🤝' },
        { id: 's7-l2', title: '段落句子插入與轉折詞', parts: ['6', '5'], score: 765, icon: '📝' },
        { id: 's7-l3', title: '退換貨與例外條件判讀', parts: ['7'], score: 785, icon: '🔍' }
      ]
    },
    {
      id: 's8', num: 8, title: '第 8 區：金色證書門檻突破', badge: 'TOEIC 790–850', min: 790, baseScore: 820, color: '#F97316', shadow: '#C2410C',
      sub: '800+ 高誘答字彙辨析、口語語氣推論題、原文黃底證據句定位',
      guide: {
        g: [['Part 3 口語弦外之音', '考 What does the speaker mean when saying... 時，必從前後一句的「顧慮或反轉」找真正意圖。'], ['Part 7 同義改寫定位', '原文 up to six days → 選項 maximum of six days；原文 forfeited → 選項 rejected。']],
        v: ['mandatory', 'confidential', 'feasible', 'substantial']
      },
      lessons: [
        { id: 's8-l1', title: '口語弦外之音與高階應答', parts: ['2', '3'], score: 805, icon: '🎯' },
        { id: 's8-l2', title: '金色證書高誘答商務字彙', parts: ['5'], score: 825, icon: '🏅' },
        { id: 's8-l3', title: '原文證據句精準定位', parts: ['7'], score: 845, icon: '📌' }
      ]
    },
    {
      id: 's9', num: 9, title: '第 9 區：跨部門策略與雙篇閱讀', badge: 'TOEIC 850–920', min: 850, baseScore: 880, color: '#6366F1', shadow: '#4338CA',
      sub: '四國口音產品藍圖簡報、資安政策公告、雙篇圖表交叉推論',
      guide: {
        g: [['雙篇圖表交叉比對法', '先在第一篇圈出「3 個篩選條件（人數/預算/日期）」，再去第二篇表格逐一刪去不符列！'], ['被動完成與分詞構句', '留意主詞是「人」還是「物/政策」，政策與憑證常搭配 be deactivated / be implemented。']],
        v: ['implement', 'unanimous', 'comprehensive', 'credentials']
      },
      lessons: [
        { id: 's9-l1', title: '產品策略簡報與四國口音', parts: ['4', '3'], score: 865, icon: '🌍' },
        { id: 's9-l2', title: '高階語態與資安政策填空', parts: ['5', '6'], score: 885, icon: '🛡️' },
        { id: 's9-l3', title: '雙篇郵件與表格交叉推論', parts: ['7'], score: 910, icon: '📊' }
      ]
    },
    {
      id: 's10', num: 10, title: '第 10 區：多益滿分傳奇殿堂', badge: 'TOEIC 920–990', min: 910, baseScore: 940, color: '#9333EA', shadow: '#6B21A8',
      sub: '全題型高分陷阱總決戰、盲聽考場實戰與 990 滿分綜合衝刺',
      guide: {
        g: [['990 滿分時間分配', 'Part 5 每題控制在 20 秒內秒殺，把寶貴時間留給 Part 7 雙篇與三篇交叉閱讀！'], ['高階陷阱防禦', '注意 unless（除非）、except（除了）、not eligible（不符資格）等否定反轉詞。']],
        v: ['incur', 'streamline', 'allocate', 'procurement']
      },
      lessons: [
        { id: 's10-l1', title: '高分盲聽與間接陷阱決戰', parts: ['1', '2', '3', '4'], score: 925, icon: '⚡' },
        { id: 's10-l2', title: '高難度文法字彙極速秒殺', parts: ['5', '6'], score: 945, icon: '🔥' },
        { id: 's10-l3', title: '990 金色滿分全真總衝刺', parts: ['1', '2', '3', '4', '5', '6', '7'], score: 965, icon: '👑' }
      ]
    }
  ];

  const ROLEPLAY = [
    {
      id: 'rp1', title: '商務會議臨時改期', partner: 'David（產品部經理）', avatar: '👨‍💼', level: 'TOEIC 550–650', desc: '練習禮貌提出會議改期並主動確認新議程。',
      turns: [
        { p: 'Hi! Are we still on for the quarterly budget review at 2:00 PM today?', pZ: '嗨！我們今天下午兩點的季度預算會照常嗎？', ch: [['Actually, could we reschedule it to 4:00 PM? A client call just came up.', '實際上，我們能改到下午四點嗎？剛剛臨時有一通客戶電話。', '最佳商務回應', '非常道地！reschedule 與 came up 展現專業度。', 100], ['No, I am busy at 2:00 PM. Change to 4:00 PM.', '不行，我兩點很忙。改成四點。', '語氣偏直接', '建議加上 Could we... 會更有職場禮貌。', 75]] },
        { p: '4:00 PM works for me. Should I update the calendar invite?', pZ: '下午四點可以，要我更新行事曆邀請嗎？', ch: [["That would be great, thank you! I'll send out the revised agenda shortly.", '那太好了，謝謝你！我稍後會寄出修訂版議程。', '滿分回應', '主動補充 revised agenda（修訂版議程），非常加分！', 100], ['Yes, please tell everyone.', '好，請告訴大家。', '可再更具體', '加上感謝與議程更新會更完整。', 80]] }
      ]
    },
    {
      id: 'rp2', title: '供應商貨物延遲交涉', partner: 'Claire（物流供應商）', avatar: '👩‍💼', level: 'TOEIC 700–800', desc: '處理海外出貨延誤，要求加急配送（expedite）。',
      turns: [
        { p: 'Hello, this is Claire from Apex Logistics. Your shipment will be delayed by three business days due to port congestion.', pZ: '你好，我是 Apex 物流的 Claire。因港口壅塞，貴公司貨物將延誤三個工作天。', ch: [['Thanks for the prompt update. Is there any way to expedite at least half of the order?', '謝謝即時通知。有辦法至少先將一半的訂單加急出貨嗎？', '高分協商回應', '先致謝再提出分段加急（expedite），極具談判專業度！', 100], ['That is terrible! Send it tomorrow.', '太糟了吧！明天就寄來。', '語氣過於強硬', '職場溝通宜先確認替代方案或加急可行性。', 70]] },
        { p: 'We can ship fifty units by air freight tomorrow morning at no extra charge.', pZ: '我們可以明天一早免費空運五十組給您。', ch: [['We appreciate your flexibility. Please email me the tracking number once it departs.', '非常感謝你們的彈性配合。貨物發出後請將追蹤編號寄給我。', '滿分收尾', 'appreciate your flexibility 與 tracking number 是多益高頻職場用語。', 100], ['Okay, thank you.', '好的，謝謝。', '略顯簡短', '確認追蹤編號（tracking number）能確保後續追蹤。', 80]] }
      ]
    },
    {
      id: 'rp3', title: '客戶瑕疵商品退換貨', partner: 'Marcus（企業客戶）', avatar: '🧑‍💻', level: 'TOEIC 650–750', desc: '安撫客戶情緒並說明免費補寄與保固流程。',
      turns: [
        { p: 'Two of the projectors we ordered for Friday’s seminar arrived defective.', pZ: '我們為週五研討會訂購的投影機有兩台送來時就有瑕疵。', ch: [['I sincerely apologize for the inconvenience. We will dispatch two replacement units today.', '對於造成的不便我深表歉意。我們今天就會寄出兩台替換新機。', '滿分客服應對', 'sincerely apologize + dispatch replacement units 完美命中多益客服場景！', 100], ['You can return them next week for a refund.', '你可以下週退回來辦退款。', '無法解決急迫需求', '客戶週五就要開研討會，當日補寄才是最佳解。', 72]] },
        { p: 'Will they arrive before Thursday afternoon? We need time to test them.', pZ: '它們會在週四下午前送達嗎？我們需要時間測試。', ch: [['Yes, we are upgrading your order to overnight courier at our expense.', '會的，我們將由我方負擔費用，把您的訂單升級為隔夜急件快遞。', '滿分承諾', 'at our expense（由我方負擔費用）非常道地。', 100], ['I hope so, maybe Thursday.', '希望如此，也許週四會到吧。', '缺乏把握', '面對客戶應提供明確配送方式（overnight courier）。', 75]] }
      ]
    },
    {
      id: 'rp4', title: '出差費用報銷確認', partner: 'Hannah（會計專員）', avatar: '👩‍💻', level: 'TOEIC 500–620', desc: '確認收據截止日與報銷入帳時間。',
      turns: [
        { p: 'Hi, I noticed your Tokyo trip expense form is missing the hotel receipt.', pZ: '嗨，我注意到你東京出差的報銷單少了飯店收據。', ch: [['Sorry about that! I just located the digital copy and will upload it within an hour.', '不好意思！我剛找到電子檔收據了，一小時內就會上傳。', '滿分回應', '明確告知補件時間（within an hour）與電子收據。', 100], ['Do I really need the receipt?', '我真的需要附收據嗎？', '不符合規定', '公司報銷通常強制要求收據憑證。', 70]] },
        { p: 'Once uploaded before Friday at 5 PM, reimbursement will appear in next month’s payroll.', pZ: '只要週五下午五點前上傳，報銷金額就會隨下個月薪資發放。', ch: [['Got it, I will submit it right away so it stays on schedule. Thanks for checking!', '收到，我馬上提交以確保趕上時程。謝謝妳幫忙檢查！', '滿分結尾', '簡潔有禮且確認截止時程。', 100], ['Fine, thanks.', '好喔，謝啦。', '可更友善', '加上感謝對方提醒會更自然。', 82]] }
      ]
    }
  ];

  const BOTS = [
    ['Kevin_Taipei', '🦊', 560],
    ['Emily_860Up', '🐱', 445],
    ['Jason_Eng', '🐼', 350],
    ['Yuki_TOEIC', '🐰', 270],
    ['Alex_PM', '🦁', 195],
    ['Chloe_TW', '🐨', 140]
  ];

  /* -------------------- Storage, Skill Rating & LRU History -------------------- */
  const STORAGE_KEY = 'toeic_lingo_ios_v6';
  const PREV_KEYS = ['toeic_lingo_ios_v5', 'toeic_lingo_final_v4'];
  const DEF = {
    isMaxMember: true,
    hasTakenPlacement: false,
    hasDismissedOnboarding: false,
    dismissedIosBanner: false,
    placementScore: null,
    placementListening: null,
    placementReading: null,
    skillRating: 360, // Starts friendly at 360 so new learners build confidence & climb smoothly!
    starterPresetChosen: false,
    unlockedSectionIdx: 0,
    targetScore: 750,
    dailyGoalXp: 50,
    accent: 'en-US',
    audioRate: 1.0,
    blindPart1: false, // Off by default for beginners; auto-enabled on Legendary or toggleable!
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
    nodeCrowns: {}, // { 's1-l1': 0..4 } (1=Lv1, 2=Lv2, 3=Lv3, 4=Legendary)
    claimedChests: [], // ['s1', 's2', ...]
    passedSectionExams: [],
    completedLessons: [],
    legendaryLessons: [],
    seenQuestions: [], // Strictly ordered LRU array of answered items (oldest -> newest)
    drawnQuestions: [], // Strictly ordered LRU array of drawn/shown items (prevents repeats even if exited early!)
    drawnGroups: [], // Drawn passage/dialogue groupIds so sliced placement/drill groups never repeat next round
    partStats: {}, // { '1': { ok:0, tot:0 }, ... }
    mistakes: [],
    focusWords: [], // [{ word, rootKey, zh, fullZh, pos, wins, addedAt }]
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

  const cloneDef = () => JSON.parse(JSON.stringify(DEF));
  let state = cloneDef();
  let seenSet = new Set();
  let seenIndexMap = new Map();
  let drawnSet = new Set();
  let drawnIndexMap = new Map();
  let drawnGroupSet = new Set();
  let BANK = [];
  let BANK_BY_ID = new Map();
  let VOCAB = {};
  let extLoaded = false;
  let _fullBankPromise = null;
  let swReady = false;
  let session = null;
  let _timerId = null;
  let _lastVocab = null;
  let _lastMistake = null;
  let flashcardState = null;

  /* -------------------- Helpers -------------------- */
  const escapeHtml = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const todayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fmtSec = (sec) => {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };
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

  function rebuildSeenMaps() {
    seenSet = new Set(state.seenQuestions);
    seenIndexMap = new Map();
    state.seenQuestions.forEach((id, idx) => seenIndexMap.set(id, idx));
    drawnSet = new Set([...state.seenQuestions, ...(state.drawnQuestions || [])]);
    drawnIndexMap = new Map();
    let di = 0;
    for (const id of state.seenQuestions) drawnIndexMap.set(id, di++);
    for (const id of (state.drawnQuestions || [])) drawnIndexMap.set(id, di++);
    drawnGroupSet = new Set(state.drawnGroups || []);
  }

  function markQuestionsDrawn(questions = []) {
    if (!Array.isArray(questions) || !questions.length) return;
    if (!Array.isArray(state.drawnQuestions)) state.drawnQuestions = [];
    if (!Array.isArray(state.drawnGroups)) state.drawnGroups = [];
    const newIds = [];
    const newGids = [];
    for (const q of questions) {
      if (!q) continue;
      const rawId = q.baseId || q.id;
      if (rawId && !String(rawId).startsWith('duo_')) newIds.push(rawId);
      if (q.groupId) newGids.push(q.groupId);
    }
    if (newIds.length) {
      const rm = new Set(newIds);
      state.drawnQuestions = [...state.drawnQuestions.filter((x) => !rm.has(x)), ...newIds].slice(-18000);
    }
    if (newGids.length) {
      const grm = new Set(newGids);
      state.drawnGroups = [...state.drawnGroups.filter((x) => !grm.has(x)), ...newGids].slice(-4000);
    }
    rebuildSeenMaps();
    save();
  }

  function markQuestionSeen(id, groupId = '') {
    if (!id || String(id).startsWith('duo_')) return;
    if (seenSet.has(id)) {
      state.seenQuestions = state.seenQuestions.filter((x) => x !== id);
    }
    state.seenQuestions.push(id);
    if (state.seenQuestions.length > 18000) {
      state.seenQuestions = state.seenQuestions.slice(-18000);
    }
    if (groupId) {
      if (!Array.isArray(state.drawnGroups)) state.drawnGroups = [];
      state.drawnGroups = [...state.drawnGroups.filter((x) => x !== groupId), groupId].slice(-4000);
    }
    rebuildSeenMaps();
  }

  function syncBodyScrollLock() {
    const ids = ['lesson-overlay', 'placement-intro-modal', 'ios-guide-modal', 'guidebook-modal', 'explain-modal', 'word-popup-modal', 'node-popover-modal', 'hearts-modal', 'reset-modal'];
    const anyOpen = ids.some((id) => { const el = $(id); return el && !el.classList.contains('hidden'); });
    document.body.style.overflow = anyOpen ? 'hidden' : '';
  }
  function showModal(id) { $(id)?.classList.remove('hidden'); syncBodyScrollLock(); }
  function hideModal(id) { $(id)?.classList.add('hidden'); syncBodyScrollLock(); }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function loadState() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        for (const pk of PREV_KEYS) {
          raw = localStorage.getItem(pk);
          if (raw) break;
        }
      }
      if (raw) state = { ...cloneDef(), ...JSON.parse(raw) };
    } catch {}
    if (!Array.isArray(state.seenQuestions)) state.seenQuestions = [];
    if (!Array.isArray(state.drawnQuestions)) state.drawnQuestions = [];
    if (!Array.isArray(state.drawnGroups)) state.drawnGroups = [];
    if (!Array.isArray(state.mistakes)) state.mistakes = [];
    if (!Array.isArray(state.focusWords)) state.focusWords = [];
    if (!Array.isArray(state.masteredVocab)) state.masteredVocab = [];
    if (!Array.isArray(state.claimedChests)) state.claimedChests = [];
    if (!Array.isArray(state.passedSectionExams)) state.passedSectionExams = [];
    if (!state.nodeCrowns || typeof state.nodeCrowns !== 'object') state.nodeCrowns = {};
    if (!state.partStats || typeof state.partStats !== 'object') state.partStats = {};
    if (!Number.isFinite(Number(state.skillRating))) {
      state.skillRating = Number(state.placementScore) || 360;
    }
    rebuildSeenMaps();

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
    const color = state.darkMode ? '#131c31' : '#ffffff';
    $$('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', color));
  }

  function toggleMasteredWord(w) {
    const was = state.masteredVocab.includes(w);
    state.masteredVocab = was ? state.masteredVocab.filter((k) => k !== w) : [...state.masteredVocab, w];
    _lastVocab = { w, was };
    save();
    $$(`.word-token[data-lookup="${w}"]`).forEach((tok) => tok.classList.toggle('unfamiliar', was));
    return !was;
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
    window._toastTimer = setTimeout(() => $('toast-box').classList.add('hidden'), 2700);
  }

  /* -------------------- Built-in Confetti -------------------- */
  function fireConfetti() {
    const canvas = $('confetti-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.remove('hidden');
    const ctx = canvas.getContext('2d');
    const colors = ['#58CC02', '#1CB0F6', '#FFC800', '#CE82FF', '#FF4B4B', '#14B8A6'];
    const parts = Array.from({ length: 65 }, () => ({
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
        p.x += p.vx; p.y += p.vy; p.vy += p.g; p.rot += p.vrot; p.life -= 0.014;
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
      if (alive && ++frames < 105) requestAnimationFrame(tick);
      else canvas.classList.add('hidden');
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- Studio Neural MP3 Player + Clean Fallback Speech -------------------- */
  const player = $('toeic-audio');
  const vocabPlayer = $('vocab-audio');
  let playerStopAt = null;
  let playerSrcPath = '';
  let playerActiveCues = null;
  let voicesCache = [];
  let _speechSeq = 0;
  let _studioPlaySeq = 0;
  let _lastVoiceStatus = '真人神經網路錄音就緒';
  const _oxfordMissSet = new Set(); // Remembers inflected words not in Oxford headword files so 2nd tap goes straight to Neural MP3!
  const _preloadAudioPool = new Map();
  const _mp3BlobUrls = new Map();
  const _mp3BlobInflight = new Set();
  window._activeUtterance = null;
  window._dictAudio = null;

  function warmMp3Blob(target) {
    if (!target || _mp3BlobUrls.has(target) || _mp3BlobInflight.has(target)) return;
    _mp3BlobInflight.add(target);
    fetch(target)
      .then((r) => (r && r.ok ? r.blob() : null))
      .then((blob) => {
        if (!blob || !blob.size) return;
        const objUrl = URL.createObjectURL(blob);
        _mp3BlobUrls.set(target, objUrl);
        if (_mp3BlobUrls.size > 40) {
          const oldestKey = _mp3BlobUrls.keys().next().value;
          const oldUrl = _mp3BlobUrls.get(oldestKey);
          _mp3BlobUrls.delete(oldestKey);
          if (oldUrl) { try { URL.revokeObjectURL(oldUrl); } catch {} }
        }
      })
      .catch(() => {})
      .finally(() => _mp3BlobInflight.delete(target));
  }

  function applyPlayerRate(rate) {
    const r = Math.max(0.65, Math.min(1.25, Number(rate) || 1.0));
    state.audioRate = r;
    if (player) {
      player.defaultPlaybackRate = r;
      player.playbackRate = r;
      if ('preservesPitch' in player) player.preservesPitch = true;
      if ('webkitPreservesPitch' in player) player.webkitPreservesPitch = true;
    }
  }

  function syncPlayerUI() {
    const playBtn = $('mp3-play-btn');
    const seek = $('mp3-seek');
    const timeEl = $('mp3-time');
    const wave = $('audio-wave');
    const st = $('audio-status-text');
    const playing = Boolean(player && !player.paused && !player.ended);

    if (playBtn) playBtn.textContent = playing ? '⏸' : '▶';
    if (wave) wave.classList.toggle('playing', playing);
    if (seek && player && Number.isFinite(player.duration) && player.duration > 0) {
      seek.max = String(player.duration);
      seek.value = String(player.currentTime || 0);
    }
    if (timeEl && player) {
      const dur = Number.isFinite(player.duration) && player.duration > 0 ? player.duration : 0;
      timeEl.textContent = `${fmtSec(player.currentTime)} / ${fmtSec(dur)}`;
    }
    if (st && playerSrcPath) {
      if (playing) st.textContent = `🎙️ 真人錄音播放中 (${state.audioRate}x)`;
      else if (player && player.currentTime > 0 && !player.ended) st.textContent = '已暫停（點 ▶ 繼續）';
      else st.textContent = '🎙️ 真人神經網路錄音就緒';
    }

    if (Array.isArray(playerActiveCues) && player && playerActiveCues.length >= 2) {
      const t = player.currentTime;
      const activeIdx = playing ? playerActiveCues.findIndex(([s, e]) => t >= s - 0.15 && t <= e + 0.25) : -1;
      $$('.dialogue-turn').forEach((el) => {
        el.classList.toggle('speaking', Number(el.dataset.turn) === activeIdx);
      });
    }
  }

  if (player) {
    player.addEventListener('timeupdate', () => {
      if (playerStopAt !== null && player.currentTime >= playerStopAt) {
        player.pause();
        playerStopAt = null;
      }
      syncPlayerUI();
    });
    player.addEventListener('loadedmetadata', syncPlayerUI);
    player.addEventListener('play', () => { _lastVoiceStatus = '🎙️ 真人神經網路錄音 (MP3)'; syncPlayerUI(); });
    player.addEventListener('pause', syncPlayerUI);
    player.addEventListener('ended', () => { playerStopAt = null; syncPlayerUI(); });
    player.addEventListener('error', () => {
      playerStopAt = null;
      const blobUrl = playerSrcPath ? _mp3BlobUrls.get(playerSrcPath) : null;
      if (blobUrl && player.src !== blobUrl) {
        player.src = blobUrl;
        player.load();
        return;
      }
      syncPlayerUI();
    });
  }

  function prepareTrack(audioFile, cues = null) {
    playerStopAt = null;
    playerActiveCues = cues;
    if (!player || !audioFile) { playerSrcPath = ''; return; }
    const target = `./${audioFile}`;
    warmMp3Blob(target);
    if (playerSrcPath !== target || player.error) {
      playerSrcPath = target;
      player.pause();
      player.setAttribute('data-track', target);
      player.src = _mp3BlobUrls.get(target) || target;
      player.load();
    }
    applyPlayerRate(state.audioRate);
  }

  function playStudioMp3(audioFile, startSec = null, stopSec = null, cues = null) {
    stopFallbackSpeech();
    if (!player || !audioFile) return false;
    const mySeq = ++_studioPlaySeq;
    const target = `./${audioFile}`;
    warmMp3Blob(target);
    const blobUrl = _mp3BlobUrls.get(target);
    const sameTrack = playerSrcPath === target && player.getAttribute('data-track') === target;
    const needsReload = !sameTrack || Boolean(player.error) || player.readyState === 0;
    playerActiveCues = cues || playerActiveCues;
    playerStopAt = stopSec;

    if (needsReload) {
      playerSrcPath = target;
      player.setAttribute('data-track', target);
      player.src = blobUrl || target;
      player.load();
    }
    applyPlayerRate(state.audioRate);

    const seekIfReady = () => {
      if (startSec !== null) {
        try { player.currentTime = Math.max(0, startSec); } catch {}
      } else if (player.ended || (Number.isFinite(player.duration) && player.duration > 0 && player.currentTime >= player.duration - 0.2)) {
        try { player.currentTime = 0; } catch {}
      }
    };

    if (player.readyState >= 1) {
      seekIfReady();
    } else if (startSec !== null && startSec > 0) {
      const onMeta = () => {
        player.removeEventListener('loadedmetadata', onMeta);
        if (mySeq !== _studioPlaySeq) return;
        try { player.currentTime = Math.max(0, startSec); } catch {}
        applyPlayerRate(state.audioRate);
      };
      player.addEventListener('loadedmetadata', onMeta);
    }

    const p = player.play();
    if (p && p.catch) {
      p.catch((err) => {
        if (mySeq !== _studioPlaySeq) return;
        // AbortError occurs harmlessly when user rapidly taps replay / switches cue / pauses; never show an error toast!
        if (err && err.name === 'AbortError') return;

        // Auto-recover via in-memory Blob or fresh reload if iOS evicted media buffer or Range stream closed
        const fallbackBlob = _mp3BlobUrls.get(target);
        if (fallbackBlob && player.src !== fallbackBlob) {
          player.src = fallbackBlob;
          player.load();
          applyPlayerRate(state.audioRate);
          if (startSec !== null && startSec > 0) {
            player.addEventListener('loadedmetadata', function onRetryMeta() {
              player.removeEventListener('loadedmetadata', onRetryMeta);
              if (mySeq === _studioPlaySeq) { try { player.currentTime = Math.max(0, startSec); } catch {} }
            });
          }
          player.play().catch(() => {});
          return;
        }

        if (err && err.name === 'NotAllowedError') {
          toast('請點一下播放鍵啟動語音');
          return;
        }

        // Last-resort fallback to neural/system speech if network & cache are both unavailable
        const curQ = session?.questions?.[session.qIndex];
        if (curQ && curQ.audioText) speakFallback(curQ.audioText, state.audioRate);
      });
    }
    return true;
  }

  function toggleStudioMp3(audioFile, cues = null) {
    if (!player || !audioFile) return;
    const target = `./${audioFile}`;
    if (playerSrcPath === target && !player.paused && !player.ended) {
      _studioPlaySeq++;
      player.pause();
      playerStopAt = null;
      syncPlayerUI();
    } else {
      const nearEnd = player.ended || (Number.isFinite(player.duration) && player.duration > 0 && player.currentTime >= player.duration - 0.25);
      const restart = playerSrcPath === target && nearEnd;
      playStudioMp3(audioFile, restart ? 0 : null, null, cues);
    }
  }

  function stopFallbackSpeech() {
    _speechSeq++;
    if (vocabPlayer && !vocabPlayer.paused) {
      try { vocabPlayer.pause(); } catch {}
    }
    if (window._dictAudio) {
      try { window._dictAudio.pause(); window._dictAudio.currentTime = 0; } catch {}
      window._dictAudio = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    window._activeUtterance = null;
  }

  function stopAllAudio() {
    _studioPlaySeq++;
    playerStopAt = null;
    if (player && !player.paused) {
      try { player.pause(); } catch {}
    }
    stopFallbackSpeech();
    syncPlayerUI();
  }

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
      const diag = $('voice-diag');
      if (diag) diag.textContent = getVoiceDiagText();
    };
  }

  function resolveAccent(overrideAccent) {
    const raw = overrideAccent || state.accent || 'en-US';
    if (raw === 'mixed') return REAL_ACCENTS[Math.floor(Math.random() * REAL_ACCENTS.length)];
    return ACCENTS[raw] ? raw : 'en-US';
  }

  function pickNaturalVoice(accent) {
    const vs = voicesCache.length ? voicesCache : refreshVoices();
    if (!vs.length) return null;
    const cfg = ACCENTS[accent] || ACCENTS['en-US'];
    const langPool = vs.filter((v) => cfg.pre.some((p) => v.lang.replace('_', '-').toLowerCase().startsWith(p.toLowerCase())));
    const pool = langPool.length ? langPool : vs;
    return pool.reduce((best, v) => {
      let sc = (cfg.pref.some((p) => v.name.includes(p)) ? 70 : 0)
        + (/premium|enhanced|natural|neural/i.test(v.name) ? 60 : 0)
        + (/google|microsoft/i.test(v.name) ? 25 : 0);
      return sc > best.sc ? { v, sc } : best;
    }, { v: pool[0], sc: -1 }).v;
  }

  function getVoiceDiagText() {
    const av = pickNaturalVoice(resolveAccent());
    const mp3Cnt = BANK.filter((q) => q.af).length;
    return `主音訊：${mp3Cnt} 題真人神經網路 MP3 · 備援語音：${av ? av.name : '系統預設'} · ${_lastVoiceStatus}`;
  }

  function oxfordWordUrl(clean) {
    const suffix = state.accent === 'en-GB' ? 'gb' : 'us';
    return `https://ssl.gstatic.com/dictionary/static/sounds/oxford/${encodeURIComponent(clean)}--_${suffix}_1.mp3`;
  }

  function googleNeuralTtsUrl(text, overrideAccent = null) {
    const accent = resolveAccent(overrideAccent);
    const tl = accent === 'en-GB' ? 'en-gb' : accent === 'en-AU' ? 'en-au' : 'en-us';
    return `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=${tl}&q=${encodeURIComponent(text.slice(0, 195))}`;
  }

  // Abbreviation-safe & word-boundary-safe TTS chunker: NEVER truncates long passages or breaks on "Mr./Ms./Dr./4.0"!
  function splitTtsChunks(rawText, maxLen = 168) {
    const clean = String(rawText || '')
      .replace(/\b(?:M[12]?|W[12]?|Man|Woman|Speaker\s*\d?)\s*:\s*/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];

    // Protect common titles & decimals from false sentence splits
    const DOT = '\u0007';
    const guarded = clean
      .replace(/\b(Mr|Ms|Mrs|Dr|Prof|St|Ave|Co|Inc|Ltd|Jr|Sr|No|vs|etc|e\.g|i\.e)\./gi, `$1${DOT}`)
      .replace(/(\d)\.(\d)/g, `$1${DOT}$2`)
      .replace(/\b([AP])\.M\./gi, `$1${DOT}M${DOT}`);

    const rawSentences = (guarded.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g) || [guarded])
      .map((s) => s.replaceAll(DOT, '.').trim())
      .filter(Boolean);

    const out = [];
    let buf = '';
    const flushAndSplitLong = (segment) => {
      let rem = segment.trim();
      while (rem.length > maxLen) {
        let cut = rem.lastIndexOf(', ', maxLen);
        if (cut < maxLen * 0.45) cut = rem.lastIndexOf('; ', maxLen);
        if (cut < maxLen * 0.45) cut = rem.lastIndexOf(' ', maxLen);
        if (cut <= 0) cut = maxLen;
        else cut += rem[cut] === ' ' ? 0 : 1;
        out.push(rem.slice(0, cut).trim());
        rem = rem.slice(cut).trim();
      }
      if (rem) out.push(rem);
    };

    for (const s of rawSentences) {
      if (s.length > maxLen) {
        if (buf) { out.push(buf); buf = ''; }
        flushAndSplitLong(s);
      } else if (buf && (buf.length + 1 + s.length <= maxLen)) {
        buf = `${buf} ${s}`;
      } else {
        if (buf) out.push(buf);
        buf = s;
      }
    }
    if (buf) out.push(buf);
    return out;
  }

  function rememberPreload(key, url, fallbackOnErr = null) {
    if (!navigator.onLine || !key || _preloadAudioPool.has(key)) return;
    const a = new Audio();
    a.preload = 'auto';
    if (fallbackOnErr) {
      a.onerror = () => { fallbackOnErr(a); };
    }
    a.src = url;
    _preloadAudioPool.set(key, true);
    if (_preloadAudioPool.size > 90) {
      _preloadAudioPool.delete(_preloadAudioPool.keys().next().value);
    }
  }

  function preloadWordsAudio(words = []) {
    for (const raw of words) {
      const clean = String(raw || '').toLowerCase().replace(/[^a-z]/g, '');
      if (!clean) continue;
      const url = _oxfordMissSet.has(clean) ? googleNeuralTtsUrl(clean) : oxfordWordUrl(clean);
      rememberPreload(clean, url, (a) => {
        _oxfordMissSet.add(clean);
        a.onerror = null;
        a.src = googleNeuralTtsUrl(clean);
      });
    }
  }

  function preloadSentenceAudio(text, overrideAccent = null) {
    if (!text) return;
    const chunks = splitTtsChunks(text, 168);
    for (const part of chunks.slice(0, 4)) {
      rememberPreload(`sent:${resolveAccent(overrideAccent)}:${part}`, googleNeuralTtsUrl(part, overrideAccent));
    }
  }

  function applyVocabPlayerRate(targetRate) {
    if (!vocabPlayer) return;
    vocabPlayer.defaultPlaybackRate = targetRate;
    vocabPlayer.playbackRate = targetRate;
    if ('preservesPitch' in vocabPlayer) vocabPlayer.preservesPitch = true;
    if ('webkitPreservesPitch' in vocabPlayer) vocabPlayer.webkitPreservesPitch = true;
  }

  // Synchronous, zero-delay Oxford Human Studio MP3 -> Google Neural MP3 -> Offline Speech fallback!
  // Default rate 1.08x makes isolated words crisp, energetic, and natural (never sluggish or robotic!)
  function speakWord(word, rate = 1.08, onSource = null) {
    const clean = String(word || '').toLowerCase().replace(/[^a-z-]/g, '');
    if (!clean) return;
    stopAllAudio();
    const mySeq = _speechSeq;
    const targetRate = Math.max(0.75, Math.min(1.25, rate));

    if (!navigator.onLine || !vocabPlayer) {
      if (onSource) onSource('離線自然系統語音');
      speakSystemOnly(clean, targetRate);
      return;
    }

    const playNeuralUrl = (url, label, fallbackUrl = null) => {
      vocabPlayer.onloadedmetadata = () => {
        if (mySeq === _speechSeq) applyVocabPlayerRate(targetRate);
      };
      vocabPlayer.onplaying = () => {
        if (mySeq !== _speechSeq) { try { vocabPlayer.pause(); } catch {} return; }
        applyVocabPlayerRate(targetRate);
        _lastVoiceStatus = label;
        if (onSource) onSource(label);
      };
      vocabPlayer.onerror = () => {
        if (mySeq !== _speechSeq) return;
        if (fallbackUrl) {
          _oxfordMissSet.add(clean);
          playNeuralUrl(fallbackUrl, '🎙️ Google 自然真人語音', null);
        } else {
          if (onSource) onSource('系統自然語音');
          speakSystemOnly(clean, targetRate);
        }
      };
      if (vocabPlayer.src === url && !vocabPlayer.error && vocabPlayer.readyState >= 2) {
        try { vocabPlayer.currentTime = 0; } catch {}
      } else {
        vocabPlayer.src = url;
      }
      applyVocabPlayerRate(targetRate);
      const p = vocabPlayer.play();
      if (p && p.catch) {
        p.catch((err) => {
          if (mySeq !== _speechSeq || (err && err.name === 'AbortError')) return;
          if (fallbackUrl) {
            _oxfordMissSet.add(clean);
            playNeuralUrl(fallbackUrl, '🎙️ Google 自然真人語音', null);
          } else {
            speakSystemOnly(clean, targetRate);
          }
        });
      }
    };

    const gUrl = googleNeuralTtsUrl(clean);
    if (_oxfordMissSet.has(clean) || clean.includes('-')) {
      playNeuralUrl(gUrl, '🎙️ Google 自然真人語音', null);
    } else {
      playNeuralUrl(oxfordWordUrl(clean), '🎙️ Oxford 牛津真人錄音', gUrl);
    }
  }

  // Natural Human Cloud TTS for full sentences & multi-sentence passages (zero word loss, pre-buffered seamless transitions!)
  function speakFallback(text, rate = 1.06, overrideAccent = null) {
    if (!text) return;
    stopAllAudio();
    const mySeq = _speechSeq;
    const accent = resolveAccent(overrideAccent);
    const chunks = splitTtsChunks(text, 168);
    if (!chunks.length) return;
    const targetRate = Math.max(0.75, Math.min(1.25, rate));

    if (navigator.onLine && vocabPlayer) {
      // Pre-warm all remaining chunks immediately so sentence 2..N play seamlessly with 0ms gap!
      for (let i = 1; i < chunks.length; i++) {
        rememberPreload(`sent:${accent}:${chunks[i]}`, googleNeuralTtsUrl(chunks[i], accent));
      }
      let cIdx = 0;
      const wave = $('audio-wave');
      const st = $('audio-status-text');

      const playChunk = () => {
        if (mySeq !== _speechSeq) return;
        if (cIdx >= chunks.length) {
          if (wave) wave.classList.remove('playing');
          if (st) st.textContent = '播放完畢';
          return;
        }
        const curIdx = cIdx++;
        const part = chunks[curIdx];
        const remainingText = chunks.slice(curIdx).join(' ');
        vocabPlayer.onloadedmetadata = () => {
          if (mySeq === _speechSeq) applyVocabPlayerRate(targetRate);
        };
        vocabPlayer.onplaying = () => {
          if (mySeq !== _speechSeq) { try { vocabPlayer.pause(); } catch {} return; }
          applyVocabPlayerRate(targetRate);
          _lastVoiceStatus = '🎙️ 自然真人語音';
          if (wave) wave.classList.add('playing');
          if (st) st.textContent = chunks.length > 1
            ? `🎙️ 真人語音播放中 (${curIdx + 1}/${chunks.length} · ${targetRate.toFixed(2)}x)`
            : `🎙️ 真人語音播放中 (${targetRate.toFixed(2)}x)`;
        };
        vocabPlayer.onended = () => {
          if (mySeq !== _speechSeq) return;
          if (cIdx < chunks.length) playChunk();
          else {
            if (wave) wave.classList.remove('playing');
            if (st) st.textContent = '播放完畢';
          }
        };
        vocabPlayer.onerror = () => {
          if (mySeq === _speechSeq) speakSystemOnly(remainingText, targetRate, accent);
        };
        const nextUrl = googleNeuralTtsUrl(part, accent);
        if (vocabPlayer.src === nextUrl && !vocabPlayer.error && vocabPlayer.readyState >= 2) {
          try { vocabPlayer.currentTime = 0; } catch {}
        } else {
          vocabPlayer.src = nextUrl;
        }
        applyVocabPlayerRate(targetRate);
        const p = vocabPlayer.play();
        if (p && p.catch) p.catch((err) => {
          if (mySeq !== _speechSeq || (err && err.name === 'AbortError')) return;
          speakSystemOnly(remainingText, targetRate, accent);
        });
      };
      playChunk();
      return;
    }

    speakSystemOnly(chunks.join(' '), targetRate, accent);
  }

  function speakSystemOnly(clean, rate = 1.04, overrideAccent = null) {
    if (!('speechSynthesis' in window) || !clean) return;
    const mySeq = _speechSeq;
    const ss = window.speechSynthesis;
    const accent = resolveAccent(overrideAccent);
    const voice = pickNaturalVoice(accent);
    const parts = splitTtsChunks(clean, 165);
    if (ss.paused) { try { ss.resume(); } catch {} }

    let idx = 0;
    const wave = $('audio-wave');
    const st = $('audio-status-text');

    function next() {
      if (mySeq !== _speechSeq) return;
      if (idx >= parts.length) {
        if (wave) wave.classList.remove('playing');
        if (st) st.textContent = '播放完畢';
        return;
      }
      const u = new SpeechSynthesisUtterance(parts[idx++]);
      if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = accent; }
      u.rate = Math.max(0.75, Math.min(1.18, rate));
      u.pitch = 1.0;
      u.volume = 1.0;
      u.onstart = () => {
        if (mySeq !== _speechSeq) return;
        _lastVoiceStatus = `離線語音 (${voice ? voice.name : accent})`;
        if (wave) wave.classList.add('playing');
        if (st) st.textContent = `🔊 播放中 (${u.rate.toFixed(2)}x)`;
      };
      u.onend = () => {
        if (mySeq !== _speechSeq) return;
        window._activeUtterance = null;
        if (idx < parts.length) setTimeout(next, 90);
        else {
          if (wave) wave.classList.remove('playing');
          if (st) st.textContent = '播放完畢';
        }
      };
      u.onerror = () => {
        if (wave) wave.classList.remove('playing');
      };
      window._activeUtterance = u;
      ss.speak(u);
    }
    next();
  }

  function parseDialogueTurns(text) {
    if (!text) return [];
    const regex = /(?:^|\s+)(M[12]?|W[12]?|Man\s*\d?|Woman\s*\d?|Speaker\s*\d?)\s*:\s*/gi;
    const matches = [...text.matchAll(regex)];
    if (matches.length < 2) return [];
    const turns = [];
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      const tag = m[1].toUpperCase().replace(/\s+/g, '');
      const start = m.index + m[0].length;
      const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
      const line = text.slice(start, end).trim();
      if (line) {
        const gender = tag.startsWith('W') ? 'W' : tag.startsWith('M') ? 'M' : (i % 2 === 0 ? 'W' : 'M');
        const num = (tag.match(/([12])$/) || [''])[0];
        const label = `${gender === 'W' ? '👩 女' : '👨 男'}${num}`;
        turns.push({ gender, label, text: line });
      }
    }
    return turns;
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
      const notes = type === 'correct' ? [523, 659] : type === 'pop' ? [659] : type === 'complete' ? [523, 659, 784, 1046] : [200, 165];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type === 'wrong' ? 'triangle' : 'sine';
        o.frequency.setValueAtTime(f, now + i * 0.08);
        g.gain.setValueAtTime(0.09, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.19);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + i * 0.08);
        o.stop(now + i * 0.08 + 0.21);
      });
    } catch {}
  }

  /* -------------------- Interactive Vocabulary & Passage Formatting -------------------- */
  const TRIVIAL_WARMUP_WORDS = new Set([
    'this', 'that', 'with', 'from', 'have', 'will', 'would', 'could', 'should', 'shall',
    'their', 'there', 'where', 'which', 'while', 'whose', 'these', 'those', 'about', 'after',
    'before', 'under', 'until', 'into', 'over', 'again', 'still', 'never', 'always', 'maybe',
    'other', 'every', 'first', 'three', 'seven', 'eight', 'today', 'thank', 'thanks', 'please',
    'hello', 'sorry', 'woman', 'women', 'people', 'person', 'thing', 'things', 'place', 'right',
    'going', 'doing', 'being', 'having', 'making', 'taking', 'coming', 'looking', 'getting',
    'using', 'asking', 'saying', 'telling', 'giving', 'trying', 'calling', 'talking', 'walking',
    'sitting', 'standing', 'wearing', 'holding', 'putting', 'leaving', 'working', 'waiting',
    'water', 'table', 'chair', 'floor', 'door', 'window', 'paper', 'phone', 'email', 'number',
    'money', 'hours', 'month', 'months', 'years', 'weeks', 'morning', 'afternoon', 'evening',
    'night', 'lunch', 'dinner', 'coffee', 'train', 'street', 'house', 'small', 'large', 'great',
    'early', 'later', 'ready', 'close', 'open', 'start', 'begin', 'check', 'bring', 'write',
    'watch', 'learn', 'think', 'know', 'want', 'need', 'like', 'make', 'take', 'come', 'give',
    'find', 'tell', 'call', 'keep', 'help', 'show', 'hear', 'play', 'move', 'live', 'feel',
    'away', 'group', 'company', 'office', 'work', 'working', 'time', 'times', 'room', 'rooms',
    'good', 'best', 'better', 'next', 'last', 'back', 'down', 'left', 'name', 'part', 'side'
  ]);

  const ULTRA_FUNCTION_WORDS = new Set([
    'this', 'that', 'with', 'from', 'have', 'will', 'would', 'could', 'should', 'their',
    'there', 'where', 'which', 'while', 'these', 'those', 'about', 'into', 'over', 'been',
    'were', 'they', 'your', 'more', 'also', 'very', 'just', 'some', 'what', 'when', 'than',
    'then', 'only', 'most', 'much', 'many', 'such', 'each', 'both', 'same', 'here', 'does'
  ]);

  function lookupWord(raw) {
    const c = String(raw || '').toLowerCase().replace(/[^a-z]/g, '');
    if (!c || c.length < 3) return null;
    if (VOCAB[c]) return { key: c, ...VOCAB[c] };
    const stems = [
      c.replace(/ies$/, 'y'), c.replace(/ied$/, 'y'),
      c.replace(/([b-df-hj-np-tv-z])\1ed$/, '$1'),
      c.replace(/([b-df-hj-np-tv-z])\1ing$/, '$1'),
      c.replace(/es$/, ''), c.replace(/s$/, ''),
      c.replace(/ed$/, ''), c.replace(/ed$/, 'e'),
      c.replace(/ing$/, ''), c.replace(/ing$/, 'e'),
      c.replace(/ly$/, '')
    ];
    for (const st of stems) {
      if (st.length >= 3 && VOCAB[st]) return { key: st, ...VOCAB[st] };
    }
    return null;
  }

  function activeSessionWarmupSet() {
    if (!session || !Array.isArray(session.questions)) return null;
    let latestMatch = null;
    for (let i = Math.min(session.qIndex, session.questions.length - 1); i >= 0; i--) {
      if (session.questions[i]?.type === 'word_match') {
        latestMatch = session.questions[i];
        break;
      }
    }
    if (!latestMatch || !Array.isArray(latestMatch.pairs)) return null;
    return new Set(latestMatch.pairs.map((p) => p.word));
  }

  function renderInlineTokens(text, highlightEvidence = '', activeBlankNum = null) {
    if (!text) return '';
    if (highlightEvidence) {
      let idx = text.indexOf(highlightEvidence);
      const matchLen = highlightEvidence.length;
      if (idx === -1) idx = text.toLowerCase().indexOf(highlightEvidence.toLowerCase());
      if (idx !== -1) {
        const before = text.slice(0, idx);
        const mid = text.slice(idx, idx + matchLen);
        const after = text.slice(idx + matchLen);
        return `${renderInlineTokens(before, '', activeBlankNum)}<mark class="evidence-mark">${renderInlineTokens(mid)}</mark>${renderInlineTokens(after, '', activeBlankNum)}`;
      }
    }
    const warmSet = activeSessionWarmupSet();
    let html = escapeHtml(text).replace(/([A-Za-z]+(?:['’][A-Za-z]+)?)/g, (m) => {
      const e = lookupWord(m);
      if (!e) return m;
      const isWarm = warmSet ? warmSet.has(e.key) : false;
      const cls = `word-token ${state.masteredVocab.includes(e.key) ? '' : 'unfamiliar'} ${isWarm ? 'warmup-word' : ''}`.trim();
      return `<span class="${cls}" data-lookup="${e.key}">${m}</span>`;
    });
    if (activeBlankNum) {
      const re = new RegExp(`\\(${activeBlankNum}\\)\\s*_+|_{2,}\\s*[\\(\\[]${activeBlankNum}[\\)\\]]`, 'g');
      html = html.replace(re, (m) => `<span class="blank-active">${m}</span>`);
    }
    return html;
  }

  function renderInteractiveText(text, highlightEvidence = '', activeBlankNum = null) {
    if (!text) return '';
    const str = String(text);
    if (!str.includes('|')) return renderInlineTokens(str, highlightEvidence, activeBlankNum);

    // Detect and format Markdown tables (Part 3/4 Graphic Listening & Part 7 Schedules/Invoices)
    const lines = str.split('\n');
    const outBlocks = [];
    let proseBuf = [];
    let i = 0;

    const flushProse = () => {
      if (proseBuf.length) {
        outBlocks.push(renderInlineTokens(proseBuf.join('\n'), highlightEvidence, activeBlankNum));
        proseBuf = [];
      }
    };
    const isTableRow = (ln) => /^\s*\|.+\|\s*$/.test(ln);
    const isSepRow = (ln) => /^\s*\|[\s:-]+(?:\|[\s:-]+)+\|?\s*$/.test(ln);
    const splitCells = (ln) => ln.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

    while (i < lines.length) {
      if (i + 1 < lines.length && isTableRow(lines[i]) && isSepRow(lines[i + 1])) {
        flushProse();
        const headers = splitCells(lines[i]);
        i += 2;
        const rows = [];
        while (i < lines.length && isTableRow(lines[i])) {
          if (!isSepRow(lines[i])) rows.push(splitCells(lines[i]));
          i++;
        }
        const thHtml = headers.map((h) => `<th>${renderInlineTokens(h, highlightEvidence, activeBlankNum)}</th>`).join('');
        const trHtml = rows.map((r) => `<tr>${r.map((cell) => `<td>${renderInlineTokens(cell, highlightEvidence, activeBlankNum)}</td>`).join('')}</tr>`).join('');
        outBlocks.push(`<div class="toeic-table-wrap"><table class="toeic-table"><thead><tr>${thHtml}</tr></thead><tbody>${trHtml}</tbody></table></div>`);
      } else {
        proseBuf.push(lines[i]);
        i++;
      }
    }
    flushProse();
    return outBlocks.join('\n');
  }

  /* -------------------- Question Normalization & Duolingo Exercise Builders -------------------- */
  function normalizeRealItem(raw) {
    const part = String(raw.p);
    const isListening = ['1', '2', '3', '4'].includes(part);
    const tierScore = Number(raw.tierScore) || (raw.d === '400' ? 420 : raw.d === '600' ? 620 : 810);
    const tier = tierScore < 520 ? 1 : tierScore < 730 ? 2 : 3;
    const ansText = raw.ch[raw.ans] || '';
    const fullEn = raw.fullEn
      || (part === '5' ? String(raw.pr || '').replace(/_{2,}/, ansText) : '')
      || (part === '1' ? ansText : '')
      || (part === '2' ? `${raw.au || ''} — ${ansText}` : '');

    return {
      id: raw.id,
      part,
      difficulty: raw.d || '600',
      tierScore,
      skill: isListening ? 'listening' : 'reading',
      tier,
      weight: tier === 1 ? 45 : tier === 2 ? 65 : 80,
      type: isListening ? 'listening' : 'choice',
      tag: `${PART_LABELS[part] || 'TOEIC'} · ${raw.cat || (raw.d + '分級')}`,
      prompt: raw.pr || (part === '1' ? '請看照片並聆聽錄音，選出最符合畫面的敘述。' : 'Choose the best answer.'),
      promptZh: raw.prZh || '',
      fullEn,
      passage: raw.ps || '',
      passageZh: raw.pstr || '',
      audioText: raw.au || '',
      audioFile: raw.af || '',
      accentLabel: raw.ac || '',
      cues: Array.isArray(raw.cues) ? raw.cues : null,
      audioTranslation: raw.atr || '',
      answerTranslation: raw.antr || (Array.isArray(raw.ozh) ? raw.ozh[raw.ans] : ''),
      zhTranslation: raw.tr || raw.atr || '',
      options: [...raw.ch],
      optionZh: Array.isArray(raw.ozh) && raw.ozh.length === raw.ch.length ? [...raw.ozh] : raw.ch.map(() => ''),
      answer: raw.ans,
      explanation: raw.exp || '',
      image: raw.img || '',
      imageAlt: raw.alt || 'TOEIC Part 1 photograph',
      groupId: raw.gid || '',
      evidence: raw.ev || '',
      evidenceLocation: raw.evl || raw.evLoc || '',
      choiceNotes: Array.isArray(raw.cn) ? [...raw.cn] : null,
      mockSet: Number(raw.mockSet) || 0,
      mockQNo: Number(raw.mockQNo) || 0,
      source: 'real'
    };
  }

  function makeDynBase(id, part, tier, tierScore, catLabel, extra) {
    const isLis = part === '2';
    return {
      id,
      part,
      difficulty: tier === 1 ? '400' : tier === 2 ? '600' : '800',
      tierScore,
      skill: isLis ? 'listening' : 'reading',
      tier,
      weight: tier === 1 ? 45 : tier === 2 ? 65 : 80,
      type: isLis ? 'listening' : 'choice',
      tag: catLabel,
      answer: 0,
      source: 'dynamic',
      ...extra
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
      return makeDynBase(`b5k_g_${idx}`, '5', f[7], f[7] === 1 ? 400 : f[7] === 2 ? 600 : 780, `5000 動態題庫 #${idx + 1} · Part 5 詞性文法`, {
        prompt: `${sEn} ${aux} ______ ${f[4]} ${tEn}.`,
        fullEn: `${sEn} ${aux} ${f[0]} ${f[4]} ${tEn}.`,
        zhTranslation: `${sZh}${auxZh}${tZh}${f[6]}${f[5]}。`,
        options: [f[0], f[1], f[2], f[3]],
        optionZh: [`v. ${f[6]}（原形動詞）`, `n. ${f[6]}（名詞型態）`, `adj./Vpp 已${f[6]}的（分詞）`, `adv./V-ing ${f[6]}（副詞或動名詞）`],
        explanation: `「${aux}」後必接原形動詞「${f[0]}（${f[6]}）」。`,
        choiceNotes: [`正解：${f[0]} 為原形動詞，置於 ${aux} 後文法完全正確。`, `${f[1]} 為名詞型態，不可接於助動詞後。`, `${f[2]} 為形容詞/過去分詞，不符格位。`, `${f[3]} 為副詞/動名詞，不符格位。`]
      });
    }
    if (idx < 4000) {
      const vL = idx - 3000;
      const v = B5K.vs[Math.floor(vL / 50)];
      const rem = vL % 50;
      const [eEn, eZh] = B5K.ev[Math.floor(rem / 5)];
      const [lEn, lZh] = B5K.loc[rem % 5];
      const prompt = v[4].replace('{ev}', eEn).replace('{loc}', lEn);
      return makeDynBase(`b5k_v_${idx}`, '5', v[6], v[6] === 1 ? 440 : v[6] === 2 ? 640 : 810, `5000 動態題庫 #${idx + 1} · Part 5 商務字彙`, {
        prompt,
        fullEn: prompt.replace('______', v[0]),
        zhTranslation: v[5].replace('{evZh}', eZh).replace('{locZh}', lZh),
        options: [v[0], ...v[1]],
        optionZh: [v[2], ...v[3]],
        explanation: `依語意選「${v[0]}（${v[2]}）」。`,
        choiceNotes: [`正解：${v[0]}（${v[2]}）最符合商務語境。`, ...v[1].map((w, i) => `${w}（${v[3][i]}）與句意不符。`)]
      });
    }
    const pL = idx - 4000, tI = Math.floor(pL / 100), rem = pL % 100;
    const eI = Math.floor(rem / 10), lI = Math.floor((rem % 10) / 2), vr = rem % 2;
    const [eEn, eZh] = B5K.ev[eI], [lEn, lZh] = B5K.loc[lI];
    const [sEn, sZh] = B5K.subj[(eI * 2 + lI + vr * 11 + tI) % B5K.subj.length];
    const [dEn, dZh] = vr ? ['next Tuesday', '下週二'] : ['this Friday', '這週五'];
    const [flEn, flZh] = vr ? ['fifth floor', '五樓'] : ['third floor', '三樓'];
    const t = B5K.p2[tI];
    const rep = (s) => s.replace('{ev}', eEn).replace('{loc}', lEn).replace('{subj}', sEn).replace('{day}', dEn).replace('{floor}', flEn);
    const repZ = (s) => s.replace('{evZh}', eZh).replace('{locZh}', lZh).replace('{subjZh}', sZh).replace('{dayZh}', dZh).replace('{floorZh}', flZh);
    const qEn = rep(t[0]), qZh = repZ(t[1]), a0 = rep(t[2]), a0Zh = repZ(t[3]);
    return makeDynBase(`b5k_l_${idx}`, '2', t[9], t[9] === 1 ? 410 : t[9] === 2 ? 610 : 790, `5000 動態題庫 #${idx + 1} · Part 2 聽力`, {
      audioText: qEn,
      audioTranslation: qZh,
      fullEn: `${qEn} — ${a0}`,
      prompt: '請點擊播放鍵聆聽問句，並選出最適合的回應：',
      zhTranslation: `問：${qZh} 答：${a0Zh}`,
      answerTranslation: a0Zh,
      options: [a0, rep(t[4]), rep(t[6])],
      optionZh: [a0Zh, repZ(t[5]), repZ(t[7])],
      explanation: `${t[8]}`
    });
  }

  function permuteQuestionOptions(q, targetIdx = null) {
    if (!q || !Array.isArray(q.options) || q.options.length < 2) return { ...q };
    const c = { ...q };
    if (c.type === 'word_match' || c.type === 'word_bank') return c;
    if (c.audioFile && (c.part === '1' || c.part === '2')) return c;
    if (targetIdx !== null && (targetIdx < 0 || targetIdx >= c.options.length || c.answer === targetIdx)) return c;

    const rows = c.options.map((text, i) => ({
      text,
      ok: i === c.answer,
      zh: Array.isArray(c.optionZh) ? (c.optionZh[i] || '') : '',
      note: Array.isArray(c.choiceNotes) ? (c.choiceNotes[i] || '') : ''
    }));

    let ordered;
    if (targetIdx === null) {
      ordered = shuffle(rows);
    } else {
      const okRow = rows.find((r) => r.ok);
      const rest = shuffle(rows.filter((r) => !r.ok));
      let ri = 0;
      ordered = rows.map((_, i) => (i === targetIdx ? okRow : rest[ri++]));
    }
    c.options = ordered.map((r) => r.text);
    c.optionZh = ordered.map((r) => r.zh);
    c.answer = ordered.findIndex((r) => r.ok);
    if (Array.isArray(c.choiceNotes)) c.choiceNotes = ordered.map((r) => r.note);
    return c;
  }

  const randomizeQuestion = (q) => permuteQuestionOptions(q, null);
  const moveQuestionAnswerTo = (q, targetIdx) => permuteQuestionOptions(q, targetIdx);

  function shortQuestionKindLabel(q) {
    if (!q) return '實戰';
    if (q.type === 'word_bank') return '拼句';
    const map = { '1': '照片聽力', '2': '應答聽力', '3': '對話聽力', '4': '獨白聽力', '5': '單句填空', '6': '段落填空', '7': '閱讀理解' };
    return map[String(q.part)] || '實戰';
  }

  function getQuestionEnglishZones(q) {
    if (!q) return { primary: '', secondary: '' };
    if (q.type === 'word_bank') return { primary: q.fullEn || '', secondary: '' };
    const ansOpt = Array.isArray(q.options) && Number.isInteger(q.answer) ? (q.options[q.answer] || '') : '';
    const otherOpts = Array.isArray(q.options) ? q.options.filter((_, idx) => idx !== q.answer).join(' ') : '';
    if (q.part === '1' || q.part === '2') {
      return { primary: `${q.audioText || ''} ${ansOpt}`, secondary: otherOpts };
    }
    if (q.part === '3' || q.part === '4') {
      return { primary: `${q.prompt || ''} ${ansOpt} ${q.evidence || ''}`, secondary: `${q.audioText || ''} ${otherOpts}` };
    }
    if (q.part === '5' || q.part === '6') {
      return { primary: `${ansOpt} ${q.fullEn || q.prompt || ''}`, secondary: `${q.passage || ''} ${otherOpts}` };
    }
    return { primary: `${q.prompt || ''} ${ansOpt} ${q.evidence || ''}`, secondary: `${q.passage || ''} ${otherOpts}` };
  }

  function collectQuestionVocabSet(questions = []) {
    const out = new Set();
    for (const q of questions) {
      const { primary, secondary } = getQuestionEnglishZones(q);
      const tokens = `${primary} ${secondary}`.match(/[A-Za-z]{3,}/g) || [];
      for (const tok of tokens) {
        const e = lookupWord(tok);
        if (e && !ULTRA_FUNCTION_WORDS.has(e.key) && !TRIVIAL_WARMUP_WORDS.has(e.key)) {
          out.add(e.key);
        }
      }
    }
    return out;
  }

  // Contextual Duolingo Exercise 1: Extract 4 key TOEIC words DIRECTLY from the upcoming questions in this lesson!
  function buildContextualWordMatch(upcomingQuestions = [], targetScore = 400, fallbackGuideWords = []) {
    const validUpcoming = upcomingQuestions.filter(Boolean);
    const wordStats = new Map(); // key -> { entry, shortZh, bestScore, qIndices: Set, inPrimary: bool }

    validUpcoming.forEach((uq, qIdx) => {
      const { primary, secondary } = getQuestionEnglishZones(uq);
      const scanZone = (txt, isPrimary) => {
        const toks = String(txt || '').match(/[A-Za-z]{3,}/g) || [];
        for (const rawTok of toks) {
          const e = lookupWord(rawTok);
          if (!e || !e.zh || e.key.length < 3 || e.key.length > 15) continue;
          if (ULTRA_FUNCTION_WORDS.has(e.key)) continue;
          const shortMeaning = String(e.zh).split(/[；;，,／/]/)[0].replace(/^[a-z]+\.\s*/i, '').trim();
          if (shortMeaning.length < 2) continue;

          const isNonTrivial = !TRIVIAL_WARMUP_WORDS.has(e.key);
          const unmasteredBonus = state.masteredVocab.includes(e.key) ? 0 : 28;
          const zoneBonus = isPrimary ? 38 : 14;
          const trivialBonus = isNonTrivial ? 85 : 0;
          const lenBonus = e.key.length >= 5 ? 14 : e.key.length >= 4 ? 6 : 0;
          const levelBonus = Math.max(0, 22 - Math.abs((e.sc || 500) - targetScore) / 18);
          const sc = trivialBonus + zoneBonus + unmasteredBonus + lenBonus + levelBonus + (uq.type === 'word_bank' ? 12 : 0);

          if (!wordStats.has(e.key)) {
            wordStats.set(e.key, {
              key: e.key,
              entry: e,
              shortZh: shortMeaning,
              bestScore: sc,
              isNonTrivial,
              qIndices: new Set([qIdx])
            });
          } else {
            const cur = wordStats.get(e.key);
            cur.qIndices.add(qIdx);
            if (sc > cur.bestScore) cur.bestScore = sc;
          }
        }
      };
      scanZone(primary, true);
      scanZone(secondary, false);
    });

    // Bonus for words appearing across 2+ upcoming questions (double reinforcement!)
    for (const st of wordStats.values()) {
      if (st.qIndices.size >= 2) st.bestScore += 36;
    }

    const picked = [];
    const pickedKeys = new Set();
    const usedZh = new Set();

    const tryPick = (cand) => {
      if (!cand || picked.length >= 4) return false;
      if (pickedKeys.has(cand.key) || usedZh.has(cand.shortZh)) return false;
      pickedKeys.add(cand.key);
      usedZh.add(cand.shortZh);
      picked.push({
        word: cand.key,
        zh: cand.shortZh,
        fullZh: `${cand.entry.pos || ''} ${cand.entry.zh}`.trim(),
        tip: cand.entry.tip || '',
        appearLabels: []
      });
      return true;
    };

    // Pass 1: Group-aware round-robin! Pick 1 top non-trivial word from each distinct question/passage group so EVERY upcoming group is covered!
    const distinctBuckets = [];
    const seenGroupKeys = new Set();
    validUpcoming.forEach((uq, qi) => {
      const gk = uq.groupId ? `grp:${uq.groupId}` : `idx:${qi}`;
      if (!seenGroupKeys.has(gk)) {
        seenGroupKeys.add(gk);
        const indices = [];
        validUpcoming.forEach((other, oj) => {
          const ok = other.groupId ? `grp:${other.groupId}` : `idx:${oj}`;
          if (ok === gk) indices.push(oj);
        });
        distinctBuckets.push(indices);
      }
    });

    for (const bucketIndices of distinctBuckets) {
      if (picked.length >= 4) break;
      const qCands = [...wordStats.values()]
        .filter((c) => c.isNonTrivial && bucketIndices.some((bi) => c.qIndices.has(bi)) && !pickedKeys.has(c.key) && !usedZh.has(c.shortZh))
        .sort((a, b) => b.bestScore - a.bestScore);
      if (qCands.length) tryPick(qCands[0]);
    }

    // Pass 2: Remaining words appearing directly in upcoming questions (non-trivial prioritized first)
    if (picked.length < 4) {
      const restInLesson = [...wordStats.values()]
        .filter((c) => !pickedKeys.has(c.key) && !usedZh.has(c.shortZh))
        .sort((a, b) => (Number(b.isNonTrivial) - Number(a.isNonTrivial)) || (b.bestScore - a.bestScore));
      for (const c of restInLesson) {
        if (picked.length >= 4) break;
        tryPick(c);
      }
    }

    // Pass 3: Emergency safety top-up from section guide words or target-level VOCAB
    if (picked.length < 4) {
      const guideEntries = (fallbackGuideWords || []).filter((k) => VOCAB[k]).map((k) => [k, VOCAB[k]]);
      const backupPool = [...guideEntries, ...shuffle(Object.entries(VOCAB).filter(([k, v]) => k.length >= 4 && v.zh && Math.abs((v.sc || 450) - targetScore) <= 160))];
      for (const [k, v] of backupPool) {
        if (picked.length >= 4) break;
        const sm = String(v.zh).split(/[；;，,／/]/)[0].trim();
        if (sm.length >= 2 && !pickedKeys.has(k) && !usedZh.has(sm)) {
          pickedKeys.add(k);
          usedZh.add(sm);
          picked.push({ word: k, zh: sm, fullZh: `${v.pos || ''} ${v.zh}`.trim(), tip: v.tip || '', appearLabels: [] });
        }
      }
    }

    if (picked.length < 4) return null;
    return makeWordMatchItem(
      '🧩 課前關鍵單字預習',
      '先配對本關稍後題目會出現的 4 個關鍵字，等一下聽力與作答印象更深！',
      picked,
      targetScore,
      '這 4 個單字都會在接下來的題目中實戰登場，留意它們在句中的用法！'
    );
  }

  function makeWordMatchItem(tag, prompt, pairs, tierScore, explanation, extra = {}) {
    return {
      id: `duo_match_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      type: 'word_match',
      part: '5',
      skill: 'reading',
      tierScore,
      weight: 45,
      tag,
      prompt,
      pairs,
      leftOrder: shuffle([0, 1, 2, 3]),
      rightOrder: shuffle([0, 1, 2, 3]),
      zhTranslation: pairs.map((p) => `${p.word}＝${p.fullZh}`).join(' ｜ '),
      explanation,
      ...extra
    };
  }

  // Recomputes exact 1-based question appearance labels & attaches _warmupRefs onto every matching subsequent question!
  function recomputeWarmupLinks(list = []) {
    if (!Array.isArray(list) || !list.length) return list;
    for (const item of list) {
      if (item && item.type !== 'word_match') {
        item._warmupRefs = [];
        item._audioWarmupRefs = [];
      }
    }
    for (let i = 0; i < list.length; i++) {
      const wm = list[i];
      if (!wm || wm.type !== 'word_match' || !Array.isArray(wm.pairs)) continue;
      let nextMatch = list.length;
      for (let k = i + 1; k < list.length; k++) {
        if (list[k]?.type === 'word_match') { nextMatch = k; break; }
      }
      for (const pair of wm.pairs) {
        const labels = [];
        for (let j = i + 1; j < nextMatch; j++) {
          const uq = list[j];
          if (!uq) continue;
          const { primary, secondary } = getQuestionEnglishZones(uq);
          const allTokens = `${primary} ${secondary}`.match(/[A-Za-z]{3,}/g) || [];
          let matchedSurface = null;
          for (const tok of allTokens) {
            const e = lookupWord(tok);
            if (e && e.key === pair.word) {
              matchedSurface = tok;
              break;
            }
          }
          if (matchedSurface) {
            labels.push(`第 ${j + 1} 題${shortQuestionKindLabel(uq)}`);
            if (!uq._warmupRefs.some((r) => r.word === pair.word)) {
              uq._warmupRefs.push({
                word: pair.word,
                surface: matchedSurface,
                zh: pair.zh,
                fullZh: pair.fullZh
              });
            }
            // Check if this previewed word is spoken directly in the listening audio prompt/dialogue (non-spoiler listening target!)
            if (uq.audioText) {
              const audioToks = String(uq.audioText).match(/[A-Za-z]{3,}/g) || [];
              if (audioToks.some((t) => lookupWord(t)?.key === pair.word)) {
                if (!uq._audioWarmupRefs.some((r) => r.word === pair.word)) {
                  uq._audioWarmupRefs.push({ word: pair.word, zh: pair.zh });
                }
              }
            }
          }
        }
        pair.appearLabels = labels;
      }
    }
    return list;
  }

  // Duolingo Exercise 2: Sentence Word-Bank Builder (actively prefers sentences sharing vocabulary with upcoming real questions!)
  function buildWordBankExercise(targetScore = 400, excludeIds = new Set(), preferredVocabSet = null) {
    const isCleanWbCand = (q) =>
      q.p === '5'
      && q.tr && !/請依句意|選出最/.test(q.tr)
      && (q.fullEn || q.pr)
      && Array.isArray(q.ch) && q.ch.every((c) => !/\s/.test(String(c || '').trim()))
      && !/_{2,}\s*[,;:]/.test(q.pr || '');

    const candidates = BANK.filter((q) =>
      isCleanWbCand(q) && !excludeIds.has(q.id) && !drawnSet.has(q.id)
      && Math.abs((q.tierScore || 450) - targetScore) <= 185
    );
    const rawPool = candidates.length ? candidates : BANK.filter(isCleanWbCand);
    const sampled = shuffle(rawPool).slice(0, 140);

    const validSentences = [];
    for (const raw of sampled) {
      const full = (raw.fullEn || String(raw.pr).replace(/_{2,}/, raw.ch[raw.ans])).trim();
      if (/_{2,}/.test(full)) continue;
      const cleanTokens = full.replace(/[.!?]+$/, '').split(/\s+/).filter(Boolean);
      if (cleanTokens.length < 5 || cleanTokens.length > 10) continue;
      let overlap = 0;
      if (preferredVocabSet && preferredVocabSet.size) {
        const seenKeys = new Set();
        for (const t of cleanTokens) {
          const e = lookupWord(t);
          if (e && preferredVocabSet.has(e.key) && !seenKeys.has(e.key)) {
            seenKeys.add(e.key);
            overlap++;
          }
        }
      }
      validSentences.push({ raw, full, cleanTokens, overlap });
    }

    validSentences.sort((a, b) => (b.overlap - a.overlap) || (Math.random() - 0.5));
    const chosen = validSentences[0];
    if (!chosen) return null;

    const { raw, full, cleanTokens } = chosen;
    const distractors = (raw.ch || []).filter((_, idx) => idx !== raw.ans).slice(0, targetScore >= 600 ? 2 : 1);
    const bankTiles = shuffle([...cleanTokens, ...distractors]);
    excludeIds.add(raw.id);
    return {
      id: `duo_wb_${raw.id}`,
      baseId: raw.id,
      type: 'word_bank',
      part: '5',
      skill: 'reading',
      tierScore: raw.tierScore || targetScore,
      weight: 50,
      tag: '🧱 課前句型拼組實戰',
      prompt: '請依中文句意，點選下方英文字塊拼出正確商務句：',
      targetChinese: raw.tr,
      fullEn: full,
      zhTranslation: raw.tr,
      expectedTokens: cleanTokens,
      tiles: bankTiles,
      explanation: raw.exp || `完整正確句：「${full}」`
    };
  }

  /* -------------------- Unfamiliar Option Word Picker & Brand-New Question Reinforcement Engine -------------------- */
  function upsertFocusWord(info) {
    if (!info || !info.word) return;
    const w = String(info.word).toLowerCase().trim();
    const existingIdx = state.focusWords.findIndex((x) => x.word === w);
    const entry = {
      word: w,
      rootKey: info.rootKey || lookupWord(w)?.key || w,
      zh: info.zh || '',
      fullZh: info.fullZh || info.zh || '',
      pos: info.pos || '',
      wins: existingIdx >= 0 ? (state.focusWords[existingIdx].wins || 0) : 0,
      addedAt: Date.now()
    };
    if (existingIdx >= 0) state.focusWords[existingIdx] = entry;
    else state.focusWords.push(entry);
    if (state.focusWords.length > 120) state.focusWords = state.focusWords.slice(-120);
    state.masteredVocab = state.masteredVocab.filter((k) => k !== w && k !== entry.rootKey);
  }

  function removeFocusWord(word) {
    const w = String(word || '').toLowerCase().trim();
    state.focusWords = state.focusWords.filter((x) => x.word !== w);
  }

  function extractQuestionSelectableWords(q, isBlindUnchecked = false) {
    if (!q || !Array.isArray(q.options) || isBlindUnchecked) return [];
    const out = [];
    const seenWords = new Set();

    const addCand = (rawSurface, rawMeaning, badge, isOptionWord) => {
      const clean = String(rawSurface || '').toLowerCase().replace(/[^a-z-]/g, '');
      if (!clean || clean.length < 2 || seenWords.has(clean)) return false;
      const e = lookupWord(clean);
      const rootKey = e ? e.key : clean;
      const fullMeaning = String(rawMeaning || (e ? `${e.pos || ''} ${e.zh}`.trim() : '')).trim();
      if (!fullMeaning) return false;
      const posMatch = fullMeaning.match(/^(n\.|v\.|adj\.|adv\.|prep\.|conj\.|pron\.)/i);
      const pos = posMatch ? posMatch[1].toLowerCase() : (e?.pos || '');
      const shortZh = fullMeaning
        .replace(/^[a-z./-]+\s*/i, '')
        .split(/[；;，,（(／/]/)[0]
        .trim() || fullMeaning.slice(0, 12);
      seenWords.add(clean);
      out.push({
        word: clean,
        surface: rawSurface,
        rootKey,
        zh: shortZh,
        fullZh: fullMeaning,
        pos,
        badge,
        isOptionWord
      });
      return true;
    };

    // 1. Extract from each option (A)(B)(C)(D) so user can pick 1, 2, or ALL 4 option words!
    q.options.forEach((optText, i) => {
      const badge = `(${LETTERS[i] || i + 1})`;
      const ozh = Array.isArray(q.optionZh) && q.optionZh[i] ? q.optionZh[i] : '';
      const rawToks = String(optText || '').match(/[A-Za-z]+(?:-[A-Za-z]+)?/g) || [];
      if (!rawToks.length) return;

      if (rawToks.length <= 2) {
        // Single-word or 2-word option (Part 5 / Part 6 choices): always include the main option word directly!
        const mainTok = rawToks.reduce((best, cur) => (cur.length > best.length ? cur : best), rawToks[0]);
        const e = lookupWord(mainTok);
        const meaning = ozh || (e ? `${e.pos || ''} ${e.zh}`.trim() : '');
        addCand(mainTok, meaning, badge, true);
      } else {
        // Multi-word / sentence option (Part 1, 2, 3, 4, 7): pick top 1-2 TOEIC content words from this option
        const optVocabHits = [];
        for (const tok of rawToks) {
          const e = lookupWord(tok);
          if (e && e.zh && !ULTRA_FUNCTION_WORDS.has(e.key)) {
            const nonTriv = !TRIVIAL_WARMUP_WORDS.has(e.key) ? 1 : 0;
            optVocabHits.push({ tok, e, sc: nonTriv * 50 + (state.masteredVocab.includes(e.key) ? 0 : 20) + e.key.length });
          }
        }
        optVocabHits.sort((a, b) => b.sc - a.sc);
        for (const h of optVocabHits.slice(0, 1)) {
          addCand(h.e.key, `${h.e.pos || ''} ${h.e.zh}`.trim(), badge, true);
        }
      }
    });

    // 2. Also offer up to 2 high-value unfamiliar TOEIC words from the question sentence / audio transcript
    const promptSource = `${q.prompt || ''} ${q.audioText || ''}`;
    const pToks = promptSource.match(/[A-Za-z]{4,}/g) || [];
    const promptHits = [];
    for (const tok of pToks) {
      const e = lookupWord(tok);
      if (e && e.zh && !ULTRA_FUNCTION_WORDS.has(e.key) && !TRIVIAL_WARMUP_WORDS.has(e.key) && !seenWords.has(e.key)) {
        promptHits.push({ e, sc: (state.masteredVocab.includes(e.key) ? 0 : 30) + (e.sc || 500) / 30 });
      }
    }
    promptHits.sort((a, b) => b.sc - a.sc);
    let addedFromPrompt = 0;
    for (const h of promptHits) {
      if (addedFromPrompt >= 2) break;
      if (addCand(h.e.key, `${h.e.pos || ''} ${h.e.zh}`.trim(), '題幹', false)) addedFromPrompt++;
    }

    return out;
  }

  // Finds a 100% BRAND-NEW question (never the same question ID!) targeting an unfamiliar word, or crafts a fresh bilingual TOEIC cloze!
  function findOrBuildNewQuestionForWord(wordInfo, excludeIds = new Set()) {
    const targetWord = String(wordInfo.word || '').toLowerCase();
    const rootKey = String(wordInfo.rootKey || lookupWord(targetWord)?.key || targetWord).toLowerCase();

    const decorateNewQ = (qObj) => {
      const decorated = randomizeQuestion(qObj);
      decorated._isFocusNewQ = true;
      decorated._focusTargetWord = wordInfo;
      decorated.tag = `🆕 生字新題加強 · 鎖定「${wordInfo.word}」`;
      return decorated;
    };

    // Tier 1: Real BANK question (!== current question) where this exact word or root IS the correct answer!
    const exactUnseenAns = [];
    const rootUnseenAns = [];
    const exactAnyAns = [];
    const rootAnyAns = [];
    const unseenContextQs = [];

    for (const cand of BANK) {
      if (excludeIds.has(cand.id)) continue;
      const ansRaw = Array.isArray(cand.ch) && Number.isInteger(cand.ans) ? String(cand.ch[cand.ans] || '').trim() : '';
      const ansLower = ansRaw.toLowerCase();
      const ansStem = ansRaw && /^[A-Za-z-]+$/.test(ansRaw) ? (lookupWord(ansLower)?.key || ansLower) : '';
      const isUnseen = !seenSet.has(cand.id);

      if (ansLower === targetWord) {
        if (isUnseen) exactUnseenAns.push(cand);
        else exactAnyAns.push(cand);
      } else if (ansStem && ansStem === rootKey) {
        if (isUnseen) rootUnseenAns.push(cand);
        else rootAnyAns.push(cand);
      } else if (isUnseen && !cand.gid && (cand.p === '5' || cand.p === '2')) {
        const text = `${cand.fullEn || cand.pr || ''} ${cand.au || ''}`;
        if (text.toLowerCase().includes(targetWord) || text.toLowerCase().includes(rootKey)) {
          const toks = text.match(/[A-Za-z]{3,}/g) || [];
          if (toks.some((t) => t.toLowerCase() === targetWord || lookupWord(t)?.key === rootKey)) {
            unseenContextQs.push(cand);
          }
        }
      }
    }

    const bestAnsPool = exactUnseenAns.length ? exactUnseenAns
      : rootUnseenAns.length ? rootUnseenAns
      : exactAnyAns.length ? exactAnyAns
      : rootAnyAns;

    if (bestAnsPool.length) {
      const chosenRaw = bestAnsPool[Math.floor(Math.random() * Math.min(8, bestAnsPool.length))];
      excludeIds.add(chosenRaw.id);
      return decorateNewQ(normalizeRealItem(chosenRaw));
    }

    // Tier 2: Check 5,000 Dynamic Bank (B5K.gf & B5K.vs) for an unseen dynamic business sentence testing this word!
    const gfIdx = B5K.gf.findIndex((f) => f[0] === targetWord || f[0] === rootKey);
    const vsIdx = gfIdx === -1 ? B5K.vs.findIndex((v) => v[0] === targetWord || v[0] === rootKey) : -1;
    const dynBaseIdx = gfIdx !== -1 ? gfIdx * 200 + Math.floor(Math.random() * 200) : vsIdx !== -1 ? 3000 + vsIdx * 50 + Math.floor(Math.random() * 50) : -1;
    if (dynBaseIdx !== -1) {
      const dynQ = getDynamicQuestionByIndex(dynBaseIdx);
      if (!excludeIds.has(dynQ.id)) {
        excludeIds.add(dynQ.id);
        return decorateNewQ(dynQ);
      }
    }

    // Tier 3: Real unseen standalone BANK question where this word appears in the prompt or listening sentence!
    if (unseenContextQs.length) {
      const chosenCtx = unseenContextQs[Math.floor(Math.random() * Math.min(8, unseenContextQs.length))];
      excludeIds.add(chosenCtx.id);
      return decorateNewQ(normalizeRealItem(chosenCtx));
    }

    // Tier 4: 100% Guaranteed Fresh Contextual Bilingual TOEIC Question Builder (for rare words / single-hit distractors)
    const vEntry = VOCAB[targetWord] || VOCAB[rootKey] || null;
    const pos = (wordInfo.pos || vEntry?.pos || 'n.').toLowerCase();
    const shortZh = wordInfo.zh || (vEntry ? String(vEntry.zh).split(/[；;，,]/)[0].trim() : targetWord);
    const fullZh = wordInfo.fullZh || (vEntry ? `${vEntry.pos || ''} ${vEntry.zh}`.trim() : shortZh);

    // Pick 3 level-appropriate distractors of the same part of speech from VOCAB
    const samePosPool = shuffle(
      Object.entries(VOCAB).filter(([k, val]) =>
        k !== targetWord && k !== rootKey && k.length >= 3 && val.zh
        && (!pos || !val.pos || val.pos.toLowerCase() === pos)
        && !String(val.zh).includes(shortZh)
      )
    );
    const fallbackPool = samePosPool.length >= 3
      ? samePosPool
      : shuffle(Object.entries(VOCAB).filter(([k, val]) => k !== targetWord && k !== rootKey && val.zh));
    const distEntries = fallbackPool.slice(0, 3);

    let prompt = '';
    let fullEn = '';
    let zhTranslation = '';

    // If VOCAB has a bilingual collocation tip like "additional funding（額外資金）", build a real collocation cloze!
    const tipStr = vEntry?.tip || '';
    const tipMatch = tipStr.match(/^([A-Za-z][A-Za-z\s-]{4,})\s*[（(]([^）)]+)[）)]/);
    if (tipMatch && new RegExp(`\\b${targetWord}\\b`, 'i').test(tipMatch[1])) {
      const phraseEn = tipMatch[1].trim();
      const phraseZh = tipMatch[2].trim();
      prompt = `During the meeting, the coordinator emphasized the need for ${phraseEn.replace(new RegExp(`\\b${targetWord}\\b`, 'i'), '______')}.`;
      fullEn = `During the meeting, the coordinator emphasized the need for ${phraseEn}.`;
      zhTranslation = `在會議中，協調員強調了對「${phraseZh}」的需求。`;
    } else {
      const frameMap = {
        v: [`Which verb best conveys "${shortZh}"? Management decided to ______ the proposal after careful review.`, `Management decided to ${targetWord} the proposal after careful review.`, `管理層在仔細審核後，決定「${shortZh}」該項提案。`],
        adj: [`Which adjective means "${shortZh}" in this context? The director requested a more ______ plan for next quarter.`, `The director requested a more ${targetWord} plan for next quarter.`, `總監要求針對下一季提出更「${shortZh}」的計畫。`],
        adv: [`Choose the adverb meaning "${shortZh}": The staff handled the client's inquiry ______ this morning.`, `The staff handled the client's inquiry ${targetWord} this morning.`, `員工今天早上「${shortZh}」處理了客戶的詢問。`],
        prep: [`Choose the word best expressing "${shortZh}": Please review the updated schedule ______ Friday's briefing.`, `Please review the updated schedule ${targetWord} Friday's briefing.`, `請配合週五簡報（「${shortZh}」）檢視更新後的時程表。`],
        n: [`Choose the noun meaning "${shortZh}": The briefing highlighted several key points regarding ______.`, `The briefing highlighted several key points regarding ${targetWord}.`, `這場簡報強調了幾項關於「${shortZh}」的重點。`]
      };
      const key = pos.startsWith('v') ? 'v' : pos.startsWith('adj') ? 'adj' : pos.startsWith('adv') ? 'adv' : (pos.startsWith('prep') || pos.startsWith('conj')) ? 'prep' : 'n';
      [prompt, fullEn, zhTranslation] = frameMap[key];
    }

    const synId = `duo_focus_${targetWord}_${Date.now()}_${Math.floor(Math.random() * 999)}`;
    excludeIds.add(synId);
    return decorateNewQ({
      id: synId,
      part: '5',
      difficulty: '600',
      tierScore: vEntry?.sc || 560,
      skill: 'reading',
      tier: 2,
      weight: 55,
      type: 'choice',
      tag: `🆕 生字新題加強 · 鎖定「${targetWord}」`,
      prompt,
      fullEn,
      zhTranslation,
      options: [targetWord, ...distEntries.map(([k]) => k)],
      optionZh: [
        fullZh,
        ...distEntries.map(([, dv]) => `${dv.pos || ''} ${dv.zh}`.trim())
      ],
      answer: 0,
      explanation: `本題專為加深「${targetWord}（${fullZh}）」記憶而設計的新題！`,
      source: 'focus_synth'
    });
  }

  function buildFocusReinforcementPack(wordInfos = [], existingIds = new Set()) {
    if (!wordInfos.length) return [];
    const usedIds = new Set(existingIds);
    // Deduplicate while allowing up to 2 distinct surface forms per root (e.g. confirm + confirmation), max 6 new questions per burst
    const rootCounts = new Map();
    const targetList = [];
    for (const info of wordInfos) {
      const rk = info.rootKey || info.word;
      const cnt = rootCounts.get(rk) || 0;
      if (cnt >= 2) continue;
      rootCounts.set(rk, cnt + 1);
      targetList.push(info);
      if (targetList.length >= 6) break;
    }

    const newChoiceQs = [];
    for (const info of targetList) {
      const nq = findOrBuildNewQuestionForWord(info, usedIds);
      if (nq) newChoiceQs.push(nq);
    }

    const pack = [];
    if (wordInfos.length >= 2) {
      const pairs = [];
      const usedPairWords = new Set();
      const usedPairZh = new Set();
      const addPair = (w, zhRaw, fullRaw, tip = '') => {
        if (pairs.length >= 4 || usedPairWords.has(w)) return;
        const sm = String(zhRaw || fullRaw || '').split(/[；;，,]/)[0].trim();
        if (!sm || usedPairZh.has(sm)) return;
        usedPairWords.add(w);
        usedPairZh.add(sm);
        pairs.push({ word: w, zh: sm, fullZh: fullRaw || sm, tip, appearLabels: [] });
      };
      for (const info of wordInfos) addPair(info.word, info.zh, info.fullZh, VOCAB[info.rootKey]?.tip || '');
      for (const fw of state.focusWords) addPair(fw.word, fw.zh, fw.fullZh);
      if (pairs.length < 4) {
        const extraMatch = buildContextualWordMatch(newChoiceQs, estScore());
        if (extraMatch) for (const ep of extraMatch.pairs) addPair(ep.word, ep.zh, ep.fullZh, ep.tip);
      }
      if (pairs.length === 4) {
        pack.push(makeWordMatchItem(
          '🧩 剛勾選生字強化配對',
          '先把剛才勾選看不懂的單字配對記熟，馬上用全新題目驗收！',
          pairs,
          estScore(),
          '配對記熟後，接下來的全新題目就會考這幾個單字！',
          { _isFocusNewQ: true }
        ));
      }
    }

    pack.push(...newChoiceQs);
    return balanceSessionAnswers(pack);
  }

  /* -------------------- True Zero-Repeat LRU & Adaptive Sampler -------------------- */
  function sampleAdaptiveQuestions({
    parts = ['all'],
    targetScore = 500,
    count = 6,
    excludeIds = new Set(),
    preferMp3 = false,
    singleFromGroup = false,
    exactGroupLen = 0
  }) {
    if (!BANK.length) return sampleDynamic('all', count, 3);
    const wantAll = parts.includes('all');
    const partSet = new Set(parts.map(String));
    const recentBlock = new Set([...state.seenQuestions.slice(-300), ...(state.drawnQuestions || []).slice(-300)]);
    const mp3Guard = (q) => !preferMp3 || !['1', '2', '3', '4'].includes(String(q.p)) || Boolean(q.af);

    const isItemUnseen = (q) => !drawnSet.has(q.id) && !(q.gid && drawnGroupSet.has(q.gid));

    let basePool = BANK.filter((q) => !excludeIds.has(q.id) && (wantAll || partSet.has(String(q.p))) && mp3Guard(q));
    let unseenInBase = basePool.filter(isItemUnseen);

    // If preferMp3 unseen items ran low (e.g. after 486 Studio MP3 Part 2s), fall back to unseen non-MP3 items BEFORE repeating seen items!
    if (preferMp3 && unseenInBase.length < count) {
      const nonMp3Unseen = BANK.filter((q) => !excludeIds.has(q.id) && (wantAll || partSet.has(String(q.p))) && !mp3Guard(q) && isItemUnseen(q));
      if (nonMp3Unseen.length) {
        basePool = [...basePool, ...nonMp3Unseen];
        unseenInBase = basePool.filter(isItemUnseen);
      }
    }
    if (!basePool.length) {
      basePool = BANK.filter((q) => !excludeIds.has(q.id) && (wantAll || partSet.has(String(q.p))));
    }
    if (unseenInBase.length < count && !wantAll) {
      const isLis = [...partSet].some((p) => ['1', '2', '3', '4'].includes(p));
      const expandedParts = isLis ? new Set(['1', '2', '3', '4']) : new Set(['5', '6', '7']);
      const extraUnseen = BANK.filter((q) => !excludeIds.has(q.id) && !partSet.has(String(q.p)) && expandedParts.has(String(q.p)) && isItemUnseen(q) && mp3Guard(q));
      basePool = [...basePool, ...extraUnseen];
    }

    const getScore = (q) => Number(q.tierScore) || (q.d === '400' ? 420 : q.d === '600' ? 620 : 810);

    // Group cohesive items (Part 3, 4, 6, 7) vs standalone items (Part 1, 2, 5)
    let units = [];
    const groupMap = new Map();
    for (const q of basePool) {
      if (['3', '4', '6', '7'].includes(String(q.p)) && q.gid) {
        if (!groupMap.has(q.gid)) groupMap.set(q.gid, []);
        groupMap.get(q.gid).push(q);
      } else {
        units.push([q]);
      }
    }
    for (const grp of groupMap.values()) {
      grp.sort((a, b) => a.id.localeCompare(b.id));
      units.push(grp);
    }

    if (exactGroupLen > 0) {
      const exactMatches = units.filter((u) => u.length === exactGroupLen);
      if (exactMatches.length) units = exactMatches;
    }

    // Score & strictly rank units:
    // Bucket 0: 100% UNSEEN & UNDRAWN within ±125 of targetScore
    // Bucket 1: 100% UNSEEN & UNDRAWN within ±240 of targetScore
    // Bucket 2: ANY 100% UNSEEN & UNDRAWN in requested Part(s)
    // Bucket 2.5: Unseen in sibling Part (strictly preferred over ANY repeat!)
    // Bucket 3: Oldest LRU (excluding last 300 items)
    // Bucket 4: Oldest LRU fallback
    const focusRootSet = new Set((state.focusWords || []).map((fw) => fw.rootKey || fw.word));
    const ranked = units.map((u) => {
      const avgScore = u.reduce((s, q) => s + getScore(q), 0) / u.length;
      const dist = Math.abs(avgScore - targetScore);
      const anyDrawnOrSeen = u.some((q) => !isItemUnseen(q));
      const anyRecent = u.some((q) => recentBlock.has(q.id));
      const hasEv = u.some((q) => Boolean(q.ev));
      const hasMp3 = u.some((q) => Boolean(q.af));
      const primaryMatch = wantAll || partSet.has(String(u[0].p));
      const maxLruIdx = u.reduce((m, q) => Math.max(m, drawnIndexMap.get(q.id) ?? seenIndexMap.get(q.id) ?? -1), -1);
      let hitsFocusWord = false;
      if (focusRootSet.size && !anyDrawnOrSeen) {
        for (const q of u) {
          const ansW = Array.isArray(q.ch) && Number.isInteger(q.ans) ? String(q.ch[q.ans] || '').toLowerCase().trim() : '';
          if (ansW && (focusRootSet.has(ansW) || focusRootSet.has(lookupWord(ansW)?.key))) {
            hitsFocusWord = true;
            break;
          }
        }
      }

      let bucket = 4;
      if (!anyDrawnOrSeen && primaryMatch && dist <= 125) bucket = 0;
      else if (!anyDrawnOrSeen && primaryMatch && dist <= 240) bucket = 1;
      else if (!anyDrawnOrSeen && primaryMatch) bucket = 2;
      else if (!anyDrawnOrSeen) bucket = 2.5;
      else if (!anyRecent) bucket = 3;

      return {
        u,
        bucket,
        lruOrder: anyDrawnOrSeen ? maxLruIdx : -1,
        // Wide jitter (0..120) inside unseen buckets prevents deterministic ties on fixed-target tests!
        sortJitter: dist * 0.65 + (hasEv ? -12 : 0) + (preferMp3 && hasMp3 ? -25 : 0) + (hitsFocusWord ? -45 : 0) + Math.random() * 120
      };
    });

    ranked.sort((a, b) => {
      if (a.bucket !== b.bucket) return a.bucket - b.bucket;
      if (a.bucket >= 3 && a.lruOrder !== b.lruOrder) return a.lruOrder - b.lruOrder;
      return a.sortJitter - b.sortJitter;
    });

    const out = [];
    for (const r of ranked) {
      if (out.length >= count) break;
      if (singleFromGroup && r.u.length > 1) {
        // Pick 1 self-contained representative item from this unseen group (avoid sentence-insertion items when sampling 1 blank from Part 6)
        const nonSentIns = r.u.filter((q) => String(q.p) !== '6' || (q.ch || []).every((c) => String(c).split(/\s+/).length <= 5));
        const chosenRaw = (nonSentIns.length ? nonSentIns : r.u)[0];
        for (const sib of r.u) excludeIds.add(sib.id);
        out.push(randomizeQuestion(normalizeRealItem(chosenRaw)));
        continue;
      }
      if (r.u.length > 1 && out.length > 0 && out.length + r.u.length > count + 1) continue;
      for (const raw of r.u) {
        excludeIds.add(raw.id);
        out.push(randomizeQuestion(normalizeRealItem(raw)));
        if (out.length >= count && r.u.length === 1) break;
      }
    }
    return out;
  }

  function sampleDynamic(filter = 'all', count = 10, maxTier = 3) {
    const out = [];
    const ids = new Set();
    const rs = filter === 'listening' ? 4000 : 0;
    const span = filter === 'listening' ? 1000 : filter === 'grammar' ? 4000 : 5000;
    for (const allowSeen of [false, true]) {
      for (let t = 0; out.length < count && t < 600; t++) {
        const q = getDynamicQuestionByIndex(rs + Math.floor(Math.random() * span));
        if (!ids.has(q.id) && (allowSeen || !drawnSet.has(q.id)) && q.tier <= maxTier) {
          out.push(randomizeQuestion(q));
          ids.add(q.id);
        }
      }
    }
    return shuffle(out);
  }

  // Build Duolingo Gradual Escalation Lesson Set — guarantees EVERY featured Part of the lesson is represented!
  function buildDuolingoLessonSet(secIdx, lesIdx, crownTarget) {
    const sec = SECTIONS[secIdx];
    const les = sec.lessons[lesIdx];
    const ex = new Set();
    const crownBonus = crownTarget === 1 ? -25 : crownTarget === 2 ? 25 : crownTarget === 3 ? 70 : 120;
    const centerScore = Math.max(310, Math.min(960, Math.round(les.score * 0.65 + state.skillRating * 0.35 + crownBonus)));
    const realNeeded = crownTarget >= 4 ? 8 : crownTarget === 3 ? 6 : crownTarget === 2 ? 5 : 4;

    const realQs = [];
    const lParts = les.parts.map(String);

    if (lParts.length >= 4) {
      // Comprehensive boss lessons (s10-l1, s10-l3): sample 1 cohesive unit/question across featured parts
      const pickedParts = shuffle(lParts);
      for (const p of pickedParts) {
        if (realQs.length >= realNeeded) break;
        const isGrp = ['3', '4', '6', '7'].includes(p);
        const got = sampleAdaptiveQuestions({
          parts: [p],
          targetScore: centerScore,
          count: isGrp ? Math.min(3, Math.max(1, realNeeded - realQs.length)) : 1,
          excludeIds: ex,
          preferMp3: true,
          singleFromGroup: isGrp && (realNeeded - realQs.length < 3)
        });
        realQs.push(...got);
      }
    } else if (lParts.length === 2) {
      // Two-part focused lessons (e.g. Section 2 s2-l1 ['1','2'], s2-l2 ['2','3'], s2-l3 ['6','7']):
      // GUARANTEE both parts appear so lesson title & content match 100%!
      const [pA, pB] = lParts;
      const aIsGrp = ['3', '4', '6', '7'].includes(pA);
      const bIsGrp = ['3', '4', '6', '7'].includes(pB);

      if (aIsGrp && bIsGrp) {
        // e.g. s2-l3 ['6', '7'] or s9-l1 ['4', '3']: 1 complete passage/dialogue from pA + 1 complete passage/dialogue from pB!
        const qsA = sampleAdaptiveQuestions({ parts: [pA], targetScore: Math.max(300, centerScore - 30), count: pA === '6' ? 4 : 3, excludeIds: ex, preferMp3: true });
        const qsB = sampleAdaptiveQuestions({ parts: [pB], targetScore: Math.min(970, centerScore + 30), count: pB === '6' ? 4 : 3, excludeIds: ex, preferMp3: true });
        realQs.push(...qsA, ...qsB);
      } else if (aIsGrp || bIsGrp) {
        // 1 standalone part + 1 group part (e.g. s2-l2 ['2', '3'], s1-l3 ['7', '5'], s4-l2 ['4', '2'])
        const grpP = aIsGrp ? pA : pB;
        const stdP = aIsGrp ? pB : pA;
        const grpCount = grpP === '6' ? 4 : 3;
        const stdCount = Math.max(2, realNeeded - 2);
        const stdQs = sampleAdaptiveQuestions({ parts: [stdP], targetScore: Math.max(300, centerScore - 35), count: stdCount, excludeIds: ex, preferMp3: true });
        const grpQs = sampleAdaptiveQuestions({ parts: [grpP], targetScore: Math.min(970, centerScore + 25), count: grpCount, excludeIds: ex, preferMp3: true });
        realQs.push(...(aIsGrp ? [...grpQs, ...stdQs] : [...stdQs, ...grpQs]));
      } else {
        // 2 standalone parts (e.g. s2-l1 ['1', '2'] "職場實景照片入門", s1-l1 ['2', '5'])
        const cntA = Math.max(2, Math.floor(realNeeded / 2));
        const cntB = Math.max(2, realNeeded - cntA);
        const qsA = sampleAdaptiveQuestions({ parts: [pA], targetScore: Math.max(300, centerScore - 30), count: cntA, excludeIds: ex, preferMp3: true });
        const qsB = sampleAdaptiveQuestions({ parts: [pB], targetScore: Math.min(970, centerScore + 25), count: cntB, excludeIds: ex, preferMp3: true });
        realQs.push(...qsA, ...qsB);
      }
    } else {
      // Single-part deep-dive lesson: progressive warm -> core -> stretch curve
      const pOnly = lParts[0];
      if (['3', '4', '6', '7'].includes(pOnly)) {
        const targetItems = pOnly === '6' ? (crownTarget >= 3 ? 8 : 4) : (crownTarget >= 3 ? 6 : 3);
        realQs.push(...sampleAdaptiveQuestions({ parts: [pOnly], targetScore: centerScore, count: targetItems, excludeIds: ex, preferMp3: true }));
      } else {
        const warmCount = Math.max(1, Math.floor(realNeeded / 3));
        const stretchCount = Math.max(1, Math.floor(realNeeded / 3));
        const coreCount = Math.max(1, realNeeded - warmCount - stretchCount);
        const warmQs = sampleAdaptiveQuestions({ parts: lParts, targetScore: Math.max(300, centerScore - 55), count: warmCount, excludeIds: ex, preferMp3: true });
        const coreQs = sampleAdaptiveQuestions({ parts: lParts, targetScore: centerScore, count: coreCount, excludeIds: ex, preferMp3: true });
        const stretchQs = sampleAdaptiveQuestions({ parts: lParts, targetScore: Math.min(970, centerScore + 60), count: stretchCount, excludeIds: ex, preferMp3: true });
        realQs.push(...warmQs, ...coreQs, ...stretchQs);
      }
    }

    const questions = [];
    if (crownTarget === 1 || crownTarget === 2) {
      const realVocabSet = collectQuestionVocabSet(realQs);
      const wb = buildWordBankExercise(centerScore, ex, realVocabSet);
      const upcoming = wb ? [wb, ...realQs] : realQs;
      const wm = buildContextualWordMatch(upcoming, centerScore, sec.guide?.v || []);
      if (wm) questions.push(wm);
      if (wb) questions.push(wb);
    } else if (crownTarget === 3) {
      const wm = buildContextualWordMatch(realQs, centerScore, sec.guide?.v || []);
      if (wm) questions.push(wm);
    }

    questions.push(...realQs);

    // Modality-safe backup pools (never inject listening into silent reading-only lessons!)
    const hasLis = lParts.some((p) => ['1', '2', '3', '4'].includes(p));
    const hasRead = lParts.some((p) => ['5', '6', '7'].includes(p));
    const easyParts = hasLis && !hasRead ? ['2'] : !hasLis && hasRead ? ['5'] : ['2', '5'];
    const easierPool = sampleAdaptiveQuestions({ parts: easyParts, targetScore: Math.max(300, centerScore - 90), count: 2, excludeIds: ex, preferMp3: true });
    const harderPool = sampleAdaptiveQuestions({ parts: lParts.filter((p) => ['1', '2', '5'].includes(p)).length ? lParts.filter((p) => ['1', '2', '5'].includes(p)) : easyParts, targetScore: Math.min(980, centerScore + 110), count: 2, excludeIds: ex, preferMp3: true });

    return { questions, easierPool, harderPool, centerScore };
  }

  function buildPlacementSet() {
    const ex = new Set();
    return [
      ...sampleAdaptiveQuestions({ parts: ['1'], targetScore: 420, count: 1, excludeIds: ex, preferMp3: true }),
      ...sampleAdaptiveQuestions({ parts: ['2'], targetScore: 390, count: 2, excludeIds: ex, preferMp3: true }),
      ...sampleAdaptiveQuestions({ parts: ['2'], targetScore: 650, count: 1, excludeIds: ex, preferMp3: true }),
      ...sampleAdaptiveQuestions({ parts: ['3'], targetScore: 560, count: 1, excludeIds: ex, preferMp3: true, singleFromGroup: true }),
      ...sampleAdaptiveQuestions({ parts: ['4'], targetScore: 760, count: 1, excludeIds: ex, preferMp3: true, singleFromGroup: true }),
      ...sampleAdaptiveQuestions({ parts: ['5'], targetScore: 390, count: 2, excludeIds: ex }),
      ...sampleAdaptiveQuestions({ parts: ['5'], targetScore: 680, count: 2, excludeIds: ex }),
      ...sampleAdaptiveQuestions({ parts: ['6'], targetScore: 640, count: 1, excludeIds: ex, singleFromGroup: true }),
      ...sampleAdaptiveQuestions({ parts: ['7'], targetScore: 810, count: 1, excludeIds: ex, singleFromGroup: true })
    ].slice(0, 12);
  }

  function buildMiniMockSet() {
    const ex = new Set();
    const target = estScore();
    const qs = [
      ...sampleAdaptiveQuestions({ parts: ['1'], targetScore: target, count: 2, excludeIds: ex, preferMp3: true }),
      ...sampleAdaptiveQuestions({ parts: ['2'], targetScore: target, count: 2, excludeIds: ex, preferMp3: true }),
      ...sampleAdaptiveQuestions({ parts: ['3'], targetScore: target, count: 3, excludeIds: ex, preferMp3: true, exactGroupLen: 3 }).slice(0, 3),
      ...sampleAdaptiveQuestions({ parts: ['4'], targetScore: target, count: 3, excludeIds: ex, preferMp3: true, exactGroupLen: 3 }).slice(0, 3),
      ...sampleAdaptiveQuestions({ parts: ['5'], targetScore: target, count: 3, excludeIds: ex }),
      ...sampleAdaptiveQuestions({ parts: ['6'], targetScore: target, count: 4, excludeIds: ex, exactGroupLen: 4 }).slice(0, 4),
      ...sampleAdaptiveQuestions({ parts: ['7'], targetScore: target, count: 3, excludeIds: ex, exactGroupLen: 3 }).slice(0, 3)
    ];
    if (qs.length < 20) {
      qs.push(...sampleAdaptiveQuestions({ parts: ['5'], targetScore: target, count: 20 - qs.length, excludeIds: ex }));
    }
    return qs.slice(0, 20);
  }

  /* -------------------- Duolingo Path Progression Logic -------------------- */
  function getNodeCrown(lessonId) {
    if (typeof state.nodeCrowns[lessonId] === 'number') return state.nodeCrowns[lessonId];
    if (state.legendaryLessons.includes(lessonId)) return 4;
    if (state.completedLessons.includes(lessonId)) return 1;
    return 0;
  }

  function isSectionOpen(si) {
    if (si === 0) return true;
    if (si <= (state.unlockedSectionIdx || 0)) return true;
    if ((Number(state.placementScore) || 0) >= SECTIONS[si].min) return true;
    if (state.passedSectionExams.includes(SECTIONS[si - 1].id)) return true;
    // Also auto-open if all 3 lessons in previous section reached at least Lv.1!
    return SECTIONS[si - 1].lessons.every((l) => getNodeCrown(l.id) >= 1);
  }

  function isLessonOpen(si, li) {
    if (!isSectionOpen(si)) return false;
    if (li === 0) return true;
    return getNodeCrown(SECTIONS[si].lessons[li - 1].id) >= 1 || getNodeCrown(SECTIONS[si].lessons[li].id) >= 1;
  }

  function isSectionCompleted(si) {
    return SECTIONS[si].lessons.every((l) => getNodeCrown(l.id) >= 1);
  }

  function totalCrownsEarned() {
    let sum = 0;
    for (const s of SECTIONS) for (const l of s.lessons) sum += getNodeCrown(l.id);
    return sum;
  }

  const estScore = () => {
    const base = Number(state.skillRating) || Number(state.placementScore) || 360;
    return Math.min(990, Math.max(250, Math.round(base / 5) * 5));
  };

  const dailyQuests = () => [
    ['dq_xp', `達成每日目標 (${state.dailyGoalXp} XP)`, state.todayXp, state.dailyGoalXp, 35],
    ['dq_lesson', '完成 2 個闖關或刷題練習', state.todayLessons, 2, 30],
    ['dq_combo', '單場達成 4 題連擊 🔥', state.maxComboToday, 4, 40],
    ['dq_review', '完成 1 次弱點複習或 AI 對話', state.todayReviews, 1, 30]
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
    $('header-est-score').textContent = `戰力 ${estScore()} 分`;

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

    const showInstall = !IS_STANDALONE && !state.dismissedIosBanner && (IS_IOS || window.innerWidth < 680);
    $('ios-install-wrap').classList.toggle('hidden', !showInstall);
  }
  setInterval(() => { if (boostOn()) updateHeader(); }, 1000);

  function renderTab() {
    updateHeader();
    const views = { learn: renderLearn, review: renderReview, quests: renderQuests, league: renderLeague, shop: renderShop, stats: renderStats };
    (views[state.activeTab] || renderLearn)();
  }

  /* -------------------- View 1: Duolingo 10-Section Adaptive Learning Path -------------------- */
  function renderLearn() {
    const c = $('view-learn');
    const mp3Count = BANK.filter((q) => q.af).length;
    const goalPct = Math.min(100, Math.round((state.todayXp / state.dailyGoalXp) * 100));
    const crowns = totalCrownsEarned();

    // Find the single "active recommended next node" on the path for the floating Duolingo callout!
    let activeTargetId = null;
    for (let si = 0; si < SECTIONS.length; si++) {
      if (!isSectionOpen(si)) break;
      for (let li = 0; li < SECTIONS[si].lessons.length; li++) {
        const lid = SECTIONS[si].lessons[li].id;
        if (isLessonOpen(si, li) && getNodeCrown(lid) === 0) {
          activeTargetId = lid;
        }
      }
    }

    c.innerHTML = `
      <div class="card stack-md">
        <div class="row-between" style="flex-wrap:wrap;gap:10px">
          <div class="stack-xs">
            <div class="row-wrap">
              <span class="pill pill-score">即時程度 ${estScore()} 分</span>
              <span class="pill pill-amber">👑 ${crowns} 皇冠</span>
              <span class="pill pill-sky">🎙️ ${mp3Count} 題真人 MP3</span>
              ${swReady ? '<span class="pill pill-score">✓ 離線就緒</span>' : ''}
            </div>
            <h1 class="t-xl fw-black" style="margin:2px 0 0">多鄰國式漸進闖關路徑</h1>
            <p class="t-xs c-muted" style="margin:0">
              已刷不重複 <b>${state.seenQuestions.length.toLocaleString()}</b> / ${totalBankCount().toLocaleString()} 題 · 依答題表現自動微調難度，每題皆附整句中文翻譯
            </p>
          </div>
          <div class="row-wrap">
            <button id="open-pt-home" class="btn btn-3d btn-sky btn-sm" type="button">🎯 12 題定級</button>
            <button id="quick-mock-btn" class="btn btn-3d btn-indigo btn-sm" type="button">⏱️ 20 題模考</button>
            <button id="open-exams-home" class="btn btn-3d btn-amber btn-sm" type="button">📜 十回套卷</button>
          </div>
        </div>

        <div class="box-muted stack-xs">
          <div class="row-between t-xs fw-black">
            <span>🔥 今日目標進度（${state.todayXp} / ${state.dailyGoalXp} XP）</span>
            <span class="c-green">${goalPct >= 100 ? '今日達標 🎉' : `還差 ${Math.max(0, state.dailyGoalXp - state.todayXp)} XP`}</span>
          </div>
          <div class="progress-track" style="height:9px"><div class="progress-fill" style="width:${goalPct}%"></div></div>
        </div>

        <div class="row-wrap" style="gap:6px">
          <span class="t-xs fw-black c-muted">🎚️ 快速切換起步程度：</span>
          ${[
            [0, 340, '🌱 300 破冰入門'],
            [2, 500, '📦 500 基礎進階'],
            [4, 650, '💼 650 職場實戰'],
            [7, 810, '🏅 800 金色衝刺']
          ].map(([sIdx, sc, lbl]) => `<button data-preset-sec="${sIdx}" data-preset-sc="${sc}" class="preset-btn btn btn-xs ${Math.abs(estScore() - sc) < 75 ? 'btn-green' : 'btn-outline'}" type="button">${lbl}</button>`).join('')}
        </div>

        ${state.focusWords.length ? `
          <div class="box-indigo row-between" style="flex-wrap:wrap;gap:8px">
            <div class="t-xs">
              <div class="fw-black" style="color:var(--indigo)">📌 待加強生字庫（${state.focusWords.length} 個你勾選看不懂的單字）</div>
              <div class="c-muted" style="margin-top:2px">包含：${state.focusWords.slice(-5).map((f) => `${escapeHtml(f.word)}（${escapeHtml(f.zh)}）`).join('、')}${state.focusWords.length > 5 ? '…' : ''}</div>
            </div>
            <button id="home-focus-drill-btn" class="btn btn-3d btn-purple btn-xs" type="button">🎯 出新題加強複習</button>
          </div>` : ''}
      </div>

      ${SECTIONS.map((sec, si) => {
        const open = isSectionOpen(si);
        const secDone = isSectionCompleted(si);
        const chestClaimed = state.claimedChests.includes(sec.id);
        return `
          <div class="stack-md" id="sec-block-${si}">
            <div class="unit-banner" style="background:${open ? sec.color : '#64748b'};box-shadow:0 5px 0 ${open ? sec.shadow : '#475569'}">
              <div>
                <div class="t-xs fw-black" style="opacity:.92">${sec.badge}</div>
                <h2>${sec.title}</h2>
                <p>${sec.sub}</p>
              </div>
              <button data-g="${si}" class="gb-btn btn btn-xs" style="background:rgba(255,255,255,.22);color:#fff" type="button">📖 秘笈</button>
            </div>

            <div class="node-path">
              ${sec.lessons.map((l, li) => {
                const cr = getNodeCrown(l.id);
                const uo = isLessonOpen(si, li);
                const isCurrent = l.id === activeTargetId;
                const bg = cr >= 4 ? '#9333EA' : cr === 3 ? '#F59E0B' : cr >= 1 ? sec.color : uo ? sec.color : 'var(--surface-3)';
                const sh = cr >= 4 ? '#6B21A8' : cr === 3 ? '#B45309' : cr >= 1 ? sec.shadow : uo ? sec.shadow : 'var(--border-strong)';
                const icon = !uo ? '🔒' : cr >= 4 ? '👑' : l.icon;
                const sCurve = li === 1 ? 'node-offset-r' : li === 2 ? 'node-offset-l' : '';
                const starsHtml = uo
                  ? `<div class="crown-row">${cr >= 4 ? '👑 傳奇制霸' : [1, 2, 3].map((n) => (cr >= n ? '⭐' : '☆')).join('')}</div>`
                  : '';
                return `
                  <div class="node-wrap ${sCurve}">
                    <div class="${isCurrent ? 'node-active-ring' : ''}" style="position:relative">
                      ${isCurrent ? '<div class="duo-callout">▶ 從這開始</div>' : ''}
                      <button data-si="${si}" data-li="${li}" ${uo ? '' : 'disabled'}
                        class="ls-btn node-btn" style="background:${bg};--node-shadow:${sh};color:${uo ? '#fff' : 'var(--text-4)'};font-size:28px" type="button">
                        ${icon}
                      </button>
                    </div>
                    <div style="text-align:center;margin-top:7px">
                      <div class="t-sm fw-black" style="color:${uo ? 'var(--text)' : 'var(--text-4)'}">${l.title}</div>
                      ${starsHtml}
                    </div>
                  </div>`;
              }).join('')}

              <!-- Duolingo Section Reward Chest -->
              <div class="node-wrap">
                <button data-chest="${sec.id}" ${secDone && !chestClaimed ? '' : 'disabled'}
                  class="chest-claim-btn chest-btn" style="opacity:${chestClaimed ? 0.55 : secDone ? 1 : 0.45}" type="button" title="完成本區 3 關即可開寶箱">
                  <span>${chestClaimed ? '📭' : '🎁'}</span>
                </button>
                <div class="t-xs fw-black c-muted" style="margin-top:4px">${chestClaimed ? '已領寶箱 ✓' : secDone ? '點擊領 +60 💎！' : '完成本區開寶箱'}</div>
              </div>

              ${!open && si > 0 ? `<button data-jp="${si}" class="jp-btn btn btn-3d btn-outline btn-sm" type="button">⚡ 跳級測驗：直接解鎖第 ${si + 1} 區（${sec.badge}）</button>` : ''}
            </div>
          </div>`;
      }).join('')}
    `;

    $('open-pt-home').onclick = startPlacement;
    $('quick-mock-btn').onclick = startMiniMock;
    if ($('open-exams-home')) {
      $('open-exams-home').onclick = () => {
        state.activeTab = 'review';
        state.practiceSubTab = 'exams';
        save();
        renderTab();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
    if ($('home-focus-drill-btn')) $('home-focus-drill-btn').onclick = startFocusWordDrill;
    c.querySelectorAll('.preset-btn').forEach((b) => (b.onclick = () => {
      const sIdx = Number(b.dataset.presetSec);
      const sc = Number(b.dataset.presetSc);
      state.unlockedSectionIdx = Math.max(state.unlockedSectionIdx || 0, sIdx);
      state.skillRating = sc;
      state.starterPresetChosen = true;
      save();
      renderLearn();
      toast(`已切換至 ${sc} 分起步程度！系統將從此難度漸進調整`);
      document.getElementById(`sec-block-${sIdx}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    c.querySelectorAll('.gb-btn').forEach((b) => (b.onclick = () => openGuide(Number(b.dataset.g))));
    c.querySelectorAll('.ls-btn').forEach((b) => (b.onclick = () => openNodePopover(Number(b.dataset.si), Number(b.dataset.li))));
    c.querySelectorAll('.chest-claim-btn').forEach((b) => (b.onclick = () => {
      const cid = b.dataset.chest;
      if (state.claimedChests.includes(cid)) return;
      state.claimedChests.push(cid);
      state.gems += 60;
      save(); playTone('complete'); fireConfetti();
      toast('🎁 開啟過關寶箱！獲得 +60 💎');
      renderLearn(); updateHeader();
    }));
    c.querySelectorAll('.jp-btn').forEach((b) => (b.onclick = () => startJumpExam(Number(b.dataset.jp))));
  }

  // Duolingo Node Popover (shows Crown Levels 1 -> 2 -> 3 -> Legendary!)
  function openNodePopover(si, li) {
    const sec = SECTIONS[si];
    const les = sec.lessons[li];
    const cr = getNodeCrown(les.id);
    const nextCrown = Math.min(4, cr + 1);
    $('np-header').style.background = cr >= 4 ? '#9333EA' : sec.color;
    $('np-sub').textContent = `${sec.badge} · 進度 ${Math.min(3, cr)}/3 ⭐${cr >= 4 ? ' 👑' : ''}`;
    $('np-title').textContent = `${les.icon} ${les.title}`;

    const stageDescs = {
      1: ['🌱 第 1 階：關鍵字預習＋實戰呼應', '先配對本關「後續題目即將出現」的 4 個關鍵單字並練習拼句，再進入聽力與閱讀題實戰加深記憶！', '+35 XP'],
      2: ['🚀 第 2 階：進階字彙預習＋句構強化', '預習新一輪未做過進階題的 4 個核心商務字與句型拼組，難度微升 +40 分穩步進階！', '+45 XP'],
      3: ['🔥 第 3 階：高分核心字鎖定挑戰', '先鎖定本輪高分實戰題的 4 個關鍵誘答字，再連續挑戰 6 題高分題摘下 3 星滿冠！', '+55 XP'],
      4: ['👑 傳奇紫冠大師挑戰', '無課前提示！直接開啟 8 題高強度實戰盲聽與陷阱題，制霸可獲紫色傳奇皇冠！', '+90 XP']
    };
    const [stTitle, stDesc, stXp] = stageDescs[nextCrown];

    $('np-body').innerHTML = `
      <div class="box-muted stack-xs">
        <div class="row-between">
          <span class="fw-black t-sm">${stTitle}</span>
          <span class="pill pill-amber">${stXp}</span>
        </div>
        <p class="t-xs c-muted" style="margin:0">${stDesc}</p>
      </div>
      <div class="t-xs c-muted">🎯 涵蓋題型：${les.parts.map((p) => PART_LABELS[p]).join('、')} · 保證優先抽未見過新題</div>
      <button id="np-start-btn" class="btn btn-3d ${nextCrown === 4 ? 'btn-purple' : 'btn-green'} btn-full" type="button">
        ${cr >= 4 ? '👑 再次刷傳奇新題 (+80 XP)' : `▶ 開始挑戰（第 ${nextCrown === 4 ? '傳奇' : nextCrown} 階）`}
      </button>
      ${cr >= 1 ? `<button id="np-warmup-btn" class="btn btn-outline btn-full btn-sm" type="button">🌱 輕鬆複習第 1 階暖身模式（配對＋拼句）</button>` : ''}
    `;

    $('np-start-btn').onclick = () => {
      hideModal('node-popover-modal');
      startDuolingoLesson(si, li, nextCrown);
    };
    if ($('np-warmup-btn')) {
      $('np-warmup-btn').onclick = () => {
        hideModal('node-popover-modal');
        startDuolingoLesson(si, li, 1, true);
      };
    }
    showModal('node-popover-modal');
  }

  function openGuide(si) {
    const u = SECTIONS[si];
    $('guidebook-header').style.background = u.color;
    $('guidebook-title').textContent = u.title;
    const b = $('guidebook-body');
    b.innerHTML = `
      ${u.guide.g.map(([t, d]) => `<div class="box-muted"><div class="fw-black t-sm">${escapeHtml(t)}</div><p class="t-xs c-muted" style="margin:4px 0 0">${escapeHtml(d)}</p></div>`).join('')}
      <div class="stack-xs">
        <div class="t-xs fw-black c-muted">本區核心單字（點擊聽真人發音）</div>
        ${u.guide.v.filter((k) => VOCAB[k]).map((k) => {
          const v = VOCAB[k];
          return `<button data-sp="${k}" class="gsp card card-tight row-between" style="text-align:left;width:100%" type="button">
            <div>
              <div><span class="fw-black">${k}</span> <span class="t-xs mono c-dim">${escapeHtml(v.ipa || '')}</span> <span class="t-xs fw-black c-green">${escapeHtml(v.pos)} ${escapeHtml(v.zh)}</span></div>
              <div class="t-xs c-muted" style="margin-top:2px">${escapeHtml(v.tip || '')}</div>
            </div>
            <span class="t-lg">🔊</span>
          </button>`;
        }).join('')}
      </div>`;
    preloadWordsAudio(u.guide.v.filter((k) => VOCAB[k]));
    b.querySelectorAll('.gsp').forEach((x) => (x.onclick = () => speakWord(x.dataset.sp, 1.08)));
    showModal('guidebook-modal');
  }

  /* -------------------- View 2: Practice Center + Weakness Radar + Interactive Mini-Games -------------------- */
  function findWeakestPart() {
    let worst = '5', worstAcc = 999;
    for (const p of ['1', '2', '3', '4', '5', '6', '7']) {
      const st = state.partStats[p];
      if (st && st.tot >= 2) {
        const acc = st.ok / st.tot;
        if (acc < worstAcc) { worstAcc = acc; worst = p; }
      }
    }
    return worst;
  }

  function renderReview() {
    const c = $('view-review');
    const sub = state.practiceSubTab || 'drill';
    const subTabs = [
      ['drill', '🎯 刷題'],
      ['exams', '📜 十回套卷'],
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
      const diffs = [['all', '🎯 自動適應程度'], ['400', '300–450 入門'], ['600', '550–700 進階'], ['800', '780+ 金色證書']];
      const weakP = findWeakestPart();

      body = `
        <div class="card stack-sm">
          <div class="row-between" style="flex-wrap:wrap">
            <div>
              <div class="fw-black t-md">🎮 多鄰國互動特訓 & 智慧弱點強化</div>
              <div class="t-xs c-muted">不想只做選擇題？用配對消消樂、字塊拼句與弱點雷達輕鬆提升戰力！</div>
            </div>
          </div>
          <div class="grid-2">
            <button id="duo-fun-drill" class="btn btn-3d btn-green btn-sm" type="button">🧩 單字配對＋字塊拼句特訓</button>
            <button id="weak-part-drill" class="btn btn-3d btn-indigo btn-sm" type="button">🧠 強化弱點（${PART_LABELS[weakP]}）</button>
          </div>
          ${state.focusWords.length ? `
            <div class="box-indigo row-between" style="flex-wrap:wrap;gap:8px">
              <div class="t-xs">
                <span class="fw-black" style="color:var(--indigo)">📌 已勾選待加強生字（${state.focusWords.length} 字）：</span>
                <span class="c-muted">${state.focusWords.slice(-6).map((f) => escapeHtml(f.word)).join(', ')}${state.focusWords.length > 6 ? '…' : ''}</span>
              </div>
              <div class="row" style="gap:6px">
                <button id="rev-focus-drill" class="btn btn-3d btn-purple btn-xs" type="button">🎯 針對生字出新題加強</button>
                <button id="clear-focus-words" class="btn btn-outline btn-xs" type="button">清空</button>
              </div>
            </div>` : ''}
        </div>

        <div class="card stack-md">
          <div>
            <div class="row-between">
              <h2 class="t-lg fw-black" style="margin:0">Part 1–7 全題庫零重複刷題</h2>
              <span class="pill pill-sky">精選 ${BANK.length.toLocaleString()} 題</span>
            </div>
            <p class="t-xs c-muted" style="margin:4px 0 0">LRU 記憶佇列保證優先抽未做過的新題；每個答案選項與原句皆附完整繁體中文翻譯。</p>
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
            <div class="row-between"><span class="fw-black t-md">⏱️ 20 題適應性迷你模考</span><span class="pill pill-amber">Part 1–7</span></div>
            <p class="t-xs c-muted" style="margin:0">依你目前程度抽取 10 題真人聽力＋10 題閱讀，考完自動更新預估分數。</p>
            <button id="start-mini-mock" class="btn btn-3d btn-indigo btn-full btn-sm" type="button">開始 20 題計時模考</button>
          </div>
          <div class="card stack-sm">
            <div class="row-between"><span class="fw-black t-md">♾️ 5,000 動態零重複題庫</span><span class="pill pill-score">無限刷</span></div>
            <p class="t-xs c-muted" style="margin:0">針對高頻商務文法、必考字彙與 Part 2 應答進行海量不重複訓練（全選項附翻譯）。</p>
            <div class="row" style="gap:8px">
              <button id="dyn-mix" class="btn btn-3d btn-amber-soft btn-sm" style="flex:1" type="button">混合 10 題</button>
              <button id="dyn-lis" class="btn btn-3d btn-sky btn-sm" style="flex:1" type="button">聽力 10 題</button>
            </div>
          </div>
        </div>`;
    } else if (sub === 'exams') {
      const sets = Array.from({ length: 10 }, (_, idx) => {
        const setNo = idx + 1;
        const items = BANK.filter((q) => Number(q.mockSet) === setNo);
        const done = items.filter((q) => seenSet.has(q.id)).length;
        const lisItems = items.filter((q) => ['1', '2', '3', '4'].includes(String(q.p)));
        const readItems = items.filter((q) => ['5', '6', '7'].includes(String(q.p)));
        const lisDone = lisItems.filter((q) => seenSet.has(q.id)).length;
        const readDone = readItems.filter((q) => seenSet.has(q.id)).length;
        return { setNo, total: items.length, done, lisTotal: lisItems.length, lisDone, readTotal: readItems.length, readDone };
      });
      const totalExamQs = sets.reduce((s, x) => s + x.total, 0);
      const totalExamDone = sets.reduce((s, x) => s + x.done, 0);

      body = `
        <div class="card stack-xs">
          <div class="row-between" style="flex-wrap:wrap;gap:8px">
            <div>
              <h2 class="t-lg fw-black" style="margin:0">📜 全真十回完整模擬套卷（共 ${totalExamQs.toLocaleString()} 題）</h2>
              <p class="t-xs c-muted" style="margin:4px 0 0">每回皆為標準 200 題架構（Part 1 照片、Part 2 應答、Part 3 雙人/三人與圖表對話、Part 4 廣播圖表獨白、Part 5–7 單篇/雙篇/三篇跨文閱讀），全數配備真人多聲道 MP3 與繁中詳解，自動接續未做題目絕不重複！</p>
            </div>
            <span class="pill pill-score">總進度 ${totalExamDone} / ${totalExamQs} 題</span>
          </div>
        </div>
        <div class="exam-set-grid">
          ${sets.map((st) => {
            const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
            return `
              <div class="card card-tight stack-sm">
                <div class="row-between">
                  <span class="fw-black t-md">📘 全真模考 第 ${st.setNo} 回</span>
                  <span class="pill ${pct >= 100 ? 'pill-score' : 'pill-sky'}">${st.done} / ${st.total || 200} 題 (${pct}%)</span>
                </div>
                <div class="progress-track" style="height:8px"><div class="progress-fill" style="width:${pct}%"></div></div>
                <div class="row-between t-xs c-muted">
                  <span>🎧 聽力 ${st.lisDone}/${st.lisTotal || 100}</span>
                  <span>📖 閱讀 ${st.readDone}/${st.readTotal || 100}</span>
                </div>
                <div class="row" style="gap:6px;flex-wrap:wrap">
                  <button data-exam-set="${st.setNo}" data-exam-scope="next25" class="exam-run-btn btn btn-3d btn-green btn-xs" style="flex:1.2" type="button">▶ 接續刷 25 題</button>
                  <button data-exam-set="${st.setNo}" data-exam-scope="listening" class="exam-run-btn btn btn-3d btn-sky btn-xs" style="flex:1" type="button">🎧 聽力 25 題</button>
                  <button data-exam-set="${st.setNo}" data-exam-scope="reading" class="exam-run-btn btn btn-3d btn-indigo btn-xs" style="flex:1" type="button">📖 閱讀 25 題</button>
                </div>
              </div>`;
          }).join('')}
        </div>`;
    } else if (sub === 'mistakes') {
      if (_lastMistake) {
        body += `<div class="card card-tight row-between" style="background:#0f172a;color:#fff">
          <span class="t-xs fw-bold">剛才移除了 1 題錯題，按錯了嗎？</span>
          <button id="undo-m-btn" class="btn btn-xs btn-amber" type="button">↩️ 復原</button>
        </div>`;
      }
      body += !state.mistakes.length
        ? `<div class="card" style="text-align:center;padding:36px 20px"><div style="font-size:40px">🎉</div><h2 class="t-lg fw-black" style="margin:8px 0 4px">目前沒有待複習錯題！</h2><p class="t-sm c-muted" style="margin:0">答錯的題目會自動收錄於此，隨時可進行消除特訓。</p></div>`
        : `<div class="row-between"><span class="t-sm fw-black c-muted">共 ${state.mistakes.length} 題待複習</span><button id="md-btn" class="btn btn-3d btn-green btn-sm" type="button">🔥 錯題消除特訓</button></div>
           <div class="stack-sm">${state.mistakes.map((m, i) => `
             <div class="card card-tight stack-xs">
               <div class="row-between">
                 <span class="pill pill-rose">${escapeHtml(m.tag)}</span>
                 <button data-rm="${i}" class="rm-m btn btn-xs btn-ghost c-green" type="button">✓ 我已掌握</button>
               </div>
               <div class="t-sm fw-bold" style="white-space:pre-line">${escapeHtml(m.prompt)}</div>
               <div class="box-green t-xs fw-black">✅ 正解：${escapeHtml(m.correctText)}${m.fullZh ? `\n🌐 整句翻譯：${escapeHtml(m.fullZh)}` : ''}</div>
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
        ${entries.length > 80 ? `<div class="t-xs c-dim" style="text-align:center;margin-top:8px">顯示前 80 筆（共 ${entries.length.toLocaleString()} 筆），請輸入關鍵字篩選或點「🃏 閃卡」。</div>` : ''}`;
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
                : `<div class="t-xs c-dim" style="margin-top:10px">👆 點擊卡片翻面看中文與雙語例句</div>`}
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
              <input id="vocab-search" class="input" type="search" autocomplete="off" value="${escapeHtml(state.vocabQuery)}" placeholder="搜尋英文單字或中文釋義（共 ${Object.keys(VOCAB).length.toLocaleString()} 字）..." />
              <button id="start-flashcards" class="btn btn-3d btn-indigo btn-sm" style="flex-shrink:0" type="button">🃏 閃卡</button>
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
      const mp3Total = BANK.filter((q) => q.af).length;
      const p1Total = BANK.filter((q) => String(q.p) === '1').length;
      body = `
        <div class="card stack-sm">
          <h2 class="t-md fw-black" style="margin:0">✅ 全站 ${totalBankCount().toLocaleString()} 題（零重複真題庫 ${BANK.length.toLocaleString()} 題）與真人語音架構</h2>
          <div class="box-green t-xs">
            <b>1. 彰師電子小黑貓 全真十回多益套卷與原創題庫（GBgggg/ncue-ee-blackcat）＋ TOEIC Question Ocean（MIT）</b><br />
            完整收錄 10 回標準 200 題全真套卷與分級實戰題（含 <b>${p1Total} 張 Part 1 實景照片</b>、Part 3 三人對話與圖表聽力、Part 4 圖表獨白、Part 6 完整篇章填空、Part 7 單篇／雙篇／三篇跨文整合閱讀與黃底證據句定位），全站已執行嚴格骨架去重，<b>0 模板複製題、100% 每題與每選項皆附完整繁體中文翻譯</b>。
          </div>
          <div class="box-indigo t-xs">
            <b>2. 繁中多益字彙雙語例句庫 kknono668/toeic-vocab-tw（CC BY-SA 4.0）</b><br />
            精選逾 <b>10,200 題</b>不重複分級商務實句填空與同字根四選一詞性變化題，以及 <b>${Object.keys(VOCAB).length.toLocaleString()} 字</b>核心多益單字庫。
          </div>
          <div class="box-sky t-xs">
            <b>3. ${mp3Total.toLocaleString()} 題高音質多說話者真人錄音 MP3 ＋ 雲端自然神經網路語音</b><br />
            美/英/澳/加多國口音＋Part 3 真實男女雙人與三人實境對話錄音，支援一鍵重播、單句點擊重播、倍速不變調與離線快取。
          </div>
          <div class="box-amber t-xs">
            <b>4. 全局零重複抽題引擎 ＋ 5,000 動態題庫</b><br />
            純真題庫 <b>${BANK.length.toLocaleString()} 題</b> ＋ 動態題庫 <b>5,000 題</b>（合計 <b>${totalBankCount().toLocaleString()} 題</b>），跨闖關、定級、模考與特訓全局記錄已抽題號與題組，絕不重複出題。
          </div>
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
    if ($('duo-fun-drill')) $('duo-fun-drill').onclick = startDuoFunDrill;
    if ($('rev-focus-drill')) $('rev-focus-drill').onclick = startFocusWordDrill;
    if ($('clear-focus-words')) $('clear-focus-words').onclick = () => { state.focusWords = []; save(); toast('已清空待加強生字清單'); renderReview(); };
    if ($('weak-part-drill')) {
      const wp = findWeakestPart();
      $('weak-part-drill').onclick = () => startCustomDrill(wp, 'all', 6);
    }
    if ($('start-filtered-6')) $('start-filtered-6').onclick = () => startCustomDrill(state.drillPart, state.drillDiff, 6);
    if ($('start-filtered-12')) $('start-filtered-12').onclick = () => startCustomDrill(state.drillPart, state.drillDiff, 12);
    if ($('start-mini-mock')) $('start-mini-mock').onclick = startMiniMock;
    c.querySelectorAll('.exam-run-btn').forEach((b) => (b.onclick = () => startFullExamSet(Number(b.dataset.examSet), b.dataset.examScope)));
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

    const bindVocabGridButtons = () => {
      const wrap = $('vocab-grid-wrap');
      if (!wrap) return;
      wrap.querySelectorAll('.vs-b').forEach((b) => (b.onclick = () => speakWord(b.dataset.vs, 1.08)));
      wrap.querySelectorAll('.vm-b').forEach((b) => (b.onclick = () => {
        toggleMasteredWord(b.dataset.vm);
        if (typeof c._renderVocabGrid === 'function') { wrap.innerHTML = c._renderVocabGrid(); bindVocabGridButtons(); }
      }));
    };
    bindVocabGridButtons();
    if ($('vocab-search')) {
      $('vocab-search').oninput = (e) => {
        state.vocabQuery = e.target.value;
        const wrap = $('vocab-grid-wrap');
        if (wrap && typeof c._renderVocabGrid === 'function') { wrap.innerHTML = c._renderVocabGrid(); bindVocabGridButtons(); }
      };
    }
    c.querySelectorAll('.vf-b').forEach((b) => (b.onclick = () => { state.vocabFilter = b.dataset.vf; save(); renderReview(); }));
    if ($('start-flashcards')) {
      $('start-flashcards').onclick = () => {
        const pool = Object.entries(VOCAB).filter(([k]) => state.vocabFilter === 'mastered' ? state.masteredVocab.includes(k) : state.vocabFilter === 'unfamiliar' ? !state.masteredVocab.includes(k) : true);
        flashcardState = { list: shuffle(pool), idx: 0, flipped: false };
        renderReview();
        if (flashcardState.list[0]) {
          preloadWordsAudio(flashcardState.list.slice(0, 4).map((x) => x[0]));
          speakWord(flashcardState.list[0][0], 1.08);
        }
      };
    }
    if (flashcardState) {
      if ($('fc-exit')) $('fc-exit').onclick = () => { stopAllAudio(); flashcardState = null; renderReview(); };
      if ($('fc-card')) $('fc-card').onclick = () => { flashcardState.flipped = !flashcardState.flipped; renderReview(); };
      const cur = flashcardState.list[flashcardState.idx];
      if (cur && $('fc-speak')) $('fc-speak').onclick = () => speakWord(cur[0], 1.08);
      if (cur && $('fc-slow')) $('fc-slow').onclick = () => speakWord(cur[0], 0.80);
      if (cur && $('fc-master')) $('fc-master').onclick = () => { toggleMasteredWord(cur[0]); renderReview(); };
      if ($('fc-prev')) $('fc-prev').onclick = () => {
        flashcardState.idx = (flashcardState.idx - 1 + flashcardState.list.length) % flashcardState.list.length;
        flashcardState.flipped = false; renderReview();
        speakWord(flashcardState.list[flashcardState.idx][0], 1.08);
      };
      if ($('fc-next')) $('fc-next').onclick = () => {
        flashcardState.idx = (flashcardState.idx + 1) % flashcardState.list.length;
        flashcardState.flipped = false; renderReview();
        preloadWordsAudio(flashcardState.list.slice(flashcardState.idx, flashcardState.idx + 3).map((x) => x[0]));
        speakWord(flashcardState.list[flashcardState.idx][0], 1.08);
      };
    }
  }

  /* -------------------- Views 3–6: Quests, League, Shop, Stats -------------------- */
  function renderQuests() {
    const c = $('view-quests');
    c.innerHTML = `
      <div class="card card-tight row-between">
        <div><div class="fw-black t-sm">🔥 每日學習強度目標</div><div class="t-xs c-muted">像多鄰國一樣設定適合自己的每日節奏</div></div>
        <div class="row" style="gap:5px">
          ${[[30, '輕鬆'], [50, '標準'], [100, '衝刺']].map(([g, l]) => `<button data-dg="${g}" class="dg-b btn btn-xs ${state.dailyGoalXp === g ? 'btn-green' : 'btn-outline'}" type="button">${l} ${g}XP</button>`).join('')}
        </div>
      </div>
      <div class="stack-sm">${dailyQuests().map(([id, t, cur, tgt, rw]) => {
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
    c.querySelectorAll('.dg-b').forEach((b) => (b.onclick = () => { state.dailyGoalXp = Number(b.dataset.dg); save(); renderQuests(); updateHeader(); }));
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
        <div><div class="t-xs fw-black" style="color:#fde047">SUPER + MAX 全功能解鎖</div><div class="t-md fw-black">無限愛心 · 整句詳解 · 角色扮演</div></div>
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
    const sampleP3 = BANK.find((q) => q.p === '3' && q.af);
    const radarRows = ['1', '2', '3', '4', '5', '6', '7'].map((p) => {
      const st = state.partStats[p] || { ok: 0, tot: 0 };
      const pct = st.tot ? Math.round((st.ok / st.tot) * 100) : null;
      return `<div class="row-between t-xs">
        <span class="fw-bold" style="width:125px">${PART_LABELS[p]}</span>
        <div class="progress-track" style="flex:1;height:8px"><div class="progress-fill" style="width:${pct ?? 0}%"></div></div>
        <span class="mono fw-black" style="width:68px;text-align:right">${pct !== null ? `${pct}% (${st.tot})` : '未作答'}</span>
      </div>`;
    }).join('');

    c.innerHTML = `
      <div class="card row-between" style="flex-wrap:wrap">
        <div>
          <div class="t-xs fw-black c-green">動態多益能力落點</div>
          <div class="t-2xl fw-black">${estScore()} <span class="t-sm c-dim">/ 990</span></div>
          <div class="t-xs c-muted">已摘 ${totalCrownsEarned()} 顆皇冠 · 已刷 ${state.seenQuestions.length.toLocaleString()} 題不重複紀錄</div>
        </div>
        <button id="rt-pt" class="btn btn-3d btn-green btn-sm" type="button">🎯 重新 12 題定級</button>
      </div>

      <div class="card stack-xs">
        <div class="fw-black t-sm">📊 七大題型強弱診斷</div>
        ${radarRows}
      </div>

      <div class="card stack-sm">
        <div class="row-between">
          <div>
            <div class="fw-black t-sm">📲 iOS 主畫面 App 與離線音檔包</div>
            <div class="t-xs c-muted">${IS_STANDALONE ? '已於主畫面獨立 App 模式執行 ✓' : '可加到 iPhone 主畫面全螢幕使用'} · 離線核心：${swReady ? '已就緒 ✓' : '準備中'}</div>
          </div>
          <div class="row" style="gap:6px">
            <button id="st-precache" class="btn btn-sky btn-xs" type="button">📥 離線下載</button>
            <button id="st-ios-guide" class="btn btn-outline btn-xs" type="button">教學</button>
          </div>
        </div>
        <hr class="divider" />
        <div class="row-between">
          <div><div class="fw-black t-sm">🌙 深色護眼模式</div><div class="t-xs c-muted">適合通勤與夜間刷題</div></div>
          <button id="st-dark" class="btn btn-sm ${state.darkMode ? 'btn-indigo' : 'btn-slate'}" type="button">${state.darkMode ? '已開啟 🌙' : '淺色 ☀️'}</button>
        </div>
        <div class="row-between">
          <div><div class="fw-black t-sm">🙈 Part 1 照片盲聽模式</div><div class="t-xs c-muted">開啟後作答前隱藏選項文字（傳奇關卡自動開啟）</div></div>
          <button id="st-bp1" class="btn btn-sm ${state.blindPart1 ? 'btn-green' : 'btn-slate'}" type="button">${state.blindPart1 ? '盲聽中 ✓' : '顯示文字'}</button>
        </div>
        <div class="row-between">
          <div><div class="fw-black t-sm">🎧 Part 2 應答盲聽模式</div><div class="t-xs c-muted">開啟後作答前隱藏 ABC 選項文字</div></div>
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
            <div class="fw-black t-sm">🎙️ 真人錄音測試與備援口音</div>
            <div id="voice-diag" class="t-xs c-muted">${getVoiceDiagText()}</div>
          </div>
          <div class="row" style="gap:6px">
            ${sampleP3 ? '<button id="tv-mp3" class="btn btn-3d btn-green btn-xs" type="button">🎙️ 試聽真人對話</button>' : ''}
            <button id="tv-stop" class="btn btn-outline btn-xs" type="button">⏹ 停止</button>
          </div>
        </div>
        <div class="row-wrap">${Object.entries(ACCENTS).map(([k, v]) => `<button data-ac="${k}" class="ac-b chip ${state.accent === k ? 'active' : ''}" type="button">${v.label}</button>`).join('')}</div>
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
    $('st-ios-guide').onclick = () => showModal('ios-guide-modal');
    $('st-precache').onclick = () => {
      if (!navigator.serviceWorker?.controller) return toast('請稍候離線核心啟動後再試');
      const urls = [...new Set([...BANK.filter((q) => q.img).map((q) => `./${q.img}`), ...BANK.filter((q) => q.af).map((q) => `./${q.af}`)])];
      navigator.serviceWorker.controller.postMessage({ type: 'PRECACHE_URLS', urls });
      toast(`已在背景下載 ${urls.length} 個圖片與真人音檔供離線使用！`);
    };
    $('st-dark').onclick = () => { state.darkMode = !state.darkMode; applyTheme(); save(); renderStats(); };
    $('st-bp1').onclick = () => { state.blindPart1 = !state.blindPart1; save(); renderStats(); };
    $('st-bp2').onclick = () => { state.blindPart2 = !state.blindPart2; save(); renderStats(); };
    c.querySelectorAll('.tg-b').forEach((b) => (b.onclick = () => { state.targetScore = Number(b.dataset.tg); save(); toast(`目標已更新為 ${state.targetScore} 分`); renderStats(); }));
    if ($('tv-mp3') && sampleP3) {
      $('tv-mp3').onclick = () => {
        playStudioMp3(sampleP3.af, 0, null, sampleP3.cues);
        const d = $('voice-diag'); if (d) d.textContent = getVoiceDiagText();
      };
    }
    $('tv-stop').onclick = stopAllAudio;
    c.querySelectorAll('.ac-b').forEach((b) => (b.onclick = () => {
      state.accent = b.dataset.ac; save();
      c.querySelectorAll('.ac-b').forEach((x) => x.classList.toggle('active', x.dataset.ac === state.accent));
      const d = $('voice-diag'); if (d) d.textContent = getVoiceDiagText();
      toast(`備援口音已切換為 ${ACCENTS[state.accent].label}`);
    }));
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
        state = { ...cloneDef(), ...p }; rebuildSeenMaps(); applyTheme(); save(); renderTab(); toast('進度還原成功 🎉');
      } catch { toast('備份碼格式錯誤'); }
    };
    $('open-rst').onclick = () => showModal('reset-modal');
  }

  /* -------------------- Lesson, Adaptive Engine & Duolingo Mistake Loop -------------------- */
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

  // Session-level A/B/C/D anti-streak balancer: guarantees varied answer positions across every lesson!
  function balanceSessionAnswers(questions) {
    if (!Array.isArray(questions) || !questions.length) return questions;
    const list = questions.map((q) => ({ ...q }));
    const counts = [0, 0, 0, 0];
    let prev1 = -1, prev2 = -1;

    // First reorder adjacent standalone fixed-MP3 Part 2 items if 2+ share the same answer letter
    for (let i = 1; i < list.length; i++) {
      const cur = list[i], prv = list[i - 1];
      if (cur.audioFile && cur.part === '2' && prv.audioFile && prv.part === '2' && cur.answer === prv.answer) {
        const swapIdx = list.findIndex((cand, j) => j > i && cand.audioFile && cand.part === '2' && cand.answer !== prv.answer);
        if (swapIdx !== -1) [list[i], list[swapIdx]] = [list[swapIdx], list[i]];
      }
    }

    for (let i = 0; i < list.length; i++) {
      const q = list[i];
      if (!Array.isArray(q.options) || q.options.length < 2) continue;
      const isFixedMp3 = Boolean(q.audioFile && (q.part === '1' || q.part === '2'));
      if (!isFixedMp3) {
        const n = q.options.length;
        const candidates = [];
        for (let k = 0; k < n; k++) {
          // Avoid repeating the previous answer letter when possible, and strongly forbid 3-in-a-row
          if (k === prev1 && k === prev2) continue;
          candidates.push(k);
        }
        // Pick among the least-used letters so A/B/C/D stay evenly balanced across the session
        candidates.sort((a, b) => (counts[a] - counts[b]) + (a === prev1 ? 0.6 : 0) - (b === prev1 ? 0.6 : 0) + (Math.random() - 0.5) * 0.4);
        const chosen = candidates[0] ?? q.answer;
        list[i] = moveQuestionAnswerTo(q, chosen);
      }
      const finalAns = list[i].answer;
      if (Number.isInteger(finalAns) && finalAns >= 0 && finalAns < 4) {
        counts[finalAns]++;
        prev2 = prev1;
        prev1 = finalAns;
      }
    }
    return recomputeWarmupLinks(list);
  }

  function launch(cfg) {
    if (!cfg.questions || !cfg.questions.length) return toast('此篩選條件目前無題目');
    if (!state.isMaxMember && state.hearts <= 0 && !['placement', 'jump_exam', 'mock'].includes(cfg.mode)) {
      showModal('hearts-modal');
      return;
    }
    stopAllAudio();
    const balancedQs = balanceSessionAnswers(cfg.questions);
    markQuestionsDrawn(balancedQs);
    session = {
      ...cfg,
      questions: balancedQs,
      initialTotal: balancedQs.length,
      retryQueue: [],
      inRetryPhase: false,
      easierPool: cfg.easierPool || [],
      harderPool: cfg.harderPool || [],
      wrongStreak: 0,
      adaptiveNote: '',
      qIndex: 0,
      correctCount: 0,
      firstTryCorrect: 0,
      lCorrect: 0, lTotal: 0, rCorrect: 0, rTotal: 0,
      lPts: 0, lMax: 0, rPts: 0, rMax: 0,
      combo: 0, maxCombo: 0,
      checked: false, isCorrect: false, selectedOption: null,
      matchLeft: null, matchRight: null, matchedSet: new Set(),
      wbPickedIndices: [],
      sessionFocusWords: new Map(),
      focusPhaseInjected: false,
      focusConqueredCount: 0,
      showUnknownPanel: false,
      skippedByUnknown: false,
      revealZh: false, revealPassageZh: false, revealBlind: false, finished: false
    };
    $('replay-session-btn').classList.add('hidden');
    showModal('lesson-overlay');
    startTimer();
    renderQuestion();
  }

  async function ensureFullBankLoaded() {
    if (extLoaded) return;
    if (_fullBankPromise) await _fullBankPromise;
  }

  async function startDuolingoLesson(si, li, crownTarget = 1, isWarmupReplay = false) {
    await ensureFullBankLoaded();
    const sec = SECTIONS[si];
    const les = sec.lessons[li];
    const pack = buildDuolingoLessonSet(si, li, crownTarget);
    const xpMap = { 1: 35, 2: 45, 3: 55, 4: 90 };
    launch({
      mode: crownTarget === 4 ? 'legendary' : 'lesson',
      secIdx: si,
      lessonId: les.id,
      crownTarget,
      isWarmupReplay,
      title: `${les.title}（第 ${crownTarget === 4 ? '傳奇' : crownTarget} 階）`,
      questions: pack.questions,
      easierPool: pack.easierPool,
      harderPool: pack.harderPool,
      xpReward: xpMap[crownTarget] || 40,
      enableMistakeLoop: true,
      replay: () => startDuolingoLesson(si, li, crownTarget, isWarmupReplay)
    });
  }

  const startPlacement = async () => {
    state.hasDismissedOnboarding = true;
    save();
    hideModal('placement-intro-modal');
    await ensureFullBankLoaded();
    launch({ mode: 'placement', title: '12 題適應性多益定級測驗', questions: buildPlacementSet(), xpReward: 80, replay: startPlacement });
  };
  const startMiniMock = async () => {
    await ensureFullBankLoaded();
    launch({ mode: 'mock', title: '20 題全真迷你模考', questions: buildMiniMockSet(), xpReward: 120, replay: startMiniMock });
  };

  async function startFullExamSet(setNo = 1, scope = 'next25') {
    await ensureFullBankLoaded();
    let pool = BANK.filter((q) => Number(q.mockSet) === Number(setNo)).sort((a, b) => (a.mockQNo || 0) - (b.mockQNo || 0));
    if (scope === 'listening') pool = pool.filter((q) => ['1', '2', '3', '4'].includes(String(q.p)));
    else if (scope === 'reading') pool = pool.filter((q) => ['5', '6', '7'].includes(String(q.p)));
    if (!pool.length) return toast('套卷載入中，請稍候再試');

    let unseen = pool.filter((q) => !seenSet.has(q.id));
    if (!unseen.length) unseen = pool; // All finished -> allow fresh review from Q1

    // Pick ~25 questions while keeping multi-question groups (Part 3/4/6/7) completely intact!
    const pickedRaw = [];
    const includedGids = new Set();
    for (const q of unseen) {
      if (pickedRaw.length >= 25 && (!q.gid || !includedGids.has(q.gid))) break;
      pickedRaw.push(q);
      if (q.gid) includedGids.add(q.gid);
    }
    const qs = pickedRaw.map((raw) => randomizeQuestion(normalizeRealItem(raw)));
    const scopeLabel = scope === 'listening' ? '聽力篇' : scope === 'reading' ? '閱讀篇' : '全卷接續';
    launch({
      mode: 'mock',
      examSetNo: setNo,
      title: `📜 全真模考第 ${setNo} 回（${scopeLabel} · ${qs.length} 題）`,
      questions: qs,
      xpReward: Math.max(90, qs.length * 5),
      replay: () => startFullExamSet(setNo, scope)
    });
  }

  async function startDuoFunDrill() {
    await ensureFullBankLoaded();
    const ex = new Set();
    const sc = estScore();
    const c1Real = [
      ...sampleAdaptiveQuestions({ parts: ['2'], targetScore: Math.max(310, sc - 25), count: 1, excludeIds: ex, preferMp3: true }),
      ...sampleAdaptiveQuestions({ parts: ['5'], targetScore: Math.max(310, sc - 15), count: 1, excludeIds: ex })
    ];
    const wb1 = buildWordBankExercise(Math.max(310, sc - 20), ex, collectQuestionVocabSet(c1Real));
    const up1 = [wb1, ...c1Real].filter(Boolean);
    const wm1 = buildContextualWordMatch(up1, Math.max(310, sc - 20));

    const c2Real = [
      ...sampleAdaptiveQuestions({ parts: ['2', '3'], targetScore: Math.min(960, sc + 35), count: 1, excludeIds: ex, preferMp3: true, singleFromGroup: true }),
      ...sampleAdaptiveQuestions({ parts: ['5', '6'], targetScore: Math.min(960, sc + 40), count: 1, excludeIds: ex, singleFromGroup: true })
    ];
    const wb2 = buildWordBankExercise(Math.min(960, sc + 35), ex, collectQuestionVocabSet(c2Real));
    const up2 = [wb2, ...c2Real].filter(Boolean);
    const wm2 = buildContextualWordMatch(up2, Math.min(960, sc + 35));

    const qs = [wm1, ...up1, wm2, ...up2].filter(Boolean);
    launch({ mode: 'drill', title: '🧩 單字預習→拼句→實戰連環特訓', questions: qs, xpReward: 55, enableMistakeLoop: true, replay: startDuoFunDrill });
  }

  async function startFocusWordDrill() {
    await ensureFullBankLoaded();
    if (!state.focusWords.length) return toast('目前沒有勾選待加強的單字，做題時可隨時勾選看不懂的字！');
    const targetWords = shuffle([...state.focusWords]).slice(0, 6);
    const qs = buildFocusReinforcementPack(targetWords, new Set());
    if (!qs.length) return toast('無法產生生字特訓題組');
    launch({
      mode: 'focus_drill',
      title: `📌 待加強生字新題特訓（${targetWords.length} 字）`,
      questions: qs,
      focusPhaseInjected: true,
      xpReward: 50,
      enableMistakeLoop: true,
      replay: startFocusWordDrill
    });
  }

  async function startJumpExam(targetSecIdx) {
    await ensureFullBankLoaded();
    const sec = SECTIONS[targetSecIdx];
    const ex = new Set();
    const target = sec.baseScore - 20;
    const qs = [
      ...sampleAdaptiveQuestions({ parts: ['1', '2'], targetScore: target, count: 2, excludeIds: ex, preferMp3: true }),
      ...sampleAdaptiveQuestions({ parts: ['3', '4'], targetScore: target, count: 2, excludeIds: ex, preferMp3: true, singleFromGroup: true }),
      ...sampleAdaptiveQuestions({ parts: ['5'], targetScore: target, count: 2, excludeIds: ex }),
      ...sampleAdaptiveQuestions({ parts: ['6', '7'], targetScore: target, count: 2, excludeIds: ex, singleFromGroup: true })
    ];
    launch({
      mode: 'jump_exam',
      targetSecIdx,
      title: `⚡ 跳級考：解鎖 ${sec.title}`,
      questions: qs,
      xpReward: 100,
      replay: () => startJumpExam(targetSecIdx)
    });
  }

  async function startCustomDrill(part = 'all', diff = 'all', count = 6) {
    await ensureFullBankLoaded();
    const targetScore = diff === '400' ? 390 : diff === '600' ? 620 : diff === '800' ? 820 : estScore();
    const parts = part === 'all' ? ['all'] : [String(part)];
    const qs = sampleAdaptiveQuestions({ parts, targetScore, count, excludeIds: new Set(), preferMp3: true });
    launch({
      mode: 'drill',
      title: `${part === 'all' ? '全題型' : PART_LABELS[part]} 刷題`,
      questions: qs,
      xpReward: count * 7,
      enableMistakeLoop: true,
      replay: () => startCustomDrill(part, diff, count)
    });
  }

  async function startMistakeDrill() {
    await ensureFullBankLoaded();
    const qs = state.mistakes.map((m) => {
      if (BANK_BY_ID.has(m.id)) return randomizeQuestion(normalizeRealItem(BANK_BY_ID.get(m.id)));
      const mm = String(m.id || '').match(/^b5k_[gvl]_(\d+)$/);
      if (mm) return randomizeQuestion(getDynamicQuestionByIndex(Number(mm[1])));
      if (m.qSnap && Array.isArray(m.qSnap.options)) return randomizeQuestion({ ...m.qSnap });
      return null;
    }).filter(Boolean);
    if (!qs.length) return toast('目前沒有可特訓的錯題');
    launch({ mode: 'mistake_drill', title: '錯題消除特訓', questions: shuffle(qs).slice(0, 12), xpReward: Math.min(120, qs.length * 12), enableMistakeLoop: true, replay: startMistakeDrill });
  }

  function startRoleplay(idx) {
    stopAllAudio();
    const baseRp = ROLEPLAY[idx];
    const rp = {
      ...baseRp,
      turns: baseRp.turns.map((t) => ({ ...t, ch: shuffle(t.ch) }))
    };
    session = { mode: 'roleplay', rp, title: `AI 對話：${rp.title}`, tIdx: 0, sel: null, checked: false, score: 0, finished: false, replay: () => startRoleplay(idx) };
    stopTimer();
    $('lesson-timer-badge').classList.add('hidden');
    $('replay-session-btn').classList.add('hidden');
    showModal('lesson-overlay');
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
            <div class="t-xs c-muted" style="margin-top:4px">🌐 ${escapeHtml(t.pZ)}</div>
          </div>
          <div class="stack-xs">
            <button id="rp1" class="btn btn-xs btn-sky" type="button">🔊 1.0x</button>
            <button id="rp07" class="btn btn-xs btn-amber-soft" type="button">🐢 0.75x</button>
          </div>
        </div>
        <div class="stack-sm">
          ${t.ch.map((ch, i) => `<button data-ro="${i}" ${session.checked ? 'disabled' : ''} class="ro option-btn ${session.sel === i ? 'selected' : ''}" type="button">
            <span class="option-letter">${LETTERS[i]}</span>
            <div class="opt-content">
              <span>${escapeHtml(ch[0])}</span>
              ${session.checked ? `<span class="opt-zh">🌐 整句翻譯：${escapeHtml(ch[1])}</span>` : ''}
            </div>
          </button>`).join('')}
        </div>
      </div>`;
    preloadSentenceAudio(t.p);
    $('rp1').onclick = () => speakFallback(t.p, 1.06);
    $('rp07').onclick = () => speakFallback(t.p, 0.80);
    b.querySelectorAll('.ro').forEach((x) => (x.onclick = () => {
      if (session.checked) return;
      session.sel = Number(x.dataset.ro);
      b.querySelectorAll('.ro').forEach((el, i) => el.classList.toggle('selected', i === session.sel));
      speakFallback(t.ch[session.sel][0], 1.06);
      const btn = $('lesson-action-btn');
      btn.disabled = false;
      btn.className = 'btn btn-3d btn-indigo';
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
      $('feedback-area').innerHTML = `<div class="t-sm fw-bold">✨ ${ch[2]} (${ch[4]}分)：${ch[3]}</div>`;
      btn.textContent = session.tIdx + 1 === rp.turns.length ? '完成對話' : '下一回合 →';
      btn.disabled = false;
      btn.className = 'btn btn-3d btn-green';
    }
  }

  function renderTranscript(audioText) {
    const turns = parseDialogueTurns(audioText);
    if (turns.length >= 2) {
      return `<div class="stack-xs">${turns.map((t, i) => `
        <div data-turn="${i}" class="dialogue-turn" role="button" tabindex="0">
          <span class="speaker-badge ${t.gender === 'W' ? 'speaker-w' : 'speaker-m'}">${t.label || (t.gender === 'W' ? '👩 女' : '👨 男')}</span>
          <div style="flex:1">${renderInteractiveText(t.text)}</div>
        </div>`).join('')}</div>`;
    }
    return `<div class="t-sm fw-bold" style="white-space:pre-line">${renderInteractiveText(audioText)}</div>`;
  }

  function renderWarmupReinforcementHtml(q) {
    if (!q || !Array.isArray(q._warmupRefs) || !q._warmupRefs.length) return '';
    return `
      <div class="warmup-link-box">
        <div class="t-xs fw-black c-green">🔗 課前單字實戰命中（加深記憶！點單字可重聽發音）</div>
        <div class="warmup-chip-row">
          ${q._warmupRefs.map((r) => {
            const inflected = r.surface && r.surface.toLowerCase() !== r.word ? `（本題詞形：${escapeHtml(r.surface)}）` : '';
            return `<button data-speak-warmup="${escapeHtml(r.word)}" class="warmup-hit-chip" type="button">🔊 <span>${escapeHtml(r.word)}</span>${inflected} <span class="c-green">${escapeHtml(r.fullZh)}</span></button>`;
          }).join('')}
        </div>
      </div>`;
  }

  // Format the full English sentence with the correct answer highlighted + full Traditional Chinese translation!
  function renderFullSentenceTranslationCard(q) {
    const ansText = Array.isArray(q.options) ? (q.options[q.answer] || '') : '';
    const ansZh = Array.isArray(q.optionZh) ? (q.optionZh[q.answer] || '') : '';
    let enHtml = '';
    let speakTarget = '';

    if (q.part === '5' && q.prompt) {
      speakTarget = q.fullEn || q.prompt.replace(/_{2,}/, ansText);
      enHtml = escapeHtml(q.prompt).replace(/_{2,}/, `<span class="ans-highlight">${escapeHtml(ansText)}</span>`);
    } else if (q.part === '6' && q.fullEn) {
      speakTarget = q.fullEn;
      enHtml = escapeHtml(q.fullEn).replace(escapeHtml(ansText), `<span class="ans-highlight">${escapeHtml(ansText)}</span>`);
    } else if (q.part === '1') {
      speakTarget = ansText;
      enHtml = `<span class="ans-highlight">(${LETTERS[q.answer]}) ${escapeHtml(ansText)}</span>`;
    } else if (q.part === '2') {
      speakTarget = `${q.audioText || ''} ${ansText}`.trim();
      enHtml = `Q: ${escapeHtml(q.audioText || '')}<br/>A: <span class="ans-highlight">${escapeHtml(ansText)}</span>`;
    } else {
      speakTarget = `${q.prompt || ''} ${ansText}`.trim();
      enHtml = `Q: ${escapeHtml(q.prompt || '')}<br/>✅ <span class="ans-highlight">(${LETTERS[q.answer]}) ${escapeHtml(ansText)}</span>`;
    }

    let zhFull = q.zhTranslation || '';
    if (q.part === '2' && q.audioTranslation && ansZh) {
      zhFull = `問：${q.audioTranslation}\n答：${ansZh}`;
    } else if ((q.part === '3' || q.part === '4' || q.part === '7') && ansZh) {
      const qZh = q.promptZh || q.zhTranslation || '';
      zhFull = qZh ? `題意：${qZh}\n正解翻譯：${ansZh}` : `正解翻譯：${ansZh}`;
    } else if (q.part === '1' && ansZh) {
      zhFull = ansZh;
    }

    return `
      <div class="full-tr-card pop-in">
        <div class="row-between">
          <span class="t-xs fw-black c-green">📝 完整原句與整句中文翻譯</span>
          ${speakTarget ? `<button id="speak-full-sent-btn" data-sent="${escapeHtml(speakTarget)}" class="btn btn-xs btn-sky" type="button">🔊 整句朗讀</button>` : ''}
        </div>
        <div class="full-tr-en">${enHtml}</div>
        <div class="full-tr-zh" style="white-space:pre-line">🌐 ${escapeHtml(zhFull || ansZh || q.explanation)}</div>
        ${renderWarmupReinforcementHtml(q)}
      </div>`;
  }

  function updateOptionStylesOnly() {
    const q = session.questions[session.qIndex];
    const b = $('lesson-body');
    b.querySelectorAll('.opt').forEach((el) => {
      const i = Number(el.dataset.o);
      el.classList.remove('selected', 'is-correct', 'is-wrong');
      if (session.checked) {
        el.disabled = true;
        if (i === q.answer) el.classList.add('is-correct');
        else if (i === session.selectedOption) el.classList.add('is-wrong');
      } else if (i === session.selectedOption) {
        el.classList.add('selected');
      }
    });
    updateFooter();
  }

  function renderWordMatchQuestion(q) {
    preloadWordsAudio(q.pairs.map((p) => p.word));
    const b = $('lesson-body');
    const linkedTargetsCount = new Set(q.pairs.flatMap((p) => p.appearLabels || [])).size;
    b.innerHTML = `
      <div class="stack-md pop-in">
        <div class="row-between">
          <span class="pill pill-score">${escapeHtml(q.tag)} · ${session.qIndex + 1}/${session.questions.length}</span>
          <span class="pill pill-sky">已配對 ${session.matchedSet.size} / ${q.pairs.length}</span>
        </div>
        <h2 class="t-lg fw-black" style="margin:0">${escapeHtml(q.prompt)}</h2>
        <div class="box-sky t-xs fw-bold">
          🎯 <b>不是隨機單字！</b>這 4 個字直接取自本關接下來 ${linkedTargetsCount || '各'} 道題目，現在先聽熟發音、記住意思，等一下聽力與作答馬上用得到！
        </div>
        <div class="match-grid">
          <div class="stack-sm">
            ${q.leftOrder.map((pIdx) => {
              const done = session.matchedSet.has(pIdx);
              const sel = session.matchLeft === pIdx;
              return `<button data-ml="${pIdx}" class="match-tile ${done ? 'matched' : sel ? 'selected' : ''}" type="button">🔊 ${escapeHtml(q.pairs[pIdx].word)}</button>`;
            }).join('')}
          </div>
          <div class="stack-sm">
            ${q.rightOrder.map((pIdx) => {
              const done = session.matchedSet.has(pIdx);
              const sel = session.matchRight === pIdx;
              return `<button data-mr="${pIdx}" class="match-tile ${done ? 'matched' : sel ? 'selected' : ''}" type="button">${escapeHtml(q.pairs[pIdx].zh)}</button>`;
            }).join('')}
          </div>
        </div>
        ${session.checked ? `
          <div class="full-tr-card pop-in">
            <div class="t-xs fw-black c-green">📝 預習完成！留意它們在接下來哪幾題登場（點單字可再聽一次）</div>
            <div class="stack-xs">
              ${q.pairs.map((p) => `
                <div class="row-between box-muted" style="padding:8px 10px;gap:8px;flex-wrap:wrap">
                  <div class="t-xs">
                    <button data-speak-warmup="${escapeHtml(p.word)}" class="btn btn-xs btn-sky" style="margin-right:6px" type="button">🔊 ${escapeHtml(p.word)}</button>
                    <b>${escapeHtml(p.fullZh)}</b>
                    ${p.tip ? `<div class="c-muted" style="margin-top:3px">${escapeHtml(p.tip)}</div>` : ''}
                  </div>
                  ${p.appearLabels?.length ? `<span class="pill pill-score">🎯 稍後登場：${escapeHtml(p.appearLabels.join('、'))}</span>` : ''}
                </div>`).join('')}
            </div>
          </div>` : ''}
      </div>`;

    const checkPair = () => {
      if (session.matchLeft === null || session.matchRight === null) return;
      const l = session.matchLeft, r = session.matchRight;
      session.matchLeft = null; session.matchRight = null;
      if (l === r) {
        session.matchedSet.add(l);
        playTone('pop');
        if (session.matchedSet.size === q.pairs.length) {
          session.checked = true;
          session.isCorrect = true;
          session.correctCount++;
          if (!q._isFocusNewQ && !q._isRetry) session.firstTryCorrect++;
          session.combo++;
          session.maxCombo = Math.max(session.maxCombo, session.combo);
          playTone('correct');
        }
        renderWordMatchQuestion(q);
        updateFooter();
      } else {
        playTone('wrong');
        const lEl = b.querySelector(`[data-ml="${l}"]`);
        const rEl = b.querySelector(`[data-mr="${r}"]`);
        lEl?.classList.remove('selected'); rEl?.classList.remove('selected');
        lEl?.classList.add('wrong-flash'); rEl?.classList.add('wrong-flash');
        setTimeout(() => { lEl?.classList.remove('wrong-flash'); rEl?.classList.remove('wrong-flash'); }, 320);
      }
    };

    b.querySelectorAll('[data-ml]').forEach((btn) => (btn.onclick = () => {
      const idx = Number(btn.dataset.ml);
      if (session.matchedSet.has(idx)) return;
      session.matchLeft = idx;
      speakWord(q.pairs[idx].word, 1.08);
      b.querySelectorAll('[data-ml]').forEach((el) => el.classList.toggle('selected', Number(el.dataset.ml) === idx));
      checkPair();
    }));
    b.querySelectorAll('[data-mr]').forEach((btn) => (btn.onclick = () => {
      const idx = Number(btn.dataset.mr);
      if (session.matchedSet.has(idx)) return;
      session.matchRight = idx;
      b.querySelectorAll('[data-mr]').forEach((el) => el.classList.toggle('selected', Number(el.dataset.mr) === idx));
      checkPair();
    }));
    updateFooter();
  }

  function renderWordBankQuestion(q) {
    preloadSentenceAudio(q.fullEn);
    const b = $('lesson-body');
    const pickedWords = session.wbPickedIndices.map((ti) => q.tiles[ti]);
    const warmHints = Array.isArray(q._warmupRefs) && q._warmupRefs.length
      ? q._warmupRefs.map((r) => `「${r.zh}」`).join('、')
      : '';
    b.innerHTML = `
      <div class="stack-md pop-in">
        <div class="row-between">
          <span class="pill pill-score">${escapeHtml(q.tag)} · ${session.qIndex + 1}/${session.questions.length}</span>
          <button id="wb-listen-hint" class="btn btn-xs btn-sky" type="button">🔊 聽整句發音提示</button>
        </div>
        <h2 class="t-md fw-black" style="margin:0">${escapeHtml(q.prompt)}</h2>
        ${!session.checked && warmHints ? `<div class="box-green t-xs fw-bold">🔗 <b>現學現用：</b>這句話用到了剛才配對預習的 ${escapeHtml(warmHints)}，試著找出對應的英文字塊拼進去！</div>` : ''}
        <div class="box-indigo">
          <div class="t-xs fw-black c-muted">請拼出以下中文句子的英文：</div>
          <div class="t-md fw-black" style="margin-top:3px">🌐 ${escapeHtml(q.targetChinese)}</div>
        </div>
        <div class="wb-answer-zone" id="wb-ans-zone">
          ${pickedWords.length
            ? session.wbPickedIndices.map((ti, pos) => `<button data-wb-rm="${pos}" ${session.checked ? 'disabled' : ''} class="wb-tile in-answer" type="button">${escapeHtml(q.tiles[ti])}</button>`).join('')
            : '<span class="t-xs c-dim">👆 點選下方英文字塊排成完整句子...</span>'}
        </div>
        <div class="wb-bank-zone">
          ${q.tiles.map((w, ti) => {
            const used = session.wbPickedIndices.includes(ti);
            return `<button data-wb-add="${ti}" ${session.checked || used ? 'disabled' : ''} class="wb-tile ${used ? 'used' : ''}" type="button">${escapeHtml(w)}</button>`;
          }).join('')}
        </div>
        ${session.checked ? `
          <div class="full-tr-card pop-in">
            <div class="row-between">
              <span class="t-xs fw-black c-green">📝 正確完整原句與整句翻譯</span>
              <button id="wb-play-full" class="btn btn-xs btn-sky" type="button">🔊 整句朗讀</button>
            </div>
            <div class="full-tr-en">${escapeHtml(q.fullEn)}</div>
            <div class="full-tr-zh">🌐 ${escapeHtml(q.zhTranslation)}</div>
            ${renderWarmupReinforcementHtml(q)}
          </div>` : ''}
      </div>`;

    $('wb-listen-hint').onclick = () => speakFallback(q.fullEn, 1.06);
    if ($('wb-play-full')) $('wb-play-full').onclick = () => speakFallback(q.fullEn, 1.06);
    b.querySelectorAll('[data-wb-add]').forEach((btn) => (btn.onclick = () => {
      if (session.checked) return;
      const ti = Number(btn.dataset.wbAdd);
      if (!session.wbPickedIndices.includes(ti)) {
        session.wbPickedIndices.push(ti);
        playTone('pop');
        renderWordBankQuestion(q);
      }
    }));
    b.querySelectorAll('[data-wb-rm]').forEach((btn) => (btn.onclick = () => {
      if (session.checked) return;
      const pos = Number(btn.dataset.wbRm);
      session.wbPickedIndices.splice(pos, 1);
      renderWordBankQuestion(q);
    }));
    updateFooter();
  }

  function renderQuestion() {
    const q = session.questions[session.qIndex];
    const denom = Math.max(session.questions.length, session.initialTotal || 1);
    $('lesson-progress-bar').style.width = `${Math.min(98, Math.round((session.qIndex / denom) * 100))}%`;
    $('lesson-hearts-wrap').classList.toggle('hidden', ['placement', 'jump_exam', 'mock'].includes(session.mode));
    const mb = $('lesson-mode-badge');
    const mLbl = q._isRetry
      ? '🔁 錯題重練'
      : q._isFocusNewQ
        ? '🆕 生字新題加強'
        : { placement: '🎯 12 題定級', jump_exam: '⚡ 跳級測驗', legendary: '👑 傳奇挑戰', mock: '⏱️ 20 題模考', focus_drill: '📌 生字新題特訓' }[session.mode];
    if (mLbl) { mb.textContent = mLbl; mb.classList.remove('hidden'); } else mb.classList.add('hidden');

    if (session.adaptiveNote) {
      $('combo-text').textContent = session.adaptiveNote;
      $('combo-banner').classList.remove('hidden');
    } else if (session.combo >= 2) {
      $('combo-text').textContent = `連對 ${session.combo} 題！繼續保持！`;
      $('combo-banner').classList.remove('hidden');
    } else {
      $('combo-banner').classList.add('hidden');
    }

    if (q.type === 'word_match') { playerSrcPath = ''; renderWordMatchQuestion(q); return; }
    if (q.type === 'word_bank') { playerSrcPath = ''; renderWordBankQuestion(q); return; }

    const hasStudioMp3 = Boolean(q.audioFile);
    if (hasStudioMp3) prepareTrack(q.audioFile, q.cues);
    else playerSrcPath = '';

    const forceLegendaryBlind = session.mode === 'legendary';
    const isBlindP1 = hasStudioMp3 && q.part === '1' && (state.blindPart1 || forceLegendaryBlind) && !session.checked && !session.revealBlind;
    const isBlindP2 = hasStudioMp3 && q.part === '2' && (state.blindPart2 || forceLegendaryBlind) && !session.checked && !session.revealBlind;
    const isBlind = isBlindP1 || isBlindP2;
    const isDialogue = parseDialogueTurns(q.audioText).length >= 2;
    const prevSameGroup = session.qIndex > 0 && q.groupId && session.questions[session.qIndex - 1]?.groupId === q.groupId;
    const blankMatch = q.part === '6' ? String(q.prompt || '').match(/blank\s*\((\d+)\)/i) : null;
    const activeBlank = blankMatch ? blankMatch[1] : null;
    // Zero-spoiler, zero-dummy Chinese hint text:
    let zhHintText = '';
    if (q.part === '2') {
      zhHintText = q.audioTranslation || '';
    } else if (q.part === '3' || q.part === '4' || q.part === '7') {
      zhHintText = q.promptZh || q.zhTranslation || '';
    } else if (q.part === '5') {
      zhHintText = q.zhTranslation || '';
    }
    if (/請看圖片|選出最|請依句意|請依據文章/.test(zhHintText)) zhHintText = '';
    const zhHintBtnLabel = q.part === '2' ? '看問句中文提示' : '看中文題意提示';
    const scoreBadge = q.tierScore ? `約 ${Math.round(q.tierScore / 10) * 10} 分難度` : `${q.difficulty} 分級`;
  function renderUnknownWordsHtml(q, isBlind) {
    const selectableWords = extractQuestionSelectableWords(q, isBlind && !session.checked);
    if (!selectableWords.length && !(isBlind && !session.checked)) return '';
    if (!session.checked && !session.showUnknownPanel) {
      return `<button id="toggle-unk-btn" class="unknown-trigger-btn" type="button">🤔 選項有看不懂的單字？（點此勾選生字 ➔ 自動出新題加強）</button>`;
    }
    const optOnlyWords = selectableWords.filter((w) => w.isOptionWord);
    const allOptsPicked = optOnlyWords.length > 0 && optOnlyWords.every((w) => session.sessionFocusWords?.has(w.word));
    const pickedInThisQ = selectableWords.filter((w) => session.sessionFocusWords?.has(w.word)).length;
    const totalSessionPicked = session.sessionFocusWords ? session.sessionFocusWords.size : 0;

    return `
      <div class="unknown-picker-card pop-in">
        <div class="row-between" style="flex-wrap:wrap;gap:6px">
          <span class="t-xs fw-black" style="color:var(--indigo)">
            ${session.checked
              ? '📌 這題有看不懂／想再背一次的字？點選自動出「新題目」加強：'
              : '📌 點選你看不懂的單字（可多選，稍後自動出新題複習）：'}
          </span>
          ${optOnlyWords.length >= 2 ? `<button id="unk-select-all-btn" class="btn btn-xs ${allOptsPicked ? 'btn-slate' : 'btn-purple'}" type="button">${allOptsPicked ? '↩️ 取消全選' : `⚡ ${optOnlyWords.length} 個選項單字全選`}</button>` : ''}
        </div>
        <div class="unk-chip-grid">
          ${selectableWords.map((w, wi) => {
            const picked = session.sessionFocusWords?.has(w.word);
            return `<button data-unk-idx="${wi}" class="unk-word-chip ${picked ? 'is-picked' : ''}" type="button">
              <span class="unk-badge">${escapeHtml(w.badge)}</span>
              <span>${picked ? '✓ ' : '🔊 '}${escapeHtml(w.word)}</span>
              ${session.checked ? `<span style="opacity:.88;font-weight:700">· ${escapeHtml(w.zh)}</span>` : ''}
            </button>`;
          }).join('')}
        </div>
        ${!session.checked ? `
          <button id="unk-reveal-btn" class="btn btn-3d btn-purple btn-sm btn-full" type="button">
            📖 ${pickedInThisQ > 0 ? `已勾選 ${pickedInThisQ} 個生字：直接看翻譯解析＋排入新題加強` : '四個選項都看不懂：全選生字＋看解析並出新題加強'}
          </button>` : (totalSessionPicked > 0 ? `
          <div class="t-xs fw-black" style="color:var(--indigo)">
            🎯 本回已鎖定 ${totalSessionPicked} 個待加強生字！本關結束前將自動出「全新題目」幫你複習
          </div>` : '')}
      </div>`;
  }

  function bindUnknownWordEvents(q, isBlind) {
    const wrap = $('unk-section-wrap');
    if (!wrap) return;
    const refreshInPlace = () => {
      const curBlind = Boolean(q.audioFile) && ((q.part === '1' && (state.blindPart1 || session.mode === 'legendary')) || (q.part === '2' && (state.blindPart2 || session.mode === 'legendary'))) && !session.checked && !session.revealBlind;
      wrap.innerHTML = renderUnknownWordsHtml(q, curBlind);
      bindUnknownWordEvents(q, curBlind);
      updateFooter();
    };
    const selectableWords = extractQuestionSelectableWords(q, isBlind && !session.checked);
    const optOnlyWords = selectableWords.filter((w) => w.isOptionWord);
    const allOptsPicked = optOnlyWords.length > 0 && optOnlyWords.every((w) => session.sessionFocusWords?.has(w.word));

    if ($('toggle-unk-btn')) {
      $('toggle-unk-btn').onclick = () => {
        if (isBlind && !session.revealBlind) {
          session.revealBlind = true;
          $('lesson-body')?.querySelectorAll('.opt-text').forEach((sp, i) => { sp.textContent = q.options[i]; });
          if ($('toggle-blind-btn')) $('toggle-blind-btn').textContent = '🙈 切回盲聽';
        }
        session.showUnknownPanel = true;
        refreshInPlace();
      };
    }

    wrap.querySelectorAll('[data-unk-idx]').forEach((chip) => (chip.onclick = () => {
      const info = selectableWords[Number(chip.dataset.unkIdx)];
      if (!info || !session.sessionFocusWords) return;
      if (session.sessionFocusWords.has(info.word)) {
        session.sessionFocusWords.delete(info.word);
        removeFocusWord(info.word);
      } else {
        session.sessionFocusWords.set(info.word, info);
        upsertFocusWord(info);
        speakWord(info.word, 1.08);
      }
      save();
      refreshInPlace();
    }));

    if ($('unk-select-all-btn')) {
      $('unk-select-all-btn').onclick = () => {
        if (!session.sessionFocusWords) return;
        for (const w of optOnlyWords) {
          if (allOptsPicked) { session.sessionFocusWords.delete(w.word); removeFocusWord(w.word); }
          else { session.sessionFocusWords.set(w.word, w); upsertFocusWord(w); }
        }
        if (!allOptsPicked && optOnlyWords[0]) {
          speakWord(optOnlyWords[0].word, 1.08);
          toast(`已將本題 ${optOnlyWords.length} 個選項單字加入「新題加強」！`);
        }
        save();
        refreshInPlace();
      };
    }

    if ($('unk-reveal-btn')) {
      $('unk-reveal-btn').onclick = () => {
        if (!session.sessionFocusWords) return;
        if (!selectableWords.some((w) => session.sessionFocusWords.has(w.word))) {
          for (const w of (optOnlyWords.length ? optOnlyWords : selectableWords)) {
            session.sessionFocusWords.set(w.word, w);
            upsertFocusWord(w);
          }
        }
        stopAllAudio();
        markQuestionSeen(q.id, q.groupId);
        session.checked = true;
        session.isCorrect = false;
        session.skippedByUnknown = true;
        session.combo = 0;
        save();
        updateHeader();
        renderQuestion();
        toast(`📖 已揭曉解析並鎖定 ${session.sessionFocusWords.size} 個生字，稍後自動出新題複習！`);
      };
    }
  }
    const b = $('lesson-body');

    b.innerHTML = `
      <div class="stack-md pop-in">
        <div class="row-between" style="flex-wrap:wrap">
          <span class="pill pill-muted">${escapeHtml(q.tag)} · ${session.qIndex + 1}/${session.questions.length}</span>
          <div class="row" style="gap:6px">
            ${q._isRetry ? '<span class="pill pill-amber">🔁 答錯重練鞏固</span>' : ''}
            ${prevSameGroup ? '<span class="pill pill-sky">同題組續題</span>' : ''}
            <span class="pill ${q.tierScore >= 750 ? 'pill-amber' : q.tierScore >= 520 ? 'pill-sky' : 'pill-score'}">${scoreBadge}</span>
          </div>
        </div>

        ${q.image ? `<div class="part1-frame"><img src="./${escapeHtml(q.image)}" alt="${escapeHtml(q.imageAlt)}" loading="eager" /></div>` : ''}

        ${q.passage ? `
          <div class="stack-xs">
            <div class="passage-box">${renderInteractiveText(q.passage, session.checked && q.evidence ? q.evidence : '', activeBlank)}</div>
            ${session.checked && q.passageZh ? `
              <div class="box-muted t-xs stack-xs">
                <div class="row-between">
                  <span class="fw-black c-green">📖 文章全文中文翻譯</span>
                  <button id="toggle-pstr-btn" class="btn btn-xs btn-outline" type="button">${session.revealPassageZh ? '收合全文翻譯' : '展開全文翻譯'}</button>
                </div>
                <div id="pstr-box" class="${session.revealPassageZh ? '' : 'hidden'}" style="white-space:pre-line;line-height:1.65">${escapeHtml(q.passageZh)}</div>
              </div>` : ''}
          </div>` : ''}

        ${q.type === 'listening' && (hasStudioMp3 || q.audioText) ? `
          <div class="audio-panel">
            ${hasStudioMp3 ? `
              <div class="audio-main-row">
                <button id="mp3-play-btn" class="audio-play-btn" type="button" aria-label="播放或暫停">▶</button>
                <div class="audio-seek-wrap">
                  <div class="audio-meta-row">
                    <span class="row" style="gap:6px">
                      <span id="audio-wave" class="wave-bars"><span></span><span></span><span></span><span></span></span>
                      <span id="audio-status-text">🎙️ 真人神經網路錄音就緒</span>
                    </span>
                    <span id="mp3-time" class="mono">0:00 / 0:00</span>
                  </div>
                  <input id="mp3-seek" class="audio-range" type="range" min="0" max="100" step="0.1" value="0" aria-label="播放進度" />
                </div>
              </div>
              <div class="row-between" style="flex-wrap:wrap;gap:6px">
                <div class="row-wrap" style="gap:5px">
                  ${q.accentLabel ? `<span class="pill pill-sky">${escapeHtml(q.accentLabel)}</span>` : ''}
                  <button id="mp3-replay" class="btn btn-xs btn-sky" type="button">🔁 重播</button>
                  <button id="mp3-rew" class="btn btn-xs btn-outline" type="button">↺ -5秒</button>
                  ${q.part === '2' && q.cues?.length ? '<button id="p2-q-only" class="btn btn-xs btn-indigo" type="button">🔊 只聽問句</button>' : ''}
                </div>
                <div class="row" style="gap:4px">
                  ${[0.75, 0.85, 1.0, 1.15].map((r) => `<button data-spd="${r}" class="spd-b btn btn-xs ${Math.abs(state.audioRate - r) < 0.01 ? 'btn-sky' : 'btn-outline'}" type="button">${r}x</button>`).join('')}
                </div>
              </div>` : `
              <div class="audio-status">
                <div class="row">
                  <div id="audio-wave" class="wave-bars"><span></span><span></span><span></span><span></span></div>
                  <span id="audio-status-text">🎙️ 真人自然語音就緒（點擊播放）</span>
                </div>
                <button id="fb-stop" class="btn btn-xs btn-outline" type="button">⏹ 停止</button>
              </div>
              <div class="row-wrap">
                <button id="fb-1x" class="btn btn-3d btn-sky btn-sm" type="button">🔊 正常語速播放</button>
                <button id="fb-replay" class="btn btn-3d btn-indigo btn-sm" type="button">🔁 重播</button>
                <button id="fb-75" class="btn btn-3d btn-amber-soft btn-sm" type="button">🐢 0.8x 慢速</button>
              </div>`}

            ${!session.checked && Array.isArray(q._warmupRefs) && q._warmupRefs.length ? `
              <div class="box-green t-xs fw-bold">
                👂 <b>聽力抓詞提示：</b>${q._audioWarmupRefs?.length
                  ? `仔細聽！這段音檔裡會出現剛才預習過的 <b>${q._audioWarmupRefs.map((r) => `${escapeHtml(r.word)}（${escapeHtml(r.zh)}）`).join('、')}</b>！`
                  : '仔細聽！本題與選項中藏有剛才第 1 題預習過的關鍵單字喔！'}
              </div>` : ''}

            ${session.checked && q.audioText ? `
              <div class="box-sky stack-xs">
                <div class="row-between">
                  <span class="t-xs fw-black">🎧 聽力英文逐字稿與整段翻譯${isDialogue ? '（點任一句可單句重播）' : ''}</span>
                  ${['1', '2'].includes(q.part) ? `<button id="play-ans-btn" class="btn btn-xs btn-green" type="button">🔊 聽正解錄音</button>` : ''}
                </div>
                ${renderTranscript(q.audioText)}
                ${q.audioTranslation ? `<div class="t-xs fw-bold" style="border-top:1px solid var(--sky-border);padding-top:6px;white-space:pre-line">🌐 聽力翻譯：${escapeHtml(q.audioTranslation)}</div>` : ''}
              </div>` : ''}
          </div>` : ''}

        <h2 class="t-lg fw-black" style="margin:0;line-height:1.45;white-space:pre-line">${renderInteractiveText(q.prompt)}</h2>
        ${q.part === '6' && q.promptZh ? `<div class="t-xs fw-bold c-muted" style="margin-top:-8px">🌐 ${escapeHtml(q.promptZh)}</div>` : ''}

        <div class="row-between" style="flex-wrap:wrap">
          <span class="t-xs fw-bold c-amber">${!session.checked && q.type !== 'listening' && q._warmupRefs?.length ? '🔗 本題包含剛才預習過的關鍵字（綠底線標示）· 點任意單字可查詞' : '👆 點橘色虛線單字可即時查詞發音'}</span>
          <div class="row" style="gap:6px">
            ${hasStudioMp3 && ((q.part === '1' && (state.blindPart1 || forceLegendaryBlind)) || (q.part === '2' && (state.blindPart2 || forceLegendaryBlind))) && !session.checked ? `<button id="toggle-blind-btn" class="btn btn-xs btn-outline" type="button">${session.revealBlind ? '🙈 切回盲聽' : '👁 顯示選項文字'}</button>` : ''}
            ${!session.checked && zhHintText ? `<button id="tz-b" class="btn btn-xs ${session.revealZh ? 'btn-green' : 'btn-outline'}" type="button">💡 ${session.revealZh ? '隱藏題意提示' : zhHintBtnLabel}</button>` : ''}
          </div>
        </div>

        ${!session.checked && zhHintText ? `<div id="zh-box" class="box-green t-xs fw-bold ${session.revealZh ? '' : 'hidden'}">🌐 題意提示：${escapeHtml(zhHintText)}</div>` : ''}
        ${session.checked && q.evidence ? `<div class="box-amber t-xs"><b>📌 原文證據定位（${escapeHtml(q.evidenceLocation || '關鍵句')}）：</b>已於上方文章黃底標出</div>` : ''}

        ${q._isFocusNewQ && q._focusTargetWord ? `
          <div class="box-indigo t-xs fw-bold">
            🎯 <b>生字新題驗收：</b>這是系統針對你剛才勾選看不懂的單字所出的<b>全新題目</b>，試著在新的句子語境中把它認出來！
          </div>` : ''}

        <!-- Answer Options: Once checked, EVERY option displays its Chinese translation right underneath! -->
        <div class="stack-sm">
          ${q.options.map((o, i) => {
            const sel = session.selectedOption === i;
            let cls = sel ? 'selected' : '';
            if (session.checked) cls = i === q.answer ? 'is-correct' : sel ? 'is-wrong' : '';
            const optZh = Array.isArray(q.optionZh) && q.optionZh[i] ? q.optionZh[i] : '';
            return `<button data-o="${i}" ${session.checked ? 'disabled' : ''} class="opt option-btn ${cls}" type="button">
              <span class="option-letter">${LETTERS[i] || i + 1}</span>
              <div class="opt-content">
                <span class="opt-text">${isBlind ? `選項 (${LETTERS[i]}) — 請聽語音作答` : escapeHtml(o)}</span>
                ${session.checked && optZh ? `<span class="opt-zh">🌐 ${escapeHtml(optZh)}</span>` : ''}
              </div>
            </button>`;
          }).join('')}
        </div>

        <div id="unk-section-wrap">${renderUnknownWordsHtml(q, isBlind)}</div>

        <!-- Prominent Full-Sentence English + Full Traditional Chinese Translation right below the answers! -->
        ${session.checked ? renderFullSentenceTranslationCard(q) : ''}
      </div>`;

    if (hasStudioMp3) {
      syncPlayerUI();
      if ($('mp3-play-btn')) $('mp3-play-btn').onclick = () => toggleStudioMp3(q.audioFile, q.cues);
      if ($('mp3-replay')) $('mp3-replay').onclick = () => playStudioMp3(q.audioFile, 0, null, q.cues);
      if ($('mp3-seek')) $('mp3-seek').oninput = (e) => {
        if (player && Number.isFinite(player.duration)) { playerStopAt = null; player.currentTime = Number(e.target.value); syncPlayerUI(); }
      };
      if ($('mp3-rew')) $('mp3-rew').onclick = () => {
        if (player) { playerStopAt = null; player.currentTime = Math.max(0, (player.currentTime || 0) - 5); if (player.paused) playStudioMp3(q.audioFile, player.currentTime, null, q.cues); syncPlayerUI(); }
      };
      if ($('p2-q-only') && q.cues?.length) {
        $('p2-q-only').onclick = () => playStudioMp3(q.audioFile, q.cues[0][0], q.cues[0][1] + 0.08, q.cues);
      }
      b.querySelectorAll('.spd-b').forEach((sb) => (sb.onclick = () => {
        applyPlayerRate(Number(sb.dataset.spd));
        save();
        b.querySelectorAll('.spd-b').forEach((x) => {
          const active = Math.abs(state.audioRate - Number(x.dataset.spd)) < 0.01;
          x.classList.toggle('btn-sky', active);
          x.classList.toggle('btn-outline', !active);
        });
        syncPlayerUI();
      }));
    } else {
      if ($('fb-1x')) $('fb-1x').onclick = () => speakFallback(q.audioText, 1.05);
      if ($('fb-replay')) $('fb-replay').onclick = () => speakFallback(q.audioText, 1.05);
      if ($('fb-75')) $('fb-75').onclick = () => speakFallback(q.audioText, 0.80);
      if ($('fb-stop')) $('fb-stop').onclick = stopAllAudio;
    }

    if ($('play-ans-btn')) {
      $('play-ans-btn').onclick = () => {
        if (hasStudioMp3 && q.cues) {
          const cueIdx = q.part === '2' ? q.answer + 1 : q.answer;
          const cue = q.cues[cueIdx];
          if (cue) { playStudioMp3(q.audioFile, cue[0], cue[1] + 0.1, q.cues); return; }
        }
        speakFallback(q.options[q.answer], 1.05);
      };
    }

    if ($('speak-full-sent-btn')) {
      preloadSentenceAudio($('speak-full-sent-btn').dataset.sent);
      $('speak-full-sent-btn').onclick = (e) => speakFallback(e.currentTarget.dataset.sent, 1.06);
    }

    if ($('toggle-pstr-btn')) {
      $('toggle-pstr-btn').onclick = () => {
        session.revealPassageZh = !session.revealPassageZh;
        $('pstr-box')?.classList.toggle('hidden', !session.revealPassageZh);
        $('toggle-pstr-btn').textContent = session.revealPassageZh ? '收合全文翻譯' : '展開全文翻譯';
      };
    }

    b.querySelectorAll('.dialogue-turn').forEach((el) => (el.onclick = (e) => {
      if (e.target.closest('.word-token')) return;
      const ti = Number(el.dataset.turn);
      if (hasStudioMp3 && q.cues && q.cues[ti]) {
        playStudioMp3(q.audioFile, q.cues[ti][0], q.cues[ti][1] + 0.12, q.cues);
      } else {
        const turns = parseDialogueTurns(q.audioText);
        if (turns[ti]) speakFallback(turns[ti].text, 1.05);
      }
    }));

    if ($('tz-b')) {
      $('tz-b').onclick = () => {
        session.revealZh = !session.revealZh;
        $('zh-box')?.classList.toggle('hidden', !session.revealZh);
        $('tz-b').textContent = `💡 ${session.revealZh ? '隱藏題意提示' : zhHintBtnLabel}`;
        $('tz-b').className = `btn btn-xs ${session.revealZh ? 'btn-green' : 'btn-outline'}`;
      };
    }
    if ($('toggle-blind-btn')) {
      $('toggle-blind-btn').onclick = () => {
        session.revealBlind = !session.revealBlind;
        $('toggle-blind-btn').textContent = session.revealBlind ? '🙈 切回盲聽' : '👁 顯示選項文字';
        b.querySelectorAll('.opt-text').forEach((sp, i) => {
          sp.textContent = session.revealBlind ? q.options[i] : `選項 (${LETTERS[i]}) — 請聽語音作答`;
        });
      };
    }

    b.querySelectorAll('.opt').forEach((x) => (x.onclick = () => {
      if (session.checked) return;
      session.selectedOption = Number(x.dataset.o);
      updateOptionStylesOnly();
    }));

    bindUnknownWordEvents(q, isBlind);
    updateFooter();
  }

  function updateFooter() {
    const q = session.questions[session.qIndex];
    const ft = $('lesson-footer');
    const fb = $('feedback-area');
    const btn = $('lesson-action-btn');
    const exp = $('explain-answer-btn');

    if (q.type === 'word_match') {
      exp.classList.add('hidden');
      ft.className = `lesson-footer ${session.checked ? 'correct' : ''}`;
      fb.innerHTML = session.checked
        ? '<div class="t-sm fw-black c-green">🎉 全數配對成功！太棒了！</div>'
        : '<div class="t-xs c-dim">點選左邊英文與右邊中文完成 4 組配對</div>';
      btn.textContent = session.checked ? '繼續下一題 →' : '請完成配對';
      btn.disabled = !session.checked;
      btn.className = `btn btn-3d ${session.checked ? 'btn-green' : 'btn-slate'}`;
      return;
    }

    if (q.type === 'word_bank') {
      exp.classList.add('hidden');
      if (!session.checked) {
        ft.className = 'lesson-footer';
        fb.innerHTML = '<div class="t-xs c-dim">點選字塊排好整句後按「檢查答案」</div>';
        const ok = session.wbPickedIndices.length > 0;
        btn.textContent = '檢查答案';
        btn.disabled = !ok;
        btn.className = `btn btn-3d ${ok ? 'btn-green' : 'btn-slate'}`;
      } else {
        ft.className = `lesson-footer ${session.isCorrect ? 'correct' : 'wrong'}`;
        fb.innerHTML = `<div class="t-sm fw-bold ${session.isCorrect ? 'c-green' : 'c-rose'}">
          <span class="fw-black">${session.isCorrect ? '✅ 拼句完全正確！' : `💪 正確排法：${escapeHtml(q.fullEn)}`}</span>
          <div class="t-xs" style="margin-top:2px;color:var(--text-2)">🌐 ${escapeHtml(q.zhTranslation)}${!session.isCorrect && session.enableMistakeLoop ? '（稍後會再帶你練一次！）' : ''}</div>
        </div>`;
        btn.textContent = '繼續下一題 →';
        btn.disabled = false;
        btn.className = `btn btn-3d ${session.isCorrect ? 'btn-green' : 'btn-rose'}`;
      }
      return;
    }

    if (!session.checked) {
      exp.classList.add('hidden');
      ft.className = 'lesson-footer';
      fb.innerHTML = '<div class="t-xs c-dim">選擇答案後點「檢查答案」</div>';
      const ok = session.selectedOption !== null;
      btn.textContent = '檢查答案';
      btn.disabled = !ok;
      btn.className = `btn btn-3d ${ok ? 'btn-green' : 'btn-slate'}`;
    } else {
      if (state.isMaxMember) exp.classList.remove('hidden');
      ft.className = `lesson-footer ${session.isCorrect ? 'correct' : session.skippedByUnknown ? '' : 'wrong'}`;
      const retryHint = !session.isCorrect && !session.skippedByUnknown && session.enableMistakeLoop ? ' 💪 別灰心，這題最後會再帶你練到會！' : '';
      const headLine = session.isCorrect
        ? '✅ 答對了！'
        : session.skippedByUnknown
          ? `📖 本題正解：(${LETTERS[q.answer]}) ${escapeHtml(q.options[q.answer])}（不扣愛心，稍後出新題幫你複習生字！）`
          : `❌ 正解：(${LETTERS[q.answer]}) ${escapeHtml(q.options[q.answer])}`;
      fb.innerHTML = `<div class="t-sm fw-bold ${session.isCorrect ? 'c-green' : session.skippedByUnknown ? 'c-sky' : 'c-rose'}">
        <span class="fw-black">${headLine}</span>
        <div class="t-xs" style="margin-top:2px;color:var(--text-2)">${escapeHtml(q.explanation)}${retryHint}</div>
      </div>`;
      const hasPendingFocus = !session.focusPhaseInjected && session.sessionFocusWords && session.sessionFocusWords.size > 0;
      const isLast = session.qIndex + 1 === session.questions.length && session.retryQueue.length === 0 && !hasPendingFocus;
      btn.textContent = isLast ? '查看成績結果 🏆' : '繼續下一題 →';
      btn.disabled = false;
      btn.className = `btn btn-3d ${session.isCorrect ? 'btn-green' : session.skippedByUnknown ? 'btn-purple' : 'btn-rose'}`;
    }
  }

  function openExplain() {
    if (!session?.questions) return;
    const q = session.questions[session.qIndex];
    if (!q.options) return;
    const words = [];
    const seen = new Set();
    ([q.passage || '', q.prompt || '', q.audioText || '', ...(q.options || [])].join(' ').match(/[A-Za-z]+/g) || []).forEach((w) => {
      const e = lookupWord(w);
      if (e && !seen.has(e.key)) { seen.add(e.key); words.push(e); }
    });
    words.sort((a, b) => Number(state.masteredVocab.includes(a.key)) - Number(state.masteredVocab.includes(b.key)));

    const b = $('explain-modal-body');
    b.innerHTML = `
      ${renderFullSentenceTranslationCard(q)}
      ${q.passage ? `<div class="box-muted t-xs" style="white-space:pre-line;max-height:170px;overflow-y:auto">${renderInteractiveText(q.passage, q.evidence || '')}</div>` : ''}
      ${q.passageZh ? `<div class="box-green t-xs" style="white-space:pre-line"><b>📖 全文翻譯：</b>\n${escapeHtml(q.passageZh)}</div>` : ''}
      <div class="stack-xs">
        <div class="t-xs fw-black c-muted">逐選項中文翻譯與誘答診斷</div>
        ${q.options.map((o, i) => {
          const isAns = i === q.answer;
          const isSelWrong = !session.isCorrect && i === session.selectedOption;
          const ozh = Array.isArray(q.optionZh) && q.optionZh[i] ? q.optionZh[i] : '';
          const note = Array.isArray(q.choiceNotes) && q.choiceNotes[i] ? q.choiceNotes[i] : '';
          return `<div class="${isAns ? 'box-green' : isSelWrong ? 'box-rose' : 'box-muted'} t-xs">
            <div class="row-between fw-black"><span>(${LETTERS[i]}) ${escapeHtml(o)}</span><span>${isAns ? '✅ 正解' : isSelWrong ? '❌ 你的選擇' : ''}</span></div>
            ${ozh ? `<div style="margin-top:2px;font-weight:700">🌐 ${escapeHtml(ozh)}</div>` : ''}
            ${note ? `<div style="margin-top:2px;opacity:.9">${escapeHtml(note)}</div>` : ''}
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
                <div class="t-sm fw-black">${escapeHtml(w.key)} <span class="t-xs mono c-dim">${escapeHtml(w.ipa || '')}</span> <span class="t-xs c-green">${escapeHtml(w.pos)} ${escapeHtml(w.zh)}</span></div>
                <div class="t-xs c-muted">${escapeHtml(w.tip || '')}</div>
              </div>
              <div class="stack-xs" style="flex-shrink:0">
                <button data-esw="${escapeHtml(w.key)}" class="esw btn btn-xs btn-sky" type="button">🔊</button>
                <button data-em="${escapeHtml(w.key)}" class="em btn btn-xs ${m ? 'btn-slate' : 'btn-green'}" type="button">${m ? '已熟' : '標記'}</button>
              </div>
            </div>`;
          }).join('')}
        </div>` : ''}`;

    const fullBtn = b.querySelector('#speak-full-sent-btn');
    if (fullBtn) fullBtn.onclick = (e) => speakFallback(e.currentTarget.dataset.sent, 1.06);
    b.querySelectorAll('.esw').forEach((x) => (x.onclick = () => speakWord(x.dataset.esw, 1.08)));
    b.querySelectorAll('.em').forEach((x) => (x.onclick = () => {
      const nowM = toggleMasteredWord(x.dataset.em);
      x.textContent = nowM ? '已熟' : '標記';
      x.className = `em btn btn-xs ${nowM ? 'btn-slate' : 'btn-green'}`;
    }));
    if ($('exp-uv')) $('exp-uv').onclick = () => {
      if (!_lastVocab) return;
      const { w, was } = _lastVocab;
      state.masteredVocab = was ? [...new Set([...state.masteredVocab, w])] : state.masteredVocab.filter((k) => k !== w);
      _lastVocab = null; save(); openExplain();
    };
    showModal('explain-modal');
  }

  function openWordPopup(key) {
    const e = lookupWord(key);
    if (!e) return;
    const warmSet = activeSessionWarmupSet();
    const isWarm = warmSet ? warmSet.has(e.key) : false;
    $('wp-word').textContent = e.key;
    $('wp-pos').textContent = `${e.pos || 'TOEIC'}${isWarm ? ' · 🎯 本關預習字' : ''}`;
    $('wp-ipa').textContent = e.ipa || '';
    $('wp-zh').textContent = e.zh;
    $('wp-tip').textContent = e.tip || '多益高頻核心字彙';
    $('wp-audio-source').textContent = '語音載入中...';
    const upd = () => { $('wp-toggle-master').textContent = state.masteredVocab.includes(e.key) ? '↩️ 取消已熟' : '✓ 標記已熟'; };
    upd();
    $('wp-play-1x').onclick = () => speakWord(e.key, 1.08, (s) => { $('wp-audio-source').textContent = `語音來源：${s}`; });
    $('wp-play-05x').onclick = () => speakWord(e.key, 0.78, (s) => { $('wp-audio-source').textContent = `語音來源：${s}`; });
    $('wp-toggle-master').onclick = () => { toggleMasteredWord(e.key); upd(); };
    showModal('word-popup-modal');
    speakWord(e.key, 1.08, (s) => { $('wp-audio-source').textContent = `語音來源：${s}`; });
  }

  // Live Mid-Lesson Adaptive Swapper (swaps upcoming standalone question up/down without dropping previewed warmup words!)
  function applyLiveAdaptation(ok) {
    if (!session || session.inRetryPhase) return;
    const nextStandaloneIdx = session.questions.findIndex((item, idx) =>
      idx > session.qIndex && !item.groupId && item.type === 'choice' && !(item._warmupRefs && item._warmupRefs.length)
    );
    if (ok && session.combo >= 3 && session.harderPool.length && nextStandaloneIdx !== -1) {
      const harder = session.harderPool.shift();
      if (harder && (harder.tierScore || 600) > (session.questions[nextStandaloneIdx].tierScore || 500)) {
        session.questions[nextStandaloneIdx] = harder;
        recomputeWarmupLinks(session.questions);
        session.adaptiveNote = `🔥 連對 ${session.combo} 題！已自動微升下一題難度`;
      }
    } else if (!ok && session.wrongStreak >= 2 && session.easierPool.length && nextStandaloneIdx !== -1) {
      const easier = session.easierPool.shift();
      if (easier) {
        session.questions[nextStandaloneIdx] = easier;
        recomputeWarmupLinks(session.questions);
        session.adaptiveNote = '🌱 別擔心，下一題已微調為基礎鞏固題！';
      }
    } else {
      session.adaptiveNote = '';
    }
  }

  function recordPartStat(part, ok) {
    if (!part || !['1', '2', '3', '4', '5', '6', '7'].includes(String(part))) return;
    if (!state.partStats[part]) state.partStats[part] = { ok: 0, tot: 0 };
    state.partStats[part].tot++;
    if (ok) state.partStats[part].ok++;
  }

  function updateDynamicSkillRating(q, ok) {
    if (q._isRetry) return;
    const qSc = Number(q.tierScore) || 550;
    const cur = Number(state.skillRating) || 360;
    if (ok) {
      const gain = qSc >= cur ? 7 : 3;
      state.skillRating = Math.min(990, cur + gain);
    } else {
      const drop = qSc <= cur ? 6 : 2;
      state.skillRating = Math.max(280, cur - drop);
    }
  }

  function handleAction() {
    if (!session) return;
    if (session.mode === 'roleplay') {
      const rp = session.rp;
      if (!session.checked) {
        session.checked = true;
        session.score += rp.turns[session.tIdx].ch[session.sel][4];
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

    // Word Match finishes automatically upon 4th pair; button advances to next question
    if (q.type === 'word_match' && session.checked) {
      advanceToNextQuestion();
      return;
    }

    if (!session.checked) {
      stopAllAudio();
      let ok = false;
      if (q.type === 'word_bank') {
        const built = session.wbPickedIndices.map((ti) => q.tiles[ti]).join(' ').toLowerCase();
        const target = q.expectedTokens.join(' ').toLowerCase();
        ok = built === target;
        if (q.baseId) markQuestionSeen(q.baseId);
      } else {
        ok = session.selectedOption === q.answer;
        markQuestionSeen(q.id, q.groupId);
      }

      session.checked = true;
      session.isCorrect = ok;

      if (!q._isRetry) {
        if (q.skill === 'listening') { session.lTotal++; session.lMax += q.weight; if (ok) { session.lCorrect++; session.lPts += q.weight; } }
        else { session.rTotal++; session.rMax += q.weight; if (ok) { session.rCorrect++; session.rPts += q.weight; } }
        recordPartStat(q.part, ok);
        updateDynamicSkillRating(q, ok);
      }

      if (ok) {
        session.correctCount++;
        if (!q._isRetry && !q._isFocusNewQ) session.firstTryCorrect++;
        if (q._isFocusNewQ && q._focusTargetWord) {
          session.focusConqueredCount = (session.focusConqueredCount || 0) + 1;
          const fwIdx = state.focusWords.findIndex((x) => x.word === q._focusTargetWord.word);
          if (fwIdx !== -1) {
            state.focusWords[fwIdx].wins = (state.focusWords[fwIdx].wins || 0) + 1;
            if (state.focusWords[fwIdx].wins >= 2) state.focusWords.splice(fwIdx, 1);
          }
        }
        session.combo++;
        session.wrongStreak = 0;
        session.maxCombo = Math.max(session.maxCombo, session.combo);
        if (session.mode === 'mistake_drill') {
          state.mistakes = state.mistakes.filter((m) => m.id !== q.id);
          state.todayReviews++;
        }
        playTone('correct');
      } else {
        session.combo = 0;
        session.wrongStreak++;
        playTone('wrong');
        if (!state.isMaxMember && !['placement', 'jump_exam', 'mock'].includes(session.mode) && !q._isRetry) {
          state.hearts = Math.max(0, state.hearts - 1);
        }
        if (q.options && !state.mistakes.some((m) => m.id === q.id)) {
          const ctxSnippet = q.part === '6' && q.fullEn
            ? `\n（原句：${q.fullEn}）`
            : q.audioText
              ? `\n(${q.audioText.slice(0, 140)})`
              : q.evidence
                ? `\n（關鍵句：${q.evidence}）`
                : '';
          const mEntry = {
            id: q.id,
            tag: q.tag,
            prompt: q.prompt + ctxSnippet,
            correctText: q.options[q.answer],
            fullZh: q.zhTranslation || (q.optionZh ? q.optionZh[q.answer] : ''),
            explanation: q.explanation
          };
          if (String(q.id).startsWith('duo_focus_')) {
            mEntry.qSnap = { ...q, _isRetry: false };
          }
          state.mistakes.push(mEntry);
        }
        // Queue for Duolingo end-of-lesson mistake replay (capped at 2 retries per item so learner never loops infinitely)
        const rCnt = (q._retryCount || 0) + 1;
        if (session.enableMistakeLoop && session.retryQueue.length < 6 && rCnt <= 2) {
          const clone = { ...q, _isRetry: true, _retryCount: rCnt };
          session.retryQueue.push(clone);
        }
      }
      applyLiveAdaptation(ok);
      save(); updateHeader(); renderQuestion();
    } else {
      if (!state.isMaxMember && state.hearts <= 0 && !['placement', 'jump_exam', 'mock'].includes(session.mode)) {
        stopAllAudio(); stopTimer(); hideModal('lesson-overlay'); showModal('hearts-modal'); session = null; return;
      }
      advanceToNextQuestion();
    }
  }

  function advanceToNextQuestion() {
    stopAllAudio();
    const pushRetry = () => {
      session.inRetryPhase = true;
      session.questions.push(session.retryQueue.shift());
      session.qIndex++;
      toast('🔁 進入錯題重練環節，答對就完美通關！');
    };
    if (session.qIndex + 1 < session.questions.length) {
      session.qIndex++;
    } else if (!session.focusPhaseInjected && session.sessionFocusWords?.size > 0) {
      session.focusPhaseInjected = true;
      const focusPack = buildFocusReinforcementPack([...session.sessionFocusWords.values()], new Set(session.questions.map((x) => x.id)));
      if (focusPack.length) {
        session.questions.push(...focusPack);
        session.qIndex++;
        toast(`🎯 開始針對你剛勾選的 ${session.sessionFocusWords.size} 個生字，用「全新題目」加強複習！`);
      } else if (session.retryQueue.length) {
        pushRetry();
      } else {
        finishSession();
        return;
      }
    } else if (session.retryQueue.length > 0) {
      pushRetry();
    } else {
      finishSession();
      return;
    }
    session.checked = false;
    session.selectedOption = null;
    session.wbPickedIndices = [];
    session.matchLeft = null;
    session.matchRight = null;
    session.matchedSet = new Set();
    session.showUnknownPanel = false;
    session.skippedByUnknown = false;
    session.revealZh = false;
    session.revealPassageZh = false;
    session.revealBlind = false;
    renderQuestion();
    $('lesson-body').scrollTop = 0;
  }

  function finishSession() {
    const initTot = session.initialTotal || session.questions.length;
    const acc = Math.min(100, Math.round((session.firstTryCorrect / initTot) * 100));
    const comboBonus = session.maxCombo >= 4 ? 15 : 0;
    const xp = (session.xpReward + comboBonus) * (boostOn() ? 2 : 1);
    const gems = session.mode === 'placement' || session.mode === 'mock' ? 60 : 25;
    state.xp += xp; state.weeklyXp += xp; state.todayXp += xp; state.gems += gems;
    state.maxComboToday = Math.max(state.maxComboToday, session.maxCombo);
    state.todayLessons++;
    touchStreak();

    let head = '完美通關！';
    const focusNote = session.focusConqueredCount ? ` · 額外攻克 ${session.focusConqueredCount} 題生字新題 ✓` : '';
    let sub = session.inRetryPhase
      ? `首輪正確率 ${acc}% · 錯題已全數訂正精通 ✓${focusNote}`
      : `正確率 ${acc}% · 目前戰力 ${estScore()} 分${focusNote}`;

    if (session.mode === 'placement') {
      const lRatio = session.lMax > 0 ? session.lPts / session.lMax : 0;
      const rRatio = session.rMax > 0 ? session.rPts / session.rMax : 0;
      const eL = Math.min(495, Math.max(50, Math.round((50 + 445 * lRatio) / 5) * 5));
      const eR = Math.min(495, Math.max(50, Math.round((50 + 445 * rRatio) / 5) * 5));
      state.hasTakenPlacement = true;
      state.placementListening = eL;
      state.placementReading = eR;
      state.placementScore = Math.min(990, eL + eR);
      state.skillRating = state.placementScore;
      // Auto-unlock matching section on path!
      let bestSec = 0;
      SECTIONS.forEach((s, idx) => { if (state.placementScore >= s.min) bestSec = idx; });
      state.unlockedSectionIdx = Math.max(state.unlockedSectionIdx || 0, bestSec);
      head = `多益定級落點：${state.placementScore} 分`;
      sub = `聽力約 ${eL} 分 · 閱讀約 ${eR} 分（已為你開啟第 ${bestSec + 1} 區進度！）`;
    } else if (session.mode === 'mock') {
      const lPct = session.lTotal ? Math.round((session.lCorrect / session.lTotal) * 100) : 0;
      const rPct = session.rTotal ? Math.round((session.rCorrect / session.rTotal) * 100) : 0;
      head = session.examSetNo
        ? `📜 全真模考第 ${session.examSetNo} 回分段完成 (${acc}%)`
        : `20 題迷你模考完成 (${acc}%)`;
      sub = `${session.lTotal ? `聽力 ${session.lCorrect}/${session.lTotal} (${lPct}%) · ` : ''}${session.rTotal ? `閱讀 ${session.rCorrect}/${session.rTotal} (${rPct}%) · ` : ''}戰力 ${estScore()} 分`;
    } else if (session.mode === 'jump_exam') {
      if (acc >= 75) {
        state.unlockedSectionIdx = Math.max(state.unlockedSectionIdx || 0, session.targetSecIdx);
        state.skillRating = Math.max(state.skillRating, SECTIONS[session.targetSecIdx].baseScore);
        head = `🎉 跳級成功 (${acc}%)！已解鎖 ${SECTIONS[session.targetSecIdx].title}`;
      } else {
        head = `未達 75% 跳級門檻 (${acc}%)，建議從前一區穩步累積信心！`;
      }
    } else if (session.mode === 'lesson' || session.mode === 'legendary') {
      const lid = session.lessonId;
      const curCrown = getNodeCrown(lid);
      if (!session.isWarmupReplay) {
        const nextC = Math.max(curCrown, session.crownTarget || 1);
        state.nodeCrowns[lid] = nextC;
        if (!state.completedLessons.includes(lid)) state.completedLessons.push(lid);
        if (nextC >= 4 && !state.legendaryLessons.includes(lid)) state.legendaryLessons.push(lid);
        head = nextC >= 4 ? '👑 傳奇紫冠制霸！' : `⭐ 摘下第 ${nextC} 顆皇冠！`;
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
          <div class="box-green"><div class="t-xs fw-black">首輪正確</div><div class="t-lg fw-black">${acc}%</div></div>
        </div>
      </div>`;
    const btn = $('lesson-action-btn');
    btn.textContent = '回到學習路徑';
    btn.disabled = false;
    btn.className = 'btn btn-3d btn-sky';
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    $$('.nav-tab,.nav-tab-mobile').forEach((b) => (b.onclick = () => { state.activeTab = b.dataset.tab; save(); renderTab(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    $('header-score-pill').onclick = () => { state.activeTab = 'stats'; save(); renderTab(); };
    $('toggle-sound-btn').onclick = () => { state.soundEnabled = !state.soundEnabled; save(); updateHeader(); };
    $('open-ios-guide-btn').onclick = () => showModal('ios-guide-modal');
    $('dismiss-ios-banner-btn').onclick = () => { state.dismissedIosBanner = true; save(); updateHeader(); };
    $('close-ios-guide-btn').onclick = $('ok-ios-guide-btn').onclick = () => hideModal('ios-guide-modal');
    $('start-placement-btn').onclick = startPlacement;
    $('skip-placement-btn').onclick = () => { state.hasDismissedOnboarding = true; save(); hideModal('placement-intro-modal'); };
    $('explain-answer-btn').onclick = openExplain;
    $('replay-session-btn').onclick = () => { const fn = session?.replay; if (fn) fn(); };
    $('close-guidebook-btn').onclick = () => hideModal('guidebook-modal');
    $('close-np-btn').onclick = () => hideModal('node-popover-modal');
    $('close-explain-btn').onclick = () => hideModal('explain-modal');
    $('close-word-popup-btn').onclick = () => { stopFallbackSpeech(); hideModal('word-popup-modal'); };
    $('refill-hearts-free').onclick = () => { state.hearts = 5; save(); updateHeader(); hideModal('hearts-modal'); toast('已補滿 5 顆愛心 ❤️'); };
    $('close-hearts-modal').onclick = () => hideModal('hearts-modal');
    $('cancel-reset-btn').onclick = () => hideModal('reset-modal');
    $('confirm-reset-btn').onclick = () => { state = cloneDef(); rebuildSeenMaps(); applyTheme(); save(); hideModal('reset-modal'); renderTab(); showModal('placement-intro-modal'); };
    $('exit-lesson-btn').onclick = () => { stopAllAudio(); stopTimer(); hideModal('lesson-overlay'); session = null; renderTab(); };
    $('lesson-action-btn').onclick = () => {
      if (!session) return;
      if (session.finished) { stopAllAudio(); stopTimer(); hideModal('lesson-overlay'); session = null; renderTab(); }
      else handleAction();
    };
    $$('[data-close-backdrop]').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) hideModal(m.id); }));
    document.addEventListener('click', (e) => {
      const wh = e.target.closest?.('[data-speak-warmup]');
      if (wh?.dataset.speakWarmup) { e.stopPropagation(); speakWord(wh.dataset.speakWarmup, 1.08); return; }
      if (e.target.closest?.('button.opt') || e.target.closest?.('.match-tile') || e.target.closest?.('.wb-tile')) return;
      const tok = e.target.closest?.('.word-token');
      if (tok?.dataset.lookup) { e.stopPropagation(); openWordPopup(tok.dataset.lookup); }
    });
    document.addEventListener('keydown', (e) => {
      const openModals = ['word-popup-modal', 'explain-modal', 'guidebook-modal', 'node-popover-modal', 'ios-guide-modal', 'hearts-modal', 'reset-modal'].filter((id) => !$(id).classList.contains('hidden'));
      if (e.key === 'Escape' && openModals.length) { hideModal(openModals[0]); return; }
      if (openModals.length || !session || $('lesson-overlay').classList.contains('hidden')) return;
      const curQ = session.questions?.[session.qIndex];
      if (session.mode !== 'roleplay' && !session.checked && !session.finished && Array.isArray(curQ?.options)) {
        const n = Number(e.key);
        if (n >= 1 && n <= curQ.options.length) { session.selectedOption = n - 1; updateOptionStylesOnly(); }
      }
      if (e.key === 'Enter' && !$('lesson-action-btn').disabled) $('lesson-action-btn').click();
    });
  }

  /* -------------------- Bootstrap, Parallel Full-Bank Load & Service Worker -------------------- */
  async function init() {
    loadState();
    bindEvents();
    renderTab();

    // Start ALL 4 bank packs + vocab in parallel immediately so full 13,756-question bank is ready with zero race conditions!
    const extPacksPromise = Promise.all(
      ['./data/bank-ext.json', './data/bank-ext2.json', './data/bank-ncue.json'].map((u) =>
        fetch(u).then((r) => (r.ok ? r.json() : [])).catch(() => [])
      )
    );

    try {
      const [bRes, vRes] = await Promise.all([fetch('./data/bank.json'), fetch('./data/vocab.json')]);
      if (bRes.ok) {
        const core = await bRes.json();
        BANK = core;
        BANK_BY_ID = new Map(BANK.map((q) => [q.id, q]));
      }
      if (vRes.ok) VOCAB = await vRes.json();
    } catch {}

    _fullBankPromise = extPacksPromise.then((packs) => {
      for (const ext of packs) {
        if (Array.isArray(ext) && ext.length) {
          for (const q of ext) {
            if (!BANK_BY_ID.has(q.id)) {
              BANK.push(q);
              BANK_BY_ID.set(q.id, q);
            }
          }
        }
      }
      extLoaded = true;
      if (!session) renderTab();
    });

    renderTab();
    await _fullBankPromise;
    if (!state.hasTakenPlacement && !state.hasDismissedOnboarding) {
      showModal('placement-intro-modal');
    }

    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      let reloadedForSw = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!reloadedForSw && !sessionStorage.getItem('sw_reloaded_v350')) {
          reloadedForSw = true;
          sessionStorage.setItem('sw_reloaded_v350', '1');
          location.reload();
        }
      });
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        swReady = true;
        reg.update().catch(() => {});
        renderTab();
        const imgs = [...new Set(BANK.filter((q) => q.img).map((q) => `./${q.img}`))];
        if (imgs.length && reg.active) reg.active.postMessage({ type: 'PRECACHE_URLS', urls: imgs });
      }).catch(() => {});
    }
  }

  init();
})();
