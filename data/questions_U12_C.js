QUESTIONS.push(
  {
    id: 'C-U12-1', level: 'advanced', position: 'C', title: '一三壘有人「雙盜壘」戰術：捕手的 Short Cut 破解',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一壘跑者盜二壘，三壘跑者大步離壘準備搶攻本壘' }, concept: '先看三壘跑者，再傳給趨前攔截的二/游擊手，優先守住三壘追平分',
    question: 'U12 比賽六局下領先 1 分、一人出局一三壘有人，一壘跑者起跑盜二壘，三壘跑者大步離壘！在球隊下達「看三壘抓偷跑（Cut-off play）」戰術時，捕手接球後應該怎麼做？',
    options: [
      '立刻起身用最快速度長傳二壘壘包，抓盜壘的一壘跑者比較穩',
      '直接用力把球傳向三壘壘包，就算三壘跑者沒跑也能逼他回三壘',
      '先看三壘跑者一眼逼退他，再把球平傳給趨前在投手丘後方的二/游擊手',
      '接球後立刻跑向三壘壘包方向，親自將三壘跑者趕回三壘'
    ],
    correctIndex: 2,
    explanation: '只領先 1 分時絕不能讓三壘跑者趁著球飛去二壘的時候跑回本壘！先看三壘跑者一眼再傳給趨前中繼的內野手（短傳），如果三壘跑者敢衝本壘，內野手立刻接球回傳本壘觸殺他。'
  },
  {
    id: 'C-U12-2', level: 'advanced', position: 'C', title: '突破僵局制（無人出局一二壘有人）的短打指揮',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '7局上突破僵局・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '突破僵局無人出局一二壘有人短打' }, concept: '看清二壘跑者速度與游擊手到位狀況，有機會抓三壘就果斷喊「三壘！」',
    question: 'U12 延長賽突破僵局（無人出局一二壘有人），打者點出中等速度的短打球，投手衝下來撿球！此時你看見游擊手已經到位在三壘（Wheel play），二壘跑者才剛過半途。你應該大喊？',
    options: [
      '大喊「一壘！」，無人出局一定要先把穩拿的一壘出局數拿下來',
      '大喊「三壘！」，讓投手轉身傳給補位三壘的游擊手封殺領先跑者',
      '大喊「二壘！」，讓投手傳二壘給二壘手抓推進的一壘跑者',
      '大喊「自己踩！」，讓投手直接下丘自己跑去踩一壘比較穩'
    ],
    correctIndex: 1,
    explanation: '這就是 Wheel Play 的威力！當二壘跑者才跑一半而游擊手已經踩在三壘時，捕手果斷大喊「三壘！」抓下最前面的領先跑者，瞬間扭轉整個突破僵局的局勢！'
  },
  {
    id: 'C-U12-3', level: 'advanced', position: 'C', title: '強迫取分（Suicide Squeeze）時捕手的應對',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '發現三壘跑者在投手投球前起跑！' }, concept: '一旦看穿強迫取分，大喊提醒並接高球（或讓打者點不到），在本壘前觸殺三壘跑者',
    question: '六局下平手、一人出局三壘有人，對方極可能發動「強迫取分」！如果投手剛出手時你發現三壘跑者已經提前起跑衝本壘，且打者擺出短棒點空了，捕手接球後應？',
    options: [
      '立刻傳給三壘手，因為三壘跑者如果轉身往回跑會比較好抓',
      '先往後退一步到主審前面，等三壘跑者滑過本壘再觸殺他',
      '跨前一步雙手握緊手套壓低在本壘板前緣觸殺衝進來的跑者',
      '把球傳向一壘先抓可能偷跑的打者，再由一壘手傳回本壘'
    ],
    correctIndex: 2,
    explanation: '強迫取分只要打者點不到球，三壘跑者就會變本壘前的活靶子！捕手接球後跨前一步（注意未持球前不擋死路線），雙手蓋緊手套壓低觸殺滑進來的跑者，是超帥氣的守備美技！'
  },
  {
    id: 'C-U12-4', level: 'advanced', position: 'C', title: '兩出局一壘有人不死三振的近距離處理',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩出局一壘有人，第三好球挖地瓜彈到本壘前界內' }, concept: '離打者只有一步就直接觸殺打者；若已跑開就站穩傳一壘界內側',
    question: '兩人出局一壘有人，打者揮棒落空形成不死三振，球掉在本壘板前界內一步。打者剛跨出一步往一壘跑，你撿起球時打者就在你手臂碰得到的地方！這時最快、最穩的做法是？',
    options: [
      '先踩一下本壘板再傳向一壘，形成雙重保險',
      '退回本壘後再瞄準一壘手手套用力長傳過去',
      '一定要拉開距離傳給二壘手封殺一壘跑者，避免跟打者衝撞',
      '直接拿球伸手「觸殺（Tag）」身旁的打者，立刻抓下第 3 個出局數'
    ],
    correctIndex: 3,
    explanation: '離打者這麼近就直接「觸殺打者」零失誤風險！但要注意如果他已經跑開兩三步了，千萬別追著他跑（會擋住一壘傳球線），立刻站穩傳給往界內跨步的一壘手。'
  },
  {
    id: 'C-U12-5', level: 'advanced', position: 'C', title: '外野長傳回本壘：喊「Cut 二壘！」的時機',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打，二壘跑者已快踩到本壘，打者繞過一壘衝二壘' }, concept: '本壘確定抓不到二壘跑者時，果斷喊「Cut 二壘！」抓趁傳進壘的打者',
    question: '一人出局二壘有人，右外野安打回傳本壘（一壘手已經就位當 Cut-off）。當你看到二壘跑者離本壘只剩 2 步而球才剛飛到內野邊緣，同時打者正繞過一壘衝向二壘！捕手應該喊什麼？',
    options: [
      '大喊「放球！」，因為二壘跑者滑壘時有可能漏踩本壘板',
      '大喊「Cut 一壘！」，先把球截下來逼退還在一壘附近的跑者',
      '大喊「Cut 二壘！」，讓一壘手截下來快傳給守二壘的游擊手抓打者',
      '保持安靜讓一壘手自己回頭看二壘決定要不要截球'
    ],
    correctIndex: 2,
    explanation: '本壘這分已經擋不住了，如果放球進來，打者就免費上二壘變成一人出局二壘有人；喊「Cut 二壘！」就能抓下第 2 個出局數斷掉對方攻勢！'
  },
  {
    id: 'C-U12-6', level: 'advanced', position: 'C', title: '擋球彈開兩步，三壘跑者衝出幾步又急煞',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '球撞到護胸彈到本壘右側兩步' }, concept: '撿球後立刻衝向三壘跑者逼退他或夾殺，絕不站著不動',
    question: '六局下領先 1 分、一人出局三壘有人，球提前落地被你用護胸擋在右側兩步遠。三壘跑者衝出三步看到你去撿球又急煞停住！這時候捕手撿球後應該？',
    options: [
      '立刻舉球衝向三壘跑者方向逼退他（或與三壘手夾殺出局）',
      '撿起球直接原地傳回給投手丘上的投手，準備投下一球',
      '立刻把球傳給一壘手，看看打者有沒有偷跑',
      '先慢慢走回本壘板踩好，再叫三壘手跑過來把跑者趕回去'
    ],
    correctIndex: 0,
    explanation: '球掉到旁邊沒漏太遠時，捕手撿起來立刻舉球朝三壘跑者衝兩步逼退他，甚至直接啟動三本間夾殺出局，就能徹底澆熄對手的氣勢！'
  },
  {
    id: 'C-U12-7', level: 'advanced', position: 'C', title: '防盜三壘的暗號牽制配合',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'none', from: 'C', to: 'P', label: '二壘有人，捕手比出牽制二壘暗號' }, concept: '捕手面向二壘看得最清楚，用約定好的暗號串聯投手與游擊手牽制二壘',
    question: '二壘有人，你從本壘看到二壘跑者每次都離二壘超大步，而游擊手偷偷比暗號給你說他準備好進二壘了！這時捕手該怎麼啟動這次牽制？',
    options: [
      '先站起來用手指著二壘，等跑者看到退回去再重新蹲下配球',
      '大喊「注意二壘！」提醒投手退板轉身看二壘跑者',
      '叫投手先投出壞球，再由捕手自己起身長傳二壘抓跑者',
      '比出球隊約定好的牽制暗號給投手，同時讓游擊手起跑進二壘'
    ],
    correctIndex: 3,
    explanation: '用只有自己人看得懂的暗號串聯投手與游擊手，就能在跑者毫無防備的瞬間抓到他出局！'
  },
  {
    id: 'C-U12-8', level: 'advanced', position: 'C', title: '本壘上方界外高飛球接殺後的視野轉換',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '3局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'HP', label: '本壘上方界外高飛球，三壘有跑者' }, concept: '接殺界外球仍是活球，接殺後立刻轉身面對三壘防範 Tag up',
    question: '一人出局三壘有人，打者擦棒打出本壘正上方界外飛球。你脫面罩追向後方穩穩接殺後，離本壘板約有 5 步，此時最容易疏忽什麼而掉分？',
    options: [
      '沒有在接球後立刻把丟在地上那隻面罩撿起來戴上',
      '忘記先踩一下本壘板再把球傳回給投手丘上的投手',
      '接殺後忘記轉身面對三壘，讓三壘跑者趁你背對場內 Tag up 衝本壘',
      '沒有大喊提醒三壘手趕快把球傳向二壘抓其他跑者'
    ],
    correctIndex: 2,
    explanation: '接殺界外球永遠是「活球」！接球後馬上轉身面向三壘並往本壘板跨步，三壘跑者才不敢趁機偷跑進來。'
  },
  {
    id: 'C-U12-9', level: 'advanced', position: 'C', title: '指揮 Infield Fly（內野高飛必死球）的隊友心態',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'P', label: '內野正中央飛球，裁判宣告 Infield Fly' }, concept: '提醒全隊打者已出局、接穩就好，若漏接跑者跑才需觸殺',
    question: '無人出局一二壘有人，打者打出內野高飛球，裁判舉手大喊「Infield Fly!」。這時全隊最容易在漏接時亂掉！捕手應該大喊什麼提醒大家？',
    options: [
      '「故意放掉！漏接之後直接傳三壘再傳二壘抓雙殺！」',
      '「必死球！打者出局！接穩就好，若漏接跑者跑才觸殺！」',
      '「傳一壘！傳一壘！不管有沒有接到都要先傳一壘！」',
      '「退回壘包！所有內野手趕快踩住自己的壘包等球！」'
    ],
    correctIndex: 1,
    explanation: 'U12 小朋友聽到裁判喊 Infield Fly 常常會忘記規則！捕手大聲喊「打者出局了，接穩就好，跑者跑才要觸殺！」，能瞬間讓全隊定下心來！'
  },
  {
    id: 'C-U12-10', level: 'advanced', position: 'C', title: '本壘攻防「妨礙跑壘（Obstruction）」的規則',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'CF', to: 'HP', label: '中外野回傳本壘，球還在空中飛' }, concept: '還沒接到球（或非接球必然動作）前，不能堵在跑壘線上擋住本壘板',
    question: '中外野手回傳本壘抓二壘跑者，在「球還沒飛到本壘附近」時，捕手可不可以先把左腳橫跨在本壘板三壘側把跑者腳下路線完全堵死？',
    options: [
      '可以，只要捕手面對著外野方向準備接球就完全合法',
      '不行，未持球前擋住跑壘線會被判妨礙跑壘，直接送跑者得分',
      '只有在兩人出局、領先 1 分的緊要關頭才可以先堵住本壘板',
      '可以，只要捕手雙手沒有伸出去推跑者就不會被判妨礙'
    ],
    correctIndex: 1,
    explanation: '先留出跑壘線（站在本壘板前緣或內側），等球確定過來接進手套後再順勢壓低身體去觸殺，既安全又不會被判妨礙跑壘送分！'
  },
  {
    id: 'C-U12-11', level: 'advanced', position: 'C', title: '一三壘有人牽制一壘引發夾殺時的捕手站位',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '左投手牽制一壘，一壘跑者夾殺，三壘跑者蠢蠢欲動' }, concept: '三壘有人時捕手死守本壘板，絕不去一壘補位',
    question: '一人出局一三壘有人，投手牽制一壘後，一壘跑者往二壘跑造成一二壘間夾殺！這時候捕手應該移動到哪裡？',
    options: [
      '立刻衝向一壘後方，幫一壘手擋住夾殺時可能的暴傳球',
      '往三壘方向跑過去，協助三壘手把三壘跑者推回三壘壘包',
      '死守在本壘板前並緊盯三壘跑者，準備接內野手的回傳球',
      '跑到投手丘上替投手補位，觀察一二壘間的夾殺進展'
    ],
    correctIndex: 2,
    explanation: '只要三壘有跑者（甚至二壘有跑者），捕手就絕不能離開本壘去一壘補位！守住家門等內野手一看到三壘跑者偷跑就回傳給你。'
  },
  {
    id: 'C-U12-12', level: 'advanced', position: 'C', title: '本壘前短打球傳一壘閃避跑者的步法',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'HP', label: '本壘前短打球，捕手撿球傳一壘' }, concept: '往界內側跨步打開傳球通道，對準跨進界內的一壘手',
    question: '打者點出本壘板前方短打球，你衝出去撿起來要傳向一壘。這時打跑者剛好跑在一壘邊線上，捕手該往哪一側跨步傳球才不會砸到打者？',
    options: [
      '往界內側（投手丘這側）跨出一步，傳給界內伸手接球的一壘手',
      '直接從原地站起來用力拋高球越過打跑者頭頂到一壘',
      '往界外區跨出一步，從打跑者的右手邊外側繞過去傳向一壘',
      '先拿球跟著打跑者跑一段距離，等他閃開再傳給一壘手'
    ],
    correctIndex: 0,
    explanation: '往界內側踏一步就打開了傳球通道！而且這球如果打跑者故意跑進界內草皮擋球，裁判還會直接判打者妨礙守備出局。'
  },
  {
    id: 'C-U12-13', level: 'advanced', position: 'C', title: '領先 2 分一三壘有人盜二壘的積極應對',
    outs: 0, bases: { first: true, second: false, third: true }, inningContext: '3局上・領先 2 分',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一三壘有人，領先 2 分以上抓二壘還是看三壘？' }, concept: '先用眼神確認三壘跑者停住，再以低平快球傳二壘（或中繼）抓出局數',
    question: '三局上領先 2 分、無人出局一三壘有人，一壘跑者盜二壘，三壘跑者只往前跨兩步試探並沒有真的衝。捕手看清楚三壘沒衝後若決定傳二壘抓盜壘，需要注意什麼？',
    options: [
      '不用看三壘直接以最高拋物線傳向二壘，才不會被投手碰到',
      '先看三壘逼退他，再用低平快球傳給進二壘（或可隨時截球）的內野手',
      '先拿球追往三壘兩步，再轉身把球傳給二壘手',
      '直接把球傳給一壘手，由一壘手轉傳給二壘手觸殺跑者'
    ],
    correctIndex: 1,
    explanation: '領先分數較多時可以更積極抓二壘出局數，但前提是「先用眼神或假動作確認三壘跑者動向」且傳球要平直快速，才不會讓球飛太久被三壘跑者偷跑成功！'
  },
  {
    id: 'C-U12-14', level: 'advanced', position: 'C', title: '偷襲牽制三壘（Back-pick）的默契',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '4局下・平手',
    ball: { type: 'throw', from: 'C', to: '3B', label: '二壘跑者離壘往三壘方向偷跨很多步' }, concept: '與三壘手對上眼神後，假裝回傳投手卻突然低平快傳三壘抓離壘跑者',
    question: '兩人出局二壘有人，你發現二壘跑者每次球進你手套時都在離二壘好幾步的地方準備盜三壘！三壘手也已經偷偷退回三壘包對你點頭。此時應該？',
    options: [
      '先大喊「三壘有！」提醒三壘手後再把球用力傳向三壘',
      '假裝接完球要傳給投手，突然迅速轉身平直傳向三壘前緣給三壘手觸殺',
      '站起來走到投手丘前把球交給投手，提醒他等一下轉身牽制二壘',
      '直接把球低平傳向一壘，誘使二壘跑者起跑衝向三壘再夾殺'
    ],
    correctIndex: 1,
    explanation: '這叫「Back-pick（偷襲牽制）」！有時候不一定真的抓到他出局，但只要傳過去嚇他一次，他就再也不敢離壘那麼遠了。'
  },
  {
    id: 'C-U12-15', level: 'advanced', position: 'C', title: '滿壘無人出局，本壘前高彈跳球（2-3 雙殺）',
    outs: 0, bases: { first: true, second: true, third: true }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'HP', label: '滿壘時打者打到本壘板前的高彈跳' }, concept: '自己退回踩本壘板封殺三壘跑者，再往界內跨一步傳一壘（2-3 雙殺）',
    question: '無人出局滿壘，打者打出一記就在本壘板前面彈起來的慢速球！你脫下面罩衝上前兩步接進手套後，最完美的雙殺路線是？',
    options: [
      '先轉身傳給一壘手刺殺打者，再由一壘手把球傳回本壘',
      '拿球退回自己踩一下本壘板封殺三壘跑者，再往界內跨步傳一壘（2-3 雙殺）',
      '自己拿球先跑去觸殺衝過來的三壘跑者，再轉身傳向二壘',
      '直接原地轉身傳向二壘啟動 2-4-3 雙殺，因為二壘手離得比較近'
    ],
    correctIndex: 1,
    explanation: '滿壘時本壘是強迫封殺，捕手自己踩本壘板不用觸殺就已經拿 1 個出局數了，接著往界內跨步傳一壘，就能自己發動超帥的 2-3 雙殺！'
  },
  {
    id: 'C-U12-16', level: 'advanced', position: 'C', title: '擋球彈開後被護具遮住找不到球',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '擋球後球彈到旁邊找不到' }, concept: '立刻抬頭看投手或一三壘手指的方向與喊聲，迅速找到球',
    question: '你漂亮用胸甲擋下提前落地的球，球掉在地上彈開半公尺，一時之間被護胸擋住視線找不到球在哪裡！這時捕手最快的找球方式是？',
    options: [
      '雙膝跪在原地用雙手沿著本壘板周圍地面慢慢摸索',
      '立刻抬頭看投手與一三壘手手指的方向並聽他們喊聲定位',
      '直接脫掉護胸和面罩站在原地轉一圈確認球的位置',
      '立刻起身往本壘後方護網方向跑，以為球已經滾到後面去了'
    ],
    correctIndex: 1,
    explanation: '自己低下頭反而被護具擋住視線，抬頭瞄一下投手或一三壘手比的方向，一秒鐘就找到球了！'
  },
  {
    id: 'C-U12-17', level: 'advanced', position: 'C', title: '兩好零壞且三壘有人時的配球風險控制',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局上・平手',
    ball: { type: 'none', from: 'C', to: 'P', label: '0-2 絕對球數領先' }, concept: '避免叫出容易失控的大挖地瓜球以免暴投送分，同時隨時做好擋球準備',
    question: '球數取得「兩好零壞（0-2）」絕對領先，但此時「三壘有跑者」，對方很會跟球！捕手配球時要特別注意什麼守備風險？',
    options: [
      '必須配一顆最容易挖地瓜的曲球引誘打者揮空，才能直接三振',
      '直接站起來在捕手區外等球，方便接住高偏壞球抓三壘跑者',
      '先對打者投出故意四壞保送形成一三壘有人，這樣比較容易抓雙殺',
      '小心別配太容易失控的大挖地瓜球以免暴投送分，並隨時準備擋球'
    ],
    correctIndex: 3,
    explanation: 'U12 捕手要懂得以局勢思考配球！三壘有人時一顆大暴投就直接失分了，配球要考量投手的控球能力與自己的擋球把握，穩紮穩打！'
  },
  {
    id: 'C-U12-18', level: 'advanced', position: 'C', title: '兩人出局沒人在壘，對手偷點一壘手站太深',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'bunt', from: 'HP', to: 'HP', label: '兩人出局一壘手站後面，打者偷點本壘前' }, concept: '撿球看清誰補進一壘再傳，來不及絕不丟向空壘包',
    question: '兩人出局沒人在壘，一壘手原本站得比較後面守備，打者突然偷點在本壘前 3 步！你衝上去撿球時一壘手才剛往一壘跑回去。這時候傳一壘要注意？',
    options: [
      '為了搶時間，撿到球看都不用看直接全力丟向白色一壘壘包',
      '自己拿著球直接沿界內線追著打跑者跑向一壘進行觸殺',
      '看清楚誰先跑進一壘（一壘手或二壘手），等舉起手套再傳；來不及則扣球',
      '先把球傳給投手丘上的投手，再由投手轉傳給補一壘的隊友'
    ],
    correctIndex: 2,
    explanation: '偷點球常常讓補位的人晚半秒到！別急著盲目丟向無人壘包，看清楚隊友就位再傳，就算抓不到打者也不能讓他多跑上二壘！'
  },
  {
    id: 'C-U12-19', level: 'advanced', position: 'C', title: '預防「捕手妨礙打擊」的蹲捕距離',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '打者打到捕手手套後球還是打出去' }, concept: '手套伸直時位於本壘板後緣後面一點點，留出安全揮棒距離',
    question: '打者揮棒時擦到捕手伸太前面的手套，很容易被判「捕手妨礙打擊」免費送打者上壘！為了完全避免這個狀況，捕手蹲捕距離要怎麼抓？',
    options: [
      '雙腳貼著打擊區後緣蹲下，手套盡量往前伸進好球帶中間偷好球',
      '蹲得離主審越近越好，完全退到距離本壘板兩公尺後方等球',
      '讓手套伸直時位於本壘板後緣後面一點點，不往前撲著接球',
      '只要打者有揮棒，就立刻把左手手套往自己胸口收縮回來'
    ],
    correctIndex: 2,
    explanation: '距離本壘板大約一隻手臂再多一點的安全距離，既能看清楚低角度好球帶，又能完美閃開所有打者的揮棒軌跡，保護手腕不被打傷！'
  },
  {
    id: 'C-U12-20', level: 'advanced', position: 'C', title: '左外野回傳本壘偏一壘側時的掃觸（Sweep Tag）',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局上・領先 1 分',
    ball: { type: 'throw', from: 'LF', to: 'HP', label: '左外野手回傳偏一壘側一點點' }, concept: '雙手護球跨步往三壘跑者腳部方向掃觸（Sweep tag）',
    question: '左外野高飛球接殺，三壘跑者全力衝本壘。左外野手的回傳球稍微偏往一壘側一點點，你跨步向右邊去接進手套了。接下來觸殺三壘跑者最快的動作是？',
    options: [
      '雙腳先跑回本壘板踩好等待，再用雙手去觸碰跑過來的跑者',
      '用雙手蓋緊手套裡的球，壓低身體往三壘跑者滑過來的腳部方向掃觸',
      '先穩穩接住後起身用右手拿球，只用單手空手去拍擊跑者的肩膀',
      '假裝球已經在手套裡，站在本壘板前大聲喝斥嚇停三壘跑者'
    ],
    correctIndex: 1,
    explanation: '接偏的球更要利用身體延展，把雙手握緊的手套迅速往跑壘線上掃過去觸殺！千萬記得用「雙手護球」才不會被跑者踢飛。'
  },
  {
    id: 'C-U12-21', level: 'advanced', position: 'C', title: '二壘有人捕手追接本壘後方界外球後的反應',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'C', label: '本壘後方深處界外飛球，二壘有跑者' }, concept: '接殺界外球是活球，立刻轉身看二三壘並找補位本壘的投手',
    question: '一人出局二壘有人，打者擦棒打出本壘後方很深的界外飛球，你脫面罩全速往後追過去接殺了！此時本壘板空著（有投手補位），捕手接殺後第一時間要？',
    options: [
      '先原地蹲下來撿起剛才丟掉的面罩戴好，再慢慢走回本壘',
      '站在原地高舉手套給主審看，等主審喊暫停後再走回場內',
      '直接把球傳給一壘手，確保場上沒有其他跑者偷偷離開壘包',
      '立刻轉身看三壘方向並提醒補位隊友，防二壘跑者趁你離遠偷跑'
    ],
    correctIndex: 3,
    explanation: '界外高飛球接殺後一樣是活球！離本壘越遠，越要立刻轉身看住壘上跑者，快速把球傳進內野控制局面！'
  },
  {
    id: 'C-U12-22', level: 'advanced', position: 'C', title: '無人出局一二壘有人 Wheel Play 的投球前準備',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '5局下・平手',
    ball: { type: 'none', from: 'C', to: 'SS', label: '無人出局一二壘有人，準備防短打' }, concept: '投球前比出 Wheel Play 暗號與二游對好眼神，隨時準備喊聲指揮',
    question: '無人出局一二壘有人，對方百分百要短打！教練決定使用 Wheel Play（三壘與一壘手趨前、游擊手補三壘、二壘手補一壘）。在投手投球前，捕手最重要的是？',
    options: [
      '比出 Wheel Play 暗號與投手、二游確認眼神，準備球點出立刻指揮方向',
      '不用對暗號直接蹲低接球，球點出來後再臨時喊誰去補三壘',
      '叫左外野手提前往前移動到三壘壘包旁，幫忙減輕游擊手的負擔',
      '比手勢要求投手只投外角低球，讓打者完全沒機會點向三壘側'
    ],
    correctIndex: 0,
    explanation: 'Wheel Play 最怕游擊手忘記補三壘或投手忘記！捕手在投球前跟隊友確認好暗號眼神，執行起來就會行雲流水。'
  },
  {
    id: 'C-U12-23', level: 'advanced', position: 'C', title: '三本間夾殺：捕手追跑者往三壘逼回時的傳球時機',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局上・領先 1 分',
    ball: { type: 'throw', from: '3B', to: 'C', label: '三壘跑者被夾殺在三本之間，捕手拿球把跑者往三壘逼' }, concept: '逼得跑者背對你往三壘全速逃跑、且三壘手舉手喊要球時一次傳球解決',
    question: '三壘跑者離壘太遠，三壘手傳給你後跑者在三本之間停住了。你高舉持球手全速把他往「三壘」趕回去時，什麼時候把球傳給三壘手最好？',
    options: [
      '追上去逼得跑者轉身往三壘全速跑、且三壘手舉手要球時平傳過去',
      '一拿到球立刻原地傳給三壘手，讓三壘手再追過來壓迫他',
      '跑者剛急煞停住看著你的時候，立刻傳給三壘手看他反應',
      '一定要自己追到三壘壘包前 1 公尺再輕拋給三壘手觸殺'
    ],
    correctIndex: 0,
    explanation: '夾殺一定要在跑者「背對你全速逃跑時」把球傳到前方隊友手裡！這樣跑者煞車不及就會直接撞進三壘手的手套裡，一球解決！'
  },
  {
    id: 'C-U12-24', level: 'advanced', position: 'C', title: '縮短抓盜二壘「接球到出手時間（Pop Time）」的關鍵',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '抓盜二壘的腳步與出手速度' }, concept: '腳步快速墊步換腳對準二壘，在耳邊短臂快速出手',
    question: '一壘有快腿跑者可能盜二壘！捕手在接球並傳向二壘的過程中，怎樣做能把「接球到出手時間（Pop time）」縮到最短？',
    options: [
      '等球完全接進手套後再站起來，向左邊大跨三步再長臂揮傳',
      '接球前腳步保持彈性，球進手套同時快速墊步對準二壘、耳邊短臂出手',
      '直接單膝跪在地上不用站起來，用全力往二壘方向甩出去',
      '先把球在胸前換手握好四縫線再慢慢抬腳踏步傳過去'
    ],
    correctIndex: 1,
    explanation: 'Pop time 快零點二秒，跑者就從 Safe 變 Out！捕手要練習「用腳步帶動身體對準二壘，手套到耳邊迅速拿球出手」，不拉大臂才夠快！'
  },
  {
    id: 'C-U12-25', level: 'advanced', position: 'C', title: '本壘攻防時剛打完球的打者擋在視線前',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '5局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '本壘Play，剛打完的打者還站在本壘板附近' }, concept: '先專注微調腳步避開他把球接穩觸殺，若真的被故意阻擋才請教練向裁判確認',
    question: '三壘跑者衝本壘，剛揮完棒的打者不小心還站在本壘附近擋住一點視線！捕手這時候應該？',
    options: [
      '專注看外野回傳球並微調腳步找空檔接穩觸殺，完成動作再請裁判確認',
      '立刻停下來大聲叫主審趕走打者，先暫停比賽再處理跑者',
      '直接伸手把擋在前面的打者推開跑壘線，免得影響接球',
      '因為視線被擋住，乾脆退到後方等球彈過來再撿'
    ],
    correctIndex: 0,
    explanation: '先把球接穩觸殺跑者是最重要的！如果因為停下來抱怨而漏球，裁判不一定能判妨礙，所以先完成守備動作最實在。'
  },
  {
    id: 'C-U12-26', level: 'advanced', position: 'C', title: '無人出局一二壘有人「雙盜壘」的傳球目標',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'C', to: '3B', label: '一二壘跑者同時起跑雙盜壘！' }, concept: '一二壘雙盜壘時，捕手永遠優先傳「三壘」抓領先跑者',
    question: '無人出局一二壘有人，突然一二壘兩個跑者同時起跑發動雙盜壘！捕手接球後應該優先傳向哪個壘包？',
    options: [
      '優先傳向二壘，因為一壘跑者起跑通常比較慢比較好抓',
      '優先傳向三壘，距離更近且能抓已經進入得分圈的二壘跑者',
      '優先傳向一壘牽制，防止一壘跑者折返安全回壘',
      '先做假傳三壘的動作逼退二壘跑者，再迅速轉傳二壘抓一壘跑者'
    ],
    correctIndex: 1,
    explanation: '本壘傳三壘的距離比傳二壘更近、而且抓的是已經踏進得分大門的二壘跑者！只要一二壘雙盜壘，捕手一定優先傳三壘！'
  },
  {
    id: 'C-U12-27', level: 'advanced', position: 'C', title: '兩出局不死三振球彈到主審身上彈開',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '不死三振球打到主審護具彈在旁邊' }, concept: '球打到主審依然是活球！立刻撿起傳一壘',
    question: '兩人出局沒人在壘，兩好球後打者揮棒落空，但這顆落地彈跳球彈起來打到主審護具掉在旁邊，打者立刻衝向一壘！這時應該？',
    options: [
      '依然是活球！立刻撿起來傳向一壘刺殺打者結束這局',
      '因為球打到裁判護具自動變成死球，提醒主審重投一球',
      '因為原本已經是兩好球揮空，直接跑回休息區慶祝三振',
      '先詢問主審是否受傷暫停，等主審點頭再把球傳給一壘手'
    ],
    correctIndex: 0,
    explanation: '球打到主審是比賽的一部分（除非少棒特殊規定卡在護具內否則都是活球）！先抓出局數結束這局再向主審致意最專業。'
  },
  {
    id: 'C-U12-28', level: 'advanced', position: 'C', title: '一壘有人盜壘時打者揮出「未落地的擦棒球（Foul Tip）」',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '跑者盜壘，打者揮棒擦成進手套的 Foul Tip' }, concept: '未落地直接進手套的 Foul Tip 是活球！跑者可繼續盜壘，捕手要立刻傳二壘',
    question: '一壘跑者盜二壘，打者揮棒極輕微地擦到球（Foul Tip）但「沒有落地直接進了捕手手套」！這時候捕手接進手套後應該？',
    options: [
      '把球傳給投手就好，因為只要擦到球棒就變成界外死球',
      '立刻起身傳向二壘抓盜壘，因為未落地的 Foul Tip 依然是活球',
      '立刻觸殺站在打擊區的打者，因為擦棒球進手套就算打者出局',
      '舉手請主審宣告界外球，讓盜到二壘的跑者退回一壘'
    ],
    correctIndex: 1,
    explanation: '球擦到球棒但「沒有落地直接進捕手手套（Foul tip）」，只要主審沒喊界外就是「記一好球且比賽繼續進行的活球」！捕手一樣要快傳二壘喔！'
  },
  {
    id: 'C-U12-29', level: 'advanced', position: 'C', title: '一二壘有人暴投彈到護網後，撿球的視野順序',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '5局下・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '暴投彈到護網，一二壘跑者推進' }, concept: '先看補位本壘的投手與三壘手（防二壘跑者連繞兩壘衝本壘）',
    question: '一人出局一二壘有人，投出大暴投彈到本壘後方護網，你全速跑過去撿起來，轉身時看見原二壘跑者已經快衝到三壘！這時候你最先要看哪裡？',
    options: [
      '立刻先看一壘壘包，防止一壘手沒抓到盜向二壘的跑者',
      '直接看二壘方向，確認一壘跑者有沒有減速停在二壘',
      '立刻先看補位在本壘的投手和三壘手，防止二壘跑者連繞兩壘衝本壘',
      '立刻把球傳給外野補位的左外野手，由他決定要傳哪裡'
    ],
    correctIndex: 2,
    explanation: '捕手去後面撿球時，二壘跑者常常想趁著暴投一次跑兩個壘包（二壘直接回本壘）！立刻找補位在本壘的投手和三壘手，就能擋下這致命一分。'
  },
  {
    id: 'C-U12-30', level: 'advanced', position: 'C', title: '一壘有人點出本壘前短打，跑者起跑超慢',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'HP', label: '本壘前短打球，捕手自己衝出來撿' }, concept: '捕手正面面對球場，確定抓得到二壘就果斷傳二壘抓領先跑者',
    question: '無人出局一壘有人，打者點出本壘正前方 2 步的短打球，你衝出去撿起球時正面面對二壘，看見一壘跑者起跑慢了、游擊手已經踩在二壘上大喊「二壘！」。捕手這時應該？',
    options: [
      '既然正面看得一清二楚且游擊手就位，立刻墊步平傳二壘封殺領先跑者',
      '先傳給三壘手看著二壘方向，確定跑者沒跑三壘再傳一壘',
      '為了穩拿一個出局數，還是只傳給補位一壘的二壘手比較保險',
      '拿球自己跑去觸殺往一壘跑的打者，因為距離最近'
    ],
    correctIndex: 0,
    explanation: '捕手衝出去撿本壘前短打球時是「正面面對整個球場」的！視野最清楚，看到領先跑者來不及到二壘就果斷傳二壘抓他（甚至還有機會轉傳一壘變雙殺）！'
  },
  {
    id: 'C-U12-31', level: 'advanced', position: 'C', title: '捕手根據打者前次打擊記憶提醒全隊站位',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'none', from: 'C', to: 'CF', label: '換強力左打者上場' }, concept: '大喊提醒右半邊守備注意拉打或退後，協助球隊預先布陣',
    question: '對方上場的是一位在上一輪打出右外野深遠二壘安打的「強力左打者」！在他走進打擊區時，捕手作為球場小隊長可以大喊提醒隊友什麼？',
    options: [
      '大喊「外野全部往左移動！」因為左打者通常會把球推向左外野',
      '大喊「內野全部趨前！」防止對方使用突襲短打偷上一壘',
      '大喊「右外野退後一點、一二壘注意強拉！」提醒隊友調整站位',
      '保持安靜不用提醒，以免被對方打者聽到而故意改變打擊方向'
    ],
    correctIndex: 2,
    explanation: 'U12 比賽如果捕手能記住每位打者上一輪打去哪裡並提醒隊友，整支球隊的守備就像開了外掛一樣強大！'
  },
  {
    id: 'C-U12-32', level: 'advanced', position: 'C', title: '不死三振打者自己沒發現忘記跑',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩出局不死三振，打者以為出局直接往休息區走' }, concept: '在打者進入死球區休息室前，確實觸殺他或傳一壘',
    question: '兩人出局壘上沒人，第三好球落地彈開了，打者以為自己三振出局了就默默往三壘側休息區走！這時捕手撿起球應該怎麼做最保險？',
    options: [
      '直接把球傳回給投手，因為打者放棄跑壘就已經自動出局了',
      '大聲提醒主審宣告打者放棄比賽出局，自己不用多做動作',
      '在打者還沒踏進休息區前，趕快拿球去輕觸他身體（Tag）或穩穩傳一壘',
      '站在本壘板上踩一下本壘板，就能完成強迫封殺打者的動作'
    ],
    correctIndex: 2,
    explanation: '萬一打者走到一半聽到對方教練大喊「快跑一壘！」突然轉身衝過去，沒完成觸殺或傳一壘就會被他上壘！確實觸殺或傳一壘最安全。'
  },
  {
    id: 'C-U12-33', level: 'advanced', position: 'C', title: '補位一壘後方撿到暴傳球，打者想衝二壘',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'throw', from: 'SS', to: '1B', label: '傳一壘暴傳往一壘後方牆壁' }, concept: '撿起球迅速轉身平傳給進駐二壘的二壘手或游擊手觸殺打者',
    question: '壘上沒人，游擊手傳一壘暴傳漏到界外護欄邊！因為你有確實跑去一壘後方補位，很快就撿到了這顆球。這時候打者正繞過一壘想衝二壘，你要傳給誰？',
    options: [
      '快速傳回給已經跑來一壘補位的投手，由投手再去追趕打者',
      '先傳給一壘手，再由一壘手轉傳給二壘方向的內野手',
      '拿球自己追過一壘壘包，從打者背後加速去觸殺他',
      '迅速轉身把球平直傳給進駐二壘壘包的二壘手或游擊手觸殺他'
    ],
    correctIndex: 3,
    explanation: '捕手補位撿到球後離一壘很近，快速轉身直傳二壘距離非常短，絕對能把想搶二壘的打者觸殺在二壘前！'
  },
  {
    id: 'C-U12-34', level: 'advanced', position: 'C', title: '打者收短棒後，抓離壘過大的一壘跑者',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '打者收棒變成壞球，但一壘跑者離壘太遠！' }, concept: '只要一壘手或二壘手有在壘包旁張開手套，立刻起身快傳一壘抓跑者',
    question: '一壘有人，打者擺出短棒最後收棒沒點，是個壞球。但你接球後發現一壘跑者以為打者會點出去，已經跑離一壘四、五步回不去了！如果看到一壘手已退回一壘張開手套，應該？',
    options: [
      '立刻起身快傳一壘給一壘手觸殺這個離壘過遠的跑者',
      '先傳給投手，請投手立刻退板轉身牽制一壘抓跑者',
      '把球傳向二壘，因為一壘跑者離壘那麼遠一定是要準備衝二壘',
      '先假裝要傳一壘把跑者逼回去，不要真的傳出去以免暴傳'
    ],
    correctIndex: 0,
    explanation: '抓打者收棒時的離壘跑者是 U12 捕手的拿手好戲！接球後習慣看一眼一壘跑者，只要有隊友在一壘準備接球就立刻傳過去。'
  },
  {
    id: 'C-U12-35', level: 'advanced', position: 'C', title: '指揮本壘 Cut-off 一壘手對齊直線',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野安打回傳本壘' }, concept: '捕手站在本壘看出去是一條直線，大喊調整一壘手左右對齊',
    question: '兩人出局二壘有人，中外野安打球準備回傳本壘，一壘手已經跑出來當 Cut-off。捕手站在本壘板前要怎麼幫助背對本壘的一壘手站對位置？',
    options: [
      '讓一壘手自己回頭看本壘板的位置來調整站位',
      '站到一壘手背後拍他肩膀，告訴他現在有沒有站歪',
      '先跑出去內野草皮跟他會合，再一起退回本壘接球',
      '大喊一壘手往左或往右移動對齊「中外野手與本壘的直線」'
    ],
    correctIndex: 3,
    explanation: '背對本壘的一壘手不知道自己有沒有站在直線上！捕手站在本壘看出去是一條直線，大喊一聲「一壘手左一點！好！」就能讓轉傳完美對齊。'
  },
  {
    id: 'C-U12-36', level: 'advanced', position: 'C', title: '傳三壘牽制二壘跑者的準度要求',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '3局下・平手',
    ball: { type: 'throw', from: 'C', to: '3B', label: '捕手牽制三壘抓二壘跑者' }, concept: '確認三壘手進壘包且絕對不能傳偏進左外野界外區',
    question: '一二壘有人時你想傳三壘抓離二壘很遠的二壘跑者，三壘手也準備好了，但你傳向三壘時，最需要注意球不能傳偏往哪裡？',
    options: [
      '不能傳偏到三壘手手套的右手邊（靠近游擊方向）',
      '不能傳往一壘方向，以免打到正在往二壘走的跑者',
      '不能傳太低讓三壘手用接彈跳球的方式觸殺跑者',
      '絕對不能傳偏往三壘界外區或外野後方，以免直接送二壘跑者得分'
    ],
    correctIndex: 3,
    explanation: '牽制三壘如果傳偏漏到左外野界外區，二壘跑者會直接跑回本壘得分！看清楚三壘手手套位置再平直傳過去（寧可稍微偏二壘側也別偏界外）最安全。'
  },
  {
    id: 'C-U12-37', level: 'advanced', position: 'C', title: '兩好球後擦棒先觸地再進手套的規則',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '擦棒先落地再進手套' }, concept: '球棒先擦到球且先落地才進手套，是普通界外球（死球），不是不死三振',
    question: '兩好球後，打者揮棒輕輕擦到球，球「先打在紅土上再彈進捕手手套」。主審會怎麼判？需要傳一壘嗎？',
    options: [
      '算不死三振，捕手必須立刻把球傳向一壘刺殺打者',
      '判捕手接球妨礙打擊，打者直接保送上一壘',
      '因為球最後還是進了捕手手套，所以直接判打者三振出局',
      '只要有擦到球棒並先落地，就是一般的界外球（死球），不用傳一壘'
    ],
    correctIndex: 3,
    explanation: '「沒碰到球棒」直接落地是不死三振（要傳一壘）；但「打者有擦到球棒」先落地才是界外球（死球重打）！'
  },
  {
    id: 'C-U12-38', level: 'advanced', position: 'C', title: '六局下平手暴投，回傳給補位本壘投手的高度',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '六局下平手暴投，捕手回傳給補位本壘的投手' }, concept: '傳在「本壘板三壘側前緣腰部到膝蓋高度」，讓投手接球順勢壓低觸殺',
    question: '六局下平手三壘有人，投出暴投漏到本壘後面，你趕過去撿球看到三壘跑者全力衝向本壘，而投手已經衝來本壘板前補位了！這球傳給投手時要瞄準哪裡？',
    options: [
      '瞄準投手頭頂上方高度，讓他高舉雙手接穩再轉身',
      '用高拋球丟向本壘板正上方，讓投手有時間找準跑者位置',
      '瞄準投手身後的三壘方向，讓投手往後退一步再接球',
      '瞄準本壘板前緣、投手腰部到膝蓋高度，讓他接球順勢壓低觸殺'
    ],
    correctIndex: 3,
    explanation: '傳太高給投手，投手接完還要彎下腰才能觸殺就來不及了！低平送到本壘前腰膝高度，投手接球就能順勢蓋下去觸殺！'
  },
  {
    id: 'C-U12-39', level: 'advanced', position: 'C', title: '起身傳二壘抓盜壘卻發現二壘沒人補位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一壘跑者盜二壘，捕手起身發現二壘是空的' }, concept: '沒有人接球絕不出手！把球扣住不傳，大喊提醒補二壘',
    question: '一壘跑者盜二壘，捕手站起來準備傳二壘時，突然看見游擊手和二壘手都還沒跑進二壘，二壘壘包完全沒人！這時候捕手最冷靜的判斷是？',
    options: [
      '把球扣住不傳，寧可讓他上二壘也絕不丟向空壘造成暴傳',
      '還是把球平傳向二壘壘包，用球速逼游擊手快點撲過去接',
      '立刻改傳向一壘壘包，看看一壘跑者有沒有漏踩一壘',
      '直接傳給中外野手，請中外野手往前衝進二壘接球觸殺'
    ],
    correctIndex: 0,
    explanation: 'U12 捕手的最高鐵則：「沒有人接球，球絕對不能離開手套！」把球抓好，寧可讓跑者盜上二壘，也絕不送到中外野讓他跑上三壘或本壘！'
  },
  {
    id: 'C-U12-40', level: 'advanced', position: 'C', title: '一壘界外飛球由一壘手接殺後，捕手的移動',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘側界外飛球，二壘有跑者' }, concept: '讓開一壘手後立刻跑回本壘守護，並大喊提醒隊友看管二壘跑者',
    question: '一人出局二壘有人，打者打出一壘側界外飛球。一壘手衝過來大喊「My ball!」接殺了。這時沒接球的捕手要立刻做什麼？',
    options: [
      '留在旁邊等一壘手接穩後，直接從他手中接過球走回本壘',
      '立刻跑去一壘壘包補位，預防一壘手接球後不小心漏掉',
      '大喊「你接！」讓開後迅速跑回本壘板守護，並提醒隊友看住跑者',
      '跑向三壘壘包方向，幫三壘手盯住二壘跑者有沒有偷跑三壘'
    ],
    correctIndex: 2,
    explanation: '只要場上二三壘有跑者，捕手離開本壘後沒接到球就要立刻跑回本壘守門，確保本壘板永遠有人守護！'
  },
  {
    id: 'C-U12-41', level: 'advanced', position: 'C', title: '二壘有人本壘前 2 步短打球的處理',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'HP', label: '本壘前方偏三壘側的短打球，捕手和三壘手都衝過來' }, concept: '離本壘 2 步內捕手直接喊接最順，看準補三壘的游擊手或一壘傳球',
    question: '無人出局二壘有人，打者把短打球點在本壘前方約 2 步偏三壘側，幾乎停在本壘板前。你看見游擊手已進駐三壘、二壘手進駐一壘，這時捕手應該？',
    options: [
      '立刻退回本壘，把這顆球讓給後面衝上來的三壘手處理',
      '大喊「My ball!」自己衝出去撿，看二壘跑者距離決定傳三壘或穩傳一壘',
      '用面罩把球撥進界外區，讓它變成界外球算好球一顆',
      '先拿球自己跑去踩一壘，因為捕手跑去踩一壘比傳球更穩'
    ],
    correctIndex: 1,
    explanation: '本壘前 2~3 步的球捕手衝出來最快！撿起來正面面對三壘和一壘，先看三壘有沒有機會抓領先跑者，沒有就穩傳一壘！'
  },
  {
    id: 'C-U12-42', level: 'advanced', position: 'C', title: '二壘有人防範暗號被偷看（Sign Stealing）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'none', from: 'C', to: 'P', label: '二壘有人，捕手比配球暗號' }, concept: '雙膝夾緊、手套擋住左側視線，並使用複合暗號',
    question: '二壘有人時，你懷疑二壘跑者在偷看你的配球暗號並告訴打者。在 U12 進階比賽中，捕手怎麼保護自己的暗號？',
    options: [
      '用左腳踢紅土的次數代替手指頭來比暗號給投手看',
      '站起來直接走到投手丘前用嘴巴告訴投手要投什麼球',
      '只比出 1 根手指頭（直球），完全不比變化球暗號',
      '雙膝護膝夾緊、手套擋住左邊視線，並與投手使用複合暗號'
    ],
    correctIndex: 3,
    explanation: '這就是 U12 捕手的諜報戰！雙膝夾緊＋手套遮擋左側視線，再改用兩三個數字的複合暗號，二壘跑者就完全看不懂囉！'
  },
  {
    id: 'C-U12-43', level: 'advanced', position: 'C', title: '兩出局三壘有人，一壘側內野高飛球時捕手站位',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘高飛球，一壘手與二壘手跑過去接' }, concept: '三壘有跑者時捕手留守本壘板大聲指揮，不跑去一壘後面',
    question: '兩人出局三壘有人，打者打出一壘方向內野高飛球，一壘手與二壘手正跑過去。這時捕手最需要待在哪裡？',
    options: [
      '留在本壘板前大聲指揮誰接球，並防範萬一漏接時觸殺三壘跑者',
      '沿著一壘邊線全力衝去一壘後方補位，預防接球後傳偏',
      '跑向三壘壘包方向，提醒三壘手注意跑者有沒有偷跑',
      '跑到投手丘上跟投手一起看一壘手和二壘手誰會接到'
    ],
    correctIndex: 0,
    explanation: '只要三壘有跑者且飛球不在本壘旁，捕手就一定要像門神一樣守在本壘板，防止任何意外發生！'
  },
  {
    id: 'C-U12-44', level: 'advanced', position: 'C', title: '左外野安打回傳本壘，三壘手當 Cut-off 的口令',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打，二壘跑者衝本壘，三壘手站 Cut-off' }, concept: '捕手判斷本壘抓不到，果斷喊「Cut 二壘！」抓趁傳上二壘的打者',
    question: '二壘有人，左外野安打回傳本壘，此時「三壘手」跑到左外野手與本壘中間當 Cut-off，二壘跑者已經快衝進本壘了。捕手判斷球速慢抓不到本壘，應該喊？',
    options: [
      '大喊「放球！」，因為本壘再怎麼遠都要拚觸殺看能不能抓到',
      '大喊「Cut 三壘！」，讓三壘手截球後趕快跑回去踩三壘壘包',
      '大喊「Cut 二壘！」，讓三壘手截下來快傳二壘抓趁傳進壘的打者',
      '大喊「Cut 一壘！」，看看打者有沒有忘記踩一壘壘包'
    ],
    correctIndex: 2,
    explanation: '不管 Cut-off 是誰（右外野是一壘手、左外野是三壘手或游擊手），捕手的指揮口令永遠一樣清楚明確：「放球！」或「Cut 二壘！」。'
  },
  {
    id: 'C-U12-45', level: 'advanced', position: 'C', title: '三壘有人兩出局，壞球沒接穩掉在面罩前 1 步',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '4局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '第一壞球沒接穩掉在捕手腳邊' }, concept: '迅速抓起球並高舉面向三壘跑者逼退他，不讓他趁亂偷跑',
    question: '兩人出局三壘有人，投手投第一球（壞球），你沒接穩掉在腳邊 1 步。這時候三壘跑者看到球掉了往前跳了一步！捕手應該？',
    options: [
      '立刻舉手向主審喊暫停，等把球撿起來擦乾淨再繼續比賽',
      '迅速抓起球直接高舉面向三壘跑者大喊（或做假傳動作逼他退回三壘）',
      '撿起球後低頭馬上傳回給投手，完全不要看三壘跑者',
      '拿著球直接沿三壘線全力衝向三壘手，把球交給他觸殺跑者'
    ],
    correctIndex: 1,
    explanation: '捕手的反應越快、氣勢越強，三壘跑者就越不敢偷跑！抓起球立刻舉起來盯著三壘，他就會乖乖退回壘包囉！'
  },
  {
    id: 'C-U12-46', level: 'advanced', position: 'C', title: '追接界外高飛球時脫面罩的正確時機',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘界外高飛球' }, concept: '先抬頭找到球的方向並拿著面罩跑，確認方向後再往反方向丟開',
    question: '打者打出一壘側高飛界外球，捕手要衝出去追球時，什麼時候脫掉面罩並丟開最好？',
    options: [
      '打者擊出高飛球先抬頭找球並手拿面罩跑，看清方向後往反方向丟開',
      '在原地還沒抬頭找球之前，就先把面罩脫下來丟在地上再開始跑',
      '戴著面罩跑過去直到接球前最後 1 秒再拔下來，視線才不會亂掉',
      '把面罩向上翻掛在頭頂額頭上，全程不用丟到地上以免踩到'
    ],
    correctIndex: 0,
    explanation: '先找到球再把面罩丟到反方向，這樣才不會剛脫下來低頭找球就跟丟了球的方向，也不會自己在追球時踩到面罩跌倒！'
  },
  {
    id: 'C-U12-47', level: 'advanced', position: 'C', title: '打者滯留本壘阻礙捕手撿短打球',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'HP', label: '打者點出短打球後故意沒馬上閃開' }, concept: '捕手全力去撿球展現守備意圖，若真的被滯留打者阻擋讓裁判判妨礙守備',
    question: '打者點出本壘正前方短打球，結果打者站在本壘板上猶豫了一下沒跑開，你衝出去撿球時差點撞到他。這時捕手應該？',
    options: [
      '專注去撿球並大喊全力傳球，展現守備動作讓主審判決是否妨礙',
      '繞一大圈到打者背後去撿球，避免兩人身體接觸引起爭執',
      '立刻停下來指著打者向主審抗議，請求主審先判妨礙守備',
      '直接用力把球打在打者身上，讓主審看清楚他站在界內擋球'
    ],
    correctIndex: 0,
    explanation: '一定要展現出「我正在全力接這顆球！」的動作！只要你積極去撿球卻被留在原地的打者擋住，裁判就會吹他妨礙守備出局！'
  },
  {
    id: 'C-U12-48', level: 'advanced', position: 'C', title: '兩出局一三壘有人雙盜壘：第 3 出局為觸殺的時間差規則',
    outs: 2, bases: { first: true, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'throw', from: 'C', to: '2B', label: '兩出局一三壘有人，一壘跑者盜二壘' }, concept: '第 3 出局若是觸殺，三壘跑者先踩本壘得分依然有效！領先 1 分切忌長傳二壘',
    question: '六局下領先 1 分、兩人出局一三壘有人！一壘跑者故意慢慢盜二壘，三壘跑者準備等捕手傳二壘就狂衝本壘。此時捕手如果長傳二壘，有什麼致命風險？',
    options: [
      '若第 3 出局是觸殺且三壘跑者比觸殺早 0.1 秒踩本壘，這分就算追平了',
      '因為第 3 出局在二壘是強迫進壘，三壘跑者就算先踩本壘也不算分',
      '一旦一壘跑者起跑盜二壘，三壘跑者就不能同時跑回本壘',
      '長傳二壘如果抓到一壘跑者，比賽會因為雙方衝突重新判球'
    ],
    correctIndex: 0,
    explanation: '這是最深奧也超重要的 U12 規則細節：因為一壘跑者盜二壘不是強迫進壘，第 3 出局屬於「觸殺（Tag out）」，只要三壘跑者在觸殺完成之前先踩到本壘，那一分「有效」！所以千萬別中計長傳二壘！'
  },
  {
    id: 'C-U12-49', level: 'advanced', position: 'C', title: '投出故意四壞球時捕手站出捕手區的時機',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局下・平手',
    ball: { type: 'none', from: 'C', to: 'P', label: '教練指示故意四壞球保送強打者' }, concept: '在投手出手前雙腳必須留在捕手區內，離手後才能跨出接球（防 Balk）',
    question: '在仍需投出四顆壞球進行故意四壞保送的少棒比賽中，捕手在接外角壞球時，雙腳什麼時候才可以踏出「捕手區（Catcher’s box）」？',
    options: [
      '在投手還沒踏上投手板之前就可以先站到很外面等球',
      '只要有跟主審舉手示意這是故意四壞球，隨時都可以走出去站著等',
      '全程都不能踏出捕手區線，只能靠伸長左手臂去接外角球',
      '投手還沒出手前雙腳須留在捕手區內，等球「離手」了才能跨出去接'
    ],
    correctIndex: 3,
    explanation: 'U12 正式比賽會抓！捕手在投手出手前一定要待在捕手區內，否則會被判投手犯規（Balk）讓二壘跑者免費上三壘；等球「離手」了才能跨出去接！'
  },
  {
    id: 'C-U12-50', level: 'advanced', position: 'C', title: 'U12 捕手的終極球場視野與領導力',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽前戰術會議',
    ball: { type: 'none', from: 'C', to: 'P', label: '全隊大腦捕手' }, concept: '掌握出局數、跑者速度與對手戰術，並大聲指揮隊友站位與補位',
    question: '要成為一名頂尖的 U12 少棒捕手，除了接球和擋球之外，在每一球開打前最需要做什麼準備？',
    options: [
      '記住每位對手的打擊姿勢就好，不需要去管幾出局或誰在壘上',
      '把重點放在配球與偷好球上，站位與補位全部交給游擊手負責喊聲',
      '盡量保持安靜不要在場上喊聲，避免干擾投手的投球專注力',
      '掌握出局數、跑者快慢與可能戰術，並用清楚自信的聲音指揮全隊站位'
    ],
    correctIndex: 3,
    explanation: '捕手就是教練在球場上的分身！當你能冷靜看清全場局勢、大聲喊出正確的守備指揮時，整支球隊都會被你帶動起來！'
  }
);
