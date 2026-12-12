QUESTIONS.push(
  {
    id: '1B-1', position: '1B', title: '游擊滾地球時一壘手的踩壘位置',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊方向滾地球傳向一壘' }, concept: '踩壘包內側，把外側留給跑者',
    question: '打者打出游擊方向滾地球，游擊手接球準備傳向一壘。身為一壘手，你進壘包接球時應該踩哪一邊才安全？',
    options: [
      '整個人踩在壘包正上方',
      '用腳尖輕觸壘包「界內側（靠近投手丘這邊）」，把外側（橘色安全壘包／界外壘包）留給跑者衝過去',
      '踩在界外區等球',
      '站在壘包後面兩公尺'
    ],
    correctIndex: 1,
    explanation: '安全最重要！跑者全力衝過一壘時需要跑道，一壘手踩在白色壘包（界內壘包）內側並朝來球伸出手套，就不會和跑者撞在一起受傷！（實務上球場也常並排放置兩個白色壘包，分別代表界內與界外壘包）'
  },
  {
    id: '1B-2', position: '1B', title: '接球伸展（Stretch）的時機',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘手長傳一壘' }, concept: '球快到前才往前伸展（Stretch），不要太早伸出去',
    question: '三壘手長傳一壘，這球會是一個很接近的 Play！一壘手什麼時候要把腳往前跨步伸展接球？',
    options: [
      '三壘手還沒接到球就先劈腿伸展好',
      '先雙腳踩好準備姿勢面對三壘手，等球出手看準方向後，再用接球腳往前伸展迎球',
      '跳起來用單手抓',
      '等球落地再撿'
    ],
    correctIndex: 1,
    explanation: '太早劈腿伸展如果球傳偏了，一壘手就動不了了！先用靈活的準備姿勢面對傳球者，看清楚球飛來的方向再跨步伸展，就算傳偏也能輕鬆移動接球！'
  },
  {
    id: '1B-3', position: '1B', title: '傳偏高球時「保住球」比「踩壘包」更重要',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'SS', to: '1B', label: '游擊手傳偏高的球' }, concept: '寧可離開壘包把球接住，也不讓球漏到後面變二壘安打',
    question: '游擊手傳向一壘的球不小心傳偏得比較高（或偏往二壘方向），你踩著壘包絕對接不到。這時應該怎麼做？',
    options: [
      '死死踩著壘包讓球從頭上飛過去',
      '立刻離開壘包跳起來或跑過去把球接住！只要擋下來打者就只在一壘，不會跑上二壘',
      '轉身跑回休息區',
      '大喊為什麼傳這麼歪'
    ],
    correctIndex: 1,
    explanation: '守備黃金觀念：「接不到球就算踩壘包也沒用！」趕快離開壘包把暴傳球接下來（如果離跑者近甚至還可以觸殺跑者），能幫球隊省下一個壘包的失誤！'
  },
  {
    id: '1B-4', position: '1B', title: '交球給補位投手的低手拋球',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘右側滾地球，投手跑來補位' }, concept: '提前用低手輕拋把球送到投手胸前',
    question: '你向右邊跑去接住一壘滾地球，看到投手已經跑向一壘補位了。最棒的交球方式是？',
    options: [
      '用力猛傳到投手臉前面',
      '用低手輕拋（Underhand toss）提前把球穩穩拋在投手胸前高度，讓他在踩壘前 2~3 步就接穩',
      '自己帶著球跑去跟投手比誰跑得快',
      '等到最後一刻才丟'
    ],
    correctIndex: 1,
    explanation: '投手跑得很快時要同時找壘包又要接球，所以一壘手要把球拋得穩、拋在胸前，而且早一點拋出去讓投手接穩再踩壘包！'
  },
  {
    id: '1B-5', position: '1B', title: '一壘強襲球先踩一壘後的二壘規則！',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘壘包旁滾地球' }, concept: '先踩一壘後，二壘變成必須「觸殺（Tag）」',
    question: '一人出局一壘有人，你接到一壘壘包旁的滾地球後「先自己踩一壘」讓打者出局，接著立刻傳向二壘抓雙殺！這時游擊手在二壘必須怎麼做才算雙殺？',
    options: [
      '踩二壘壘包就出局了',
      '必須拿球「觸殺（Tag）」跑者，因為打者已經出局，一壘跑者不再被強迫進壘了！',
      '大喊出局就算了',
      '直接傳回一壘'
    ],
    correctIndex: 1,
    explanation: '這是超實用的規則觀念！先踩一壘讓打者出局後，原本的一壘跑者可以選擇回一壘或跑二壘，所以不是強迫進壘了，必須「觸殺」才算雙殺！一壘手傳球後記得大喊提醒游擊手：「觸殺！Tag！」'
  },
  {
    id: '1B-6', position: '1B', title: '一壘有人看管跑者（Holding runner on）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'none', from: 'P', to: '1B', label: '一壘有人看管跑者' }, concept: '看管跑者時踩壘包內側面對投手，投手出手後立刻跳開進守備位置',
    question: '一壘有人時，一壘手站在壘包旁看管跑者。當投手已經把球投向本壘（沒有要牽制）的那一瞬間，一壘手應該怎麼做？',
    options: [
      '一直站在壘包上不動',
      '立刻往右後方跨出兩大步進入守備準備姿勢，這樣才接得到打向一二壘之間的滾地球！',
      '跑去跟一壘跑者握手',
      '走去二壘壘包'
    ],
    correctIndex: 1,
    explanation: '如果一直黏在壘包上不動，打者打出一二壘之間的球就接不到了！投手投出去後馬上往一二壘之間跨步壓低重心（Split-step），防守範圍才會變大！'
  },
  {
    id: '1B-7', position: '1B', title: '右外野安打回傳本壘時的轉傳（Cut-off）',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打，二壘跑者衝本壘' }, concept: '一壘手擔任右外野回傳本壘的轉傳手（Cut-off）',
    question: '二壘有人，打者打出右外野安打，二壘跑者全力衝本壘。身為一壘手，這時候你的工作是什麼？',
    options: [
      '踩著一壘壘包不動',
      '立刻跑到「本壘與右外野手之間的連線上」高舉雙手當轉傳手，並聽捕手的口令決定截球或放球！',
      '跑去三壘補位',
      '跑去中外野幫忙撿球'
    ],
    correctIndex: 1,
    explanation: '當球打到右外野或中外野、跑者要衝本壘時，一壘手就是「本壘轉傳手」！站在傳球路線上舉起雙手給外野手瞄準，聽捕手喊「放球」或「Cut！」就對了！'
  },
  {
    id: '1B-8', position: '1B', title: '一壘手離壘接球後決定自己踩還是丟給投手',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '離一壘壘包只有 3 步的滾地球' }, concept: '距離壘包夠近且來得及時，自己踩比傳給投手更穩',
    question: '打者打出一壘側滾地球，你移動兩步就接到了，離一壘壘包只有 3 步遠，打者還在後面慢慢跑。這時候應該？',
    options: [
      '硬要等投手跑過來再拋給他',
      '自己直接跑過去踩一壘壘包（大聲喊「我自己踩！」讓補位投手知道）',
      '把球傳給二壘手',
      '停在原地看'
    ],
    correctIndex: 1,
    explanation: '如果離壘包很近自己踩得到，自己踩就少了一次傳接球的風險！記得大聲喊「我自己來！」讓衝過來補位的投手閃開，才不會兩個人撞在一起。'
  },
  {
    id: '1B-9', position: '1B', title: '遇到一壘邊線滾動的短打球（界內外判斷）',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '沿著一壘邊線慢慢滾動的球' }, concept: '快滾出界外時等它出去，已經在界內停住才抓',
    question: '打者點出一顆沿著一壘白線滾動的慢速短打球，眼看就要歪出界外了！你追過去的時候該怎麼做？',
    options: [
      '趁還在界內趕快抓起來',
      '不要碰它，如果球自己滾出界外就變界外球（賺一顆好球）；若球停在界內不會動了再抓起來傳一壘',
      '用腳把球踢出界',
      '直接用手套蓋住'
    ],
    correctIndex: 1,
    explanation: '球滾出界外就免費幫投手賺一顆好球！只有球在界內停住或往界內滾進去時才要立刻抓起來傳給補位一壘的二壘手！'
  },
  {
    id: '1B-10', position: '1B', title: '對方打者擺短打時一壘手的趨前守備',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘有人打者擺出短棒' }, concept: '一壘手衝上來抓短打，二壘手補一壘',
    question: '無人出局一壘有人，打者擺出短打姿勢。投手投出去後，一壘手要全力往前衝向本壘方向準備接球，這時候誰會去幫你顧一壘壘包？',
    options: [
      '左外野手',
      '二壘手（看到短打就會立刻衝來一壘補位）',
      '三壘手',
      '沒有人'
    ],
    correctIndex: 1,
    explanation: '一壘手衝前抓短打、二壘手補一壘、游擊手補二壘！記住「二壘手會在一壘等你」，你接到短打球聽捕手喊「一壘！」時，就能放心往一壘傳過去！'
  },
  {
    id: '1B-11', position: '1B', title: '兩人出局沒人在壘，一壘手離壘守備（不看管跑者）',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '3局下・領先 1 分',
    ball: { type: 'none', from: '1B', to: '1B', label: '壘上無人時的正常守備站位' }, concept: '壘上無人時要站離壘包遠一點，守住一二壘間的洞',
    question: '壘上沒有跑者時，一壘手應該站在哪裡守備最好？',
    options: [
      '整場比賽都把一隻腳踩在一壘壘包上',
      '站到一壘壘包後面、往二壘方向退幾步，把一二壘之間的空檔守起來！',
      '站在界外區看加油團',
      '站到投手丘旁邊'
    ],
    correctIndex: 1,
    explanation: '壘上沒人時不需要看管任何跑者！站退後一點、往二壘側移動幾步，能幫球隊多攔下好多顆一二壘之間的強襲安打喔！'
  },
  {
    id: '1B-12', position: '1B', title: '彈跳球打在紅土上，一壘手接彈跳（Pick / Scoop）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '游擊手長傳一壘在前面彈跳' }, concept: '接挖地瓜球要腳先踩好，手套從下往上迎球或用身體擋',
    question: '游擊手從很遠的地方長傳一壘，球在你前面一點點落地變成「挖地瓜彈跳球」！一壘手接這種球最穩的方法是？',
    options: [
      '怕被彈到趕快閉眼轉頭',
      '腳踩穩壘包內側，眼睛緊盯著球落點，手套張大貼近地面順著彈跳往上迎球（就算沒接穩也用身體擋在前面！）',
      '用腳去踢',
      '往後退五步'
    ],
    correctIndex: 1,
    explanation: '一壘手接好隊友的挖地瓜球是全場最帥氣的守備！眼睛盯住球落地的那一點，手套貼地往前迎球，就能把難接的球穩穩撈進手套裡！'
  },
  {
    id: '1B-13', position: '1B', title: '接殺一壘界外高飛球注意護欄',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 2 分',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘界外高飛球' }, concept: '追界外球要聽捕手與二壘手提醒場邊距離',
    question: '打者打出一壘側高飛界外球，你一路往界外護欄邊追過去。這時候要特別小心什麼？',
    options: [
      '小心看有沒有觀眾在吃便當',
      '先快跑到落點下面穩住腳步再接，同時聽捕手和二壘手大喊提醒離護欄或牆壁還有多遠，保護自己不撞傷！',
      '邊跑邊低頭看鞋子',
      '跳出護欄外'
    ],
    correctIndex: 1,
    explanation: '眼睛看著天上的球時很容易撞到場邊護欄或板凳！多聽隊友喊聲提醒，快到牆邊要先減速伸手摸一下確認安全再接球。'
  },
  {
    id: '1B-14', position: '1B', title: '一壘有人、接殺一壘平飛球後的雙殺！',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘手接殺強勁平飛球' }, concept: '接殺平飛球後立刻踩一壘抓回不去的跑者（不傳雙殺）',
    question: '無人出局一壘有人，打者打出一壘平飛球，你剛好接殺在手套裡，此時一壘跑者已經起跑兩三步回不來了！最快完成雙殺的方法是？',
    options: [
      '把球傳給二壘手',
      '自己直接衝過去踩一壘壘包（或觸殺跑者）就能輕鬆完成雙殺！',
      '把球傳給投手',
      '把球丟給裁判'
    ],
    correctIndex: 1,
    explanation: '一壘跑者離壘時，如果一壘手接殺平飛球，不需要找別人幫忙，自己踩一下一壘壘包（或在跑者回來前觸殺他）就自己完成 Unassisted Double Play（獨立雙殺）囉！'
  },
  {
    id: '1B-15', position: '1B', title: '一壘有人投手牽制一壘，接球後的觸殺動作',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '投手牽制一壘' }, concept: '接球後迅速往壘包前緣掃下去觸殺跑者手腳',
    question: '一壘跑者離壘有點遠，投手轉身牽制一壘！你接到球後應該把手套放在一壘壘包的哪裡觸殺撲回來的跑者？',
    options: [
      '放在自己頭頂上',
      '順勢把雙手握緊的手套壓低放在「壘包面向二壘那一側的前緣地面」，讓撲回來的跑者手直接撞進你的手套！',
      '等跑者站起來再碰他肩膀',
      '把球丟向二壘'
    ],
    correctIndex: 1,
    explanation: '跑者都是用撲的或滑的回一壘，手會伸向壘包靠近二壘那一邊！把雙手握緊的手套放在壘包前緣地面，是最快也最安全的觸殺點！'
  },
  {
    id: '1B-16', position: '1B', title: '二壘有人，二壘手去追球或補位，一壘手接球後',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘滾地球，二壘跑者趁機想衝三壘' }, concept: '踩完一壘立刻抬頭看二壘跑者有沒有偷衝三壘',
    question: '一人出局二壘有人，打者打出一壘滾地球，你接球後自己踩一壘刺殺打者。踩完壘包後不能馬上放鬆，還要立刻看哪裡？',
    options: [
      '看計分板',
      '立刻抬頭看二壘跑者有沒有趁機偷跑去三壘！如果他跑一半，趕快傳三壘夾殺他！',
      '看投手丘',
      '看中外野'
    ],
    correctIndex: 1,
    explanation: '打者出局只是第一個動作！踩完一壘後馬上抬頭看二三壘的跑者，常常能抓到以為守備員不會傳而大膽偷跑三壘的跑者喔！'
  },
  {
    id: '1B-17', position: '1B', title: '和二壘手搶接一二壘之間的滾地球',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一二壘之間滾地球' }, concept: '誰離球近、誰喊聲且有隊友補位一壘',
    question: '打者打出一二壘之間的滾地球，你和二壘手都能去追。如果二壘手正面看球跑過來且離球比較近，但你又離開了一壘，這時該怎麼辦？',
    options: [
      '兩個人一起撲下去撞在一起',
      '如果二壘手已經大喊「My ball!」去接球，一壘手就立刻回頭跑回一壘壘包準備接二壘手的傳球！',
      '兩個人都不接球',
      '一壘手跑去二壘'
    ],
    correctIndex: 1,
    explanation: '這超重要！只要二壘手有辦法接到一二壘之間的球，一壘手就不用硬追到底，立刻跑回一壘接球（因為如果兩個人都去追球，一壘就沒人接球了，只能靠投手趕過去）！'
  },
  {
    id: '1B-18', position: '1B', title: '不死三振時一壘手要站在哪裡接捕手傳球？',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'C', to: '1B', label: '不死三振，捕手撿球準備傳一壘' }, concept: '站在界內側伸出明確目標，避免打跑者擋住捕手傳球線',
    question: '打者不死三振往一壘狂奔，捕手在後面撿起球準備傳一壘。如果打者正好跑在邊線上，一壘手應該怎麼站才能讓捕手好傳？',
    options: [
      '站在界外區讓打者擋在中間',
      '左腳踩一壘內側，身體往「界內側（草皮側）」跨一步張開雙手給捕手一個大目標，避開跑者的身體！',
      '蹲在地上',
      '背對本壘'
    ],
    correctIndex: 1,
    explanation: '捕手從本壘後面傳一壘時，打者跑在線邊會擋住視線！一壘手往界內側多跨一步張開手套，就能給捕手一條清清楚楚的傳球通道！'
  },
  {
    id: '1B-19', position: '1B', title: '打者打成一壘上空超高內野高飛球',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘手上方內野高飛球' }, concept: '高飛球大喊「My ball!」並雙手接球',
    question: '打者打出很高的內野高飛球，就在一壘手頭頂上方附近，風稍微吹了一下。一壘手接高飛球時最重要的是？',
    options: [
      '單手耍帥接球',
      '先大喊「My ball! My ball!」，快跑到球下面用小碎步調整位置，雙手舉在額頭前方穩穩接進手套',
      '背對球跑',
      '等球彈地再接'
    ],
    correctIndex: 1,
    explanation: '高飛球在天上飛很容易被風吹偏，用小碎步調整站在球正下方，大聲喊出「My ball!」避免隊友撞過來，並用「雙手」穩穩把球接好！'
  },
  {
    id: '1B-20', position: '1B', title: '與一壘跑者保持友善與安全的站位',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'none', from: '1B', to: '1B', label: '看管一壘跑者' }, concept: '沒有拿到球時不能擋在壘包上妨礙跑者回壘',
    question: '一壘有跑者時，如果投手沒有要牽制，一壘手可不可以整隻腳故意踩在跑者回壘的路線上擋住他？',
    options: [
      '可以，這樣他才不敢離壘',
      '不可以！沒球的時候故意擋住壘包會被判「妨礙跑壘」，而且非常容易讓兩人碰撞受傷！',
      '只有隊長可以這樣做',
      '裁判沒看到就可以'
    ],
    correctIndex: 1,
    explanation: '社區棒球最重視運動家精神與安全！看管跑者時，雙腳應該站在「壘包內側與外側後方一點」，把回壘的正面通道留出來！'
  },
  {
    id: '1B-21', position: '1B', title: '當一壘手自己去接短打球，誰是下一個目標？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '5局下・平手',
    ball: { type: 'bunt', from: 'HP', to: '1B', label: '一壘線邊短打球' }, concept: '聽捕手喊「一壘！」或「二壘！」迅速轉身傳球',
    question: '無人出局一壘有人，打者短打點向一壘側，你全力衝上去撿到球，聽到捕手大喊「一壘！一壘！」。這時你要傳給誰？',
    options: [
      '傳給已經跑來一壘補位的「二壘手」',
      '傳給還在二壘的游擊手',
      '傳給投手丘',
      '傳給本壘的捕手'
    ],
    correctIndex: 0,
    explanation: '因為一壘手衝上來撿短打球了，這時一壘壘包上等著接球的是「二壘手」！看到二壘手手套舉高高站在壘包內側，穩穩傳過去就完成刺殺囉！'
  },
  {
    id: '1B-22', position: '1B', title: '兩人出局一壘有人，一壘手還需要黏在壘包看管跑者嗎？',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '4局上・領先 2 分',
    ball: { type: 'none', from: '1B', to: '1B', label: '兩人出局一壘有人' }, concept: '兩人出局或領先很多時可以「站後面守備（Play behind the runner）」',
    question: '兩人出局（或我們領先很多分）且一壘有人時，教練叫你「站後面一點，不用貼在壘包看跑者」，為什麼？',
    options: [
      '因為一壘手累了',
      '因為這時候多守住一二壘間的滾地球比抓他盜壘更重要，只要抓下第 3 個出局數就結束了！',
      '因為跑者不能盜壘',
      '為了躲避陽光'
    ],
    correctIndex: 1,
    explanation: '這叫「Behind the runner」！兩人出局時只要再抓 1 個出局數這局就結束了，站在後面擴大守備面積，就能多攔下安打！'
  },
  {
    id: '1B-23', position: '1B', title: '一壘有人、打者打出二壘滾地球（4-6-3 雙殺）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '2B', label: '二壘滾地球傳二壘再轉傳一壘' }, concept: '看到雙殺啟動，一壘手立刻全力衝回一壘踩壘接球',
    question: '一壘有人，你剛退開準備守備，打者打出二壘方向滾地球！二壘手傳給游擊手準備轉傳一壘抓雙殺。這時一壘手應該？',
    options: [
      '站在原地看他們雙殺',
      '立刻用最快的速度衝回一壘壘包內側就定位，雙手舉起來給游擊手一個清楚的目標完成雙殺！',
      '跑去二壘幫忙',
      '跑去本壘'
    ],
    correctIndex: 1,
    explanation: '雙殺的最後一棒就是「一壘手」！你越快回到一壘踩好壘包並張開手套，游擊手就能越放心、越準確地把球傳過來完成漂亮的雙殺！'
  },
  {
    id: '1B-24', position: '1B', title: '滾地球從身邊穿過到右外野',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '穿過一二壘防線的右外野安打' }, concept: '球穿過去後立刻回到一壘附近注意打者踩壘與跑向二壘',
    question: '打者打出一記穿過一二壘之間的安打滾到右外野。球已經從你旁邊滾過去了，接下來一壘手要做什麼？',
    options: [
      '生氣坐在紅土上',
      '確認打者有沒有踩一壘壘包（若沒踩可申訴），同時觀察要不要當右外野回傳的補位或守好一壘',
      '跟著跑去右外野追球',
      '走回休息區'
    ],
    correctIndex: 1,
    explanation: '球穿過去沒關係，立刻回過神來！看著打者踩一壘（確定他沒有漏踩一壘），並準備好進行下一個守備任務（例如在有人在壘時準備當本壘 Cut-off）！'
  },
  {
    id: '1B-25', position: '1B', title: '二壘有人，打者打出左外野安打，誰是本壘轉傳手？',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '5局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打，二壘跑者衝本壘' }, concept: '左外野回傳本壘通常由三壘手或游擊手轉傳，一壘手守住一壘防打者跑過頭',
    question: '二壘有人，打者打出左外野安打。如果這球是「三壘手」去擔任本壘轉傳手，那留在內野的一壘手要看管什麼？',
    options: [
      '不管球場直接休息',
      '守好一壘壘包，並留意打者有沒有繞過一壘想偷上二壘，大聲提醒二壘補位的隊友！',
      '跑去左外野',
      '跑去三壘'
    ],
    correctIndex: 1,
    explanation: '球在左外野時，本壘轉傳交給三壘手或游擊手；一壘手要守好一壘（萬一打者繞過一壘轉彎太慢，捕手或轉傳手就能把球傳回來抓過頭的打者）！'
  },
  {
    id: '1B-26', position: '1B', title: '一壘有人時打者打出三壘滾地球（5-4-3 雙殺）',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘滾地球傳二壘再轉傳一壘' }, concept: '退開守備後一樣要快速回一壘接雙殺轉傳',
    question: '一壘有人，打者打出三壘方向滾地球。你已經離開一壘兩三步了，看到三壘手傳向二壘啟動雙殺，這時你應該？',
    options: [
      '趕快回到一壘壘包內側踩穩接球',
      '繼續往二壘跑',
      '跑去本壘',
      '站在原地拍手'
    ],
    correctIndex: 0,
    explanation: '不管球打到游擊、二壘還是三壘，只要雙殺正在進行，一壘手的最終任務永遠是「迅速回到一壘接球完成雙殺」！'
  },
  {
    id: '1B-27', position: '1B', title: '一二壘有人，打者打出強勁一壘滾地球（3-6-3 雙殺）',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '4局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘方向滾地球（離壘包有一段距離）' }, concept: '先傳二壘抓雙封殺，再衝回一壘接游擊手回傳！',
    question: '無人出局一二壘有人，你在離壘包幾步的地方接到滾地球！你想跟游擊手完成「3-6-3 雙殺」（先傳二壘再回傳一壘）。你把球傳給游擊手後，接下來自己要做什麼？',
    options: [
      '站在原地欣賞游擊手接球',
      '立刻全力衝回一壘壘包接游擊手的回傳球！',
      '跑去三壘壘包',
      '跑去投手丘'
    ],
    correctIndex: 1,
    explanation: '傳二壘只是雙殺的一半！你傳出去給游擊手後，一壘壘包是空的（除非投手跑來補位，但你自己離更近時衝回去最快），趕快衝回一壘接回傳球才能完成 3-6-3 雙殺！'
  },
  {
    id: '1B-28', position: '1B', title: '傳二壘啟動 3-6-3 雙殺時的「傳球路線」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘手接球準備傳二壘給游擊手' }, concept: '傳二壘要避開往二壘跑的一壘跑者！',
    question: '一壘有人，你接到一壘滾地球準備傳向二壘給游擊手，但是「原本的一壘跑者」剛好就跑在你跟二壘的中間！為了不要砸到跑者，你應該怎麼傳？',
    options: [
      '故意用球砸跑者背上',
      '往「草皮內側（投手丘與二壘之間）」多跨一步，閃開跑者的路線再把球穩穩傳給二壘壘包內側的游擊手',
      '閉著眼睛硬丟',
      '直接放棄不傳了'
    ],
    correctIndex: 1,
    explanation: '一壘跑者正跑在壘線旁邊，往草皮內側踏出一步就能讓出超寬廣的傳球視野，絕對不會打到跑者！'
  },
  {
    id: '1B-29', position: '1B', title: '滿壘時打者打出一壘滾地球，捕手大喊「本壘！」',
    outs: 1, bases: { first: true, second: true, third: true }, inningContext: '6局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '滿壘一壘方向滾地球' }, concept: '滿壘時一壘手傳本壘（3-2-3 雙殺），要傳在捕手手套「界內側」避開跑者',
    question: '六局上平手、一人出局滿壘，打者打出一壘滾地球，你接球後聽到捕手大喊「本壘！」。傳給本壘時要注意不要打到衝回本壘的三壘跑者，球要傳向哪裡？',
    options: [
      '傳向本壘板內側（靠近草皮側），給捕手清楚接球並立刻踩本壘板（3-2-3 雙殺）',
      '丟在三壘跑者臉上',
      '用滾的滾回去',
      '高高拋上天'
    ],
    correctIndex: 0,
    explanation: '滿壘傳本壘捕手只要踩本壘就封殺！把球傳在靠近內野草皮側的捕手胸口，既避開跑者，又讓捕手能順勢接球踩本壘再傳回一壘！'
  },
  {
    id: '1B-30', position: '1B', title: '如果已經「兩人出局」一壘有人，一壘手接到一壘滾地球',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '兩出局一壘方向滾地球' }, concept: '兩人出局直接踩一壘就好，不要多傳二壘增加失誤風險',
    question: '兩人出局、一壘有人，打者打出一壘滾地球，你輕鬆接到了！離一壘只有幾步，此時要？',
    options: [
      '硬要傳二壘給游擊手',
      '自己直接跑去踩一壘壘包，抓下第 3 個出局數就結束半局了！',
      '傳給投手再傳一壘',
      '跑去觸殺三壘手'
    ],
    correctIndex: 1,
    explanation: '已經兩人出局了，不需要雙殺！自己踩一壘最穩、零風險，抓下第 3 個出局數就能開心地跑回休息區準備進攻囉！'
  },
  {
    id: '1B-31', position: '1B', title: '投手投出大暴投，一壘手需要做什麼嗎？',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '暴投漏到本壘後方，一壘跑者衝二壘' }, concept: '大聲提醒捕手跑者有沒有跑，並守好一壘或防範過頭',
    question: '一壘有跑者，投手投出大暴投漏到本壘後面，一壘跑者立刻拔腿狂奔衝向二壘！一壘手在場上看到，應該？',
    options: [
      '蹲在一壘發呆',
      '大聲提醒「跑二壘！跑二壘！」讓捕手與二壘補位隊友知道跑者動向，並留意打者會不會趁機多跑',
      '跑去跟捕手一起撿球',
      '對著投手大叫'
    ],
    correctIndex: 1,
    explanation: '捕手轉身去撿球時看不到跑者已經跑多遠，一壘手大喊「二壘！」就能幫捕手判斷要不要傳！'
  },
  {
    id: '1B-32', position: '1B', title: '內野手傳一壘的球落地彈起，打跑者剛好同時到壘包',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'SS', label: '接近的內野滾地球傳一壘' }, concept: '伸出雙手或單手完全伸直，早一點碰到球就早一毫秒出局',
    question: '面對一個跟跑者幾乎同時到一壘的傳球，一壘手把踩壘腳貼好內側、另一隻腳朝來球大力往前伸展，這樣有什麼好處？',
    options: [
      '純粹看起來比較帥',
      '手臂往前多伸出去幾十公分，就能早一瞬間接到球！在接近的判決中常能讓裁判喊出「Out！」',
      '比較容易跌倒',
      '可以擋住跑者'
    ],
    correctIndex: 1,
    explanation: '棒球是比零點幾秒的運動！踩住壘包往前伸展接球，就像把一壘壘包往前延伸了半公尺，讓你在跑者踩壘前先接到球！'
  },
  {
    id: '1B-33', position: '1B', title: '左打者上場時一壘手的守備位置調整',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'none', from: '1B', to: '1B', label: '面對強打的左打者' }, concept: '左打者容易拉打向一壘方向，應稍微靠近一壘邊線並往後退一點點防強襲球',
    question: '輪到對方力氣很大的「左打者」上場打擊，壘上沒人。左打者常把球拉打向一壘方向，這時一壘手站位可以微調哪裡？',
    options: [
      '站得比投手丘還前面',
      '站得比平常更靠近一壘邊線並稍微退後一點（看教練指示），才有足夠反應時間接強襲球並守住線邊長打',
      '跑去三壘幫忙守',
      '站到右外野草皮最深處'
    ],
    correctIndex: 1,
    explanation: '右打者常打去三壘，左打者常打來一壘！面對強力左打者稍微靠近線邊並退深一兩步，能多一點反應時間擋住強襲球，也不怕線邊的二壘安打！'
  },
  {
    id: '1B-34', position: '1B', title: '比賽進入最後一局，一壘有跑者且領先很多分',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '6局上・領先 6 分',
    ball: { type: 'none', from: '1B', to: '1B', label: '大幅領先時一壘有人' }, concept: '領先很多分時不用黏在一壘防盜壘，守後面抓出局數最重要',
    question: '六局上我們領先 6 分、無人出局一壘有人。這時候一壘手需要緊貼在一壘壘包上牽制跑者嗎？',
    options: [
      '一定要貼緊緊',
      '不用！領先很多分時直接站在「一壘後方守備位置」，專心攔滾地球抓出局數就對了，就算跑者盜上二壘也無所謂',
      '跑去休息區喝水',
      '站在二壘壘包'
    ],
    correctIndex: 1,
    explanation: '領先很多分時，對方的盜壘不會影響輸贏，我們唯一要做的就是把「最後 3 個出局數」安全抓下來！退後站穩防線才是最聰明的守備！'
  },
  {
    id: '1B-35', position: '1B', title: '高飛球在邊線附近，到底算界內還是界外？',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一壘邊線上的高飛球' }, concept: '只要球沒落地前接殺，不管在界內還是界外都算出局！',
    question: '打者打出一壘邊線附近的高飛球，你追過去接殺時，一隻腳踩在界外區、一隻腳踩在界內區，最後把球穩穩接進手套。這球算出局嗎？',
    options: [
      '不算，因為腳踩界外',
      '算出局！只要在球落地前直接接殺，不管你在界內還是界外都算接殺出局！',
      '要重新打',
      '算一壘安打'
    ],
    correctIndex: 1,
    explanation: '只要球「沒有先落地」，不管守備員跑到界外區多遠把球接進手套，一律算接殺出局喔！'
  },
  {
    id: '1B-36', position: '1B', title: '如果一壘邊線上的高飛球「很明顯在界外」且三壘有跑者',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '很深的界外飛球，三壘有跑者' }, concept: '這球接殺會讓三壘跑者 Tag up 回本壘得分嗎？',
    question: '六局下平手（再失 1 分就再見輸球）、一人出局三壘有人，打者打出一顆很深很遠的「一壘界外高飛球」，你跑去界外深處接得到，但接殺後離本壘超遠、三壘跑者一定會跑回本壘得分！你應該？',
    options: [
      '一定接殺送對方再見分',
      '如果球「明顯在界外」且接殺一定會失掉致命再見分，可以故意「不接讓它落地球變界外」（但若是兩人出局就一定要接！）',
      '接起來丟給觀眾',
      '跑去跟三壘跑者賽跑'
    ],
    correctIndex: 1,
    explanation: '哇，這是高年級也會考的進階觀念！兩人出局時接殺直接結束當然要接；但如果是「平手最後一局、一人出局三壘有人」，在深遠界外區接殺會讓對方 Tag up 回本壘再見比賽，不如讓它變界外球再繼續對決打者！（一般情況下還是盡量接殺抓出局數喔！）'
  },
  {
    id: '1B-37', position: '1B', title: '二壘有人，右外野平飛球落地，一壘手跑去 Cut-off 卻沒接到',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'throw', from: 'RF', to: 'HP', label: '右外野傳本壘球太高飛過一壘手頭頂' }, concept: '捕手喊「放球」就讓球過去，若太高接不到也要讓開視線',
    question: '你擔任本壘 Cut-off（轉傳手），右外野手傳了一記很高的球飛過你的頭頂往本壘飛去，捕手也大喊「放球！」。這時你該做什麼？',
    options: [
      '原地跳起來亂摸一下把球打歪',
      '不要伸手碰球，蹲低讓開讓捕手看得清楚來球，並立刻轉頭看打者有沒有偷跑二壘',
      '跑回一壘坐下',
      '背對本壘'
    ],
    correctIndex: 1,
    explanation: '捕手喊「放球」代表他要直接在本壘接球觸殺！這時候千萬不能伸手去碰，立刻蹲低讓開視線，並提醒隊友注意打者！'
  },
  {
    id: '1B-38', position: '1B', title: '當一壘手接到不規則彈跳球時的第一反應',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘滾地球撞到壘包邊緣彈高' }, concept: '用身體擋住球，就算掉在腳邊也還來得及',
    question: '打者打出強襲球往你過來，突然打到小石頭彈向你的胸口。這時候要怎麼做？',
    options: [
      '閉眼閃開讓球滾去右外野',
      '縮下巴保護臉，用胸口把球擋在面前掉在腳邊，撿起來一樣能傳或自己踩一壘出局！',
      '轉身跑走',
      '跳起來躲開'
    ],
    correctIndex: 1,
    explanation: '國小比賽常常因為場地有一點不平而出現不規則彈跳！記住「縮下巴護臉、胸口擋球」，只要球沒有穿過去，打者跑得再快都來得及抓到他！'
  },
  {
    id: '1B-39', position: '1B', title: '一壘有人時投手牽制，一壘跑者沒回來跑向二壘了！',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '投手牽制一壘，跑者直接往二壘衝' }, concept: '穩穩接住牽制球再追趕跑者並傳給二壘補位隊友',
    question: '投手牽制一壘抓到跑者離壘過遠，跑者乾脆直接拔腿往二壘衝！你接到投手的牽制球後應該？',
    options: [
      '太緊張直接把球亂丟向二壘',
      '先穩穩接住球，高舉持球手往二壘方向追過去逼他，看清楚二壘補位的游擊手或二壘手舉手接應再傳過去觸殺！',
      '踩一下一壘壘包就以為他出局了',
      '原地哭泣'
    ],
    correctIndex: 1,
    explanation: '跑者往二壘跑的時候「不是強迫進壘」，所以踩一壘沒用，一定要「把球傳去二壘夾殺或觸殺他」！別慌，拿穩球追上去看清楚隊友再傳！'
  },
  {
    id: '1B-40', position: '1B', title: '一壘手接高飛球時和二壘手相撞的預防',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '一二壘間後方高飛球' }, concept: '大聲喊聲溝通（「My ball!」或「你接！」）',
    question: '打者打出一壘後方、一二壘之間的高飛球，你往後跑、二壘手往旁邊跑、右外野手往前衝。三個人都想接這顆球，怎麼樣才不會撞在一起？',
    options: [
      '大家都不說話比誰衝得快',
      '聽從大聲喊「My ball!」的人（通常是正面迎球的外野手最優先），沒接的人立刻大喊「你接！」並煞車讓開',
      '三個人一起跳起來接',
      '全部停下來不接'
    ],
    correctIndex: 1,
    explanation: '喊聲是球場上最重要的安全帶！外野手正面跑過來視野最好，只要右外野手喊「My ball!」，一壘手跟二壘手就立刻煞車閃開！'
  },
  {
    id: '1B-41', position: '1B', title: '一壘手用哪隻手戴手套最適合？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '基本觀念',
    ball: { type: 'none', from: '1B', to: '1B', label: '一壘手守備手套特性' }, concept: '了解一壘手手套（一壘審/一壘手套）的特色',
    question: '有些專業的一壘手會使用特別長、沒有分開手指縫隙的「一壘手手套（First Baseman Mitt）」，主要是為了什麼？',
    options: [
      '看起來比較大隻',
      '手套面積更大、口袋更深，特別適合接住內野手傳來的彈跳球和伸展接球！',
      '比較重可以練肌肉',
      '比較好拿來打擊'
    ],
    correctIndex: 1,
    explanation: '一壘手手套特別長且沒有指縫，就像一個大網子一樣，接隊友傳偏或挖地瓜的球特別好用！但國小社區棒球如果用一般內野手套只要接得穩也很棒喔！'
  },
  {
    id: '1B-42', position: '1B', title: '面對一壘打跑者跑在界內草皮上妨礙傳球',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'HP', label: '捕手撿短打球準備傳一壘' }, concept: '捕手傳一壘時，一壘手要給目標讓跑者在規定跑道內',
    question: '打者點出短打球，捕手衝上去撿球準備傳一壘，一壘手踩在一壘壘包內側接球，結果打跑者故意跑在界內撞到傳來的球。這種狀況一般會怎麼做？',
    options: [
      '打跑者跑在三呎線外干擾守備會被判「妨礙守備出局」',
      '一壘手出局',
      '捕手出局',
      '算全壘打'
    ],
    correctIndex: 0,
    explanation: '打者跑向一壘後半段時，必須跑在邊線外側的「跑壘通道（三呎線）」內！一壘手只要踩在界內側伸出手套給捕手傳，就算跑者跑進界內擋球，裁判也會判打者妨礙出局！'
  },
  {
    id: '1B-43', position: '1B', title: '無人出局一壘有人，一壘手接獲左打者強勁平飛球時已跨出兩步',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '接殺一壘平飛球' }, concept: '回踩壘包抓雙殺前先看清楚跑者位置',
    question: '你跳起來漂亮接殺一顆一壘平飛球，但自己往二壘方向跳了兩步！這時看見一壘跑者正慌張地往一壘跑回去，你應該？',
    options: [
      '直接衝回一壘踩壘包（因為跑者回一壘前踩到壘包就算出局，不用追著他觸殺！）',
      '站在原地對他笑',
      '把球傳給捕手',
      '先轉三圈再踩'
    ],
    correctIndex: 0,
    explanation: '只要比跑者先回到一壘並踩到壘包，就能封殺回不去的一壘跑者完成雙殺！這是最快、最不容易傳失誤的方法！'
  },
  {
    id: '1B-44', position: '1B', title: '左投牽制一壘時，一壘手的動作配合',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局下・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '左投手牽制一壘' }, concept: '左投手面對一壘更容易牽制，一壘手隨時準備接球',
    question: '如果你們的投手是「左投手」（面對一壘看得很清楚），一壘有跑者時，一壘手要特別注意什麼？',
    options: [
      '可以閉眼睛休息',
      '隨時把手套舉在胸前準備好接球！因為左投手隨時可能把球牽制過來抓離壘的跑者',
      '站在二壘旁邊',
      '背對投手丘'
    ],
    correctIndex: 1,
    explanation: '左投手踏上投手板就是正面對著一壘！一壘手一定要目不轉睛盯著左投手的動作，手套隨時準備接牽制球，才不會被自己的投手球丟到或漏接！'
  },
  {
    id: '1B-45', position: '1B', title: '兩人出局沒人在壘，對手打出內野沖天砲',
    outs: 2, bases: { first: false, second: false, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'P', label: '投手丘與一壘之間的超高飛球' }, concept: '大喊「My ball!」把高飛球接給位置更好的自己或隊友',
    question: '兩人出局，打者打出一顆飛得超級高、落在投手丘與一壘之間的高飛球。因為投手平常較少接高飛球，你離得近又看得清楚，應該？',
    options: [
      '叫投手自己接',
      '大聲喊「My ball! My ball!」衝過去穩穩雙手接殺，結束這局！',
      '讓給捕手跑這麼遠來接',
      '站著看球落地'
    ],
    correctIndex: 1,
    explanation: '內野的高飛球「誰喊聲最有把握誰接」！一壘手比投手更擅長接飛球，大膽喊聲衝過去接進手套，就是隊友最安心的依靠！'
  },
  {
    id: '1B-46', position: '1B', title: '打者擊出滾地球穿過二壘手，一壘手要注意打者跑一壘',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'RF', label: '穿越一二壘的右外野安打' }, concept: '打者跑過一壘時若沒拐向二壘受保護，若做出想跑二壘的動作就可以抓！',
    question: '打者打出一壘安打安全跑過一壘壘包後，如果不小心「往左邊（二壘方向）跨出了一步做試探」，一壘手這時拿到右外野回傳球可以幹嘛？',
    options: [
      '什麼都不能做，跑過一壘就是無敵的',
      '立刻跑過去「觸殺」他！因為只要他做出往二壘跑的動作就失去保護了，必須觸殺！',
      '請他回一壘',
      '把球丟掉'
    ],
    correctIndex: 1,
    explanation: '打者跑過一壘時只能「往右邊（界外側）」轉回來！如果他轉向內野二壘方向跨步試探，就代表他想衝二壘，一壘手拿到球可以直接觸殺他出局喔！'
  },
  {
    id: '1B-47', position: '1B', title: '換局守備前，一壘手的「幫忙熱身」任務',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '換局熱身',
    ball: { type: 'ground', from: 'SS', to: '1B', label: '內野手換局滾地球傳球熱身' }, concept: '用滾地球幫其他內野手熱身並熟悉場地彈跳',
    question: '每局剛上去守備、投手在練投時，一壘手拿著一顆練習球會把滾地球滾給三壘、游擊、二壘手再接他們傳回來的球。這個動作有什麼用？',
    options: [
      '純粹打發時間',
      '讓所有內野手活動筋骨、適應紅土草皮的彈跳，也讓自己練習踩壘接球的手感！',
      '讓大家跑累一點',
      '看誰丟得比較遠'
    ],
    correctIndex: 1,
    explanation: '別小看這短短幾十秒的內野滾球熱身！傳準一顆滾地球給隊友接，能幫全內野手找回接球手感，比賽才會少失誤！'
  },
  {
    id: '1B-48', position: '1B', title: '隊友傳來偏離一壘一點點的球（拉扯接球）',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'throw', from: '2B', to: '1B', label: '二壘手傳一壘稍微偏一壘線外側' }, concept: '先確認接得到再看腳有沒有踩到壘包',
    question: '二壘手傳來一顆稍微偏離一壘壘包的球，你勉強伸長手臂接到了，但腳好像離開一壘壘包一點點。這時候你該？',
    options: [
      '把球丟回去重傳',
      '接住球後馬上用腳回踩一壘壘包（或在跑者還沒過去前觸殺他），盡快補踩確認出局！',
      '假裝有踩到',
      '站在原地不動'
    ],
    correctIndex: 1,
    explanation: '有時候接球瞬間腳離壘了，但只要打跑者還沒踩到一壘前，一壘手馬上補踩一下壘包一樣算出局！千萬不要接完球就呆住喔！'
  },
  {
    id: '1B-49', position: '1B', title: '隊友傳暴傳沒接到時，該怎麼安慰自己與隊友？',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '4局上・落後 1 分',
    ball: { type: 'throw', from: '3B', to: '1B', label: '挖地瓜暴傳不小心漏掉了' }, concept: '失誤後立刻忘掉，大喊鼓勵隊友抓下一球',
    question: '三壘手傳來一顆超難接的大挖地瓜，你拼命去撈還是沒接到讓跑者上壘了。這時一壘手最好的態度是？',
    options: [
      '對著三壘手生氣喊「你傳什麼爛球！」',
      '拍拍手套對三壘手喊「沒關係！下一球再來，我會幫你接住！」保持球隊的好氣氛',
      '把手套摔在地上',
      '不跟三壘手說話'
    ],
    correctIndex: 1,
    explanation: '沒有人會故意傳偏！在社區棒球隊裡，隊友間互相鼓勵「沒關係，下一球抓回來！」是最棒的運動精神，大家心情穩了下一球就能雙殺！'
  },
  {
    id: '1B-50', position: '1B', title: '一壘手在社區棒球隊的關鍵價值',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '賽後總結',
    ball: { type: 'none', from: '1B', to: '1B', label: '一壘手是內野的最後一道防線' }, concept: '幫內野手接住每一顆傳向一壘的球',
    question: '為什麼教練常說「好的內野需要一個可靠的一壘手」？',
    options: [
      '因為一壘手離休息室最近',
      '因為三壘、游擊、二壘、投手和捕手都要把球傳向一壘！一壘手接球穩，全隊的傳球失誤就會少一半以上！',
      '因為一壘手可以不用跑步',
      '因為一壘手是裁判的好朋友'
    ],
    correctIndex: 1,
    explanation: '內野超過七成的出局數都是在一壘完成的！當一壘手像一塊大磁鐵一樣把隊友的傳球通通吸進手套裡，全隊的守備都會充滿信心！'
  }
);
