QUESTIONS.push(
  {
    id: '2B-1', position: '2B', title: '一壘有人打者短打時的「一壘補位」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘手衝上來處理短打球' }, concept: '一壘手衝前，二壘手必補一壘',
    question: '無人出局一壘有人，打者擺出短打姿勢，一壘手立刻衝向本壘方向準備接球。這時候二壘手必須立刻往哪裡跑？',
    options: [
      '留在二壘原地不動',
      '全力衝向「一壘壘包內側」，準備接一壘手或投手傳來的球刺殺打者！',
      '跑去三壘壘包',
      '跑去外野幫忙'
    ],
    correctIndex: 1,
    explanation: '這是二壘手最基本的守備補位！「只要一壘手衝上去處理短打，二壘手就要全力衝去一壘補位」，這時候二壘壘包會交給游擊手負責補位喔！'
  },
  {
    id: '2B-2', position: '2B', title: '右外野深遠長打的轉傳（Relay）分工',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠二壘安打' }, concept: '右半邊長打由二壘手出去當 Relay man，游擊手顧二壘',
    question: '打者打出右外野深遠長打滾到牆邊，正繞過一壘想衝二壘或三壘。這時候二壘手與游擊手應該怎麼分工？',
    options: [
      '二壘手留在二壘，叫游擊手跑去右外野轉傳',
      '二壘手跑向右外野方向擔任轉傳手（Relay man）高舉雙手接應，游擊手去補二壘壘包！',
      '兩個人一起站在二壘',
      '兩個人一起跑去右外野'
    ],
    correctIndex: 1,
    explanation: '記住超簡單的「就近原則」：球打到「右半邊（右外野／右中外野）」就由距離近的「二壘手」出去轉傳，游擊手守二壘；打到左半邊就相反喔！'
  },
  {
    id: '2B-3', position: '2B', title: '一壘有人、游擊滾地球的雙殺配合',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊手接球傳二壘啟動 6-4-3 雙殺' }, concept: '二壘手迅速進駐二壘踩壘閃避跑者並轉傳一壘',
    question: '無人出局一壘有人，打者打出游擊方向滾地球，游擊手準備傳二壘抓雙殺。你跑進二壘接球時，哪種踩壘與傳球方式最安全又順暢？',
    options: [
      '站在二壘壘包正前面等一壘跑者撞過來',
      '在跑者滑壘前快速輕點二壘壘包邊緣，順勢往內野側或後方跨步閃開滑壘路徑，再轉傳一壘',
      '接球後先站著等裁判喊出局再傳一壘',
      '拿著球追一壘跑者'
    ],
    correctIndex: 1,
    explanation: '踩到壘包後立刻跨步離開跑者的滑壘路線（閃開撞擊），既能保護腳踝不被滑倒受傷，也能利用跨步的力量順勢把球穩穩傳向一壘完成 6-4-3 雙殺！'
  },
  {
    id: '2B-4', position: '2B', title: '一壘有人盜二壘，誰去二壘接捕手傳球？',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一壘跑者起跑盜二壘' }, concept: '左打者通常是二壘手補二壘，右打者通常是游擊手補二壘（或事前約定）',
    question: '一壘有跑者突然起跑盜二壘！投球前你和游擊手已經約定好「這球由二壘手補二壘」。捕手傳球過來時，二壘手應該站在二壘壘包的哪裡接球？',
    options: [
      '站在壘包正中間擋住跑者',
      '雙腳跨在二壘壘包兩側（面向本壘來的方向），接球後立刻把雙手握緊的手套壓低放在壘包一壘側前緣觸殺',
      '站在壘包後面兩公尺',
      '站在外野草皮上'
    ],
    correctIndex: 1,
    explanation: '雙腳跨在壘包兩側（不擋在跑者正前方以免被撞傷），接到球後立刻壓低手套在跑者腳滑進來的方向等待觸殺，是最標準又安全的動作！'
  },
  {
    id: '2B-5', position: '2B', title: '右外野手往前衝接淺飛球時的禮讓原則',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: '2B', label: '二壘後方草皮淺高飛球' }, concept: '外野手正面衝過來時擁有優先接球權',
    question: '打者打出二壘手後方的小飛球，你背對外野往後追，這時看到右外野手正面衝過來並且大喊「My ball! My ball!」。這時二壘手該怎麼做？',
    options: [
      '繼續硬跳起來搶接',
      '立刻減速蹲低或閃開路線並喊「你接！（Yours!）」，讓正面朝來球的右外野手穩穩接殺！',
      '大叫叫右外野手退回去',
      '站在原地擋住他'
    ],
    correctIndex: 1,
    explanation: '永遠記住：「正面往前的球員（外野手）比背對球往後跑的球員（內野手）接球更安全、更穩！」聽到外野手喊聲就大方讓開！'
  },
  {
    id: '2B-6', position: '2B', title: '二壘滾地球傳一壘前要記得「腳步墊步」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘正面滾地球' }, concept: '接穩球後面向一壘墊步再傳，不要急著甩手',
    question: '你穩穩接住二壘正面滾地球，打者跑得沒有特別快。離一壘不算太遠時，怎麼傳球最準、最不會暴傳？',
    options: [
      '沒站穩就隨便用手指甩過去',
      '雙手接進手套、轉身面向一壘墊步踏穩，看準一壘手胸口穩穩傳過去',
      '用低手拋一個超高拋物線',
      '等打者快到一壘再傳'
    ],
    correctIndex: 1,
    explanation: '二壘手距離一壘最近，時間通常比三壘和游擊更充裕！不用心急亂甩，雙手接穩、踏出一小步對準一壘手胸口傳過去，失誤率就會降到最低！'
  },
  {
    id: '2B-7', position: '2B', title: '打者打出一二壘間滾地球，一壘手去接球了',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一二壘之間滾地球，一壘手向右側撲接' }, concept: '一壘手離壘接球，二壘手注意幫投手或補位一壘',
    question: '打者打出一二壘之間的球，一壘手往右邊跑去接住了，離一壘很遠！這時候投手已經衝向一壘補位，但萬一投手跑慢了一點，二壘手離一壘近的話應該？',
    options: [
      '站在原地看戲',
      '大喊確認誰進一壘！如果看到投手已經進去就停住準備下一個動作；如果沒人進去就由自己補進一壘接球！',
      '跑去三壘壘包',
      '跑去左外野'
    ],
    correctIndex: 1,
    explanation: '多一雙眼睛看一壘！一般由投手補一壘，但如果有時候投手沒反應過來或球離二壘手很近，二壘手補位進去也能抓下出局數！'
  },
  {
    id: '2B-8', position: '2B', title: '兩人出局一壘有人，接到二壘滾地球傳哪裡最快？',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '兩出局一壘有人，二壘滾地球' }, concept: '兩人出局抓最近、最穩的封殺壘包（二壘或一壘）',
    question: '兩人出局、一壘有人，你在靠近二壘壘包的地方接到滾地球，看到游擊手已經踩在二壘壘包上離你只有幾步。這時傳哪裡最簡單？',
    options: [
      '硬要傳遠一點的一壘',
      '直接輕輕傳給踩在二壘的游擊手（或自己離二壘更近就自己踩二壘）封殺跑者，結束這半局！',
      '傳給本壘捕手',
      '傳給投手'
    ],
    correctIndex: 1,
    explanation: '兩人出局時一壘有人，二壘也是強迫封殺狀態！只要距離二壘更近，就傳給二壘或自己踩二壘，不用大老遠傳一壘了！'
  },
  {
    id: '2B-9', position: '2B', title: '打者擊出一壘側界外飛球，二壘手要去接還是補位？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘手追界外飛球' }, concept: '一壘手追界外球時，二壘手去一壘補位，並大聲提醒邊線距離',
    question: '打者打出一壘界外區的高飛球，一壘手跑去界外接球了。此時沒去接球的二壘手除了大聲幫他看牆壁距離之外，還可以移動到哪裡？',
    options: [
      '移動到一壘壘包附近補位（萬一有跑者或球漏掉）',
      '跑去左外野',
      '站在原地聊天',
      '跑去本壘'
    ],
    correctIndex: 0,
    explanation: '只要一壘手離開壘包去界外追球，二壘手移動去一壘附近補位並大喊提醒護欄位置，是最負責任的隊友表現！'
  },
  {
    id: '2B-10', position: '2B', title: '左外野深遠長打時，二壘手的任務',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深遠長打' }, concept: '球在左半邊，游擊手去轉傳，二壘手就必須補位二壘壘包',
    question: '一壘有人，打者打出左外野深遠安打，游擊手已經全力跑向深左外野去接轉傳球了。這時候二壘手必須立刻站到哪裡？',
    options: [
      '站在二壘壘包上！準備接游擊手的轉傳抓想搶攻二壘的打者',
      '也跟著游擊手一起去左外野',
      '留在右外野前面',
      '跑去三壘'
    ],
    correctIndex: 0,
    explanation: '外野轉傳就像齒輪一樣：游擊手出去外野當 Relay man，二壘手就一定要進二壘壘包當接應點，兩人配合默契才會完美！'
  },
  {
    id: '2B-11', position: '2B', title: '一壘有人、投手牽制一壘暴傳時',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '1B', label: '牽制一壘球漏到右外野邊線' }, concept: '一壘漏球時，二壘手要立刻進二壘壘包準備接右外野回傳',
    question: '投手牽制一壘不小心暴傳，球滾向右外野界外區，一壘跑者立刻拔腿衝向二壘！右外野手跑去追球時，二壘手要趕快站到哪裡？',
    options: [
      '跑到右外野跟右外野手搶撿球',
      '立刻衝進「二壘壘包」張開手套，大喊「二壘！」準備接右外野手的回傳球阻止跑者跑向三壘！',
      '留在原地看右外野手跑',
      '跑回休息室'
    ],
    correctIndex: 1,
    explanation: '球滾向右外野時，一壘跑者一定會跑二壘甚至想衝三壘！二壘手立刻守好二壘壘包，右外野手撿到球就有明確的目標可以傳進來！'
  },
  {
    id: '2B-12', position: '2B', title: '面對一三壘有人，無人出局領先較多分時',
    outs: 0, bases: { first: true, second: false, third: true }, inningContext: '5局下・領先 4 分',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '領先 4 分時一三壘有人，二壘滾地球' }, concept: '領先多時退後站在雙殺站位，抓 4-6-3 雙殺交換 1 分非常划算',
    question: '五局下領先 4 分、無人出局一三壘有人，打者打出二壘正面滾地球。接球後傳二壘啟動 4-6-3 雙殺（放三壘跑者回來得 1 分），這樣好嗎？',
    options: [
      '不好，一分都不能失',
      '非常棒！用 1 分換取 2 個出局數，立刻變成兩人出局壘上無人，對手就沒辦法打大局逆轉了！',
      '不好，應該傳本壘',
      '應該把球抱在懷裡'
    ],
    correctIndex: 1,
    explanation: '社區棒球教練最愛說：「領先時抓出局數最重要！」一次抓兩個出局數把對手的攻勢直接滅掉，比冒險傳本壘結果全部安全上壘划算太多了！'
  },
  {
    id: '2B-13', position: '2B', title: '一三壘有人、平手最後一局，一壘跑者盜二壘！',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一壘跑者盜二壘，三壘跑者準備偷跑本壘' }, concept: '隨時注意三壘跑者動向，必要時趨前截球回傳本壘',
    question: '六局下平手（再丟一分就輸）、一人出局一三壘有人。一壘跑者盜二壘，捕手傳給你的時候，你用眼角看到「三壘跑者也偷跑衝向本壘」了！這時你該？',
    options: [
      '慢慢等跑者滑到二壘再觸殺他',
      '立刻往前衝上草皮提前攔截捕手的傳球（Cut-off），直接用力回傳本壘觸殺三壘跑者！',
      '把球丟給一壘手',
      '站在二壘不動'
    ],
    correctIndex: 1,
    explanation: '太機警了！如果一壘跑者上二壘但三壘跑者回本壘得分，比賽就輸了！提前把捕手的球攔下來回傳本壘，是高水準的雙盜壘防禦！'
  },
  {
    id: '2B-14', position: '2B', title: '傳二壘給游擊手啟動雙殺時的傳球位置',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘滾地球傳給二壘壘包上的游擊手' }, concept: '把球穩穩送到游擊手「胸口」讓他好轉身傳一壘',
    question: '一壘有人，你在二壘防區接到滾地球要傳給正在跑進二壘的游擊手。球應該傳到游擊手的哪裡他最好接又好轉傳一壘？',
    options: [
      '傳在游擊手腳底',
      '看準他進壘的路線，把球穩穩送到「胸口高度」，不要丟太低或丟太高，讓他接了馬上順手傳一壘！',
      '用力往他臉上砸',
      '丟在二壘壘包後面三公尺'
    ],
    correctIndex: 1,
    explanation: '「胸口高度」就是二壘手與游擊手雙殺傳球最舒服的位置！如果離二壘很近（不到 3 公尺），記得用「低手輕拋」不要用力猛丟喔！'
  },
  {
    id: '2B-15', position: '2B', title: '二壘與一壘之間離二壘手很近的滾地球（但二壘離二壘壘包很近）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘壘包旁的滾地球' }, concept: '自己踩二壘再傳一壘（4-3 雙殺），不要近距離拋給游擊手',
    question: '無人出局一壘有人，打者打出就在二壘壘包旁邊兩步的滾地球！你接球後離二壘壘包只有一步，這時候應該？',
    options: [
      '自己先踩二壘壘包封殺一壘跑者，再轉身傳一壘完成 4-3 雙殺！',
      '硬要拋給還在跑過來的游擊手',
      '直接傳一壘不管二壘',
      '停下來想一下'
    ],
    correctIndex: 0,
    explanation: '球就在二壘壘包旁邊時，自己順勢踩一下二壘比拋給游擊手更快更穩，少一次傳球就少一次失誤機會！踩完記得閃開跑者傳一壘喔！'
  },
  {
    id: '2B-16', position: '2B', title: '接二壘方向不規則彈跳球',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘滾地球彈起來撞到紅土石子' }, concept: '雙腳張開壓低身體正面擋球，不讓球穿到右外野',
    question: '打者打出一顆二壘方向滾地球，球在紅土上彈跳有點亂。二壘手在迎球接捕時，身體姿勢應該怎麼擺最穩？',
    options: [
      '站得直挺挺的單手撈球',
      '雙腳比肩寬、屁股蹲低、手套放在地面前面（另一手準備蓋住），就算不規則彈跳也能用身體擋在面前！',
      '側身跑過去單手抓',
      '閉上眼睛'
    ],
    correctIndex: 1,
    explanation: '記住守備基本功「球來人低」！蹲低一點把球放進視野正前方，就算彈跳改變方向，球撞到身體也會掉在面前，撿起來照樣能傳一壘刺殺！'
  },
  {
    id: '2B-17', position: '2B', title: '一二壘有人，二壘手要站在二壘旁還是離遠一點？',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '1局下・平手',
    ball: { type: 'none', from: '2B', to: '2B', label: '一二壘有人時的站位' }, concept: '一般站在雙殺站位，偶爾與游擊手輪流假牽制把二壘跑者逼回壘包',
    question: '一二壘有人時，二壘跑者離壘有點遠，二壘手跟游擊手應該怎麼互相配合？',
    options: [
      '兩個人一起都站到二壘壘包上聊天',
      '偶爾一人去假裝補位牽制把二壘跑者逼回壘包，投手投球前再退回正常一二壘間的雙殺站位',
      '完全不理二壘跑者',
      '跑去外野站'
    ],
    correctIndex: 1,
    explanation: '一二壘有人時二壘手負責右側防線、游擊手負責左側防線！兩個人很有默契地偶爾靠向二壘嚇阻跑者，投球前各自退回防區，雙殺才會快！'
  },
  {
    id: '2B-18', position: '2B', title: '打者揮棒打出二壘後方的小飛球（沒人喊聲）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '5局上・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: '2B', label: '二壘手與右外野手中間的小飛球' }, concept: '球還在空中時要邊跑邊大喊溝通，絕不兩個人都不動',
    question: '打者打出一記二壘後方草皮的小飛球，剛好落在二壘手和右外野手中間，兩個人都跑過去卻沒有人說話！這樣最容易發生什麼事？',
    options: [
      '球會自動消失',
      '兩個人互相禮讓都不接球（變「三不管地帶」安打），或者兩個人撞在一起！',
      '裁判會接住球',
      '打者直接出局'
    ],
    correctIndex: 1,
    explanation: '國小比賽最常見的失誤就是「互相禮讓結果球掉在地上」！不管接不接得到，跑過去時一定要大聲喊「My ball!」或「你接！」，用聲音解決一切問題！'
  },
  {
    id: '2B-19', position: '2B', title: '當一壘手跟二壘手同時面對緩慢滾地球（一二壘間）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '一二壘之間緩慢滾地球' }, concept: '二壘手迎球接後若看到一壘手回不去一壘，直接傳給補位的投手！',
    question: '打者打出一二壘間慢速滾地球，一壘手跑來沒攔到，球被站在後面的二壘手穩穩接住了！這時候二壘手要傳給誰？',
    options: [
      '傳給已經跑來一壘補位的「投手」（因為一壘手離一壘很遠來不及回去）！',
      '傳給三壘手',
      '原地等待一壘手慢慢走回去',
      '傳給本壘捕手'
    ],
    correctIndex: 0,
    explanation: '只要一壘手離開壘包去追球，就代表「投手一定已經衝往一壘補位了」！二壘手接球後抬頭看一眼一壘，把球穩穩傳給跑過來的投手就對了！'
  },
  {
    id: '2B-20', position: '2B', title: '一壘跑者與二壘跑者夾殺時（一二壘之間）',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'throw', from: '1B', to: '2B', label: '一壘跑者被夾殺在一二壘之間' }, concept: '二壘手與游擊手一起在二壘端接應，把跑者趕回一壘',
    question: '一壘跑者被夾殺在一二壘之間，一壘手拿球把跑者往一壘趕回或追向二壘。身為二壘手站在二壘壘包這端應該做什麼？',
    options: [
      '站在二壘一動也不動',
      '踩在壘包旁靠近一壘側伸出雙手給隊友目標，接到球後立刻觸殺，並注意「最多一兩次傳球」就解決他',
      '自己跑去一壘',
      '跑去外野'
    ],
    correctIndex: 1,
    explanation: '夾殺時，在二壘這端的人（二壘手或游擊手）要大聲喊「球來！」當明確的接球點，而且兩端補位的人要站出跑壘線外側免得擋到隊友視線！'
  },
  {
    id: '2B-21', position: '2B', title: '打者是「強拉型左打者」時的站位調整',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'none', from: '2B', to: '2B', label: '左打者上場時站位移動' }, concept: '左打者常把球拉打向一二壘間，二壘手可往一壘側移動兩步',
    question: '對手輪到一位很會打一二壘方向（拉打）的左打者，壘上沒有人。這時候二壘手的站位可以怎麼微調？',
    options: [
      '站到三壘壘包旁邊',
      '往「一壘方向移動 2~3 步（同時稍微站深一點點）」，把一二壘之間的洞守得更緊密！',
      '貼在二壘壘包上',
      '往前走到紅土裡面'
    ],
    correctIndex: 1,
    explanation: '依照打者左右打調整 2~3 步是超棒的守備智慧！面對左打者往一壘側移一點、面對右打者往二壘側移一點，能幫球隊多攔下好多顆安打！'
  },
  {
    id: '2B-22', position: '2B', title: '一壘手接捕手傳來的牽制球時（二壘手補位嗎？）',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'throw', from: 'C', to: '1B', label: '捕手快傳一壘牽制' }, concept: '捕手牽制一壘時，二壘手可稍往一壘移動留意偏球但別忘記二壘空城',
    question: '一壘有跑者離壘太遠，捕手突然傳一壘牽制！這時原本就在看住一二壘間的二壘手，如果球不幸漏到一壘後面，右外野手會來追，二壘手要記得？',
    options: [
      '看守好二壘壘包（或和游擊手確認誰守二壘），防止一壘跑者趁漏球跑上二壘！',
      '跑去觀眾席撿球',
      '跑去本壘',
      '坐在草地上'
    ],
    correctIndex: 0,
    explanation: '球一旦傳歪漏出去，一壘跑者絕對會衝二壘！確認二壘有人守住，才不會讓他趁亂繼續跑上三壘！'
  },
  {
    id: '2B-23', position: '2B', title: '二壘手在內野「對角線補位」的觀念（三壘滾地球暴傳）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'throw', from: '3B', to: '1B', label: '三壘手傳一壘暴傳往右外野' }, concept: '球傳往一壘後方時，二壘手要進二壘防範打者多跑',
    question: '三壘手傳一壘不小心暴傳，球滾進界外區，一壘手跟捕手都跑去撿球了！這時候打者跑過一壘還想衝上二壘，誰該站在二壘接球抓他？',
    options: [
      '一壘手',
      '二壘手（或游擊手其中一人迅速進駐二壘壘包）！',
      '左外野手',
      '沒有人'
    ],
    correctIndex: 1,
    explanation: '比賽沒有停下來前，永遠要有一位中線內野手（二壘手或游擊手）守在二壘壘包上！這樣隊友撿起暴傳球時才有人可以接球抓跑上二壘的打者！'
  },
  {
    id: '2B-24', position: '2B', title: '兩人出局二壘有人，打者打出一二壘間平飛球被接殺',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '2B', label: '二壘手跳接平飛球' }, concept: '兩人出局接殺直接結束半局，抓緊球跑回休息區',
    question: '兩人出局二壘有人，打者打出一記強勁平飛球，你跳起來漂亮接殺進手套！這時候需要再傳去二壘嗎？',
    options: [
      '一定要先傳去二壘才算結束',
      '不用！已經兩人出局了，接殺就是第 3 個出局數，這半局直接結束囉！',
      '要傳去三壘',
      '要傳回本壘'
    ],
    correctIndex: 1,
    explanation: '兩人出局時只要把飛球接進手套就立刻結束該半局！高高舉起手套跟隊友擊掌跑回休息區準備進攻吧！'
  },
  {
    id: '2B-25', position: '2B', title: '一二壘有人，打者點出短打球到三壘側（二壘手要去哪？）',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '三壘側短打球，一壘手也有趨前' }, concept: '即使球點在三壘側，只要一壘手衝上來防短打，二壘手就要補位一壘！',
    question: '無人出局一二壘有人，打者把短打球點向三壘側（三壘手去接球），同時一壘手也已經衝上前防短打不在一壘壘包上了。這時二壘手要補哪裡？',
    options: [
      '留在二壘',
      '一樣要衝去「一壘壘包」補位！因為捕手很可能會喊傳一壘抓穩的那個出局數！',
      '跑去三壘',
      '跑去中外野'
    ],
    correctIndex: 1,
    explanation: '記住這句話：「打者只要擺短打、一壘手往前衝，二壘手不管球點到左邊還右邊，都要衝去一壘補位！」因為三壘手抓不到二壘跑者時就會轉身傳一壘！'
  },
  {
    id: '2B-26', position: '2B', title: '二壘手接高飛球時「戴太陽眼鏡」或「手套遮光」',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: '2B', label: '高飛球剛好在陽光方向' }, concept: '陽光刺眼時用空著的手套遮住太陽上方找球',
    question: '下午的社區棒球賽，高飛球剛好飛在太陽旁邊好刺眼！在還沒買運動太陽眼鏡的情況下，可以用什麼小技巧看球？',
    options: [
      '閉著眼睛聽聲音接球',
      '用手套稍微舉在眼睛斜上方幫眼睛「遮住刺眼的陽光」，看清楚球再接進手套！',
      '低頭看地上等球掉下來',
      '請裁判幫你遮太陽'
    ],
    correctIndex: 1,
    explanation: '手套就是最棒的遮陽板！把手套舉在太陽前面擋住直射的光線，眼睛就能看清楚白色的棒球飛到哪裡囉！'
  },
  {
    id: '2B-27', position: '2B', title: '右外野安打回傳時，誰站本壘轉傳、誰站二壘？',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '6局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打，二壘跑者衝本壘' }, concept: '一壘手出去當本壘轉傳，二壘手負責看二壘或一壘（若游擊進二壘則看一壘/補位）',
    question: '二壘有人，打者打出右外野安打，一壘手去當本壘轉傳手、游擊手進二壘壘包。這時二壘手沒有直接接球，可以站在哪裡幫忙？',
    options: [
      '站在游擊手後方或靠近一壘方向注意打者繞過一壘的動向，甚至在需要時大喊提醒一壘手或捕手',
      '坐在草地上休息',
      '跑回休息室',
      '跑去三壘'
    ],
    correctIndex: 0,
    explanation: '就算這球不是直接傳給你，場上每個人都有位子！在內野保持警覺，看著一壘和本壘之間，隨時幫忙補位或大喊提醒隊友！'
  },
  {
    id: '2B-28', position: '2B', title: '在二壘壘包上用哪個姿勢接捕手傳來的抓盜壘球？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '捕手傳二壘抓盜壘' }, concept: '身體不要太早蹲死，看清楚球來了再接球壓下去觸殺',
    question: '一壘跑者盜二壘，捕手準備傳過來。你在二壘壘包旁邊等球的時候，要先蹲得很低把身體定死嗎？',
    options: [
      '要像雕塑一樣完全定住不動',
      '雙腳彈性微彎準備好移動（萬一捕手傳偏左或偏右才接得到），等接到球再立刻壓低觸殺跑者！',
      '坐在壘包上等',
      '背對本壘站著'
    ],
    correctIndex: 1,
    explanation: '捕手長傳到二壘距離很遠，球有時候會稍微偏左或偏右！保持雙腳彈性隨時準備橫移接球，千萬不要「球還沒接到就先做觸殺動作」導致漏球喔！'
  },
  {
    id: '2B-29', position: '2B', title: '面臨強勁滾地球打向二壘正面（速度很快）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '強勁平飛滾地球打向二壘手' }, concept: '先用身體跟手套擋下來，就算彈出來也還來得及傳一壘',
    question: '打者打出一記超強勁的二壘正面滾地球！你稍微沒接牢，球撞到手套彈在面前一步的草皮上。這時候還來得及傳一壘嗎？',
    options: [
      '來不及了直接放棄',
      '來得及！因為球打得很快，打者才剛起步沒幾步！趕快撿起來墊步穩穩傳一壘一樣來得及刺殺！',
      '直接傳給捕手',
      '坐在地上歎氣'
    ],
    correctIndex: 1,
    explanation: '球飛得越快，打者跑的時間越短！只要把強襲球擋在自己面前不要滾到外野去，你有超級充裕的時間撿起來傳一壘出局！'
  },
  {
    id: '2B-30', position: '2B', title: '兩人出局三壘有人，二壘手接到滾地球',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '5局下・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '兩出局三壘有人，二壘滾地球' }, concept: '兩人出局傳一壘刺殺打者就好，不管三壘跑者',
    question: '五局下領先 1 分、兩人出局三壘有人，打者打出二壘正面滾地球，三壘跑者馬上衝向本壘。這時候你應該傳哪裡？',
    options: [
      '傳向本壘觸殺三壘跑者',
      '穩穩傳向「一壘」刺殺打者！只要打者出局就是第 3 個出局數，三壘跑者跑回本壘也不算分！',
      '傳給投手',
      '傳向三壘'
    ],
    correctIndex: 1,
    explanation: '記住規則：「第 3 個出局數如果是打者在一壘前被刺殺（強迫封殺），三壘跑者跑回本壘也不算分！」傳一壘比傳本壘觸殺容易一百倍，不要傳錯邊囉！'
  },
  {
    id: '2B-31', position: '2B', title: '兩人出局二壘有人，二壘滾地球（需要傳三壘嗎？）',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '兩出局二壘有人，二壘滾地球' }, concept: '傳一壘刺殺打者（強迫出局）比傳三壘（必須觸殺）簡單太多',
    question: '兩人出局二壘有人，你接到二壘滾地球，看到二壘跑者正跑向三壘。這時候你應該傳向一壘還是傳向三壘？',
    options: [
      '傳一壘！因為傳一壘只要踩壘就出局，傳三壘還要觸殺跑者風險很大',
      '一定要傳三壘',
      '傳二壘',
      '自己拿球跑向三壘'
    ],
    correctIndex: 0,
    explanation: '永遠選擇最簡單的出局數！傳一壘只要踩壘就結束這局了，距離又近、一壘手又在面前，絕對不要跑去傳遠遠的三壘觸殺！'
  },
  {
    id: '2B-32', position: '2B', title: '二壘手跑向一壘補位短打球的「踩壘位置」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '短打球，二壘手補位一壘' }, concept: '提早進壘包踩內側，面對傳球者張開手套',
    question: '一壘有人短打，你全力衝去一壘補位。進一壘壘包時，要站在哪裡讓撿到短打球的投手或一壘手好傳？',
    options: [
      '踩在壘包正中央等跑者來撞',
      '早一點跑到一壘壘包內側（左腳或右腳輕觸白色壘包內緣），身體轉向來球方向舉起手套給隊友明確目標！',
      '站在界外區兩公尺外',
      '站在二壘方向大喊'
    ],
    correctIndex: 1,
    explanation: '越早進一壘壘包站好面對投手或一壘手，他們就越敢放心把球傳過來，而且踩在白色壘包內側也最安全不會撞到打跑者！'
  },
  {
    id: '2B-33', position: '2B', title: '一二壘有人無人出局，接到二壘滾地球（想拿雙殺）',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '2局下・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '一二壘有人，二壘滾地球' }, concept: '啟動 4-6-3 雙殺（二壘手→游擊手→一壘手）',
    question: '無人出局一二壘有人，打者打出二壘正面滾地球！接球後你想抓雙殺，第一球傳給誰最快最穩？',
    options: [
      '傳給站在二壘壘包上的「游擊手」，由他踩二壘再傳一壘（4-6-3 雙殺）',
      '傳給三壘手',
      '傳給捕手',
      '傳給右外野手'
    ],
    correctIndex: 0,
    explanation: '二壘手正面對著二壘，把球穩穩送給進駐二壘的游擊手，就能抓下第一個出局數再轉一壘完成 4-6-3 雙殺，這是最經典的內野配合！'
  },
  {
    id: '2B-34', position: '2B', title: '二壘手跑向「右外野當 Relay man」的站位距離',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野角落二壘安打' }, concept: '跑進外野草皮站在「外野手與內野目標的中間直線」上',
    question: '球打到深遠右外野角落，二壘手跑出去當轉傳手（Relay man）。應該站到跟右外野手貼在一起嗎？',
    options: [
      '要貼在右外野手旁邊 1 公尺',
      '不用貼太近！站在「右外野手與目標壘包（二壘或三壘）連線的中間位置」，讓兩段傳球都輕鬆又準確！',
      '站在投手丘上',
      '站在本壘板前'
    ],
    correctIndex: 1,
    explanation: '國小球員手力不像職棒球員那麼遠，所以「分段轉傳」超重要！二壘手跑進外野草皮約一半的距離，讓右外野手能輕鬆平傳給你，你再準確轉傳進內野！'
  },
  {
    id: '2B-35', position: '2B', title: '當轉傳手（Relay man）接到右外野手的回傳球時',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'throw', from: 'RF', to: '2B', label: '右外野長打回傳給二壘手' }, concept: '背對內野時要聽「二壘（游擊手）」或「三壘手」喊聲決定傳哪裡',
    question: '你跑去右外野草皮接右外野手的長傳球時，你是背對內野的！這時候怎麼知道接到球後要轉傳給三壘、本壘還是二壘？',
    options: [
      '轉身慢慢找跑者在哪裡，想 5 秒鐘再丟',
      '聽內野手（如補二壘的游擊手、三壘手或捕手）大聲喊「三壘！三壘！」或「Hold！（抓著就好）」，接球順勢轉身就傳！',
      '隨便丟回一壘',
      '把球抱回內野'
    ],
    correctIndex: 1,
    explanation: '轉傳時一定要靠「隊友喊聲」當你的眼睛！接球前心裡就有準備，聽到內野手大喊「三壘！」，接球同時往手套左側轉身就立刻傳過去！'
  },
  {
    id: '2B-36', position: '2B', title: '面對內野「趨前守備（Infield In）」時',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '六局下平手三壘有人，二壘滾地球' }, concept: '趨前站到草皮邊緣，接到滾地球立刻看三壘跑者（起跑就傳本壘！）',
    question: '六局下平手、一人出局三壘有人，教練下達「內野趨前守備（站到內野草皮前緣）」。打者打出二壘正面滾地球，你接球後三壘跑者立刻起跑衝本壘！你應該？',
    options: [
      '傳向一壘抓打者',
      '第一時間果斷傳向「本壘」觸殺三壘跑者，守住平手局面！',
      '傳向二壘',
      '把球丟給投手'
    ],
    correctIndex: 1,
    explanation: '既然都趨前守備了，目的就是「不讓三壘跑者回本壘得分」！接到球立刻瞄準本壘捕手胸口傳過去，就能把這關鍵的一分擋下來！'
  },
  {
    id: '2B-37', position: '2B', title: '趨前守備時，三壘跑者「沒有跑」停在三壘！',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '平手三壘有人，二壘滾地球，跑者沒跑' }, concept: '眼神盯住三壘跑者逼退他，再迅速穩傳一壘抓打者',
    question: '同樣是六局下平手、一人出局三壘有人趨前守備，你接到二壘滾地球時，看見三壘跑者害怕被殺所以乖乖停在三壘不動！這時候你該？',
    options: [
      '一直盯著他站到天黑',
      '用眼神盯他一瞬間確定他沒跑，然後迅速轉身穩穩傳一壘刺殺打者！',
      '還是傳本壘',
      '把球傳給左外野手'
    ],
    correctIndex: 1,
    explanation: '這就是假看跑者、穩拿一壘出局數！只要確定三壘跑者停住了，馬上傳一壘變成兩人出局，我們就離守住這局只有一步之遙了！'
  },
  {
    id: '2B-38', position: '2B', title: '二壘滾地球打在「一壘跟二壘中間」，球很慢快停下來',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '內野草皮上的超慢滾地球' }, concept: '全力往前衝刺迎球，用最快速度傳一壘',
    question: '打者打斷球棒（或沒打中球心），球慢悠悠地滾在二壘手前面草皮上，打者跑得飛快！這時候二壘手應該？',
    options: [
      '站在原地等球慢慢滾過來',
      '全力往前衝過去迎球！接球同時順勢往一壘傳（因為站在原地等的話打者早就上壘了）',
      '轉身走回二壘',
      '叫右外野手跑進來撿'
    ],
    correctIndex: 1,
    explanation: '慢速滾地球絕對不能原地等！一定要「Charge the ball（主動迎前衝去接球）」，縮短球滾動的時間，才有機會抓到快腿打者！'
  },
  {
    id: '2B-39', position: '2B', title: '一壘有人、無人出局，二壘手接到球但「一壘跑者比平常快很多」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '一二壘間滾地球，跑者起跑盜壘' }, concept: '確定二壘抓不到跑者時，果斷傳一壘穩拿一個出局數',
    question: '一壘跑者正好啟動盜二壘，打者又剛好打向一二壘之間，你跑到很右邊才攔到球，這時一壘跑者已經快踩到二壘了！你該怎麼處理？',
    options: [
      '還是硬傳二壘賭一把',
      '不要勉強傳二壘（抓不到還容易傳偏），直接穩穩傳一壘刺殺打者，確實拿一個出局數！',
      '把球抱在懷裡放棄這球',
      '傳給三壘手'
    ],
    correctIndex: 1,
    explanation: '俗話說：「抓得到兩個再抓兩個，來不及時一定要穩拿一個！」看到一壘跑者已經快到二壘，果斷傳一壘抓打者才是最聰明的判斷！'
  },
  {
    id: '2B-40', position: '2B', title: '二壘方向平飛球，接殺後「二壘有跑者」',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '4局下・平手',
    ball: { type: 'fly', from: 'HP', to: '2B', label: '二壘平飛球被接殺，二壘跑者已起跑' }, concept: '接殺平飛球後立刻踩二壘抓離壘跑者！',
    question: '無人出局二壘有人，打者打出二壘平飛球，你剛好接殺在手套裡！二壘跑者原本以為會穿出去所以已經往三壘跑了好幾步。你接殺後應該？',
    options: [
      '直接傳一壘',
      '趕快踩二壘壘包（比跑者早踩回二壘就完成雙殺！如果游擊手站在二壘也可以拋給游擊手踩）',
      '走回位置微笑',
      '把球丟給投手'
    ],
    correctIndex: 1,
    explanation: '接殺平飛球後如果看到二壘跑者離壘太遠，自己離二壘近就立刻跑過去踩二壘（若游擊手在壘包上就拋給他），輕鬆抓下雙殺！'
  },
  {
    id: '2B-41', position: '2B', title: '一壘有人盜二壘，但打者把球打成「左外野飛球」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '一壘跑者盜壘同時打成左外野飛球' }, concept: '守好二壘壘包準備接左外野傳球，提醒一壘跑者有沒有回踩一壘',
    question: '一壘跑者起跑盜二壘，結果打者把球打成左外野高飛球被接殺了！跑者這時候必須一路跑回一壘才能保命。你站在二壘旁除了守好二壘，還可以？',
    options: [
      '大喊「一壘！一壘！」提醒左外野手直接傳向一壘抓回不去的跑者！',
      '叫跑者不要跑',
      '把二壘壘包踢走',
      '坐在草地上'
    ],
    correctIndex: 0,
    explanation: '一壘跑者盜壘時已經衝過二壘附近了，飛球被接殺後他必須繞回去踩一壘（如果他直接往回跑沒先重新踩一壘，或者離太遠回不去一壘就會雙殺）！大喊「傳一壘！」超有用！'
  },
  {
    id: '2B-42', position: '2B', title: '二壘手的「雙手接球」基本功',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '熱身練習',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '正面滾地球練習' }, concept: '右手配合蓋住手套，能讓拿球傳球更快',
    question: '教練教導二壘手接正面滾地球時要用「兩隻手接球（手套在地上、右手像鱷魚嘴巴一樣蓋上去）」，主要是為了什麼？',
    options: [
      '怕球太冰',
      '不讓球從手套彈出來，而且右手已經在球旁邊了，能以最快速度拿球傳向一壘或二壘！',
      '只是看起來比較有禮貌',
      '怕手套飛走'
    ],
    correctIndex: 1,
    explanation: '二壘手常常要傳很快的雙殺球！用雙手「鱷魚嘴」接法，球一進手套右手馬上就摸到球縫線了，拿球轉傳的速度會快非常多！'
  },
  {
    id: '2B-43', position: '2B', title: '面對「打帶跑（Hit and Run）」戰術時',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '跑者起跑，打者把球打向二壘剛離開的空檔' }, concept: '確認打者揮棒擊球後，立刻急停去攔球而非盲目衝進二壘',
    question: '一壘有跑者起跑盜壘，本來輪到你去二壘補位，但你突然看見打者揮棒了！這時候如果球剛好打向你原本站的一二壘間空檔，該怎麼辦？',
    options: [
      '不管球照樣衝去二壘',
      '在投手投球時用餘光確認打者有沒有揮棒！一看到打者打中球往這邊飛來，立刻急停煞車先去接球！',
      '叫右外野手來接',
      '站著不動'
    ],
    correctIndex: 1,
    explanation: '這就是「看球再進壘」的小秘密！跑者起跑時不要低頭盲目衝向二壘，要一邊跑一邊偷看本壘打者有沒有出棒，才不會讓球從身後穿過去變安打！'
  },
  {
    id: '2B-44', position: '2B', title: '游擊手接球後不小心傳一壘偏了（離一壘太遠）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'throw', from: 'SS', to: '1B', label: '游擊傳一壘偏到界外' }, concept: '球漏到一壘後方時，二壘手迅速進一壘或二壘看管打者',
    question: '游擊手傳向一壘偏了一點，一壘手撲過去沒接到，球滾到界外去了，捕手跟右外野手去撿球。這時候二壘手必須立刻確保？',
    options: [
      '跑去二壘壘包守好！防止打者趁暴傳跑上二壘',
      '跑去一壘後面搶撿球',
      '跑去三壘',
      '站在原地不動'
    ],
    correctIndex: 0,
    explanation: '一壘手離開去追球時，二壘壘包絕對不能空著！站穩二壘壘包，打者就只敢停在一壘不敢亂跑了！'
  },
  {
    id: '2B-45', position: '2B', title: '如果打者打出一顆超高的飛球落在「投手丘與二壘之間」',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'P', label: '內野正中央的高飛球' }, concept: '二壘手、游擊手和一壘手大聲喊聲溝通，不要讓投手硬接',
    question: '內野正中央（投手丘後方、二壘前方）的超高飛球，你和游擊手都跑過來了。這時誰來接比較合適？',
    options: [
      '叫投手接',
      '游擊手或二壘手其中一人大喊「My ball!」衝過來接殺（通常正面跑過來或比較靠近的那位喊聲接球）',
      '兩個人都站著看球掉下來',
      '叫捕手跑過來接'
    ],
    correctIndex: 1,
    explanation: '中線的飛球由二壘手和游擊手大聲溝通誰最有把握誰接，把投手讓開，就能穩穩把內野沖天砲收進手套！'
  },
  {
    id: '2B-46', position: '2B', title: '二壘手在「內野手暗號溝通」中的角色',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'none', from: '2B', to: 'SS', label: '二壘手和游擊手比手勢約定誰補二壘' }, concept: '每次一壘有人都要和游擊手確認誰補二壘',
    question: '每次換一壘有人時，二壘手跟游擊手都會互相遮著嘴巴喊話或比手勢，他們在做什麼？',
    options: [
      '猜拳決定誰去買飲料',
      '約定好「萬一跑者盜壘誰進二壘、打者打去哪裡誰去接」，才不會兩個人一起衝二壘或都沒人去！',
      '在說對方的壞話',
      '看太陽在哪裡'
    ],
    correctIndex: 1,
    explanation: '二壘手跟游擊手就像雙胞胎一樣要非常有默契！只要一壘有人，每次投球前跟游擊手對一下眼神比好暗號，就絕對不會發生補位出錯！'
  },
  {
    id: '2B-47', position: '2B', title: '右外野手往後退追牆邊深遠飛球（二壘有跑者）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠高飛球，二壘跑者準備 Tag up' }, concept: '二壘手出去當轉傳手對準「三壘」直線，看三壘跑者！',
    question: '一人出局二壘有人，打者打出右外野深遠高飛球，二壘跑者準備接殺後衝三壘。這時二壘手跑進右外野當轉傳手，你的身體應該瞄準哪個方向連線？',
    options: [
      '瞄準一壘',
      '站在「右外野手與三壘（跑者目標）」的直線上！這樣右外野手傳給你，你就能直接轉身傳向三壘！',
      '瞄準本壘後方',
      '背對右外野手'
    ],
    correctIndex: 1,
    explanation: '這個跑者是從二壘跑向「三壘」，所以轉傳手一定要站在「右外野手與三壘的直線上」，不要站在右外野跟一壘中間喔！'
  },
  {
    id: '2B-48', position: '2B', title: '遇到左打者短打點向二壘方向',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘有人短打球點過投手丘' }, concept: '如果一壘手衝太前面沒接到，二壘手補進一壘時要大聲喊清楚',
    question: '一壘有人短打，一壘手衝上來沒碰到球，球滾向你這側！但這時候你剛好正在跑向一壘補位，應該？',
    options: [
      '不理球繼續跑到一壘',
      '看到球穿過一壘手往你滾來，立刻接球自己跑去踩一壘（或傳給剛好進一壘的投手）！',
      '叫三壘手跑過來撿',
      '把球踢回去'
    ],
    correctIndex: 1,
    explanation: '只要看到球沒有被一壘手攔住往你滾來，立刻接球優先處理！如果你剛好在往一壘跑的路上，接球後自己順勢踩一壘就出局了！'
  },
  {
    id: '2B-49', position: '2B', title: '不小心漏接一顆好接的滾地球時',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘滾地球不小心漏到身後一步' }, concept: '漏球後不慌張，立刻轉身撿起來再看一壘來不來得及',
    question: '不小心沒接穩一顆二壘滾地球，球彈到你身後一點點！這時打者還在跑一壘，二壘手應該？',
    options: [
      '站在原地生氣懊惱',
      '立刻轉身全速去撿球！看清楚打者到一壘沒，來得及就穩穩傳過去，來不及就拿好球防止他衝二壘！',
      '把手套丟在地上',
      '走回休息區'
    ],
    correctIndex: 1,
    explanation: '失誤是棒球的一部分，誰都會漏球！漏球後「最快速度去把球撿起來」才是最重要的，很多時候打者跑得沒那麼快，撿起來還是來得及傳一壘出局喔！'
  },
  {
    id: '2B-50', position: '2B', title: '二壘手在社區棒球隊的特色',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後總結',
    ball: { type: 'none', from: '2B', to: '2B', label: '二壘手的球場角色' }, concept: '靈活、補位勤快、團隊配合度高',
    question: '教練常挑選動作靈活、頭腦清楚的小朋友擔任「二壘手」，主要是因為二壘手要負責什麼？',
    options: [
      '站在那裡看風景',
      '一壘補位、二壘雙殺、右外野轉傳，是內野裡跑動配合最多、最需要跟大家合作的聰明位置！',
      '只要會用左手丢球就好',
      '可以不用接高飛球'
    ],
    correctIndex: 1,
    explanation: '二壘手就像是內野的萬能小幫手！不管短打補一壘、雙殺轉傳還是外野 Relay，到處都有二壘手的身影，跑得勤快就能幫球隊抓下好多出局數！'
  }
);
