QUESTIONS.push(
  {
    id: 'RF-1', position: 'RF', title: '內野滾地球傳一壘時的「例行補位」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊滾地球傳向一壘' }, concept: '右外野手每球都要補位一壘後方防暴傳',
    question: '一局上無人出局，打者打出游擊方向滾地球，游擊手接球準備傳向一壘。這時候站在右外野的你應該立刻做什麼？',
    options: [
      '站在右外野草皮上休息看戲',
      '立刻全力往「一壘後方界外線延長線」跑過去補位，防範暴傳或一壘手漏接！',
      '跑去二壘壘包',
      '往全壘打牆退後'
    ],
    correctIndex: 1,
    explanation: '「內野滾地球傳一壘，右外野手必補一壘後方！」這是右外野手最容易被忽略但最重要的基本功！和捕手形成雙重防線，絕不讓暴傳變二壘安打！'
  },
  {
    id: 'RF-2', position: 'RF', title: '一壘有人右外野安打的「長傳三壘」阻殺',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野一壘安打，一壘跑者衝三壘' }, concept: '用低平球全力傳向三壘方向（經轉傳點），阻止一壘跑者上三壘',
    question: '無人出局一壘有人，打者打出右外野安打落地，一壘跑者繞過二壘全力衝向三壘！你撿起球後應該傳向哪裡？',
    options: [
      '輕輕傳給一壘手',
      '對準「三壘方向轉傳線」（經游擊手或三壘前轉傳點），用力傳出低平球阻止跑者上三壘！',
      '傳給投手',
      '高高拋給二壘手'
    ],
    correctIndex: 1,
    explanation: '右外野距離三壘最遠，對手一壘跑者常想挑戰一壘衝三壘！只要右外野手迎前接球墊步、低平長傳三壘方向，就算沒抓到也能嚇阻跑者或抓偷上二壘的打者！'
  },
  {
    id: 'RF-3', position: 'RF', title: '右外野界外線邊接殺飛球後「先煞車再傳球」',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野界外線邊飛球，二壘跑者衝三壘' }, concept: '身體衝出界外時先急停煞車踩穩重心再轉身傳球，避免失衡暴傳',
    question: '一人出局二壘有人，你全速往右外野界外線邊衝過去接殺飛球後，身體慣性還在往界外滑行，此時二壘跑者想跑三壘。這時候千萬不能怎麼做？',
    options: [
      '急停踩穩重心再轉身傳給內野轉傳手',
      '在身體完全歪斜失衡的狀況下硬扭腰亂丟！這樣非常容易丟進休息區或暴傳送分！',
      '先穩住腳步確認目標再傳',
      '傳給出來接應的二壘手'
    ],
    correctIndex: 1,
    explanation: '身體沒煞車就勉強扭腰長傳，球很容易直接飛進休息區送對方免費進壘得分！先急停踩穩（Plant foot）轉身再傳給二壘手，安全又穩健！'
  },
  {
    id: 'RF-4', position: 'RF', title: '右外野牆邊反彈球，傳向二壘手的「手套側」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '擊中右外野牆壁反彈的二壘安打' }, concept: '傳給出來接應的「二壘手（Relay man）」胸口／手套側',
    question: '打者打出右外野深遠長打撞到牆壁反彈。你撿起球看到出來外野草皮接應的「二壘手」高舉雙手，應該把球傳到二壘手的哪裡？',
    options: [
      '傳在二壘手腳邊滾過去',
      '對準二壘手的「胸口或手套側」低平用力傳過去，讓他接球同時就能順勢轉身傳進內野！',
      '高拋飛過二壘手頭頂',
      '自己拿著球跑回二壘'
    ],
    correctIndex: 1,
    explanation: '右外野深遠長打的轉傳手永遠是「二壘手」！把球準確送到二壘手胸口或手套側，兩個人就能像接力賽一樣快速把球傳回二、三壘！'
  },
  {
    id: 'RF-5', position: 'RF', title: '六局下領先 1 分、兩人出局二壘有人的本壘阻殺',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野一壘安打落地，二壘跑者衝本壘追平分' }, concept: '對準站在轉傳線上的一壘手，全力傳出一彈跳直球回本壘',
    question: '六局下只領先 1 分、兩人出局二壘有人，打者打出右外野安打，二壘跑者繞過三壘全力衝回本壘追平分！你撿到球後應該？',
    options: [
      '傳給二壘手抓打者',
      '對準站在內野線上的一壘手頭頂／胸口高度，全力墊步傳出一記「一彈跳進捕手手套」的低平直球回本壘！',
      '傳給三壘手',
      '慢慢跑回內野'
    ],
    correctIndex: 1,
    explanation: '這球二壘跑者回來比賽就平手了！把球低平全力對準一壘手方向傳回本壘，只要一彈跳進捕手手套觸殺成功，就能直接贏下比賽！'
  },
  {
    id: 'RF-6', position: 'RF', title: '右外野與中外野之間的飛球，中外野手喊聲時的禮讓',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '右中外野之間高飛球' }, concept: '中外野手喊「My ball!」時立刻大喊「你接！」讓開並跑到他身後補位',
    question: '打者打出右外野與中外野之間的飛球，你和中外野手同時衝過去。當聽到中外野手大喊「My ball! My ball!」時，你該？',
    options: [
      '繼續搶著接',
      '大喊「你接！（Yours!）」並煞車讓開，同時跑到中外野手「後方」補位保護！',
      '停在原地發呆',
      '跑去一壘'
    ],
    correctIndex: 1,
    explanation: '中外野手是外野小隊長，聽到他喊「My ball!」就大方禮讓，並立刻繞到他身後當後盾！這樣既不會相撞，萬一球彈出來也能幫忙撿！'
  },
  {
    id: 'RF-7', position: 'RF', title: '二壘手後方或一壘後方淺飛球，外野手的優先權',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'fly', from: 'HP', to: '2B', label: '二壘手後方草皮淺高飛球' }, concept: '正面迎球的外野手對背對球的內野手擁有優先接球權',
    question: '打者打出二壘手後方草皮上的小高飛球，二壘手背對外野往後退著追，而你從右外野正面衝過來接得到！這時應該？',
    options: [
      '靜靜看二壘手往後退著接',
      '大聲連續喊「My ball! My ball!」請二壘手閃開，由正面迎球的你穩穩接殺！',
      '停下來拍手',
      '跑去牆邊'
    ],
    correctIndex: 1,
    explanation: '正面往前跑的外野手看得最清楚也最不會跌倒！只要判斷自己接得到，就大膽且大聲地喊出「My ball!」接下來！'
  },
  {
    id: 'RF-8', position: 'RF', title: '一壘有人打者擺短打時，右外野手的跑位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘有人短打，一壘手衝前、二壘手補一壘' }, concept: '往一壘後方界外區移動補位，保護一壘防暴傳',
    question: '無人出局一壘有人，打者擺出短打，一壘手衝上去、二壘手衝向一壘準備接球。這時候右外野手站在遠遠的右外野應該？',
    options: [
      '坐在草地上休息',
      '全力往前衝向「一壘後方界外區」補位！因為短打球急著傳一壘最容易傳歪！',
      '跑去三壘',
      '跑去中外野'
    ],
    correctIndex: 1,
    explanation: '短打防守時內野手都跑動很快，傳一壘常常會傳偏！右外野手只要提前往一壘後方衝過來，就能接住任何傳偏的球保護球隊！'
  },
  {
    id: 'RF-9', position: 'RF', title: '沒人在壘時的右外野滾地球（單膝跪地擋球）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '穿越一二壘滾向右外野的滾地球' }, concept: '沒人在壘時先求穩，用單膝跪地擋球不讓安打變成二壘安打',
    question: '壘上沒有人，打者打出穿過一二壘防線滾向右外野的滾地球。右外野手跑過去接這顆球時，怎麼接最不容易漏到後面？',
    options: [
      '單手邊跑邊隨便撈',
      '跑到球前面後，採取「單膝跪地擋球（左膝蓋跪地擋住空隙，雙手在前面接）」，穩穩把球擋在身前！',
      '用腳去踩球',
      '跳起來躲開'
    ],
    correctIndex: 1,
    explanation: '沒有人在壘時「把球擋在面前、把打者限制在一壘」是最聰明的防守！用身體和手套築成一堵牆，球絕不會從胯下穿過去喔！'
  },
  {
    id: 'RF-10', position: 'RF', title: '面對「強打左打者」時右外野手的站位調整',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'none', from: 'RF', to: 'RF', label: '強打左打者上場' }, concept: '左打者拉打力道強，右外野手應退後幾步並注意邊線長打',
    question: '對手輪到一位力氣很大、很會拉打的「左打者」上場打擊！右外野手在投球前可以做什麼聰明的站位調整？',
    options: [
      '往前走到內野紅土邊緣',
      '往右外野後方「退後幾步站深一點」，並稍微注意一壘邊線方向的強勁拉打！',
      '站到左外野去',
      '站到二壘壘包後面'
    ],
    correctIndex: 1,
    explanation: '強力左打者最常把球轟向右外野深處！提前退後幾步站深一點，就能輕鬆把原本會過頭的長打收進手套裡！'
  },
  {
    id: 'RF-11', position: 'RF', title: '面對「力量小的右打者」時右外野手的站位',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'none', from: 'RF', to: 'RF', label: '小球員右打者上場' }, concept: '右打者推打到右外野通常較淺，可適度站淺一點點抓德州安打',
    question: '對方輪到揮棒力量比較輕的右打者（常常打出一二壘後面的小飛球）。右外野手站在哪裡比較容易接殺？',
    options: [
      '站在全壘打牆壁上',
      '站得比平常「淺幾步（往前站一點）」，隨時準備衝前把掉在一二壘手後面的小飛球接殺掉！',
      '站在三壘後面',
      '站在本壘後面'
    ],
    correctIndex: 1,
    explanation: '國中／國小很多右打者打向右外野的球都不會太遠！聰明往前站幾步，一顆本來會落地變安打的小飛球就被你接殺啦！'
  },
  {
    id: 'RF-12', position: 'RF', title: '投手牽制一壘暴傳，球滾向右外野界外區！',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '1B', label: '牽制一壘球漏到右外野邊線' }, concept: '因為有提前往一壘後方補位，撿起來後立刻快傳二壘（或三壘）抓進壘的跑者',
    question: '一壘有人，投手牽制一壘不小心傳偏漏到一壘後方界外區，一壘跑者拔腿衝向二壘！右外野手早就有補位跑過來，撿到球後應該立刻看哪裡？',
    options: [
      '看本壘',
      '立刻看站在「二壘壘包」的游擊或二壘手！若跑者已經衝過二壘往三壘跑，就看三壘手，馬上傳球抓這個跑者！',
      '把球交給一壘手',
      '站著不動'
    ],
    correctIndex: 1,
    explanation: '這就是為什麼牽制一壘時右外野手也要啟動補位！提早跑過來撿到球後，馬上低平傳給二壘（或三壘），常能把貪心的跑者直接觸殺！'
  },
  {
    id: 'RF-13', position: 'RF', title: '右外野「邊線滾地球」經過一壘壘包後滾出界外',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '滾過一壘壘包後才出界的安打球' }, concept: '只要經過一壘壘包時在界內，之後就算滾出界外依然是界內活球',
    question: '打者打出一記滾過一壘壘包上方（界內）之後，才滾到右外野界外區去的滾地球，裁判大喊「Fair（界內）！」。這時候右外野手應該？',
    options: [
      '以為是界外球站在原地看',
      '立刻全速衝過去把球撿起來！快速傳向二壘或交給二壘手（Relay man），因為這是一顆活球安打！',
      '叫裁判撿球',
      '走回位置'
    ],
    correctIndex: 1,
    explanation: '只要經過一壘壘包時是在界內，不管後面滾到哪裡都是「界內球（活球）」！千萬不能停下來看，立刻去撿球回傳才不會讓打者跑上二壘三壘！'
  },
  {
    id: 'RF-14', position: 'RF', title: '右外野深遠飛球，一壘有人、無人出局被接殺後',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野飛球被接殺，一壘跑者離壘太遠' }, concept: '聽到內野手大喊「一壘！一壘！」時，立刻傳向一壘抓回不去的跑者雙殺',
    question: '無人出局一壘有人，你接殺右外野高飛球後，聽到內野手大喊「一壘！一壘！他回不去了！」。這時候右外野手應該？',
    options: [
      '把球傳向三壘',
      '立刻把球傳回「一壘」（給一壘手踩壘包），就能輕鬆抓到沒來得及回壘的跑者完成雙殺！',
      '傳給本壘捕手',
      '走進內野'
    ],
    correctIndex: 1,
    explanation: '打者打出右外野飛球時，一壘跑者常常已經快跑到二壘了！你一接殺他根本來不及跑回一壘，快速傳一壘就能拿雙殺！'
  },
  {
    id: 'RF-15', position: 'RF', title: '高飛球飛越頭頂時要怎麼轉身追（Drop step）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '飛過右外野手頭頂的高飛球' }, concept: '先看準左邊或右邊，轉身衝刺跑到落點，絕不倒退跑',
    question: '打者打出一記飛得比你想像還要遠的右外野飛球，快飛過頭頂了！這時候應該用什麼方式跑去追球？',
    options: [
      '一直「倒退嚕」跑過去',
      '立刻轉身（Drop step）像短跑比賽一樣全速往後衝向落點，邊跑邊瞄球的位置，跑到落點再轉頭接球！',
      '蹲在地上等',
      '跳起來用手套丟球'
    ],
    correctIndex: 1,
    explanation: '倒退跑是外野手的大敵！轉身全速衝刺能跑出最快的速度，也絕對不會因為後面有坑洞或草皮不平而跌倒喔！'
  },
  {
    id: 'RF-16', position: 'RF', title: '一壘有人盜二壘，右外野手需要幹嘛？',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '捕手傳二壘抓盜壘' }, concept: '捕手傳二壘主要是中外野手補位，右外野手可稍微往中右外野移動防漏偏',
    question: '一壘跑者盜二壘，捕手站起來準備長傳二壘！二壘正後方是中外野手在補位，這時站在右外野的你可以做什麼配合？',
    options: [
      '完全不動',
      '往「二壘與右外野方向（偏右一點）」移動幾步，萬一二壘手或游擊手接球後不小心漏向一二壘後面，你也能趕快接應！',
      '跑去一壘後面',
      '跑去左外野'
    ],
    correctIndex: 1,
    explanation: '雖然二壘後方主要是中外野手的事，但右外野手只要稍微往內移動幾步保持警戒，整條外野防線就沒有漏洞了！'
  },
  {
    id: 'RF-17', position: 'RF', title: '兩人出局沒人在壘，右外野平飛球接殺後的禮貌動作',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '第 3 個出局數右外野飛球接殺' }, concept: '確定出局後把比賽球順手帶回內野交給投手丘或教練',
    question: '兩人出局，你接殺右外野高飛球抓下第 3 個出局數！跑回休息區的時候，手上的比賽用球應該？',
    options: [
      '隨手丟在右外野草地上',
      '放進手套裡順手帶回內野交給投手丘或主審（或教練），這是社區棒球很有禮貌的好習慣！',
      '用力丟向全壘打牆外',
      '放進自己書包帶回家'
    ],
    correctIndex: 1,
    explanation: '比賽用球要還給大會或放在投手丘上讓對方下一局投手使用，很有禮貌又有運動家風度喔！'
  },
  {
    id: 'RF-18', position: 'RF', title: '右外野手如何避免「太陽球（刺眼陽光）」？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '下午比賽',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '陽光直射方向的高飛球' }, concept: '戴好帽子並用手套舉在斜上方遮住陽光；完全看不到時大喊「Lost it!」',
    question: '下午的比賽陽光剛好照向右外野好刺眼，高飛球飛進太陽附近看不太清楚時，右外野手可以用什麼方法？',
    options: [
      '戴好球帽，用手套舉在太陽前幫眼睛遮住刺眼的光線；如果真的完全看不到，立刻大喊「看不到了！（Lost it!）」請隊友幫忙！',
      '閉上眼睛用聽的',
      '把帽子脫掉丟在地上',
      '蹲在地上等球掉下來'
    ],
    correctIndex: 0,
    explanation: '用帽子和手套幫忙遮光能找回大部分的球；萬一真的被太陽吃掉看不見，馬上喊聲求援並保護頭部才安全！'
  },
  {
    id: 'RF-19', position: 'RF', title: '兩人出局滿壘，右外野深遠高飛球',
    outs: 2, bases: { first: true, second: true, third: true }, inningContext: '5局下・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '兩出局滿壘，右外野深遠飛球' }, concept: '兩人出局只要把球接進手套就結束了，不需擔心跑者跑去哪',
    question: '兩人出局滿壘，打者打出右外野深遠高飛球！你全力追這顆球時，需要一邊看三壘跑者有沒有回本壘嗎？',
    options: [
      '一定要一邊看三壘跑者',
      '完全不用看任何跑者！兩人出局只要你把球穩穩接進手套就立刻結束這半局，三壘跑者跑回本壘也不算分！',
      '要先看一壘跑者',
      '要先傳本壘'
    ],
    correctIndex: 1,
    explanation: '記住這能讓你超冷靜的規則：兩人出局接殺就是第 3 個出局數！專注追球、注意牆壁距離，用雙手穩穩收進手套！'
  },
  {
    id: 'RF-20', position: 'RF', title: '二壘有人一人出局，右外野高飛球接殺後的傳球',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野高飛球，二壘跑者準備 Tag up 衝三壘' }, concept: '先繞到球後方「往前迎球接殺」，利用向前動量墊步直傳三壘',
    question: '一人出局二壘有人，打者打出右外野中深飛球，二壘跑者踩在二壘準備接殺後衝三壘！你先繞到球後方「面向內野往前迎球接殺」，這樣有什麼好處？',
    options: [
      '沒什麼好處',
      '接球同時身體已經往前衝了，順勢墊步就能把球又強又準地傳向三壘阻殺跑者！',
      '可以多跑兩步累一點',
      '比較容易漏接'
    ],
    correctIndex: 1,
    explanation: '右外野傳三壘距離很遠，如果背對三壘倒退著接球再轉身丟，一定來不及！先繞到後方往前迎球接，就能傳出超有威力的長傳球！'
  },
  {
    id: 'RF-21', position: 'RF', title: '三壘有人一人出局，右外野高飛犧牲打',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '六局下平手三壘有人，右外野中距離高飛球' }, concept: '迎前接殺後墊步全力傳回本壘（對準一壘手 Cut-off 線），力拚阻殺再見分',
    question: '六局下平手（再失 1 分就輸球）、一人出局三壘有人，打者打出右外野中距離高飛球。接殺後你應該怎麼做？',
    options: [
      '傳給一壘手就好',
      '全力迎球接殺並墊步，對準站在轉傳線上的一壘手方向傳出一彈跳低平直球回本壘，全力阻止三壘跑者得分！',
      '站在原地拍手',
      '傳給游擊手'
    ],
    correctIndex: 1,
    explanation: '最後一局平手，這分就是生死線！迎前接球同時拿出全力回傳本壘，在國小比賽中常能漂亮在本壘觸殺跑者喔！'
  },
  {
    id: 'RF-22', position: 'RF', title: '一壘跑者跑過一壘想挑戰二壘（右外野一壘安打）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '右外野一壘安打，打者繞過一壘衝二壘' }, concept: '右外野離二壘很近，快步低平直傳二壘把打者抓下來！',
    question: '壘上沒人，打者打出右外野滾地一壘安打。你衝上來撿球時，看到打者踩完一壘還不停下來、一直往二壘狂衝！你應該？',
    options: [
      '傳向一壘',
      '立刻墊步用低平直球傳向「二壘壘包（游擊手或二壘手）」！右外野離二壘很近，常常能直接抓到這個貪心的打者！',
      '傳向本壘',
      '傳給投手'
    ],
    correctIndex: 1,
    explanation: '右外野到二壘距離比左外野還近一點點，很多右外野手都能把想偷衝二壘的打者輕鬆觸殺在二壘前！'
  },
  {
    id: 'RF-23', position: 'RF', title: '右外野手在「一壘方向平飛界外球，一壘手與右外野手都追」',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘後方界外高飛球' }, concept: '正面迎球的右外野手若追得到，大喊「My ball!」主動接下',
    question: '打者打出一壘後方界外草皮的小高飛球，一壘手背對外野往後追，而你從右外野正面衝過來接得到！這時應該？',
    options: [
      '讓一壘手往後倒退著接',
      '大聲喊「My ball! My ball!」請一壘手讓開，由正面視野清楚的右外野手穩穩接殺！',
      '跑回右外野不動',
      '推一壘手一把'
    ],
    correctIndex: 1,
    explanation: '外野手永遠對背對球的內野手擁有優先權！大喊一聲「My ball!」，一壘手聽到了就會立刻煞車閃開，兩個人都不會受傷！'
  },
  {
    id: 'RF-24', position: 'RF', title: '右外野手補位一壘後方時，距離一壘壘包要隔多遠？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘滾地球傳向一壘' }, concept: '不要貼在一壘手背上，留約 10~15 公尺直線距離才擋得到高彈跳暴傳',
    question: '三壘滾地球傳一壘，你跑來一壘後方補位。應該緊貼在一壘手背後 1 公尺，還是稍微退後一點距離（約 10 公尺）站好？',
    options: [
      '貼在一壘手背上 1 公尺',
      '距離一壘約 10 公尺左右在傳球延長線上站好！這樣就算暴傳彈很高或偏一點，你都有空間接住！',
      '站在全壘打牆邊',
      '站在二壘壘包'
    ],
    correctIndex: 1,
    explanation: '站太近的話，球如果從一壘手頭頂飛過去，就會同時飛過你的頭頂！留大約 10 公尺左右的距離，看球最清楚也最容易攔住！'
  },
  {
    id: 'RF-25', position: 'RF', title: '如果「捕手」也有跑來一壘後方補位，右外野手還要跑嗎？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊滾地球傳一壘' }, concept: '兩個人都要跑！形成前後雙重保險最安全',
    question: '壘上沒人時，捕手已經脫面罩跑去一壘後方補位了！這時候右外野手還需要往一壘後方跑嗎？',
    options: [
      '不用，捕手去就好了',
      '還是要跑！右外野手站在捕手更後面一點的位置，形成「雙重保險」，萬一捕手沒擋住還有你擋著！',
      '站在右外野看他們跑',
      '跑去三壘'
    ],
    correctIndex: 1,
    explanation: '多一層保護就多一份安心！捕手在前面擋近的、右外野手在後面擋遠的，任何暴傳都逃不出你們的五指山！'
  },
  {
    id: 'RF-26', position: 'RF', title: '右外野手接球時「球從界外邊牆角反彈」的方向',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '貼著一壘線邊滾向右外野角落的球' }, concept: '球打到斜角邊牆常會往「中右外野」彈出來，切西瓜角度追球最快',
    question: '打者打出一記沿著一壘邊線滾到右外野角落的長打！追這顆球時怎麼跑最快？',
    options: [
      '先走到邊線再沿著邊線慢慢追',
      '用「切西瓜（斜線攔截）」的角度全速衝向球與牆角的交會處，撿起球立刻找二壘手轉傳！',
      '坐在草地上等它停',
      '先跑向中外野'
    ],
    correctIndex: 1,
    explanation: '用斜線攔截角去追球，往往能在球還沒撞到角落牆壁之前就攔下來，把三壘安打變成二壘安打！'
  },
  {
    id: 'RF-27', position: 'RF', title: '打者揮出「右外野手前面落地」的平飛球（一人出局一壘有人，領先 1 分）',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野前方下墜平飛球' }, concept: '接不到不要飛撲漏球，穩穩擋在前面並快傳三壘（或二壘）阻止跑者推進',
    question: '領先 1 分、一人出局一壘有人，平飛球在右外野手前面快速下墜眼看就快落地！如果飛撲沒接到球就會滾到牆邊送一壘跑者回來追平。這時應該？',
    options: [
      '不管怎樣都要飛撲賭一把',
      '放棄危險的飛撲，穩穩用身體擋在前面接住彈跳球，立刻把球低平傳向「三壘」（或看狀況傳二壘）控制跑者！',
      '往後退十步',
      '跳起來躲開'
    ],
    correctIndex: 1,
    explanation: '領先 1 分的時候，「不讓球漏到身後牆邊」比飛撲接殺重要一百倍！把安打控制在一壘或二壘，我們依然有機會抓雙殺化解危機！'
  },
  {
    id: 'RF-28', position: 'RF', title: '接飛球時「風很大」把球吹向左邊（或右邊）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '大風天氣',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '強風吹偏的高飛球' }, concept: '在強風中追飛球要不斷用小碎步調整位置，並雙手接球',
    question: '今天風好大，高飛球在天上好像會跳舞一樣左飄右飄！在這種天氣接飛球最重要的是？',
    options: [
      '站在原地一動不動等它掉下來',
      '雙腳不停用小碎步微調位置跟著球走，到最後一秒才伸出雙手接球（手套舉在額頭斜前方護住）！',
      '用單手隨便抓',
      '轉身背對球'
    ],
    correctIndex: 1,
    explanation: '風大時千萬不要太早站死在原地！保持腳步輕盈隨時跟著球移動兩步，再用雙手穩穩抓住它！'
  },
  {
    id: 'RF-29', position: 'RF', title: '兩人出局沒人在壘，對手打出一壘安打但「漏到身後」',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '右外野滾地球穿過手套滾向牆邊' }, concept: '立刻轉身全力去撿，迅速傳給出來接應的二壘手傳三壘',
    question: '不小心沒把一顆滾地球擋好，球從腳邊滾過去到後面牆邊了，打者正繞過二壘衝向三壘！這時右外野手應該？',
    options: [
      '站在原地生氣懊惱',
      '馬上轉身全力追去牆邊把球撿起來！快速傳給出來轉傳的「二壘手」傳向三壘，拚命阻止他上三壘或跑回本壘！',
      '等中外野手來撿',
      '把帽子丟掉'
    ],
    correctIndex: 1,
    explanation: '漏球了不要慌、更不要發呆！用最快的速度把球追回來傳給二壘手，常能把貪心想衝三壘或本壘的打者觸殺在壘前喔！'
  },
  {
    id: 'RF-30', position: 'RF', title: '一壘有人、無人出局，打者打出一二壘之間的平飛球被二壘手接殺',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: '2B', label: '二壘平飛球接殺' }, concept: '若二壘手漏接就有自己來接，被接殺後也要迅速準備萬一傳偏補位一壘',
    question: '一壘有人，打者打出一二壘之間的平飛球，二壘手跳起來漂亮接殺並立刻傳一壘想抓雙殺！這時候在右外野的你要往哪裡動？',
    options: [
      '站著拍手不動',
      '往「一壘後方」移動幾步！萬一二壘手急著抓雙殺傳一壘傳歪了，右外野手就能在後面擋住！',
      '往左外野跑',
      '往本壘跑'
    ],
    correctIndex: 1,
    explanation: '雙殺傳一壘常常因為趕時間而傳偏！右外野手每一球都習慣往一壘後方移動補位，就是全隊最穩定的安全網！'
  },
  {
    id: 'RF-31', position: 'RF', title: '跟「左打者拉打」的高飛球特性（容易往右邊外飛旋）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '左打者拉打向右外野的飛球' }, concept: '左打者拉打飛向右外野線邊的球常會往邊線旋轉飄出去（Hook/Slice）',
    question: '左打者用力拉打出一記飛向右外野邊線的高飛球。因為球棒旋轉的關係，這顆球在空中比較容易往哪裡飄？',
    options: [
      '會往「右外野邊線（一壘界外線方向）」飄過去，追球時要注意多往邊線跑一點！',
      '會飛向三壘',
      '會直線往本壘飛回來',
      '完全不會轉彎'
    ],
    correctIndex: 0,
    explanation: '左打者拉打向右外野的球通常帶有很強的「往右外野線邊彎」的旋轉！心裡有底就能提早多往線邊移動一兩步，接球更輕鬆！'
  },
  {
    id: 'RF-32', position: 'RF', title: '「右打者推打」向右外野線邊的高飛球',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右打者推打向右外野邊線的高飛球' }, concept: '右打者推打向右外野邊線的球一樣常會往「界外線（一壘側）」飄出去（Slice）',
    question: '右打者把球推打向右外野一壘界外線邊！這種推打的飛球常會往邊線飄出界外，如果這球就在你可接的範圍內（界內或界外），應該？',
    options: [
      '不要追，等它自己掉在地上',
      '只要有機會接殺就全力衝過去接（就算是在界外區接殺一樣算打者出局喔！）',
      '用腳踢進界內',
      '看太陽'
    ],
    correctIndex: 1,
    explanation: '不管在界內還是界外，只要球沒落地前接進手套就是「接殺出局」！大膽去追每一個有機會接殺的界外飛球吧（快到牆邊記得減速看路喔）！'
  },
  {
    id: 'RF-33', position: 'RF', title: '「一二壘有人、無人出局」右外野安打的傳球判斷',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '一二壘有人，右外野安打落地' }, concept: '二壘跑者衝本壘、一壘跑者衝三壘，快速對準「本壘方向一壘手 Cut-off 線」低平傳回去！',
    question: '一二壘有人，打者打出右外野一壘安打，二壘跑者全力衝向本壘，一壘跑者衝向三壘！右外野手撿球後要瞄準哪裡傳？',
    options: [
      '瞄準一壘',
      '立刻對準站在「本壘與你直線上的一壘手（Cut-off）」低平傳回去！這樣捕手可以決定本壘觸殺，或喊 Cut 傳三壘／二壘！',
      '傳給投手',
      '拋向二壘'
    ],
    correctIndex: 1,
    explanation: '把球傳給本壘轉傳手（一壘手）是一石二鳥的聰明選擇！如果本壘抓不到二壘跑者，捕手喊「Cut 傳三壘！」就能抓衝三壘的一壘跑者！'
  },
  {
    id: 'RF-34', position: 'RF', title: '兩出局一二壘有人，右外野飛球接殺後的慶祝前確認',
    outs: 2, bases: { first: true, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '兩出局右外野飛球接殺' }, concept: '球進手套要用右手蓋緊並確保完全接穩沒有彈出，才算接殺完成',
    question: '兩人出局一二壘有人，你跑了好遠接殺一顆右外野高飛球！這時候要確認什麼才能算真的抓下出局數結束這局？',
    options: [
      '球碰到手套邊緣掉在地上也算',
      '雙手把球「完全握穩在手套裡」沒有掉出來，並把球拿出來舉給裁判看清楚已經接牢了！',
      '大喊一聲就算了',
      '邊跑邊把手套甩出去'
    ],
    correctIndex: 1,
    explanation: '「完全控制球（Secure the catch）」才算接殺！接進手套後右手立刻把球蓋穩再拿出來，裁判就會立刻高舉手喊「Out！」了！'
  },
  {
    id: 'RF-35', position: 'RF', title: '投手在投球瞬間，右外野手的預備動作',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '每一球投出時外野手微蹲墊步' }, concept: '做 Split step（微跳落地準備姿勢），讓第一步啟動更快',
    question: '每一次投手把球投向本壘、打者準備揮棒的瞬間，右外野手應該做什麼準備動作？',
    options: [
      '雙手插腰站直直的',
      '雙腳輕微跳起落地微蹲（Split step），重心放在前腳掌，隨時準備向任何方向衝刺！',
      '坐在草地上看風景',
      '轉身跟牆壁講話'
    ],
    correctIndex: 1,
    explanation: '這個「Split step」小動作是所有棒球場上守備員的秘密武器！只要習慣在揮棒前墊一下步，啟動速度就會快超多！'
  },
  {
    id: 'RF-36', position: 'RF', title: '二壘有人，右外野手接殺高飛球後（二壘跑者沒跑，但一壘沒人）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野淺飛球接殺，二壘跑者沒跑' }, concept: '迅速傳給在二壘附近的游擊手或二壘手控制壘包，絕不放任跑者偷跑三壘',
    question: '一人出局二壘有人，你接殺一記右外野淺飛球。二壘跑者看太淺不敢跑三壘。這時候你該把球傳給誰？',
    options: [
      '傳給站在「二壘或三壘方向的內野手」迅速送回內野，不要拿在手上慢慢走！',
      '丟向右外野邊線',
      '放在手套裡慢慢走回位置',
      '傳給一壘手'
    ],
    correctIndex: 0,
    explanation: '接殺後趕快把球送回內野控制跑者，不要拿著球一直站著或慢慢走，才不會被機靈的跑者趁機偷跑到三壘喔！'
  },
  {
    id: 'RF-37', position: 'RF', title: '「右外野界外飛球」如果接殺會讓三壘跑者回本壘贏球',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '六局下平手三壘有人，右外野界外深處飛球' }, concept: '一人出局平手且接殺必失再見分時可考慮放掉變界外；兩人出局則一定要接殺',
    question: '六局下平手（再失 1 分就再見輸球）、一人出局三壘有人。打者打出一顆飛到右外野界外區很深處的高飛球，這球接殺後離本壘太遠一定會讓三壘跑者跑回再見分！這時進階的守備判斷是？',
    options: [
      '一定要接殺送對方贏球',
      '如果是「兩人出局」當然要接；但「一人出局且球明顯在界外很深處」時，可以選擇故意不接讓它掉地上變界外球，繼續和打者對決！',
      '跑進內野',
      '用頭頂進場內'
    ],
    correctIndex: 1,
    explanation: '好棒的戰術腦袋！雖然平常每一球都要拚命接殺，但在「最後一局平手、一人出局三壘有人」的極深界外球，放它變界外反而能保住比賽不輸掉！'
  },
  {
    id: 'RF-38', position: 'RF', title: '一壘有人盜二壘，捕手傳偏漏過二壘（往右中外野滾）',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '抓盜壘暴傳向右中外野' }, concept: '中外野手與右外野手誰近誰去追，撿起來迅速傳三壘抓跑者',
    question: '一壘跑者盜二壘，捕手傳球卻偏向右邊滾進右中外野草皮，跑者爬起來想衝三壘！這時誰去追球、撿到要傳哪裡？',
    options: [
      '中外野手或右外野手離得近的快去撿，撿起來馬上低平直傳「三壘壘包上的三壘手」！',
      '傳向一壘',
      '傳回本壘',
      '等跑者跑完再撿'
    ],
    correctIndex: 0,
    explanation: '球一旦漏到外野，跑者一定會想從二壘衝三壘！外野手撿到球第一眼就找三壘手，把球傳過去就能阻止他多推進！'
  },
  {
    id: 'RF-39', position: 'RF', title: '在「右外野與中外野之間」跟中外野手一樣有責任喊聲嗎？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右中外野間的飛球，中外野手沒喊聲' }, concept: '如果自己離球更近、中外野手沒喊聲，右外野手要大聲喊「My ball!」接下',
    question: '高飛球落在右外野與中外野之間，這次打得比較偏右邊，中外野手離比較遠沒有喊聲，而你衝過來穩穩接得到。你應該？',
    options: [
      '等中外野手先喊才敢接',
      '主動大聲喊「My ball! My ball!」衝過去接殺！不讓球落地變成安打！',
      '停下來看球掉地上',
      '跑去一壘'
    ],
    correctIndex: 1,
    explanation: '雖然中外野手有優先權，但「離球近、有把握接的人沒聽到對方喊聲時，就一定要主動喊『我來！』」絕對不能兩個人都客氣不接喔！'
  },
  {
    id: 'RF-40', position: 'RF', title: '右外野手在「一壘有人、打者打出右外野方向軟弱飛球」時',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '一二壘手後方小飛球，一壘跑者停在一壘與二壘中間猶豫' }, concept: '全力衝前接殺，若一壘跑者離壘太遠馬上傳一壘抓雙殺；若沒接到也要快傳二壘抓封殺！',
    question: '無人出局一壘有人，打者打出一二壘手後方的小飛球！一壘跑者不敢跑太遠，卡在一二壘中間看你接不接得到！你衝上去接這顆球時，如果「確定接不到在面前落地」了，撿起來應該傳向哪裡？',
    options: [
      '傳向「二壘」封殺一壘跑者！（因為他停在半路，傳二壘一定抓得到！）',
      '傳給投手',
      '抱在手裡',
      '傳向三壘'
    ],
    correctIndex: 0,
    explanation: '超聰明！一壘跑者為了看會不會被接殺通常只敢跑一半；一旦球落地了，他就必須「強迫跑向二壘」！右外野手撿球馬上傳二壘，常能輕鬆抓到一個封殺出局數！'
  },
  {
    id: 'RF-41', position: 'RF', title: '如果「沒有人在壘」一壘手自己接球踩一壘，右外野手也要動嗎？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘正面滾地球' }, concept: '球打出去時不知道一壘手會不會傳給投手或漏球，一樣要往一壘後方移動保持好習慣',
    question: '打者打出一壘方向滾地球，就算一壘手看起來接得很穩可以自己踩壘，右外野手為什麼還是要先往一壘方向跑幾步？',
    options: [
      '因為萬一球打到不平的紅土彈起來沒接穩、或一壘手離壘要傳給補位投手傳歪了，右外野手已經在半路上能立刻幫忙救球！',
      '純粹跑步好玩',
      '想去一壘聊天',
      '沒有原因'
    ],
    correctIndex: 0,
    explanation: '好習慣就是要「每一球都做到位」！就算最後沒發生暴傳，這幾步移動也能讓你永遠保持在比賽節奏裡，不會變成木頭人！'
  },
  {
    id: 'RF-42', position: 'RF', title: '兩人出局三壘有人，打者打穿一二壘防線形成右外野安打',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '兩出局三壘有人，右外野一壘安打' }, concept: '三壘跑者會輕鬆得分，快撿起來傳向二壘（防止打者趁機跑上二壘）',
    question: '兩人出局三壘有人，打者打出右外野安打，三壘跑者已經跑回本壘了，這時打者踩過一壘正想看你傳哪裡、準備偷跑二壘！你撿球後該傳給誰？',
    options: [
      '還用力丟向本壘',
      '穩穩把球快傳給守在「二壘壘包」的游擊手或二壘手，把打者擋在一壘，不讓他多跑上得點圈！',
      '把球丟給捕手',
      '站在原地懊惱'
    ],
    correctIndex: 1,
    explanation: '三壘跑者已經回來抓不到了，千萬別再亂丟本壘送打者免費上二壘！快傳給二壘壘包上的內野手，守住二壘就是最棒的選擇！'
  },
  {
    id: 'RF-43', position: 'RF', title: '右外野手與牆壁距離的自我保護',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '安全守則',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '接近右外野圍牆的飛球' }, concept: '賽前確認外野牆壁或邊界標誌，追球時聽中外野手提醒',
    question: '有些社區棒球場沒有紅土警戒區，只有綠色塑膠網或樹叢當作外野圍牆。右外野手追深遠飛球快到牆邊時，最安全的方法是？',
    options: [
      '閉著眼睛衝到底撞過去',
      '聽中外野手喊「小心牆！」，接近時先瞄一眼牆壁位置並伸手輕觸確認，再穩穩接球（保護自己安全第一）！',
      '跳出網子外面',
      '放棄所有的深遠飛球'
    ],
    correctIndex: 1,
    explanation: '沒有警戒區更要靠眼睛餘光跟中外野手的聲音提醒！先確認牆壁位置再接球，安全又不會撞傷喔！'
  },
  {
    id: 'RF-44', position: 'RF', title: '右外野手長傳回內野時的「傳球高度」',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'RF', to: '3B', label: '右外野長傳三壘或二壘' }, concept: '壓低傳球軌跡（穿過轉傳手胸口到頭頂高度），絕不吊高拋物線',
    question: '為什麼外野手長傳內野時，教練都說「傳球要像雷射光一樣平平的，不要傳高高的彩虹球」？',
    options: [
      '因為高高的球會打到小鳥',
      '因為彩虹球飛得太慢了，跑者早就上壘了！平直的低平球飛行時間最短，而且轉傳手要截球也接得到！',
      '因為平球比較輕鬆',
      '因為彩虹球比較好看但會扣分'
    ],
    correctIndex: 1,
    explanation: '球在空中飛越久，跑者就跑越遠！壓低身體重心順著墊步傳出低平球（或一彈跳），才能真正把跑者阻殺在壘包前！'
  },
  {
    id: 'RF-45', position: 'RF', title: '兩人出局一壘有人，右外野手追到「牆邊安打球」但打者與跑者都在跑',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '兩出局一壘有人，右外野深遠安打' }, concept: '傳給出來接應的「二壘手（Relay man）」，聽他喊聲或看一壘手本壘 Cut-off 線',
    question: '兩人出局一壘有人，打者打出右外野深遠二壘安打滾到牆邊，一壘跑者繞過三壘全力衝本壘！你追到牆邊撿到球，要傳給誰最快？',
    options: [
      '自己直接從牆邊硬丟向本壘（肯定飛不到而且會偏掉）',
      '用力把球平傳給出來草皮接應的「二壘手（Relay man）」，讓他再全力轉傳回本壘或三壘！',
      '傳給左外野手',
      '跑回內野'
    ],
    correctIndex: 1,
    explanation: '從牆邊這麼遠的地方直接丟本壘一定丟不準！傳給跑出來接力的二壘手「兩段轉傳」，球才會又快又準地進到本壘或抓二壘！'
  },
  {
    id: 'RF-46', position: 'RF', title: '比賽前跟隊友「傳接球熱身（Catch Ball）」的正確態度',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽前熱身',
    ball: { type: 'none', from: 'RF', to: 'CF', label: '外野手長距離傳接球熱身' }, concept: '賽前拉遠距離做長傳練習，才能讓比賽時手臂有力又不受傷',
    question: '賽前練習傳接球（Catch ball）時，外野手為什麼要把距離慢慢拉遠練習長傳？',
    options: [
      '為了把手丟痠',
      '先把肩膀肌肉熱開，並練習「墊步傳一彈跳到隊友胸口」的手感，比賽時傳球才不會暴傳也不容易拉傷！',
      '因為離隊友越遠越安靜',
      '為了比賽誰力氣大'
    ],
    correctIndex: 1,
    explanation: '充分熱身能保護手臂不受傷，而且先抓好長傳的距離與準度，上場就能穩穩把球傳到轉傳手手套裡！'
  },
  {
    id: 'RF-47', position: 'RF', title: '右外野手看到「一壘手與二壘手中間的滾地球」沒攔住',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '球從二壘手手套邊穿出來滾向右外野' }, concept: '早就做好準備啟動迎球，把球擋下來把打者留在一壘',
    question: '打者打出一二壘之間的強襲球，二壘手飛撲沒碰到，球滾向右外野！為什麼平常有做「Split step（預備墊步）」的右外野手能最快攔到這顆球？',
    options: [
      '因為球還沒穿出內野時，你早就已經起動往內縮了，這時候就能馬上迎前攔住球阻止他跑二壘！',
      '因為這顆球比較慢',
      '因為打者跑比較慢',
      '純粹運氣好'
    ],
    correctIndex: 0,
    explanation: '外野手的價值就是在內野漏球時立刻把關！提前啟動迎球，打者就只敢乖乖停在一壘囉！'
  },
  {
    id: 'RF-48', position: 'RF', title: '換局時一壘手還沒就位（或剛下場換上新的一壘手）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '換局守備',
    ball: { type: 'none', from: 'RF', to: '1B', label: '換局守備溝通' }, concept: '隨時注意隊友位置並大聲互相提醒幾出局',
    question: '每當換局或場上換了一個新的打者上場，右外野手跟中外野手、左外野手之間可以互相喊什麼來打氣？',
    options: [
      '互相大喊「現在幾出局、誰在壘上、球來往哪裡傳！」並給投手喊聲加油！',
      '互相做鬼臉',
      '保持安靜不要出聲',
      '背對內野聊天'
    ],
    correctIndex: 0,
    explanation: '外野三兄弟互相關照喊聲，整支球隊都會感覺非常有精神、充滿安全感！'
  },
  {
    id: 'RF-49', position: 'RF', title: '三壘滾地球沒接到時，右外野手需要衝去三壘嗎？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘滾地球穿過三壘防線' }, concept: '三壘穿出去是左外野手追球；右外野手應維持注意一壘與右半邊，不亂跑空右外野',
    question: '三壘強襲球穿過三壘手防線滾向左外野，左外野手正跑去撿球。這時候右外野手應該跑去三壘嗎？',
    options: [
      '要跑去三壘',
      '不用跑去三壘！三壘與左邊是左外野手和游擊手的防區；右外野手應該往「一二壘方向」內縮移動看管一壘暴傳或補位一壘後方即可！',
      '跑去左外野幫忙',
      '跑去本壘'
    ],
    correctIndex: 1,
    explanation: '守備各有分工！如果球在左邊，右外野手跑到右半邊內縮注意一二壘就好，絕不要全隊都擠到左邊去而讓右半邊唱空城計喔！'
  },
  {
    id: 'RF-50', position: 'RF', title: '右外野手在社區棒球隊的價值與驕傲',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後總結',
    ball: { type: 'none', from: 'RF', to: 'RF', label: '右外野防線守護神' }, concept: '勤勞補位一壘後方、穩穩擋下安打、大膽長傳三壘與本壘',
    question: '在國小社區棒球隊裡，教練最喜歡看到右外野手展現哪三個好表現？',
    options: [
      '站著發呆、只接高飛球不補位、慢慢丟高拋球',
      '每球傳一壘都主動去補位、積極喊「My ball!」接飛球、安打球穩穩擋住並低平回傳轉傳手！',
      '躲在牆壁後面、從不喊聲、只跟一壘手聊天',
      '每一球都飛撲'
    ],
    correctIndex: 1,
    explanation: '做到「勤補位、肯喊聲、穩擋球、傳低平」，你就是全場最帥氣、最讓對手不敢多跑壘包的右外野守護神！'
  }
);
