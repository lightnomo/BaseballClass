QUESTIONS.push(
  {
    id: 'SS-1', position: 'SS', title: '左外野深遠長打時，游擊手的轉傳任務',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深遠二壘安打' }, concept: '球在左半邊時，游擊手跑出去當 Relay man，二壘手補二壘',
    question: '一壘有人，打者打出左外野深遠長打，一壘跑者繞過二壘衝向三壘。這時候游擊手應該立刻跑去哪裡？',
    options: [
      '留在二壘壘包等二壘手去左外野',
      '全力跑向深左外野方向，站在「左外野手與三壘（或本壘）之間的直線上」高舉雙手當轉傳手（Relay man）！',
      '跑去三壘壘包',
      '跑去一壘後面'
    ],
    correctIndex: 1,
    explanation: '左半邊外野（左外野／左中外野）的長打，都是由離得最近的「游擊手」跑出去當轉傳手！二壘手則負責進駐二壘壘包喔！'
  },
  {
    id: 'SS-2', position: 'SS', title: '二壘有人短打時，游擊手的三壘補位',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '2局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '三壘手衝前處理短打球' }, concept: '三壘手衝上去抓短打，游擊手就必須補位三壘',
    question: '無人出局二壘有人，打者擺出短打，三壘手全力衝向前去接球。此時游擊手必須立刻衝去哪裡補位？',
    options: [
      '留在游擊防區原地不動',
      '全力衝向「三壘壘包」補位，準備接捕手或三壘手傳來的球抓衝向三壘的二壘跑者！',
      '跑去一壘補位',
      '跑去中外野'
    ],
    correctIndex: 1,
    explanation: '三壘手衝上去抓短打後，三壘壘包就空了！二壘有人短打的目的就是搶三壘，所以游擊手一定要第一時間衝去三壘壘包補位！'
  },
  {
    id: 'SS-3', position: 'SS', title: '右外野深遠長打時，游擊手的二壘補位',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠二壘安打' }, concept: '二壘手去右外野轉傳時，游擊手要進駐二壘壘包',
    question: '打者打出右外野深遠安打，二壘手已經跑向右外野去當轉傳手了！這時候游擊手必須站在哪裡接應？',
    options: [
      '站在「二壘壘包」上！高舉雙手接二壘手的轉傳球抓想衝二壘的打者',
      '也跟著跑去右外野',
      '站在游擊區不動',
      '跑去一壘'
    ],
    correctIndex: 0,
    explanation: '二壘手和游擊手永遠是一個出去轉傳、一個守二壘！球打在右外野時，游擊手一定要乖乖進駐二壘壘包等球！'
  },
  {
    id: 'SS-4', position: 'SS', title: '一壘有人、二壘滾地球時的「4-6-3 雙殺」踩壘',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘手接球傳二壘給游擊手' }, concept: '順勢踩過二壘壘包邊緣後，跨步避開跑者並穩穩轉傳一壘',
    question: '無人出局一壘有人，二壘手接到滾地球傳給你完成 4-6-3 雙殺。你快速跑進二壘接球時，哪個動作最安全又順暢？',
    options: [
      '死死站在壘包正中間等跑者滑過來撞你',
      '在跑者滑壘前順勢用腳輕踩二壘壘包邊緣，跨步閃開滑壘路徑並轉傳一壘！',
      '接球後先把球放進口袋再拿出來丟',
      '跑過去觸殺跑者'
    ],
    correctIndex: 1,
    explanation: '從三壘側跑向一壘側傳球時，踩到二壘壘包後往一壘方向順勢跨出（或稍微繞開滑壘線），既不會被滑壘撞到，傳一壘的力量也最順！'
  },
  {
    id: 'SS-5', position: 'SS', title: '二三壘之間夾殺（Rundown）的黃金法則',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'SS', label: '二壘跑者被夾殺在二三壘之間' }, concept: '全力衝刺把跑者「往原本的二壘趕回」，並用 1~2 次傳球完成觸殺',
    question: '投手牽制抓到二壘跑者離壘太遠，你接到球後跑者卡在二三壘之間。身為拿球的游擊手，正確的夾殺方法是？',
    options: [
      '跟三壘手站在原地來回傳球 8 次',
      '高舉持球手，全力追趕把跑者「往二壘方向逼回去」，等跑者轉身全速跑時再穩穩傳給補位隊友（用最少次數傳球觸殺）！',
      '把跑者往三壘方向趕',
      '用球丟向跑者背部'
    ],
    correctIndex: 1,
    explanation: '夾殺一定要「把跑者往回趕（往二壘推）」！就算沒抓到也不能讓他多進一個壘包，而且高舉球讓隊友看清出手時機，只傳 1~2 次球最不會傳丟！'
  },
  {
    id: 'SS-6', position: 'SS', title: '游擊後方淺飛球，與左外野手的優先權',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'SS', label: '游擊後方草皮淺飛球' }, concept: '外野手正面迎球喊聲時，游擊手要禮讓閃開',
    question: '打者打出游擊手後方草皮的淺飛球，你背對外野往後退追球，同時看到左外野手全力往前衝並且大喊「My ball! My ball!」。這時你應該？',
    options: [
      '繼續伸手硬搶',
      '立刻煞車蹲低閃開路線並大喊「你接！」，把球讓給正面朝來球的左外野手穩穩接殺！',
      '大叫叫左外野手退回去',
      '站著擋在左外野手前面'
    ],
    correctIndex: 1,
    explanation: '正面迎球跑的左外野手接球視野最清楚！聽到隊友大喊「My ball!」就立刻禮讓並閃開，兩個人才不會撞在一起漏球！'
  },
  {
    id: 'SS-7', position: 'SS', title: '游擊深處接球長傳一壘的腳步',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊深處強襲滾地球' }, concept: '接穩球後迅速墊步踏向一壘全力平傳（或一彈跳）',
    question: '打者打出穿越三游間深處的滾地球，你往右後方跑過去用反手或正面攔下來了！這時離一壘超遠，應該怎麼傳？',
    options: [
      '停下來隨便輕輕拋過去',
      '用右腳迅速踩穩煞車轉身，把全身力量帶向一壘墊步平直傳出（力氣不夠就傳一彈跳到一壘手面前）！',
      '拋一個超大高拋球',
      '放棄不傳了'
    ],
    correctIndex: 1,
    explanation: '在深遠游擊區傳一壘很考驗臂力，一定要「踩穩煞車＋墊步傳球」！高拋球飛太久打者早就到一壘了，低平球或一彈跳最快！'
  },
  {
    id: 'SS-8', position: 'SS', title: '兩人出局沒人在壘，一二壘滾地球時游擊手要幹嘛？',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘滾地球傳一壘' }, concept: '每一球都要保持移動，二壘有事時隨時補二壘',
    question: '打者打出二壘方向滾地球，二壘手接球傳向一壘。在這顆球打出去的同時，游擊手應該怎麼移動比較好？',
    options: [
      '站在原地吹口哨',
      '往二壘壘包靠近準備補位（萬一打者打出一二壘間漏球或一壘暴傳時能立刻守住二壘）',
      '跑去三壘坐著',
      '跑去左外野'
    ],
    correctIndex: 1,
    explanation: '場上沒有任何一個人可以站著發呆！只要球打向右邊內野，游擊手就往二壘移動補位，萬一發生暴傳漏球就能馬上擋下想衝二壘的打者！'
  },
  {
    id: 'SS-9', position: 'SS', title: '一壘有人、無人出局，打者打出游擊滾地球（6-4-3 雙殺）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊正面滾地球' }, concept: '先傳二壘抓前位跑者啟動 6-4-3 雙殺',
    question: '無人出局一壘有人，打者打出游擊正面滾地球。你穩穩接進手套後，想抓雙殺應該先傳給誰？',
    options: [
      '先傳給已經進二壘壘包的「二壘手」，由他踩壘再轉傳一壘（6-4-3 雙殺）',
      '先傳給一壘手',
      '先傳給三壘手',
      '先傳給捕手'
    ],
    correctIndex: 0,
    explanation: '一壘有人時二壘是強迫封殺，把球穩穩送到進駐二壘的二壘手胸口（距離近時用低手拋或順傳），就能漂亮啟動 6-4-3 雙殺！'
  },
  {
    id: 'SS-10', position: 'SS', title: '接殺一二壘有人、無人出局的游擊小平飛球',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'SS', label: '游擊手接殺平飛球' }, concept: '接殺平飛球後立刻看二壘跑者是否離壘太遠抓雙殺',
    question: '無人出局一二壘有人，你反應超快直接接殺一記游擊平飛球！此時看到二壘跑者已經起跑往三壘跑了幾步回不來，最快完成雙殺的方法是？',
    options: [
      '把球傳給一壘手',
      '自己直接衝過去踩「二壘壘包」（或拋給二壘手踩），抓到回不去的二壘跑者！',
      '把球傳給捕手',
      '坐在地上開心大笑'
    ],
    correctIndex: 1,
    explanation: '離二壘只有幾步的話，自己順勢跑過去踩二壘壘包最快、零傳球風險，直接完成雙殺！'
  },
  {
    id: 'SS-11', position: 'SS', title: '兩人出局一二壘有人，打者打出游擊滾地球',
    outs: 2, bases: { first: true, second: true, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '兩出局一二壘有人，游擊滾地球' }, concept: '看哪裡離得近且穩：距離二壘近可直接踩或傳二壘，距離三壘近也可傳三壘',
    question: '兩人出局一二壘有人，你在靠二壘壘包這邊接到滾地球！因為一二壘都有人，二壘和三壘都是強迫進壘。這時候怎麼抓第 3 個出局數最省力？',
    options: [
      '硬要轉身傳遠遠的一壘',
      '自己直接踩「二壘壘包」（或輕輕拋給二壘手踩二壘），離得超近又完全不會傳偏！',
      '傳回本壘',
      '跑去追一壘跑者'
    ],
    correctIndex: 1,
    explanation: '兩人出局只要抓任何一個出局數就結束了！一二壘有人時二壘是強迫進壘，自己踩一下二壘比長傳一壘安全一百倍！'
  },
  {
    id: 'SS-12', position: 'SS', title: '一壘有人、無人出局短打，游擊手的二壘補位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘有人短打，二壘手補位一壘' }, concept: '一壘有人短打時，二壘手去一壘、游擊手就必須去守二壘',
    question: '無人出局一壘有人，對方擺出短打，二壘手已經衝去一壘補位了。這時游擊手必須立刻衝向哪裡？',
    options: [
      '衝向「二壘壘包」！萬一投手或一壘手決定抓領先跑者就能傳給你，也能防止跑者多繞一壘上三壘！',
      '衝去一壘跟二壘手擠在一起',
      '留在原地發呆',
      '跑去右外野'
    ],
    correctIndex: 0,
    explanation: '一壘有人短打的鐵三角補位：「一壘手衝前、二壘手補一壘、游擊手補二壘」！缺一不可喔！'
  },
  {
    id: 'SS-13', position: 'SS', title: '一壘有人盜二壘，右打者上場時誰補二壘？',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '右打者在打擊區，一壘跑者盜二壘' }, concept: '右打者通常打向左半邊或右打時由二壘手/游擊手事前約定（一般右打者由二壘手補二壘，左打者由游擊手補二壘）',
    question: '右打者在打擊區，一壘有人，在投球前游擊手與二壘手會先比暗號約定誰去補二壘抓盜壘。為什麼右打者上場時常常約定由「二壘手」進二壘？',
    options: [
      '因為右打者比較常把球打向三游（游擊方向），游擊手要留在防區守備；所以若打者真的出棒，二壘手先往二壘跑比較安全！',
      '因為游擊手跑比較慢',
      '因為二壘手離本壘比較近',
      '沒有原因，隨便猜拳'
    ],
    correctIndex: 0,
    explanation: '好棒的觀念！右打者容易拉打向三游方向，左打者容易拉打向一二壘方向。為了不讓打者打出安打時剛好沒人守，平常才會約定「右打者由二壘手補二壘、左打者由游擊手補二壘」（當然看教練戰術也可以調整）！'
  },
  {
    id: 'SS-14', position: 'SS', title: '和二壘手約定好由「游擊手」補二壘抓盜壘時',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一壘跑者盜二壘，游擊手進駐二壘' }, concept: '看到捕手喊「跑了！」立刻全速進二壘，跨步接球壓低手套觸殺',
    question: '這球輪到游擊手進二壘抓盜壘！當捕手大喊「跑了！」並把球傳向二壘時，你進壘包接球的重點是什麼？',
    options: [
      '站在二壘一壘側等跑者來撞',
      '雙腳跨在二壘壘包兩側（不要擋住跑道），先接穩捕手的球，再迅速用雙手把手套壓低放在壘包一壘側前緣等跑者滑進來！',
      '球還沒到就先把手套伸出去亂揮',
      '跑到外野去接'
    ],
    correctIndex: 1,
    explanation: '記住口訣：「先接穩、再觸殺」！太急著觸殺反而會漏接球，只要接穩了，把雙手壓緊的手套放在壘包前緣就能漂亮抓到盜壘！'
  },
  {
    id: 'SS-15', position: 'SS', title: '游擊手接到二壘壘包附近的滾地球（離二壘只有兩步）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '二壘壘包左側兩步的滾地球' }, concept: '自己踩二壘再傳一壘（6-3 雙殺），不要近距離拋給二壘手',
    question: '無人出局一壘有人，打者打出靠近二壘壘包的游擊滾地球！你接球後自己離二壘只有兩步，這時要？',
    options: [
      '自己直接順勢踩二壘壘包，再轉身傳一壘完成 6-3 雙殺！',
      '硬要傳給還在跑過來的二壘手',
      '直接傳一壘不管二壘',
      '停在原地想一下'
    ],
    correctIndex: 0,
    explanation: '自己踩得到二壘壘包時，自己踩最快、少一次拋球失誤，踩完順勢跨向一壘傳過去就完成 6-3 雙殺囉！'
  },
  {
    id: 'SS-16', position: 'SS', title: '游擊滾地球彈跳太快，先用身體擋下',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '強勁不規則彈跳球' }, concept: '球打到身體掉在面前，撿起來依然來得及傳一壘',
    question: '打者打出一記超級強勁的游擊正面球，突然打到紅土彈到你肚子前面沒接進手套。這時候應該？',
    options: [
      '哭著摸肚子不撿球',
      '球既然沒穿到外野去，馬上彎腰把掉在腳邊的球撿起來，用力傳向一壘通常還是來得及抓到打者！',
      '把球踢給二壘手',
      '跑去左外野'
    ],
    correctIndex: 1,
    explanation: '內野守備的精神就是「用盡全力把球擋在內野」！只要球掉在腳邊沒有穿出去，馬上撿起來傳一壘，照樣有機會拿下出局數！'
  },
  {
    id: 'SS-17', position: 'SS', title: '一三壘有人、平手最後一局，一壘跑者盜二壘！',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '雙盜壘，游擊手準備截球回傳本壘' }, concept: '看住三壘跑者動向，一看到他衝本壘就立刻趨前攔球回傳本壘！',
    question: '六局下平手（再失 1 分就輸）、一人出局一三壘有人。一壘跑者盜二壘，捕手短傳或傳向二壘時，三壘跑者趁機衝向本壘！補位的游擊手應該？',
    options: [
      '留在二壘等跑者觸殺完再看本壘',
      '看到三壘跑者起跑衝本壘，立刻往前衝上草皮提前攔截捕手的球，馬上回傳本壘抓三壘跑者！',
      '把球丟給一壘手',
      '跑去三壘'
    ],
    correctIndex: 1,
    explanation: '這就是團隊的「雙盜壘防禦」！三壘這分是決定比賽輸贏的一分，提前攔球回傳本壘阻殺三壘跑者才是第一優先！'
  },
  {
    id: 'SS-18', position: 'SS', title: '當三壘手與游擊手中間（三游間）的慢速滾地球',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '三游間的慢滾地球' }, concept: '三壘手離一壘更近且正面，如果三壘手能搶到先讓三壘手；否則游擊手衝前大喊處理',
    question: '打者打出三游之間的慢滾地球，你跟三壘手都跑過去。因為三壘手接球後往一壘轉身更近、傳球路線比較順，如果三壘手大喊「My ball!」，游擊手應該？',
    options: [
      '撞開三壘手自己接',
      '立刻煞車讓開並大喊「你接！」，讓三壘手穩穩接球傳一壘！',
      '用腳把球踢走',
      '站著不動擋在三壘手面前'
    ],
    correctIndex: 1,
    explanation: '「誰能更順暢地傳向目標誰來接！」三壘手切進來接球比游擊手衝過去後還要轉大彎傳一壘更省時間，聽到三壘手喊聲就大方讓開！'
  },
  {
    id: 'SS-19', position: 'SS', title: '游擊手在「一壘有人、左外野安打」時的轉傳線位置',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打，一壘跑者衝三壘' }, concept: '站在左外野手與三壘的連線上接應轉傳',
    question: '一壘有人，打者打出左外野安打，一壘跑者繞過二壘衝向三壘。游擊手跑出去當轉傳手時，身體要站在哪兩個點的直線上？',
    options: [
      '左外野手與一壘的直線上',
      '「左外野手與三壘（或本壘）的直線上」，高舉雙手讓左外野手把球傳給你，再看情況傳三壘或抓二壘！',
      '投手丘與一壘之間',
      '二壘與右外野之間'
    ],
    correctIndex: 1,
    explanation: '轉傳手一定要站在「外野手」跟「要傳的目標壘包」這兩點連成的直線上，這樣球傳過來才不用轉大彎，接了馬上就能丟！'
  },
  {
    id: 'SS-20', position: 'SS', title: '一二壘有人、無人出局，面對游擊滾地球的選擇',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '一二壘有人，游擊正面滾地球' }, concept: '通常傳二壘啟動 6-4-3 雙殺（或看三壘若二壘手較遠而三壘離超近時也可傳三壘，但 6-4-3 最流暢）',
    question: '無人出局一二壘有人，打者打出游擊正面滾地球。接球後你離二壘很近，二壘手也已經就位準備轉傳一壘，最順的雙殺選擇是？',
    options: [
      '傳向一壘抓一個就好',
      '傳給二壘手踩二壘再轉傳一壘（6-4-3 雙殺）！因為你正面對著二壘手，傳起來最順最快！',
      '傳向本壘',
      '跑去左外野'
    ],
    correctIndex: 1,
    explanation: '「6-4-3 雙殺」是游擊手與二壘手最拿手的配合！正面面對二壘手把球穩穩送過去，馬上就能抓到兩個出局數！'
  },
  {
    id: 'SS-21', position: 'SS', title: '不死三振發生時，游擊手在場上要注意什麼？',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩出局不死三振，捕手撿球傳一壘' }, concept: '大喊提醒捕手傳一壘，並跑去二壘準備補位以防傳丟',
    question: '兩人出局壘上沒人，打者揮棒落空但球彈到捕手前面，打者立刻往一壘跑！這時游擊手除了大喊「傳一壘！」之外，還可以移動去哪裡？',
    options: [
      '先跑回休息區',
      '進到「二壘壘包」站好，萬一捕手傳一壘偏掉漏了，才不會讓打者跑上二壘！',
      '站在原地不動',
      '跑去本壘'
    ],
    correctIndex: 1,
    explanation: '這叫「預防性補位」！萬一捕手傳一壘沒傳好，二壘有人守住就能防止打者趁機多跑一個壘包！'
  },
  {
    id: 'SS-22', position: 'SS', title: '二壘有跑者時，游擊手做「假牽制」逼退跑者',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'none', from: 'SS', to: '2B', label: '二壘跑者離壘太遠' }, concept: '假裝衝進二壘讓跑者不敢離壘太遠，保護投手專心投球',
    question: '二壘有跑者一直往三壘跳很遠想要偷看暗號或盜三壘。游擊手跟二壘手在投手投球前，可以偶爾做什麼動作幫投手？',
    options: [
      '跑過去把跑者推回二壘',
      '突然快步跑進二壘假裝要接牽制球，把二壘跑者嚇回二壘壘包後再退回守備位置！',
      '一直大叫吵投手',
      '不理他'
    ],
    correctIndex: 1,
    explanation: '這招「假補位牽制」超級好用！跑者不知道投手會不會真的傳過來，就會乖乖退回二壘壘包，投手也能安心投球了！'
  },
  {
    id: 'SS-23', position: 'SS', title: '兩人出局三壘有人，接到游擊滾地球',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '6局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '兩出局三壘有人，游擊滾地球' }, concept: '傳一壘刺殺打者就是第 3 個出局數，三壘跑者回來不算分！',
    question: '六局上領先 1 分、兩人出局三壘有人，打者打出游擊正面滾地球，三壘跑者立刻衝本壘。這時候游擊手要傳哪裡？',
    options: [
      '傳本壘觸殺三壘跑者',
      '看準一壘手穩穩傳向「一壘」刺殺打者，抓下第 3 個出局數結束這半局！',
      '傳給三壘手',
      '傳給投手'
    ],
    correctIndex: 1,
    explanation: '兩人出局傳一壘只要踩壘就算第 3 個出局數（強迫出局），三壘跑者踩到本壘也不算分！比傳本壘觸殺安全多囉！'
  },
  {
    id: 'SS-24', position: 'SS', title: '「傳二壘給二壘手」與「距離很近時低手拋球」的差別',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '靠近二壘壘包的游擊滾地球' }, concept: '距離近時用低手輕拋（Underhand flip），距離遠時用肩上正傳',
    question: '一壘有人，你在離二壘壘包只有 3 公尺的地方接到球，二壘手已經踩在二壘上張開雙手。這時候怎麼把球給二壘手最好？',
    options: [
      '用全力像丟火球一樣猛砸過去',
      '用清晰的「低手輕拋（Underhand flip）」，讓球平順飛進二壘手胸口（不要讓球被手套擋住視線），讓他好轉傳一壘！',
      '用滾的滾過去',
      '丟高拋球'
    ],
    correctIndex: 1,
    explanation: '只有兩三步距離如果用力猛丟，隊友很難接也不好轉身傳一壘！用低手輕拋把球托出去送到他胸口，是雙殺最快最穩的秘密！'
  },
  {
    id: 'SS-25', position: 'SS', title: '「跑在線邊」的打者打出一顆游擊高飛球',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'SS', label: '一二壘有人一人出局，游擊高飛球' }, concept: 'Infield Fly（內野高飛必死球）時一定要穩穩接住，就算沒接住打者也出局，但記得不要讓跑者偷跑',
    question: '一人出局一二壘有人，打者打出一顆游擊上空的超高飛球，裁判大喊「Infield Fly（內野高飛必死球）！」。如果風很大不小心沒接到掉在地上，你撿起來應該？',
    options: [
      '發呆不動讓跑者跑',
      '打者已經自動出局了！但若看到原本一二壘跑者離壘偷跑，要趕快拿球去「觸殺」跑者喔（不是強迫進壘了）！',
      '踩二壘就雙殺',
      '丟給裁判'
    ],
    correctIndex: 1,
    explanation: '內野高飛必死球時打者已經出局，所以一二壘跑者失去強迫進壘的義務，如果不小心漏接他們沒跑的話沒事，有跑的話必須「觸殺」喔！當然，大喊「My ball!」穩穩接進手套是最棒的！'
  },
  {
    id: 'SS-26', position: 'SS', title: '接二壘方向強襲球時「一壘有人」的守備站位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'none', from: 'SS', to: '2B', label: '一壘有人時游擊手站位微調' }, concept: '稍微往二壘側移動一兩步並站淺一點點（雙殺站位）',
    question: '一壘有人、無人出局時，游擊手的站位通常會做什麼小調整（Double play depth）？',
    options: [
      '站到三壘壘包旁邊',
      '稍微往二壘方向移動 1~2 步、往前站一點點，這樣接到滾地球傳二壘抓雙殺更快！',
      '站到左外野去',
      '貼在二壘壘包上不動'
    ],
    correctIndex: 1,
    explanation: '往二壘側縮近一兩步並站淺一點，不管是自己接球傳二壘、還是跑進二壘接二壘手的傳球，都能縮短距離讓雙殺更順暢！'
  },
  {
    id: 'SS-27', position: 'SS', title: '「趨前守備（Infield In）」抓本壘超前分',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '六局下平手三壘有人，游擊滾地球' }, concept: '在趨前守備接到滾地球後，三壘跑者起跑就立刻傳本壘！',
    question: '六局下平手（再丟 1 分就再見輸球）、一人出局三壘有人，全內野趨前守備！打者打出游擊正面滾地球，你接球同時三壘跑者起跑衝向本壘。這時要？',
    options: [
      '穩穩傳一壘抓打者',
      '立刻把球傳向本壘觸殺三壘跑者！這分就是勝負關鍵！',
      '傳向二壘',
      '傳向三壘'
    ],
    correctIndex: 1,
    explanation: '趨前守備就是要抓衝本壘的那一分！接球後看都不用看一壘，直接對準本壘捕手胸口傳過去！'
  },
  {
    id: 'SS-28', position: 'SS', title: '趨前守備時三壘跑者「沒有跑」停在三壘！',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '平手三壘有人，跑者停在三壘不動' }, concept: '眼神盯一眼三壘跑者逼退他，再轉身穩穩傳一壘！',
    question: '同樣是六局下平手趨前守備，你接到游擊滾地球，三壘跑者害怕在本壘被觸殺所以停在三壘不敢跑。這時候游擊手應該？',
    options: [
      '慢慢跑過去跟三壘跑者猜拳',
      '盯三壘跑者一秒確定他不動後，立刻轉身穩傳一壘刺殺打者！',
      '硬傳本壘',
      '傳給左外野手'
    ],
    correctIndex: 1,
    explanation: '看到他定住了就趕快傳一壘抓下第 2 個出局數！兩人出局三壘有人就好守很多了！'
  },
  {
    id: 'SS-29', position: 'SS', title: '接殺一壘有人、無人出局的游擊上空平飛球，但「傳一壘抓雙殺」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'SS', label: '一壘有人，游擊手接殺平飛球' }, concept: '接殺平飛球後如果一壘跑者離一壘很遠，立刻傳給一壘手抓雙殺',
    question: '無人出局一壘有人，打者打出一記游擊平飛球，你跳起來直接接殺在手套裡！這時候看見一壘跑者已經衝過二壘一半了回不去了，應該？',
    options: [
      '踩一下二壘壘包',
      '立刻把球傳給守在一壘的一壘手（因為一壘跑者必須回踩一壘！），完成漂亮的雙殺！',
      '把球丟給捕手',
      '站在原地笑'
    ],
    correctIndex: 1,
    explanation: '記住喔：「跑者原本在哪個壘包，飛球接殺後他就要回踩那個壘包！」一壘跑者既然離一壘那麼遠，直接傳一壘就抓到雙殺了（千萬別踩成二壘喔）！'
  },
  {
    id: 'SS-30', position: 'SS', title: '兩人出局三壘有人，暴投漏到本壘後面，二三壘誰衝？',
    outs: 2, bases: { first: true, second: false, third: true }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '暴投漏球，一壘跑者衝二壘' }, concept: '捕手如果不去追三壘，可能會傳二壘抓一壘跑者，游擊手要進二壘等球',
    question: '一三壘有人、投手暴投球彈在捕手旁邊，三壘跑者沒跑，但一壘跑者拔腿衝向二壘！此時沒有事的游擊手應該？',
    options: [
      '留在原地看熱鬧',
      '立刻跑進「二壘壘包」，看捕手要不要傳二壘抓偷跑的一壘跑者！',
      '跑去一壘',
      '跑去外野'
    ],
    correctIndex: 1,
    explanation: '不管有沒有要傳，中線內野手只要看到一壘跑者起跑就要馬上進駐二壘準備接球，隨時保護壘包！'
  },
  {
    id: 'SS-31', position: 'SS', title: '外野長打回傳時，游擊手當轉傳手怎麼知道要「Hold（抓著）」還是「傳」？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打轉傳' }, concept: '聽捕手或三壘手大喊「三壘！」、「本壘！」或「Hold（留著）！」',
    question: '你跑進左外野草皮接左外野手傳來的球，因為背對內野看不到跑者，怎麼知道接到球後要傳哪裡？',
    options: [
      '憑直覺亂丟',
      '專心聽三壘手或捕手大聲喊「三壘！」「本壘！」或是「Hold（抓著不要丟）！」，沒把握抓到就穩穩抓在手裡不讓打者偷跑',
      '看太陽位置決定',
      '丟回給左外野手'
    ],
    correctIndex: 1,
    explanation: '背對內野的轉傳手全靠隊友喊聲當眼睛！如果聽到「Hold！」就代表跑者已經站上壘包了，這時只要把球抓穩跑回內野，不亂傳就不會多掉壘包！'
  },
  {
    id: 'SS-32', position: 'SS', title: '面對「打者打出界外區或三壘後方高飛球」時的提醒',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: '3B', label: '三壘手追界外高飛球' }, concept: '幫忙注意場邊護欄與隊友位置，大喊提醒',
    question: '三壘手往邊線追界外高飛球時，眼睛只看著天上。在旁邊幫忙看的游擊手可以大聲喊什麼幫他？',
    options: [
      '「快跑！快跑！」',
      '大聲喊「還有空間！」或「小心護欄！」，讓三壘手知道離界外牆壁還有多遠才不會撞傷！',
      '「加油喔！」',
      '安靜不要吵他'
    ],
    correctIndex: 1,
    explanation: '隊友在追高飛球時完全看不到地面與護欄，游擊手的提醒就像是隊友的安全雷達，超級貼心又實用！'
  },
  {
    id: 'SS-33', position: 'SS', title: '一壘有人、一二壘方向滾地球被二壘手漏到後方',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '穿越二壘的右外野安打，一壘跑者衝三壘' }, concept: '二壘手去追球或準備轉傳，游擊手迅速站好二壘（防打者上二壘）',
    question: '一壘有人，滾地球穿過二壘防線滾到右外野，一壘跑者繞過二壘衝往三壘。右外野手準備傳球進來，這時游擊手要站在哪裡？',
    options: [
      '跑去一壘',
      '守好「二壘壘包」（二壘手若出去轉傳，游擊手就在二壘接球防打者上二壘）',
      '跑去右外野',
      '站在原地'
    ],
    correctIndex: 1,
    explanation: '一壘跑者衝三壘時，打者也可能會想趁機溜上二壘！守好二壘壘包就能斷掉打者多跑一個壘包的機會！'
  },
  {
    id: 'SS-34', position: 'SS', title: '兩出局二壘有人，右外野安打回傳本壘，游擊手的補位',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打回傳本壘' }, concept: '進駐二壘壘包，萬一捕手喊 Cut 傳二壘就能接球抓打者',
    question: '兩人出局二壘有人，打者打出右外野安打，一壘手去當本壘轉傳手。這時游擊手進駐二壘壘包有什麼重要作用？',
    options: [
      '沒有作用，純粹站在那裡',
      '如果本壘已經抓不到二壘跑者，捕手喊「Cut 傳二壘！」時，你就能立刻在二壘接球觸殺趁傳跑二壘的打者！',
      '幫忙接右外野手漏掉的球',
      '跟跑者握手'
    ],
    correctIndex: 1,
    explanation: '打者常常會趁著外野手把球傳向本壘的時候偷跑去二壘！游擊手進二壘站好，就能跟轉傳的一壘手配合抓下這個出局數！'
  },
  {
    id: 'SS-35', position: 'SS', title: '兩人出局沒人在壘，二壘有什麼時候會需要游擊手跟二壘手溝通？',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '二壘壘包正後方的中間方向滾地球' }, concept: '「中線球」誰接得順手誰接，大喊「My ball!」避免撞在一起',
    question: '打者打出一顆正好穿過投手丘正上方、往二壘壘包飛過去的滾地球！你跟二壘手同時往二壘中間跑過去，應該怎麼避免兩個人撞在一起？',
    options: [
      '誰也不喊聲拼命衝過去',
      '先看清楚並大聲喊「My ball!」，另一位沒接球的人立刻煞車讓開並幫忙進二壘或一壘方向補位！',
      '兩個人一起跳起來',
      '全部停下來不接'
    ],
    correctIndex: 1,
    explanation: '投手丘正後方（二壘壘包附近）的中線球最需要喊聲！通常往「左邊跑接球」或正面比較順的人喊「My ball!」，另一人立刻煞車避開！'
  },
  {
    id: 'SS-36', position: 'SS', title: '如果一壘手接球漏掉，球滾向右外野界外區，游擊手呢？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: '3B', to: '1B', label: '三壘傳一壘暴傳往界外' }, concept: '球打向右線界外時，游擊手或二壘手其中一人進駐二壘，另一人可幫忙在內野接應',
    question: '三壘滾地球傳一壘不小心偏掉滾進右外野界外區，打者跑過一壘想往二壘衝！此時如果二壘手稍微往一壘側移動了，游擊手要趕快？',
    options: [
      '衝進「二壘壘包」張開雙手準備接右外野手或捕手的傳球！',
      '跑去三壘坐下',
      '跑去左外野',
      '站在原地看'
    ],
    correctIndex: 0,
    explanation: '只要有一個補二壘、一個看一壘或接應，暴傳球撿起來立刻傳給二壘壘包上的游擊手，就能把貪心的打者擋在一壘或觸殺在二壘前！'
  },
  {
    id: 'SS-37', position: 'SS', title: '游擊手接二壘壘包「左邊」的滾地球時（遠離一壘側）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '5局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '二壘壘包左側的滾地球' }, concept: '跑過球後面繞進來接，還是直接橫向追接？盡可能「正面繞進來」面對一壘傳球最準',
    question: '打者打出球速沒有太快的游擊滾地球，游擊手在準備接這顆球時，為什麼教練常說「從右邊繞一點弧線迎球（Round the ball）」？',
    options: [
      '為了多跑兩步消耗體力',
      '因為繞一點弧線正面迎球接進手套後，你的雙腳與身體已經順勢面向一壘了，傳一壘超順又超準！',
      '為了躲開壘包',
      '因為看起來比較酷'
    ],
    correctIndex: 1,
    explanation: '這叫「Round the ball（繞球迎前）」！不要直接垂直衝過去結果接完還要大轉身，稍微畫一個小弧線接球，身體直接面向一壘，傳球瞬間變快又穩！'
  },
  {
    id: 'SS-38', position: 'SS', title: '一三壘有人、一人出局，左外野飛球被接殺（高飛犧牲打）',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野飛球，三壘跑者跑本壘、一壘跑者可能跑二壘' }, concept: '左外野手傳本壘（若傳不回或經游擊/三壘轉傳），要隨時看住一壘跑者有沒有偷跑二壘',
    question: '一人出局一三壘有人，左外野手接殺高飛球並長傳本壘抓衝本壘的三壘跑者。這時一壘跑者也趁機想跑二壘，在內野的游擊手或二壘手要？',
    options: [
      '都去本壘看戲',
      '一定要有人守在「二壘壘包」，看本壘捕手接球後有沒有機會傳二壘抓一壘跑者！',
      '跑去一壘',
      '坐在紅土上'
    ],
    correctIndex: 1,
    explanation: '「高飛犧牲打」時如果本壘來不及觸殺三壘跑者，捕手就會立刻抬頭看二壘！只要游擊手或二壘手進好二壘壘包，常能順手抓下想偷上二壘的一壘跑者！'
  },
  {
    id: 'SS-39', position: 'SS', title: '遇到左打者推打（或右打者拉打）時的站位調整',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'none', from: 'SS', to: 'SS', label: '面對強打右打者' }, concept: '面對強打右打者，游擊手可往三壘方向移動 1~2 步並站深一點',
    question: '對手輪到力氣很大的「右打者」，而且這球沒人在壘。通常游擊手的站位可以怎麼微調？',
    options: [
      '站到一壘壘包旁邊',
      '往三壘方向移動 1~2 步、稍微站深一點（守住三游之間的安打洞），這樣反應時間也比較多！',
      '站到二壘壘包前面',
      '站到投手丘上'
    ],
    correctIndex: 1,
    explanation: '右打者最常拉打往三游方向！微調往三壘側一兩步並站深一點，能幫球隊攔下超多顆穿出內野的安打喔！'
  },
  {
    id: 'SS-40', position: 'SS', title: '在二壘壘包上收到投手牽制二壘的暗號',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '2B', label: '投手轉身牽制二壘' }, concept: '確認時間點跑進二壘接球，若沒接到（漏掉）後面有中外野手補位',
    question: '二壘有人，你跟投手比好暗號要「牽制二壘」！當你衝進二壘準備接球觸殺跑者時，萬一投手的牽制球投得太偏接不到（漏到後方草皮），後方誰會幫忙補位？',
    options: [
      '左外野手',
      '「中外野手」！只要往二壘牽制或傳二壘，中外野手都會往二壘後方直線跑來補位！',
      '捕手',
      '一壘手'
    ],
    correctIndex: 1,
    explanation: '當然我們要盡全力把牽制球接穩或用身體擋在二壘！但萬一真的漏到後面，不用驚慌，因為中外野手已經在後面幫你擋住了！'
  },
  {
    id: 'SS-41', position: 'SS', title: '一二壘有人，打者打出一壘側高飛球被一壘手接殺',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘高飛球接殺，二壘跑者沒跑' }, concept: '接殺後還是要進二壘注意跑者回踩，不隨便放空',
    question: '一人出局一二壘有人，打者打出一壘界外高飛球被一壘手接殺了。這時候守在二壘附近的游擊手應該？',
    options: [
      '跑回二壘壘包看住二壘跑者，確認他有沒有踩好二壘沒有偷跑去三壘！',
      '直接走去一壘聊天',
      '坐在地上',
      '把帽子脫掉'
    ],
    correctIndex: 0,
    explanation: '一壘手往界外接球時距離二三壘很遠，二壘跑者有時候會趁機 Tag up 偷衝三壘！所以游擊手與三壘手都要緊盯二壘跑者！'
  },
  {
    id: 'SS-42', position: 'SS', title: '游擊手反手接球（Backhand）後，身體慣性往左外野飛怎麼傳一壘？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '三游深處強襲球，游擊手反手攔下' }, concept: '右腳用力踩煞車（或跳投 Jump throw），若真的抓不到不勉強傳暴傳',
    question: '打者打出一記三游間超遠的球，你全力衝過去反手接到了，但人已經快跑到左外野草皮且身體歪掉，而打者快踩到一壘了！這時應該？',
    options: [
      '用右腳踩穩看看能不能傳（來得及就傳）；如果發現打者已經到一壘了「絕對來不及」，就把球穩穩拿好不要亂丟以免暴傳！',
      '背對一壘用左手隨便亂拋出去',
      '往地面摔球',
      '閉眼甩過去'
    ],
    correctIndex: 0,
    explanation: '這叫「聰明判斷」！把安打球攔下來不讓球滾到外野變二壘安打已經是大功一件了！確定來不及抓打者時，千萬不要亂丟暴傳讓他多上一壘！'
  },
  {
    id: 'SS-43', position: 'SS', title: '游擊手接球後，自己離三壘和二壘都很遠但「二壘有人、打者跑很快」',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '二壘有人，游擊正面滾地球' }, concept: '先看一眼二壘跑者（眼神逼退他），再傳一壘拿一個出局數',
    question: '無人出局二壘有人，你接到游擊正面滾地球，二壘跑者站在你面前猶豫要不要跑去三壘！這時游擊手最標準的動作是？',
    options: [
      '直接跑去追二壘跑者不管打者',
      '用眼神狠狠看二壘跑者一下（逼他不敢跑三壘或退回二壘），同時穩穩墊步傳一壘刺殺打者！',
      '站在原地一直看二壘跑者不傳球',
      '傳給捕手'
    ],
    correctIndex: 1,
    explanation: '「看一眼跑者（Look the runner back）再傳一壘」是游擊手超帥的進階技巧！二壘跑者被你盯住不敢亂動，你就順手在一壘抓下出局數了！'
  },
  {
    id: 'SS-44', position: 'SS', title: '兩人出局二壘有人，游擊滾地球，二壘跑者衝三壘',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '兩出局二壘有人，游擊滾地球' }, concept: '傳一壘刺殺打者是強迫出局（最簡單），不要冒險觸殺跑者',
    question: '兩人出局二壘有人，你接到游擊滾地球，二壘跑者從你前面跑過去想上三壘。這時候你應該？',
    options: [
      '跑過去追著二壘跑者觸殺（萬一他閃開或逃回二壘就麻煩了）',
      '穩穩傳向一壘刺殺打者，抓下第 3 個出局數直接結束這半局！',
      '傳給捕手',
      '站在原地'
    ],
    correctIndex: 1,
    explanation: '永遠選「強迫出局（踩壘就出局）」！傳一壘只要一壘手踩好壘包就結束半局了，千萬不要自己跑去跟跑者賽跑喔！'
  },
  {
    id: 'SS-45', position: 'SS', title: '游擊手在中線跟「投手」接高飛球',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'P', label: '投手丘後方內野高飛球' }, concept: '游擊手正面跑向內野視野比投手更好，大喊「My ball!」接下',
    question: '打者打出一顆飛得高高的內野沖天砲，落點就在投手丘後面一點點。這時候游擊手跟投手誰接比較穩？',
    options: [
      '讓投手自己接',
      '「游擊手」或二壘手大喊「My ball!」往前衝接殺！因為內野手正面迎球視野最好、接球也最穩！',
      '讓捕手跑過投手丘來接',
      '大家都不接'
    ],
    correctIndex: 1,
    explanation: '投手背對本壘還要繞過投手丘的高土坡容易跌倒；游擊手從平地正面衝過來接球又穩又安全！記得大喊「My ball!」讓投手閃開！'
  },
  {
    id: 'SS-46', position: 'SS', title: '當打者打出一二壘之間的滾地球，游擊手該怎麼動？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '一二壘間滾地球，二壘手去接' }, concept: '立刻衝進二壘壘包準備接二壘手的傳球啟動 4-6-3 雙殺',
    question: '無人出局一壘有人，打者打出一二壘之間的滾地球，二壘手往一壘側跑去接球了！這時游擊手要以最快速度跑去哪裡？',
    options: [
      '跑去一壘',
      '立刻全力衝進「二壘壘包」，對著二壘手高舉雙手給目標，接球完成 4-6-3 雙殺！',
      '站在原地等二壘手',
      '跑去三壘'
    ],
    correctIndex: 1,
    explanation: '這就是雙殺的默契！只要看到球打向右半邊、一壘有跑者，游擊手二話不說就是立刻衝向二壘準備接球！'
  },
  {
    id: 'SS-47', position: 'SS', title: '雙殺過程中「一壘跑者滑進二壘」如何避免受傷？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '滑壘跑者衝向二壘' }, concept: '踩壘後迅速跳開或跨出滑壘路徑，絕對不要把腳死死卡在壘包上',
    question: '一壘跑者正全速滑向二壘想要破壞雙殺！你進二壘接球踩壘時，怎樣保護自己的腳踝不會被撞到或踢到？',
    options: [
      '把腳死死踩在壘包正上方等他滑過來',
      '接球踩到壘包邊緣的瞬間就立刻跨步跳開（或順勢跨到壘包後方／內側），把壘包讓給他滑！',
      '蹲下來用膝蓋擋住壘包',
      '背對跑者坐下'
    ],
    correctIndex: 1,
    explanation: '「踩完就閃開」是保護自己不受傷的秘訣！輕點一下壘包確認出局後，馬上把腳收起來跨步傳一壘，這樣就完全不會被撞到！'
  },
  {
    id: 'SS-48', position: 'SS', title: '兩好球後、打者揮棒打出「游擊高彈跳球」且一壘有人',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・領先 2 分',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '一壘有人，游擊高彈跳球' }, concept: '高彈跳球花的時間比較久，先看二壘來不來得及抓跑者',
    question: '一壘有人，打者打出游擊高彈跳球，球在空中彈得很高花了好多時間才進你手套，一壘跑者這時已經快踩到二壘了！你接球後應該？',
    options: [
      '還是硬傳二壘',
      '看清楚二壘跑者已經到了，立刻穩穩傳向「一壘」抓打者，一定抓到一個出局數！',
      '把球丟給投手',
      '原地不動'
    ],
    correctIndex: 1,
    explanation: '高彈跳球讓跑者多跑了好幾步，這時候不要勉強傳二壘！穩穩傳一壘把打者抓下來，守備一樣很成功！'
  },
  {
    id: 'SS-49', position: 'SS', title: '漏接滾地球後一壘跑者還在跑，游擊手怎麼辦？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊滾地球彈到手套邊掉下來' }, concept: '馬上撿球看清楚打者，來不及就拿好球防他偷跑二壘',
    question: '你不小心沒接穩一顆游擊滾地球，球掉在旁邊草皮上，等你撿起來時看到打者已經快踩到一壘了。這時你應該？',
    options: [
      '氣得用力猛丟一壘看會不會暴傳',
      '確定一定來不及刺殺了，就穩穩拿著球並看著一壘，防止打者繞過一壘想偷跑二壘！',
      '把球踢到外野',
      '走回休息區'
    ],
    correctIndex: 1,
    explanation: '抓不到的人不要硬丟！已經來不及了一壘硬丟出去反而容易暴傳送他上二壘；拿穩球不讓他跑二壘，我們再抓下一棒就好！'
  },
  {
    id: 'SS-50', position: 'SS', title: '游擊手在社區棒球隊的角色魅力',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後總結',
    ball: { type: 'none', from: 'SS', to: 'SS', label: '內野指揮中心游擊手' }, concept: '防守範圍最大、常常喊聲串聯內外野的靈魂人物',
    question: '為什麼很多小朋友都夢想當「游擊手」？游擊手在球場上最厲害的守備價值是什麼？',
    options: [
      '因為游擊手都不用補位',
      '因為游擊手防守範圍很大、常接強襲球與雙殺，還負責三壘補位、二壘補位和左外野轉傳，是整個內野的靈魂人物！',
      '因為游擊手離本壘最近',
      '因為游擊手不用傳球'
    ],
    correctIndex: 1,
    explanation: '游擊手就像是內野的超級隊長！只要肯跑動、大聲喊聲溝通並把雙手接球基本功做好，就能幫助全隊守住無數分！'
  }
);
