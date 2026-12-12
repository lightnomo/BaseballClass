QUESTIONS.push(
  {
    id: 'C-1', position: 'C', title: '捕手的基本接球姿勢（沒有人在壘）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '沒有人在壘時的蹲捕姿勢' }, concept: '沒有人在壘時重心穩且右手藏在身後保護手指',
    question: '壘上沒有跑者時，捕手蹲著接球時，沒戴手套的「丟球那隻手（右手）」放在哪裡最安全？',
    options: [
      '張開手掌伸到手套前面',
      '輕握成拳頭藏在手套後面或右腳大腿後方，避免被擦棒球或投球打到手指',
      '放在頭頂上',
      '插在腰上'
    ],
    correctIndex: 1,
    explanation: '捕手的手指非常寶貴！接球時把沒戴手套的手收在背後或大腿後方（拇指包進拳頭裡），才不會被擦棒球打傷手指喔！'
  },
  {
    id: 'C-2', position: 'C', title: '壘上沒人滾地球，捕手要衝一壘補位',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊手接球準備傳一壘' }, concept: '捕手補位一壘後方防暴傳',
    question: '無人出局壘上沒人，打者打出游擊方向滾地球，游擊手接球準備傳一壘。這時捕手不能留在原地看，應該往哪裡衝？',
    options: [
      '脫下面罩，沿著一壘界外線全力衝到一壘後方補位',
      '跑去三壘壘包',
      '留在原地幫主審擦本壘板',
      '跑去投手丘'
    ],
    correctIndex: 0,
    explanation: '這是最能看出一個捕手認不認真的動作！只要沒有跑者會跑回本壘、內野手準備傳一壘時，捕手都要立刻沿一壘線跑到一壘後方幫忙擋暴傳球。'
  },
  {
    id: 'C-3', position: 'C', title: '兩好球挖地瓜的「擋球（Blocking）」動作',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '投手投出提前落地的球' }, concept: '用護具胸甲擋在球前，不能只用手套去撈',
    question: '三壘有跑者，投手投出一顆提前落地彈跳的球，眼看就要滾到後面去了！捕手最正確的擋球動作是？',
    options: [
      '雙腳站起來閃開讓主審接',
      '雙膝跪地、下巴收起來、手套壓在兩腿之間擋住縫隙，用護胸把球擋在自己面前',
      '轉身背對球用屁股擋',
      '單手伸出去隨便撈一下'
    ],
    correctIndex: 1,
    explanation: '捕手穿了厚厚的護胸和護膝就是為了擋球！雙膝跪下、收下巴（保護脖子）、手套蓋住兩腿間空隙，球撞到護胸就會乖乖掉在面前，三壘跑者就不敢跑了！'
  },
  {
    id: 'C-4', position: 'C', title: '滿壘兩出局的不死三振處理',
    outs: 2, bases: { first: true, second: true, third: true }, inningContext: '5局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩好球打者揮棒落空，球掉在旁邊' }, concept: '滿壘時踩本壘就能封殺三壘跑者',
    question: '兩人出局、滿壘，兩好球後打者揮棒落空，球掉在你腳邊變成不死三振，打者往一壘跑了！這時候你撿起球最快、最安全的方法是？',
    options: [
      '直接用力長傳一壘',
      '用腳踩踏本壘板就能直接封殺三壘跑者，結束這半局！',
      '拿球追著打者跑去一壘',
      '把球丟給投手'
    ],
    correctIndex: 1,
    explanation: '滿壘時「本壘也是強迫進壘」！捕手離本壘只有一步，撿起球直接踩本壘板就抓到第 3 個出局數了，完全不用冒著傳一壘暴傳的風險！'
  },
  {
    id: 'C-5', position: 'C', title: '一壘有人兩出局的「不死三振」提醒',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩出局一壘有人，第三好球落地' }, concept: '兩人出局就算一壘有人也適用不死三振',
    question: '兩人出局、一壘有人，打者揮空第三好球但球先落地才進手套！這時候需要傳一壘嗎？',
    options: [
      '不用，因為一壘有人所以打者直接出局',
      '要！因為已經兩人出局了，一壘有人一樣算不死三振，必須撿球傳一壘或觸殺打者',
      '要傳二壘才算',
      '把球放在本壘板上就好'
    ],
    correctIndex: 1,
    explanation: '記住口訣：「無人或一人出局，一壘有人沒有不死三振；兩人出局時，不管一壘有沒有人，通通有不死三振！」這時候一定要快傳一壘或觸殺打者！'
  },
  {
    id: 'C-6', position: 'C', title: '指揮外野回傳的「放球」或「截球」',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '6局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打回傳本壘' }, concept: '捕手面向全場，負責喊 Cut 或放球',
    question: '二壘跑者趁著右外野安打全力衝向本壘，一壘手已經站在內野轉傳線準備接球。這時候捕手要怎麼指揮一壘手？',
    options: [
      '安靜蹲著什麼都不說',
      '看清楚跑者位置，若抓得到就大喊「放球！（Let it go!）」，抓不到就喊「Cut 傳二壘！」',
      '跑去一壘跟一壘手一起站',
      '揮手叫右外野手不要傳'
    ],
    correctIndex: 1,
    explanation: '轉傳的一壘手背對本壘，看不到跑者跑多快。捕手是球場上的指揮官，要大聲喊清楚要讓球直接進本壘，還是截下來抓想跑二壘的打者！'
  },
  {
    id: 'C-7', position: 'C', title: '一二壘有人短打時的指揮口令',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '投手下丘撿短打球' }, concept: '短打時捕手大喊傳球目標（三壘或一壘）',
    question: '無人出局一二壘有人，打者點出短打球，投手衝過去撿球時背對所有壘包。身為捕手你應該立刻做什麼？',
    options: [
      '低頭看本壘板',
      '觀察二壘跑者速度，大聲喊「三壘！三壘！」（來得及抓前位）或「一壘！一壘！」（抓穩的一壘）',
      '脫掉護具去撿球',
      '對著投手拍手'
    ],
    correctIndex: 1,
    explanation: '投手背對壘包根本不知道三壘來不來得及！捕手看得到全場，大聲喊出明確的壘包名字，就能幫投手立刻做出最對的傳球！'
  },
  {
    id: 'C-8', position: 'C', title: '三壘有跑者時暴投彈開，回本壘傳給投手',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '球彈到護網前，三壘跑者衝本壘' }, concept: '撿球後準確低手傳給衝來補位本壘的投手',
    question: '三壘有跑者，球彈到本壘後方護網前，你趕快跑過去撿球，看到投手已經衝到本壘板前面準備接球觸殺跑者。這時你應該？',
    options: [
      '拿著球自己跑回去跟跑者賽跑',
      '撿起球穩穩低手或快速傳到本壘板前投手的手套位置',
      '把球丟向二壘',
      '坐在地上'
    ],
    correctIndex: 1,
    explanation: '捕手穿著厚重護具跑得比較慢，所以撿到球後要迅速把球「傳給已經補位在本壘的投手」最快！傳球目標要對準本壘板前側投手胸口或膝蓋高度。'
  },
  {
    id: 'C-9', position: 'C', title: '本壘後方高飛球接捕時要脫面罩嗎？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'C', label: '本壘後方界外高飛球' }, concept: '脫面罩看清楚球並丟向沒有球的反方向',
    question: '打者打出一記本壘後方的高飛球，捕手要衝去接這顆界外球時，面罩應該怎麼處理才安全？',
    options: [
      '戴著面罩看天上（視線會被鐵欄遮住）',
      '先轉頭找到球的位置，把面罩脫掉丟往「跟球相反的方向」（才不會踩到面罩跌倒）',
      '把面罩丟向球要落下的地方',
      '請主審幫你拿著面罩'
    ],
    correctIndex: 1,
    explanation: '戴著面罩往上會被鐵網擋住視線，而且脫掉面罩時要往「球落點的相反方向」丟開，才不會自己在追球時踩到面罩扭傷腳喔！'
  },
  {
    id: 'C-10', position: 'C', title: '本壘後方高飛球要背對內野還是面向內野接？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'C', label: '本壘正上方界外高飛球' }, concept: '本壘高飛球都會往場外旋轉，要背對內野面向護網接',
    question: '打者擦棒打出本壘上方的高飛球，因為球的旋轉特性，通常會往哪裡飄？捕手應該怎麼站著接？',
    options: [
      '球會往外野飄，應該面向投手接',
      '球會往本壘後方飄，要「背對內野（面向後方護網）」追過去，讓球剛好掉進胸前手套',
      '球不會動，原地等就好',
      '應該用腳踢'
    ],
    correctIndex: 1,
    explanation: '右打或左打擦棒往後飛的球，受到旋轉影響會往「場內拉回來」還是往後？其實剛出去往後飛，但落下來時會有往內野微微飄回來的旋轉！所以捕手背對內野往後追，面向後方接才不會被球打到臉，且能順著球的旋轉接進手套。'
  },
  {
    id: 'C-11', position: 'C', title: '一三壘有人，一壘跑者盜二壘怎麼防',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一壘跑者起跑盜二壘' }, concept: '領先 1 分時不要輕易長傳二壘放掉三壘這分',
    question: '六局下只領先 1 分、一人出局一三壘有人，一壘跑者突然起跑盜二壘，三壘跑者也準備偷跑本壘！捕手接球後應該怎麼做？',
    options: [
      '不管三壘跑者，用全力長傳二壘',
      '先做假傳二壘看住三壘跑者（或依戰術傳給趨前攔截的二/游擊手），優先守住三壘這分不能丟！',
      '直接傳給一壘手',
      '把球丟給投手'
    ],
    correctIndex: 1,
    explanation: '只領先 1 分的時候，三壘那個「追平分」遠比二壘重要！如果毫無防備長傳二壘，三壘跑者就會趁球還在空中飛的時候直接跑回本壘追平了！'
  },
  {
    id: 'C-12', position: 'C', title: '本壘攻防觸殺時捕手的站位安全',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野安打，二壘跑者衝本壘' }, concept: '在還沒接到球前不可以完全堵死本壘跑壘線',
    question: '二壘跑者正全力衝向本壘，中外野手的回傳球還在空中。捕手這時候在等待接球時應該站在哪裡最安全又合規定？',
    options: [
      '直接坐在三壘跑壘線正中央堵住跑者',
      '站在本壘板前側緣（留出一條清楚的滑壘路徑給跑者），接到球後立刻轉身壓低手套觸殺',
      '站到主審後面去',
      '跑去投手丘'
    ],
    correctIndex: 1,
    explanation: '安全且符合規則！還沒接到球前不能故意站在跑壘線上擋人（會被判妨礙跑壘，而且很容易撞受傷）。留出滑壘路線，接到球再用兩手緊握球套在跑者腳前觸殺！'
  },
  {
    id: 'C-13', position: 'C', title: '觸殺本壘跑者要用單手還是雙手',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'CF', to: 'HP', label: '外野回傳本壘觸殺' }, concept: '雙手護球觸殺才不會被跑者踢掉',
    question: '接到外野傳來的球準備觸殺滑進本壘的跑者，手套應該怎麼拿才不會被跑者踢掉球？',
    options: [
      '用單手拿著手套輕輕揮過去',
      '用雙手一起握緊手套（右手蓋住手套袋口），把球穩穩放在本壘板前緣讓跑者滑進手套裡',
      '把球拿在右手空手去碰跑者',
      '跳起來用腳踩'
    ],
    correctIndex: 1,
    explanation: '跑者滑壘力道很大，只用單手觸殺很容易被跑者鞋子踢飛手套裡的球！用右手把球緊緊按在手套裡，把手套放在本壘板前緣等他滑過來就對了！'
  },
  {
    id: 'C-14', position: 'C', title: '對方的打者擺出短打姿勢時',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'none', from: 'HP', to: 'HP', label: '打者提前轉身擺短棒' }, concept: '大聲喊「短打！」提醒一三壘手趨前',
    question: '對方打者在投手準備投球時突然擺出短打姿勢，捕手離打者最近第一眼就看到了，應該立刻怎麼做？',
    options: [
      '安靜不要出聲',
      '大聲提醒全隊：「短打！短打！（Bunt!）」，讓一壘手和三壘手趕快衝上來準備',
      '用手去推打者的球棒',
      '站起來走去一壘'
    ],
    correctIndex: 1,
    explanation: '外野手和一三壘手有時候沒那麼快注意到打者偷擺短棒，捕手就在打者後面看得最清楚！立刻大聲喊「短打！」能幫隊友爭取寶貴的反應時間。'
  },
  {
    id: 'C-15', position: 'C', title: '二壘有人打者點出短打球在投手和捕手中間',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '4局下・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '本壘前幾步的短打球' }, concept: '本壘前 2~3 步的球由捕手大喊接球，不用等投手跑過來',
    question: '打者把短打球點在本壘前面 2 步的位置就快停住了！身為捕手離球最近，應該怎麼做？',
    options: [
      '等遠方的投手跑過來撿',
      '脫掉面罩大喊「My ball! My ball!」立刻衝出去撿球，看清楚哪裡出局傳哪裡',
      '留在原地等裁判喊界外',
      '叫左外野手來撿'
    ],
    correctIndex: 1,
    explanation: '點在本壘前面幾步的短打球，捕手離最近而且是正面面對球場！立刻衝出去大喊「My ball!」，順勢撿起來傳球最快。'
  },
  {
    id: 'C-16', position: 'C', title: '一壘跑者盜二壘時捕手的傳球腳步',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '抓盜二壘的跑者' }, concept: '迅速換球並朝二壘方向踏步傳球',
    question: '一壘跑者起跑盜二壘，捕手接到投手的球準備傳向二壘，要特別注意打者站在本壘旁邊不要撞到，應該怎麼傳？',
    options: [
      '原地不動直接用手指甩出去',
      '迅速站起往一壘或二壘方向墊步（避開打者球棒），用胸前直球準確傳向二壘壘包',
      '等打者走開再慢慢傳',
      '傳高拋球越過投手頭頂'
    ],
    correctIndex: 1,
    explanation: '抓盜壘講求「快又準」！捕手接球同時雙腳墊步把身體對準二壘（注意避開右打者或左打者），傳出平直的球讓二壘補位隊友接球觸殺。'
  },
  {
    id: 'C-17', position: 'C', title: '左打者站在打擊區時傳二壘',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'throw', from: 'C', to: '2B', label: '左打者在場上，抓盜二壘' }, concept: '左打者在右邊，反而給了右撇子捕手更清楚的傳二壘空間',
    question: '左打者站在打擊區，一壘跑者盜二壘（通常右撇子捕手傳二壘需要閃開右打者）。面對左打者時捕手要注意什麼？',
    options: [
      '左打者不會打擾右撇子捕手出手，只要打者沒有故意妨礙，捕手可以順暢墊步直線傳向二壘',
      '要繞到左打者後面才傳',
      '不能傳二壘',
      '要先叫裁判把打者趕走'
    ],
    correctIndex: 0,
    explanation: '右撇子捕手蹲在本壘後方，右打者會站在右手邊（內側），而左打者站在左手邊，這時候傳二壘的空間更寬敞！但還是要記得看清楚跑者與二壘位置。'
  },
  {
    id: 'C-18', position: 'C', title: '投手投完一局進攻回來，捕手先戴護具',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '換局準備',
    ball: { type: 'none', from: 'C', to: 'HP', label: '換局守備準備' }, concept: '團隊效率：輪到捕手先穿護具才能準時幫投手接熱身球',
    question: '上一局自己剛好在壘上或出局，換我們守備了！身為捕手回到休息區第一件事要做什麼？',
    options: [
      '慢慢聊天最後再穿護具',
      '趕快穿好護膝、護胸和面罩，如果還沒穿好先請隊友幫忙接投手的熱身球，不讓比賽拖延',
      '先吃點心',
      '等投手熱身完再去'
    ],
    correctIndex: 1,
    explanation: '社區棒球也很重視禮貌與節奏！捕手穿裝備需要時間，趕快穿好（如果最後一個出局數是自己，就請一位隊友戴面罩先幫投手熱身幾球）是非常棒的團隊精神！'
  },
  {
    id: 'C-19', position: 'C', title: '與投手配球溝通：投手一直丟偏高',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: 'C', to: 'P', label: '投手連續投出偏高壞球' }, concept: '捕手鼓勵投手並把目標手套擺低',
    question: '你發現今天投手有點緊張，球一直投得很高變成壞球。身為球場小隊長的捕手，你可以怎麼幫他？',
    options: [
      '大聲責怪投手投這麼爛',
      '把手套目標擺低一點、給他一個鼓勵的手勢或喊聲「放輕鬆，投進來就好！」',
      '站起來去外野',
      '把球丟回地上表示生氣'
    ],
    correctIndex: 1,
    explanation: '捕手是投手最好的朋友！國小投手容易因為緊張而投高，捕手把目標手套蹲穩擺低，並用微笑或喊聲幫投手減壓，投手往往就能馬上回穩！'
  },
  {
    id: 'C-20', position: 'C', title: '跑者被夾殺在三壘與本壘之間',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '5局上・領先 1 分',
    ball: { type: 'throw', from: 'C', to: '3B', label: '三壘跑者卡在三本之間' }, concept: '把跑者「往三壘方向趕回」而不是讓他靠近本壘',
    question: '三壘跑者離壘太遠，你接到球後他在三壘與本壘之間停住了。身為拿球的捕手，你應該把他往哪個方向趕？',
    options: [
      '一直往本壘方向逼近，然後把他推回三壘（不能讓他靠近本壘得分）',
      '把他往本壘板這邊趕',
      '站在原地等他跑過來',
      '跑去一壘'
    ],
    correctIndex: 0,
    explanation: '夾殺的黃金原則就是「往回趕（往原本的壘包推）」！捕手高舉球衝向跑者，把他逼回三壘方向，再在最穩的時機傳給三壘手觸殺他，就算失手也不會讓他回本壘得分！'
  },
  {
    id: 'C-21', position: 'C', title: '有跑者在壘上時捕手把球傳回給投手',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '3局下・平手',
    ball: { type: 'throw', from: 'C', to: 'P', label: '捕手回傳給投手' }, concept: '回傳球要高且穩地丟回投手胸口，不能用滾的以免跑者偷跑',
    question: '二壘有人，打者沒揮棒是個壞球。你把球傳回給投手時，最安全又正確的方式是？',
    options: [
      '用滾的把球滾回投手丘',
      '雙眼看著投手，穩穩把球傳進投手胸前的手套（同時餘光瞄一下二壘跑者有沒有亂動）',
      '隨便拋一個超高抛物線',
      '丟在投手腳邊地上'
    ],
    correctIndex: 1,
    explanation: '如果隨便把球滾回去或拋高球，聰明的二壘跑者就會趁這瞬間直接衝向三壘！一定要眼神確認投手準備接球，穩穩傳回胸前手套才安全。'
  },
  {
    id: 'C-22', position: 'C', title: '兩人出局三壘有人，打者打出本壘前擦棒球（沒彈起來）',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '6局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'HP', label: '球打到本壘板前慢慢滾出來' }, concept: '分清楚界內界外與打者有沒有跑',
    question: '球打在本壘板正前方慢慢滾出來，還沒滾出界外也沒有裁判喊「Foul（界外）」，打者以為界外沒跑，但這顆球其實停在界內！捕手應該？',
    options: [
      '不管它，自己走回本壘',
      '趕快衝過去撿球，大喊並觸殺還站著的打者（或傳一壘），直到裁判喊界外之前都是活球！',
      '自己幫裁判喊界外球',
      '把球踢出界外'
    ],
    correctIndex: 1,
    explanation: '棒球鐵則：「只有主審可以喊界外，裁判沒喊之前都是活球！」很多國小球員看到本壘前的球就不跑了，捕手只要撿起來觸殺打者或傳一壘就能輕鬆拿一個出局數！'
  },
  {
    id: 'C-23', position: 'C', title: '一壘有人時捕手喊「盜壘了！」',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '2局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '投手剛出手，一壘跑者起跑' }, concept: '一壘跑者起跑時大聲喊出來提醒隊友進壘',
    question: '投手把球投出去瞬間，你看到一壘跑者起跑盜二壘了！除了準備接球傳二壘之外，捕手大喊「跑了！（Runner!）」有什麼好處？',
    options: [
      '沒什麼用，會吵到別人',
      '可以立刻提醒二壘手或游擊手趕快跑進二壘壘包準備接你的傳球！',
      '可以讓跑者嚇到跌倒',
      '會讓投手停下來'
    ],
    correctIndex: 1,
    explanation: '二壘手和游擊手在打者揮棒前都在看打者，有時候沒第一時間看到一壘跑者起跑。捕手大喊「跑了！」，內野手就能立刻衝進二壘準備接球觸殺！'
  },
  {
    id: 'C-24', position: 'C', title: '球打到主審或擊中自己護具彈在界內',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'HP', label: '擦棒球打到護具掉在本壘界內' }, concept: '只要是界內沒喊死球就趕快撿起來傳一壘',
    question: '打者打出一顆擦棒球打到地上彈起來撞到捕手的護胸，掉在本壘板前面界內區，裁判沒有喊暫停或界外。這時候應該？',
    options: [
      '痛到揉胸口不管球',
      '忍住一下，只要裁判沒喊界外就立刻撿起來傳一壘（或觸殺打者）！',
      '以為打到人就是死球，慢慢走回去',
      '把球丟給主審'
    ],
    correctIndex: 1,
    explanation: '球在界內打到捕手或主審（非妨礙狀況）依然是「活球」！只要裁判沒有喊 Foul 或 Time，就趕快撿球傳一壘，完成這球再去整理裝備！'
  },
  {
    id: 'C-25', position: 'C', title: '打者打到捕手的手套（妨礙打擊）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '捕手蹲得太前面碰到球棒' }, concept: '蹲捕位置不能太靠前以免被打到或判妨礙打擊',
    question: '有時候打者揮棒時會打到捕手的手套，除了很危險之外，還會被裁判判什麼？',
    options: [
      '打者出局',
      '「捕手妨礙打擊」，打者直接免費保送上一壘',
      '好球一個',
      '換局'
    ],
    correctIndex: 1,
    explanation: '蹲得太靠近本壘板伸長手臂接球，就很容易被球棒揮到！除了容易受傷，還會讓打者直接免費上一壘，所以蹲捕時與打者保持安全距離很重要。'
  },
  {
    id: 'C-26', position: 'C', title: '接球「Framing（好球帶偷好球）」的小技巧',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '投在邊角的好球' }, concept: '邊角球要穩穩接定住 1 秒，不要讓手套被球衝歪',
    question: '投手投出一顆很漂亮的低角或外角好球，捕手接球時怎麼接比較容易讓主審看見這是好球？',
    options: [
      '接到後大力把手套甩往外野',
      '從球進來的方向穩穩接住並定住手套一下下（不要被球壓到地上），讓主審看清楚球進好球帶',
      '接到球馬上站起來跳三下',
      '把球丟掉'
    ],
    correctIndex: 1,
    explanation: '如果接低球時手腕軟掉讓手套掉到地上，主審看起來就會像壞球！把手腕撐住、在好球帶邊緣穩穩接住定格一秒，就能幫投手爭取到好球喔！'
  },
  {
    id: 'C-27', position: 'C', title: '高飛犧牲打時看三壘跑者有沒有踩壘起跑',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野高飛球接殺，三壘跑者起跑衝本壘' }, concept: '觀察三壘跑者是否偷跑（提前離壘）',
    question: '一人出局三壘有人，中外野手接殺高飛球後，三壘跑者直接跑回本壘。如果捕手看到三壘跑者在球還沒進中外野手手套前「就提早跑了」，該怎麼辦？',
    options: [
      '算了讓他得分',
      '立刻叫中外野手把球傳回三壘，讓三壘手踩三壘做「促請裁決（Appeal）」抓他出局！',
      '衝去撞三壘跑者',
      '直接跟主審吵架'
    ],
    correctIndex: 1,
    explanation: '高飛球接殺時，跑者一定要等球「碰到外野手手套」才能起跑！捕手面向三壘看得最清楚，如果看到跑者提早偷跑，趕快叫隊友傳三壘踩壘申訴！'
  },
  {
    id: 'C-28', position: 'C', title: '兩人出局三壘有人，不死三振球漏到旁邊',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩出局三壘有人，不死三振球漏開' }, concept: '傳一壘刺殺打者就能結束半局，同時注意三壘跑者',
    question: '六局下領先 1 分、兩人出局三壘有人，打者揮棒落空形成不死三振，球掉在捕手旁邊不遠處，打者衝向一壘。這時你撿球後應該？',
    options: [
      '跑去追三壘跑者',
      '穩穩傳向一壘刺殺打者，抓下第 3 個出局數就結束半局（三壘跑者回來也不算分）！',
      '站在本壘發呆',
      '把球傳給二壘手'
    ],
    correctIndex: 1,
    explanation: '三壘跑者回來沒關係，只要我們先傳一壘把打者刺殺（第 3 個出局數是強迫封殺打者），這分就不算，比賽直接獲勝！'
  },
  {
    id: 'C-29', position: 'C', title: '投手投偏高的球，捕手跳起來接',
    outs: 0, bases: { first: false, second: false, third: true }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '偏高暴投飛過頭頂' }, concept: '能擋或撥下來就撥下來，不讓球飛到護網後面',
    question: '三壘有跑者，投手突然丟了一顆超高的球快飛過你頭頂！這時捕手要怎麼做？',
    options: [
      '坐在地上等球飛走',
      '立刻跳起來盡量用手套把球接住或擋下來掉在面前，才不會讓球滾到後面去送分',
      '把頭轉過去',
      '叫主審幫忙接'
    ],
    correctIndex: 1,
    explanation: '三壘有人的時候，球只要飛到捕手後面，三壘跑者就會立刻得分！就算跳起來接不穩，只要能用手套把球撥掉在面前，就成功守住一分了！'
  },
  {
    id: 'C-30', position: 'C', title: '對方一二壘有人時，捕手提醒隊友出局數',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '3局下・平手',
    ball: { type: 'none', from: 'C', to: 'SS', label: '打者上場前提醒守備隊友' }, concept: '每換一位新打者，捕手就比手勢或喊聲提醒出局數與雙殺選項',
    question: '換下一位新打者上場，現在是一人出局、一二壘有人。身為捕手在蹲下來之前，可以大聲提醒內野手和外野手什麼？',
    options: [
      '「等一下下課去吃什麼！」',
      '「一人出局，一二壘有人，打滾地球抓雙殺喔！」讓全隊都有同樣的守備目標',
      '「大家站著休息！」',
      '不用說話'
    ],
    correctIndex: 1,
    explanation: '國小球員在場上有時候會忘記現在幾出局或誰在壘上！捕手在每局或每個打者前大聲提醒出局數與可能傳球的壘包，能讓整隊守備失誤率大大降低！'
  },
  {
    id: 'C-31', position: 'C', title: '打者打出一壘側高飛界外球（一壘手和捕手都追）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘側界外高飛球' }, concept: '誰喊聲且視野最好誰接，內野手衝進來通常比捕手好接',
    question: '打者打出一壘與本壘之間的界外高飛球，一壘手跟捕手都跑過去。通常一壘手正面看球、捕手戴護具跑得慢，若一壘手大喊「My ball!」時，捕手應該？',
    options: [
      '硬撞過去搶球',
      '立刻煞車讓開並大聲回應「你接！」，幫忙留意場邊有沒有球棒或護欄',
      '把面罩丟向一壘手',
      '繼續跑過去搶接'
    ],
    correctIndex: 1,
    explanation: '一壘手沒有穿厚重護具且是正面迎球，接起來比捕手穩！捕手聽到大喊就讓一壘手接，順便幫他看地上有沒有球棒或壘包才不會絆倒。'
  },
  {
    id: 'C-32', position: 'C', title: '比賽時球棒掉在本壘附近',
    outs: 0, bases: { first: false, second: false, third: true }, inningContext: '5局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '高飛球回傳本壘，地上有打者的球棒' }, concept: '球棒可能會絆倒衝本壘的跑者或捕手，要提醒或挪開',
    question: '三壘有跑者準備回本壘得分，打者剛揮完棒把球棒甩在本壘板旁邊！你現在在等外野回傳球，如果情況允許，應該注意什麼？',
    options: [
      '假裝沒看到希望跑者踩到跌倒',
      '在不影響接球的時間空檔，用腳把球棒輕輕踢開跑壘線（或請主審拿開），確保大家安全不被絆倒',
      '拿球棒起來揮舞',
      '把球棒丟進休息區'
    ],
    correctIndex: 1,
    explanation: '在比賽中球棒留在跑壘線上非常危險，跑者滑壘或捕手移動時踩到圓滾滾的球棒一定會大摔跤！保護雙方球員安全是社區棒球最棒的精神！'
  },
  {
    id: 'C-33', position: 'C', title: '對方在三壘牽制（捕手回傳三壘抓離壘過遠）',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局下・平手',
    ball: { type: 'throw', from: 'C', to: '3B', label: '捕手準備牽制三壘跑者' }, concept: '確認三壘手進壘包且傳球不能偏進左外野',
    question: '三壘跑者每次都在你接完球後還站在離三壘很遠的地方聊天！你想傳三壘抓他，傳出去前一定要確認什麼？',
    options: [
      '確認三壘手已經回到三壘壘包準備接球（且看清楚不要傳到左外野去）',
      '不用看，直接用力丟向三壘',
      '閉著眼睛丟',
      '先大喊「我要傳了喔！」再丟'
    ],
    correctIndex: 0,
    explanation: '傳三壘抓跑者一定要看到三壘手眼神有對到、準備好接球才傳！如果沒人接球丟到左外野去，跑者就直接走回本壘得分了！'
  },
  {
    id: 'C-34', position: 'C', title: '短打球滾在三壘線邊（界內外邊緣）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '沿著邊線慢慢滾的球' }, concept: '明顯滾向界外就等它出去，已經停在界內才抓',
    question: '打者點出沿三壘邊線滾動的慢球，捕手跑過去看，球正從界內慢慢歪向界外線！你該怎麼做？',
    options: [
      '趕快在界內區抓住它',
      '盯著它不要碰，等它滾過白線變成界外球（Foul）再撿起來，免費賺一顆好球！',
      '用吹氣的把它吹回界內',
      '踢它一腳'
    ],
    correctIndex: 1,
    explanation: '讓它自己滾出界外，就免費算打者一顆好球，而且打者上不了壘！只有當球停在界內不會動，或往界內彎進去時才要趕快抓起來傳一壘。'
  },
  {
    id: 'C-35', position: 'C', title: '二壘有人捕手要蹲得比平常高一點嗎？',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '二壘有跑者可能偷看暗號' }, concept: '有跑者時膝蓋夾緊比暗號，以免暗號被二壘跑者偷看',
    question: '二壘有跑者時，捕手在比投球暗號要特別注意什麼？',
    options: [
      '把手指張開舉高給大家看',
      '雙腿護膝夾緊一點，在胯下比暗號，避免二壘跑者偷看到暗號後比手勢告訴打者',
      '直接用喊的告訴投手',
      '不比暗號直接隨便接'
    ],
    correctIndex: 1,
    explanation: '二壘跑者站在捕手正對面，如果雙腳張太開，二壘跑者就能看到捕手的手指！雙膝夾緊保護暗號，是每個小捕手都可以學會的小細節！'
  },
  {
    id: 'C-36', position: 'C', title: '外野手準備傳球進來但力量不夠（球落地彈跳）',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'throw', from: 'LF', to: 'HP', label: '左外野手傳回一彈跳球' }, concept: '面對彈跳進來的回傳球，捕手也要像內野手一樣迎前或用身體擋住',
    question: '外野手長傳回本壘，球在草皮與紅土交界處彈跳了一下向你飛過來，跑者正衝向本壘。這時候捕手接球要注意什麼？',
    options: [
      '怕痛往旁邊閃開',
      '雙膝微蹲用身體正對著來球，穩穩接住彈跳球（就算沒接進手套也用護胸擋住），再轉身觸殺跑者',
      '閉著眼睛伸單手',
      '跑去一壘'
    ],
    correctIndex: 1,
    explanation: '接外野傳來的一彈跳球時，萬一漏掉跑者就穩穩得分了！捕手有護具保護，只要蹲低身體正面對著球接，即使彈得不好也能擋下來觸殺！'
  },
  {
    id: 'C-37', position: 'C', title: '一壘有人時對方跑者盜二壘，但投手已經投出超偏暴投',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '跑者盜壘同時投手投出暴投' }, concept: '先穩穩接住或擋住球，再決定要不要傳',
    question: '一壘跑者盜二壘，同時投手投了一顆提前落地的球，你全力用身體擋在面前，但球彈了兩步出去。這時跑者已經快到二壘了，應該？',
    options: [
      '撿起來直接往二壘盲目亂丟',
      '看清楚跑者已經確定安全上二壘了，就把球穩穩拿著傳給投手，不要硬丟以免暴傳送跑者上三壘！',
      '把球丟進中外野',
      '留在原地生氣'
    ],
    correctIndex: 1,
    explanation: '守備有個超重要的觀念：「抓不到的出局數不要硬傳！」跑者都快踩到二壘了再亂傳，只會不小心把球丟到中外野讓跑者多跑上三壘！'
  },
  {
    id: 'C-38', position: 'C', title: '三壘有跑者，投手投球前捕手要一直注意看嗎？',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '5局下・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '三壘跑者離壘很大' }, concept: '若發現三壘跑者大膽盜本壘，大喊提醒投手',
    question: '三壘跑者突然在投手準備抬腳前就往本壘跑（盜本壘），而投手正盯著本壘準備投球。捕手看見後應該？',
    options: [
      '等投手投完再看',
      '立刻站起來大喊「跑了！快投！」（或退板抓他），站在本壘前等球觸殺三壘跑者',
      '跑去三壘壘包',
      '躲在主審後面'
    ],
    correctIndex: 1,
    explanation: '三壘跑者盜本壘時，投手若已經啟動抬腳只要把球直接投進捕手手套（不要投到好球帶正中央被打者打，稍微偏高偏外角讓捕手好接），捕手就能輕鬆觸殺！'
  },
  {
    id: 'C-39', position: 'C', title: '和一壘手一樣，捕手在場上也要幫忙看內野補位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '三壘側短打，三壘手去接球' }, concept: '看清楚二壘或一壘誰有進來補位再喊',
    question: '一壘有人短打，一壘手去追球了，你準備喊「傳一壘！」，結果用眼角餘光發現「二壘手忘記跑去一壘補位」，這時一壘是空的！你應該？',
    options: [
      '不管他照喊傳一壘',
      '大聲喊「二壘去一壘！」叫二壘手快跑過去，同時喊「不要傳！」或改看二壘有無機會',
      '自己跑去一壘',
      '閉嘴不說話'
    ],
    correctIndex: 1,
    explanation: '捕手就是場上的眼睛！看到壘包空著沒人補位，立刻大聲提醒隊友去補位，能救回一次大暴傳！'
  },
  {
    id: 'C-40', position: 'C', title: '接殺內野高飛球後，忘記有沒有「內野高飛必死球」',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'SS', label: '一二壘有人無人出局，游擊高飛球' }, concept: '內野高飛球（Infield Fly）就算沒接到打者也出局',
    question: '無人出局、一二壘有人，打者打出游擊上空的高飛球，裁判大喊「Infield Fly（內野高飛必死球）！」。就算游擊手沒接到掉在地上，打者會怎樣？',
    options: [
      '打者安全上一壘',
      '打者依然自動出局！但是一二壘跑者可以自己選擇要不要跑（要抓跑者必須觸殺）',
      '全部人都出局',
      '重新打一次'
    ],
    correctIndex: 1,
    explanation: '這是防止守備員故意漏接抓雙殺的規則！只要無人或一人出局、一二壘有人或滿壘時打出內野高飛球，裁判宣告後打者就直接出局，但球如果沒接殺，跑者要跑的話守備員需要「觸殺」喔！'
  },
  {
    id: 'C-41', position: 'C', title: '兩人出局跑者進攻本壘前，打者正好站在旁邊',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '3局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打回傳本壘' }, concept: '請打者或裁判讓開，不要被下一棒打者干擾',
    question: '二壘跑者衝本壘，剛打完的打者還沒跑遠，下一棒打者也已經拿著球棒站在預備區附近！這時你大喊「跑者！讓開！」是為了什麼？',
    options: [
      '為了嚇對手',
      '讓剛打完球留在場邊的人知道球要傳進本壘了，免得誤撞在一起或擋住你的接球視線',
      '為了讓二壘跑者停下來',
      '純粹好玩'
    ],
    correctIndex: 1,
    explanation: '在場上喊聲溝通可以避免撞傷，萬一剛打完球的打者沒有馬上離開本壘附近擋到捕手接球，裁判也會看到！'
  },
  {
    id: 'C-42', position: 'C', title: '護具沒扣好在比賽中鬆開',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: 'C', to: 'HP', label: '捕手護胸扣環鬆脫' }, concept: '死球狀態可以請主審喊暫停扣好護具',
    question: '比賽進行到一半死球時，你發現自己的護膝或護胸扣環鬆掉了，跑起來會卡卡的。這時候應該？',
    options: [
      '忍著不扣繼續比賽，反正跑不快沒關係',
      '在投手還沒踏板時，舉手向主審請求暫停（Time），請隊友或自己快速扣好再繼續！',
      '直接把護膝脫掉丟在地上',
      '走到休息區不管比賽'
    ],
    correctIndex: 1,
    explanation: '死球時跟裁判禮貌舉手喊暫停整理裝備，是完全允許而且保護自己安全的正確做法！不要因為不好意思而帶著鬆掉的護具接球喔！'
  },
  {
    id: 'C-43', position: 'C', title: '投手投出四壞球保送，跑者走去一壘時',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '保送打者上壘' }, concept: '保送一樣是活球！要看住二壘或三壘跑者',
    question: '二壘有跑者，投手投出第 4 個壞球保送打者。在打者慢慢走上一壘的時候，捕手可不可以放空發呆？',
    options: [
      '可以，因為保送大家都不會動',
      '不可以！保送時比賽沒有暫停（是活球），如果二壘跑者發現沒人看管，可能會趁機偷跑去三壘，所以要快傳給投手並盯緊跑者',
      '可以先把護具脫掉休息',
      '可以把球丟給裁判'
    ],
    correctIndex: 1,
    explanation: '很多國小比賽會被對手利用「保送時以為暫停了」的空檔偷偷多跑一個壘包！保送是活球，捕手要立刻把球傳回投手並看著跑者！'
  },
  {
    id: 'C-44', position: 'C', title: '一壘有人盜二壘，游擊手還是二壘手去接球？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '準備傳二壘抓盜壘' }, concept: '投球前就要跟二壘手和游擊手約定好誰補二壘',
    question: '一壘有人時，捕手在傳二壘抓盜壘前，怎麼確定這球是游擊手還是二壘手會去二壘壘包接球？',
    options: [
      '不用約定，丟過去看誰跑比較快',
      '其實捕手永遠是把球「準準傳向二壘壘包正上方（靠近一壘側一點點）」，並由二、游事前約定好誰補位',
      '丟去左外野',
      '看打者是誰決定'
    ],
    correctIndex: 1,
    explanation: '捕手不需要管誰來補位，只要把球穩穩傳向「二壘壘包正中央偏一點點的位置」，二壘手和游擊手其中一人一定會在那裡等你傳球！'
  },
  {
    id: 'C-45', position: 'C', title: '打者揮出本壘後方擦棒球直接進捕手手套',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩好球後擦棒球（Foul Tip）直接接進手套' }, concept: '擦棒球沒有落地直接被捕手接進手套，兩好球時算三振出局！',
    question: '球數兩好球時，打者輕輕擦到球（Foul tip）直接飛進捕手手套裡沒有掉在地上。裁判判什麼？',
    options: [
      '界外球不算數',
      '直接三振出局！（這時如果是活球，跑者還可以盜壘）',
      '壞球一顆',
      '保送上壘'
    ],
    correctIndex: 1,
    explanation: '擦棒球如果沒有落地、直接被捕手穩穩接進手套，在兩好球時就等於直接三振出局（Foul Tip）！要注意如果不到兩好球，就是記好球一顆且一樣是活球喔！'
  },
  {
    id: 'C-46', position: 'C', title: '一壘手接球漏掉往休息區滾，捕手來不及撿',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'SS', to: '1B', label: '傳一壘暴傳滾向後方' }, concept: '捕手補位一壘後方能縮短撿球時間',
    question: '為什麼教練一直要求「沒人在壘時，捕手一定要跑去一壘後面補位」？',
    options: [
      '因為捕手需要減肥多跑步',
      '如果內野手傳一壘失誤漏掉，有捕手和右外野手在後面擋住，打者頂多只能上一壘，不會跑成二壘或三壘！',
      '因為一壘手喜歡跟捕手聊天',
      '為了幫一壘手拿水壺'
    ],
    correctIndex: 1,
    explanation: '這就是團隊合作的力量！如果少跑這幾步，一顆小暴傳就會讓打者直接跑上二壘甚至三壘；有補位就能把失誤傷害降到最低！'
  },
  {
    id: 'C-47', position: 'C', title: '比賽進入最後一局守備領先 1 分',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局下・領先 1 分',
    ball: { type: 'none', from: 'C', to: 'P', label: '最後一局兩人出局二壘有人' }, concept: '注意外野手站深一點防長打，內野守好',
    question: '六局下領先 1 分、兩人出局二壘有人。捕手看到外野手站得太淺了，萬一被打過頭就是追平甚至再見安打！這時可以做什麼？',
    options: [
      '不管他們',
      '舉手示意並大喊請外野手「退後一點！（Back!）」，防止對方打出越過外野手頭頂的長打',
      '叫外野手站到紅土上',
      '自己跑去外野站'
    ],
    correctIndex: 1,
    explanation: '捕手有指揮全場守備位置的權力（配合教練指示）！兩人出局領先 1 分時，外野退後一點不要被打出長打過頭是最重要的！'
  },
  {
    id: 'C-48', position: 'C', title: '三壘有跑者，投手投出好球打者沒打，球接進手套',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '接球後檢查三壘跑者' }, concept: '接球後習慣性看一眼三壘跑者再回傳投手',
    question: '三壘有跑者時，捕手每次穩穩接住投手的投球後，在回傳給投手前習慣做哪個小動作？',
    options: [
      '先轉頭對著觀眾席笑',
      '快速看一眼三壘跑者是不是已經停在壘包附近了，再把球傳回給投手',
      '在地上畫畫',
      '把球放進護胸裡面'
    ],
    correctIndex: 1,
    explanation: '養成「接球 → 看跑者 → 回傳投手」的好習慣！萬一三壘跑者離壘太遠想嚇人或偷跑，捕手立刻眼神一瞪就能把他嚇回三壘！'
  },
  {
    id: 'C-49', position: 'C', title: '一二壘有人，打者打出一壘側高彈跳球',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘手接球，投手或二壘手補位一壘' }, concept: '捕手注意本壘板，防止二壘跑者連繞兩壘衝本壘',
    question: '一二壘有人，一壘手接到滾地球要處理，捕手這時候能不能像「沒人在壘」一樣衝去一壘後面補位？',
    options: [
      '要衝去一壘後面',
      '不行！因為二壘有跑者，如果抓完一壘或傳歪，二壘跑者可能會直接衝回本壘，所以捕手要留在本壘守護！',
      '要跑去二壘',
      '要跑去中外野'
    ],
    correctIndex: 1,
    explanation: '很棒的判斷！只有「壘上沒人」或「只有一壘有人且抓不到後面」時才去一壘後方補位；只要二、三壘有跑者可能回本壘得分，捕手就必須留在「本壘板」守護家門！'
  },
  {
    id: 'C-50', position: 'C', title: '捕手對球隊最重要的心理特質',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後檢討',
    ball: { type: 'none', from: 'C', to: 'P', label: '全場指揮與鼓勵' }, concept: '勇敢、樂觀、多鼓勵隊友的小隊長精神',
    question: '在國小社區棒球隊裡，教練挑選「捕手」最看重的特質是什麼？',
    options: [
      '只要力氣最大會罵隊友就好',
      '不怕球、願意保護投手、大聲喊聲指揮隊友，而且隊友失誤時會幫忙鼓勵！',
      '跑得最慢的人去當捕手',
      '都不說話安靜的人'
    ],
    correctIndex: 1,
    explanation: '捕手是球場上唯一面對全體 8 個隊友的人！當一個勇敢擋球、大聲提醒大家站位、在投手緊張時走上去拍拍他肩膀的好捕手，全隊都會因為你而變強！'
  }
);
