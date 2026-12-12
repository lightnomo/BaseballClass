QUESTIONS.push(
  {
    id: '3B-1', position: '3B', title: '為什麼三壘被稱作「熱角（Hot Corner）」？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '右打者拉打的三壘強襲球' }, concept: '三壘離本壘近、球速快，投球前要壓低重心做好準備',
    question: '三壘在棒球界常被叫做「熱角（Hot Corner）」，因為右打者用力拉打過來的球又快又強！三壘手在投球前應該保持什麼姿勢？',
    options: [
      '站得直挺挺的雙手叉腰',
      '雙腳張開、膝蓋微彎壓低重心、手套放在身體前面，隨時準備擋住強襲球！',
      '坐在草地上',
      '背對本壘'
    ],
    correctIndex: 1,
    explanation: '三壘離打者很近，強襲球飛過來的時間不到一秒！壓低重心準備好，就算來不及接進手套，也能先用身體擋在前面不讓球穿過去！'
  },
  {
    id: '3B-2', position: '3B', title: '一二壘有人無人出局，三壘滾地球（5-3 雙殺）',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘壘包旁的滾地球' }, concept: '離三壘近時，自己先踩三壘再長傳一壘最快（5-3 雙殺）',
    question: '無人出局一二壘有人，打者打出就在三壘壘包旁邊的滾地球。你接球後離三壘只有兩步，最穩最快的雙殺路線是？',
    options: [
      '先傳二壘再傳一壘',
      '自己先踩踏三壘壘包封殺二壘跑者，接著墊步長傳一壘刺殺打者（5-3 雙殺）！',
      '直接傳給本壘捕手',
      '追著二壘跑者跑'
    ],
    correctIndex: 1,
    explanation: '一二壘有人時，三壘也是強迫封殺喔！自己踩三壘再傳一壘，少了一次傳接球，速度快、失誤率也最低！'
  },
  {
    id: '3B-3', position: '3B', title: '一壘有人、無人出局，三壘手接到三壘滾地球',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '一壘有人時的三壘正面滾地球' }, concept: '傳二壘啟動 5-4-3 雙殺（千萬別踩三壘，因為沒有二壘跑者！）',
    question: '無人出局「只有一壘有人」，打者打出三壘正面滾地球。接球後你離三壘很近，這時候可以踩三壘嗎？應該傳哪裡？',
    options: [
      '踩三壘就有一個出局數',
      '不能踩三壘（三壘沒人強迫進壘）！要立刻轉身傳給二壘手啟動「5-4-3 雙殺」！',
      '傳回本壘',
      '把球抱在懷裡'
    ],
    correctIndex: 1,
    explanation: '只有一壘有人時，沒有人會強迫跑向三壘！接球後看清楚站在二壘壘包的二壘手，把球穩穩送到他胸口，啟動 5-4-3 雙殺！'
  },
  {
    id: '3B-4', position: '3B', title: '六局下平手三壘有人「趨前守備」的傳球判斷',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '趨前守備接到三壘滾地球' }, concept: '平手最後一局，三壘跑者起跑就立刻傳本壘',
    question: '六局下平手（再失 1 分就再見輸球）、一人出局三壘有人，教練叫你趨前守備！打者打出三壘滾地球，你接球同時看到三壘跑者衝向本壘了，應該？',
    options: [
      '傳一壘抓打者就好',
      '立刻把球傳向本壘捕手觸殺三壘跑者！這分絕對不能掉！',
      '自己拿著球跑去一壘',
      '把球丟給游擊手'
    ],
    correctIndex: 1,
    explanation: '趨前守備的目的就是為了擋住本壘那一分！看到三壘跑者往本壘跑，第一時間果斷傳本壘，就能把對方超前分擋在門外！'
  },
  {
    id: '3B-5', position: '3B', title: '平手趨前守備時，三壘跑者「沒跑」定在三壘',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '平手三壘有人，跑者停在三壘不動' }, concept: '用眼神盯住三壘跑者逼退他，再傳一壘抓打者',
    question: '同樣是六局下平手趨前守備，你接到三壘滾地球後，看到三壘跑者停在三壘不敢跑。這時候三壘手應該？',
    options: [
      '站著跟三壘跑者大眼瞪小眼 5 秒鐘',
      '用眼神盯一下三壘跑者確定他不敢動，馬上墊步穩傳一壘刺殺打者！',
      '直接傳給捕手',
      '跑去觸殺一壘手'
    ],
    correctIndex: 1,
    explanation: '只要他不敢跑，就代表我們能免費拿下一壘這個出局數變成兩人出局！看一眼確定他定住了就趕快傳一壘，節奏要俐落！'
  },
  {
    id: '3B-6', position: '3B', title: '三壘手衝前處理短打球，抓不到前位跑者時',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '三壘側短打球，二壘跑者衝三壘' }, concept: '聽捕手喊聲！來不及傳三壘就果斷傳一壘拿一個出局數',
    question: '無人出局一二壘有人，打者點出三壘側短打球，你衝上來撿球時聽到捕手大喊「一壘！一壘！」，因為二壘跑者已經快踩到三壘了。你應該？',
    options: [
      '不聽捕手的話硬傳三壘',
      '相信捕手的視野，立刻轉身傳向補位一壘的二壘手，穩穩拿一個出局數！',
      '拿球跑去二壘',
      '原地不動'
    ],
    correctIndex: 1,
    explanation: '三壘手衝上來撿短打球時背對三壘，捕手看得最清楚！聽從捕手喊「一壘！」，果斷傳一壘抓打者，才不會變成全部安全上壘！'
  },
  {
    id: '3B-7', position: '3B', title: '右外野安打一壘跑者衝三壘時三壘手的站位',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打，一壘跑者衝三壘' }, concept: '雙腳跨在三壘壘包兩側面對右外野，給跑者滑壘空間再接球觸殺',
    question: '一壘有人，打者打出右外野安打，一壘跑者正從二壘衝向三壘！右外野手準備長傳三壘時，三壘手該怎麼站在三壘壘包上？',
    options: [
      '站在二壘跟三壘中間把路完全堵死',
      '雙腳跨在三壘壘包兩側（面對右外野來球方向，不擋住跑壘前緣），接球後壓低手套在二壘側觸殺！',
      '站在界外區看戲',
      '跑去外野接球'
    ],
    correctIndex: 1,
    explanation: '跨站在壘包兩側最安全也不會被判妨礙跑壘！看準右外野來的球穩穩接進手套，雙手壓低手套放在壘包前緣等跑者滑進來就出局了！'
  },
  {
    id: '3B-8', position: '3B', title: '打者打出三壘線邊滾地球（這球會界內還是界外？）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '沿著三壘白線滾的球' }, concept: '球滾在白線上還沒過三壘包前若確定會滾出界外，就等它出界；若已經過三壘包在界外才停住也是界外',
    question: '打者打出滾在三壘白線附近、速度越來越慢的球，看起來正歪向界外區（在還沒滾過三壘壘包之前）。這時候三壘手應該？',
    options: [
      '趕快在界內抓住它再傳一壘（可能來不及了）',
      '跟在旁邊看！如果它在三壘壘包「之前」滾出界外線就別碰它，讓它變成界外球好球數加一！',
      '用腳把它踢進界內',
      '拿帽子蓋住它'
    ],
    correctIndex: 1,
    explanation: '球只要在經過三壘壘包「之前」滾出界外區且沒人碰到，就是界外球！省下長傳一壘的力氣還多賺一顆好球！只有當它停在界內不會動時才要抓起來！'
  },
  {
    id: '3B-9', position: '3B', title: '三壘長傳一壘要注意的傳球方向',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘滾地球長傳一壘' }, concept: '墊步踏向一壘方向用力平直傳出，不要用高拋吊球',
    question: '三壘是內野離一壘最遠的守備位置！接到三壘滾地球要長傳一壘時，應該怎麼傳才不會來不及或暴傳？',
    options: [
      '原地站著只用手臂隨便甩過去',
      '接球後雙腳迅速朝一壘方向「墊步踏穩（Step and throw）」，用力傳出一記平直的球到一壘手胸口（如果力量不夠可傳一彈跳）',
      '拋一個很高的高拋球',
      '跑一半再傳'
    ],
    correctIndex: 1,
    explanation: '國小球員三壘傳一壘距離較長，一定要用上「雙腳墊步」把全身力量帶出去！如果真的傳不到一壘手胸口，朝著一壘手面前「一彈跳」傳過去比高拋球更好接也更快！'
  },
  {
    id: '3B-10', position: '3B', title: '兩出局三壘有人，接到三壘滾地球傳哪裡？',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '5局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '兩出局三壘有人，三壘滾地球' }, concept: '已經兩人出局，傳一壘刺殺打者就結束這局了！',
    question: '兩人出局、三壘有人，打者打出三壘滾地球，三壘跑者立刻起跑衝本壘。三壘手接球後應該傳向哪裡？',
    options: [
      '傳向本壘觸殺三壘跑者',
      '穩穩傳向「一壘」刺殺打者，抓下第 3 個出局數結束這半局（三壘跑者回來不算分）！',
      '傳向二壘',
      '拿球追三壘跑者'
    ],
    correctIndex: 1,
    explanation: '已經兩人出局了！傳一壘只要一壘手踩壘就出局，比傳本壘觸殺安全得多，而且只要打者在一壘前出局，三壘跑者就算先踩到本壘也不算分！'
  },
  {
    id: '3B-11', position: '3B', title: '兩人出局沒人在壘，三壘手接到界外線邊慢速滾地球',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘界內慢慢滾的軟弱滾地球' }, concept: '快步衝前徒手或單手接？對國小來說一樣用雙手或順手接穩快速傳',
    question: '打者打出三壘方向超慢速滾地球（軟弱無力），眼看打者快衝到一壘了。此時三壘手應該？',
    options: [
      '站在原本位置等球滾過來',
      '全力往前衝刺迎球（Charge the ball）！在最快的位置接進手套順勢跑一步用力傳一壘',
      '停下來等它變界外',
      '叫游擊手來接'
    ],
    correctIndex: 1,
    explanation: '軟弱滾地球最考驗「往前衝刺的速度」！越早往前衝接到球，就越有機會抓到快腿打者。'
  },
  {
    id: '3B-12', position: '3B', title: '三壘手與游擊手中間（三游間）的滾地球誰去接？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '三游之間強襲滾地球' }, concept: '三壘手若正面能攔到就盡量攔（三壘手離一壘更近更順），但不要撞到游擊手',
    question: '打者打出三壘手左手邊（三游之間）的滾地球，你覺得勉強飛撲應該碰得到，而游擊手也往這邊跑過來。這時應該？',
    options: [
      '縮手讓它穿過去',
      '大喊「My ball!」盡全力去攔截（因為三壘手接球後比從深遠游擊區跑來的游擊手更面向一壘）；如果真的碰不到就讓開視線給游擊手！',
      '跳起來躲開',
      '停下來聊天'
    ],
    correctIndex: 1,
    explanation: '三壘手接三游間的球時，起身後面對一壘傳球比游擊手順手一點點；但重點是兩個人不要撞在一起，誰有把握誰大喊「My ball!」。'
  },
  {
    id: '3B-13', position: '3B', title: '左外野深遠高飛球，三壘手要注意什麼？',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深遠飛球，二壘跑者準備 Tag up 衝三壘' }, concept: '回三壘壘包準備接左外野手或游擊手回傳，觸殺二壘跑者',
    question: '一人出局二壘有人，打者打出左外野深遠飛球，二壘跑者踩在二壘準備接殺後起跑衝三壘。此時三壘手應該站好哪裡？',
    options: [
      '跑去外野幫左外野手',
      '站回「三壘壘包」，面對左外野手與游擊手準備接回傳球觸殺二壘跑者！',
      '跑去一壘',
      '站在投手丘'
    ],
    correctIndex: 1,
    explanation: '這球游擊手會跑去左外野當轉傳手，三壘手就一定要守在三壘壘包上等著接球抓衝三壘的跑者！'
  },
  {
    id: '3B-14', position: '3B', title: '左外野手追界外高飛球，或三壘手追三壘界外高飛球',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: '3B', label: '三壘界外高飛球，二壘有人' }, concept: '接殺界外球後立刻剎車轉身，防止二壘跑者跑上三壘',
    question: '無人出局二壘有人，打者打出三壘界外高飛球，你跑到界外區穩穩接殺了！但這時三壘是空的，二壘跑者想偷跑三壘！你該？',
    options: [
      '開心慢慢走回內野',
      '接殺後立刻急停轉身面對三壘！看看誰補位三壘（游擊手或投手），有跑就快傳三壘抓他！',
      '把球丟給場邊教練',
      '走回休息室'
    ],
    correctIndex: 1,
    explanation: '界外區接殺也是活球喔！跑者會趁你離三壘很遠時起跑，所以接球後馬上轉身找補位的隊友，就能把偷跑的跑者抓下來！'
  },
  {
    id: '3B-15', position: '3B', title: '二壘有人短打，三壘手衝出去抓短打球',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '4局下・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '二壘有人，打者點向三壘側' }, concept: '三壘手衝上來處理球，游擊手會去補位三壘！',
    question: '無人出局二壘有人，打者點出三壘側短打球，你衝前撿球時，知道二壘跑者正衝向三壘。如果捕手喊「三壘！」，三壘壘包會是誰在等你傳球？',
    options: [
      '沒有人，三壘是空的',
      '「游擊手」！在二壘有人短打時，游擊手會跑來補位三壘壘包！',
      '二壘手',
      '右外野手'
    ],
    correctIndex: 1,
    explanation: '很棒的團隊配合！二壘有人短打時，「三壘手衝前、游擊手補三壘、二壘手補一壘（若一壘手也衝前）」，所以聽到喊三壘就放心傳給三壘壘包上的游擊手！'
  },
  {
    id: '3B-16', position: '3B', title: '打者打出一壘側安打，沒人打來三壘時三壘手的工作',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野平飛一壘安打' }, concept: '沒打向自己也要回到三壘壘包就位，預防跑者多跑',
    question: '打者打出一記右外野一壘安打，球完全沒飛來三壘這邊。三壘手這時候在場上應該做什麼？',
    options: [
      '蹲在三壘草皮上看螞蟻',
      '移動回三壘壘包附近站好，注意打者有沒有趁右外野手懶散時偷跑二壘甚至三壘',
      '跑去一壘跟打者聊天',
      '坐下休息'
    ],
    correctIndex: 1,
    explanation: '場上每一個位置都有任務！打者打出一壘安打後，三壘手站回三壘壘包就位，萬一右外野傳進來暴傳漏球，你就能立刻守好三壘！'
  },
  {
    id: '3B-17', position: '3B', title: '三壘手接「左外野後方或三壘後方淺高飛球」',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: '3B', label: '三壘後方草皮淺高飛球' }, concept: '外野手正面迎球優先權高，但三壘手若完全沒人喊還是要追到底',
    question: '打者打出三壘手後方草皮淺飛球，你背對外野往後退著追，左外野手也衝過來了。如果左外野手大喊「My ball! My ball!」，你應該？',
    options: [
      '繼續硬跳起來接',
      '立刻大喊「你接！」並蹲低閃開路線讓正面看球的左外野手接殺！',
      '跑回三壘不看球',
      '大喊叫左外野手走開'
    ],
    correctIndex: 1,
    explanation: '外野手正面看球、內野手背對球，讓給外野手接球最穩！但要注意如果外野手都沒喊聲、離球很遠，三壘手還是要全力去接不能等喔！'
  },
  {
    id: '3B-18', position: '3B', title: '三壘有跑者時「站位靠近三壘壘包」防範盜本壘',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '5局上・平手',
    ball: { type: 'none', from: '3B', to: '3B', label: '三壘有跑者離壘試探' }, concept: '讓三壘跑者知道你在注意他，不敢隨便跑太遠',
    question: '三壘有跑者一直往本壘跨出很大步想嚇投手，捕手想要抓他時，三壘手偶爾可以怎麼做？',
    options: [
      '假裝沒看見',
      '趁死球或投手沒踏板時稍微靠近三壘壘包給他一點壓力，如果他真的離太遠，準備接捕手的牽制球觸殺他！',
      '推三壘跑者一把',
      '跑去本壘'
    ],
    correctIndex: 1,
    explanation: '三壘手守在三壘旁偶爾盯著跑者、跟捕手對個眼神，跑者就會乖乖退回三壘不敢太囂張了！'
  },
  {
    id: '3B-19', position: '3B', title: '一二壘有人，打者打成「三壘平飛球」被接殺',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '3B', label: '三壘強勁平飛球被接殺' }, concept: '接殺平飛球後立刻踩三壘抓離壘的二壘跑者（甚至再傳二壘變三殺！）',
    question: '無人出局一二壘有人，打者打出一記三壘強勁平飛球被你直接接殺！這時二壘跑者已經起跑兩三步回不去了，最快抓雙殺的方法是？',
    options: [
      '把球傳給一壘手',
      '自己直接踩三壘壘包（封殺二壘跑者，抓下雙殺）！如果一壘跑者也離太遠，還可以接著傳二壘抓三殺！',
      '把球丟給投手',
      '坐在紅土上'
    ],
    correctIndex: 1,
    explanation: '三壘平飛球接殺後離三壘超近！先踩三壘抓下雙殺（如果二壘跑者是從二壘跑出去，踩二壘喔！等一下，二壘跑者離壘了要回「二壘」，所以要傳「二壘」！）哈哈，想一想！',
    explanation: '（注意看清楚題目喔！二壘跑者原本在「二壘」，所以他必須回踩「二壘」才行！接殺三壘平飛球後，要傳給補位二壘的「二壘手或游擊手」踩二壘，或自己追過去觸殺二壘跑者！）'
  },
  {
    id: '3B-20', position: '3B', title: '三壘手接「游擊手跟二壘手沒接到的本壘後方界外球」？不，本壘與三壘間飛球',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: '3B', label: '三壘線與本壘之間的高飛球' }, concept: '三壘手比戴護具的捕手更靈活，有把握就大喊接下',
    question: '打者打出三壘線內側、距離本壘大約一半距離的超高小飛球。捕手戴著厚重面罩護具跑比較慢，三壘手衝前正面看得一清二楚，應該？',
    options: [
      '讓給捕手跑這麼遠來接',
      '大聲喊「My ball! My ball!」衝上前去把球穩穩接進手套，幫捕手省力氣又抓出局數！',
      '等球自己落地',
      '叫左外野手來接'
    ],
    correctIndex: 1,
    explanation: '三壘手沒有穿重裝備且正面迎球，接這種高飛球比捕手容易太多了！大膽喊「My ball!」衝上去接殺最棒！'
  },
  {
    id: '3B-21', position: '3B', title: '兩人出局、滿壘時三壘滾地球',
    outs: 2, bases: { first: true, second: true, third: true }, inningContext: '5局下・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '兩出局滿壘，三壘滾地球' }, concept: '自己踩三壘最穩、最短、零暴傳風險！',
    question: '五局下領先 1 分、兩人出局滿壘，打者打出三壘滾地球！你接球後離三壘壘包只有兩步，這時候要傳本壘、傳一壘還是自己踩三壘？',
    options: [
      '傳一壘最帥',
      '自己直接跑去踩「三壘壘包」！因為滿壘時二壘跑者必須強迫跑向三壘，踩三壘直接抓下第 3 個出局數，完全不用傳球！',
      '傳本壘',
      '傳二壘'
    ],
    correctIndex: 1,
    explanation: '滿壘時每個壘包都是封殺！三壘手離三壘最近，接球後「自己踩三壘」零傳球風險、最快結束這局守住領先！'
  },
  {
    id: '3B-22', position: '3B', title: '三壘跑者在三壘和本壘之間被夾殺',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'C', to: '3B', label: '三壘跑者被夾殺在三本之間' }, concept: '配合捕手站位，不要擋在跑者線上並用最少傳球觸殺',
    question: '捕手拿球把三壘跑者從本壘往三壘方向趕回來，你站在三壘壘包這裡接應。三壘手這時候要站在哪裡接球比較好？',
    options: [
      '站在跑壘線外側邊緣（不要被跑者撞到或擋住捕手傳球線），舉手喊「給我！」接球順勢觸殺',
      '閉著眼睛站在線正中央',
      '躲在左外野',
      '跑去一壘'
    ],
    correctIndex: 0,
    explanation: '夾殺時站在跑壘線旁邊一點點伸出雙手接球，捕手傳球才不會砸到跑者，你接到球後順勢跨進來觸殺也最快！'
  },
  {
    id: '3B-23', position: '3B', title: '面對「強打左打者」與「強打右打者」的站位差別',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: '3B', to: '3B', label: '依打者左右打調整站位' }, concept: '右打者拉打向三壘，左打者較少打向三壘線（但要注意左打者短打）',
    question: '面對一位身材高大、揮棒力氣超大的「右打者」時，三壘手的守備站位可以做什麼微調？',
    options: [
      '站到三壘壘包前面兩步',
      '往「三壘後方草皮緣退後一兩步」且守住三壘邊線，讓自己有更多時間反應強襲球並防範線邊二壘安打！',
      '跑去二壘站',
      '站在界外區'
    ],
    correctIndex: 1,
    explanation: '強打右打者拉打球速很快！稍微退後一兩步站深一點，能多出寶貴的零點幾秒看清楚球的彈跳，守備範圍反而更大更安全！'
  },
  {
    id: '3B-24', position: '3B', title: '兩人出局一壘有人，右外野安打時三壘手的任務',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打，一壘跑者往三壘衝' }, concept: '守好三壘壘包準備接右外野的長傳球，不讓跑者站上三壘',
    question: '兩人出局一壘有人，打者打出右外野安打，一壘跑者想拚速度直接上三壘！右外野手準備傳球進來，三壘手要？',
    options: [
      '站回三壘壘包，雙腳跨在壘包兩側舉手準備接右外野手的長傳（或轉傳）觸殺跑者',
      '跑去一壘',
      '坐在草地上',
      '跑去本壘'
    ],
    correctIndex: 0,
    explanation: '只要一壘跑者往三壘跑，三壘手就要立刻回到三壘當守門員，接住外野手的長傳球把跑者觸殺在三壘前結束這一局！'
  },
  {
    id: '3B-25', position: '3B', title: '三壘滾地球沒攔到穿到左外野去',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '穿過三游的左外野安打' }, concept: '球穿過去後立刻回到三壘壘包看情況，不要垂頭喪氣',
    question: '一記強襲球從三壘手手套旁邊穿出去滾向左外野。球穿過去後，三壘手應該立刻做什麼？',
    options: [
      '低頭懊惱 5 秒鐘',
      '馬上站起來跑回三壘壘包附近就位，準備萬一打者想搶三壘或左外野傳偏時接球',
      '跟著跑去左外野追球',
      '把手套摔地上'
    ],
    correctIndex: 1,
    explanation: '強襲球本來就不好接，穿出去很正常！馬上回到三壘站好準備下一秒的防守，才是成熟又冷靜的好球員！'
  },
  {
    id: '3B-26', position: '3B', title: '一二壘有人，捕手傳三壘抓離壘過遠的二壘跑者',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'throw', from: 'C', to: '3B', label: '二壘跑者離壘太遠，捕手突然傳三壘' }, concept: '隨時注意捕手眼神，球來就立刻退回三壘觸殺二壘跑者',
    question: '二壘跑者每次都離二壘往三壘方向偷跨很多步，捕手接球後突然看你一眼準備傳過來牽制抓他！這時候三壘手應該？',
    options: [
      '站在原地不動',
      '迅速退回三壘壘包二壘側舉起手套接球，接到球瞬間把跑者逼回二壘或直接觸殺！',
      '轉身看外野',
      '走去投手丘'
    ],
    correctIndex: 1,
    explanation: '捕手與三壘手有默契就能輕鬆抓到太貪心的跑者！只要接到牽制球馬上往二壘方向追出去，常能直接夾殺出局！'
  },
  {
    id: '3B-27', position: '3B', title: '三壘手用「反手（Backhand）」接三壘邊線球',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '貼近三壘白線的強襲球' }, concept: '右手臂（右撇子）反手接線邊球後，右腳踩穩再轉身傳一壘',
    question: '（右撇子三壘手）打者打出一顆貼近三壘邊線的滾地球，來不及正面移動過去接了，必須伸出左手反手（Backhand）去撈。撈到球後要怎麼站穩傳一壘？',
    options: [
      '直接跪在地上用力甩',
      '用右腳在邊線用力踩煞車（Plant foot），身體轉向一壘穩穩把球傳過去！',
      '順勢滾進休息區',
      '不用傳一壘'
    ],
    correctIndex: 1,
    explanation: '「反手接球＋右腳踩煞車轉身傳一壘」是三壘手最帥氣也最實用的美技！多練習踩穩煞車再傳球，才不會往界外滑出去丟歪喔！'
  },
  {
    id: '3B-28', position: '3B', title: '兩人出局一二壘有人，接到三壘滾地球',
    outs: 2, bases: { first: true, second: true, third: false }, inningContext: '6局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '兩出局一二壘有人，三壘滾地球' }, concept: '兩人出局直接踩三壘壘包封殺二壘跑者最簡單！',
    question: '兩人出局、一二壘有人，你接到三壘滾地球！看到三壘壘包就在你旁邊，這時需要長傳去一壘嗎？',
    options: [
      '一定要長傳一壘',
      '不用！直接自己踩一下三壘壘包就能封殺二壘跑者，抓下第 3 個出局數結束這半局！',
      '要傳去二壘',
      '要傳去本壘'
    ],
    correctIndex: 1,
    explanation: '記住「一二壘有人時三壘就是封殺壘包」！已經兩人出局了，直接自己踩三壘比長傳一壘快又零失誤風險！'
  },
  {
    id: '3B-29', position: '3B', title: '三壘有跑者，打者擊出外野深遠高飛球被接殺',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野深遠飛球，三壘跑者準備 Tag up' }, concept: '三壘手站在三壘旁看跑者有沒有「提早離壘偷跑」',
    question: '一人出局三壘有人，打者打出中外野高飛球。中外野手正在追球時，站在三壘壘包旁的三壘手可以順便做什麼很聰明的事？',
    options: [
      '站在三壘看天空不管跑者',
      '緊盯著三壘跑者的腳有沒有一直踩在三壘壘包上！萬一中外野手還沒接到他就提早跑了，立刻大喊叫隊友傳回三壘踩壘申訴他出局！',
      '跑去中外野幫忙',
      '拉住跑者的衣服'
    ],
    correctIndex: 1,
    explanation: '（當然不能用手拉跑者喔！）只要用眼睛盯住三壘跑者的腳，如果他太心急提前離壘，接殺後叫外野手把球傳回三壘踩一下，裁判就會判他出局！'
  },
  {
    id: '3B-30', position: '3B', title: '當打者是左打者又擺出短打時，三壘手要站多前面？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '無人出局一壘有人，對方準備短打' }, concept: '在投手投出球時逐步往前壓迫，準備衝上去抓三壘側短打',
    question: '無人出局一壘有人，對方明顯要短打護送跑者上二壘。三壘手應該站得比平常更前面一點嗎？',
    options: [
      '退到外野草皮',
      '是的！站到內野紅土前端一點（稍微趨前），打者一旦擺出短棒就立刻往前衝準備接球，但還是要小心萬一打者收打變強襲球！',
      '站到捕手後面',
      '站在二壘壘包'
    ],
    correctIndex: 1,
    explanation: '防短打時適度往前站幾步能更快接到短打球！但記得不要站太近（避免對手收打「假短打真揮擊」打到自己），保持反應安全距離也很重要！'
  },
  {
    id: '3B-31', position: '3B', title: '二壘有人，打者打出左外野安打回傳本壘時',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打，二壘跑者衝本壘' }, concept: '左外野回傳本壘通常由三壘手（或游擊手）擔任 Cut-off，聽從捕手指揮',
    question: '一人出局二壘有人，打者打出左外野一壘安打，二壘跑者衝向本壘，教練安排「三壘手」去擔任本壘轉傳手（Cut-off）。這時你該站在哪裡？',
    options: [
      '留在三壘壘包不動',
      '移動到「左外野手與本壘之間的直線上（大約本壘前 15 公尺）」，高舉雙手並聽捕手喊「放球！」或「Cut！」',
      '跑去一壘',
      '跑去右外野'
    ],
    correctIndex: 1,
    explanation: '當球從左外野直傳本壘時，三壘手常常就是距離傳球線最近的本壘轉傳手（此時由游擊手或投手注意三壘）！高舉雙手給左外野手當準星，聽捕手喊聲動作！'
  },
  {
    id: '3B-32', position: '3B', title: '不小心漏接一顆滾地球，球掉在旁邊一兩步',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '強襲球打中手套掉在腳邊' }, concept: '先低頭把球撿起來看一壘，很多時候依然來得及',
    question: '三壘強襲球力道太大撞到手套彈掉在腳邊一步！打者正全力衝一壘。這時三壘手要？',
    options: [
      '覺得一定來不及就放棄不撿',
      '立刻把球撿起來看一眼打者，只要離一壘還有距離就果斷傳過去，強襲球通常都還來得及出局！',
      '踢球出界',
      '哭出來'
    ],
    correctIndex: 1,
    explanation: '球打得越強，就算從手套彈掉，打者才跑出沒幾步而已！立刻把球撿起來傳一壘，十次有七次都還來得及刺殺喔！'
  },
  {
    id: '3B-33', position: '3B', title: '兩人出局沒人在壘，對手打者點出突襲短打（偷點）',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '腳程很快的打者偷點三壘方向' }, concept: '抓腳程快的偷點球，全力衝刺接穩快傳一壘',
    question: '兩人出局沒人在壘，對方跑得超快的開路先鋒突然在兩好球前偷點向三壘！這球滾得很快，三壘手應該？',
    options: [
      '慢慢跑過去撿',
      '全力衝向前接住（如果球已經快停了要用最快動作順手撈起並穩住重心），立刻傳一壘抓這個快腿打者！',
      '叫捕手來撿',
      '跑回休息區'
    ],
    correctIndex: 1,
    explanation: '面對突襲短打就是比誰跑得快！第一時間啟動衝過去，接穩球後用最快的墊步傳一壘，就能把對手的偷點戰術化解掉！'
  },
  {
    id: '3B-34', position: '3B', title: '對方的三壘教練一直大喊指揮跑者，影響我聽隊友聲音嗎？',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '場邊加油聲與三壘指導員聲音很大' }, concept: '守備時專注聽「捕手」和「自己隊友」的聲音',
    question: '比賽很緊張時，對方三壘指導員和觀眾席的加油聲都很大聲。我們自己守備隊友之間要怎麼溝通才聽得到？',
    options: [
      '小聲悄悄話',
      '用力大喊出來（例如大喊「My ball!」「三壘！」「一壘！」），而且要清楚喊對方的名字或壘包名稱！',
      '都不講話用比的',
      '戴耳機'
    ],
    correctIndex: 1,
    explanation: '大聲喊聲不只是為了讓隊友聽到，還能展現整支社區棒球隊的氣勢！越大聲、越清楚，大家就越不容易出錯！'
  },
  {
    id: '3B-35', position: '3B', title: '一壘有人、一壘方向滾地球（三壘手在幹嘛？）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘方向滾地球' }, concept: '沒輪到自己接球時也要回到三壘壘包守好（防暴傳與跑者搶攻）',
    question: '一壘有人，打者打出一壘方向滾地球，一壘手與游擊手正忙著抓雙殺。這時候三壘手在場上要做什麼？',
    options: [
      '站回三壘壘包守好！萬一雙殺傳丟了，一壘跑者就不會趁亂多跑上三壘',
      '跑去一壘旁邊看熱鬧',
      '蹲在地上綁鞋帶',
      '跑去外野'
    ],
    correctIndex: 0,
    explanation: '記住：「只要打出去的球沒有往三壘來，三壘手第一件事就是回到三壘壘包站好！」這是保護三壘最基本的習慣！'
  },
  {
    id: '3B-36', position: '3B', title: '投出暴投球且「二壘有跑者」衝三壘',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '暴投漏到後面，二壘跑者衝三壘' }, concept: '立刻衝回三壘壘包準備接捕手傳來的球觸殺二壘跑者',
    question: '二壘有跑者，投手投出提前落地的球漏到捕手後面，二壘跑者看到立刻衝向三壘！三壘手看到這情況要馬上？',
    options: [
      '站在原地等二壘跑者自己跑上來',
      '立刻衝回三壘壘包對準本壘張開雙手大喊「三壘！」，準備接捕手的傳球觸殺他！',
      '跑去一壘',
      '跑去本壘跟捕手撿球'
    ],
    correctIndex: 1,
    explanation: '捕手撿到漏球後會立刻抬頭看三壘，如果你早一步站在三壘大喊「三壘！」並張開手套，捕手就有信心把球傳過來抓到這個偷跑的跑者！'
  },
  {
    id: '3B-37', position: '3B', title: '不死三振時三壘手需要注意什麼？',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩出局不死三振，捕手撿球傳一壘' }, concept: '大喊提醒捕手傳一壘，同時防範二壘跑者趁傳衝三壘',
    question: '兩人出局二壘有人，打者揮棒落空形成不死三振，捕手要傳一壘抓打者！此時三壘手要做好什麼準備？',
    options: [
      '什麼都不用做',
      '大喊提醒捕手「傳一壘！」，同時回到三壘壘包看著二壘跑者，如果捕手沒傳好就準備攔他！',
      '走回休息區',
      '去一壘看熱鬧'
    ],
    correctIndex: 1,
    explanation: '提醒捕手「傳一壘！」拿第 3 個出局數最重要，同時站回三壘以防萬一，這就是有觀念的球員！'
  },
  {
    id: '3B-38', position: '3B', title: '接三壘高彈跳球要退後還是往前迎？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '高彈跳球往三壘飛來' }, concept: '挑好彈跳點（剛落地彈起時或最高點），千萬不要接「正在半高要彈不彈的尷尬點」',
    question: '打者打出一記在三壘前面彈得很高的滾地球。三壘手接高彈跳球時，什麼位置最容易接穩？',
    options: [
      '閉眼站在半高點等球自己掉進手套',
      '往前幾步在它剛彈起來的低點接，或是退一兩步等它過了最高點降下來時在胸前穩穩接住！',
      '跳起來用頭頂',
      '等它滾出界外'
    ],
    correctIndex: 1,
    explanation: '接滾地球最怕「不好抓的半彈跳（Short hop 以外的尷尬高度）」，主動決定往前衝在低點接，或者退一步等球掉下來接，就能穩穩接進手套！'
  },
  {
    id: '3B-39', position: '3B', title: '三壘手衝前處理短打球時，一壘跑者已經起跑盜二壘',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '一壘有人短打，三壘手撿球' }, concept: '一壘跑者太快通常抓不到二壘，穩穩傳一壘比較安全',
    question: '一壘有人打者點出短打球到三壘側，你衝前撿球時，聽到捕手大喊「一壘！一壘！」，因為一壘跑者起跑超快已經快到二壘了。這時應該？',
    options: [
      '硬丟去二壘賭賭看',
      '聽捕手的喊聲果斷傳向一壘，穩穩抓下打者這個出局數！',
      '把球抱在懷裡',
      '丟向三壘'
    ],
    correctIndex: 1,
    explanation: '不要貪心硬丟去二壘！如果二壘抓不到變成無人出局一二壘有人就麻煩了；傳一壘穩穩拿一個出局數才是正確的守備選擇！'
  },
  {
    id: '3B-40', position: '3B', title: '三壘手穿護具嗎？或需要什麼裝備保護自己？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '基本安全觀念',
    ball: { type: 'none', from: '3B', to: '3B', label: '三壘手安全準備' }, concept: '三壘球速快，專注度與手套尺寸/保護最重要',
    question: '因為三壘手面對的球速很快，為了讓自己守備更安全、接球更穩，每次守三壘前要檢查什麼？',
    options: [
      '手套有沒有綁緊、鞋子鞋帶有沒有綁好（不踩到鞋帶跌倒）、心情專注看著打者！',
      '有沒有帶零食',
      '帽子有沒有反戴',
      '手套要拿最小號的'
    ],
    correctIndex: 0,
    explanation: '綁好鞋帶、檢查手套線、每球都全神貫注盯著打者擊球瞬間，就能保護自己安全又接出漂亮的好球！'
  },
  {
    id: '3B-41', position: '3B', title: '二壘有人，打者打出一二壘間滾地球，二壘跑者跑去三壘了',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘滾地球傳一壘，二壘跑者跑上三壘' }, concept: '隨時回三壘看住跑者（一壘手刺殺後萬一跑者衝本壘就快傳本壘）',
    question: '一人出局二壘有人，打者打出二壘滾地球，二壘手傳一壘刺殺了打者，同時二壘跑者趁機跑上了三壘。這時候守三壘的你注意要防範什麼？',
    options: [
      '注意跑者踩三壘後有沒有「繞過三壘偷衝本壘」！如果有，立刻大喊叫一壘手傳本壘！',
      '走回休息區',
      '跟三壘跑者擊掌',
      '閉眼休息'
    ],
    correctIndex: 0,
    explanation: '在國小比賽中，很多跑者上三壘發現沒人注意就會直接轉彎衝回本壘得分！三壘手要大聲提醒隊友看管好跑者，讓他乖乖停在三壘！'
  },
  {
    id: '3B-42', position: '3B', title: '一壘有人、無人出局，打者打出一顆「在投手與三壘間」的慢滾地球',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '投手丘左側慢滾地球' }, concept: '誰離球近且正面朝向傳球目標誰處理，大喊「My ball!」',
    question: '無人出局一壘有人，打者打出介於投手和三壘手之間的慢滾地球，你衝上來接得剛剛好，面向一壘或二壘都很順，但投手也跑過來了。這時你該？',
    options: [
      '大聲喊「My ball! My ball!」讓投手讓開，你接球後順勢傳向二壘或一壘！',
      '兩個人一起撲下去撞在一起',
      '停下來讓給投手自己再轉身',
      '跑去左外野'
    ],
    correctIndex: 0,
    explanation: '三壘手是專門練習接滾地球和傳球的內野手，而且往旁邊衝上來時身體比投手更容易看清楚二壘與一壘！大聲喊「My ball!」搶下來處理就對了！'
  },
  {
    id: '3B-43', position: '3B', title: '兩人出局三壘有人，投手投出故意四壞球（或保送）後',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '6局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '保送打者上一壘' }, concept: '保送是活球，一樣要確認三壘跑者沒有偷跑',
    question: '兩人出局三壘有人，投手投出第 4 個壞球保送打者上一壘，大家準備迎接下一位打者。三壘手在三壘旁這時候要注意什麼？',
    options: [
      '背對三壘跑者聊天',
      '眼神依然要注意三壘跑者有沒有踩在三壘上，等捕手把球穩穩傳回投手丘才算安全！',
      '跑去一壘',
      '坐下來'
    ],
    correctIndex: 1,
    explanation: '保送一樣是活球（比賽沒有暫停）！保持眼神注意三壘跑者，才能防止對手偷跑本壘得分喔！'
  },
  {
    id: '3B-44', position: '3B', title: '當一壘手傳球給三壘夾殺或抓跑者（但傳偏了一點）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局下・平手',
    ball: { type: 'throw', from: '1B', to: '3B', label: '一壘手傳三壘偏到界外' }, concept: '保住球第一！跳起來或橫移把球攔下來不讓球漏到左外野',
    question: '隊友從一壘長傳三壘想抓偷跑的二壘跑者，球傳得有點偏高偏外。這時候三壘手應該？',
    options: [
      '踩死在三壘壘包上看球飛過去',
      '立刻離開壘包把球接下來！就算抓不到跑者，只要球不漏到後面去，跑者就不敢繼續衝本壘得分！',
      '跳起來躲開',
      '生氣大叫'
    ],
    correctIndex: 1,
    explanation: '跟一壘手一樣的觀念：「先把球接下來擋住比什麼都重要！」一旦球漏到三壘後方牆邊，跑者就會直接跑回本壘得分了！'
  },
  {
    id: '3B-45', position: '3B', title: '打者打成三壘側邊界外高飛球，快飛到觀眾席或休息區',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: '3B', label: '快飛出休息區的界外飛球' }, concept: '安全第一！不要為了接一顆界外球摔進休息區或撞上護欄',
    question: '打者打出一記三壘界外高飛球，落點看起來快要掉進場外的休息區（Dugout）或護欄外了。身為國小社區棒球員，追球時最要注意什麼？',
    options: [
      '閉著眼睛跳進休息區裡面接',
      '盡力去追，但快到護欄或牆壁前一定要看清楚並減速，絕對不要冒險摔進休息區受傷！安全永遠第一！',
      '爬上圍牆接',
      '叫教練去接'
    ],
    correctIndex: 1,
    explanation: '接殺一個界外球很帥，但「平安健康打完比賽」才是最重要的！快到護欄或板凳時一定要先看路減速保護自己喔！'
  },
  {
    id: '3B-46', position: '3B', title: '平手時「守線（Guarding the line）」的概念',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '6局下・平手',
    ball: { type: 'none', from: '3B', to: '3B', label: '六局下平手兩人出局前，三壘手稍微靠近邊線' }, concept: '不要被打出沿著三壘白線的二壘安打（長打）',
    question: '比賽最後一局平手時，教練偶爾會叫三壘手「站靠近三壘邊線一點（守線）」，為什麼呢？',
    options: [
      '因為三壘邊線草皮比較好踩',
      '為了守住「沿著三壘白線滾過去的二壘安打」！一壘安打沒關係，不能讓對方輕易打出長打上二壘！',
      '為了離三壘指導員近一點',
      '方便走回休息區'
    ],
    correctIndex: 1,
    explanation: '沿著三壘邊線滾過去的球很容易一路滾到左外野角落變成二壘安打！站靠近線邊一點點，就能把長打變成出局數！'
  },
  {
    id: '3B-47', position: '3B', title: '三壘手接到滾地球後發現「一壘沒人」（例如一壘手衝去追球了）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘滾地球，或一壘手剛跑離壘包' }, concept: '傳球前一定要確認一壘壘包上有隊友舉起手套接球',
    question: '你接到三壘滾地球抬起頭準備長傳一壘，這是一定要先看清楚什麼才能把球丟出去？',
    options: [
      '看清楚一壘壘包上有隊友（一壘手、二壘手或投手）站好並舉起手套對著你',
      '不用看，憑記憶丟去一壘位置',
      '看裁判的鞋子',
      '看太陽在哪裡'
    ],
    correctIndex: 0,
    explanation: '「看清楚接球目標再傳球」是減少暴傳的鐵則！只要看清楚一壘上有隊友的手套目標再出手，球就會像裝了導航一樣飛進他手套裡！'
  },
  {
    id: '3B-48', position: '3B', title: '遇到左打者把球「推打」向三壘方向',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '左打者推打出的三壘緩慢滾地球' }, concept: '左打者推打向三壘的球通常帶有點旋轉且沒那麼快，要主動迎前接穩',
    question: '左打者把球輕輕推打向三壘方向，球滾得比較慢還有一點往界外旋轉。三壘手應該怎麼處理？',
    options: [
      '站在後面等球滾過來',
      '快速往前衝迎球，雙手穩穩接進手套（注意球可能往右轉），墊步看準一壘用力傳過去！',
      '站在原地等裁判喊暫停',
      '直接傳給捕手'
    ],
    correctIndex: 1,
    explanation: '左打者推打向三壘通常球速較慢，所以三壘手一定要「迎前衝上去接」，如果等球滾過來打者早就安全上一壘了！'
  },
  {
    id: '3B-49', position: '3B', title: '在三壘接到強襲球後的傳球節奏',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '很強的正面滾地球' }, concept: '接完強襲球時間很夠，不用急著亂丟，深吸一口氣墊步傳準最重要',
    question: '打者打出一記超強的正面滾地球「啪！」一聲直接進你的手套，此時打者才剛跑出本壘沒幾步！你應該怎麼傳一壘？',
    options: [
      '緊張得亂甩一通結果傳到觀眾席',
      '告訴自己「時間很夠！」，腳步墊好、瞄準一壘手胸口穩穩傳過去就好！',
      '慢慢用走的走過去一壘',
      '拋一個大高球'
    ],
    correctIndex: 1,
    explanation: '強襲球雖然接起來很刺激，但它其實幫你省下了好多時間！只要深吸一口氣、踏穩腳步瞄準一壘手傳過去，就能輕鬆抓到出局數！'
  },
  {
    id: '3B-50', position: '3B', title: '三壘手在場上最重要的勇氣與精神',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後總結',
    ball: { type: 'none', from: '3B', to: '3B', label: '守備熱角的三壘手' }, concept: '勇敢擋下每一顆強襲球，保護球隊三壘門戶',
    question: '教練稱讚一位三壘手「守備超棒」，通常代表這位小朋友在場上做到了什麼？',
    options: [
      '每一球都閃得遠遠的',
      '不怕強襲球、每次都壓低重心準備好、積極衝前抓短打，而且長傳一壘既穩又準！',
      '只在三壘跟跑者聊天',
      '都不喊聲'
    ],
    correctIndex: 1,
    explanation: '勇敢站穩「熱角」、把每一顆飛來的球都擋在面前並穩穩傳向一壘，就是全隊最帥氣的三壘守護神！'
  }
);
