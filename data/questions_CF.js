QUESTIONS.push(
  {
    id: 'CF-1', position: 'CF', title: '中外野手是「外野小隊長（指揮官）」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '左中外野或右中外野之間的飛球' }, concept: '中外野手擁有外野最高喊聲優先權',
    question: '打者打出中外野和左外野之間的高飛球，你和左外野手同時衝過去都接得到！這時候誰有優先接球權？',
    options: [
      '誰年紀大誰接',
      '「中外野手」是外野指揮官，只要判斷接得到就大聲喊「My ball! My ball!」，左外野手要禮讓並退到後面補位！',
      '誰穿的鞋子比較帥誰接',
      '兩個人一起伸手接'
    ],
    correctIndex: 1,
    explanation: '中外野手站在球場正中間、跑動範圍最大且面向內野視野最平均！只要中外野手大喊「My ball!」，左右外野手都會禮讓並跑到他身後補位喔！'
  },
  {
    id: 'CF-2', position: 'CF', title: '內野傳二壘或牽制二壘時的補位',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'C', to: '2B', label: '一壘跑者盜二壘，捕手長傳二壘' }, concept: '中外野手必補位二壘後方防暴傳',
    question: '一壘有跑者突然起跑盜二壘，捕手站起來準備長傳二壘！身為中外野手的你這時候應該立刻做什麼？',
    options: [
      '留在原地看熱鬧',
      '立刻全力往「二壘後方直線」衝刺補位！萬一捕手傳偏或內野手漏接，才不會讓球滾到外野送跑者上三壘！',
      '跑去一壘後面',
      '往全壘打牆退後'
    ],
    correctIndex: 1,
    explanation: '「二壘後方補位」是中外野手每球都要有的反射動作！只要球傳向二壘（盜壘、牽制、雙殺），中外野手一定要衝上去當二壘的最後一道防線！'
  },
  {
    id: 'CF-3', position: 'CF', title: '二壘有人接殺深遠飛球的腳步調整（Behind the ball）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野深遠飛球，二壘跑者準備 Tag up 衝三壘' }, concept: '先繞到球後方，改成「往前迎球接殺」順勢墊步長傳三壘',
    question: '一人出局二壘有人，打者打出中外野高飛球，二壘跑者踩在二壘準備接殺後起跑搶三壘！中外野手接球時用哪種腳步最好？',
    options: [
      '一邊倒退走一邊勉強伸手接球',
      '先快退一兩步繞到球落點後方，改成「面向內野往前迎球接殺」，接球瞬間順勢墊步把球長傳三壘！',
      '接完球站在原地 3 秒鐘再丟',
      '直接傳給一壘手'
    ],
    correctIndex: 1,
    explanation: '先繞到球後方「往前迎球接球」，身體的衝刺力量已經朝向三壘了，接球後立刻 Crow hop 墊步傳出強勁長傳球，就能給三壘跑者很大的壓力甚至直接阻殺！'
  },
  {
    id: 'CF-4', position: 'CF', title: '逆光（太陽球）完全看不到球時的求援動作',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '飛進強烈陽光中的高飛球' }, concept: '失去球的視線時立刻大喊「看不到了！（Lost it!）」請左右外野手救球',
    question: '高飛球飛進正前方超刺眼的太陽裡，你完全看不到球在哪裡了！這時候千萬不能硬撐，應該？',
    options: [
      '假裝看得到繼續站在原地',
      '立刻大聲喊「看不到了！（Lost it!）」並舉手護頭，讓角度不同看得到球的左外野手或右外野手衝過來接球！',
      '閉上眼睛蹲下',
      '往反方向跑'
    ],
    correctIndex: 1,
    explanation: '太陽角度不同，左右外野手常常看得到那顆球！立刻喊「看不到了！」讓隊友來救球，同時保護好自己的頭部安全，才是最聰明的團隊做法！'
  },
  {
    id: 'CF-5', position: 'CF', title: '兩人出局滿壘的深遠飛球',
    outs: 2, bases: { first: true, second: true, third: true }, inningContext: '6局下・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '兩出局滿壘，中外野深遠高飛球' }, concept: '兩出局時專注接殺，不需管跑者',
    question: '六局下領先 2 分、兩人出局滿壘，打者打出中外野全壘打牆前的深遠高飛球！你全力追這顆球時，心中唯一要專注的是？',
    options: [
      '一邊跑一邊算三壘跑者跑回本壘了沒',
      '不用管任何跑者，全心全意轉身（Drop step）跑向落點、注意牆壁距離，把球穩穩接進手套結束比賽！',
      '想著接殺後要傳本壘還是三壘',
      '等球打到牆壁再撿'
    ],
    correctIndex: 1,
    explanation: '兩人出局只要把球接進手套就贏了！完全不需要擔心跑者，專注把眼睛盯住球、雙手穩穩接進手套，享受勝利吧！'
  },
  {
    id: 'CF-6', position: 'CF', title: '二壘與游擊手後方的小高飛球（中線淺飛球）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: '2B', label: '二壘後方草皮淺飛球' }, concept: '中外野手正面衝過來視野最好，喊聲「My ball!」請內野手閃開',
    question: '打者打出二壘壘包正後方外野草皮上的小高飛球，游擊手和二壘手都背對著你往後退，而你從中外野正面全力衝過來接得到！你應該？',
    options: [
      '安靜看內野手往後退著接',
      '大聲連續喊「My ball! My ball!」，請二壘手跟游擊手讓開，由正面衝過來的你穩穩接殺！',
      '停在草皮上幫他們加油',
      '自己往後退'
    ],
    correctIndex: 1,
    explanation: '內野手背對球往後退很難判斷落點，又很容易兩個人撞在一起！中外野手正面衝過來看得最清楚，大喊「My ball!」接下來就對了！'
  },
  {
    id: 'CF-7', position: 'CF', title: '一壘有人、無人出局，中外野安打的傳球目標',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野一壘安打，一壘跑者衝三壘' }, concept: '用力低平球傳向「三壘方向轉傳線」阻止一壘跑者上三壘',
    question: '無人出局一壘有人，打者打出中外野安打落地，一壘跑者繞過二壘衝向三壘。中外野手撿起球後應該傳向哪裡？',
    options: [
      '傳向一壘',
      '迅速墊步用低平球傳向「三壘方向（對準三壘或游擊轉傳手）」，阻止跑者上三壘！',
      '高拋給投手',
      '傳向二壘'
    ],
    correctIndex: 1,
    explanation: '一壘有人被打出外野安打時，傳球的第一目標就是「三壘」！就算跑者先上三壘了，低平的球也能讓內野手攔截防止打者趁機跑上二壘！'
  },
  {
    id: 'CF-8', position: 'CF', title: '左外野手或右外野手去追「牆邊長打」時，中外野手要去哪裡？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深遠二壘安打，左外野手去追球' }, concept: '中外野手要立刻往左外野（或右外野）方向跑過去擔任「後方補位／牆壁提醒」',
    question: '打者打出左外野深遠長打，球一直飛向左外野全壘打牆邊，左外野手全速追過去了！這時候中外野手應該站著看還是移動？',
    options: [
      '留在中外野休息',
      '立刻往左外野手身後方向跑去補位！一邊可以大聲提醒左外野手「還有幾步到牆壁！」，一邊在球從牆壁反彈或漏接時幫忙撿球！',
      '跑去一壘',
      '跑去本壘'
    ],
    correctIndex: 1,
    explanation: '外野三人組永遠是「一人接球、一人補位」！當左外野或右外野手去追深遠飛球時，中外野手就是最好的補位幫手兼安全雷達！'
  },
  {
    id: 'CF-9', position: 'CF', title: '二壘有人一人出局，中外野淺安打回傳本壘',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野淺安打，二壘跑者衝本壘' }, concept: '快速迎球墊步，對準站出來的「一壘手（或三壘手）Cut-off 線」用力一彈跳回傳本壘',
    question: '領先 1 分、一人出局二壘有人，打者打出中外野前面一點的安打，二壘跑者全力衝向本壘！你迎前撿起球時，要對準誰傳回本壘？',
    options: [
      '傳給二壘手',
      '對準站在內野轉傳線上的「Cut-off 隊友（通常是一壘手）胸口／頭頂線」，用力傳出低平一彈跳球直傳本壘！',
      '高高拋向本壘',
      '傳給三壘手'
    ],
    correctIndex: 1,
    explanation: '對準站在本壘與你之間的轉傳手（一壘手）直線傳回去，球速快又不會偏，如果來得及捕手就會接球觸殺，來不及捕手會喊 Cut 抓打者！'
  },
  {
    id: 'CF-10', position: 'CF', title: '球打到「中外野全壘打牆」反彈時怎麼接（讀牆反彈）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '打到中外野牆上反彈的長打' }, concept: '如果確定飛過頭打牆，不要跳起來撞牆，停在牆前幾步看準反彈路線接球再快速轉傳',
    question: '打者打出一記肯定會撞上中外野牆壁的超強平飛球！你追過去的時候眼看一定接不到，怎麼撿「牆壁反彈球」最快？',
    options: [
      '閉眼撞上牆壁看球會不會自己掉進手套',
      '停在牆前約 3~4 步看清楚球打到牆壁反彈出來的角度，接進手套後立刻轉身對準出來轉傳的游擊手或二壘手傳回去！',
      '等球滾回內野再撿',
      '坐在草地上'
    ],
    correctIndex: 1,
    explanation: '硬撞牆壁不但接不到還容易受傷，球反彈後還會滾得更遠！提早煞車預測反彈角度，接住馬上轉傳給內野手，常能把三壘安打守成二壘安打喔！'
  },
  {
    id: 'CF-11', position: 'CF', title: '沒有人在壘的中外野滾地球，用什麼動作接最保險？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'CF', label: '穿越二壘的中外野一壘安打' }, concept: '單膝跪地擋球（Single-knee block），絕不讓球從胯下漏到牆邊',
    question: '壘上沒有人，打者打出穿越中線滾到中外野的滾地球。你跑過去接這顆已經確定是一壘安打的球時，最穩的接法是？',
    options: [
      '單手邊跑邊撈',
      '跑到球前面後，「單膝跪地擋住後方空隙」雙手接進手套，絕不讓球漏到後面變成二壘或三壘安打！',
      '用腳去擋球',
      '側身隨便揮一下'
    ],
    correctIndex: 1,
    explanation: '中外野草皮後面空間超大，一旦漏過去就是三壘安打甚至場內全壘打！壘上沒人時穩穩單膝跪地擋在面前，安全第一！'
  },
  {
    id: 'CF-12', position: 'CF', title: '中外野手在「一壘有人、打者打出二壘滾地球（4-6-3 雙殺）」時的補位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '一壘有人，二壘滾地球啟動雙殺' }, concept: '每當內野啟動雙殺傳二壘時，中外野手要往前衝刺補位二壘後方',
    question: '一壘有人，打者打出二壘滾地球，二壘手傳向二壘給游擊手抓雙殺！這時候在外野的中外野手應該做什麼？',
    options: [
      '站著為隊友拍手',
      '往前全力衝向二壘後方草皮！萬一二壘手傳偏或游擊手沒接穩，就能立刻在後面擋下來不讓跑者多跑上三壘！',
      '往左外野走',
      '往本壘看'
    ],
    correctIndex: 1,
    explanation: '雙殺球有時候會因為跑者滑壘而傳偏！只要中外野手有往前補位二壘後方，就算漏了一樣能守住不讓跑者衝向三壘或本壘！'
  },
  {
    id: 'CF-13', position: 'CF', title: '中外野深遠飛球接殺後，發現「二壘跑者沒踩壘就跑三壘（提早偷跑）」',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野高飛球接殺，內野大喊傳二壘' }, concept: '聽到隊友大喊「傳二壘！他偷跑了！」就立刻把球傳給二壘踩壘抓他出局',
    question: '一人出局二壘有人，你接殺一顆中外野飛球後，突然聽到內野手大喊「二壘！二壘！他提早跑了！」（代表跑者沒等球進手套就偷跑）。你應該？',
    options: [
      '慢慢傳回一壘',
      '立刻把球傳回「二壘壘包」給游擊手或二壘手踩二壘做促請裁決，抓這個偷跑的跑者出局完成雙殺！',
      '把球丟給投手',
      '不理他們'
    ],
    correctIndex: 1,
    explanation: '飛球接殺後「哪個跑者提早跑，就把球傳回他原本的壘包踩一下」！聽到內野隊友喊「二壘！」，快速傳向二壘就抓到雙殺啦！'
  },
  {
    id: 'CF-14', position: 'CF', title: '中外野手對左右兩側長打（Left-center / Right-center gap）的轉傳點',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '左中外野或右中外野深遠長打' }, concept: '球在左中外野找「游擊手」、球在右中外野找「二壘手」轉傳',
    question: '打者打出一記飛到「右中外野牆邊」的深遠二壘安打！中外野手追到球撿起來後，應該傳給哪一位出來接應的內野手（Relay man）？',
    options: [
      '二壘手（因為右半邊由二壘手出來轉傳，游擊手守二壘）',
      '一壘手',
      '三壘手',
      '捕手'
    ],
    correctIndex: 0,
    explanation: '記住超清楚的外野分工：「球偏右半邊找二壘手、球偏左半邊找游擊手」！抬頭一看就能看到舉高雙手的二壘手在等你傳球！'
  },
  {
    id: 'CF-15', position: 'CF', title: '站位隨著打者「左打／右打」微調（Shift）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'none', from: 'CF', to: 'CF', label: '中外野手左右微調站位' }, concept: '強打右打者通常稍微往左外野移 2 步，強打左打者往右外野移 2 步',
    question: '面對一位拉打力量很強的「右打者」時，中外野手如果不靠教練喊聲，自己可以怎麼微調站位？',
    options: [
      '站到一壘後面',
      '往「左外野方向」移動 2~3 步（同時稍微退深一點點），守住右打者最強的左中外野方向！',
      '站到右外野邊線',
      '往前走到二壘壘包正後方'
    ],
    correctIndex: 1,
    explanation: '右打者最常把球打向中左外野，左打者最常打向中右外野！自己懂得微調這兩三步，就能多接殺好幾顆安打！'
  },
  {
    id: 'CF-16', position: 'CF', title: '左打者與右打者打出「中外野正上方高飛球」的旋轉',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野正上方深遠飛球' }, concept: '看清楚球飛行軌跡用小碎步調整，不要太早站死在原地',
    question: '打者打出一顆飛到中外野正上方的高飛球，球在空中飛得好高好久！在等球掉下來的時候，怎麼站才不會在最後一秒接不到？',
    options: [
      '早早站在原地雙腳併攏不動',
      '一直用小碎步微調保持身體在球的正後方，讓自己能「往前迎一小步」接進手套！',
      '蹲在地上等',
      '把眼睛閉起來數 3 秒'
    ],
    correctIndex: 1,
    explanation: '高飛球在最後落下來時常常會被風吹偏一兩步！維持小碎步在球後方一點點，最後往前跨一小步接球最穩！'
  },
  {
    id: 'CF-17', position: 'CF', title: '和「左外野手」相撞的預防（如果兩人都沒喊聲）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '左中外野飛球' }, concept: '中外野手一看到球在兩人間且自己追得到，要立刻大喊「My ball! My ball!」',
    question: '中外野手跟左外野手同時往左中外野飛球全速衝過去，兩個人都只看著天上的球。這時候怎麼避免可怕的碰撞？',
    options: [
      '兩個人都不說話看誰先撞到誰',
      '中外野手只要確定追得到，就立刻大聲連續喊「My ball! My ball!」，左外野手就會煞車繞到你身後補位！',
      '兩個人一起跳起來踢球',
      '把球讓掉不接'
    ],
    correctIndex: 1,
    explanation: '外野手碰撞是非常危險的！喊聲就是最高安全守則 — 只要嘴巴大聲喊出來，大家就知道誰要接、誰要讓開！'
  },
  {
    id: 'CF-18', position: 'CF', title: '兩人出局沒人在壘，中外野安打後打者想偷上二壘',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'CF', label: '穿越中線的中外野安打，打者繞過一壘衝二壘' }, concept: '快速低平球傳向二壘壘包（游擊手或二壘手），抓下第 3 個出局數',
    question: '兩人出局沒人在壘，打者打穿中線形成中外野一壘安打。你衝上來撿球的時候，看到打者繞過一壘一直往二壘衝！這時你要？',
    options: [
      '傳向一壘',
      '立刻墊步把球低平直傳「二壘壘包」，與進駐二壘的內野手配合觸殺他結束這局！',
      '傳向三壘',
      '高拋給投手'
    ],
    correctIndex: 1,
    explanation: '打者太貪心挑戰中外野手的手臂！只要把球穩穩低平傳進二壘，就能把打者觸殺在二壘前結束這半局！'
  },
  {
    id: 'CF-19', position: 'CF', title: '二壘有人，捕手傳二壘抓跑者但「二壘手/游擊手沒接到」',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '2B', label: '牽制二壘漏球滾向中外野' }, concept: '中外野手早就在二壘後方直線補位，撿起來立刻看「三壘」抓跑者！',
    question: '投手牽制二壘（或捕手傳二壘）不小心傳偏漏到中外野草皮了，二壘跑者立刻爬起來往三壘狂奔！因為你早就有在二壘後方補位，你撿起球後第一眼要看誰？',
    options: [
      '看一壘手',
      '立刻抬頭看「三壘壘包上的三壘手」！若來得及就把球用力低平傳向三壘抓跑者！',
      '傳給投手丘',
      '看計分板'
    ],
    correctIndex: 1,
    explanation: '補位撿到球後，跑者一定正在往「三壘」跑！所以你撿起來的同時眼睛就要找三壘手，馬上傳過去常常能直接抓下出局數！'
  },
  {
    id: 'CF-20', position: 'CF', title: '三壘有人一人出局，面對「中外野高飛犧牲打」的全力阻殺',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '六局下平手三壘有人，中外野中距離高飛球' }, concept: '往前迎球接殺同時全力墊步，對準本壘轉傳手（一壘手）一彈跳直傳本壘',
    question: '六局下平手（這分進來就輸了）、一人出局三壘有人，打者打出中外野中距離高飛球。你接殺後一定要全力傳向哪裡？',
    options: [
      '傳給二壘手',
      '迎球接殺後全力墊步，對準本壘方向（經一壘手轉傳線）傳出一彈跳直球阻殺三壘跑者！',
      '傳給三壘手',
      '把球抱在懷裡'
    ],
    correctIndex: 1,
    explanation: '平手六局下這分就是再見分，絕對不能不傳！迎球接殺並用全身力量墊步傳向本壘，就算平常距離很遠，這球一定要全力拚拚看！'
  },
  {
    id: 'CF-21', position: 'CF', title: '如果對手打成「中外野超淺小飛球（在二壘手跟中外野手中間）」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中線草皮交界小飛球' }, concept: '全力往前衝大喊「My ball!」，真的接不到才喊內野手或準備接彈跳',
    question: '打者打出一記飛過二壘手頭頂、往中外野草皮掉下來的小飛球！這時候中外野手應該？',
    options: [
      '站著看它掉在草皮上',
      '全力往前衝刺去接殺！如果真的快落地接不到（先喊聲不冒險漏到牆邊），就穩穩在它落地彈起來時接好！',
      '轉身往後跑',
      '叫左外野手來接'
    ],
    correctIndex: 1,
    explanation: '只要能衝上前在落地前接殺就變出局數；如果真的差一點點，記得別亂飛撲漏到身後，穩穩把球擋住讓它停在一壘安打！'
  },
  {
    id: 'CF-22', position: 'CF', title: '在「沒有人打球時」中外野手怎麼保持專注？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '比賽習慣',
    ball: { type: 'none', from: 'CF', to: 'CF', label: '每一球投出前的心理準備' }, concept: '每一球都在心裡先想「如果打過來我要傳哪裡」',
    question: '中外野有時候好幾局都沒有球飛過來，小朋友站在外野很容易無聊發呆！怎麼讓自己隨時保持像超人一樣的反應？',
    options: [
      '坐在草地上玩小草',
      '在投手投球前，心裡先默念一遍「現在幾出局、誰在壘上、如果球打過來我要傳哪裡！」並大聲幫投手加油！',
      '跟觀眾席揮手聊天',
      '轉身看後面的圍牆'
    ],
    correctIndex: 1,
    explanation: '心裡先演練一遍「打過來要傳哪裡」，球真的打過來時身體就會像閃電一樣馬上動起來，完全不會呆住喔！'
  },
  {
    id: 'CF-23', position: 'CF', title: '一三壘有人、無人出局，中外野手接殺「淺高飛球」',
    outs: 0, bases: { first: true, second: false, third: true }, inningContext: '3局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野淺飛球，三壘跑者沒敢跑' }, concept: '快傳向內野「三壘或本壘方向」壓制三壘跑者，同時看住一壘跑者別上二壘',
    question: '無人出局一三壘有人，你往前衝接殺一記中外野淺飛球，三壘跑者不敢跑本壘。接殺後應該把球傳給誰最快？',
    options: [
      '把球慢慢拿回二壘',
      '迅速把球低平傳向本壘轉傳手或三壘（防三壘跑者偷跑），同時內野手也會注意一壘跑者有沒有偷跑二壘！',
      '丟向右外野',
      '放在手套裡不動'
    ],
    correctIndex: 1,
    explanation: '接殺後趕快把球穩穩送回內野「本壘/三壘線」或中線，就能同時控制三壘和一壘兩個跑者，不給對方任何偷跑機會！'
  },
  {
    id: 'CF-24', position: 'CF', title: '一壘有人盜二壘，但打者把球打成「中外野高飛球」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '跑者盜二壘同時打成中外野飛球' }, concept: '接殺後看到一壘跑者已經跑過二壘，立刻快傳一壘抓雙殺！',
    question: '一壘跑者起跑盜二壘，打者剛好打成中外野高飛球被你穩穩接殺！這時候你看到原本的一壘跑者已經快跑到三壘去了，回一壘來不及了！應該立刻傳向？',
    options: [
      '傳向二壘',
      '立刻用力把球傳向「一壘」給一壘手踩壘，完成超漂亮的雙殺！',
      '傳向三壘',
      '傳給捕手'
    ],
    correctIndex: 1,
    explanation: '因為這跑者是從「一壘」出發的，飛球被接殺後他必須「一路跑回一壘」才行！傳向一壘就能輕鬆把他抓下來完成雙殺！'
  },
  {
    id: 'CF-25', position: 'CF', title: '面對「打擊力量很小」的打者（站位深度）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: 'CF', to: 'CF', label: '面對小個子打者往前站幾步' }, concept: '往前站淺一點，把掉在內外野交界的德州安打接殺掉',
    question: '對方輪到隊上最小隻、揮棒力量比較輕的打者。這時候中外野手站在平常很深的地方好，還是往前站幾步好？',
    options: [
      '退到全壘打牆邊',
      '往前站淺幾步（No doubles 相反，站淺防德州安打），只要不要離內野太近，就能接殺掉好多顆小飛球！',
      '站到投手丘後面',
      '站到左外野去'
    ],
    correctIndex: 1,
    explanation: '聰明調整站位！面對力量較小的打者，中外野手往前移動幾步，那些原本會掉在二游身後的德州安打就通通被你接殺了！'
  },
  {
    id: 'CF-26', position: 'CF', title: '「右外野手追界外球」或「左外野手追牆邊球」時的喊聲提醒',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野手全力往牆邊追深遠飛球' }, concept: '大喊提醒隊友距離全壘打牆還有幾步，保護隊友安全',
    question: '右外野手眼睛盯著天上全力往牆邊衝過去追飛球，完全沒看到牆壁已經快到了！這時趕過去補位的中外野手可以大喊什麼保護他？',
    options: [
      '「快到了！還有兩步到牆！」或「小心牆壁！」大聲提醒他距離！',
      '「跑快一點不要看路！」',
      '安靜不要出聲',
      '「等一下要吃什麼！」'
    ],
    correctIndex: 0,
    explanation: '外野手之間互相提醒牆壁距離是最暖心的保護！聽到「還有兩步到牆！」，追球的人就知道要小心伸手扶牆了！'
  },
  {
    id: 'CF-27', position: 'CF', title: '兩人出局沒人在壘，對手打出一壘安打穿過二壘手',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'CF', label: '中外野滾地安打' }, concept: '迎前擋穩球後，快傳二壘給游擊或二壘手壓制打者不跑二壘',
    question: '兩人出局沒人在壘，打者打出穿過中線的中外野滾地一壘安打。你穩穩擋住球撿起來後，打者停在一壘不敢跑。這時球要傳給誰？',
    options: [
      '把球傳向站在「二壘壘包」的游擊手或二壘手，快速送回內野給投手',
      '直接用力丟給捕手',
      '自己拿著球跑去一壘',
      '傳向三壘'
    ],
    correctIndex: 0,
    explanation: '把球傳給守好二壘的內野手最安全、距離最近，也不會因為長傳太遠發生暴傳送打者上二壘！'
  },
  {
    id: 'CF-28', position: 'CF', title: '如果內野手都說「二壘有人不牽制」，但捕手突然傳二壘抓回壘慢的跑者',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局下・領先 1 分',
    ball: { type: 'throw', from: 'C', to: '2B', label: '捕手抓離壘過遠的二壘跑者' }, concept: '只要看到捕手接球站起來瞄二壘，中外野手馬上就要往前衝補位',
    question: '二壘有人，捕手接球後突然站起來盯著二壘想要傳過去抓離壘太遠的跑者！就算沒有事前講好，中外野手看到這個動作應該？',
    options: [
      '等捕手傳出去才開始跑',
      '在看到捕手站起來的那一瞬間就往「二壘後方直線」衝刺補位！早一步就位最安全！',
      '留在原地看',
      '跑去一壘'
    ],
    correctIndex: 1,
    explanation: '眼神比球跑得更快！只要看到捕手準備起身傳二壘，中外野手立刻往二壘後面衝，絕對來得及接應任何偏掉的球！'
  },
  {
    id: 'CF-29', position: 'CF', title: '一二壘有人、無人出局，打者打出一記「中外野深遠飛球」',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '一二壘有人，中外野深遠飛球被接殺' }, concept: '二壘跑者會衝三壘（主要目標），一壘跑者通常也會跟著跑或看情況，快速低平傳向「三壘」或游擊轉傳手！',
    question: '無人出局一二壘有人，你接殺一顆中外野深遠飛球。二壘跑者起跑衝向三壘了！你接殺後應該把球傳向哪裡？',
    options: [
      '傳向一壘',
      '快速墊步低平傳向「三壘方向（對準三壘或出來接應的游擊手）」，力拚阻殺二壘跑者並阻止一壘跑者上二壘！',
      '傳給本壘捕手',
      '站在原地'
    ],
    correctIndex: 1,
    explanation: '傳向「三壘方向」就能看住最前面的二壘跑者！就算二壘跑者安全上三壘，三壘手或轉傳手也能立刻再看二壘有沒有機會抓一壘跑者！'
  },
  {
    id: 'CF-30', position: 'CF', title: '中外野手與「二壘手、游擊手」之間的三角小飛球',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中線後方三角地帶的小飛球' }, concept: '三個人都可能衝過來，中外野手大聲喊「My ball!」最有權威',
    question: '打者打出一顆落在二壘手、游擊手和中外野手正中間（俗稱三不管地帶）的小飛球！這時候誰最適合大喊「My ball!」衝過去接？',
    options: [
      '誰都不喊讓它落地變安打',
      '「中外野手」正面朝向來球跑過來視野最棒，只要衝得到就要大喊「My ball! My ball!」接殺！',
      '讓投手跑過來接',
      '讓捕手跑過來接'
    ],
    correctIndex: 1,
    explanation: '中外野手正面衝刺接這顆小飛球完全看得到前面隊友的位置，大喊一聲「My ball!」讓二壘手跟游擊手退開，就能把這顆麻煩的小飛球變成漂亮的出局數！'
  },
  {
    id: 'CF-31', position: 'CF', title: '外野長傳一定要用「墊步（Crow hop）」發力',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '基本動作',
    ball: { type: 'throw', from: 'CF', to: 'HP', label: '中外野長傳動作' }, concept: '藉著雙腳交叉或墊步把跑步的衝力轉成傳球力量，傳得更遠更直',
    question: '外野手離內野很遠，傳球時為什麼都要先「小跳墊步一下（Crow hop）」再把球丟出去？',
    options: [
      '為了跳健康操',
      '把向前跑步的衝力轉換成傳球的爆發力，讓球傳得又遠又平直，而且身體能對準目標不丟歪！',
      '因為地板太燙',
      '為了等跑者跑過去'
    ],
    correctIndex: 1,
    explanation: '只靠手臂丟球很容易手痠又丟不遠；用上「Crow hop 墊步」借用雙腿的力量，球就會飛得又平又快喔！'
  },
  {
    id: 'CF-32', position: 'CF', title: '中外野手在「一壘有人、左外野安打」時要去哪裡？',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打，左外野手追球回傳' }, concept: '往左外野手後方補位（或者若球確定被左外野手接穩，立刻注意二壘後方準備）',
    question: '一壘有人，打者打出左外野安打，左外野手正在往邊線追這顆球。這時候中外野手不站在原地，應該往哪裡跑？',
    options: [
      '往「左外野手追球的方向（他後方）」跑去幫忙補位！萬一球打到不平草皮彈走，你馬上就能幫忙撿起來！',
      '往右外野跑',
      '跑去一壘',
      '蹲在地上'
    ],
    correctIndex: 0,
    explanation: '中外野手是左右外野手最好的救火隊！球打向左外野就往左邊補位、打向右外野就往右邊補位，絕不讓一壘安打漏成場內全壘打！'
  },
  {
    id: 'CF-33', position: 'CF', title: '右打者打出「中外野手頭頂上方」超高飛球，但是風往右邊吹',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '被強風吹偏的高飛球' }, concept: '順著風向提前多往右邊移動，並不斷用眼睛追蹤球的位置',
    question: '今天球場吹著強烈的西風（從左外野往右外野吹），一顆中外野超高飛球飛到天上！當它掉下來的時候會發生什麼事？',
    options: [
      '會被風吹偏往「左外野」去',
      '會被風吹偏往「右外野」方向飄過去，所以跑位時要提早多往右邊靠一點！',
      '完全不會偏',
      '會吹回本壘'
    ],
    correctIndex: 1,
    explanation: '飛得越高的球受風的影響越大！心裡知道風往右吹，腳步就往右多移動一點點，就能穩穩站在球落點下面囉！'
  },
  {
    id: 'CF-34', position: 'CF', title: '一壘有人，右外野手去接「右外野線邊二壘安打」時，中外野手要去哪？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野線邊長打' }, concept: '往右外野方向補位右外野手後方（並幫忙大喊提醒轉傳）',
    question: '打者打出右外野邊線深遠長打，右外野手全速追往右外野角落牆邊。此時中外野手應該？',
    options: [
      '往「右外野手後方」移動補位，萬一球從牆壁反彈往中間彈出來就能立刻接應！',
      '往左外野跑',
      '跑去三壘',
      '站在原地'
    ],
    correctIndex: 0,
    explanation: '球撞到右外野邊線牆壁有時會大力彈向中右外野！中外野手往右邊跑過去補位，常常剛好就接到反彈球立刻回傳！'
  },
  {
    id: 'CF-35', position: 'CF', title: '兩人出局沒人在壘，對手打出一記平飛球但「中外野手沒接到落地」',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野平飛球沒接住彈在面前' }, concept: '只要先擋在身前不漏到牆邊，快撿起來傳向二壘就能限制打者在一壘',
    question: '兩人出局沒人在壘，打者打出中外野平飛球，你差半步沒接殺，球掉在面前草皮彈起來。這時候千萬不能急，應該？',
    options: [
      '呆住懊惱沒接到',
      '立刻把球穩穩撿起來，迅速墊步傳給守好「二壘」的游擊或二壘手，把打者留在一壘！',
      '把球踢到牆邊',
      '走回休息區'
    ],
    correctIndex: 1,
    explanation: '差一點點沒接殺沒關係！只要沒漏到後面牆邊，馬上撿起來傳向二壘，打者就只是一壘安打而已，一點都不危險！'
  },
  {
    id: 'CF-36', position: 'CF', title: '在「沒有人打球的時候」如何跟左右外野手溝通站位？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '換打者時',
    ball: { type: 'none', from: 'CF', to: 'LF', label: '外野三人組手勢溝通' }, concept: '看教練指示或互相揮手調整深度，把兩邊與中間的空隙補起來',
    question: '換一位新的強打者上場，教練比手勢要外野手「退後五步」。身為外野小隊長的中外野手可以做什麼？',
    options: [
      '自己退後就好不管別人',
      '自己退後的同時，大喊或揮手提醒「左外野、右外野一起退後喔！」，確認三個人都有跟上隊形！',
      '自己往前走',
      '不理教練'
    ],
    correctIndex: 1,
    explanation: '有時候左外野或右外野手沒看到教練的暗號，中外野小隊長大聲提醒「大家退後兩步！」，外野防線就會整齊又堅固！'
  },
  {
    id: 'CF-37', position: 'CF', title: '對方的二壘跑者在二壘，打者點出短打球（中外野手要動嗎？）',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '二壘有人短打，內野手處理中' }, concept: '往前衝往二壘方向，因為三壘有人搶或一壘補位後，二壘如果傳回來沒人擋會很危險',
    question: '二壘有人打者擺出短打，內野手衝上去處理短打球！這時候在外野的中外野手需要往前跑嗎？',
    options: [
      '不用，離本壘太遠了',
      '要往前跑向二壘方向！萬一球漏過內野或內野手要傳二壘（如果有兩個跑者），中外野手提前往前就能接應！',
      '往牆邊退後',
      '坐下休息'
    ],
    correctIndex: 1,
    explanation: '只要打者短打，球絕對不可能飛過中外野手頭頂！所以中外野手可以放心大膽地往前衝向二壘後方當救火隊！'
  },
  {
    id: 'CF-38', position: 'CF', title: '中外野手接飛球「用手套反手接（Backhand）」還是「正面跑到位接」？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '飛向中左外野的長飛球' }, concept: '能用腳步跑到球下方正面雙手接就正面接；真的非常遠才伸長手臂反手接',
    question: '追一顆飛得很遠的高飛球時，為什麼教練說「用腳跑到位雙手接，比站在原地或跑不夠遠伸單手撈要穩十倍」？',
    options: [
      '因為雙手接球不用用力跑',
      '用全速跑步跑到球下方用雙手接，球比較不會撞到手套邊框掉出來；只有在真的差一步追不到時才需要單手飛撲伸接！',
      '單手接比較穩',
      '沒有差別'
    ],
    correctIndex: 1,
    explanation: '跑得勤快就能變簡單！全速衝刺早一步抵達落點，本來很險的球就會變成輕鬆的雙手接殺喔！'
  },
  {
    id: 'CF-39', position: 'CF', title: '接殺一壘有人「右中外野深遠飛球」，左外野手與右外野手的關係',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '右中外野飛球接殺' }, concept: '接殺後快速看一壘跑者有沒有起跑，傳給二壘轉傳點（游擊手）或一壘',
    question: '無人出局一壘有人，你跑到右中外野接殺了一顆深遠飛球！這時候一壘跑者乖乖站在一壘沒有跑（離二壘沒很遠）。接殺後你該把球傳回哪裡？',
    options: [
      '傳向「二壘（游擊手或二壘手）」，快速把球送回內野控制跑者不讓他偷跑',
      '丟進休息區',
      '傳向三壘',
      '自己走回投手丘'
    ],
    correctIndex: 0,
    explanation: '一壘有人時跑者沒起跑，接殺後快速傳向站好在二壘的內野手（轉傳手），就能把球安全送回內野，不給跑者任何偷跑機會！'
  },
  {
    id: 'CF-40', position: 'CF', title: '當一壘手、二壘手都不在二壘（例如混亂夾殺時）',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '一二壘間發生夾殺' }, concept: '夾殺發生在一二壘或二三壘時，中外野手往二壘後方靠近補位',
    question: '一壘跑者在「一壘與二壘之間」被內野手夾殺！此時遠在外野的中外野手可以做什麼幫忙？',
    options: [
      '站在中外野不動',
      '往二壘後方衝刺靠近！萬一內野手夾殺傳球不小心傳偏飛過二壘壘包，你就能立刻把球攔下來！',
      '跑去三壘',
      '跑去左外野'
    ],
    correctIndex: 1,
    explanation: '夾殺是最容易出現傳球失誤的時候！中外野手往二壘後方移動準備補位，就能防止夾殺失敗變大暴傳！'
  },
  {
    id: 'CF-41', position: 'CF', title: '場地上有「中外野草皮高低不平或紅土坑洞」時',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽前檢查',
    ball: { type: 'none', from: 'CF', to: 'CF', label: '賽前觀察球場環境' }, concept: '賽前先看看外野草皮狀況，追球才不會踩到坑洞扭傷腳',
    question: '社區棒球有時會在公園或學校草地比賽，上場守中外野前，先花 10 秒鐘看一下腳下草皮有沒有小坑洞或石頭，有什麼好處？',
    options: [
      '沒什麼好處',
      '追高飛球抬頭看天上時，心裡就知道哪裡要小心，才不會踩空扭傷腳踝，也知道球打過來會不會亂彈跳！',
      '可以撿漂亮石頭',
      '為了等裁判'
    ],
    correctIndex: 1,
    explanation: '先了解自己的防區環境，保護自己不受傷，也能提早防範不規則彈跳，這是非常聰明的習慣！'
  },
  {
    id: 'CF-42', position: 'CF', title: '兩人出局二壘有人，打者擊出「中外野強勁平飛球」落地彈到面前',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '兩出局二壘有人，中外野安打' }, concept: '「Do or Die」全力往前衝接滾地球順勢墊步直傳本壘！',
    question: '六局上只領先 1 分、兩人出局二壘有人，打者打出中外野安打，二壘跑者繞過三壘全力衝向本壘追平比分！這時候中外野手迎球撿球不能慢慢來，應該？',
    options: [
      '先單膝跪地停 2 秒再站起來傳',
      '在安全能接穩的前提下，全力往前衝（Do or die）單手或雙手迎前接進手套同時墊步直傳本壘（經一壘手方向一彈跳進捕手手套）！',
      '傳給游擊手',
      '慢慢跑回二壘'
    ],
    correctIndex: 1,
    explanation: '領先 1 分兩人出局，二壘跑者回來就平手了！這時候不用等了，積極衝向前迎球接穩、直接順著動量全力回傳本壘！'
  },
  {
    id: 'CF-43', position: 'CF', title: '如果一壘跑者「沒有回踩二壘」直接跑回一壘？不，二壘跑者跑回本壘時沒踩三壘',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '二壘跑者繞過三壘時漏踩三壘壘包' }, concept: '提醒隊友做促請裁決（Appeal），如果發現跑者漏踩壘包大喊出來',
    question: '二壘跑者趁著安打繞過三壘衝回本壘時，你從中外野一眼看到他「完全沒踩到三壘壘包」就跑過去了！雖然沒人注意到，但中外野手可以？',
    options: [
      '算了不關我的事',
      '立刻大喊提醒隊友「他沒踩三壘！傳三壘踩壘！」，請三壘手拿球踩一下三壘做申訴（Appeal）抓他出局！',
      '自己拿球去打跑者',
      '跑去跟觀眾說'
    ],
    correctIndex: 1,
    explanation: '中外野手站在正後方，看得最清楚每個跑者有沒有踩二壘、三壘！看到漏踩立刻大喊提醒內野隊友踩壘申訴，就能抓到出局數！'
  },
  {
    id: 'CF-44', position: 'CF', title: '「外野手傳球給內野轉傳手」時，轉傳手突然喊「不用傳了／Hold」',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野安打，跑者已經停在二壘' }, concept: '傳給轉傳手後就交給內野手控制節奏，不亂丟高球或遠球',
    question: '打者打出中外野二壘安打，你撿起球看到打者已經安全停在二壘不動了。這時候要傳給誰？',
    options: [
      '直接傳給站在二壘附近出來接應的游擊手或二壘手（穩穩傳過去就好），不亂丟遠球以免失誤',
      '還是全力猛丟去本壘',
      '丟向一壘',
      '抱著球不丟'
    ],
    correctIndex: 0,
    explanation: '跑者已經停好不動時，穩定、快速地把球傳給出來接應的游擊手或二壘手就對了！安全控場不送多餘壘包！'
  },
  {
    id: 'CF-45', position: 'CF', title: '接飛球時「戴兩層手套」或「手套太小」',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '裝備知識',
    ball: { type: 'none', from: 'CF', to: 'CF', label: '外野手手套選擇' }, concept: '外野手通常使用網袋較深、較長的手套比較好接高飛球',
    question: '跟內野手比起來，外野手用的手套通常會比較長、口袋比較深一點，主要是為了什麼？',
    options: [
      '為了當帽子戴',
      '因為外野需要追很遠接高飛球與飛撲，手套長一點、深一點能增加接球範圍，球進手套後也比較不容易彈出來！',
      '為了比較重',
      '沒有原因'
    ],
    correctIndex: 1,
    explanation: '當然國小社區棒球隊用自己順手的標準手套就很棒了！只要平常把手套線綁好、接球時用雙手護住，一樣能接殺超多飛球！'
  },
  {
    id: 'CF-46', position: 'CF', title: '在「雨天或草地露水很重」時，球滾過草皮的速度',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '潮濕草地',
    ball: { type: 'ground', from: 'HP', to: 'CF', label: '濕草皮上的滾地球' }, concept: '濕草皮摩擦力小，滾地球會滑得比乾草地更快，要提早切攔角度',
    question: '早晨或雨後草皮濕濕的，有一顆穿過中線的滾地球滾向中外野！和乾草皮比起來，球在濕草皮上滾動的速度會？',
    options: [
      '會變得很慢甚至停住',
      '會因為草皮滑滑的而滾得「比想像中更快更遠」！所以追球切西瓜的角度要更積極才攔得到！',
      '會飛起來',
      '一樣快'
    ],
    correctIndex: 1,
    explanation: '濕草皮就像溜滑梯一樣，球會滑得又快又遠！提早發覺這個現象，追球時角度跑深一點才不會被球滾過去喔！'
  },
  {
    id: 'CF-47', position: 'CF', title: '兩人出局、壘上無人，中外野方向「高飛球接殺」後',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '第 3 個出局數高飛球接殺' }, concept: '確認裁判喊 Out 後，把球帶回內野交給投手或教練（社區禮儀：不把球亂丟）',
    question: '兩人出局，你漂亮接殺中外野高飛球抓下第 3 個出局數！結束這半局跑回休息區時，手上的比賽用球應該怎麼處理？',
    options: [
      '用力丟向全壘打牆外面',
      '跑回休息區時順手把球放進手套拿回內野交給投手丘旁邊（或主審/教練），很有禮貌又不會弄丟比賽用球！',
      '放在外野草皮上',
      '踢回內野'
    ],
    correctIndex: 1,
    explanation: '好棒的禮儀觀念！順手把比賽用球帶回內野放在投手丘上或交給教練、裁判，是很有風度的社區棒球員表現喔！'
  },
  {
    id: 'CF-48', position: 'CF', title: '中外野手看到「一壘跑者起跑盜二壘，打者卻揮棒打成一二壘滾地球」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '打帶跑戰術，二壘手去追球' }, concept: '依然往二壘後方補位（並隨時注意有沒有穿出右中外野）',
    question: '一壘跑者盜二壘，打者打出一二壘方向滾地球！這時候中外野手在往二壘後方衝的同時，還要用餘光注意什麼？',
    options: [
      '注意萬一二壘手沒攔到球穿出來到右中外野，要馬上轉向去攔截那顆穿出來的球！',
      '看觀眾席',
      '閉上眼睛衝二壘',
      '跑去三壘'
    ],
    correctIndex: 0,
    explanation: '眼觀四面、耳聽八方！先看球有沒有被二壘手攔住，沒攔住就立刻切過去撿球，攔住了就剛好到位在二壘後方補位！'
  },
  {
    id: 'CF-49', position: 'CF', title: '高飛球一直往上飛「快看不到時」，要先跑還是先看？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野深遠飛球判斷' }, concept: '「第一步永遠先看清楚球的方向再轉身全力跑」，不要還沒看清就亂跑',
    question: '當打者打出一記飛向中外野的飛球，最初那 0.5 秒該怎麼做才不會跑錯方向？',
    options: [
      '還沒看清楚就隨便往左邊跑',
      '眼睛先定住 0.5 秒看清楚球是飛向自己左邊、右邊還是更深處，確認方向後再轉身 Drop step 全力衝刺！',
      '先原地跳三下',
      '先往前衝五步再說'
    ],
    correctIndex: 1,
    explanation: '「看清楚再跑第一步」比盲目亂跑更重要！很多外野手常常第一步往前衝錯了才發現球飛很高，花半秒看準方向，後面追球反而輕鬆又快！'
  },
  {
    id: 'CF-50', position: 'CF', title: '中外野手在社區棒球隊的領袖魅力',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後總結',
    ball: { type: 'none', from: 'CF', to: 'CF', label: '外野小隊長中外野手' }, concept: '腳程快、愛喊聲、主動保護左右兩位外野搭檔與補位二壘',
    question: '教練通常會挑選跑得快、又有責任感的小朋友來當「中外野手」，因為中外野手最重要的任務是？',
    options: [
      '離內野最遠可以慢慢玩',
      '守住最大的外野範圍、大聲喊「My ball!」當外野小隊長、每球主動補位二壘後方並保護左右外野搭檔！',
      '只要會接高飛球就好，不用補位',
      '可以不用傳球'
    ],
    correctIndex: 1,
    explanation: '中外野手是外野的定心丸！只要你肯跑、肯喊聲、肯補位，整支球隊的外野防線就會變得像銅牆鐵壁一樣堅固！'
  }
);
