QUESTIONS.push(
  {
    id: '1B-U12-1', level: 'advanced', position: '1B', title: '先踩一壘再傳二壘（解除強迫進壘）的口令',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘壘包旁強襲球' }, concept: '先踩一壘會解除二壘強迫進壘，傳二壘後需大喊提醒游擊手「觸殺（Tag）！」',
    question: '一人出局一壘有人，你接到一壘壘包旁滾地球並選擇先自踩一壘抓打者，再轉身傳二壘給游擊手抓雙殺。為了避免游擊手只踩壘忘記觸殺，傳球後應該立刻大喊什麼？',
    options: [
      '「踩二壘！踩二壘！」提醒游擊手用最快速度踩過壘包',
      '「補一壘！」提醒投手或二壘手趕快回來踩住白色一壘壘包',
      '「傳三壘！」預防原本的一壘跑者繞過二壘繼續偷跑上三壘',
      '「觸殺！觸殺（Tag）！」提醒游擊手打者出局後二壘已非強迫進壘'
    ],
    correctIndex: 3,
    explanation: 'U12 比賽最常看到一壘手先踩一壘後傳二壘，結果游擊手習慣性地踩一下二壘就慶祝雙殺，讓跑者安全上二壘！大喊「觸殺（Tag）！」能立刻救回這個雙殺！'
  },
  {
    id: '1B-U12-2', level: 'advanced', position: '1B', title: '3-6-3 雙殺先傳二壘時如何打開傳球線',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '離一壘幾步的一壘滾地球' }, concept: '往界內草皮側跨步打開傳二壘路線，避開跑在壘線上的跑者',
    question: '無人出局一壘有人，你在離一壘壘包 4 步遠處接到滾地球，決定先傳二壘給游擊手啟動「3-6-3 雙殺」。傳球時一壘跑者正好在壘線上跑向二壘，你該怎麼打開傳球線？',
    options: [
      '往內野草皮側（投手丘方向）跨出一步，閃開跑者再平直傳給二壘',
      '停在原地拉高拋物線，讓球從跑者的頭頂上方飛過再落進手套',
      '往界外區退兩步，從跑者右手邊外側繞過去傳給二壘壘包',
      '先自己衝回去踩一壘，這樣就完全不需要閃避一壘跑者的路線'
    ],
    correctIndex: 0,
    explanation: '往內野草皮側跨一步就能完美避開跑者身體！傳給游擊手胸口後，看一眼如果投手已經衝過來補一壘就喊「投手進！」，你自己離得近就快跑回去。'
  },
  {
    id: '1B-U12-3', level: 'advanced', position: '1B', title: '一壘有人短打：投手喊聲接球時的補位切換',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '6局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘線邊短打球' }, concept: '投手喊「My ball!」接球時，離一壘最近的一壘手立刻退回一壘接球',
    question: '無人出局一壘有人，打者點出短打球在投手和一壘手之間。這時投手衝上來離球更近並大喊「My ball! My ball!」，如果二壘手還沒衝到一壘，一壘手應該？',
    options: [
      '繼續跟著投手衝到球旁邊，萬一投手漏接可以馬上在旁邊撿起來',
      '大喊「你接！」並立刻退回一壘壘包內側準備接投手的傳球',
      '立刻轉身跑去二壘壘包補位，把一壘壘包交給衝上來的二壘手',
      '停在原處蹲低身體，以免擋住投手把球傳向二壘抓領先跑者的路線'
    ],
    correctIndex: 1,
    explanation: '「誰能最穩接球就給誰接，沒接球的人立刻補最近的壘包！」看到投手接球了，一壘手馬上回一壘並大喊讓二壘手知道，傳球才不會沒人接！'
  },
  {
    id: '1B-U12-4', level: 'advanced', position: '1B', title: '本壘 Cut-off 聽見「Cut 二壘！」的側身轉傳',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打回傳本壘，一壘手擔任 Cut-off' }, concept: '側身站位（左肩指本壘）對齊外野手，接球同時往左轉半圈順傳二壘',
    question: '一人出局二壘有人，右外野安打回傳本壘，你擔任本壘 Cut-off。捕手突然大喊「Cut 二壘！（Cut 2!）」要你截下來傳二壘抓打者！在等外野回傳球時怎麼站位轉身最快？',
    options: [
      '雙腳正對著右外野手站好，接到球後再向後轉身 180 度找二壘',
      '左肩指向本壘、右肩指向外野側身站位，接球往左順勢轉身就傳二壘',
      '先跑去二壘壘包跟游擊手會合，再一起看右外野手有沒有要傳回來',
      '完全背對右外野手站在本壘前面，聽到喊「Cut！」再轉頭伸手接球'
    ],
    correctIndex: 1,
    explanation: '側身站位（左肩朝本壘）的 Cut-off 姿勢能讓你同時用餘光看外野和內野，一旦聽到「Cut 二壘！」，接球同時往左後方轉半圈馬上就能平直傳出！'
  },
  {
    id: '1B-U12-5', level: 'advanced', position: '1B', title: '本壘 Cut-off 聽到捕手只喊「Cut！」沒有喊壘包',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打回傳，捕手喊「Cut！」但打者乖乖停在一壘' }, concept: '捕手喊「Cut！」截下來控球就好，看打者沒動就抓穩交回投手',
    question: '你擔任本壘 Cut-off 聽到捕手大喊「Cut！Cut！」（沒有喊二壘也沒有喊三壘），你把球截下來轉頭一看，打者乖乖停在一壘沒有多跑。此時一壘手應該？',
    options: [
      '自己把球穩穩拿在手上控制場上所有跑者，再交回給投手',
      '立刻墊步把球轉傳給二壘上的游擊手，做一次威嚇傳球',
      '把球輕輕低手拋進本壘給捕手，確保本壘板前沒有漏球危機',
      '趕快轉身把球傳回一壘給補位的二壘手，看能不能牽制打者'
    ],
    correctIndex: 0,
    explanation: '截球的目的除了抓多跑的打者之外，就是「不讓球飛進本壘造成無謂暴傳」並停住所有跑者！看到打者沒動就把球抓穩，零失誤最棒。'
  },
  {
    id: '1B-U12-6', level: 'advanced', position: '1B', title: '一三壘有人時一壘手「站後方守備（Play Behind）」的戰術意義',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'none', from: '1B', to: '1B', label: '一三壘有人，防止一壘跑者輕易起跑' }, concept: '一三壘有人通常不輕易長傳二壘抓盜壘，站後方能守住一二壘間安打與雙殺',
    question: '六局下領先 1 分、一人出局一三壘有人，對手可能打安打或雙盜壘！如果教練叫你「站後方守備（不貼在一壘壘包）」，主要是為了？',
    options: [
      '讓一壘跑者離壘遠一點，方便捕手接球後突然傳一壘牽制抓他',
      '守住一二壘間強襲安打並方便抓雙殺（因一壘盜二壘通常不硬傳）',
      '縮短一壘手衝向本壘防強迫取分的距離，同時準備接傳一壘',
      '方便右外野手看清楚一壘跑者的起跑動作，提早做補位準備'
    ],
    correctIndex: 1,
    explanation: '一三壘有人時對手如果發動雙盜壘，我們常常選擇保住三壘那分而不硬傳二壘！所以一壘手站後面一點守住一二壘間的滾地球抓雙殺，反而能守住這局。'
  },
  {
    id: '1B-U12-7', level: 'advanced', position: '1B', title: '球打中一壘白色壘包後彈出界外區',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '球打中一壘壘包彈向右外野界外區' }, concept: '白色壘包在界內區，撞到壘包就算界內活球，無論之後彈去界內或界外',
    question: '打者打出一記沿著一壘邊線滾過去的球，剛好「砰！」一聲撞到一壘白色壘包後彈向右外野界外區！這球該怎麼判斷與處理？',
    options: [
      '因為彈出邊線外落地，屬於界外球，可以走回壘包等下一球',
      '若先彈到橘色安全壘包（界外壘包）才算界內，彈到白色壘包（界內壘包）後出界算界外',
      '撞到白色壘包（界內壘包）就算界內活球！立刻轉身衝去界外追球並大喊補位',
      '這球變成死球，裁判會讓打者站上一壘、自己退回守備區'
    ],
    correctIndex: 2,
    explanation: '一壘和三壘的界內白色壘包都在界內區！只要球先撞到界內壘包，不管之後彈去哪裡都是「界內安打（活球）」，千萬別以為彈出線外就是界外而站著不動喔！'
  },
  {
    id: '1B-U12-8', level: 'advanced', position: '1B', title: '兩出局不死三振漏接傳球後的應對',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'C', to: '1B', label: '不死三振捕手傳一壘偏掉或漏掉' }, concept: '打者已過一壘時立刻撿球盯住他，防止他趁漏球直接衝二壘',
    question: '兩人出局不死三振，捕手快傳一壘給你時因為打者跑在旁邊有點擋住視線，球打到你手套邊緣掉在地上一步，打者這時剛踩過一壘！你該？',
    options: [
      '立刻撿起球趕快回踩一壘壘包，因為不死三振踩一壘都算出局',
      '既然打者已經跑過一壘了，就把球讓給補位一壘的右外野手去撿',
      '向主審舉手示意打跑者跑在線內妨礙接球，請求判打者出局',
      '立刻撿起球盯住打者，防止他看到漏球趁機繞過一壘衝上二壘'
    ],
    correctIndex: 3,
    explanation: '打者只要過一壘而且往右轉就安全了，但很多打者看到球漏在地上會想直接衝二壘！撿起來拿穩盯住他，絕不讓他白白上二壘。'
  },
  {
    id: '1B-U12-9', level: 'advanced', position: '1B', title: '右外野深遠二壘安打時去當本壘 Cut-off 的時機',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠二壘安打，一壘跑者繞過二壘' }, concept: '確認打者確定過一壘不會回一壘後，立刻全力衝去本壘前轉傳線',
    question: '無人出局一壘有人，打者打出右外野深遠長打，一壘跑者繞過二壘往三壘甚至本壘衝！一壘手確定這球沒被接殺後，應該何時移動去當本壘 Cut-off？',
    options: [
      '球一打出去的瞬間就直接棄守一壘，跑去本壘前站好',
      '等右外野手把球撿起來準備出手那一刻再移動到本壘線',
      '確認打者已經過一壘不會折返後，立刻全力衝去本壘前轉傳線舉手',
      '先站在一壘壘包等一壘跑者繞過三壘，確定他衝本壘才跑過去'
    ],
    correctIndex: 2,
    explanation: '如果球一打出去就跑掉，萬一打者突然在半路急煞車回一壘就沒人看管了！確認打者過一壘不會回頭，就立刻全速衝去本壘前對齊！'
  },
  {
    id: '1B-U12-10', level: 'advanced', position: '1B', title: '與投手同時追一壘丘側滾地球，投手先喊「My ball!」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘手與投手丘之間的慢滾地球' }, concept: '聽到投手喊聲接球，一壘手立刻折返跑回一壘壘包內側準備接球',
    question: '打者打出介於一壘手與投手丘之間的慢滾地球。如果你衝上去剛好跟投手一起到球邊，發現投手已經蹲下來接並喊「My ball!」，這時一壘手應該？',
    options: [
      '立刻大喊「你接！」並全速折返跑回一壘壘包內側舉手接球',
      '停在投手旁邊擋住打跑者視線，讓二壘手跑進一壘壘包補位',
      '直接跑去二壘壘包補位，因為投完球的投手會自己帶球跑去踩一壘',
      '留在原地幫投手大喊指揮他看一壘還是看本壘再傳球'
    ],
    correctIndex: 0,
    explanation: '看到投手接球了，一壘手馬上轉身跑回一壘當接球點是最快的！只要兩人溝通清楚，就絕對不會撞在一起。'
  },
  {
    id: '1B-U12-11', level: 'advanced', position: '1B', title: '短打點成一壘線邊小飛球被接殺後的雙殺',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘手衝前飛撲接殺短打小飛球' }, concept: '自己回踩一壘或拋給補位一壘的二壘手踩壘，封殺回不去的跑者',
    question: '無人出局一壘有人，對方短打點成一壘線邊小飛球，你衝上去在球落地前穩穩接殺！此時看見一壘跑者已經跑到一二壘中間回不去了，你應該？',
    options: [
      '傳給已經補位在二壘的游擊手，封殺跑向二壘的跑者',
      '直接把球傳回本壘給捕手，防止跑者趁亂連繞壘包',
      '自己回踩一壘，或拋給已經補位到一壘的二壘手踩壘抓雙殺',
      '立刻把球傳給投手丘上的投手，請投手去追趕一壘跑者'
    ],
    correctIndex: 2,
    explanation: '因為二壘手已經跑來一壘補位（或者你自己離一壘超近），直接傳給一壘補位隊友或自己踩一壘就能輕鬆抓雙殺！'
  },
  {
    id: '1B-U12-12', level: 'advanced', position: '1B', title: '一二壘間夾殺：一壘手拿球追跑者時的舉球與逼迫',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '1B', label: '一壘跑者被夾殺在一二壘之間' }, concept: '高舉球讓二壘手看清出手時機，全速追趕逼出單一方向奔跑後一次傳球觸殺',
    question: '投手牽制一壘抓到跑者離壘太遠，跑者停在一二壘中間！一壘手拿球準備追他時，要怎麼跑才最容易在 1~2 次傳球內抓到他？',
    options: [
      '先把球傳給二壘手再叫他傳回來，來回傳幾次消耗跑者體力',
      '用雙手把球藏在手套裡跑過去，避免二壘跑者看清楚什麼時候出手',
      '高舉球全力追趕逼跑者轉身全速衝刺，等二壘手喊要球時一次平傳觸殺',
      '站在原地假裝丟球三次，等跑者自己往二壘跑再傳給游擊手'
    ],
    correctIndex: 2,
    explanation: '夾殺時高舉著球，二壘端的隊友才看得清楚你要不要傳球；全力加速逼跑者做出單一方向衝刺，再一次傳球就能輕鬆解決！'
  },
  {
    id: '1B-U12-13', level: 'advanced', position: '1B', title: '打者跑過一壘後往左跨步試探二壘的規則',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '右外野安打打者衝過一壘' }, concept: '跑過一壘時若往左轉向二壘做出進壘企圖，就失去保護可被觸殺',
    question: '打者打出右外野安打全力衝過一壘，但他跑過頭後「往左轉（面向二壘方向）」跨了一大步才急煞停住！這時候一壘手已經接到右外野傳來的球了，可以？',
    options: [
      '必須等他真的起跑衝向二壘超過三步以後，才可以把球傳向二壘',
      '不能觸殺他，因為只要沒有跑超過一二壘中間線都算受保護',
      '先拿球踩一下一壘壘包，這樣就算他跑過頭沒有安全回壘而出局',
      '立刻拿球觸殺他，因他往二壘方向做出進壘企圖就失去保護'
    ],
    correctIndex: 3,
    explanation: '這是 U12 很重要的規則細節！打者跑過一壘只能「往右（界外）」或直線走回一壘；一旦往左邊二壘方向做出想進壘的動作，一壘手就能直接觸殺他出局！'
  },
  {
    id: '1B-U12-14', level: 'advanced', position: '1B', title: '接捕手牽制一壘球時的站位與觸殺點',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'C', to: '1B', label: '捕手快傳一壘牽制離壘跑者' }, concept: '踩壘包內側伸手給目標，接球壓在壘包二壘側前緣地面等跑者撲回來',
    question: '一壘跑者每次捕手接完球後都慢慢散步不回一壘！你跟捕手對到眼神，捕手突然起身傳一壘牽制！這時一壘手站哪裡接球最安全又快？',
    options: [
      '踩在壘包界外側面對本壘，接球後往一壘跑者肩膀位置揮過去',
      '站在壘包內側給捕手目標，接球立刻將手套壓在壘包二壘側前緣地面',
      '跨在壘包上把左腳擋在二壘側前緣，讓撲回來的跑者減速停下來',
      '退到壘包後方兩步等捕手把球傳過來，再往前跑去踩白色壘包'
    ],
    correctIndex: 1,
    explanation: '站在內側既避開跑者撲回一壘的身體，又讓捕手看得到超大的傳球通道，接球往壘包前緣一壓就能漂亮觸殺！'
  },
  {
    id: '1B-U12-15', level: 'advanced', position: '1B', title: '一二壘有人短打，聽捕手喊「三壘！」的長傳風險控管',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '6局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一二壘有人短打點向一壘側' }, concept: '轉身看清楚補位三壘的游擊手手套才出手；沒把握則穩傳一壘',
    question: '無人出局一二壘有人，打者點出一壘側短打球，你全力衝上去撿起來！此時捕手大喊「三壘！三壘！」。這時候一壘手轉身傳向三壘時要特別注意什麼？',
    options: [
      '不用回頭看三壘，直接把球全力丟向三壘壘包方向搶時間',
      '先跑去觸殺往一壘跑的打者，再轉身傳三壘抓二壘跑者',
      '先傳給投手丘上的投手，再由投手轉傳給三壘手觸殺跑者',
      '轉身看清補位三壘的游擊手手套且確定不會砸到跑者才傳，沒把握則傳一壘'
    ],
    correctIndex: 3,
    explanation: '一壘傳三壘是全內野對角線最長的傳球！轉身看清楚三壘（游擊手已在那裡）才出手，如果覺得太遠沒把握，改傳一壘抓穩出局數也是非常聰明的判斷！'
  },
  {
    id: '1B-U12-16', level: 'advanced', position: '1B', title: '兩出局一壘與捕手之間的界外高飛球分工',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘側界外高飛球，捕手跟一壘手都跑過去' }, concept: '一壘手沒穿厚重護具且正面迎球，追得到應大喊「My ball!」主動接殺',
    question: '兩人出局沒人在壘，打者打出一壘側界外高飛球，就在你和捕手中間偏一壘一點點！這時一壘手應該怎麼做最安全？',
    options: [
      '讓捕手接，因為捕手在界外區接這種高飛球比一壘手更有經驗',
      '大喊「My ball!」主動接殺，因一壘手沒穿重護具且正面迎球最穩',
      '立刻跑回一壘壘包踩好，讓捕手跟二壘手兩個人去決定誰接',
      '兩個人一起衝過去，誰先碰到球就由誰把球接進手套裡'
    ],
    correctIndex: 1,
    explanation: '內野高飛球讓給沒有穿重裝備的內野手接是最穩的！大喊「My ball!」既展現責任感，也能保護捕手不用冒險衝撞。'
  },
  {
    id: '1B-U12-17', level: 'advanced', position: '1B', title: '接殺一壘平飛球後一壘跑者離壘太遠',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局下・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘平飛球被一壘手接殺，一壘跑者離壘' }, concept: '自己直接踩一壘白色壘包封殺回不去的跑者完成雙殺，零傳球風險',
    question: '一人出局一壘有人，你跳起來接殺一記一壘方向平飛球，一壘跑者剛好起跑盜二壘已經過一半了！這時你離一壘只剩兩步，最安全的雙殺結束方式是？',
    options: [
      '把球傳給進二壘的游擊手，把一壘跑者封殺在二壘前',
      '把球傳給捕手，讓捕手確認一壘跑者是不是已經過了二壘',
      '先大喊「雙殺！」再拿著球往二壘跑去跟一壘跑者賽跑觸殺',
      '自己直接跑過去踩一下一壘白色壘包，抓下第 3 出局完成雙殺'
    ],
    correctIndex: 3,
    explanation: '接殺平飛球後跑者必須回踩原本的壘包，只要比他早踩到一壘壘包就自動封殺出局！零傳球風險直接下班！'
  },
  {
    id: '1B-U12-18', level: 'advanced', position: '1B', title: 'Infield Fly 宣告後卻落在界外區的判定',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一二壘有人無人出局，一壘高飛球，裁判宣告 Infield Fly' }, concept: '未碰觸前直接掉在界外區（一壘包前）就是普通界外球，不算必死出局',
    question: '無人出局一二壘有人，打者打出一壘側線邊高飛球，裁判宣告「Infield Fly（若為界內球則必死）！」。如果這顆球沒人碰到直接掉在「一壘包前的界外區」呢？',
    options: [
      '只要裁判喊了 Infield Fly，掉在界外區打者依然自動出局',
      '變成普通界外球（Foul ball），打者不算必死出局、要回來繼續打',
      '一二壘跑者各自進一個壘包，打者則被判妨礙守備出局',
      '球變成界外活球，一壘手撿起來踩一壘依然能抓到雙殺'
    ],
    correctIndex: 1,
    explanation: '裁判宣告 Infield Fly 時通常會說「Infield Fly, if fair（如果是界內球）！」如果在界外區沒人碰到落地就是普通界外球；所以能安全接殺還是要盡力接！'
  },
  {
    id: '1B-U12-19', level: 'advanced', position: '1B', title: '二壘有人短打，一壘手衝前接球後的傳一壘目標',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '3局下・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '二壘有人短打點向一壘側，一壘手撿球' }, concept: '二壘有人短打一壘手衝前時，二壘手會去補一壘',
    question: '無人出局二壘有人，打者把短打球點向一壘側，你全力衝上來接起球。捕手大喊「一壘！一壘！」（因為二壘跑者已經快踩到三壘了）。這時你要傳給補位在哪裡的隊友？',
    options: [
      '傳給退回一壘壘包外側接應的「捕手」',
      '傳給已經補位到一壘壘包內側的「二壘手」穩穩刺殺打者',
      '傳給從三壘衝回來補位一壘的「三壘手」',
      '傳給留在二壘壘包上的「游擊手」，由游擊手轉傳一壘'
    ],
    correctIndex: 1,
    explanation: '二壘有人短打時一壘手衝上來，二壘手一樣要去一壘補位（游擊手補三壘）！聽捕手喊「一壘！」就安心傳給補位一壘的二壘手。'
  },
  {
    id: '1B-U12-20', level: 'advanced', position: '1B', title: '擔任中外野回傳本壘 Cut-off 的站位距離',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野安打回傳本壘' }, concept: '站在距本壘約 12~15 公尺（投手丘與本壘連線前端）對齊中外野手',
    question: '二壘有人，中外野安打回傳本壘，你跑去擔任本壘 Cut-off。應該站在距離本壘多遠的位置最合適？',
    options: [
      '緊貼在本壘板前 2 公尺處，這樣才聽得最清楚捕手的喊聲',
      '站在距本壘約 12~15 公尺處對齊直線，方便捕手喊 Cut 後再轉傳二壘',
      '站在二壘壘包前方 2 公尺處，縮短中外野手第一段傳球的距離',
      '直接退到本壘板後面，幫捕手擋住可能落地彈起來的暴傳球'
    ],
    correctIndex: 1,
    explanation: '離本壘 12~15 公尺剛好是轉傳黃金位置！捕手喊 Cut 時你接球離二壘和三壘都不遠，球速也還很夠，截下來轉傳超有威力。'
  },
  {
    id: '1B-U12-21', level: 'advanced', position: '1B', title: '跳起來接偏高傳球後，腳落地該做的事',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'SS', to: '1B', label: '游擊手傳一壘偏高球' }, concept: '球進手套但腳在空中不算踩壘！落地瞬間要補踩一壘或觸殺打者',
    question: '游擊手傳一壘偏高，你高高跳起來在空中穩穩接進手套了，但腳因此離開了壘包！當你雙腳落回地面時，打者才剛好快踩到一壘。這時該？',
    options: [
      '站在原地等壘審喊出局，因為球在打者踩壘前就已經進手套了',
      '把球轉交給衝過來補位的投手，由投手再踩一次白色壘包',
      '落地瞬間馬上用腳補踩一壘壘包（或直接觸殺跑過來的打者）',
      '趕快把手套往前伸向游擊手方向，證明自己有接住球'
    ],
    correctIndex: 2,
    explanation: '接球時腳在空中是不算踩壘的！落地那一瞬間記得趕快用腳點一下白色壘包（或者用拿球的手套觸殺他），很多接近的球都能這樣抓出局！'
  },
  {
    id: '1B-U12-22', level: 'advanced', position: '1B', title: '偏往一壘線外側傳球的「掃觸（Swipe Tag）」',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'throw', from: '3B', to: '1B', label: '三壘傳一壘稍微偏一壘界外線側' }, concept: '離開壘包接球同時順勢掃觸打跑者並立刻收回手臂避撞',
    question: '三壘手傳向一壘不小心偏到一壘外側跑壘線上了，打跑者正全速衝過來！你離開壘包跨過去接住球後，順勢把持球手套輕輕掃過他身體（Swipe tag）並收回手臂，為什麼這樣很好？',
    options: [
      '這樣裁判會改判三壘手沒有暴傳，不會記在團隊失誤上',
      '只要手套有碰到跑者，就算球在裡面掉出來一樣算出局',
      '可以順便擋住打跑者的眼睛，讓他看不清楚安全壘包在哪裡',
      '即使腳離壘了，在跑者踩壘前觸殺一樣出局，且收手能避開撞傷'
    ],
    correctIndex: 3,
    explanation: '「接偏球順勢掃觸（Swipe tag）」是 U12 一壘手的超帥美技！就算腳被拉離壘包，只要手套先碰到還沒踩到壘包的打跑者，裁判一樣喊 Out！'
  },
  {
    id: '1B-U12-23', level: 'advanced', position: '1B', title: '看管一壘跑者後退開守備的精準時機',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'none', from: '1B', to: '1B', label: '看管一壘跑者' }, concept: '等投手前腳明確跨向本壘（確定沒牽制），立刻往右後方跨步準備',
    question: '一壘有跑者時，一壘手看管跑者後要何時退開進入一二壘間的守備姿勢才不會太早被投手牽制砸到，又不會太晚漏接安打？',
    options: [
      '看到投手一踏上投手板就先往右後方退開，免得投手牽制時來不及閃',
      '等打者真的揮棒打中球那一瞬間，再往一二壘之間跨步過去攔球',
      '全程都要把一隻腳黏在白色壘包上直到球打出來，才不會被牽制騙到',
      '盯著投手，等前腳明確跨向本壘投球那一瞬間立刻往右後方跨兩步'
    ],
    correctIndex: 3,
    explanation: '這叫「Timing the pitcher」！投手一旦前腳往本壘跨出去就絕對不可能再牽制一壘了，這時候馬上跨步進入防守姿勢，節奏剛剛好！'
  },
  {
    id: '1B-U12-24', level: 'advanced', position: '1B', title: '兩人出局一二壘有人，一壘滾地球的選擇',
    outs: 2, bases: { first: true, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '兩出局一二壘有人，一壘滾地球' }, concept: '自己踩一壘最快零失誤；不需多此一舉傳二壘或三壘',
    question: '兩人出局一二壘有人，你接到一壘滾地球，離一壘只有兩步，此時二壘手也在喊「踩一壘！」。你應該？',
    options: [
      '直接自己跑去踩一壘壘包抓第 3 出局（離壘遠再拋給補位投手）',
      '轉身傳給三壘手踩三壘，因為二壘跑者跑比較慢更容易封殺',
      '立刻傳向二壘給游擊手踩二壘，讓二壘手不用再跑回來一壘',
      '先看一眼二壘跑者有沒有回頭，再轉身傳給二壘手觸殺打者'
    ],
    correctIndex: 0,
    explanation: '兩人出局只要抓任何一個出局數！一壘就在面前自己踩一壘，零失誤直接拿第 3 個出局數！'
  },
  {
    id: '1B-U12-25', level: 'advanced', position: '1B', title: '滿壘無人出局一壘滾地球「絕對不能先踩一壘」的原因',
    outs: 0, bases: { first: true, second: true, third: true }, inningContext: '6局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '滿壘一壘滾地球' }, concept: '先踩一壘會解除本壘的強迫進壘，使捕手必須觸殺三壘跑者而變難抓',
    question: '無人出局滿壘，你在離一壘兩步處接到一壘滾地球！這時千萬「不能先踩一壘再傳本壘」，為什麼？',
    options: [
      '先踩一壘再傳本壘會變成 3-2 雙殺，少棒規則禁止一壘手這樣傳球',
      '因為一壘跑者這時會故意撞到一壘手，導致無法傳向本壘抓人',
      '先踩一壘會解除本壘強迫進壘，捕手必須觸殺三壘跑者變很難抓',
      '因為先踩一壘後捕手就只能傳二壘，不能再把球傳回一壘了'
    ],
    correctIndex: 2,
    explanation: '先傳本壘讓捕手只要踩本壘就抓到最危險的三壘跑者，然後打者才剛跑出一半，捕手再傳一壘給補位的二壘手或你回一壘接球，直接 3-2-3 雙殺還守住零失分！'
  },
  {
    id: '1B-U12-26', level: 'advanced', position: '1B', title: '左打者偷襲短打往一壘線邊時的補位確認',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '左打者突然偷點向一壘線邊' }, concept: '偷點球常讓補位人晚到，看清楚誰進一壘張開手套再出手',
    question: '無人出局一壘有人，左打者突然偷點向一壘側，你全力衝上來接球。因為你原本有退開兩步守備，這時二壘手可能還沒衝到一壘，而投手衝去一壘了！你接球後應該？',
    options: [
      '先假裝傳一壘再自己帶球衝過去，避免打跑者跟隊友撞在一起',
      '不用抬頭看直接低手拋向一壘方向，因為二壘手一定會衝過去接',
      '既然是左打者偷點，乾脆轉身傳二壘抓一壘跑者比較不會暴傳',
      '抬頭看清楚一壘壘包上誰到了並舉起手套，確認目標再穩傳過去'
    ],
    correctIndex: 3,
    explanation: '偷點球常常讓補位的人晚半秒到！所以接球後花 0.2 秒看清楚一壘誰張開手套再出手，絕不丟向空氣！'
  },
  {
    id: '1B-U12-27', level: 'advanced', position: '1B', title: '一壘界外深處飛球接殺後的二壘跑者防範',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘界外深處飛球，二壘有跑者' }, concept: '接殺後立刻轉身看「三壘方向」，防二壘跑者 Tag up 偷跑三壘',
    question: '一人出局二壘有人，打者打出一壘界外區偏深處的高飛球，你追過去接殺了！接殺這瞬間你的身體是背對著內野的，接下來馬上要？',
    options: [
      '急停轉身面向三壘方向，看看二壘跑者有沒有趁機 Tag up 衝三壘',
      '先把球交給旁邊補位的右外野手，自己再趕快跑回一壘壘包',
      '立刻傳給站在一壘與二壘之間的二壘手，請他看管二壘跑者',
      '走回一壘壘包踩一下後，再把球穩穩傳回給投手丘上的投手'
    ],
    correctIndex: 0,
    explanation: '二壘跑者最喜歡趁一壘手背對內野在界外接球時偷跑三壘！接完球立刻轉身看三壘、快速傳進內野控制跑者，才不會被偷走一個壘包！'
  },
  {
    id: '1B-U12-28', level: 'advanced', position: '1B', title: '兩出局一三壘有人，右外野安打當 Cut-off 的口令配合',
    outs: 2, bases: { first: true, second: false, third: true }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '兩出局一三壘有人，右外野安打' }, concept: '聽捕手或三壘手喊「Cut 三壘！」或「Cut 二壘！」，抓衝三壘或二壘的跑者結束該局',
    question: '兩人出局一三壘有人，打者打出右外野安打，三壘跑者早就跑回本壘了，而一壘跑者正全力衝向三壘！此時站在本壘 Cut-off 位置的一壘手應該聽從什麼準備？',
    options: [
      '自己回頭看三壘決定要不要截球，不用理會捕手的口令',
      '不管捕手喊什麼都放球進本壘，讓捕手去決定要不要傳三壘',
      '隨時聽捕手或三壘手喊「Cut 三壘／二壘！」，截下來快傳抓第 3 出局',
      '直接離開轉傳線跑回一壘壘包，抓繞過一壘偷跑過頭的打者'
    ],
    correctIndex: 2,
    explanation: '因為一壘跑者衝三壘時（兩人出局），抓到任何一個出局數都結束該局！Cut-off 轉傳截球抓三壘或二壘的打者，常常能拯救該局！'
  },
  {
    id: '1B-U12-29', level: 'advanced', position: '1B', title: '一二壘間夾殺：一壘手追趕跑者的跑動路線',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '一二壘間夾殺，跑者往二壘逃跑' }, concept: '靠在「界內草皮側（跑者的左邊）」追趕，傳給二壘端隊友才不會被跑者背影擋住',
    question: '一壘跑者在一二壘之間被夾殺，現在你拿球在後面追他（跑者正往二壘逃跑），這時一壘手應該跑在跑壘線的哪一邊追他，傳球給二壘手時才不會砸到跑者？',
    options: [
      '稍微靠在界內草皮側（跑者左邊）追趕，打開右手傳二壘的清楚視線',
      '完全跟在跑者正後方同一條直線上，距離越近越好',
      '跑到界外區那側去追趕，這樣右手臂揮臂才不會受到跑者影響',
      '先追到跑者旁邊停下來，等他往回跑向一壘時再轉身追他'
    ],
    correctIndex: 0,
    explanation: '跑在界內草皮側追趕，右手臂揮臂傳球時完全不會被跑者身體擋到！這是夾殺追擊的進階小技巧。'
  },
  {
    id: '1B-U12-30', level: 'advanced', position: '1B', title: '交球給補位投手時「不可藏在手套裡拋」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘滾地球，離一壘 5 步' }, concept: '右手把球拿出來清楚低手托出送到投手胸前，讓投手看得見球出手點',
    question: '一壘手接球後用低手輕拋給補位的投手時，為什麼一定要「右手把球拿出來」清楚低手拋過去，而不要用手套直接揮過去？',
    options: [
      '用手套遮住球揮過去，投手看不清球何時飛出與方向，極易漏接',
      '用手套直接揮過去球會飛得比較快，投手在跑動中來不及閃躲',
      '因為規則規定一壘手離壘傳球必須用右手拿球，不能用手套撥球',
      '右手拿球拋過去比較不會讓手套沾到紅土而影響下一球的接球'
    ],
    correctIndex: 0,
    explanation: '清楚的「Take the ball out（把球拿出來）」讓投手眼睛從你手裡一路看到自己手套裡，接球成功率會立刻變成百分之百！'
  },
  {
    id: '1B-U12-31', level: 'advanced', position: '1B', title: '二壘手去追一二壘間滾地球時，一壘手的反應',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '一二壘間滾地球，二壘手去追' }, concept: '確定二壘手接球了，一壘手立刻衝回一壘踩壘包當雙殺終點站',
    question: '一人出局一壘有人，你剛退開一壘兩步準備守備，打者打出一二壘之間的滾地球，二壘手往一壘側跑去接到了（距離一壘遠），而游擊手正進二壘。這時一壘手應該？',
    options: [
      '立刻衝回一壘壘包內側站好，準備接游擊手轉傳一壘的雙殺球',
      '繼續往二壘手方向跑過去協助接應，把一壘交給補位的投手',
      '跑去一壘後方界外區準備補位，預防游擊手轉傳一壘時暴傳',
      '直接跑去三壘壘包看管，以免一壘跑者趁雙殺沒完成時衝三壘'
    ],
    correctIndex: 0,
    explanation: '只要球確定由二壘手去接了，一壘手最重要的責任就是「最快速度回到一壘踩壘包」，成為雙殺的最後終點站！'
  },
  {
    id: '1B-U12-32', level: 'advanced', position: '1B', title: '兩出局一壘有人，跑者盜壘同時打出一壘滾地球',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '兩出局一壘有人，一壘滾地球' }, concept: '自己踩一壘抓打者最快最穩，絕不去追跑向二壘的一壘跑者',
    question: '兩人出局一壘有人，打者打出一壘滾地球，同時一壘跑者正好起跑盜二壘跑到一二壘之間！你接球後應該？',
    options: [
      '立刻轉身把球傳給進二壘的游擊手，觸殺跑到一半的一壘跑者',
      '拿著球追向在壘間停住的一壘跑者，先把他觸殺出局再踩一壘',
      '先傳向二壘再轉傳一壘，完成一次穩穩的 3-6-3 雙殺結束半局',
      '自己直接踩一壘壘包（或拋給補位投手踩一壘），刺殺打者結束這局'
    ],
    correctIndex: 3,
    explanation: '永遠不要放棄近在眼前的強迫出局！踩一壘直接抓打者是百分之百穩的出局數。'
  },
  {
    id: '1B-U12-33', level: 'advanced', position: '1B', title: '一壘「雙色安全壘包（Double Base）」的踩壘規則',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '少棒賽事規則',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '少棒球場的一壘雙色安全壘包（界內／界外）' }, concept: '打跑者衝一壘踩橘色（界外壘包），一壘手永遠只能踩白色（界內壘包）',
    question: '在許多少棒比賽中，一壘會放「白色（界內）＋橘色（界外）」雙色安全壘包（實務上也常放兩個白色壘包區分界內與界外）！內野手傳一壘抓打跑者時，一壘手必須踩哪一塊？',
    options: [
      '兩塊都可以踩，只要身體不要踩到界外區就算合法踩壘',
      '一壘手永遠只能踩白色那塊（界內壘包），橘色（界外壘包）專屬於衝刺的打跑者',
      '一壘手踩橘色那塊（界外壘包），白色那塊（界內壘包）留給打跑者踩',
      '必須兩隻腳同時各踩一塊，才不會被判妨礙跑壘'
    ],
    correctIndex: 1,
    explanation: '雙色安全壘包（或並排放置的兩個白色壘包）是為了避免跑者跟一壘手相撞受傷而設計！一壘手踩界內側的白色壘包、跑者踩界外側的橘色／界外壘包，各走各的跑道，安全又清楚。'
  },
  {
    id: '1B-U12-34', level: 'advanced', position: '1B', title: '接不死三振傳球時，給捕手清楚傳球通道的站位',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'C', to: '1B', label: '不死三振捕手傳一壘' }, concept: '踩白色壘包並大幅往「界內草皮側」踏步伸手，避開打跑者身體',
    question: '兩人出局不死三振，捕手撿起球準備從本壘後方傳一壘。為了讓捕手有一條不被打跑者擋住的傳球線，一壘手踩白色壘包時要往哪一邊伸出手套給目標？',
    options: [
      '站在壘包正後方二壘方向，等打跑者先通過後再伸手去接球',
      '往界外區橘色／界外壘包外側伸出手套，從打跑者右手邊外側接球',
      '踩白色壘包（界內壘包）並大幅往界內草皮側踏步張開雙手，給捕手清楚目標',
      '雙腳踩在壘包正上方站直舉高右手，讓捕手傳高球越過跑者'
    ],
    correctIndex: 2,
    explanation: '往界內側踏出一大步，就能避開跑在一壘線上與通道上的打跑者，捕手看過去是一條直線超好傳！'
  },
  {
    id: '1B-U12-35', level: 'advanced', position: '1B', title: '左外野安打時一壘手的守備任務（不需當 Cut-off）',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打，一壘跑者衝三壘，打者停在一壘' }, concept: '球在左外野時本壘 Cut-off 交給三壘或游擊手，一壘手守在一壘看管打者',
    question: '一壘有人，打者打出左外野一壘安打，一壘跑者衝上三壘，打者踩過一壘看情況。這時球在左外野，本壘轉傳手是三壘手或游擊手，那「一壘手」應該待在哪裡？',
    options: [
      '立刻跑去本壘前方與三壘手一起擔任雙重 Cut-off',
      '守在一壘壘包附近看著打者有沒有跑過頭，或大喊提醒隊友看壘',
      '跑去二壘壘包補位，讓二壘手可以去協助三壘或投手丘',
      '跑到投手丘後方補位，預防左外野手傳本壘時發生暴傳'
    ],
    correctIndex: 1,
    explanation: '不同方向的外野安打有不同的 Cut-off 分工！左外野安打一壘手不用跑去本壘前（交給三壘手/游擊手），守好一壘注意打者就對了！'
  },
  {
    id: '1B-U12-36', level: 'advanced', position: '1B', title: '二壘有人接殺一壘線邊平飛球後的雙殺視野',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '強勁一壘線邊平飛球，一壘手反手接殺！' }, concept: '接殺後立刻抬頭看「二壘跑者有沒有起跑」，若有就快傳二壘抓雙殺',
    question: '一人出局二壘有人，強力左打者拉打出一記時速超快的線邊平飛球，你反射動作伸出手套直接接殺了！接殺後馬上要看哪裡？',
    options: [
      '立刻抬頭看二壘跑者有沒有離壘太遠，有的話快傳二壘抓雙殺',
      '立刻踩一下一壘白色壘包，把已經起跑的打者封殺出局',
      '立刻把球傳給捕手，防止二壘跑者趁亂繞過三壘偷衝本壘',
      '先轉身看右外野手位置，確定這球沒有落到界外區'
    ],
    correctIndex: 0,
    explanation: '強勁平飛球很容易讓二壘跑者嚇一跳往前跑兩三步！接殺後立刻轉頭看一眼二壘，常能順手再抓一個出局數結束這局！'
  },
  {
    id: '1B-U12-37', level: 'advanced', position: '1B', title: '四壞球保送後的活球盯防（防偷跑二壘）',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: '1B', to: '1B', label: '四壞球保送打者上一壘' }, concept: '打者走上一壘仍是活球，確定他踩壘停好且投手回板再退開',
    question: '兩出局壘上沒人，打者獲四壞球保送慢跑上一壘。因為 U12 比賽有時會看到積極的球隊保送後「不減速直接衝二壘」！這時一壘手應該？',
    options: [
      '站在原地等打者踩壘後直接走回守備位置，完全不需注意二壘',
      '主動走到一二壘中間擋住他，提醒他保送只能走上一壘',
      '看著打者確實踩一壘並停好，等投手拿穩球踏上投手板才退開',
      '大喊叫捕手把球直接傳給二壘手，一壘這邊完全交給捕手看'
    ],
    correctIndex: 2,
    explanation: '很多球隊會利用「四壞球保送後偷衝二壘」這招奇襲！只要一壘手看著他踩一壘停好、確定投手拿穩球了才移開，就完全不怕這招！'
  },
  {
    id: '1B-U12-38', level: 'advanced', position: '1B', title: '離壘接住偏離一壘的暴傳球後的補救',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '6局上・平手',
    ball: { type: 'throw', from: 'C', to: '1B', label: '捕手傳一壘偏到界內草皮側一點' }, concept: '離壘把球接穩後，自己回踩一壘或直接攔截觸殺跑過來的打者',
    question: '兩人出局不死三振，捕手傳來的球偏往界內草皮側，你踩著一壘絕對碰不到。這時候離開壘包衝過去把球接住後，若打者還沒到一壘，你該？',
    options: [
      '立刻傳給補位進一壘的二壘手或投手踩壘，這樣比自己跑更快',
      '自己回踩一壘壘包或直接迎前觸殺跑過來的打者',
      '迅速把球丟回本壘給捕手，再重新由捕手傳向一壘',
      '站在原地把球舉起來，只要已經接穩球就算不死三振出局'
    ],
    correctIndex: 1,
    explanation: '先保住球不要漏到外野去，接著離一壘這麼近自己回踩一壘或觸殺就在身邊的打者，少一次傳球失誤風險就能抓下第 3 個出局數！'
  },
  {
    id: '1B-U12-39', level: 'advanced', position: '1B', title: '兩人出局拼雙殺接挖地瓜球的首要任務',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '6-4-3 雙殺，二壘手傳一壘挖地瓜' }, concept: '就算來不及出局也要用身體把球擋在面前，防止原本二壘跑者繞過三壘得分',
    question: '一人出局一二壘有人，游擊手傳二壘已經抓到 1 個出局數（現在兩人出局了），二壘手轉傳一壘拼雙殺時傳出一顆大挖地瓜球！一壘手這時候最重要的任務是？',
    options: [
      '一定要死死踩住一壘壘包並單手往旁邊撈，拚雙殺最重要',
      '轉身跑回本壘協助捕手，避免二壘跑者趁亂衝回本壘',
      '趕快躲開讓後面補位的右外野手來接這顆難接的彈跳球',
      '把球穩穩接進手套或擋在面前，不讓球漏到界外送跑者得分'
    ],
    correctIndex: 3,
    explanation: '因為已經兩人出局了，如果挖地瓜沒接好漏到後面，原本上三壘的二壘跑者就會直接繞過三壘跑回本壘得分！穩穩擋下來守住這分超重要！'
  },
  {
    id: '1B-U12-40', level: 'advanced', position: '1B', title: '只有三壘有人（一壘空著）時一壘手的站位',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局上・平手',
    ball: { type: 'none', from: '1B', to: '1B', label: '只有三壘有人時的站位' }, concept: '一壘沒人時不需黏在壘包上，依比分決定趨前防本壘或退後守一二壘間',
    question: '「只有三壘有人」一壘是空的！這時候一壘手應該站在哪裡守備？',
    options: [
      '依然把一隻腳踩在白色一壘壘包旁，隨時準備接投手的牽制球',
      '退到一壘後方 5 公尺的紅土線邊，專門防範對手打出一壘安打',
      '不需黏在壘包上，依局勢配合趨前抓本壘或退後守一二壘間',
      '站到二壘與一壘正中間，方便隨時補位一壘與二壘兩個壘包'
    ],
    correctIndex: 2,
    explanation: '一壘沒有人就沒有跑者需要看管！根據教練指示決定「趨前（抓本壘）」或「正常深度（抓出局數）」，擴大防守範圍就對了。'
  },
  {
    id: '1B-U12-41', level: 'advanced', position: '1B', title: '趨前守備接到滾地球傳本壘的位置',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '六局下平手三壘有人，一壘趨前接到滾地球' }, concept: '傳在本壘板三壘側前緣（捕手腰部到膝蓋高度），方便捕手直接壓低觸殺',
    question: '六局下平手、一人出局三壘有人趨前守備，你接到一壘正面滾地球同時三壘跑者衝向本壘！你傳向本壘時要傳到捕手的哪裡比較好觸殺？',
    options: [
      '傳到本壘板正上方高一點位置，讓捕手看清楚再蹲下去觸殺',
      '傳在捕手左手邊界外區一點點，避免球飛過打擊區打到球棒',
      '傳在本壘板三壘側前緣（捕手腰部到膝蓋高度），方便順勢觸殺',
      '用低手拋給衝下丘補位的投手，再由投手轉交給捕手觸殺'
    ],
    correctIndex: 2,
    explanation: '傳到捕手腰膝之間的低點，捕手接球完全不用多做一次往下揮的動作，直接等跑者撞進手套裡！'
  },
  {
    id: '1B-U12-42', level: 'advanced', position: '1B', title: '一二壘間後方高飛球，聽到右外野手喊「My ball!」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一二壘間內野高飛球' }, concept: '外野手擁有絕對優先權，聽到右外野手喊聲立刻煞車閃開並看一壘',
    question: '打者打出一二壘之間偏後方的高飛球，你跟二壘手都追過去。這時候如果突然聽到遠方衝過來的右外野手大喊「My ball! My ball!」，一壘手與二壘手該？',
    options: [
      '因為右外野手離得比較遠，誰離球最近就直接喊聲把球接下來',
      '立刻煞車閃開並大喊「你接！」，讓正面迎球的右外野手接殺',
      '由二壘手讓開，一壘手繼續往後退並跟右外野手一起伸手套',
      '兩個人都停在原地舉手擋住太陽，幫右外野手看清楚球的位置'
    ],
    correctIndex: 1,
    explanation: '外野手永遠擁有最高接球優先權！聽到右外野手喊聲就立刻讓開，一壘手順便回看一壘以防萬一，是球場上最安全的默契！'
  },
  {
    id: '1B-U12-43', level: 'advanced', position: '1B', title: '不被一壘跑者假動作干擾的眼神焦點',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'none', from: '1B', to: '1B', label: '一壘有人看管跑者' }, concept: '在投手出手前雙眼盯著「投手丘上的投手與球」，不看跑者的假動作',
    question: '一壘有跑者時，跑者偶爾會故意大叫一聲或假裝往二壘跑想嚇一壘手。此時一壘手站在壘包旁最應該盯著誰？',
    options: [
      '眼神盯著「投手與他手裡的球」，直到投手跨向本壘才退開準備',
      '死死盯著一壘跑者的雙腳，看他到底是不是真的要盜壘',
      '轉頭盯著捕手的手套位置，預測打者會把球打向哪個方向',
      '盯著二壘壘包上的游擊手，確認等一下誰要進二壘補位'
    ],
    correctIndex: 0,
    explanation: '不要被一壘跑者的假動作分散注意力！盯緊投手的手套與動作，你就能完美接住每一顆突如其來的牽制球！'
  },
  {
    id: '1B-U12-44', level: 'advanced', position: '1B', title: '一壘線邊短打球先滾出界外又自己滾回界內',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '原本在界外慢慢滾回界內的短打球' }, concept: '在經過一壘包前滾回界內且裁判未喊界外，就是界內活球',
    question: '打者點出一個短打球在「一壘壘包前」先滾出界外一點點，然後受到旋轉影響又慢慢「自己滾回界內區」停住了（裁判沒喊界外！）。這時候一壘手應該？',
    options: [
      '這是界內活球！立刻衝過去抓起來傳給補位一壘的二壘手',
      '趕快用腳把球踢回界外區，不讓打者有機會靠短打上一壘',
      '因為球曾經滾出邊線外，屬於界外球，站著等主審撿起來',
      '把球抓起來站在原地不動，等主審宣布是界內還是界外再傳'
    ],
    correctIndex: 0,
    explanation: '在經過一、三壘包前，球可以滾出去再滾進來！只要裁判沒喊「Foul」以前球滾回界內停住或被碰到，就是界內球！'
  },
  {
    id: '1B-U12-45', level: 'advanced', position: '1B', title: '兩出局二壘有人一壘滾地球的選擇',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '兩出局二壘有人，一壘正面滾地球' }, concept: '自己踩一壘抓第 3 個出局數最穩，完全不用管二壘跑者',
    question: '兩人出局二壘有人，你接到一壘正面滾地球，二壘跑者已經快跑到三壘了！這時候你離一壘只剩幾步，應該？',
    options: [
      '立刻轉身長傳三壘觸殺快到三壘的二壘跑者',
      '先傳給投手丘上的投手，再看二壘跑者有沒有偷衝本壘',
      '先傳給二壘手觸殺跑過頭的打者，再轉傳三壘',
      '直接跑去踩一壘白色壘包，抓下第 3 個出局數結束這半局'
    ],
    correctIndex: 3,
    explanation: '兩人出局時抓一壘的打者永遠是最穩、最快的方式，一踩一壘就下班囉！'
  },
  {
    id: '1B-U12-46', level: 'advanced', position: '1B', title: '內野高飛球時一壘手的預防性站位',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'SS', label: '游擊手接高飛球時不小心漏接掉在地上' }, concept: '就算飛球看似必接，一壘手依然要迅速回一壘站好防備漏接',
    question: '一人出局壘上沒人，打者打出游擊高飛球。為什麼就算游擊手看起來十拿九穩接得到，一壘手依然要先移動回一壘壘包站好？',
    options: [
      '方便在游擊手接殺高飛球後，接過他的球再丟回給投手熱身',
      '因為規則規定只要打者把球打出去，一壘手就一定要踩回一壘',
      '為了靠近打跑者，確認他有沒有在跑向一壘時故意跑進界內',
      '萬一游擊手被陽光刺眼或風吹漏接，站在壘包上才能立刻接球刺殺打者'
    ],
    correctIndex: 3,
    explanation: '在棒球比賽中「沒有百分百接殺」這回事！每一顆飛球打出去，一壘手都要站回一壘壘包準備萬一漏接的傳球，這就是最專業的守備態度。'
  },
  {
    id: '1B-U12-47', level: 'advanced', position: '1B', title: '領先 1 分一三壘有人，接殺一壘界外飛球後的傳球',
    outs: 0, bases: { first: true, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘線邊高飛球被接殺，三壘跑者準備 Tag up' }, concept: '接殺後立刻轉身快速平傳「本壘板（捕手）」，阻殺追平分',
    question: '六局下領先 1 分、無人出局一三壘有人，你跑到一壘界外線邊接殺一顆中距離高飛球！接殺同時看到三壘跑者踩壘準備 Tag up 衝本壘！你應該立刻？',
    options: [
      '先傳給二壘手抓可能偷跑上二壘的一壘跑者，穩穩拿雙殺',
      '自己先拿著球跑回一壘壘包踩壘，確認一壘跑者沒有離壘偷跑',
      '立刻踩穩煞車轉身，把球快速平直傳向本壘捕手阻止三壘跑者得分',
      '把球傳給三壘手做促請裁決，看看三壘跑者有沒有提早起跑'
    ],
    correctIndex: 2,
    explanation: '這時候抓三壘跑者（追平分）是第一優先！只要你第一時間轉身把球傳回本壘，三壘跑者看到一壘手距離本壘這麼近通常就不敢跑了！'
  },
  {
    id: '1B-U12-48', level: 'advanced', position: '1B', title: '界內球未碰野手前直接打中跑壘中的一壘跑者',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '球在界內滾動打到還沒穿過野手的一壘跑者' }, concept: '跑者在界內被未經野手碰觸的擊出球打中，該跑者出局、死球、打者上一壘',
    question: '一壘有人，打者打出一壘滾地球，原本的一壘跑者正在一二壘之間跑（還沒穿過一壘手面前），球「砰」一聲直接打到一壘跑者的腳！主審會怎麼判？',
    options: [
      '一壘跑者妨礙守備出局、球變成死球，打者則安全上一壘',
      '球變成死球且打者直接出局，原本的一壘跑者必須退回一壘壘包',
      '這是比賽的一部分屬於活球，一壘手要趕快撿起來繼續傳二壘或一壘',
      '如果一壘跑者不是故意用腳去踢球，就由裁判判定為界外球重打'
    ],
    correctIndex: 0,
    explanation: '跑者在界內區（在內野手還沒碰到球之前）被擊出的球直接打中，該跑者自動出局，球立刻變死球，打者安全上到一壘！'
  },
  {
    id: '1B-U12-49', level: 'advanced', position: '1B', title: '突破僵局（無人出局一二壘有人）一壘手的短打站位',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '7局上突破僵局・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '突破僵局無人出局一二壘有人' }, concept: '一壘跑者被二壘跑者擋住不會盜壘，一壘手應大膽趨前站在草皮前緣壓迫',
    question: 'U12 延長賽突破僵局（無人出局一二壘有人），對方百分百要犧牲短打護送跑者上二三壘！這時一壘手一開始的站位應該？',
    options: [
      '必須把腳黏在白色一壘壘包旁看管跑者，等球點出去才往前衝',
      '明顯往前趨前站在草皮前緣壓迫打者，球點出聽捕手喊「三壘／一壘」',
      '退到一壘壘包後方深處防強襲球，把一壘側短打全部交給投手處理',
      '站到本壘與一壘之間的中間點界外區，以免被假短打真揮擊打到'
    ],
    correctIndex: 1,
    explanation: '一二壘有人時一壘跑者被二壘跑者擋住不能隨便盜壘，所以一壘手不需要黏在壘包上！大膽趨前站到草皮邊緣，就能讓對手短打變得超級困難！'
  },
  {
    id: '1B-U12-50', level: 'advanced', position: '1B', title: 'U12 進階一壘手的全面定位',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後總結',
    ball: { type: 'none', from: '1B', to: '1B', label: '全能一壘手' }, concept: '會撿挖地瓜、會當本壘 Cut-off、會判斷先傳二/本壘保持雙封殺狀態',
    question: '到了 U12 進階賽事，一位頂尖的一壘手除了接穩傳球，還必須具備哪兩項進階觀念？',
    options: [
      '會判斷何時先傳本壘／二壘保持雙封殺，並精準擔任右中外野回本壘 Cut-off',
      '每一球都只優先自己踩一壘抓打者，絕不冒險把球傳向本壘或二壘',
      '只要會踩橘色安全壘包（界外壘包）就好，傳球全部交給二壘手與投手處理',
      '只在右打者上場時才離開一壘壘包守備，左打者時全程踩在壘包上'
    ],
    correctIndex: 0,
    explanation: '能把每顆挖地瓜撈起來、看懂雙殺與 Cut-off 戰術的一壘手，就是整支 U12 球隊內野最可靠的守護神！'
  }
);
