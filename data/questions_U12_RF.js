QUESTIONS.push(
  {
    id: 'RF-U12-1',
    level: 'advanced',
    position: 'RF',
    title: '一三壘有人高飛犧牲打的 Cut-off',
    outs: 1,
    bases: { first: true, second: false, third: true },
    inningContext: '五局下・1 分領先',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深飛球' },
    concept: 'Cut-off 轉傳本壘並防範一壘跑者推進',
    question: '一三壘有人 1 出局，右外野深飛球接殺後，三壘跑者起跑衝本壘，你的回傳目標與高度應該是？',
    options: [
      '傳向一壘手方向，先確認一壘跑者沒有離壘再轉傳',
      '立刻傳向二壘手方向，優先阻止一壘跑者上到二壘得點圈',
      '直接高拋吊傳到本壘板上方，讓捕手在空中等球觸殺',
      '對準一壘手當作 Cut-off 的胸口低平球用力回傳本壘'
    ],
    correctIndex: 3,
    explanation: 'U12 右外野回傳本壘時，一壘手會擔任 Cut-off。低平球對準 Cut-off 胸口回傳本壘，若來得及就讓球通過阻殺追平分，若來不及 Cut-off 可直接截球抓趁傳上二壘的一壘跑者。'
  },
  {
    id: 'RF-U12-2',
    level: 'advanced',
    position: 'RF',
    title: '一壘有人右外野安打：直傳三壘還是給二壘',
    outs: 1,
    bases: { first: true, second: false, third: false },
    inningContext: '四局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '右外野滾地安打' },
    concept: '一壘安打時阻止一壘跑者上三壘與打者上二壘',
    question: '一壘有人 1 出局，打者擊出右外野方向一壘安打，一壘跑者繞過二壘全力衝向三壘，你接球後應該怎麼傳？',
    options: [
      '直接傳給一壘手看管剛繞過一壘的打者，避免他趁隙推進二壘',
      '低平球快速傳向三壘（透過游擊或三壘側 Cut-off）阻止跑者上三壘',
      '高拋傳向本壘給捕手待機，同時防止三壘跑者趁傳繼續衝本壘',
      '先持球跑回內野邊線觀察兩名跑者動向，再決定要傳二壘或三壘'
    ],
    correctIndex: 1,
    explanation: '一壘有人打向右外野的安打，右外野手距離三壘較遠但有正面傳球角度。應立即低平球朝三壘方向透過 Cut-off 傳球，有機會抓下積極衝三壘的跑者，且 Cut-off 若見沒機會可截球抓打者上二壘。'
  },
  {
    id: 'RF-U12-3',
    level: 'advanced',
    position: 'RF',
    title: '一壘有人左打者打向右外野角落',
    outs: 0,
    bases: { first: true, second: false, third: false },
    inningContext: '三局下・落後 1 分',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '右外野邊線二壘安打' },
    concept: '長打角落撿球後的 Relay 選擇',
    question: '無人出局一壘有人，球滾進右外野界內角落牆邊，你追到球轉身時看到二壘手已出來當第一轉傳，你該怎麼處理？',
    options: [
      '忽略二壘手直接從邊線長傳三壘，避免轉傳浪費時間',
      '先傳給補位一壘的投手，再請投手轉傳給二壘手做處理',
      '用低平有力的球直接傳給二壘手的 glove 側（胸口高度）',
      '用高拋球吊給站在二壘壘包上的游擊手，讓他自行判斷'
    ],
    correctIndex: 2,
    explanation: '角落深處距離三壘與本壘都非常遠，單靠長傳容易偏離且球速下降。快速把低平球傳給主動出來的二壘手（第一轉傳），由他接力傳三壘或本壘才是最穩的 U12 團隊守備。'
  },
  {
    id: 'RF-U12-4',
    level: 'advanced',
    position: 'RF',
    title: '六局滿壘 2 出局的飛撲風險',
    outs: 2,
    bases: { first: true, second: true, third: true },
    inningContext: '六局下・平手（再見危機）',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野前淺飛球' },
    concept: '兩出局滿壘的搶接判斷（全有或全無）',
    question: '六局下平手、滿壘 2 出局，打者擊出右外野前方可能落地的平飛球。若落地三壘跑者必得分結束比賽，你該怎麼辦？',
    options: [
      '全力衝刺在落地前撲接或滑接，因為兩出局接殺就能直接結束這局',
      '保守減速等彈跳再穩穩接起，準備傳向本壘嘗試封殺三壘跑者',
      '先大喊由二壘手退後處理，自己留在後方防止球滾到牆邊去',
      '先假裝能接到誘導跑者停步，等落地後再快速撿起來傳向二壘'
    ],
    correctIndex: 0,
    explanation: '六局下平手、兩出局滿壘，只要球落地三壘跑者就會跑回再見分。這種「接不到就輸球」的情況下，右外野手必須毫無保留全力衝刺撲接，一旦接到直接結束半局！'
  },
  {
    id: 'RF-U12-5',
    level: 'advanced',
    position: 'RF',
    title: '非再見危機：0 出局一壘有人時前撲風險',
    outs: 0,
    bases: { first: true, second: false, third: false },
    inningContext: '二局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野前棘手平飛球' },
    concept: '比賽前段不貿然飛撲以免漏成三壘安打',
    question: '二局上平手無人出局一壘有人，打者擊出右外野前偏強的平飛球，感覺勉強撲接只有三成把握，且後面無人補位，正確判斷是？',
    options: [
      '不管幾成把握都直接魚躍飛撲，就算漏掉也不會造成太大傷害',
      '轉身先往全壘打牆跑幾步預備，等球彈牆後再回頭撿起來傳',
      '站在原地等球彈跳起來再徒手抓球，順便觀察一壘跑者動向',
      '放慢腳步等球落地後身體擋住形成單純一壘安打，守住一二壘局面'
    ],
    correctIndex: 3,
    explanation: '比賽前段無人出局，若勉強撲接漏掉球，球會滾到全壘打牆邊，一壘跑者直接得分、打者上三壘。只有三成把握且背後無補位時，穩健在彈跳前擋下球守成一二壘有人更聰明。'
  },
  {
    id: 'RF-U12-6',
    level: 'advanced',
    position: 'RF',
    title: '一壘暴傳補位：投手牽制一壘',
    outs: 1,
    bases: { first: true, second: false, third: false },
    inningContext: '四局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '1B', label: '投手牽制一壘' },
    concept: '投手每次牽制一壘時右外野手的即時補位',
    question: '一壘有人，投手準備牽制一壘時，右外野手在投手抬腳轉身的瞬間應該做什麼？',
    options: [
      '留在外野深處不動，等一壘手確定漏球之後再開始往前衝刺',
      '往中外野方向移動幾步，避免投手牽制失敗時球滾向中右外野',
      '立刻往一壘界外線後方直線衝刺補位，準備接應任何暴傳球',
      '往二壘壘包後方移動補位，以防一壘跑者突然起跑盜向二壘'
    ],
    correctIndex: 2,
    explanation: '只要投手牽制一壘，右外野手就必須習慣性提前啟動衝往一壘後方補位！如果等暴傳發生才跑已經太慢，跑者會趁機從一壘直衝三壘。'
  },
  {
    id: 'RF-U12-7',
    level: 'advanced',
    position: 'RF',
    title: '游擊或三壘傳一壘時的右外野補位角度',
    outs: 0,
    bases: { first: false, second: false, third: false },
    inningContext: '三局上・0:0',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊區滾地球傳一壘' },
    concept: '補位路線要與傳球路線呈垂直延長線',
    question: '打者擊出游擊或三壘方向滾地球，內野手準備傳一壘。右外野手往前補位時，最正確的站位線是哪裡？',
    options: [
      '站在二壘壘包正後方，等球穿過一壘手後再橫向追過去撿球',
      '對齊「傳球者→一壘手」的延長線後方約 10 到 15 步，身體正面迎球',
      '站在右外野深處原地不動，因為三壘手傳一壘的球通常很穩',
      '站在本壘往一壘的界外線上，距離一壘壘包只有兩步的位置'
    ],
    correctIndex: 1,
    explanation: '補位不是隨便往一壘跑，而是要站在「三壘/游擊→一壘」的傳球延長線上！球如果漏掉會沿著這條線飛出界外或滾進界外區，站在延長線上才能第一時間擋住球避免打者上二壘。'
  },
  {
    id: 'RF-U12-8',
    level: 'advanced',
    position: 'RF',
    title: '短打守備 Wheel Play 時右外野的責任',
    outs: 0,
    bases: { first: true, second: true, third: false },
    inningContext: '五局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '犧牲觸擊（輪轉戰術）' },
    concept: '短打輪轉時一壘手前衝、二壘補一壘、右外野深層補位一壘',
    question: '無人出局一二壘有人，打者擺出短棒，球隊執行輪轉戰術（一三壘前衝、二壘補一壘）。右外野手這時必須做什麼？',
    options: [
      '往中外野方向移動，幫忙接應游擊手進三壘時可能出現的漏球',
      '立刻往一壘後方大幅度移動補位，因為一壘手前衝只靠二壘手補壘',
      '原地站在右外野警戒區不動，專心提防打者突然改打深遠長打',
      '往前跑到二壘壘包後方，準備接替空下來的二壘手守備區域'
    ],
    correctIndex: 1,
    explanation: '輪轉守備時一壘手離開壘包去處理短打，二壘手跑過來補位一壘，非常容易出現傳球角度不良或接捕失誤。右外野手必須提前啟動往一壘後方做最後一道防線補位！'
  },
  {
    id: 'RF-U12-9',
    level: 'advanced',
    position: 'RF',
    title: '右外野淺飛球接殺後的雙殺機會（一壘跑者衝過頭）',
    outs: 1,
    bases: { first: true, second: false, third: false },
    inningContext: '四局上・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野前飛球接殺' },
    concept: '接殺後立刻檢查一壘跑者是否離壘太遠',
    question: '一壘有人 1 出局，打者擊出右外野淺飛球被你衝上前接殺，抬頭看到一壘跑者已經快跑到二壘正準備折返，你應該？',
    options: [
      '先把球穩穩拋給二壘手再叫他轉傳一壘，不需要急著自己出手',
      '把球帶回內野交給投手，因為只要接殺打者就已經賺到一個出局數',
      '直接傳給站在二壘壘包上的游擊手，在二壘觸殺折返的跑者',
      '立刻快速傳向一壘壘包（一壘手或補位者），抓跑者回壘不及完成雙殺'
    ],
    correctIndex: 3,
    explanation: '這就是標準的「接殺後抓離壘雙殺」！一壘跑者誤判落地而衝太遠，右外野手距離一壘非常近，接殺後立刻低平傳向一壘就能直接完成雙殺結束半局。'
  },
  {
    id: 'RF-U12-10',
    level: 'advanced',
    position: 'RF',
    title: '二壘有人 2 出局右外野安打的本壘攻防',
    outs: 2,
    bases: { first: false, second: true, third: false },
    inningContext: '六局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '右外野一壘安打' },
    concept: '2 出局二壘有人搶抓追平分（壓低 Cut-off 傳本壘）',
    question: '六局上領先 1 分、2 出局二壘有人，打者擊出右外野滾地一壘安打，二壘跑者繞過三壘全力衝向本壘追平。你該怎麼傳？',
    options: [
      '先傳給二壘手阻止打者趁機上二壘，本壘那分就放棄不去管它',
      '用高拋球傳回本壘，讓球在空中飛久一點給捕手更多時間準備',
      '先傳向三壘壘包試圖假牽制，看能不能把二壘跑者騙停在三壘',
      '對準一壘手 Cut-off 低平用力回傳本壘，全力拚本壘第三個出局數'
    ],
    correctIndex: 3,
    explanation: '已經 2 出局了，本壘這分就是追平分！完全不用管打者上不上二壘，接球後立刻墊步助跑、低平球對準 Cut-off 胸口全力回傳本壘，抓到就是比賽結束！'
  },
  {
    id: 'RF-U12-11',
    level: 'advanced',
    position: 'RF',
    title: '0 出局二壘有人右外野深飛球：跑者 Tag up 上三壘',
    outs: 0,
    bases: { first: false, second: true, third: false },
    inningContext: '三局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠飛球' },
    concept: '二壘跑者 Tag up 上三壘時右外野傳球目標',
    question: '無人出局二壘有人，你在右外野深處接殺高飛球，二壘跑者踩壘後起跑衝向三壘。因為這球很深且角度斜，你應該傳給誰？',
    options: [
      '直接傳向本壘給捕手，假設二壘跑者會一口氣繞過三壘直衝本壘',
      '不管距離多遠都硬用全身力氣直接甩往三壘壘包，不靠任何人轉傳',
      '直接傳給在右外野與三壘連線中點（靠近二壘側）的 Relay 游擊手或二壘手',
      '把球傳給離自己最近的一壘手，請他再轉交給內野其他隊友處理'
    ],
    correctIndex: 2,
    explanation: '右外野深處傳三壘是全場最長的對角線之一，若直接長傳很容易暴傳或彈跳太多次。透過二壘或游擊的 Relay 中繼轉傳三壘，速度快且準確度高，才有機會狙殺 Tag up 跑者。'
  },
  {
    id: 'RF-U12-12',
    level: 'advanced',
    position: 'RF',
    title: '右外野界外邊線高飛球，二壘有人要接嗎？',
    outs: 1,
    bases: { first: false, second: true, third: false },
    inningContext: '五局下・1 分領先',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深處界外飛球' },
    concept: '界外球接殺與讓二壘跑者 Tag up 上三壘的取捨',
    question: '五局下領先 1 分 1 出局二壘有人，打者擊出右外野邊線深處的界外飛球，接殺後二壘跑者一定會靠腳程 Tag up 上三壘。你要不要接？',
    options: [
      '不要接！故意讓球落在界外算好球一顆，不讓跑者有機會推進上三壘',
      '接殺後立刻假裝往三壘傳球，騙跑者停在二壘不敢起動起跑',
      '一定要接殺！五局領先 1 分時，多抓一個出局數變成 2 出局非常重要',
      '把球讓給衝過來的一壘手去接，自己站在後面看管跑者就好'
    ],
    correctIndex: 2,
    explanation: '雖然 1 出局時二壘跑者會上三壘，但抓到第 2 個出局數後，下一棒需要安打才能得分（高飛犧牲打失效）。除了極少數特殊再見狀況，外野能接殺出局就一定要穩穩抓下來！'
  },
  {
    id: 'RF-U12-13',
    level: 'advanced',
    position: 'RF',
    title: '一壘手與二壘手都退後追淺飛球',
    outs: 1,
    bases: { first: false, second: false, third: false },
    inningContext: '二局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '一二壘後方小飛球' },
    concept: '外野手對內野手的絕對接球優先權',
    question: '一二壘手背對外野退後追一顆右外野前方的小飛球，你從右外野正面全力往前衝也能穩穩接到，這時該怎麼做？',
    options: [
      '看見一二壘手已經退到附近就立刻煞車讓給他們接，避免兩人相撞',
      '大喊「My ball! My ball!」宣示主權，自己穩穩接下並示意內野手閃開',
      '放慢腳步在一旁戒備就好，萬一內野手沒接到再由你撿起來傳一壘',
      '什麼話都不說直接加速衝過去接，因為內野手看到你自然會自己閃開'
    ],
    correctIndex: 1,
    explanation: '外野手正面迎球視野最好，內野手背對球很難判斷落點且容易碰撞。只要外野手喊聲「My ball!」，內野手就必須立刻停下讓開，這就是外野手的絕對優先權。'
  },
  {
    id: 'RF-U12-14',
    level: 'advanced',
    position: 'RF',
    title: '太陽直射眼睛與風向溝通',
    outs: 0,
    bases: { first: false, second: false, third: false },
    inningContext: '三局下・黃昏斜陽',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '迎向夕陽的高飛球' },
    concept: '找不到球（Lost it）時立刻大喊通知隊友',
    question: '黃昏比賽時球飛向右外野，剛好被刺眼的夕陽擋住，你在半空中突然完全看不到球在哪裡了，這時該怎麼辦？',
    options: [
      '站在原地憑感覺伸出手套賭運氣，說不定球會剛好掉進手套裡',
      '立刻大喊「我看不到！（Lost it!）」通知中外野手與二壘手幫忙補救並保護頭部',
      '假裝已經鎖定球路繼續往後跑，等聽到球落地的聲音再回頭找球',
      '立刻摘下球帽遮住眼睛慢慢找，直到在空中重新看到球影為止'
    ],
    correctIndex: 1,
    explanation: '被太陽吃掉（Sun ball）找不到球時最危險也最容易掉分，千萬不能硬撐沉默！立刻大喊通知中外野手與二壘手接管落點，同時用手套護住頭部防止被砸傷。'
  },
  {
    id: 'RF-U12-15',
    level: 'advanced',
    position: 'RF',
    title: '中右外野間隙高飛球的優先權（RF vs CF）',
    outs: 1,
    bases: { first: false, second: true, third: false },
    inningContext: '四局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '中右外野間隙飛球' },
    concept: '中外野手對左右外野手有優先接球權',
    question: '一顆高飛球飛向中右外野之間，你和中外野手同時追到落點附近，此時中外野手大喊「My ball!」，你應該？',
    options: [
      '因為球偏向右外野半邊，堅持繼續大喊搶著自己接殺這顆球',
      '直接轉身往二壘壘包跑回去，完全不管這顆飛球到底有沒有接到',
      '立刻煞車讓出空間給中外野手接球，自己退到他背後幾步做補位',
      '伸出手套跟中外野手一起去接，萬一他漏掉時可以順手幫忙撈住'
    ],
    correctIndex: 2,
    explanation: '外野守備法則：中外野手（CF）是外野隊長，對左外野與右外野手擁有絕對優先權！聽到中外野手喊聲就必須馬上讓開，並退到後方做漏球補位。'
  },
  {
    id: 'RF-U12-16',
    level: 'advanced',
    position: 'RF',
    title: '左打者拉打滾地球：向右外野邊線強勁旋球',
    outs: 0,
    bases: { first: false, second: false, third: false },
    inningContext: '二局下・0:0',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '強勁右旋邊線滾地球' },
    concept: '左打者拉打右外野的滾地球會向右外野邊線劇烈旋轉（Slice）',
    question: '左打者用力拉打出一顆右外野方向的強勁滾地安打，球在草地上會產生什麼特性，你追球時要注意什麼？',
    options: [
      '球會往中外野方向內旋，所以要提前往左邊卡位攔截',
      '球會向右外野界外線方向大幅度外旋（Slice），要多往右側預留角度攔截',
      '球落地後一定會完全筆直往前滾，對準最初看到的路線跑就好',
      '球彈跳一次後速度會立刻變慢，可以放慢腳步等球自己停下來'
    ],
    correctIndex: 1,
    explanation: '左打者拉打向右外野的球帶有強烈的順時針側旋，落地後會明顯向右外野邊線外切（Slice）。追球時若沒多預留往右側的攔截角度，球就會從手套右側溜過滾向牆邊！'
  },
  {
    id: 'RF-U12-17',
    level: 'advanced',
    position: 'RF',
    title: '右打者推打飛向右外野邊線',
    outs: 1,
    bases: { first: false, second: false, third: false },
    inningContext: '五局上・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野邊線飛球' },
    concept: '右打者推打向右外野的高飛球也會往邊線外切',
    question: '右打者打出一顆飛向右外野邊線的高飛球，這種反方向推打的飛球在空中容易有什麼變化？',
    options: [
      '球會像直球一樣完全不轉彎，垂直掉落在原地不會偏移',
      '會受到側旋影響往右外野邊線（界外方向）飄移，要預判落點多靠向右側',
      '球在空中會往中外野內側飄進來，應提前往左邊移動準備接殺',
      '球飛到最高點後會突然加速垂直下墜，直接站在原地伸手即可'
    ],
    correctIndex: 1,
    explanation: '無論是左打拉打還是右打推打，只要是飛向右外野邊線的球，大多帶有向右側飄移（Slice）的側旋！右外野手必須習慣往邊線多跨一步去迎接球，而不是追著球跑。'
  },
  {
    id: 'RF-U12-18',
    level: 'advanced',
    position: 'RF',
    title: '全壘打牆前警戒區的安全接球',
    outs: 2,
    bases: { first: false, second: true, third: false },
    inningContext: '四局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠大飛球' },
    concept: '利用腳下紅土警戒區或伸手觸牆定位避免撞傷',
    question: '深遠飛球飛向右外野全壘打牆，你全力往後衝刺追球，發現腳下踩到紅土警戒區時應該怎麼保護自己？',
    options: [
      '眼睛繼續盯住球，用空著的右手輕觸牆面定位距離後再跳起接球',
      '低下頭看著紅土確認還剩多少距離，再重新抬頭去找天上的球',
      '踩到警戒區就立刻停下來不追了，避免撞到全壘打牆造成受傷',
      '背對全壘打牆閉上眼睛直接往後跳，靠運氣伸出手套去撈球'
    ],
    correctIndex: 0,
    explanation: '警戒區提醒你牆壁就在兩三步之外！千萬不能低頭看地而跟丟球，應該眼睛死盯來球，用非持手套的手伸出輕觸牆壁確認位置，安全完成接殺。'
  },
  {
    id: 'RF-U12-19',
    level: 'advanced',
    position: 'RF',
    title: '無人出局三壘有人，淺飛球接殺後的假動作與傳球',
    outs: 0,
    bases: { first: false, second: false, third: true },
    inningContext: '五局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野中淺距離飛球' },
    concept: '接殺前提前調整腳步，接球同時順勢墊步助跑傳本壘',
    question: '五局下平手無人出局三壘有人，飛球飛向右外野中淺距離。為了阻殺三壘跑者回本壘，接球前最好的準備動作是？',
    options: [
      '稍微退到落點後方一點點，接球同時順勢往前跨步助跑（Crow hop）直接傳本壘',
      '先站在落點等球掉進手套，接穩後再慢慢轉身看三壘跑者有沒有起跑',
      '用單手隨便接住球後立刻甩向本壘，就算身體失去平衡也沒關係',
      '接殺後先高舉手套向裁判示意有接到，再轉身準備傳球給捕手'
    ],
    correctIndex: 0,
    explanation: '要在外野抓到三壘衝本壘的跑者，光靠手臂力量不夠，必須「用腳步製造傳球速度」！退到落點後方兩步，接球順勢往前助跑墊步接傳本壘，能省下將近一秒的時間。'
  },
  {
    id: 'RF-U12-20',
    level: 'advanced',
    position: 'RF',
    title: '滾地安打來到面前：該用撲攔還是單膝跪擋？',
    outs: 1,
    bases: { first: false, second: true, third: false },
    inningContext: '三局上・落後 1 分',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '平飛落地滾地安打' },
    concept: '壘上有人時右外野手必須把球擋在身前（絕不漏到牆邊）',
    question: '二壘有人 1 出局，滾地球快速穿過一二壘防線朝你正面滾來。為了保證二壘跑者不敢衝本壘，最穩健的接球方式是？',
    options: [
      '單膝跪地（Do-or-Die 擋球姿勢）用身體當牆擋住球，或正面蹲低穩穩接起快速傳本壘',
      '站在原地等球滾到腳邊時再彎腰用單手去撈，準備順勢快速傳球',
      '先轉身準備往後跑，萬一球不規則彈跳漏掉時可以更快追回去',
      '只把球拍下來掉在腳邊就好，不用急著拿起來傳，先嚇阻跑者即可'
    ],
    correctIndex: 0,
    explanation: '壘上有跑者時，外野滾地球絕對不能從雙腿或手套底下漏過！若急著快傳可使用單膝跪擋（膝蓋封死縫隙）確保球停在眼前，一旦球漏到後面就是失分。'
  },
  {
    id: 'RF-U12-21',
    level: 'advanced',
    position: 'RF',
    title: '左外野深處長打時右外野手的責任',
    outs: 0,
    bases: { first: true, second: false, third: false },
    inningContext: '四局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深遠長打' },
    concept: '左外野長打傳本壘/三壘時右外野往二壘或一壘方向補位',
    question: '左外野手正在牆邊追一顆深遠長打並準備長傳內野，這時候遠在另一側的右外野手應該做什麼？',
    options: [
      '留在右外野原地休息喘口氣，因為這顆球完全不會飛到右外野來',
      '跑去全壘打牆邊幫中外野手一起看這顆球有沒有飛出牆外',
      '往內野一二壘方向大步移動，隨時準備補位內野手傳一壘或二壘的暴傳球',
      '跑去一壘手旁邊站在壘包上聊天，等左外野手把球傳回內野再回去'
    ],
    correctIndex: 2,
    explanation: '棒球場上沒有人是旁觀者！當左外野長打發生、內野手都去參與轉傳或觸殺時，右外野手要往內野右側移動，防備一壘或二壘方向的暴傳漏球。'
  },
  {
    id: 'RF-U12-22',
    level: 'advanced',
    position: 'RF',
    title: '界外區高飛球：接球後身體衝進死球區怎麼辦？',
    outs: 1,
    bases: { first: true, second: false, third: true },
    inningContext: '五局上・1 分領先',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '靠近牛棚/護網的界外飛球' },
    concept: '接球後衝進死球區會導致所有跑者免費進一個壘包',
    question: '一三壘有人 1 出局，打者擊出靠近右外野休息區或界外矮牆的飛球。若你接殺後剎車不及掉進死球區，根據規則會發生什麼事？',
    options: [
      '只要手套有確實接住球，無論身體掉到哪裡，所有跑者都只能停在原壘',
      '打者出局，但因為成為死球，三壘跑者會免費推進得分、一壘跑者上二壘',
      '因為變成死球所以整顆球重打，不算接殺出局也不能讓任何跑者推進',
      '只有三壘跑者必須退回原壘，一壘跑者可以免費前進一個壘包'
    ],
    correctIndex: 1,
    explanation: '這是進階比賽很常出現的規則！接殺後若持球踩進/摔進死球區（Catch and Carry），打者依然出局，但所有跑者免費推進一個壘包（三壘直接得分）。所以靠近矮牆接球時要特別注意煞車或預留緩衝！'
  },
  {
    id: 'RF-U12-23',
    level: 'advanced',
    position: 'RF',
    title: '一壘跑者想趁右外野手撿球拖延偷跑上三壘',
    outs: 2,
    bases: { first: true, second: false, third: false },
    inningContext: '三局下・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '右外野平飛安打' },
    concept: '接球後快速傳給二壘手，不給跑者任何多搶一壘的空間',
    question: '2 出局一壘有人，右外野一壘安打後，一壘跑者繞過二壘停了半步偷看你。如果你慢吞吞走去撿球還輕輕拋回內野，可能會發生什麼事？',
    options: [
      '跑者一定會乖乖停在二壘，因為 2 出局沒必要冒險往三壘衝',
      '內野手會先叫暫停等你把球傳回來，跑者沒辦法趁機偷跑推進',
      '裁判會認定比賽已經暫停，不准一壘跑者繼續往三壘方向推進',
      '積極的跑者或教練會看準你傳球鬆懈，立刻指令跑者直衝三壘甚至回本壘'
    ],
    correctIndex: 3,
    explanation: 'U12 高張力比賽中，跑壘教練隨時在觀察外野手有沒有鬆懈！任何撿球拖拉或高拋慢傳，都會被機警的對手抓到空檔多搶一個壘包。'
  },
  {
    id: 'RF-U12-24',
    level: 'advanced',
    position: 'RF',
    title: '二壘有人，右外野手接殺深飛球但跑者假裝要跑',
    outs: 1,
    bases: { first: false, second: true, third: false },
    inningContext: '六局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野中深飛球' },
    concept: '接殺後立刻低平傳向三壘 Cut-off 讓跑者不敢起跑',
    question: '六局上平手 1 出局二壘有人，你接殺右外野飛球後看到二壘跑者踩壘準備 Tag up，還沒真的衝出去，這時該怎麼處理球？',
    options: [
      '立刻紮實低平球朝三壘方向透過 Relay 傳回內野，用強肩直接壓制他不敢起跑',
      '先把球握在手套裡原地等他動，等他確定沒跑再把球傳給投手',
      '直接把球傳給站在二壘後方的一壘手，請他幫忙盯住二壘跑者',
      '先朝三壘做一次假傳動作，看跑者會不會被騙到離壘再說'
    ],
    correctIndex: 0,
    explanation: '不要等跑者起跑才傳！你接殺後立刻墊步把球強勁傳向三壘 Relay，只要球速快、路線直，跑者看到就只能乖乖縮回二壘，完全不敢挑戰你的臂力。'
  },
  {
    id: 'RF-U12-25',
    level: 'advanced',
    position: 'RF',
    title: '強風吹向本壘（逆風）時的右外野站位',
    outs: 0,
    bases: { first: false, second: false, third: false },
    inningContext: '二局上・強逆風',
    ball: { type: 'none', from: 'P', to: 'HP', label: '強風從外野吹向本壘' },
    concept: '順風退後、逆風往前站位以接殺被吹短的飛球',
    question: '比賽現場吹著強烈的逆風（風從全壘打牆吹向本壘），右外野手的守備站位應該如何微調？',
    options: [
      '比平常再往全壘打牆方向退後 5 到 8 步，預防強風把球吹得更遠',
      '比平常稍微往前移動 3 到 5 步，因為高飛球會被逆風吹短掉在內野後方',
      '往右外野界外邊線大幅移動，因為逆風一定會把每顆球都吹出界外',
      '完全不用調整站位，因為風向只會影響投手的變化球不會影響飛球'
    ],
    correctIndex: 1,
    explanation: '強逆風會讓原本看似深遠的飛球在空中突然失速下墜，掉在右外野前方草地。右外野手往前微調站位，能多接殺好幾顆原本會落地的德州安打！'
  },
  {
    id: 'RF-U12-26',
    level: 'advanced',
    position: 'RF',
    title: '強打左打者上場，1 出局無人上壘的站位',
    outs: 1,
    bases: { first: false, second: false, third: false },
    inningContext: '四局上・領先 1 分',
    ball: { type: 'none', from: 'P', to: 'HP', label: '中心棒次強力左打者' },
    concept: '根據打者類型動態調整守備深淺與左右位置',
    question: '對方第四棒是力量很大、專門拉打的左打者，右外野手這時候的守備站位應該怎麼調整？',
    options: [
      '往前靠近一二壘後方站位，準備隨時衝前接殺他的短打或德州安打',
      '每次面對任何打者都站在完全固定的點上，不需要看打者特質調整',
      '大幅往中外野方向移動，因為強力左打者通常只會把球打向中左外野',
      '往後退深一點並稍微靠近右外野邊線，預防強勁拉打的長打飛過頭頂'
    ],
    correctIndex: 3,
    explanation: '面對強力拉打左打者，「絕對不能讓球飛過頭頂（No doubles）」！往後退深並注意邊線長打，寧可被他打成一壘安打，也不要漏成二三壘安打。'
  },
  {
    id: 'RF-U12-27',
    level: 'advanced',
    position: 'RF',
    title: '暴傳補位：投手接回傳球後漏掉或二壘盜壘暴傳',
    outs: 1,
    bases: { first: true, second: false, third: false },
    inningContext: '三局下・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '捕手阻殺盜二壘' },
    concept: '捕手傳二壘阻殺時右外野手要不要動',
    question: '一壘跑者盜向二壘，捕手起身全力傳二壘阻殺！這時候右外野手應該站在原地看戲，還是要移動補位？',
    options: [
      '應該立刻往中外野後方移動，因為那是中外野手才需要負責補位的區域',
      '立刻衝向一壘壘包正後方補位，預防一壘跑者突然折返回一壘',
      '留在右外野深處完全不動，因為捕手傳二壘的路線正後方是中外野手',
      '往內野二壘偏右側方向前進幾步戒備，防止球打到手套彈向右外野'
    ],
    correctIndex: 3,
    explanation: '雖然捕手傳二壘的正後方補位主要是中外野手，但一旦球打到內野手手套或觸身偏折，常常會彈向右外野無人區！右外野手往前警戒能幫忙堵住這類意外彈跳球。'
  },
  {
    id: 'RF-U12-28',
    level: 'advanced',
    position: 'RF',
    title: '一三壘有人 2 出局，右外野飛球沒接住落地了！',
    outs: 2,
    bases: { first: true, second: false, third: true },
    inningContext: '五局下・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野平飛安打落地' },
    concept: '2 出局跑者看到擊球就全力起跑，接起球後抓誰最有機會',
    question: '一三壘有人 2 出局，右外野平飛球在你面前落地。三壘跑者早已起跑得分，一壘跑者也繞過二壘衝向三壘。你撿起球後應該傳向哪裡？',
    options: [
      '把球傳給一壘手，避免打者繞過一壘後趁機繼續往二壘推進',
      '立刻全力傳向本壘給捕手，嘗試去抓早就已經起跑的三壘跑者',
      '低平球快速傳向三壘（透過 Relay）試圖觸殺從一壘衝向三壘的跑者',
      '高拋球傳回投手丘給投手，直接準備面對下一棒打者即可'
    ],
    correctIndex: 2,
    explanation: '2 出局時所有跑者在打中球瞬間就會全速起跑，三壘跑者早就得分了！傳本壘是浪費時間，這時要把注意力鎖定在「從一壘衝往三壘」的跑者身上，全力透過 Relay 抓三壘第 3 個出局數。'
  },
  {
    id: 'RF-U12-29',
    level: 'advanced',
    position: 'RF',
    title: '外野草皮潮濕（下雨或早晨露水）的滾地球處理',
    outs: 0,
    bases: { first: false, second: false, third: false },
    inningContext: '一局上・雨後草地濕滑',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '濕滑草皮滾地球' },
    concept: '濕草皮滾地球不會減速反而會打滑加速（Skid）',
    question: '剛下過雨草皮很濕滑，打者擊出右外野滾地球。濕草皮上的滾地球和平常乾燥草皮有什麼不同？',
    options: [
      '水會把球黏住讓球速瞬間變得很慢，可以從容走過去撿起來',
      '球碰到濕草會打滑加速往前竄且彈跳更低（Skid），要提早壓低身體準備擋球',
      '球在濕草上會越跳越高，站直身體伸高一點反而比較好接住',
      '滾地球碰到濕草皮會立刻停在原地不動，直接跑去定點拿球即可'
    ],
    correctIndex: 1,
    explanation: '濕草地就像溜冰場，滾地球落地後摩擦力變小，不但不會變慢還會「貼地加速打滑往前衝」！如果不提前彎腰壓低手套，球很容易從手套下緣滑過去。'
  },
  {
    id: 'RF-U12-30',
    level: 'advanced',
    position: 'RF',
    title: '長傳時要傳「地上彈跳一次（One-hop）」還是直接高飛到本壘？',
    outs: 1,
    bases: { first: false, second: false, third: true },
    inningContext: '六局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深飛球接殺' },
    concept: '長距離回傳本壘時低平彈跳一次（One-hop）最快且最準',
    question: '從右外野較深處回傳本壘阻殺三壘跑者時，若距離太遠沒辦法不落地直達，哪一種球路最好？',
    options: [
      '用力往高空拋出一條大彩虹拋物線，讓球直接飛到本壘上空不落地',
      '壓低彈道用力平射，讓球在捕手前方不遠處彈跳一次（One-hop）進入手套',
      '在半空中故意傳給草皮讓球滾三次以上，避免球飛過捕手頭頂',
      '直接用力把球傳向本壘後方護網，靠反彈回到捕手手套比較快'
    ],
    correctIndex: 1,
    explanation: '高拋彩虹球在空中飛行的時間太久，跑者早就得分了！大聯盟與少棒教練都教「低平有力、在捕手前彈跳一次（One-hop）」，球速快、捕手好接、Cut-off 也隨時能攔截。'
  },
  {
    id: 'RF-U12-31',
    level: 'advanced',
    position: 'RF',
    title: '一壘有人 1 出局，對手故意擺出打帶跑（Hit & Run）打向右外野',
    outs: 1,
    bases: { first: true, second: false, third: false },
    inningContext: '四局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '穿過一二壘防線安打' },
    concept: '打帶跑起跑極快，右外野接球後判斷一壘跑者是否衝三壘',
    question: '一壘有人 1 出局對手發動打帶跑，一壘跑者提前起跑，打者剛好將球打向右外野形成安打。你撿起球時跑者已經過二壘衝向三壘，該傳哪裡？',
    options: [
      '立刻墊步低平球透過 Cut-off 傳向三壘，有機會狙殺搶壘的跑者',
      '不要管三壘跑者了，先把球穩穩傳給二壘手看管剛上一壘的打者',
      '先把球傳給一壘手，確認打者沒有繞過一壘太遠再轉傳內野',
      '高拋傳向本壘給捕手，防止跑者一口氣從三壘直衝回本壘'
    ],
    correctIndex: 0,
    explanation: '打帶跑時一壘跑者已經提前起跑，一定會試圖直衝三壘！右外野手正面面對三壘，立刻快速低平傳向三壘 Cut-off 才是最正確的阻殺選擇。'
  },
  {
    id: 'RF-U12-32',
    level: 'advanced',
    position: 'RF',
    title: '一二壘無人、2 出局，右外野滾地安打但打者繞過一壘想衝二壘',
    outs: 2,
    bases: { first: false, second: false, third: false },
    inningContext: '三局上・0:0',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '右外野邊線強勁安打' },
    concept: '沒有其他跑者時，直接低平傳給二壘防堵打者上二壘',
    question: '壘上無人 2 出局，打者擊出右外野滾地安打，球滾得比較深，你看到打者繞過一壘加速要衝二壘。撿起球後該傳給誰？',
    options: [
      '高拋傳給三壘手待命，防止打者繞過二壘後繼續偷衝三壘',
      '先傳給一壘手，請一壘手再轉傳給二壘手去觸殺打者',
      '直接傳給投手丘上的投手，避免在二壘發生不必要的暴傳',
      '直接低平用力傳向二壘壘包（游擊或二壘手補位）抓出局數'
    ],
    correctIndex: 3,
    explanation: '壘上無人時，打者就是唯一的威脅！右外野手距離二壘很近，撿起球後立刻墊步低平球直射二壘壘包，把雙殺或出局機會抓在手裡。'
  },
  {
    id: 'RF-U12-33',
    level: 'advanced',
    position: 'RF',
    title: '左打者擊出內野上空高飛球，一二壘手跟不上',
    outs: 1,
    bases: { first: true, second: false, third: false },
    inningContext: '五局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '一二壘後方高飛球' },
    concept: '內野高飛必死球不適用在一壘只有一人的情況，且需防假裝漏接',
    question: '一壘有人 1 出局，打者擊出右外野前非常淺的「小沖天炮」，一二壘手退後似乎快追到了，你從外野全力衝過來時心裡該怎麼想？',
    options: [
      '因為有內野高飛必死球規則保護，這球不管接不接到打者都一定出局',
      '故意讓這顆飛球落地彈跳一次，再傳二壘抓一壘跑者比較划算',
      '為了避免跟內野手相撞，外野手不管距離多近都絕對不能往前追',
      '這不適用內野高飛必死球！只要球沒接到一壘跑者可能被雙殺，我必須衝去喊聲接殺'
    ],
    correctIndex: 3,
    explanation: '內野高飛必死球（Infield Fly）必須「一二壘有人或滿壘」且「小於 2 出局」才成立！只有一壘有人時不成立，外野手正面衝刺視野最好，一定要積極衝前喊聲接殺。'
  },
  {
    id: 'RF-U12-34',
    level: 'advanced',
    position: 'RF',
    title: '一壘手傳二壘嘗試雙殺時的右外野任務（3-6-3）',
    outs: 0,
    bases: { first: true, second: false, third: false },
    inningContext: '二局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘滾地球轉傳二壘' },
    concept: '當一壘手離開壘包接球、游擊手再回傳一壘時的右外野補位',
    question: '一壘有人無人出局，打者擊出一壘方向滾地球，一壘手接球後先傳二壘抓跑者，游擊手接球後立刻準備回傳給補位一壘的投手（或一壘手）。右外野手這時要做什麼？',
    options: [
      '留在右外野原地鼓掌加油，看內野手能不能順利完成雙殺守備',
      '往中外野方向橫移幫忙補位，防備一壘手一開始傳二壘時暴傳',
      '立刻往一壘後方界外區衝刺補位，防備游擊手回傳一壘時發生暴傳',
      '跑去二壘後方草地待命，避免一壘跑者滑壘後球漏到外野區'
    ],
    correctIndex: 2,
    explanation: '只要有一壘雙殺回傳一壘的動作（尤其投手或二壘手趕去補一壘時最容易漏球或暴傳），右外野手就必須第一時間啟動衝向一壘後方補位！'
  },
  {
    id: 'RF-U12-35',
    level: 'advanced',
    position: 'RF',
    title: '平飛球快速下墜：判斷「接不到」的瞬間反應',
    outs: 2,
    bases: { first: false, second: false, third: false },
    inningContext: '三局上・0:0',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野平飛球快速下墜' },
    concept: '看穿無法直接接殺時，立刻改採「擋在身前接彈跳」',
    question: '2 出局壘上無人，你全力往前衝想接一顆平飛球，跑了兩步發現球下墜得比預期快，絕對來不及在落地前接到，你該立刻怎麼變陣？',
    options: [
      '立刻煞車放低重心改接一個彈跳（Short hop / One-hop），把球擋在身前限制為一壘安打',
      '硬著頭皮繼續往前飛撲，就算球從手邊漏過去滾到牆邊也沒關係',
      '站在原地等球落地後滾到腳邊，再慢慢彎腰撿起來回傳二壘',
      '轉身直接往全壘打牆跑，等球彈跳飛過頭頂後再追回來撿'
    ],
    correctIndex: 0,
    explanation: '優秀的外野手懂得「在半秒內切換計畫」！發現飛球接不到時，立刻減速踩穩腳步接彈跳並擋在身前，就能把對手的二壘安打硬生生壓成一壘安打。'
  },
  {
    id: 'RF-U12-36',
    level: 'advanced',
    position: 'RF',
    title: '一三壘有人，二壘手補位抓偷跑回本壘時外野手的提醒',
    outs: 1,
    bases: { first: true, second: false, third: true },
    inningContext: '五局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野飛球接殺' },
    concept: '一壘跑者也可能在球傳本壘時趁傳上二壘',
    question: '一三壘有人 1 出局，你接殺右外野中等距離飛球，三壘跑者假裝要衝最後沒衝，但一壘跑者卻趁機偷跑上二壘！你剛準備傳本壘時，一壘 Cut-off 大喊「二壘！二壘！」，你該？',
    options: [
      '把球低平傳向一壘手 Cut-off 胸口，由 Cut-off 負責決定截球抓二壘還是放給本壘',
      '照原本計畫直接丟向本壘，因為三壘跑者隨時可能又突然衝回去',
      '臨時改把球甩向二壘方向，自己直接決定去抓偷跑的一壘跑者',
      '把球握在手上先停下來觀察三秒，確認兩邊跑者動向後再傳球'
    ],
    correctIndex: 0,
    explanation: '這就是 Cut-off 存在的意義！外野手只要專心把低平球準確傳向「Cut-off 的胸口方向（連線本壘）」，由背對外野、面向全場的 Cut-off 聽隊友指揮去截殺二壘或讓球通過本壘。'
  },
  {
    id: 'RF-U12-37',
    level: 'advanced',
    position: 'RF',
    title: '右外野手與二壘手的「三角地帶」飛球',
    outs: 0,
    bases: { first: false, second: false, third: false },
    inningContext: '一局下・0:0',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野前三角地帶飛球' },
    concept: '右外野手從正面看球，永遠比背對球的二壘手好接',
    question: '打者擊出一顆落在「一壘手、二壘手、右外野手」中間三角地帶的高飛球，三個人都在往那個點跑。誰最應該去接這顆球？',
    options: [
      '距離球最近的一壘手，因為他本來就站在一壘側最靠近落點',
      '全力往前衝、正面面對來球的右外野手，大喊「My ball!」直接接殺',
      '背對外野往後退的二壘手，因為他的守備區域就在二壘右側草皮',
      '由三個人先用眼神互相確認一下，看誰的速度比較快再讓給他接'
    ],
    correctIndex: 1,
    explanation: '三角地帶飛球「衝向前的永遠優先於退後的」！右外野手正面看球完全不會背光或誤判距離，只要喊聲「My ball!」，一二壘手就必須讓開。'
  },
  {
    id: 'RF-U12-38',
    level: 'advanced',
    position: 'RF',
    title: '比賽後段領先 3 分以上，2 出局的保守站位',
    outs: 2,
    bases: { first: false, second: false, third: false },
    inningContext: '六局下・領先 4 分',
    ball: { type: 'none', from: 'P', to: 'HP', label: '領先 4 分防長打（No Doubles）' },
    concept: '大幅領先時「寧可被一壘安打、絕不讓球飛過頭頂」',
    question: '六局下領先 4 分、2 出局壘上無人，此時右外野手的站位策略（No Doubles 站位）應該是？',
    options: [
      '刻意往中外野靠攏五步，放空右外野邊線讓打者去打界外球',
      '往前站到離內野非常近的地方，拚命去接殺對方打出的每一顆淺飛球',
      '站得比平常更深更靠近全壘打牆，絕對不讓球飛過頭頂變成二三壘安打',
      '只要保持跟平常一局上完全一樣的標準站位就可以了，不用特別改變'
    ],
    correctIndex: 2,
    explanation: '領先 4 分時對手靠一兩支一壘安打根本追不回來，唯一怕的是連續長打或安打串聯！外野退深防長打（No Doubles）是最標準的勝利守備觀念。'
  },
  {
    id: 'RF-U12-39',
    level: 'advanced',
    position: 'RF',
    title: '右外野牆邊彈跳球：先看彈跳角度還是直衝牆角？',
    outs: 1,
    bases: { first: true, second: false, third: false },
    inningContext: '四局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '直擊右外野全壘打牆反彈球' },
    concept: '球打到牆後會往反方向彈出，跑過頭反而撿不到',
    question: '飛球打到右外野全壘打牆反彈出來，你從側面跑過去撿球時，為什麼不能一頭直接貼到牆面上？',
    options: [
      '因為球打到硬牆後會用力往內野方向反彈數公尺，太貼牆反而會讓球彈過身後',
      '因為只要外野手身體先碰到全壘打牆，裁判就會直接判打者變成全壘打',
      '因為牆邊紅土通常太滑，應該停在草皮上等球自己慢慢滾過來才安全',
      '因為這樣會擋住中外野手從背後跑過來幫你接力傳球的視線'
    ],
    correctIndex: 0,
    explanation: '球擊中全壘打牆的反彈力道非常強（尤其是木板牆或鐵網），外野手要預留兩三步距離「等球反彈進路線」，才不會衝到牆邊卻看著球彈回草皮中段！'
  },
  {
    id: 'RF-U12-40',
    level: 'advanced',
    position: 'RF',
    title: '二壘有人，右外野滾地球穿越一二壘時的接球前節奏',
    outs: 1,
    bases: { first: false, second: true, third: false },
    inningContext: '五局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '強勁穿過一二壘安打' },
    concept: '接球前幾步調整步伐（左腳或右腳墊步），接球即完成傳球準備',
    question: '二壘有人 1 出局，強勁滾地安打來到右外野。為了能在接球後最快把球傳回本壘抓跑者，接球前兩步應該怎麼做？',
    options: [
      '用最快的速度俯衝過去，接完球後整個身體在草地上剎車轉一圈再丟',
      '雙腳併攏跳起來原地接球，落地站穩後再看清楚捕手的位置丟過去',
      '最後兩步稍微放穩節奏，用正確的步伐迎球接起並順勢墊步（Crow hop）出手傳本壘',
      '先用反手側身把球撈進手套裡，再慢慢轉正面向本壘用力擲出'
    ],
    correctIndex: 2,
    explanation: '外野傳本壘靠的是「迎球慣性」！如果跑太猛剎不住車，接球後還要花時間調整重心，傳球反而又慢又沒力。接球前微調步點迎球，接球同時就已經在跨步加速傳球了。'
  },
  {
    id: 'RF-U12-41',
    level: 'advanced',
    position: 'RF',
    title: '一壘有人，內野滾地球一壘手下球自踩壘包還是傳二壘',
    outs: 0,
    bases: { first: true, second: false, third: false },
    inningContext: '三局上・0:0',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘邊線滾地球' },
    concept: '右外野手在一壘邊線滾地球時要立刻前衝防漏球與補位',
    question: '無人出局一壘有人，打者擊出一壘邊線強勁滾地球，一壘手飛撲過去嘗試攔截。這時候右外野手第一時間應該做什麼？',
    options: [
      '站在原地看一壘手有沒有撲到，如果他真的漏掉再開始往邊線跑過去追',
      '跑向一壘壘包正後方待命，準備幫投手接應一壘手自踩後的牽制傳球',
      '立刻往中外野方向移動補位，以防一壘手站起來後傳二壘時暴傳',
      '在一壘手撲球的瞬間立刻往右外野邊線後方衝刺，準備擋住穿過一壘的球'
    ],
    correctIndex: 3,
    explanation: '一壘邊線強勁球只要擦過手套或漏過一壘手，就會一路滾向極深的右外野界外角落！右外野手提早啟動衝往邊線，就能把二壘安打硬生生擋成一壘安打。'
  },
  {
    id: 'RF-U12-42',
    level: 'advanced',
    position: 'RF',
    title: '外野手長傳時的握球方式',
    outs: 1,
    bases: { first: false, second: true, third: false },
    inningContext: '四局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野飛球回傳' },
    concept: '外野手永遠必須在手套裡迅速換成「四縫線握法」再出手',
    question: '右外野手接球後準備長傳本壘或三壘時，最理想的握球方式（Grip）是哪一種，為什麼？',
    options: [
      '隨便抓到哪裡就立刻丟出去，不需要管手指有沒有扣在縫線上',
      '改用滑球或曲球的側旋握法來丟，讓球在半空中轉彎繞過跑者身體',
      '迅速調整成「四縫線握法（Four-seam）」，因為球會直線飛行不會亂飄偏離目標',
      '用五根手指把整顆球緊緊握進掌心裡面，這樣出手時力量才會最大'
    ],
    correctIndex: 2,
    explanation: '如果抓到兩縫線或斜握就長傳，球在長距離飛行後會像伸卡球一樣大幅往旁邊飄移（Run），導致 Cut-off 或捕手接不到！四縫線握法能讓球筆直且帶著強力上旋飛向目標。'
  },
  {
    id: 'RF-U12-43',
    level: 'advanced',
    position: 'RF',
    title: '一三壘有人 1 出局，淺飛球沒接到落地在草皮（一壘跑者以為會接殺）',
    outs: 1,
    bases: { first: true, second: false, third: true },
    inningContext: '五局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野前落地安打' },
    concept: '一壘跑者因擔心被接殺而停在半路，撿起球直接傳二壘封殺！',
    question: '一三壘有人 1 出局，飛球飛向右外野前方，一壘跑者怕被接殺只離壘幾步不敢跑。球在你面前落地彈起來了，這時一壘跑者才剛起步跑向二壘，你應該立刻傳哪裡？',
    options: [
      '傳向本壘抓早就踩在三壘上起跑的三壘跑者',
      '自己拿著球快速跑向一壘壘包，先自己踩一壘把打者殺出局再說',
      '把球傳給離自己最近的一壘手，把打者困在一壘壘包附近即可',
      '立刻低平傳向二壘壘包（游擊或二壘手補位）完成封殺，甚至有機會抓打者！'
    ],
    correctIndex: 3,
    explanation: '一壘跑者怕被接殺而不敢跑，球落地瞬間二壘封殺依然成立！右外野手撿起球立刻傳二壘抓一壘跑者（Forced out），距離近、成功率極高，還能阻止這局大失血。'
  },
  {
    id: 'RF-U12-44',
    level: 'advanced',
    position: 'RF',
    title: '假裝接殺（Deek）戰術的風險',
    outs: 1,
    bases: { first: true, second: false, third: false },
    inningContext: '二局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野淺飛球落地' },
    concept: 'U12 基本功優先於花招：先確實把球穩穩擋下處理',
    question: '有時會看到職業球員故意舉手套假裝要接殺，騙跑者停在壘上。在少棒 U12 比賽中，面對剛落地或不確定能不能接到的球，正確觀念是？',
    options: [
      '每顆球都先做假接殺動作再撿，這樣能讓對方跑者每次都猶豫不敢跑',
      '優先確實把球擋在身前並快速撿起傳球，不要因為做假動作反而漏掉球失誤',
      '只要站在原地不要跑去接球，就能自然騙到跑者以為這顆是界外球',
      '大喊「我接到了！」但其實沒接到，等跑者回壘後再慢慢撿起來傳'
    ],
    correctIndex: 1,
    explanation: '少棒階段千萬不要捨本逐末玩假動作！一旦沒看準球導致漏到後方，跑者立刻變二三壘安打。專注把球穩穩停在身前、快速墊步傳向正確壘包才是最強的守備。'
  },
  {
    id: 'RF-U12-45',
    level: 'advanced',
    position: 'RF',
    title: '左打者上場，1 出局二壘有人，平飛球打向二壘手方向但沒攔住',
    outs: 1,
    bases: { first: false, second: true, third: false },
    inningContext: '六局下・平手（再見危機）',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '穿越二壘手身旁的安打' },
    concept: '內野手沒攔到球時，右外野手早已在「起跑狀態」衝上前',
    question: '六局下平手 1 出局二壘有人，面對可能穿過一二壘的強勁滾地球，右外野手在投手投球出手瞬間就要做什麼準備？',
    options: [
      '雙手叉腰輕鬆站好，等球真的穿過內野手手套後再開始加速往前跑',
      '先轉頭看三壘教練有沒有下達戰術，等球落地後再根據聲音判斷方向',
      '先往全壘打牆退後五步，因為打者比較有可能打出深遠的二壘安打',
      '保持微蹲墊步預備（Ready position），只要看到球打向一二壘側就立刻往前衝縮短傳球距離'
    ],
    correctIndex: 3,
    explanation: '只要能早 0.5 秒啟動往前迎球，就能在更靠近內野的位置撿到球，傳回本壘阻殺二壘跑者再見分的機率就會翻倍！外野手絕對不能等球過內野才動。'
  },
  {
    id: 'RF-U12-46',
    level: 'advanced',
    position: 'RF',
    title: '右外野手在比賽換局熱身傳球時的核心目的',
    outs: 0,
    bases: { first: false, second: false, third: false },
    inningContext: '每局守備開始前熱身',
    ball: { type: 'none', from: 'RF', to: 'CF', label: '右外野與中外野熱身傳球' },
    concept: '熱身時順便確認當下的風向、太陽角度與場地草皮彈跳',
    question: '每局上來守備只有短短一分鐘熱身，優秀的 U12 右外野手除了跟中外野手傳接球外，還會順便檢查什麼？',
    options: [
      '確認當下的太陽位置、風向強弱，以及身後全壘打牆警戒區的距離步數',
      '趕快跟場邊加油的觀眾揮手打招呼，確認自己上鏡頭的位置在哪裡',
      '只管把球用力丟給中外野手炫耀臂力，其他場地狀況等球打過來再看',
      '趁這時間趕快蹲在草地上休息恢復體力，不需要特別浪費力氣熱身'
    ],
    correctIndex: 0,
    explanation: '太陽每個半局角度都在變、風向也會忽然轉向！聰明的外野手每一局上來都會抬頭看太陽與風向，並用腳步記住離牆壁幾步遠，這樣球飛過來時才能毫無猶豫全力衝刺。'
  },
  {
    id: 'RF-U12-47',
    level: 'advanced',
    position: 'RF',
    title: '球打到右外野「界外線白線」上（壓線球）',
    outs: 1,
    bases: { first: false, second: false, third: false },
    inningContext: '四局下・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '滾過一壘壘包後壓在白線上的球' },
    concept: '白線本身屬於界內！永遠打到裁判喊「Foul」為止',
    question: '滾地球過一壘後剛好壓在右外野的白色界線邊緣上滾過去，裁判沒有舉手喊界外，這時你應該？',
    options: [
      '白線是界內！全速追過去把球撿起來迅速傳向二壘，永遠打到裁判喊聲為止',
      '大喊「Foul 啦！」自己停下來撿球回傳給主審換一顆新球',
      '先站在原地看裁判五秒鐘，確認主審手勢真的是界內球再開始跑過去撿',
      '用腳把球輕輕踢出白線外面，再跟裁判舉手抗議說這顆是界外球'
    ],
    correctIndex: 0,
    explanation: '棒球規則中「整條邊線白線都屬於界內區（Fair territory）」！只要沒聽到裁判大喊 Foul，就當成界內球全速處理到底，千萬不要自己當裁判停下來看！'
  },
  {
    id: 'RF-U12-48',
    level: 'advanced',
    position: 'RF',
    title: '滿壘 1 出局，右外野深飛球接殺（三壘跑者得分已確定）',
    outs: 1,
    bases: { first: true, second: true, third: true },
    inningContext: '五局上・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠高飛犧牲打' },
    concept: '抓不到三壘跑者時，立刻傳向三壘 Cut-off 阻止二壘跑者上三壘',
    question: '滿壘 1 出局，右外野深處接殺高飛球。三壘跑者靠腳程一定會安全回本壘得分，此時二壘跑者也踩壘起跑衝往三壘！你該怎麼傳？',
    options: [
      '明知抓不到三壘跑者還是硬傳本壘，至少表現出沒有放棄比賽的態度',
      '把球直接傳給一壘手看管一壘跑者，避免一壘跑者偷偷跑上二壘',
      '立刻轉向透過 Relay 低平傳往三壘，阻止二壘跑者趁機推進到三壘大門口',
      '先把球慢慢拿在手上走回內野交給投手，因為這分本來就守不住了'
    ],
    correctIndex: 2,
    explanation: '這就是棒球 IQ！如果傻傻把球丟去抓一定安全上壘的三壘跑者，原本在二壘的跑者就會輕鬆溜上三壘，一壘跑者也會上二壘。把追不上的分數放下，立刻傳三壘守住下一個危機！'
  },
  {
    id: 'RF-U12-49',
    level: 'advanced',
    position: 'RF',
    title: '一壘有人 2 出局，游擊區安打穿越三游間（RF 需要動嗎？）',
    outs: 2,
    bases: { first: true, second: false, third: false },
    inningContext: '三局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'LF', label: '三游間穿越安打' },
    concept: '左外野手傳三壘或二壘時，右外野手向內野靠攏防暴傳',
    question: '一壘有人 2 出局，打者擊出三游間穿越安打滾向左外野，左外野手撿球準備傳三壘抓跑者。遠在右外野的你這時候應該做什麼？',
    options: [
      '往內野一二壘右側移動補位，以防左外野手傳偏或內野轉傳一二壘時漏球',
      '站在右外野原地看著左外野手傳球，祈禱三壘手能穩穩接住不要漏球',
      '跑去跟中外野手會合站在中外野後方，一起替左外野手做深遠補位',
      '趁比賽進行中趕快蹲下來重新綁緊鞋帶，省得下一球打過來時鬆掉'
    ],
    correctIndex: 0,
    explanation: '左外野傳球方向正是朝向右側內野（二壘/一壘/三壘）！一旦發生傳球偏右或打到跑者彈跳，球會滾向一二壘右側草皮，右外野手往內靠攏隨時能救下一顆關鍵失誤球。'
  },
  {
    id: 'RF-U12-50',
    level: 'advanced',
    position: 'RF',
    title: '右外野手與左外野手的傳球思維最大差異',
    outs: 0,
    bases: { first: false, second: false, third: false },
    inningContext: 'U12 右外野核心守備總結',
    ball: { type: 'none', from: 'RF', to: '3B', label: '右外野守備全場視野' },
    concept: '右外野距離三壘最遠、距離一壘最近（補位一壘與長傳三壘）',
    question: '作為一名優秀的 U12 右外野手，你必須牢記右外野跟左外野在場上位置最大的不同是什麼？',
    options: [
      '右外野距離一壘最近（牽制與滾地球必補位一壘），且對三壘傳球距離最遠（最考驗臂力與 Relay）',
      '右外野距離一壘最遠，所以內野手傳一壘時都不需要右外野去補位',
      '右外野比較少有球會飛過去，所以平時站位可以比左外野更放鬆休息',
      '右外野接球後永遠只需要傳給二壘手，絕對不需要看三壘或本壘方向'
    ],
    correctIndex: 0,
    explanation: '右外野手是內野一壘最後一道防線（補位一壘極度頻繁），同時從右外野傳向三壘是棒球場上最長的傳球之一，因此右外野通常需要全隊最準、最穩、臂力最強的選手來鎮守！'
  }
);
