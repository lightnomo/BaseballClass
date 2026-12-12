QUESTIONS.push(
  {
    id: 'LF-1', position: 'LF', title: '內野傳三壘或牽制三壘時的補位',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '1局上・平手',
    ball: { type: 'throw', from: 'C', to: '3B', label: '捕手長傳三壘抓離壘跑者' }, concept: '左外野手永遠要補位三壘後方',
    question: '二壘有人，打者沒揮棒，捕手突然起身長傳三壘抓離壘的二壘跑者！這時候站在左外野的你應該立刻做什麼？',
    options: [
      '站在原地拍手加油',
      '全力往「三壘後方直線」跑過去補位，萬一球傳偏漏掉就能立刻擋下來！',
      '往左外野全壘打牆退後',
      '跑去二壘壘包'
    ],
    correctIndex: 1,
    explanation: '外野手每一球都要動起來！左外野手最重要的例行補位就是「三壘後方」— 不管是內野傳三壘、捕手傳三壘還是牽制三壘，都要第一時間衝過去當後盾！'
  },
  {
    id: 'LF-2', position: 'LF', title: '一壘有人左外野安打的傳球目標',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野一壘安打落地' }, concept: '傳向三壘方向（經游擊或三壘手轉傳線），阻止跑者上三壘',
    question: '無人出局一壘有人，打者打出左外野平飛安打落地，一壘跑者繞過二壘衝向三壘！你撿起球後應該往哪裡傳？',
    options: [
      '高高拋給投手',
      '用力低平球傳向「三壘方向轉傳線」（對準站出來接應的游擊手或三壘），阻止一壘跑者上三壘！',
      '慢慢拿著球走進內野',
      '傳向一壘'
    ],
    correctIndex: 1,
    explanation: '一壘有人打出左外野安打時，傳球目標是「三壘」！傳出一記低平的球給轉傳手或三壘手，就算抓不到也能把打者擋在一壘！'
  },
  {
    id: 'LF-3', position: 'LF', title: '左中外野交界飛球的禮讓與補位',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '左中外野之間的飛球' }, concept: '中外野手喊「My ball!」時禮讓，並繞到中外野手後方補位',
    question: '打者打出左外野和中外野之間的高飛球，你跟中外野手同時跑過去追。當你聽到中外野手大喊「My ball! My ball!」時，你該？',
    options: [
      '繼續硬跳起來搶接',
      '大喊「你接！（Yours!）」立刻煞車讓開，並跑到中外野手「後方約 3~4 步」補位保護！',
      '停在原地不動',
      '跑回三壘'
    ],
    correctIndex: 1,
    explanation: '中外野手是外野小隊長，有優先接球權！禮讓給他接的同時，一定要跑到他「後方」補位，萬一球不小心從他手套彈出來，你就能立刻撿起來！'
  },
  {
    id: 'LF-4', position: 'LF', title: '六局下領先 1 分時，平飛球在身前落地（不可冒險飛撲）',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '6局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野手前方快速下墜的平飛球' }, concept: '把安打擋在身前，不讓追平分從一壘直奔本壘',
    question: '六局下只領先 1 分、兩人出局一壘有人！打者打出一記快速下墜的平飛球眼看就要在你手套前面落地，這時最聰明的處理方式是？',
    options: [
      '賭一把飛撲出去，沒接到就滾到牆邊算了',
      '確定接不到就不要飛撲！單膝跪地或穩穩把球「擋在身體前面」，只讓他一壘安打，千萬不能漏到牆邊送追平分！',
      '轉身往後跑',
      '跳起來躲開'
    ],
    correctIndex: 1,
    explanation: '太棒的守備智慧！兩人出局一壘有人只領先 1 分時，飛撲沒接到就會讓球滾到全壘打牆邊，一壘跑者直接跑回本壘追平了！把球擋在前面最安全！'
  },
  {
    id: 'LF-5', position: 'LF', title: '兩人出局二壘有人，左外野淺安打全力回傳本壘',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野淺安打，二壘跑者衝本壘' }, concept: '助跑接球墊步（Crow hop）一彈跳直傳本壘',
    question: '兩人出局二壘有人，打者打出左外野淺安打，二壘跑者全力衝向本壘。你衝上來撿起球後應該怎麼傳回本壘？',
    options: [
      '拋一個高高的彩虹球',
      '迎前撿球同時墊步發力（Crow hop），對準三壘轉傳線用力傳出一記「一彈跳進捕手手套」的低平直球！',
      '傳給二壘手',
      '慢慢跑回內野'
    ],
    correctIndex: 1,
    explanation: '兩人出局只要在本壘抓到跑者就結束半局了！助跑墊步傳出一記一彈跳的低平球，飛行速度最快、方向也最準，捕手最好接球觸殺！'
  },
  {
    id: 'LF-6', position: 'LF', title: '游擊後方淺飛球，外野手的喊聲優先權',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'SS', label: '游擊手後方草皮小飛球' }, concept: '正面迎球的外野手對背對球的內野手擁有優先權',
    question: '打者打出游擊手後方的小高飛球，游擊手背對你往後退追，而你從左外野正面衝過來接得到！這時你應該？',
    options: [
      '安靜跑過來等游擊手接',
      '大聲連續喊「My ball! My ball!」請游擊手讓開，由正面看球的你穩穩接殺！',
      '停在草皮上拍手',
      '推開游擊手'
    ],
    correctIndex: 1,
    explanation: '記住黃金原則：「往前跑的人比往後退的人好接十倍！」只要判斷你衝過來接得到，一定要大聲喊「My ball!」讓游擊手閃開！'
  },
  {
    id: 'LF-7', position: 'LF', title: '外野手接球前的「預備姿勢（Ready Position）」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '投手投球瞬間' }, concept: '每一球投出時都要微蹲墊步（Split step），不能站著發呆',
    question: '投手準備投球時，左外野手站在外野草皮上應該做什麼動作，才不會球打過來時反應慢半拍？',
    options: [
      '雙手插腰看天空的雲',
      '當投手出手時，雙腳輕微跳一下落低重心（Split step），眼睛盯著本壘打者準備第一時間啟動！',
      '蹲在草地上拔草',
      '背對本壘'
    ],
    correctIndex: 1,
    explanation: '外野離本壘很遠，但高手外野手在打者揮棒前就已經「微蹲啟動」了！養成這個好習慣，你的守備範圍會立刻變大一倍！'
  },
  {
    id: 'LF-8', position: 'LF', title: '高飛球飛過頭頂時的轉身跑法（Drop step）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '飛越左外野手頭頂的深遠飛球' }, concept: '先判斷左邊或右邊，轉身（Drop step）全速衝刺，絕對不能倒退著跑',
    question: '打者打出一記飛得又高又遠、快飛過你頭頂的左外野飛球！這時候要怎麼跑去追才不會跌倒又跑得最快？',
    options: [
      '一直「倒退嚕」往後跑',
      '看清楚球飛在左邊還是右邊，立刻「轉身側跑或衝刺（Drop step）」跑到落點下方再轉頭接球，絕對不能倒退跑！',
      '閉著眼睛跑',
      '站在原地等球落地'
    ],
    correctIndex: 1,
    explanation: '倒退跑不僅跑得很慢，還很容易自己絆倒摔跤！先轉身全速衝向後方落點，邊跑邊用餘光看球，跑到位置再雙手接球就對了！'
  },
  {
    id: 'LF-9', position: 'LF', title: '二壘有人，右外野滾地球時左外野手的移動（三壘補位）',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打，二壘跑者衝三壘（或本壘）' }, concept: '球在右外野時，左外野手一樣要往三壘方向內縮幫忙補位！',
    question: '二壘有人，打者打出右外野安打，一壘或二壘跑者可能衝向三壘。球在右外野，離左外野好遠，這時左外野手需要動嗎？',
    options: [
      '不用動，在左外野休息就好',
      '要動！往「三壘後方」移動幾步，萬一右外野手長傳三壘傳偏了，就能在後面幫忙擋下來！',
      '跑去一壘',
      '跑去右外野'
    ],
    correctIndex: 1,
    explanation: '左外野手就是三壘的守護天使！就算球打到右外野，只要有跑者往三壘跑，左外野手就要默默移動到三壘後方準備補位！'
  },
  {
    id: 'LF-10', position: 'LF', title: '左外野一壘安打時，用什麼姿勢擋住滾地球最穩？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '穿越三游滾向左外野的安打球' }, concept: '沒人在壘時先求穩，用單膝跪地擋球（Single-knee block）防漏球',
    question: '壘上沒人，打者打出穿越三游防線滾向左外野的滾地球。左外野手衝過來接這顆一壘安打時，怎樣最不會漏到後面變成二壘安打？',
    options: [
      '用單手彎腰邊跑邊撈',
      '跑到球前面後，用「單膝跪地擋球（右膝蓋跪地擋住後方空隙、雙手在前面接）」把球穩穩擋在面前！',
      '用腳把球踩住',
      '站在原地等球撞鞋子'
    ],
    correctIndex: 1,
    explanation: '外野草皮常常不平會有彈跳！壘上沒人時用「單膝跪地擋球」，身體就像一堵牆，球絕不會從胯下穿過去變二壘安打！'
  },
  {
    id: 'LF-11', position: 'LF', title: '接殺一壘有人、無人出局的左外野飛球後，要傳一壘還是二壘？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '一壘有人，左外野高飛球被接殺' }, concept: '接殺後迅速回傳「二壘（或轉傳游擊手）」，不要讓一壘跑者免費跑上二壘；若一壘跑者跑太遠回不去，聽內野手喊「一壘！」',
    question: '無人出局一壘有人，你穩穩接殺左外野高飛球。如果一壘跑者沒起跑乖乖踩在一壘，你應該把球傳給誰最快？',
    options: [
      '直接用力丟進休息區',
      '穩穩傳給在「二壘（或游擊手轉傳點）」的內野手，壓制一壘跑者不讓他起跑，再快速交回投手',
      '跑進內野自己交給投手',
      '傳給本壘捕手'
    ],
    correctIndex: 1,
    explanation: '接殺後一定要「快速、平穩」把球傳給內野（二壘方向），千萬不要慢吞吞走或隨便吊高球，否則跑者會趁你沒注意就偷偷跑上二壘喔！'
  },
  {
    id: 'LF-12', position: 'LF', title: '左外野深遠二壘安打（球滾到全壘打牆邊），要傳給誰？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深遠二壘安打滾到牆邊' }, concept: '傳給出來接應的「游擊手（Relay man）」',
    question: '打者打出左外野深遠長打，球一路滾到全壘打牆邊！你追到牆邊撿起球準備往內野傳時，誰會跑出來外野草皮舉高雙手等你傳球？',
    options: [
      '一壘手',
      '「游擊手」（Relay man），你只要把球穩穩傳到游擊手的胸口高度，就交給他轉傳了！',
      '捕手',
      '右外野手'
    ],
    correctIndex: 1,
    explanation: '太棒的默契！左外野長打的轉傳手永遠是「游擊手」！撿到球不用自己硬從牆邊丟去二三壘，對準高舉雙手的游擊手胸口用力平傳過去最快最準！'
  },
  {
    id: 'LF-13', position: 'LF', title: '太陽球刺眼看不見飛球時',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '飛進陽光裡的左外野高飛球' }, concept: '立刻大喊「看不到了！（Lost it!）」讓中外野手或游擊手協助',
    question: '下午四點的太陽剛好在正前方，高飛球飛進太陽光裡你完全看不到了！這時候應該？',
    options: [
      '閉著眼睛站著假裝看得到',
      '立刻大喊「看不到了！（Lost it!）」並舉手保護臉部，讓旁邊看得到的中外野手或游擊手趕快衝過來救球！',
      '跑回休息室',
      '蹲在地上哭'
    ],
    correctIndex: 1,
    explanation: '這不是你的錯，太陽真的會讓人看不到球！大喊「看不到了！」讓不同角度的隊友補救，同時用手套護住頭臉最安全！'
  },
  {
    id: 'LF-14', position: 'LF', title: '兩人出局滿壘的深遠飛球（專注接殺就好）',
    outs: 2, bases: { first: true, second: true, third: true }, inningContext: '6局上・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '兩出局滿壘，左外野深遠飛球' }, concept: '兩人出局時只要接殺就結束該局，不用擔心跑者起跑',
    question: '兩人出局、滿壘，打者打出左外野深遠高飛球！你全力往後追這顆球時，心裡需要一邊想著「接完要傳本壘還是三壘」嗎？',
    options: [
      '要一直想著傳本壘',
      '完全不用！已經兩人出局了，只要把球「穩穩接進手套」就立刻抓下第 3 個出局數結束這半局，所有跑者都不算分！',
      '要先看三壘跑者',
      '先傳一壘'
    ],
    correctIndex: 1,
    explanation: '記住這個讓你更專心的秘訣：兩人出局時，只要接殺飛球比賽這局就結束了！放下所有壓力，全神貫注把球接進手套就對了！'
  },
  {
    id: 'LF-15', position: 'LF', title: '左外野線邊滾地球（界內界外判斷與追球）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '穿過三壘壘包沿著邊線滾去的球' }, concept: '球只要「滾過三壘壘包時在界內」就算界內球，之後就算滾出界外也是活球！',
    question: '打者打出一記穿過三壘壘包上方（在界內經過壘包）然後滾到左外野邊線界外區的球，裁判大喊「Fair（界內）！」並伸手指進場內。這時候左外野手應該？',
    options: [
      '以為球滾出白線外面就是界外球，站著不動',
      '全速衝過去撿球並傳給游擊手！因為球經過三壘壘包時是在界內，所以這是一顆「界內活球」！',
      '幫裁判喊界外球',
      '走回位置'
    ],
    correctIndex: 1,
    explanation: '這規則超重要！只要球「通過三壘（或一壘）壘包時是界內」，之後就算滾到邊線外一樣是「界內安打（活球）」！要立刻全力追球傳進來！'
  },
  {
    id: 'LF-16', position: 'LF', title: '一壘有人、無人出局，左外野飛球被接殺但「一壘跑者離太遠」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野平飛球被接殺，一壘跑者已過二壘' }, concept: '聽到內野手大喊「一壘！一壘！」時，快速傳向二壘轉傳或直傳一壘',
    question: '無人出局一壘有人，你接殺一顆左外野平飛球！這時你聽見內野手瘋狂大喊「一壘！一壘！」，原來一壘跑者已經跑到二壘快回不去了。這時應該？',
    options: [
      '把球傳向三壘',
      '趕快把球用力傳給已經在二壘接應的內野手（或直接傳一壘手，看距離），幫隊友抓下這個免費的雙殺！',
      '站在原地等跑者慢慢跑回去',
      '把球丟給捕手'
    ],
    correctIndex: 1,
    explanation: '外野手接球後抬頭看一眼內野、聽內野手喊聲，經常能抓到以為安打而跑太遠的跑者完成雙殺！'
  },
  {
    id: 'LF-17', position: 'LF', title: '二壘有人一人出局，左外野飛球被接殺（Tag up 阻殺）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野飛球，二壘跑者踩壘準備衝三壘' }, concept: '先繞到球後方「往前迎球接殺」，利用衝刺動量長傳三壘',
    question: '一人出局二壘有人，打者打出左外野高飛球，二壘跑者已經踩在二壘準備接殺後衝三壘！你追到落點時，用哪種方式接球最有利於接著傳三壘？',
    options: [
      '背對三壘接球再轉圈圈',
      '盡量先多跑兩步到球後方，改成「面向三壘往前迎球接殺」，接球同時墊步就把球直傳三壘！',
      '坐著接球',
      '單手跳接往後倒'
    ],
    correctIndex: 1,
    explanation: '「面向目標往前迎球接殺（Behind the ball）」是外野手的神技！接球同時身體已經在往前衝了，直接墊步傳出超強長傳球，常能把跑者觸殺在三壘前！'
  },
  {
    id: 'LF-18', position: 'LF', title: '三壘有人、一人出局，左外野手接殺高飛球後',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野高飛犧牲打' }, concept: '就算覺得可能抓不到三壘跑者，也要全力把球快速回傳本壘（經三壘或游擊轉傳）',
    question: '一人出局三壘有人，打者打出左外野中距離高飛球。你接殺後，三壘跑者立刻起跑衝本壘！不管有沒有機會抓到他，這時候都要？',
    options: [
      '直接傳給二壘手放棄本壘',
      '立刻墊步全力把球傳向本壘方向（對準三壘手/轉傳線）！說不定能直接在本壘阻殺，或者讓跑者滑壘失誤！',
      '站在原地拍手',
      '傳給一壘手'
    ],
    correctIndex: 1,
    explanation: '在國小棒球裡，很多小朋友跑壘速度沒那麼快，或者起跑慢了一秒！只要外野手積極迎球墊步回傳本壘，常常能漂亮在本壘前觸殺跑者喔！'
  },
  {
    id: 'LF-19', position: 'LF', title: '左外野手和牆壁（全壘打牆）的距離安全感',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '接近左外野圍牆的深遠飛球' }, concept: '賽前先摸一下牆壁感受警戒區（紅土），快到牆時要伸手摸牆保護自己',
    question: '打者打出超深遠左外野飛球一直往牆壁飛！追球時怎麼做才不會一頭撞上全壘打牆受傷？',
    options: [
      '完全不看路閉眼衝到底',
      '注意腳下是不是踩到「警戒區紅土（或聽中外野手大喊提醒牆壁距離）」，快靠近時先伸手輕觸牆壁確認位置再接球！',
      '用頭先頂牆壁',
      '直接跳過牆壁'
    ],
    correctIndex: 1,
    explanation: '安全永遠排第一！賽前練習時先看清楚外野有沒有水溝蓋、護欄或警戒區紅土，追球時多聽中外野手喊「小心牆！」，就能安全又帥氣地接球！'
  },
  {
    id: 'LF-20', position: 'LF', title: '當打者打出一二壘方向滾地球（左外野手沒球接時）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘滾地球傳一壘' }, concept: '球沒打來左邊也要移動幾步往內野/三壘方向警戒，絕不站著不動',
    question: '打者打出二壘方向滾地球，球完全在場地右半邊。這時候左外野手站在左外野可以？',
    options: [
      '坐在草地上綁鞋帶',
      '往「三壘與內野方向」移動幾步保持警覺，看著一壘有沒有暴傳（雖然一壘是右外野手補位，但左外野手永遠要顧好三壘後方）！',
      '跟觀眾席揮手聊天',
      '閉目養神'
    ],
    correctIndex: 1,
    explanation: '外野手最怕站著發呆變木頭人！只要每球打出去都往自己負責的「三壘方向」移動幾步，你的專注度就永遠在線上！'
  },
  {
    id: 'LF-21', position: 'LF', title: '「傳二壘」抓趁傳搶攻二壘的打者（左外野安打）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '左外野安打，打者繞過一壘想衝二壘' }, concept: '看到打者拐向二壘，快速低平球傳二壘（對準游擊/二壘手胸口）',
    question: '壘上沒人，打者打出左外野一壘安打。你跑過去撿球的時候，看到打者踩完一壘還不停下來、一直加速衝向二壘！你撿到球後應該？',
    options: [
      '傳給一壘手',
      '立刻墊步把球用力低平傳向「二壘壘包」！把這個想搶二壘的打者觸殺在二壘前！',
      '傳向本壘',
      '傳給三壘手'
    ],
    correctIndex: 1,
    explanation: '只要打者貪心繞過一壘想挑戰二壘，左外野手快速低平球傳進二壘，就能讓原本的安打變成出局數！'
  },
  {
    id: 'LF-22', position: 'LF', title: '左外野手與三壘手之間的「小高飛球」',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: '3B', label: '三壘線邊後方草皮小飛球' }, concept: '正面衝前接球視野好，大喊「My ball!」主動接下',
    question: '打者打出三壘線邊後方草皮的小飛球，三壘手和游擊手都背對著球往後退，而你從左外野正面衝過來接得到！這時候？',
    options: [
      '停下來讓三壘手往後退著接',
      '大聲喊「My ball! My ball!」衝過去正面穩穩接殺！',
      '跑去二壘',
      '大叫「不要接！」'
    ],
    correctIndex: 1,
    explanation: '不管在游擊後方還是三壘後方，只要外野手正面衝過來接得到，都比內野手背對球往後退著接安全又穩很多！記得要喊得超大聲喔！'
  },
  {
    id: 'LF-23', position: 'LF', title: '左外野手接球時忘記「戴帽子」或「戴太陽眼鏡」的影響',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '晴天比賽',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '大太陽下的左外野飛球' }, concept: '戴棒球帽能遮擋陽光，幫助外野手看清高飛球',
    question: '晴天在大太陽底下守左外野，為什麼教練一定要大家把棒球帽戴好（帽簷朝前）才能上場？',
    options: [
      '因為拍照好看',
      '帽簷可以幫忙擋住頭頂直射的陽光，讓外野手抬頭找高飛球時不會被陽光刺到睜不開眼！',
      '怕頭髮被風吹亂',
      '為了遮雨'
    ],
    correctIndex: 1,
    explanation: '棒球帽不只是隊服，它也是外野手最實用的防曬遮陽工具！抬頭看球時帽簷往下壓一點點就能擋住太陽找到球！'
  },
  {
    id: 'LF-24', position: 'LF', title: '在左外野看「打者的揮棒方向」預判站位',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'none', from: 'LF', to: 'LF', label: '面對力氣大的右打者' }, concept: '右打者拉打常飛向左外野深處，左打者推打較淺',
    question: '對手輪到一位身材很高大、揮棒超用力的「右打者」。左外野手這時可以先做什麼聰明的站位調整？',
    options: [
      '往前走到內野草皮邊緣',
      '往左外野後方「退後幾步站深一點」，並稍微往邊線注意強勁拉打！',
      '站到右外野去',
      '站到二壘壘包後面'
    ],
    correctIndex: 1,
    explanation: '強力右打者很容易把球打得又高又遠飛向左外野！提前往後退幾步站深一點，才不會被他一棒打過頭變二壘安打或全壘打！'
  },
  {
    id: 'LF-25', position: 'LF', title: '左外野手補位「三壘界外區或三壘後方」的距離要多遠？',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'throw', from: 'RF', to: '3B', label: '右外野長傳三壘抓一壘跑者' }, concept: '距離三壘壘包約 10~15 公尺處直線補位，不要貼太近以免球彈高飛過頭',
    question: '右外野手長傳三壘抓衝三壘的跑者，你跑去三壘後方補位。應該站在三壘壘包後面只隔 1 公尺，還是稍微留一段距離（約 10 公尺左右）？',
    options: [
      '貼在三壘手背上只隔 1 公尺',
      '站在距離三壘約 10 公尺左右的傳球延長線上！這樣就算暴傳彈跳起來或偏一點點，你都有足夠反應空間把球擋住！',
      '站在全壘打牆邊',
      '站在投手丘'
    ],
    correctIndex: 1,
    explanation: '站太近的話，暴傳球彈起來直接就從你頭上飛過去了！留約 10 公尺左右的距離在傳球延長線上，你看球看得最清楚，左邊右邊偏掉都接得到！'
  },
  {
    id: 'LF-26', position: 'LF', title: '兩人出局沒人在壘，左外野手接到「安打滾地球」後的處理',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '穿過三游的左外野一壘安打' }, concept: '快速把球撿起來傳回二壘（給游擊或二壘手）壓制打者',
    question: '兩人出局沒人在壘，打者打出左外野一壘安打。你擋住球撿起來後，打者已經安全踩到一壘了。這時候你應該？',
    options: [
      '把球抱在懷裡走回左外野',
      '還是要把球快速穩穩傳給守在「二壘壘包」的游擊手或二壘手，不讓打者趁機多跑二壘！',
      '把球用力丟向本壘',
      '坐在草地上'
    ],
    correctIndex: 1,
    explanation: '外野手每次撿到安打球都要養成「快傳回二壘（或三壘）」的好習慣！只要打者看到球已經快速回傳二壘了，就不敢亂跑囉！'
  },
  {
    id: 'LF-27', position: 'LF', title: '遇到草皮上有積水或濕滑時追飛球',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '雨後場地',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '草皮濕滑時追高飛球' }, concept: '踩穩腳步小碎步減速，不要急停滑倒',
    question: '剛下過雨，外野草皮有點濕滑，你跑過去接一顆左外野高飛球時，最重要的安全動作是？',
    options: [
      '用滑壘的方式滑過去接',
      '跑近落點時用「小碎步提前減速」踩穩雙腳再接球，而且濕球容易滑手一定要用雙手接進手套！',
      '穿拖鞋跑步',
      '跳起來轉圈圈'
    ],
    correctIndex: 1,
    explanation: '濕滑草地上急停最容易滑倒摔跤！提早一點小碎步減速站穩，用雙手接住滑溜溜的棒球最保險！'
  },
  {
    id: 'LF-28', position: 'LF', title: '右打者打出「三壘邊線強襲安打」滾到左外野角落',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '貼著邊線滾到左外野角落的二壘安打' }, concept: '先看角度切過去把球攔在角落前，並找出來接應的游擊手轉傳',
    question: '打者打出一記貼著三壘線邊滾向左外野角落（牆角）的長打！左外野手追這顆球時要怎麼跑最省時間？',
    options: [
      '先往後退再橫著跑（走直角）',
      '判斷球滾動的速度，用「斜線（切西瓜角度）」全速衝往牆角攔截，撿球同時看清楚出來接應的游擊手並快速轉傳！',
      '慢慢跑過去',
      '等球撞牆彈回來自己手上'
    ],
    correctIndex: 1,
    explanation: '兩點之間直線最短！不要先往邊線跑再沿著線追，用「斜線攔截角」衝過去能最快把球追到，常常能把二壘安打擋成一壘安打（或抓到衝二壘的跑者）！'
  },
  {
    id: 'LF-29', position: 'LF', title: '二壘有人一人出局，左外野手接球準備長傳本壘（但已經抓不到了）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局下・落後 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深安打，二壘跑者已快踩到本壘' }, concept: '還是要瞄準轉傳手（Cut-off）低平傳回本壘線，讓內野手有機會抓趁傳跑二壘的打者！',
    question: '二壘有人，打者打出左外野安打，你撿起球時發現二壘跑者已經快跑回本壘了！這時候你應該隨便拋回三壘，還是對準轉傳手傳向本壘線？',
    options: [
      '隨便拋給三壘手',
      '依然要把球低平地傳向「本壘方向的轉傳手（三壘手或游擊手）」！這樣捕手就能喊「Cut 傳二壘！」抓下想偷上二壘的打者！',
      '把球丟給投手',
      '拿在手上不傳'
    ],
    correctIndex: 1,
    explanation: '就算本壘抓不到，只要把球準確傳向轉傳手，就能啟動「Cut 傳二壘」抓下打者！每一球都傳出有品質的低平球就是好外野手！'
  },
  {
    id: 'LF-30', position: 'LF', title: '接飛球時用「手套在額頭上方雙手接」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '基本動作',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野高飛球練習' }, concept: '雙手接球、眼睛透過手套旁邊看清楚球進網袋',
    question: '接高飛球的時候，為什麼教練都要求在「額頭斜前方」用雙手接球，不要放在肚子前面接？',
    options: [
      '因為肚子怕被打到',
      '在額頭斜前方接球時，眼睛同時看得到球和手套，球一進手套右手馬上就能拿出來傳球，不會漏接！',
      '因為這樣比較高',
      '為了擋住臉'
    ],
    correctIndex: 1,
    explanation: '放在肚子前面接高飛球時視線容易跟丟，而且球容易撞到胸口彈掉！雙手舉在額頭斜前方，看著球乖乖鑽進手套口袋，又穩又好看！'
  },
  {
    id: 'LF-31', position: 'LF', title: '左外野手「傳球給轉傳手」要傳到哪裡？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深遠長打，游擊手出來轉傳' }, concept: '傳到轉傳手的「手套側（或頭頂/胸口高度）」，千萬不要傳高拋球',
    question: '你從左外野牆邊把球傳給出來轉傳的游擊手時，瞄準游擊手的哪裡他最好接又最快轉傳？',
    options: [
      '傳在游擊手腳邊的地上滾過去',
      '瞄準游擊手的「胸口高度或手套那一側」，傳出一記平直有力的球！',
      '拋一個飛過他頭頂 5 公尺的高球',
      '傳在離他左邊三公尺外'
    ],
    correctIndex: 1,
    explanation: '傳到轉傳手的胸口或手套側，他一接到球就能立刻順勢轉身把球傳出去，不用彎腰也不用跳起來，省下好多寶貴時間！'
  },
  {
    id: 'LF-32', position: 'LF', title: '左外野淺安打，但「前面有一二壘跑者」（滿壘或一二壘有人）',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '一二壘有人，左外野平飛球落地安打' }, concept: '判斷二壘跑者衝本壘，立刻快速回傳本壘！',
    question: '一人出局一二壘有人，打者打出左外野一壘安打落地，二壘跑者繞過三壘全力衝向本壘！你迎前撿球後應該往哪裡傳？',
    options: [
      '傳向一壘',
      '快速墊步傳向「本壘方向」（對準本壘轉傳手），阻止二壘跑者回來得分！',
      '傳給投手',
      '傳向二壘'
    ],
    correctIndex: 1,
    explanation: '二壘跑者要回來得分了，當然要全力把球往「本壘方向」傳回去！只要壓低一彈跳或對準轉傳手傳回去，就有機會在本壘把得分擋下來！'
  },
  {
    id: 'LF-33', position: 'LF', title: '三壘有跑者，打者打出左外野「界外高飛球」',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '六局下平手三壘有人，左外野深處界外球' }, concept: '平常都全力接殺；但若六局下平手且接殺必輸（界外很遠），才考慮不接；若兩人出局一定要接！',
    question: '六局下平手（再失 1 分就輸）、一人出局三壘有人。打者打出一顆飛向左外野界外區很深處的飛球。這球如果你在界外深處接殺了，三壘跑者一定會跑回本壘贏球！這時候進階的思考是？',
    options: [
      '先看清楚：如果是「兩人出局」一定要接；但如果是「一人出局且明顯在界外很深處」，可以故意讓它掉到地上變界外球，不要讓三壘跑者趁機跑回再見分！',
      '閉著眼睛接進手套再哭',
      '跳出界外接',
      '叫中外野手跑來接'
    ],
    correctIndex: 0,
    explanation: '哇！這是超級聰明的高年級戰術觀念！兩人出局當然要接殺結束比賽；但一人出局平手最後一局，在很深的界外區接殺等同送對方再見分，不如放它變界外球繼續投下一球！'
  },
  {
    id: 'LF-34', position: 'LF', title: '一壘有人盜二壘時，左外野手要注意什麼？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一壘跑者盜二壘，捕手傳二壘' }, concept: '二壘主要是由「中外野手」補位，左外野手可以稍微往三壘/二壘中間看管預防暴傳偏左',
    question: '一壘有人盜二壘，捕手長傳二壘！通常二壘後方是中外野手在補位，但如果捕手不小心把球傳偏到三壘側（左邊）呢？左外野手這時可以？',
    options: [
      '站著看熱鬧',
      '稍微往「三壘與二壘中間」移動準備，萬一捕手的球傳偏到左邊草皮漏掉，左外野手就能立刻衝去撿球！',
      '跑去一壘',
      '跑去右外野'
    ],
    correctIndex: 1,
    explanation: '左外野手、中外野手永遠是好搭檔！只要看到捕手傳二壘，中外野手衝正後方，左外野手稍微往內靠一點，就能把整個左半邊完全罩住！'
  },
  {
    id: 'LF-35', position: 'LF', title: '高飛球「一開始看錯方向」往前跑了兩步才發現飛更遠！',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '比想像中飛得更遠的高飛球' }, concept: '立刻轉身 Drop step 全力追，不要猶豫繼續往前走',
    question: '打者打出一記高飛球，你一開始以為很淺所以往前跨了兩步，結果球被風吹得比想像中遠好多！這時應該？',
    options: [
      '呆住不知道怎麼辦',
      '立刻轉身（Drop step）全力往後衝刺追球！不要猶豫，越早轉身追得越快！',
      '用倒退跑',
      '放棄不追了'
    ],
    correctIndex: 1,
    explanation: '「第一時間判斷錯沒關係，馬上轉身全力追就對了！」外野手常常在風大的球場遇到這種球，果斷轉身衝刺很多球都還是追得到喔！'
  },
  {
    id: 'LF-36', position: 'LF', title: '左外野手接球時「不要單手耍帥」的原因',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '練習觀念',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '基本飛球接捕' }, concept: '雙手接球能防止球彈出並加快傳球速度',
    question: '為什麼教練每次都要左外野手在安全的位置上用「兩隻手」接高飛球？',
    options: [
      '因為只用一隻手會痠',
      '因為球落下來旋轉很強，雙手（右手扶在手套旁）接進手套才不會彈出來，而且能用最快速度把球拿出來傳回內野！',
      '因為另一隻手沒事做',
      '只是規定而已'
    ],
    correctIndex: 1,
    explanation: '從天上掉下來的棒球有很強的旋轉和重力！用另一隻手在手套旁輕輕護住，球就絕對不會彈出去，拿球傳球也快一倍！'
  },
  {
    id: 'LF-37', position: 'LF', title: '兩人出局沒人在壘，對手打出一壘安打但「左外野手不小心漏到後面」',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '左外野滾地球穿過手套滾向後方' }, concept: '立刻轉身全速去牆邊撿球，對準游擊手轉傳二三壘阻止多進壘',
    question: '一不小心沒把滾地球擋好，球從腳邊滾到後面草皮去了！打者這時已經過了一壘往二壘跑。你應該怎麼補救？',
    options: [
      '低頭生氣慢慢走過去撿',
      '馬上轉身全力衝刺去把球撿起來！快速傳給二壘或游擊手，把傷害控制在二壘，不要讓他跑到三壘或本壘！',
      '站在原地等中外野手來撿',
      '把手套丟掉'
    ],
    correctIndex: 1,
    explanation: '漏球了沒關係，越快把球撿起來傳回內野，對手的跑者就少跑一個壘包！拚命追球不放棄的精神，隊友看了也會幫你拍手！'
  },
  {
    id: 'LF-38', position: 'LF', title: '三壘手衝前處理短打球時，左外野手的角色',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '三壘手衝前處理短打球' }, concept: '往三壘方向移動補位，萬一三壘有人偷跑或要傳三壘時保護三壘後方',
    question: '相手擺出短打，三壘手和游擊手都在內野忙碌處理短打球。這時候左外野手站在外野看到這一切，應該往哪裡移動？',
    options: [
      '往三壘方向移動幾步準備補位三壘後方',
      '跑去一壘',
      '跑去右外野',
      '原地坐下'
    ],
    correctIndex: 0,
    explanation: '短打戰術常常會發生內野補位混亂或傳偏三壘！左外野手提前往三壘方向移動，就算球傳歪了也能立刻在三壘後方接應！'
  },
  {
    id: 'LF-39', position: 'LF', title: '左外野手和中外野手之間，如果「中外野手一直沒有喊聲」怎麼辦？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左中外野間的飛球，沒人喊聲' }, concept: '自己判斷接得到就大聲喊「My ball! My ball!」，主動承擔責任不讓球落地',
    question: '高飛球打在左外野與中外野之間，你發現中外野手好像太遠或沒喊聲，而你跑過去接得到！這時應該？',
    options: [
      '等中外野手先喊才敢動',
      '自己大聲喊「My ball! My ball!」衝過去穩穩接殺！絕不能讓球白白掉在地上！',
      '兩個人一起停下來看',
      '跑回休息區'
    ],
    correctIndex: 1,
    explanation: '雖然中外野手有優先權，但如果他距離較遠或沒喊聲，左外野手只要大聲喊出「My ball!」就能主動接管這顆球，千萬不要互相客氣喔！'
  },
  {
    id: 'LF-40', position: 'LF', title: '左外野手在換局時，如果上一局最後出局的是捕手…',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '換局熱身',
    ball: { type: 'none', from: 'LF', to: 'CF', label: '外野手之間傳接球熱身' }, concept: '和中外野手、右外野手先在草皮傳接幾球熱身',
    question: '換我們上去守備了！左外野手跑進左外野之後，趁著投手在投手丘熱身的空檔，通常會和中外野手一起做什麼？',
    options: [
      '兩個人一起坐下聊天',
      '拿一顆練習球傳接球幾次活動手臂，同時大聲提醒彼此現在的風向與陽光方向！',
      '比誰跑得比較慢',
      '背對內野發呆'
    ],
    correctIndex: 1,
    explanation: '換局時跟中外野手傳接幾球，能保持傳球準度與手感，順便感受一下風往哪邊吹，高飛球飛過來時心裡就有底囉！'
  },
  {
    id: 'LF-41', position: 'LF', title: '打者打出一壘方向「軟弱飛球」或「德州安打」，左外野手要站多前面？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: 'LF', to: 'LF', label: '面對身材較小或揮棒力量較輕的打者' }, concept: '依打者力量調整深淺：打擊力量小的打者，外野手可以站淺一點抓德州安打',
    question: '對手輪到身材比較嬌小、平常大多打內野邊緣小飛球（德州安打）的小球員。左外野手站位可以怎麼調整？',
    options: [
      '站到全壘打牆壁上',
      '站得比平常「淺幾步（往前站一點）」，這樣一打過內野手頭頂的小飛球你就能衝上來接殺了！',
      '站到二壘壘包後面',
      '站到右外野'
    ],
    correctIndex: 1,
    explanation: '國小比賽很常出現掉在游擊手和左外野手中間的小飛球！面對力量較小的打者，左外野手往前站幾步就能輕鬆接殺好多顆這種飛球！'
  },
  {
    id: 'LF-42', position: 'LF', title: '兩出局一二壘有人，打者打出左外野安打',
    outs: 2, bases: { first: true, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '兩出局一二壘有人，左外野安打' }, concept: '因為兩人出局打者一打就全部起跑了，二壘跑者會全力衝本壘！要快傳本壘！',
    question: '兩人出局一二壘有人，打者打出左外野安打落地！因為已經兩人出局了，壘上跑者一聽到擊球聲就全部起跑！你撿到球後要立刻傳向哪裡？',
    options: [
      '傳向一壘',
      '快速傳向「本壘方向」（對準本壘轉傳手），全力阻止二壘跑者回本壘得分！',
      '傳給投手',
      '傳向三壘'
    ],
    correctIndex: 1,
    explanation: '兩人出局時，二壘跑者一定會直接繞過三壘衝本壘！所以撿到球一定要立刻瞄準本壘方向（經轉傳手）全力回傳，在本壘觸殺他就能結束這半局！'
  },
  {
    id: 'LF-43', position: 'LF', title: '「一彈跳（One-hop）」回傳本壘的優點',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'LF', to: 'HP', label: '左外野傳回本壘一彈跳' }, concept: '比空中直接飛到本壘更低、更直、而且捕手與轉傳手都好接',
    question: '外野手回傳本壘時，為什麼教練常說傳「一彈跳（One-hop）」給捕手比從天上高高丟進本壘好？',
    options: [
      '因為球彈地上比較好玩',
      '一彈跳代表球飛得低平又快，轉傳手（Cut-off）如果要截球也接得到，而且球落地一次彈起來剛好進捕手胸前或低位手套，超好觸殺！',
      '因為這樣球不會髒',
      '因為比較慢'
    ],
    correctIndex: 1,
    explanation: '高拋球在空中飛很久又容易飛偏！低平用力傳出讓球在本壘前彈跳一次進捕手手套，又快又準又好接，是最專業的外野長傳法！'
  },
  {
    id: 'LF-44', position: 'LF', title: '接飛球「邊跑邊看球」會頭暈晃動怎麼辦？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '基本技巧',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '跑步追高飛球技巧' }, concept: '用「前腳掌（腳尖）」輕盈跑步並稍微抬高下巴，視野才不會上下晃動',
    question: '有些小朋友跑去接高飛球的時候，覺得球在天上一直上下跳動看不清楚！通常是因為跑步時用腳跟重重踩地。要怎麼跑球才不會晃？',
    options: [
      '用前腳掌（腳尖）輕盈地跑，雙手正常擺動、手套不要太早舉著遮住視線，快到落點再舉起手套接球！',
      '閉著眼睛跑',
      '邊跑邊跳高',
      '一直舉著手套在臉前面跑'
    ],
    correctIndex: 0,
    explanation: '用腳跟重踩地就像相機沒防手震一樣，眼前的球會一直跳！用前腳掌輕盈跑動、手套到定點再舉起來，球就會穩穩固定在視野裡囉！'
  },
  {
    id: 'LF-45', position: 'LF', title: '「看風向」對左外野手接飛球的重要性',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '大風球場',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '吹強風時的高飛球' }, concept: '從全壘打牆旗幟或塵土看風向，順風球會飛更遠、逆風球會突然掉下來',
    question: '今天球場的風很大，你看到球場旗子正「往左外野全壘打牆方向」用力飄（順風）！這代表右打者打向左外野的高飛球會怎樣？',
    options: [
      '會停在內野',
      '會被風吹得「比平常更遠」，所以左外野手可以稍微站深一點，追球時也要多退幾步！',
      '會飛向一壘',
      '不會受風影響'
    ],
    correctIndex: 1,
    explanation: '看旗幟判斷風向是聰明外野手的秘訣！順風球飛很遠、逆風球會在半空中突然掉下來（要提防變淺飛球），心裡先知道就不容易判斷錯誤！'
  },
  {
    id: 'LF-46', position: 'LF', title: '一三壘有人、無人出局，左外野手接殺「淺高飛球」',
    outs: 0, bases: { first: true, second: false, third: true }, inningContext: '3局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野淺高飛球，三壘跑者沒敢跑本壘' }, concept: '快速把球傳回三壘或內野，不讓三壘與一壘跑者推進',
    question: '無人出局一三壘有人，打者打出左外野「很淺」的飛球，你往前衝接殺了！三壘跑者覺得太淺不敢跑本壘，乖乖停在三壘。這時你應該？',
    options: [
      '隨便把球丟向一壘',
      '趕快把球低平傳回三壘或游擊手，盯住三壘和一壘跑者，確定沒人偷跑再交回投手！',
      '留在原地慶祝',
      '把球丟給裁判'
    ],
    correctIndex: 1,
    explanation: '淺飛球接殺後，三壘跑者雖然不敢跑，但一壘跑者有時候會趁你不注意偷跑二壘！快速把球傳回內野三游間，就能穩穩守住壘包！'
  },
  {
    id: 'LF-47', position: 'LF', title: '跟左打者對決時，左外野手要注意的邊線球',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左打者推打向左外野邊線的飛球' }, concept: '左打者推打飛向左外野邊線的球常常會「往界外線旋轉飄出去（Slice）」，追球要多往邊線看一點',
    question: '左打者把球推打向左外野邊線方向，這種球在空中常會受到旋轉影響往哪邊飄？',
    options: [
      '往中外野飄',
      '常會往「三壘界外邊線方向」彎出去，所以追球時要注意往邊線多跨一點！',
      '會直線往後飛不會轉彎',
      '會飛向一壘'
    ],
    correctIndex: 1,
    explanation: '右打者拉打、左打者推打到左外野的球，常常會順時針／逆時針偏往三壘界外線彎過去！提前了解球的旋轉方向，追邊線飛球就更容易追到！'
  },
  {
    id: 'LF-48', position: 'LF', title: '兩人出局沒人在壘，左外野手「看球打到三壘手手套彈開」',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘滾地球撞到手套往左外野彈出來' }, concept: '因為每球都有提前移動，所以能最快撿到漏出來的球阻止二壘安打',
    question: '打者打出三壘滾地球，三壘手沒接穩球彈向左外野草皮！為什麼「每一球打出去都有往三壘移動幾步」的左外野手這麼厲害？',
    options: [
      '因為看起來很忙',
      '因為已經提前往前移動了，這時候馬上就能把漏出來的球撿起來，把打者擋在一壘，不讓他跑上二壘！',
      '因為可以去幫三壘手加油',
      '沒有原因'
    ],
    correctIndex: 1,
    explanation: '這就是「預先移動（Anticipation）」的威力！別人在漏球時才開始跑，你已經在半路等球了，直接省下一個壘包！'
  },
  {
    id: 'LF-49', position: 'LF', title: '左外野手接球時「隊友喊聲太晚」或「互相禮讓」',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '游擊手跟左外野手之間的小飛球' }, concept: '外野手喊聲要有自信且大聲，越早喊隊友越安全',
    question: '左外野手衝過來接小飛球時，什麼時候大喊「My ball!」最安全？',
    options: [
      '球快碰到手套的那一秒才小聲喊',
      '一確定自己追得到這顆球，就立刻在跑步途中大聲連續喊「My ball! My ball!」，讓游擊手和三壘手早早煞車讓開！',
      '接完球才喊',
      '不用喊'
    ],
    correctIndex: 1,
    explanation: '越早喊聲，內野手就能越早停下來閃開，兩個人絕對不會撞在一起！大聲喊出「My ball!」是最有自信、最負責任的外野表現！'
  },
  {
    id: 'LF-50', position: 'LF', title: '左外野手在社區棒球隊的守護精神',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後總結',
    ball: { type: 'none', from: 'LF', to: 'LF', label: '外野最後防線' }, concept: '積極補位三壘、穩穩擋下安打、勇敢喊聲接飛球',
    question: '在國小社區棒球隊裡，當一個優秀的左外野手，哪三個好習慣最重要？',
    options: [
      '站著發呆、飛撲漏球、慢慢傳球',
      '每球都主動補位三壘後方、安打球穩穩擋在身前、飛球大聲喊「My ball!」並低平傳給轉傳手！',
      '只看內野打擊、不跑動、把球拋很高',
      '離全壘打牆越近越好'
    ],
    correctIndex: 1,
    explanation: '做到這三點，你就是全隊最可靠、教練最放心的左外野守護神！'
  }
);
