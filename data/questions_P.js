QUESTIONS.push(
  {
    id: 'P-1', position: 'P', title: '一壘方向滾地球的補位',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘方向滾地球' }, concept: '投手一壘補位',
    question: '無人出局、壘上無人，打者打出左邊還是一壘方向的滾地球，一壘手跑去接球了。身為投手的你，第一時間應該怎麼做？',
    options: [
      '趕快跑向一壘壘包外側準備接一壘手的傳球',
      '站在投手丘上幫一壘手加油',
      '跑去本壘後面看捕手',
      '跑去二壘壘包站著'
    ],
    correctIndex: 0,
    explanation: '只要一壘手離開一壘去接球，一壘壘包就沒有人了！投手要立刻往一壘方向跑，順著邊線外側進壘包給一壘手傳球，才不會來不及刺殺打者。'
  },
  {
    id: 'P-2', position: 'P', title: '投完球後的守備準備姿勢',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '投球出手後' }, concept: '投球後的守備準備（Follow through）',
    question: '你在投手丘把球投出去之後，接下來身體應該保持什麼姿勢最安全？',
    options: [
      '閉上眼睛希望打者揮棒落空',
      '雙腳站穩、手套舉在胸前，變成準備接球的守備姿勢',
      '轉身背對本壘走回投手板',
      '把手套垂在地上休息'
    ],
    correctIndex: 1,
    explanation: '投手離打者最近，球打過來非常快！投完球一定要雙腳著地站穩、手套舉在胸前保護自己並準備接強襲球，這是最重要的安全觀念。'
  },
  {
    id: 'P-3', position: 'P', title: '滾地球沒接到時要看隊友',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '穿過投手丘旁的滾地球' }, concept: '不勉強去撈後方隊友的球',
    question: '打者打出一記滾地球從你腳邊滾過去，游擊手就在你後面準備接球。這時候如果你已經來不及接，應該怎麼做？',
    options: [
      '硬伸手套去碰一下，就算碰歪也沒關係',
      '趕快縮腳或讓開，讓後面站好的游擊手穩穩接球傳雙殺',
      '大叫一聲嚇唬跑者',
      '躺在地上擋球'
    ],
    correctIndex: 1,
    explanation: '如果勉強用手套去碰，球很容易變向彈走，讓後面的二壘手或游擊手接不到！確定接不到時要讓開視線，讓後面準備好的內野手處理。'
  },
  {
    id: 'P-4', position: 'P', title: '暴投時衝向本壘補位',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '球提前落地彈到本壘後方' }, concept: '暴投時投手衝本壘補位',
    question: '三壘有跑者，你的球不小心提前落地彈到捕手後面，三壘跑者立刻往本壘衝！身為投手的你應該？',
    options: [
      '留在投手丘嘆氣',
      '全力衝向本壘，站在本壘板前接捕手傳來的球觸殺跑者',
      '跑去三壘壘包',
      '跑去一壘壘包'
    ],
    correctIndex: 1,
    explanation: '球漏到本壘後面時，投手距離本壘最近！要立刻衝到本壘板前面（注意不要擋在跑者撞過來的路線正中央），接捕手回傳的球壓低手套觸殺跑者。'
  },
  {
    id: 'P-5', position: 'P', title: '短打球下丘聽捕手指揮',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '投手前短打球' }, concept: '聽捕手喊聲決定傳哪裡',
    question: '一壘有人，打者點出一個投手前面的短打球。你跑過去撿起球時背對著壘包，應該聽誰的聲音決定傳一壘還是二壘？',
    options: [
      '聽觀眾席家長的加油聲',
      '聽捕手的喊聲（「一壘！」或「二壘！」）',
      '聽對方教練的聲音',
      '自己猜一個壘包丟過去'
    ],
    correctIndex: 1,
    explanation: '捕手面向整個球場，看得到一壘跑者跑多遠、二壘有沒有人補位！所以投手下丘撿短打球時，要聽捕手大聲喊「一壘！」或「二壘！」來做決定。'
  },
  {
    id: 'P-6', position: 'P', title: '右外野長打時的本壘後方補位',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠安打' }, concept: '外野長打時投手補位本壘後方',
    question: '一壘有人，打者打出右外野深遠安打，一壘跑者繞過二壘衝向本壘。投手這時候沒有要接轉傳球，應該跑到哪裡？',
    options: [
      '留在投手丘上觀看比賽',
      '跑到本壘後方遠一點的地方（與傳球成一直線）補位，防止球漏接',
      '跑到右外野幫忙追球',
      '跑到一壘旁邊站著'
    ],
    correctIndex: 1,
    explanation: '當外野手要把球長傳回本壘時，投手要擔任最後一道防線！跑到本壘後方約 10~15 公尺處補位，萬一球暴傳或捕手沒接穩，就能立刻擋下來。'
  },
  {
    id: 'P-7', position: 'P', title: '投手前高彈跳球要穩穩等還是衝',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '投手前高彈跳球' }, concept: '高彈跳球要衝前接或退後接清楚',
    question: '打者打了一個在投手丘前彈得很高的小飛彈跳球，打者腳程普通。你應該怎麼接才穩？',
    options: [
      '站在原地等球剛好彈到頭頂再跳起來接',
      '往前迎球在彈跳最高點前接住，或確認時間夠就穩穩接球後看清楚再傳一壘',
      '閉著眼睛伸出手套碰運氣',
      '用腳踢給游擊手'
    ],
    correctIndex: 1,
    explanation: '高彈跳球最怕球在頭頂高度不知道怎麼接！只要積極往前幾步在它彈高前接住，或看清楚落點雙手穩穩接進手套，就有充裕時間傳一壘刺殺。'
  },
  {
    id: 'P-8', position: 'P', title: '投出觸身球或保送後的動作',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局下・落後 1 分',
    ball: { type: 'none', from: 'P', to: 'HP', label: '四壞球保送打者' }, concept: '情緒穩定與迅速拿回比賽用球',
    question: '不小心投出四壞球保送讓打者上一壘了，身為社區棒球隊的投手，這時候最好的反應是？',
    options: [
      '生氣摔手套怪裁判好球帶太小',
      '深呼吸調整心情，穩穩接住捕手回傳的球，準備抓下一位打者',
      '站在投手丘一直看一壘的打者',
      '大聲抱怨隊友沒有幫你加油'
    ],
    correctIndex: 1,
    explanation: '國小棒球最重要的心理素質就是「投不好下一球再來」！保送只是讓一個人上壘，只要冷靜深呼吸、準備好下一球，一個滾地球就能抓出局甚至雙殺。'
  },
  {
    id: 'P-9', position: 'P', title: '投手前滾地球傳一壘的力道',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '投手正面滾地球' }, concept: '距離近時要看準再傳，不亂丟猛球',
    question: '打者打出投手正面滾地球，你輕鬆接進手套，打者才剛跑出一半，距離一壘還有很遠。你應該怎麼傳給一壘手？',
    options: [
      '用盡全身吃奶的力氣猛丟過去',
      '看準一壘手的手套目標，墊步穩穩傳到他胸口位置',
      '隨便往一壘方向拋過去就好',
      '一直跑過去撞一壘手'
    ],
    correctIndex: 1,
    explanation: '在國小比賽中，投手接到正面滾地球最常發生「太緊張用力過猛造成暴傳」！距離只有十幾公尺，時間很夠時只要對準一壘手胸口穩穩傳過去最安全。'
  },
  {
    id: 'P-10', position: 'P', title: '一三壘有人滾地球的優先選擇（領先時）',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '4局上・領先 3 分',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '投手正面滾地球' }, concept: '一人出局優先抓雙殺',
    question: '領先 3 分、一人出局一三壘有人，打者打出投手正面滾地球。你接球後應該優先傳向哪裡？',
    options: [
      '傳向二壘抓雙殺（1-6-3 或 1-4-3）直接結束這半局',
      '傳向三壘看看跑者有沒有回來',
      '把球抱在身上不動',
      '慢慢走去一壘'
    ],
    correctIndex: 0,
    explanation: '領先 3 分且一人出局時，傳二壘啟動雙殺可以直接拿 2 個出局數結束半局！只要雙殺成功，三壘跑者就算跑回本壘也不算分喔！'
  },
  {
    id: 'P-11', position: 'P', title: '內野高飛球時投手的責任',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'P', label: '投手丘與本壘之間的高飛球' }, concept: '把內野高飛球讓給視野更好的內野手或捕手',
    question: '打者把球打成投手丘旁邊的高飛球，捕手跟三壘手都一邊喊「My ball!」一邊跑過來。這時候投手通常應該？',
    options: [
      '推開隊友搶著接',
      '大聲喊出誰來接，只要捕手或內野手喊聲了就讓開並退到旁邊保護',
      '站在原地低頭',
      '跑去外野'
    ],
    correctIndex: 1,
    explanation: '內野手和捕手每天都在練習接高飛球，把握度通常比投手高。當捕手或三壘手、一壘手大喊「My ball!」時，投手要立刻閃開路線讓隊友接球，避免相撞！'
  },
  {
    id: 'P-12', position: 'P', title: '一壘手衝上來撿短打球時的補位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘線邊短打球' }, concept: '一壘線邊短打球誰離近誰處理',
    question: '打者把球點到一壘線邊，一壘手已經大喊「My ball!」衝上去接球了，二壘手也正跑去一壘補位。這時投手應該？',
    options: [
      '跟一壘手一起衝去搶同一顆球',
      '閃開傳球路線，並觀察一壘或二壘需不需要補位',
      '坐在投手丘上休息',
      '跑去左外野'
    ],
    correctIndex: 1,
    explanation: '兩個人同時搶同一顆短打球很容易撞在一起！聽到一壘手喊聲後，投手就立刻煞車讓一壘手接，同時注意不要擋到一壘手傳球給補位隊友的路線。'
  },
  {
    id: 'P-13', position: 'P', title: '左外野深遠安打（一壘有人）的補位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深遠二壘安打' }, concept: '球在左半邊時投手補位三壘後方',
    question: '一壘有人，打者打出左外野深遠長打，一壘跑者正全力衝向三壘。此時沒有傳球任務的投手應該往哪裡補位？',
    options: [
      '往三壘後方延長線移動（或視三壘/本壘威脅保護三壘後方）',
      '往一壘跑',
      '站在投手丘上',
      '跑去中外野'
    ],
    correctIndex: 0,
    explanation: '當跑者主要目標是搶三壘、球從左外野回傳三壘時，左外野手正在追球沒辦法補位三壘，這時候投手就要聰明地跑到三壘後方幫忙補位喔！'
  },
  {
    id: 'P-14', position: 'P', title: '牽制一壘前的確認動作',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '準備牽制一壘' }, concept: '退板或轉身牽制一壘要看清楚隊友',
    question: '一壘有跑者離壘很遠，你想牽制一壘，但發現一壘手這時候剛好還沒回到一壘壘包旁邊。你應該？',
    options: [
      '不管怎樣還是用力丟向一壘壘包',
      '先退離投手板，絕對不把球傳向沒人在的壘包',
      '直接把球丟到界外',
      '閉著眼睛丟'
    ],
    correctIndex: 1,
    explanation: '牽制前一定要用餘光確認一壘手已經在壘包旁準備接球！如果沒人接球就丟出去，球會直接滾到外野讓跑者輕鬆上二壘甚至三壘。'
  },
  {
    id: 'P-15', position: 'P', title: '滿壘時面對本壘強迫進壘',
    outs: 1, bases: { first: true, second: true, third: true }, inningContext: '6局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '滿壘時投手前滾地球' }, concept: '滿壘時本壘也是封殺狀態（傳本壘只要踩本壘）',
    question: '六局上平手、一人出局滿壘，打者打出投手正面滾地球。接球後捕手大喊「本壘！」，你傳本壘的原因是？',
    options: [
      '因為滿壘時三壘跑者必須強迫跑回本壘，捕手只要接球踩本壘就能輕鬆封殺，還能再傳一壘拼雙殺',
      '因為本壘板比較大',
      '因為一壘手不在家',
      '因為捕手喜歡接球'
    ],
    correctIndex: 0,
    explanation: '滿壘時「每個壘包都是強迫進壘」！投手接到正面滾地球先傳給本壘的捕手（1-2-3 雙殺），捕手只要踩本壘就出局了，不需要觸殺，還能阻止對方得分！'
  },
  {
    id: 'P-16', position: 'P', title: '一壘手接球後投手踩一壘的正確邊緣',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・領先 2 分',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘手右側滾地球' }, concept: '投手補位踩一壘內側以策安全',
    question: '你衝向一壘補位接一壘手的傳球時，為了避免和全力衝刺的打跑者撞在一起，腳應該踩一壘壘包的哪一邊？',
    options: [
      '踩在壘包正中央擋住跑者',
      '踩在壘包界內側（靠近投手丘這邊），把外側留給跑者跑過去',
      '踩在界外區',
      '跳過壘包不踩'
    ],
    correctIndex: 1,
    explanation: '安全第一！打跑者會踩壘包外側（橘色安全壘包／界外壘包），投手補位時要踩白色壘包（界內壘包）的內側緣，接球後順勢往內野方向閃開，才不會撞傷彼此。（實務上也常放兩個白色壘包區分界內與界外）'
  },
  {
    id: 'P-17', position: 'P', title: '一壘有人兩出局的滾地球處理',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '兩人出局投手前滾地球' }, concept: '兩人出局傳最近、最穩的一壘',
    question: '兩人出局、一壘有人，打者打出投手前滾地球。這時候你要傳二壘還是傳一壘？',
    options: [
      '傳一壘或二壘都可以，但通常傳正面面對的一壘最快最穩',
      '一定要傳三壘',
      '一定要先傳本壘',
      '自己跑去觸殺一壘跑者'
    ],
    correctIndex: 0,
    explanation: '已經兩人出局了，只要再抓 1 個出局數就結束這半局！接球後看清楚正面的一壘手穩穩傳過去刺殺打者，是最簡單也最不容易失誤的選擇。'
  },
  {
    id: 'P-18', position: 'P', title: '打者點成投手前小飛球（短打失敗）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '短打點成小飛球' }, concept: '短打接殺後迅速看一壘跑者是否離壘',
    question: '無人出局一壘有人，打者想短打卻點成一個小飛球，你衝上去在球落地前直接接殺了！接下來馬上要看哪裡？',
    options: [
      '直接走回投手丘',
      '立刻看一壘跑者有沒有離壘太遠，如果跑太遠就快傳一壘抓雙殺',
      '把球丟給裁判',
      '跑去外野慶祝'
    ],
    correctIndex: 1,
    explanation: '打者短打時，一壘跑者常常已經起跑衝向二壘！投手飛撲或衝前接殺短打小飛球後，立刻轉頭看一壘，常有機會輕鬆傳一壘抓到回不去的一壘跑者完成雙殺！'
  },
  {
    id: 'P-19', position: 'P', title: '三壘有人兩出局暴投球沒滾遠',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '變化球落地彈在捕手面前一點點' }, concept: '跑本壘補位時注意捕手是否已擋住球',
    question: '三壘有人，你的球提前落地但捕手漂亮地用身體擋在面前，三壘跑者不敢跑回三壘了。此時你已經往本壘跑了兩步，應該？',
    options: [
      '繼續衝過去撞捕手',
      '放慢腳步等捕手把球傳回來，順便提醒三壘跑者回去',
      '大叫三壘手跑來本壘',
      '把球踢走'
    ],
    correctIndex: 1,
    explanation: '看到捕手成功把球擋在身前，代表危機解除了！這時就不用繼續衝向本壘，只要準備接捕手傳回來的球就好。'
  },
  {
    id: 'P-20', position: 'P', title: '滾地球偏三壘側時投手的判斷',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘與投手丘之間的慢滾地球' }, concept: '三壘滾地球有誰接得更好',
    question: '打者打出三壘與投手丘之間的緩慢滾地球，三壘手正正面衝上來接。如果你離球比較遠、接球後身體會背對一壘，應該？',
    options: [
      '硬去搶球，就算背對一壘再轉身丟',
      '讓正面朝向一壘的三壘手去接球傳一壘，因為他視野最好、傳球最順',
      '用腳把球踢出界',
      '坐在草地上'
    ],
    correctIndex: 1,
    explanation: '三壘手衝上來接球時，身體剛好順勢面向一壘；投手如果硬去撈，接球後反而背對一壘很難傳。只要聽到三壘手喊「My ball!」就讓給三壘手處理。'
  },
  {
    id: 'P-21', position: 'P', title: '投手補位一壘的跑動路線（香蕉路線）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘方向滾地球' }, concept: '香蕉曲線跑向一壘外側，方便接球',
    question: '投手跑向一壘補位時，教練常說要跑「香蕉路線（先往線邊跑再彎進來）」，而不是直接斜線衝到壘包正上方，為什麼？',
    options: [
      '因為香蕉很好吃',
      '這樣身體才會平行於一壘線、面對一壘手，接球踩壘才看得清楚也不會撞到跑者',
      '這樣跑比較慢可以休息',
      '為了躲避太陽'
    ],
    correctIndex: 1,
    explanation: '先跑到一壘線旁約 3~4 公尺處再沿著邊線平行跑向一壘，眼睛能一直盯著一壘手與來球，接球踩壘最穩，也絕對不會和跑者撞在一起！'
  },
  {
    id: 'P-22', position: 'P', title: '一二壘有人時夾殺的補位',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'P', to: '2B', label: '二壘跑者被夾殺在二三壘之間' }, concept: '夾殺時沒有參與的投手要看顧其他壘包',
    question: '二壘跑者在二三壘之間被游擊手與三壘手夾殺，此時一壘跑者趁亂想偷跑上二壘！沒有拿球的投手這時要注意什麼？',
    options: [
      '跟著大家一起去追二三壘間的跑者',
      '大聲提醒內野手注意一壘跑者，或幫忙補位空出來的二壘/三壘後方',
      '低頭看鞋子',
      '走回休息區喝水'
    ],
    correctIndex: 1,
    explanation: '夾殺時常常發生「前面在抓一個，後面跑者偷偷多進一個壘包」！投手可以大聲提醒隊友「注意一壘跑者！」，必要時也能去補位空的壘包。'
  },
  {
    id: 'P-23', position: 'P', title: '三壘滾地球暴傳一壘時的投手反應',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'throw', from: '3B', to: '1B', label: '三壘手傳一壘偏高暴傳' }, concept: '比賽中隨時保持警戒',
    question: '三壘手傳向一壘時不小心傳偏了，一壘手漏接，捕手和右外野手趕去追球。這時在投手丘上的你應該注意什麼？',
    options: [
      '什麼都不管，原地看戲',
      '留意二壘壘包有沒有人補位（游擊手或二壘手），或準備接外野回傳球控制打者不讓他跑上三壘',
      '跑去跟三壘手聊天',
      '坐在投手板上'
    ],
    correctIndex: 1,
    explanation: '球一旦傳偏變成活球危機，全隊 9 個人都要動起來！投手要注意場上局勢，幫忙補位空著的壘包（如二壘或本壘方向），不讓打者趁亂跑更遠。'
  },
  {
    id: 'P-24', position: 'P', title: '觸擊球滾在邊線上（界內還是界外）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '沿著三壘界外線緩慢滾動的球' }, concept: '明顯往界外滾的球不要急著碰',
    question: '打者點出一顆沿著三壘線邊滾動的超慢速短打球，看起來球已經準備要滾出界外了。如果你衝過去看這顆球，應該怎麼做？',
    options: [
      '趕快在界內區把它抓起來，這樣就算安打',
      '如果球明顯會滾出界外，就跟在旁邊「等它滾出界外」再撿，讓它變成界外球好球數加一',
      '用手把球撥進界內',
      '用腳踩住球'
    ],
    correctIndex: 1,
    explanation: '如果球自己會滾出界外，就免費送我們一顆好球（或讓打者再點一次）！除非球已經停在界內不會動，否則千萬別急著在界內撿一顆快滾出界外的球。'
  },
  {
    id: 'P-25', position: 'P', title: '二壘有人時投球前的看管（牽制節奏）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'none', from: 'P', to: '2B', label: '二壘跑者一直大步離壘' }, concept: '變換節奏與看一眼二壘',
    question: '二壘有人，你發現二壘跑者每次都在你準備投球時一直往三壘跳很遠，想偷盜三壘。你可以怎麼做來阻止他？',
    options: [
      '都不看他，閉著眼睛趕快投球',
      '踏上投手板後偶爾轉頭看二壘一眼、變換停頓秒數，或和游擊手/二壘手配合退板牽制二壘',
      '大聲罵跑者不准跑',
      '直接走下投手丘'
    ],
    correctIndex: 1,
    explanation: '不要讓跑者猜到你的投球節奏！踏板後轉頭看一眼二壘、或偶爾變換停頓時間，就能讓二壘跑者不敢離壘太遠。'
  },
  {
    id: 'P-26', position: 'P', title: '平手最後一局三壘有人滾地球',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '六局下平手，投手正面滾地球' }, concept: '最後一局平手時，要盯住三壘跑者守住再見分',
    question: '六局下平手（再失 1 分就再見輸球）、一人出局三壘有人。打者打出投手正面滾地球，你接球後第一眼要看誰？',
    options: [
      '看右外野手',
      '立刻看三壘跑者有沒有往本壘衝！有衝就傳本壘，沒衝就眼神逼退他再穩穩傳一壘',
      '看記分板',
      '直接傳一壘不管三壘跑者'
    ],
    correctIndex: 1,
    explanation: '平手的最後一局，三壘跑者回來比賽就結束了！投手接球後一定要先看三壘跑者（或聽捕手喊「本壘！」），如果他衝出來就傳本壘觸殺他；沒跑就逼他退回三壘再傳一壘拿第 2 個出局數。'
  },
  {
    id: 'P-27', position: 'P', title: '一壘有人時投手踏板後的固定式投球（Set Position）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '壘上有人採用固定式投球' }, concept: '固定式投球一定要完全停頓才不會投手犯規',
    question: '一壘有跑者時，投手改用固定式投球（Set Position）。雙手合球收到胸前之後，要注意什麼才不會被裁判抓「投手犯規（Balk）」？',
    options: [
      '身體可以一直扭來扭去',
      '雙手合起後要完全靜止停頓至少約 1 秒，再穩穩抬腳投球',
      '只要跑者動了就可以直接丟向本壘一半停下來',
      '可以假裝投球騙一壘跑者'
    ],
    correctIndex: 1,
    explanation: '壘上有人時，固定式投球「一定要完全停頓」！如果在沒有停頓的狀況下直接投球，裁判就會判投手犯規，讓一壘跑者免費進上二壘喔！'
  },
  {
    id: 'P-28', position: 'P', title: '對左打者時一壘方向平飛球',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '強勁一壘滾地球' }, concept: '不管球多強，只要一壘手去接球就要補位',
    question: '左打者拉打出一記很強勁的一壘方向滾地球，一壘手飛撲攔下來了，但人還倒在地上。此時投手跑到一壘補位有什麼幫助？',
    options: [
      '沒什麼幫助，因為一壘手自己爬起來踩就好',
      '非常關鍵！因為一壘手倒在地上爬不起來，只能把球傳給已經跑到一壘補位的投手完成刺殺',
      '可以幫一壘手拍拍衣服',
      '沒事做'
    ],
    correctIndex: 1,
    explanation: '很多時候一壘手撲接成功後離壘包很遠又倒在地上，全靠投手第一時間衝去一壘補位接球，才能把原本的安打變成漂亮的刺殺！'
  },
  {
    id: 'P-29', position: 'P', title: '打者擊出三游間強襲球穿過內野',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '穿越三游間的左外野一壘安打' }, concept: '球穿出外野後投手注意不要擋住內野回傳',
    question: '打者打出穿越三游間的一壘安打，球滾到左外野。這時候投手在場上應該做什麼？',
    options: [
      '站在二壘與投手丘中間擋路',
      '退到投手丘後方注意場上跑者動向，準備下一個補位任務（如本壘或三壘後方）',
      '跑去一壘看打者',
      '坐下來喝水'
    ],
    correctIndex: 1,
    explanation: '確定球穿出去了，投手要保持警覺觀察打者有沒有想多跑二壘，並且隨時準備在隊友長傳時擔任後方補位。'
  },
  {
    id: 'P-30', position: 'P', title: '兩出局滿壘的投球與守備心態',
    outs: 2, bases: { first: true, second: true, third: true }, inningContext: '5局上・領先 2 分',
    ball: { type: 'none', from: 'P', to: 'HP', label: '兩出局滿壘危機' }, concept: '兩出局滿壘所有壘包都有封殺，放心投進好球帶',
    question: '兩人出局、滿壘，球數兩好三壞，你覺得好緊張！這時候應該抱持什麼觀念來投下一球？',
    options: [
      '故意投太偏的壞球保送送對方一分',
      '大膽投進好球帶讓打者揮擊，因為兩出局只要打出任何滾地球或飛球，抓到一個出局數就結束了！',
      '希望裁判幫忙判好球',
      '一直牽制三壘'
    ],
    correctIndex: 1,
    explanation: '兩出局滿壘時，「任何一個出局數」就能化解所有危機！千萬不要害怕被打而投出保送免費送分，相信身後的 8 位守備隊友，大膽進攻好球帶！'
  },
  {
    id: 'P-31', position: 'P', title: '投手接殺正面平飛球後（一壘有人）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'P', label: '投手正面平飛球被接殺' }, concept: '接殺平飛球後立刻看離壘的跑者抓雙殺',
    question: '無人出局一壘有人，打者打出正對投手的平飛球，你反應超快直接接殺在手套裡！接下來立刻要做的動作是？',
    options: [
      '開心地跳起來轉一圈',
      '馬上轉頭看一壘跑者！如果他已經跑離一壘很遠，立刻傳給一壘手完成雙殺',
      '把球丟給捕手',
      '把球放進口袋'
    ],
    correctIndex: 1,
    explanation: '平飛球速度很快，跑者常常以為會變安打就跑出去好幾步！接殺平飛球後「馬上檢查離壘的跑者」，是最容易抓到免費雙殺的機會！'
  },
  {
    id: 'P-32', position: 'P', title: '短打球滾在投手丘前草皮與紅土交界',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '停在草皮上的超慢短打球' }, concept: '球滾得很慢時不能用單手隨便撈',
    question: '打者點出一個幾乎快停在草皮上的慢速短打球，你要衝上去徒手抓球還是雙手接球？',
    options: [
      '速度還來得及且球快停下來時，若使用手套＋另一手穩穩「兩手抓進手套」或看準地面球再傳一壘最保險',
      '閉著眼睛用踢的',
      '等球自己滾回來',
      '跑過去假裝沒看到'
    ],
    correctIndex: 0,
    explanation: '國小比賽中，「徒手抓滾地球（Barehand）」很容易把球撥飛！除非打者快到一壘逼不得已，否則一定要用雙手（手套壓低配合右手蓋住）把球穩穩抓起來再傳。'
  },
  {
    id: 'P-33', position: 'P', title: '投手投出暴投時二壘跑者衝三壘',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '挖地瓜漏到本壘後面，二壘跑者衝三壘' }, concept: '暴投漏球二壘有跑者時，投手一樣要衝本壘補位',
    question: '二壘有跑者，你的球彈到捕手後面，二壘跑者趁機衝向三壘（甚至看狀況想偷跑本壘）。捕手跑去撿球時，投手要往哪裡移動？',
    options: [
      '衝向本壘板前看守本壘，讓捕手撿球後如果來得及抓三壘就傳三壘、或傳回本壘',
      '跑去一壘',
      '站在原地',
      '跑去右外野'
    ],
    correctIndex: 0,
    explanation: '只要球漏到本壘後方且捕手離開本壘去撿球，投手都要立刻補位本壘板！萬一捕手傳三壘暴傳或二壘跑者想連繞兩壘搶攻本壘，本壘才不會唱空城計。'
  },
  {
    id: 'P-34', position: 'P', title: '和捕手溝通暗號時發現看不清楚',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'none', from: 'C', to: 'P', label: '捕手比出配球暗號' }, concept: '看不懂暗號或想換球種要搖頭或退板重看',
    question: '踏上投手板後，陽光太刺眼或太遠，你沒看清楚捕手比出的暗號是直球還是變化球。這時應該怎麼辦？',
    options: [
      '隨便亂猜一顆球丟出去',
      '搖搖頭或退離投手板，請捕手再比一次看清楚再投',
      '大聲用嘴巴問捕手要投什麼球',
      '丟一顆故意打不到的大暴投'
    ],
    correctIndex: 1,
    explanation: '千萬不要跟捕手沒默契就亂投！捕手如果以為你要投直球卻接到變化球，很容易漏接變成捕逸或暴投。看不清楚一定要搖頭請捕手再比一次！'
  },
  {
    id: 'P-35', position: 'P', title: '一壘有人投手牽制一壘後（球漏到後面）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '牽制一壘暴傳，球滾向右外野界外區' }, concept: '牽制暴傳後立刻補位三壘或本壘',
    question: '你牽制一壘不小心丟歪了，球滾到右外野邊線，一壘跑者立刻往二壘、三壘狂奔！這時投手不能發呆，應該往哪裡跑？',
    options: [
      '往二壘或三壘/本壘方向補位（視右外野手與內野補位情況保護本壘或三壘）',
      '跑去一壘撿球',
      '蹲在投手丘上哭',
      '走回休息區'
    ],
    correctIndex: 0,
    explanation: '丟歪沒關係，馬上動起來補救就是好隊友！這時候右外野手會去追球，三壘手守三壘、捕手可能還在看本壘，投手趕快往本壘或三壘方向移動幫忙接應或補位。'
  },
  {
    id: 'P-36', position: 'P', title: '二壘手去一壘補位短打球時，誰補位二壘？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘有人短打' }, concept: '了解隊友間的補位默契',
    question: '一壘有人短打，一壘手衝上來撿球、二壘手跑去一壘補位、游擊手跑去二壘補位。如果這時候一壘跑者繞過二壘想偷上三壘，三壘手又衝上來抓短打了，誰可以幫忙？',
    options: [
      '沒有人理他，讓他上三壘',
      '捕手若在附近或投手下丘沒撿到球時，可以注意三壘或大聲提醒隊友「看三壘！」',
      '右外野手跑去三壘',
      '裁判會叫他回去'
    ],
    correctIndex: 1,
    explanation: '棒球場上「嘴巴喊聲」也是很棒的守備！當投手沒碰到短打球時，眼睛最清楚看到跑者有沒有繞過二壘往三壘跑，要立刻大喊提醒隊友注意三壘。'
  },
  {
    id: 'P-37', position: 'P', title: '三壘方向滾地球，一壘手與二壘手都有守好',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 2 分',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘滾地球' }, concept: '三壘滾地球時投手不需要去搶一壘補位',
    question: '三壘方向滾地球，三壘手穩穩接住準備傳向一壘，一壘手也已經踩好一壘壘包等著接球了。這時候投手需要衝去一壘嗎？',
    options: [
      '不需要搶一壘手的工作，可以在投手丘上注意三壘手有沒有傳偏即可（一壘後方由右外野手和捕手補位）',
      '一定要衝去跟一壘手搶接球',
      '跑去本壘坐下',
      '跑去左外野'
    ],
    correctIndex: 0,
    explanation: '一壘手已經乖乖站在壘包上等球時，投手如果又跑過去反而會擋住視線！投手只要在原地保持警戒就好。'
  },
  {
    id: 'P-38', position: 'P', title: '遇到下雨場地濕滑時的傳球調整',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '濕滑內野的滾地球' }, concept: '場地濕滑時用毛巾擦球並踩穩再傳',
    question: '剛下過小雨場地濕濕的，球滾過草皮變得有點滑。你接到投手前滾地球準備傳一壘時，應該特別注意什麼？',
    options: [
      '直接用力甩出去，不管會不會手滑',
      '雙腳踩穩紅土不滑倒，把球在手套裡抓穩（確認握縫線）再順順傳向一壘',
      '拿衣服慢慢擦乾 10 秒鐘再傳',
      '直接用滾的滾去一壘'
    ],
    correctIndex: 1,
    explanation: '球濕掉時如果沒有握好縫線就用力丟，很容易滑手變成大暴傳！在手沒抓穩前不要急著甩球，踩穩重心握好球再穩穩傳出。'
  },
  {
    id: 'P-39', position: 'P', title: '對方的三壘跑者假裝要衝本壘（假跑）',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '5局下・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '三壘跑者大喊大叫做假跑' }, concept: '專注投球不受跑者假動作干擾',
    question: '三壘有跑者，在你準備投球的時候故意大叫或往前跨兩步假裝要盜本壘，其實是想嚇你讓你投偏或投手犯規。你應該？',
    options: [
      '被嚇到停下來丟球被抓投手犯規',
      '保持冷靜專注看捕手手套，或者先完全退離投手板再轉身面對他',
      '直接把球丟到三壘跑者身上',
      '大聲回罵他'
    ],
    correctIndex: 1,
    explanation: '三壘跑者做假動作就是想害投手犯規！只要先退離投手板（雙腳離開白板），投手就能自由轉身盯住他，完全不會犯規。'
  },
  {
    id: 'P-40', position: 'P', title: '一二壘有人兩出局，二壘手撲接攔下球',
    outs: 2, bases: { first: true, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘手撲接攔下滾地球' }, concept: '關鍵時刻要大喊提醒隊友出局數與傳球點',
    question: '兩出局一二壘有人，二壘手往右邊撲下去攔住強襲球，爬起來時有點暈頭轉向不知道要傳哪裡最快。場上的投手可以怎麼幫他？',
    options: [
      '安靜看他自己想',
      '指著最近的二壘或一壘大喊「傳一壘！」或「二壘！」幫忙隊友做最快決定',
      '跑回休息室',
      '把手套丟在地上'
    ],
    correctIndex: 1,
    explanation: '撲接完爬起來的隊友常常會瞬間失去方向感！投手視野很好，大聲喊出最安全、最快的傳球目標，就是最棒的團隊合作。'
  },
  {
    id: 'P-41', position: 'P', title: '面對九棒打者不可掉以輕心',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 3 分',
    ball: { type: 'none', from: 'P', to: 'HP', label: '面對對方第九棒' }, concept: '每一球都要用同樣認真的態度守備',
    question: '已經兩人出局、壘上沒人，面對對方身材比較小的第九棒。你心想他應該打不到，投球後手垂在下面隨便站著，這樣對嗎？',
    options: [
      '對，可以趁機休息一下',
      '不對！任何棒次都可能打出強襲球，投完球一樣要保持標準守備姿勢保護自己並隨時準備補位',
      '沒關係，打出去再說',
      '可以轉身跟外野手聊天'
    ],
    correctIndex: 1,
    explanation: '棒球比賽每一球都有可能被打中！保持專注的守備準備姿勢，不只是為了抓出局數，更是保護投手自己不被強襲球打到。'
  },
  {
    id: 'P-42', position: 'P', title: '投手接球後「自己跑去踩一壘」還是「傳一壘」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '偏向一壘側的投手滾地球' }, concept: '離一壘很近時可以自己跑去踩，但離遠就穩穩傳',
    question: '打者打出偏向一壘側的軟弱滾地球，你往一壘方向跑過去撿球時發現自己離一壘只剩 3 步了，打者還在後面。這時候？',
    options: [
      '站在原地硬要等一壘手回來再傳',
      '直接順勢自己跑過去踩一壘壘包（比近距離傳球更穩，不會傳丟）',
      '把球丟給二壘手',
      '把球丟回本壘'
    ],
    correctIndex: 1,
    explanation: '距離一壘只剩幾步時，近距離傳球反而容易因為太近沒空間或跑動中手滑而失誤！自己順勢跑去踩壘包最安全！'
  },
  {
    id: 'P-43', position: 'P', title: '投球前發現場上少了一位外野手（或站太歪）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: 'P', to: 'CF', label: '準備投球前環顧球場' }, concept: '投球前確認隊友都已就定位',
    question: '換局上來投球，熱身完裁判喊比賽開始。你準備投出第一球前，突然看到右外野手還在邊線喝水還沒站進防區，應該？',
    options: [
      '不管他直接投出去',
      '先不要投球，等右外野手跑回守備位置站好再開始投',
      '自己跑去幫他守右外野',
      '直接把球丟給右外野手'
    ],
    correctIndex: 1,
    explanation: '投球前先看一眼全場隊友有沒有都站好守備位置，是好投手的習慣！確認大家都準備好了再投球，才不會被打到沒人的空檔。'
  },
  {
    id: 'P-44', position: 'P', title: '不死三振時投手要提醒捕手嗎',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩好球後打者揮棒落空，球滾到捕手旁' }, concept: '不死三振時要大喊提醒捕手「傳一壘！」',
    question: '兩好球後打者揮棒落空，球卻落地彈到捕手腳邊，打者看到就往一壘跑，捕手好像忘記是不死三振了！投手應該立刻？',
    options: [
      '靜靜看著打者跑上一壘',
      '大聲對捕手喊：「傳一壘！傳一壘！」並確認一壘手有站好接球',
      '自己走去休息區',
      '跟裁判抗議'
    ],
    correctIndex: 1,
    explanation: '國小比賽最常忘記「不死三振」要傳一壘或觸殺打者！投手在場中央看得一清二楚，立刻大喊提醒捕手「傳一壘！」就能救回這個出局數！'
  },
  {
    id: 'P-45', position: 'P', title: '內野彈跳球打中投手丘紅土改變方向',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '滾地球撞到投手板彈起來' }, concept: '身體擋在球前面就算彈歪也不會跑遠',
    question: '滾地球突然在投手丘上不規則彈跳了一下，眼看來不及用漂亮的姿勢接進手套了。這時候怎麼做比較好？',
    options: [
      '嚇得跳開讓球滾到外野變安打',
      '盡量用胸口或身體先把球擋在面前（注意保護臉部），撿起來再傳一壘',
      '雙手舉高投降',
      '往後跑'
    ],
    correctIndex: 1,
    explanation: '俗話說「球過不去人過不去」！就算不規則彈跳接不進手套，只要身體擋在球前面讓球掉在腳邊，撿起來通常都還來得及傳一壘出局！'
  },
  {
    id: 'P-46', position: 'P', title: '外野手準備回傳二壘時投手的站位',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打回傳內野' }, concept: '不要擋在轉傳線上',
    question: '打者打出左外野安打，左外野手正把球傳給站在游擊區的轉傳手。這時候投手如果不小心站在「左外野手跟游擊手中間」，會發生什麼事？',
    options: [
      '會變成雙殺',
      '會擋住隊友視線甚至妨礙轉傳，所以應該閃開轉傳線並往後方壘包補位',
      '會變全壘打',
      '會有獎勵'
    ],
    correctIndex: 1,
    explanation: '外野手回傳時，投手千萬不要傻傻站在投手丘正中間擋住傳球線！要閃開視線，並趕快跑去三壘或本壘後方準備補位。'
  },
  {
    id: 'P-47', position: 'P', title: '對手在一壘和二壘同時起跑（雙盜壘）',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '投球前跑者起跑' }, concept: '發現跑者提前起跑可以退板傳球抓領先跑者',
    question: '一二壘有人，你還沒投球就聽到隊友大喊「跑了！跑了！」，一二壘跑者同時提前起跑盜壘！這時你還沒啟動投球動作，應該？',
    options: [
      '照樣慢慢投球給打者打',
      '立刻退離投手板，把球傳向三壘抓最前面的二壘跑者！',
      '把球放在地上',
      '跑去跟跑者賽跑'
    ],
    correctIndex: 1,
    explanation: '雙盜壘時抓「最前面那個（二壘跑上三壘的跑者）」最划算！只要先退離投手板（避免犯規），轉身傳三壘就有機會把跑者觸殺在三壘前！'
  },
  {
    id: 'P-48', position: 'P', title: '自己投球被打成一壘方向高飛球',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘手接界外飛球' }, concept: '一壘界外飛球由一壘手接，投手不要衝去搶',
    question: '打者打出一壘線邊的界外高飛球，一壘手正在往界外跑準備接球。身為投手你應該？',
    options: [
      '也衝去界外搶接',
      '留在場內注意看，並大聲提醒一壘手後面有沒有護欄或牆壁（「還有空間！」「小心牆壁！」）',
      '先走回休息室',
      '對打者做鬼臉'
    ],
    correctIndex: 1,
    explanation: '追界外飛球的一壘手眼睛都在看天上的球，看不到腳下的界外護欄或牆壁！投手跟隊友大聲提醒他距離護欄還有多遠，能保護隊友不受傷！'
  },
  {
    id: 'P-49', position: 'P', title: '兩人出局三壘有人，投出三振後的動作',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩好球後三振打者' }, concept: '確認捕手接穩第三好球才算三振出局',
    question: '六局下領先 1 分、兩人出局三壘有人，你投出漂亮的三振，打者揮棒落空！這時候一定要確認什麼才能開心跑回休息區？',
    options: [
      '只要聽到裁判喊 Strike 就不用管球了',
      '確認捕手有「穩穩接進手套沒有落地」，因為如果落地變成不死三振，捕手還要傳一壘才算結束！',
      '把自己的手套丟向空中',
      '去跟對方握手'
    ],
    correctIndex: 1,
    explanation: '一定要確定捕手接穩了第三好球（或已經傳一壘刺殺），才能慶祝結束半局！如果沒注意就提前慶祝，三壘跑者可能會趁亂跑回本壘追平比分喔！'
  },
  {
    id: 'P-50', position: 'P', title: '社區棒球投手最重要的團隊觀念',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽前教練叮嚀',
    ball: { type: 'none', from: 'P', to: 'HP', label: '投守之間合作' }, concept: '投手是守備 9 人的一份子',
    question: '教練常說「投手不是一個人在投球」，在守備觀念上這句話代表什麼意思？',
    options: [
      '只要會投球就好，接球跟補位都是別人的事',
      '投手投完球後就是內野第 5 個守備員，要積極補位一壘、本壘、處理短打並相信隊友',
      '每個人都要輪流上來投一球',
      '只有投手可以拿球'
    ],
    correctIndex: 1,
    explanation: '棒球是 9 個人的團隊運動！當投手願意積極下丘處理短打、衝向一壘和本壘補位時，整支球隊的守備都會變得非常強大！'
  }
);
