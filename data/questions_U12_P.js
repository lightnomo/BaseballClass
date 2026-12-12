QUESTIONS.push(
  {
    id: 'P-U12-1', level: 'advanced', position: 'P', title: '突破僵局制（無人出局一二壘有人）強迫短打防禦',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '7局上突破僵局・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '突破僵局一二壘有人，打者擺出短棒' }, concept: 'U12 突破僵局短打：聽捕手口令先抓三壘領先跑者，來不及再抓一壘',
    question: 'U12 延長賽突破僵局（無人出局一二壘有人），打者點出投手前中等速度的短打球。你下丘撿球時背對所有壘包，應該如何決定傳球目標？',
    options: [
      '固定直接轉身傳向二壘，先封殺推進的一壘跑者',
      '無論跑者速度如何，優先自己持球跑去踩一壘最穩',
      '立刻聽捕手大喊的口令，有機會就傳三壘給補位的游擊手，來不及再傳一壘',
      '先轉身假裝傳三壘嚇阻跑者，再改傳二壘抓雙殺'
    ],
    correctIndex: 2,
    explanation: 'U12 突破僵局無人出局一二壘有人時，守備方常採用 Wheel Play 由游擊手補三壘。捕手面向全場能判斷二壘跑者起跑速度，聽捕手喊「三壘」抓領先跑者是最有機會守住零失分的關鍵；若喊一壘就果斷傳一壘。'
  },
  {
    id: 'P-U12-2', level: 'advanced', position: 'P', title: '強迫取分（Suicide Squeeze）發生時的下丘傳球',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '三壘跑者在投球出手前起跑，打者點出短打' }, concept: '強迫取分：下丘接球後用低手快速拋傳給本壘，不能直立拉弓慢傳',
    question: '六局下平手、一人出局三壘有人，對手發動「強迫取分」！三壘跑者在投球瞬間衝向本壘，打者點出投手前短打球。你衝下去撿到球時距離本壘只有 6 公尺，該怎麼處理？',
    options: [
      '先傳給一壘手刺殺打者，再由一壘手長傳回本壘',
      '迅速站直身體轉向本壘，拉弓用標準肩上姿勢全力傳球',
      '壓低重心順勢用低手快速拋傳（Flip）送到捕手手套前緣，並讓開路線',
      '自己拿著球直接跑回本壘板踩壘封殺三壘跑者'
    ],
    correctIndex: 2,
    explanation: '強迫取分就是比零點幾秒！站直拉弓傳球絕對來不及，壓低重心順著往前衝的力量低手快速撥傳給本壘捕手才有機會觸殺；此外只有三壘有人時本壘不是封殺狀態，不能只踩本壘。'
  },
  {
    id: 'P-U12-3', level: 'advanced', position: 'P', title: '一三壘有人雙盜壘：投手「假牽制」還是「退板」？',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '5局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '2B', label: '一壘跑者提前起跑想誘使投手犯規或傳二壘' }, concept: '踏在投手板上不能假傳一壘，必須先退離投手板再轉身看三壘、處理一壘跑者',
    question: '一人出局一三壘有人，你踏上投手板拿好球時，一壘跑者突然提前起跑想騙你出手！為了避免被抓「投手犯規（Balk）」又能有效防守雙盜壘，正確動作是？',
    options: [
      '踏在投手板上迅速轉身對一壘做假傳動作，再立刻轉傳三壘',
      '先將投球動作抬腳做到一半停住，確認三壘跑者沒動再傳二壘',
      '先用軸心腳往後明確退離投手板，變成野手後先看住三壘再處理一壘跑者',
      '直接從投手板上跨向本壘方向，同時順手把球傳給二壘手'
    ],
    correctIndex: 2,
    explanation: 'U12 正式少棒賽已有嚴格的投手犯規規則！踏在板上假傳一壘、投球做到一半停住、或腳跨向本壘卻傳向二壘都會被判 Balk（直接送三壘跑者得分！）。先退離投手板就能自由看三壘或傳球了。'
  },
  {
    id: 'P-U12-4', level: 'advanced', position: 'P', title: '一壘手撲接一壘方向強襲球後的補位時機',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘手往右撲接強襲球' }, concept: 'Pitcher Fielding Practice (PFP)：跑向一壘線外側平行進壘並給出清楚接球目標',
    question: '打者擊出一二壘間強勁滾地球，一壘手飛撲攔下球但人倒在紅土上。此時已經跑向一壘補位的投手，踩壘前應注意什麼？',
    options: [
      '全力斜線直線衝到白色壘包正中央，以最快速度踩壘',
      '沿一壘界內側平行線減速踩小碎步，舉高雙手對著一壘手接球踩壘',
      '跑到二壘壘包附近接應，讓二壘手跑進一壘接球',
      '先跑到一壘後方界外區等球，確定一壘手爬起來再進壘'
    ],
    correctIndex: 1,
    explanation: '一壘手倒在地上傳球時角度很低，若投手斜線衝太快容易接不到球或與跑者相撞！沿一壘邊線平行減速、舉高雙手當目標、接球踩白色壘包內側再閃開才是最標準的 PFP。'
  },
  {
    id: 'P-U12-5', level: 'advanced', position: 'P', title: '一二壘有人時「牽制二壘」卻沒人補位',
    outs: 1, bases: { first: true, second: true, third: false }, inningContext: '4局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '2B', label: '投手轉身牽制二壘（Inside Move）' }, concept: '踏板轉身對準二壘做假牽制不丟出去是合法的，絕不丟向無人壘包',
    question: '一二壘有人，你和游擊手約定好「數 2 秒後轉身牽制二壘」。當你轉身面向二壘時，發現游擊手被跑者晃到還沒進壘包，你應該？',
    options: [
      '立刻扣住球不傳，因為踏板面向二壘做假牽制不丟出是合法的',
      '照樣將球平傳向二壘壘包上方，提醒游擊手趕快撲過去接',
      '迅速改傳給一壘手抓離壘的一壘跑者，避免浪費轉身動作',
      '直接把球傳給中外野手，請他往前進二壘接應'
    ],
    correctIndex: 0,
    explanation: 'U12 規則重點：投手面向二壘做假牽制（沒丟出去）是完全合法的（只有一壘和三壘不能假傳）。看到沒人補位就扣住球不丟，一旦丟向空壘就會暴傳到中外野！'
  },
  {
    id: 'P-U12-6', level: 'advanced', position: 'P', title: '面對「打者假短打真揮擊（Slash）」',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '打者收打揮出強襲球' }, concept: '保持安全守備距離，投完球絕不盲目往前衝',
    question: '一壘有人，打者提早擺出短棒，但在 U12 比賽對手常使用「收打（Fake bunt, slash）」！為了兼顧安全與防短打，投手投完球應？',
    options: [
      '刻意蹲低並轉身背對本壘，避免臉部被強襲球打到',
      '球一離手就全力衝向本壘前 5 公尺處，縮短撿球距離',
      '投完球立刻往一壘方向移動，把本壘前短打全部交給捕手',
      '投完球雙腳落地定在投手丘前緣護住胸臉，確認點出來再下丘'
    ],
    correctIndex: 3,
    explanation: '「投完球先定住、確認點出來再衝」是保護投手最重要的觀念！盲目往前衝遇到收打強襲球完全沒有反應時間，非常危險。'
  },
  {
    id: 'P-U12-7', level: 'advanced', position: 'P', title: '滿壘無人出局，「投手前滾地球」的雙殺順序',
    outs: 0, bases: { first: true, second: true, third: true }, inningContext: '5局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '滿壘時投手前滾地球' }, concept: '1-2-3 雙殺：先傳本壘（封殺三壘跑者）再由捕手傳一壘',
    question: '五局下平手、無人出局滿壘，打者擊出投手正面滾地球，你衝上前穩穩接住。這時候最標準、能同時守住分數又抓雙殺的路線是？',
    options: [
      '先傳給二壘手啟動 1-4-3 雙殺，因為二壘離你最近最好傳',
      '立刻傳向本壘讓捕手踩本壘封殺，再轉傳一壘完成 1-2-3 雙殺',
      '先傳給三壘手踩三壘抓二壘跑者，再由三壘手長傳一壘',
      '直接轉身傳一壘刺殺打者，再由一壘手傳本壘觸殺三壘跑者'
    ],
    correctIndex: 1,
    explanation: '滿壘時本壘也是強迫進壘！投手接球正面對著本壘，先傳給捕手踩本壘（1-2-3 雙殺）既能直接阻斷這分，捕手又能清楚面對一壘傳過去抓雙殺，一舉兩得！'
  },
  {
    id: 'P-U12-8', level: 'advanced', position: 'P', title: '左外野安打一壘跑者衝三壘時的補位',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局上・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打，一壘跑者衝三壘' }, concept: '球在左半邊且威脅三壘時，左外野手正在追球，投手補位三壘後方',
    question: '一人出局一壘有人，打者打出左外野邊線安打，一壘跑者衝向三壘。左外野手正在追球無法補三壘，此時沒有轉傳任務的投手應該移動到哪裡？',
    options: [
      '移動到三壘後方延長線（與左外野傳球成直線）補位防暴傳',
      '站在投手丘與三壘之間的中線，準備當左外野的轉傳手',
      '跑去一壘壘包看管打者，防止打者繞過一壘偷跑二壘',
      '留在投手丘蹲低，避免擋住游擊手與三壘手之間的視線'
    ],
    correctIndex: 0,
    explanation: '左外野手自己去追球時，三壘後方是空的！聰明的投手會根據「球最後會傳向哪個有威脅的壘包」去補位，這球傳三壘就要補三壘後方延長線！'
  },
  {
    id: 'P-U12-9', level: 'advanced', position: 'P', title: '兩出局二壘有人，不死三振暴投滾遠的指揮',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '第三好球挖地瓜彈到護網，二壘跑者衝三壘、打者衝一壘' }, concept: '衝去補位本壘並大喊提醒捕手優先傳一壘抓打者',
    question: '兩人出局二壘有人，你的第三好球提前落地彈到本壘後方護網，打者衝向一壘、二壘跑者也趁機往三壘衝。你衝往本壘補位時，應大喊提醒捕手傳哪裡？',
    options: [
      '大喊「傳三壘！」，先抓跑在最前面的二壘跑者',
      '大喊「傳二壘！」，阻止打者藉機連繞兩個壘包',
      '大喊「傳本壘給我！」，先守住本壘再決定怎麼傳',
      '大喊「傳一壘！」，只要抓到打者就是第 3 出局直接結束'
    ],
    correctIndex: 3,
    explanation: '兩人出局時只要解決「強迫跑向一壘的打者」就立刻結束這半局！打者才剛起步離一壘還遠，傳一壘刺殺打者最簡單（且二壘跑者就算繞回本壘也不算分）。'
  },
  {
    id: 'P-U12-10', level: 'advanced', position: 'P', title: '一三壘有人時踏板對一壘做假牽制',
    outs: 2, bases: { first: true, second: false, third: true }, inningContext: '5局上・平手',
    ball: { type: 'none', from: 'P', to: '1B', label: '一三壘有人，防止雙盜壘' }, concept: '踏板時不能對一壘假牽制（Balk），必須先退板才能假動作',
    question: '一三壘有人，你想用假動作嚇一壘跑者再轉頭抓偷跑的三壘跑者。在「踏著投手板」時，可以直接對一壘做假傳動作（球不丟出去）嗎？',
    options: [
      '可以，只要前腳明確跨向一壘方向就可以假傳不丟',
      '只要是兩人出局就可以假傳，無人或一人出局才不行',
      '只有左投手面向一壘時可以做假牽制，右投手不行',
      '不行，踏板時對一壘或三壘假牽制不傳球會被判投手犯規'
    ],
    correctIndex: 3,
    explanation: 'U12 比賽規則極重要：踏在投手板上時，對「一壘」和「三壘」做牽制動作「一定要把球傳出去」，否則就是 Balk（直接送三壘跑者回本壘得分）！想假動作一定要先退離投手板。'
  },
  {
    id: 'P-U12-11', level: 'advanced', position: 'P', title: '二壘有人、一人出局，投手前滾地球的凍結跑者技巧',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '二壘有人，投手前滾地球' }, concept: 'Look the runner back：眼神逼退二壘跑者後再穩傳一壘',
    question: '一人出局二壘有人，打者擊出投手正面滾地球，你接球同時看見二壘跑者離二壘好幾步想衝三壘！這時最好的處理順序是？',
    options: [
      '不看二壘跑者直接以最快速度傳一壘，讓一壘手再傳三壘',
      '直接用力把球傳給三壘手踩三壘封殺二壘跑者',
      '持球往二壘跑者方向眼神逼視（或假傳）將他逼回，再墊步傳一壘',
      '放棄傳一壘，拿著球直線追著二壘跑者回二壘觸殺'
    ],
    correctIndex: 2,
    explanation: '只有二壘有人時三壘不是封殺！先把二壘跑者眼神釘回二壘再穩傳一壘，變成兩人出局二壘有人，對手想用高飛球推進就沒機會了！'
  },
  {
    id: 'P-U12-12', level: 'advanced', position: 'P', title: '右外野深遠長打時的動態補位路線',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野深遠二壘安打，一壘跑者繞過二壘' }, concept: '先移動至三壘後方保護，若跑者繞過三壘衝本壘立刻轉往本壘後方',
    question: '無人出局一壘有人，打者打出右外野深遠長打，一壘跑者才剛過二壘。此時投手移動補位時，應該如何根據跑者動態調整站位？',
    options: [
      '先跑去一壘後方補位，等打者過一壘後再跑回投手丘',
      '留在投手丘後方 3 公尺處蹲低，避免擋到一壘手的 Cut-off 視線',
      '直接跑到二壘壘包旁邊，隨時準備接外野手回傳的彈跳球',
      '先往三壘與本壘間的後方移動，跑者過三壘衝本壘就立刻轉往本壘後方'
    ],
    correctIndex: 3,
    explanation: '高水準的投手補位是「動態的」！先介於三壘和本壘後方之間預先啟動，跑者停三壘就保護三壘、衝本壘就立刻退往本壘後方！'
  },
  {
    id: 'P-U12-13', level: 'advanced', position: 'P', title: '接球準備傳一壘卻發現一壘壘包是空的',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '一壘手誤以為是短打衝太前，一壘壘包沒人' }, concept: '不能盲目傳向無人壘包，自己持球跑向一壘或確認二壘手進壘',
    question: '打者打出偏向投手左側的慢滾地球，一壘手衝太前面導致一壘壘包剛好沒人！你撿到球抬頭一看一壘空空的，該怎麼辦？',
    options: [
      '絕對不出手！立刻自己持球衝向一壘踩壘，或確認二壘手到位再傳',
      '趕快把球傳給二壘手，請二壘手接球後再跑去踩一壘',
      '把球輕拋到一壘壘包上方，讓衝回來的一壘手邊跑邊接',
      '立刻傳給捕手，請捕手從本壘跑過去觸殺打者'
    ],
    correctIndex: 0,
    explanation: '「沒看到接球目標，球絕不出手！」如果盲目把球丟向沒人的一壘，打者就直接跑上二壘三壘了。自己衝過去踩壘或確認二壘手進壘再傳才正確！'
  },
  {
    id: 'P-U12-14', level: 'advanced', position: 'P', title: '兩人出局故意保送形成滿壘的守備優勢',
    outs: 2, bases: { first: true, second: true, third: true }, inningContext: '6局上・領先 1 分',
    ball: { type: 'none', from: 'P', to: 'HP', label: '故意四壞形成兩出局滿壘' }, concept: '每個壘包都是強迫封殺，抓第 3 個出局數更簡單',
    question: '教練下達故意四壞形成「兩人出局滿壘」抓下一棒。形成滿壘後，投手與全隊在守備端有什麼實質優勢？',
    options: [
      '三壘跑者不能趁高飛球接殺後起跑衝向本壘得分',
      '捕手只要接到第三好球就算漏掉，打者也沒有不死三振的權利',
      '內野手可以全部退到外野草皮守備，完全不需要守住壘包',
      '一、二、三、本壘都有強迫封殺，內野滾地球踩最近壘包就結束'
    ],
    correctIndex: 3,
    explanation: '滿壘時四個壘包都是封殺（Force Out），所有內野手抓第 3 個出局數都變得超級簡單！知道這個優勢就能更有自信地進攻好球帶。'
  },
  {
    id: 'P-U12-15', level: 'advanced', position: 'P', title: '踏在投手板上時手滑掉球的規則判定',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '4局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '在投手板上不小心手滑掉球' }, concept: '踏在投手板上手滑掉球，壘上有人時會被判投手犯規',
    question: '一或三壘有跑者時，你站在投手板上雙手合球，結果球不小心從手套滑掉在腳邊的投手丘上！在 U12 少棒正式規則中，這會被判什麼？',
    options: [
      '只要踏在投手板上掉落，裁判就會判投手犯規（Balk）讓跑者進壘',
      '只要沒滾出投手丘圓圈外就不算犯規，可以繼續投球',
      '判為一顆壞球，但壘上跑者不可推進',
      '因為不是故意的，裁判會喊暫停讓你撿起來重投'
    ],
    correctIndex: 0,
    explanation: '所以在踏上投手板前一定要先擦乾手、握穩球再合球！如果不小心覺得汗滑滑的，先往後退離投手板再整理球就不會犯規。'
  },
  {
    id: 'P-U12-16', level: 'advanced', position: 'P', title: '一三壘有人左投手牽制一壘後的警戒',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: '1B', label: '左投手牽制一壘抓跑者' }, concept: '一旦一壘夾殺開始，投手要喊提醒「看三壘」並準備補本壘',
    question: '一三壘有人，你是左投手牽制一壘，一壘跑者中計直接往二壘衝，此時三壘跑者也蠢蠢欲動！你把球傳給一壘手後，這時應該？',
    options: [
      '大喊提醒隊友「看三壘！」，並隨時準備補位本壘防三壘跑者偷跑',
      '立刻衝向一二壘之間加入夾殺，用最快速度協助觸殺一壘跑者',
      '退回投手板準備下一球，把夾殺完全交給內野四位隊友',
      '直接跑去一壘壘包踩好，防止一壘跑者折返安全回壘'
    ],
    correctIndex: 0,
    explanation: '一三壘有人抓一壘跑者夾殺時，對手最常趁內野把球傳去二壘的瞬間讓三壘跑者偷跑本壘！投手大喊提醒並保護本壘是關鍵。'
  },
  {
    id: 'P-U12-17', level: 'advanced', position: 'P', title: '飛過頭頂的高彈跳球與後方游擊手的配合',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '飛過投手頭頂的高彈跳球' }, concept: '跳起來絕對接不到時立刻縮身讓開，交給後面游擊手抓雙殺',
    question: '無人出局一壘有人，打者擊出飛過你頭頂的高彈跳球，跳起來勉強只碰得到指尖，後面游擊手已經準備好要接了。這時你應該？',
    options: [
      '全力跳起用手套指尖拍一下，至少把球拍慢下來',
      '立刻往二壘方向跑，幫游擊手擋住一壘跑者的滑壘路線',
      '大喊叫二壘手衝過來跟你一起在投手丘後面攔截',
      '迅速蹲低讓開視線，讓後方的游擊手穩穩接球啟動 6-4-3 雙殺'
    ],
    correctIndex: 3,
    explanation: '被指尖拍歪的球會變成內野安打，原本可以 6-4-3 雙殺直接變無人出局一二壘有人！信任後方的中線內野手非常重要。'
  },
  {
    id: 'P-U12-18', level: 'advanced', position: 'P', title: '短打球點向一壘側，投手自己下丘撿起後',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '投手丘右側短打球' }, concept: '一壘手衝前時，補位在一壘等球的是二壘手',
    question: '短打球點在投手丘右前方，一壘手已經衝上來但慢了一步，你衝下去先喊「My ball!」把球撿起來，此時捕手喊「一壘！」。一壘壘包上應該是誰在等你傳球？',
    options: [
      '已經折返跑回一壘壘包內側的「一壘手」',
      '從右外野衝進內野幫忙補位的「右外野手」',
      '從游擊區穿過投手丘後面補位過來的「游擊手」',
      '從一二壘間快速補位進駐一壘的「二壘手」'
    ],
    correctIndex: 3,
    explanation: '短打防守輪轉中，一壘手只要衝前，二壘手就一定會去一壘補位（游擊手補二壘）！傳球時找清楚已經就位的二壘手胸口。'
  },
  {
    id: 'P-U12-19', level: 'advanced', position: 'P', title: '三本之間夾殺時，捕手離開本壘追跑者',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '5局上・領先 1 分',
    ball: { type: 'throw', from: 'C', to: '3B', label: '三本之間夾殺' }, concept: '當捕手追出去且本壘變空時，投手立刻衝向本壘板補位',
    question: '三壘跑者離壘太遠被捕手發現，捕手拿球把跑者往三壘趕過去，此時「本壘板完全沒人守」！投手這時候該去哪裡？',
    options: [
      '立刻衝到本壘板前面補位接應，防止跑者折返衝本壘',
      '衝向三壘後方延長線補位，防止三壘手接球時漏到左外野',
      '站在投手丘上保持警戒，等他們夾殺結束再接回傳球',
      '跑去一壘與二壘之間，提醒其他隊友注意不要讓打者偷跑'
    ],
    correctIndex: 0,
    explanation: '夾殺時每個壘包兩端都要有人輪替補位！捕手離開本壘去追跑者時，投手就是離本壘最近的補位者，一定要馬上進本壘。'
  },
  {
    id: 'P-U12-20', level: 'advanced', position: 'P', title: '兩人出局一壘有人，右外野安打跑者衝三壘時投手補位',
    outs: 2, bases: { first: true, second: false, third: false }, inningContext: '4局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打，一壘跑者衝三壘' }, concept: '左外野手補三壘後方，投手保護本壘後方（避免與左外野重疊）',
    question: '兩人出局一壘有人，打者打出右外野安打，一壘跑者繞過二壘衝向三壘（左外野手已經去三壘後方補位了）。這時投手最聰明的站位是？',
    options: [
      '也衝去三壘後方跟左外野手站在一起，增加接球面積',
      '移動到本壘後方或本三之間準備，保護本壘並當第二道防線',
      '跑去一壘壘包看管打者，防止打者繞過一壘衝二壘',
      '跑到投手丘右側準備擔任一壘手的備援 Cut-off'
    ],
    correctIndex: 1,
    explanation: '團隊分工各司其職！左外野手已經去三壘後面了，所以投手去守好本壘後方（若跑者衝本壘或漏過三壘才有人接應），形成完美雙保險！'
  },
  {
    id: 'P-U12-21', level: 'advanced', position: 'P', title: '內野高飛必死球（Infield Fly）的溝通',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'P', label: '投手丘上空超高飛球，裁判宣告 Infield Fly' }, concept: '讓內野手接球，並大喊提醒打者已出局、漏接時跑者需觸殺',
    question: '無人出局一二壘有人，打者打出投手丘上空超高內野飛球，裁判舉手大喊「Infield Fly!」。此時一壘手跟游擊手都衝上來了，投手應該？',
    options: [
      '直接跑去踩一壘壘包，先封殺已經離壘的打者',
      '自己高高舉起手套喊「My ball!」，因為球就在投手丘上空',
      '若球沒接到落地，立刻大喊「傳二壘！抓雙殺！」',
      '大喊讓內野手接並退開，萬一沒接到則提醒跑者須觸殺'
    ],
    correctIndex: 3,
    explanation: 'U12 比賽常因為 Infield Fly 沒接到而整隊混亂！首先飛球讓內野手接最穩；萬一漏接，打者已經自動出局，所以跑者沒有強迫進壘義務，必須「觸殺」。'
  },
  {
    id: 'P-U12-22', level: 'advanced', position: 'P', title: '四壞球保送後的活球警戒',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'none', from: 'P', to: 'HP', label: '保送打者上壘，一壘跑者走去二壘' }, concept: '保送仍是活球，接回傳球後盯緊跑者確定停妥才回投手板',
    question: '一壘有人時投出四壞球保送，原一壘跑者慢跑去二壘。在 U12 比賽裡有些球隊會下達「保送後直接偷跑三壘」戰術！投手該怎麼防範？',
    options: [
      '保送後直接請一壘手把球拿去給二壘手觸殺跑者',
      '把球留在捕手那裡，叫捕手自己看住三壘和二壘',
      '先踩上投手板低頭整理紅土，裁判這時會保護守備方不讓跑者跑',
      '立刻接住捕手回傳球並眼神緊盯跑向二壘的跑者，確定他停穩才回板'
    ],
    correctIndex: 3,
    explanation: '保送時比賽沒有暫停（仍然是活球）！只要投手拿穩球看住二壘，跑者看到你盯著他就不敢造次了。'
  },
  {
    id: 'P-U12-23', level: 'advanced', position: 'P', title: '兩出局一三壘有人，不死三振的正確喊聲',
    outs: 2, bases: { first: true, second: false, third: true }, inningContext: '6局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '一壘跑者盜二壘同時捕手接不穩' }, concept: '兩人出局只要抓到打者（傳一壘或觸殺）就第 3 出局，三壘分數不算',
    question: '兩人出局一三壘有人，兩好球時一壘跑者盜二壘，打者揮棒落空但球挖地瓜彈在捕手面前！三壘跑者衝本壘、打者衝一壘。這時投手衝下丘大喊什麼最正確？',
    options: [
      '大喊「傳一壘！」，只要刺殺打者就是第 3 出局且三壘不算分',
      '大喊「傳本壘給我！」，先在本壘觸殺三壘跑者保住分數',
      '大喊「傳二壘！」，因為二壘手已經進二壘準備好接球',
      '大喊「踩本壘！」，因為一三壘有人本壘是強迫進壘'
    ],
    correctIndex: 0,
    explanation: '注意看二壘沒人所以本壘不是強迫進壘，踩本壘沒用！只要捕手撿起球「傳一壘刺殺打者」（第 3 出局強迫封殺），三壘跑者就算先踩本壘也不算分！'
  },
  {
    id: 'P-U12-24', level: 'advanced', position: 'P', title: '一壘手追滾地球時投手的聲音引導',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘滾地球，投手與一壘手互相溝通' }, concept: '大喊「一壘有！」並舉高手套給低頭追球的一壘手明確目標',
    question: '一壘手往右邊低頭追滾地球時看不到一壘壘包有沒有人。此時衝向一壘補位的投手，除了跑到位之外，還要做什麼幫助一壘手？',
    options: [
      '安靜全速衝過壘包，以免聲音干擾一壘手接滾地球的專注度',
      '先站在壘包外野側喊「傳二壘」，讓一壘手有更多時間決定',
      '大喊「一壘有！」並舉起雙手手套目標，讓一壘手一抬頭就看見你',
      '等一壘手確實抬頭看向你之後，再從外野側跑進一壘踩壘'
    ],
    correctIndex: 2,
    explanation: '聲音能讓一壘手充滿安全感！喊出「一壘有！」並舉高手套，一壘手接完球不用慌張找人，直接穩穩拋向你聲音的位置就對了。'
  },
  {
    id: 'P-U12-25', level: 'advanced', position: 'P', title: '右外野安打回傳本壘，捕手喊「放球」時的最後防線',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'RF', label: '右外野安打回傳，投手補位方向' }, concept: '投手在本壘後方遠處延長線當最後防線',
    question: '一人出局一壘有人，右外野安打球傳進來。一壘手出去當本壘 Cut-off、捕手喊「放球」，這時球如果漏過捕手身後，誰要在捕手後面擋住？',
    options: [
      '守在三壘壘包準備接應暴傳的「三壘手」',
      '從一二壘間迅速回防本壘後方的「二壘手」',
      '已經跑到本壘後方遠處直線上的「投手」',
      '剛從一壘跑回本壘協助捕手的「一壘手」'
    ],
    correctIndex: 2,
    explanation: '投手就是本壘後方的最後一道防線！只要球傳向本壘，投手一定要在捕手後面約 10~15 公尺處站好，擋住任何暴傳！'
  },
  {
    id: 'P-U12-26', level: 'advanced', position: 'P', title: '破解對手「延遲盜壘（Delayed Steal）」',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局下・領先 1 分',
    ball: { type: 'throw', from: 'C', to: 'P', label: '捕手剛把球傳回給投手時，一壘跑者突然衝二壘' }, concept: '接捕手回傳球保持警覺，見跑者偷跑立刻轉身傳二壘',
    question: 'U12 比賽很常出現「延遲盜壘」：捕手接完好球把球傳回給你，一壘跑者看你接球轉身時突然拔腿狂衝二壘！這時投手應該？',
    options: [
      '立刻跑回投手板先踩穩再轉身看二壘，以免構成投手犯規',
      '直接用最快速度把球傳給一壘手，由一壘手追趕夾殺他',
      '踩穩腳步看清進駐二壘的二壘手或游擊手，平直傳向二壘抓他',
      '把球傳回給捕手，讓捕手起身長傳二壘抓盜壘'
    ],
    correctIndex: 2,
    explanation: '很多球隊就是看準投手接完回傳球時會鬆懈！接球還沒踏上投手板前你就是一般野手，不用先踩板，看清楚補二壘的隊友直接傳過去就能抓到他！'
  },
  {
    id: 'P-U12-27', level: 'advanced', position: 'P', title: '三壘手撲接長傳一壘時投手的站位細節',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '3B', label: '三壘手撲接後傳一壘' }, concept: '閃開三壘到一壘的傳球線視線，必要時準備保護本壘',
    question: '兩人出局二壘有人，打者打出三壘滾地球，三壘手漂亮撲接起來準備長傳一壘。此時投手在投手丘上最應該注意什麼？',
    options: [
      '立刻衝向一壘壘包外側，準備幫一壘手擋住可能的暴傳球',
      '跑向三壘壘包後面，預防三壘手傳球前手滑漏球',
      '迅速蹲低或閃開三壘到一壘的傳球線，不擋住三壘手視線',
      '站在投手丘正上方大喊「傳一壘！」並舉手提醒一壘手'
    ],
    correctIndex: 2,
    explanation: '三壘手長傳一壘的直線常常會經過投手丘附近，千萬不要傻傻站著擋路！壓低或閃開線讓三壘手看清楚一壘手（同時注意若暴傳往本壘補位）最專業！'
  },
  {
    id: 'P-U12-28', level: 'advanced', position: 'P', title: '二壘有人短打點向投手前，聽捕手喊「三壘！」',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '4局下・平手',
    ball: { type: 'bunt', from: 'HP', to: 'P', label: '二壘有人短打點向投手前方' }, concept: '傳向三壘給補位的游擊手觸殺二壘跑者',
    question: '無人出局二壘有人，打者點出短打球在投手丘正前方，你快速衝過去撿起來！此時三壘手衝前了，游擊手正跑去三壘補位。如果捕手喊「三壘！」，你要把球傳給？',
    options: [
      '已經衝上來離你比較近的「三壘手」，再由他回傳三壘',
      '補位進三壘的「游擊手」，由他觸殺跑向三壘的二壘跑者',
      '穩穩傳向一壘給二壘手，因為二壘有人時三壘不是強迫進壘',
      '傳向本壘給捕手，防止二壘跑者繞過三壘偷跑本壘'
    ],
    correctIndex: 1,
    explanation: '捕手看得出來二壘跑者起跑慢了、游擊手也已經進駐三壘！這時聽捕手指令勇敢傳給補三壘的游擊手（記得游擊手需要觸殺），就能直接抓到領先跑者！'
  },
  {
    id: 'P-U12-29', level: 'advanced', position: 'P', title: '左外野高飛犧牲打傳本壘時的投手站位',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '5局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野深飛球，三壘跑者起跑衝本壘' }, concept: '退到本壘後方遠處直線（與左外野傳本壘成一直線）補位',
    question: '一人出局三壘有人，打者打出左外野中深遠高飛球，左外野手接殺後準備長傳本壘抓衝本壘的三壘跑者！這時候投手應該跑去哪裡？',
    options: [
      '留在投手丘後方保持不動，避免干擾三壘手的 Cut-off 站位',
      '跑到本壘後方遠處，與左外野手傳本壘的球路連成一直線補位',
      '跑到一壘後方界外區，防範三壘跑者得分後打者趁亂進壘',
      '跑去三壘壘包接應，萬一三壘跑者沒踩壘可以促請裁決'
    ],
    correctIndex: 1,
    explanation: '只要外野手要傳球回本壘阻殺跑者，投手就必須在本壘後方直線就位！萬一外野長傳彈跳太大越過捕手，投手就能立刻攔下。'
  },
  {
    id: 'P-U12-30', level: 'advanced', position: 'P', title: '投手丘與一壘之間的小飛球溝通',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'fly', from: 'HP', to: '1B', label: '投手丘與一壘之間的小飛球' }, concept: '讓平地衝過來的內野手喊聲接球，投手閃開去補一壘',
    question: '打者擦棒打出投手丘與一壘之間的小飛球，你和一壘手都衝過來。通常哪位接比較好？溝通原則是什麼？',
    options: [
      '投手離球較近應大喊「My ball!」，由投手接殺後再交給一壘手',
      '一壘手平地衝過來較穩，聽到一壘手喊「My ball!」就讓開並補一壘',
      '因為靠近本壘區，應該全部讓給捕手衝出來接殺最安全',
      '由誰先踩到白色一壘壘包就由另外一個人來接高飛球'
    ],
    correctIndex: 1,
    explanation: '投手站在斜坡上跑起來重心容易不穩，而且內野手每天練習接飛球！聽到一壘手喊「My ball!」就讓給他並去補一壘最聰明。'
  },
  {
    id: 'P-U12-31', level: 'advanced', position: 'P', title: '一壘手離壘傳二壘（3-6-3 雙殺）時投手的補位',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '3局下・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘方向滾地球，一壘手去接' }, concept: '就算一壘手第一時間傳二壘，投手一樣要衝一壘補位接雙殺回傳',
    question: '一人出局一壘有人，打者打出一壘右側滾地球，一壘手離壘很遠接球並準備傳二壘抓 3-6-3 雙殺！這時候投手需要衝去一壘補位嗎？',
    options: [
      '要全力衝去一壘補位，替離壘太遠的一壘手接雙殺回傳球',
      '不需要去一壘，應該改衝去二壘後方替游擊手補位防止暴傳',
      '必須先站在投手丘上看二壘抓不抓得到，確定抓到才跑去一壘',
      '不用，因為一壘手傳完二壘後自己跑回去一壘一定來得及'
    ],
    correctIndex: 0,
    explanation: '這就是頂級投手的補位意識！就算一壘手第一時間是傳二壘，你一樣先往一壘衝，由你接球踩一壘完成 3-6-1 雙殺！'
  },
  {
    id: 'P-U12-32', level: 'advanced', position: 'P', title: '短打球沿三壘白線滾出界外的提醒',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '沿三壘邊線滾動的短打球' }, concept: '球在白線邊快滾出界外時，大喊提醒三壘手別碰讓它出界',
    question: '對方點出沿三壘白線滾動的短打球，三壘手衝上來正想伸手抓（此時球已經快滾出界外線了）。視野清楚的投手可以大喊什麼幫三壘手？',
    options: [
      '大喊「快抓！傳一壘！」，以免球停在界內變成內野安打',
      '保持安靜不要出聲，讓三壘手自己近距離判斷界內外',
      '大喊「傳三壘！」，因為二壘跑者可能正在往三壘衝',
      '大喊「放著！出界了！」，讓三壘手別去碰它免費賺一顆好球'
    ],
    correctIndex: 3,
    explanation: '在斜後方看的投手跟捕手最容易看清球滾動的角度！及時大喊「別碰！」讓球滾出界外，就少一個上壘危機還多賺一顆好球。'
  },
  {
    id: 'P-U12-33', level: 'advanced', position: 'P', title: '兩出局一二壘有人不死三振的封殺目標',
    outs: 2, bases: { first: true, second: true, third: false }, inningContext: '5局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩出局一二壘有人，第三好球挖地瓜彈開' }, concept: '一二壘有人時本壘不是封殺！兩出局不死三振要喊傳一壘或三壘',
    question: '兩人出局一二壘有人，打者揮空第三好球但球先落地彈到旁邊，打者拔腿跑一壘、一二壘跑者也起跑！捕手撿球後，投手應大喊提醒捕手怎麼做？',
    options: [
      '大喊「不用傳！一壘有人沒有不死三振！」',
      '大喊「傳一壘！（或三壘！）」，必須封殺任一個強迫進壘跑者',
      '大喊「踩本壘！」，只要踩本壘就能封殺所有強迫進壘跑者',
      '大喊「傳二壘！」，因為二壘跑者離二壘還很近'
    ],
    correctIndex: 1,
    explanation: '注意兩點：1. 兩人出局時就算一壘有人也適用不死三振；2. 因為三壘沒人，本壘不是強迫封殺，踩本壘沒用！必須傳一壘（或三壘）完成第 3 個封殺出局數。'
  },
  {
    id: 'P-U12-34', level: 'advanced', position: 'P', title: '接殺平飛球後傳一壘抓雙殺的關鍵',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '1局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'P', label: '投手接殺強勁平飛球' }, concept: '先踏穩腳步看清一壘手手套位置再穩傳，不急著亂甩暴傳',
    question: '無人出局一壘有人，你反應神速接殺了投手正面強襲平飛球！一壘跑者嚇一跳離壘好幾步正往回跑。這時候傳一壘抓雙殺最忌諱什麼？',
    options: [
      '太過興奮沒看清楚一壘手就急著用力甩，結果暴傳到右外野',
      '在投手丘上先把雙腳踩穩才往一壘方向踏步傳球',
      '大喊「一壘！」提醒一壘手注意跑者已經離壘很遠',
      '先把球拿穩從手套掏出來再傳出'
    ],
    correctIndex: 0,
    explanation: 'U12 比賽常看到投手接殺平飛球後太興奮隨便甩去一壘造成大暴傳！跑者回壘需要時間，花半秒看清楚一壘手手套穩穩傳過去，時間綽綽有餘。'
  },
  {
    id: 'P-U12-35', level: 'advanced', position: 'P', title: '左外野安打回傳本壘時投手的直線補位',
    outs: 0, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'fly', from: 'HP', to: 'LF', label: '左外野安打，二壘跑者繞過三壘衝本壘' }, concept: '站在左外野手、三壘手、本壘板連成的直線後方遠處補位',
    question: '無人出局二壘有人，打者打出左外野安打，二壘跑者繞過三壘衝本壘！左外野手準備傳本壘（三壘手擔任本壘 Cut-off）。這時投手要站在哪裡？',
    options: [
      '本壘後方遠處，與左外野手、三壘手、本壘板連成一直線',
      '跑去三壘壘包補位，防止二壘跑者突然急煞回三壘',
      '站在一壘壘包旁邊，準備接捕手喊 Cut 後的轉傳球',
      '留在投手丘正後方蹲低，免得擋住三壘手往本壘的傳球線'
    ],
    correctIndex: 0,
    explanation: '永遠記住「補位要連成一條直線」！站在外野手傳進本壘的延長線上，如果球從捕手身邊漏過去，球就會剛好滾到你腳下！'
  },
  {
    id: 'P-U12-36', level: 'advanced', position: 'P', title: '高飛犧牲打懷疑提早離壘的促請裁決（Appeal）',
    outs: 1, bases: { first: false, second: false, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'fly', from: 'HP', to: 'CF', label: '中外野飛球接殺，三壘跑者回本壘' }, concept: '投下一球前先退板再傳三壘踩壘申訴，絕不能站板上傳或投出下一球',
    question: '一人出局三壘有人，中外野手接殺高飛球後三壘跑者跑回本壘。你拿到球後，隊友大喊「他剛剛提早離開三壘了！快申訴！」。你要傳三壘踩壘申訴前，千萬記得？',
    options: [
      '不能投出下一球！若已踏板必須先明確退板再傳三壘踩壘申訴',
      '直接站在投手板上迅速轉身把球傳給三壘手踩三壘即可',
      '必須先投出下一球給新打者，等主審喊暫停才能去申訴',
      '把球交給主審，請主審自己決定三壘跑者有沒有提早起跑'
    ],
    correctIndex: 0,
    explanation: 'U12 申訴（Appeal）規則：一定要在「投出下一球之前」完成！退離投手板把球傳給三壘手踩三壘並向裁判示意他提早起跑，就能抓到這個出局數甚至取消這分！'
  },
  {
    id: 'P-U12-37', level: 'advanced', position: 'P', title: '已經抬腳啟動投球時遇到「盜本壘」',
    outs: 2, bases: { first: false, second: false, third: true }, inningContext: '5局上・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '三壘跑者趁投手啟動前衝向本壘' }, concept: '已抬腳就絕不能停住（會 Balk），繼續完成投球投進捕手手套',
    question: '兩人出局三壘有人，你採取固定式投球已經抬起前腳準備投球，突然看見三壘跑者衝向本壘盜本壘！這時應該怎麼做才不會犯規？',
    options: [
      '立刻把前腳放下來停住動作，直接轉身跑去觸殺三壘跑者',
      '把球繼續拿在手上假裝投出去，再迅速傳給三壘手夾殺他',
      '直接從抬腳狀態跨步把球傳向三壘壘包做促請裁決',
      '繼續完成投球動作把球投進捕手手套（稍偏高或外角讓捕手好接）'
    ],
    correctIndex: 3,
    explanation: '已經抬腳啟動投球就絕不能停下來（停下來就是 Balk 直接送分！）。繼續把球投進捕手手套裡（記得提醒打者不要打到或投在好球帶外），捕手就在本壘等著觸殺他！'
  },
  {
    id: 'P-U12-38', level: 'advanced', position: 'P', title: '三壘側短打球與三壘手的路線協調',
    outs: 0, bases: { first: true, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'bunt', from: 'HP', to: '3B', label: '三壘側超慢短打球，三壘手也衝上來了' }, concept: '三壘手喊聲接球時，投手閃開他傳一壘或三壘的路線，並隨時注意本壘補位',
    question: '無人出局一二壘有人，打者點出三壘線邊極慢的短打球，三壘手正衝前迎球、游擊手補三壘。這時候投手衝過去如果發現三壘手已經喊「My ball!」，你應該？',
    options: [
      '跑在三壘手前面接球，因為投手衝向本壘的距離比三壘手更近',
      '立刻閃開三壘手的接球與傳球視線，並回頭注意本壘有無需要保護',
      '直接衝去三壘壘包，幫補位的游擊手擋住跑者滑壘路線',
      '跑去一壘壘包內側，與補位的二壘手形成雙重接球目標'
    ],
    correctIndex: 1,
    explanation: '三壘手衝上來接三壘側的球時，正面對著一壘而且跑得比投手快；投手千萬不要跑過去擋在三壘手跟一壘之間喔！'
  },
  {
    id: 'P-U12-39', level: 'advanced', position: 'P', title: '右投手牽制一壘的腳步規定（Balk 防範）',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '2局上・平手',
    ball: { type: 'throw', from: 'P', to: '1B', label: '右投手牽制一壘' }, concept: '先往後退離投手板，或轉身時前腳必須明確跨向一壘壘包方向才能傳',
    question: '（右投手）一壘有跑者時你想牽制一壘，從投手板上轉身傳球時，腳步必須注意什麼才不會被抓投手犯規？',
    options: [
      '只要身體有轉過去超過一半，前腳可以往本壘側跨出再傳一壘',
      '先退離投手板再丟，或轉身時前腳必須明確跨向一壘壘包方向才傳',
      '不用移動任何腳步，直接從胸前把球往右後方甩過去最快',
      '前腳先抬起來假裝看本壘，再突然把腳踩向二壘後丟一壘'
    ],
    correctIndex: 1,
    explanation: '「腳往哪裡跨、球就只能往哪裡傳！」如果腳跨向本壘卻轉手丟向一壘，裁判一定會吹投手犯規！最保險的方式就是先明確退板再轉身牽制一壘。'
  },
  {
    id: 'P-U12-40', level: 'advanced', position: 'P', title: '一壘有人高彈跳球，聽捕手喊「一壘！」的取捨',
    outs: 0, bases: { first: true, second: false, third: false }, inningContext: '4局上・平手',
    ball: { type: 'ground', from: 'HP', to: 'P', label: '投手前高彈跳球，跑者已快到二壘' }, concept: '高彈跳球耽誤了時間，若二壘已來不及，果斷傳一壘拿穩出局數',
    question: '一壘有人，打者擊出投手前高彈跳球，球在空中彈跳太久你才接進手套。此時聽見捕手大喊「一壘！一壘！」，你應該？',
    options: [
      '依然先轉身看二壘，確認真的完全沒機會抓到再改傳一壘',
      '相信捕手視野立刻墊步傳向一壘，穩穩拿下打者這一個出局數',
      '既然球已經延誤了時間，馬上放棄一壘改自己拿球逼回一壘跑者',
      '先傳向二壘給游擊手，就算抓不到也能防止一壘跑者再往三壘跑'
    ],
    correctIndex: 1,
    explanation: '高彈跳球耽誤了時間，雙殺已經很難成立，這時候聽從捕手的視野果斷傳一壘拿一個出局數，才不會全部安全上壘！'
  },
  {
    id: 'P-U12-41', level: 'advanced', position: 'P', title: '兩出局二壘有人，內野傳一壘暴傳的補位',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '6局上・領先 1 分',
    ball: { type: 'throw', from: 'SS', to: '1B', label: '游擊傳一壘暴傳，二壘跑者繞過三壘衝本壘' }, concept: '二壘有人時捕手守本壘，投手立刻移動到本壘後方補位',
    question: '兩人出局二壘有人，游擊手傳一壘不小心偏到界外區漏掉，二壘跑者繞過三壘全力衝向本壘！右外野手去追球了，捕手留在本壘。這時投手該去哪裡？',
    options: [
      '衝去一壘後方幫右外野手一起攔截暴傳球',
      '立刻往本壘後方延長線移動補位，準備替捕手擋住外野回傳的暴傳球',
      '立刻衝到三壘壘包，防範二壘跑者看到球撿起來後急煞車退回三壘',
      '留在投手丘附近準備擔任一壘或二壘的轉傳點'
    ],
    correctIndex: 1,
    explanation: '只要跑者衝本壘、球要從外野或右邊傳進本壘，投手的標準補位位置永遠是「本壘後方延長線」！'
  },
  {
    id: 'P-U12-42', level: 'advanced', position: 'P', title: '二三壘間夾殺時沒有參與的投手站位',
    outs: 1, bases: { first: false, second: true, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'SS', to: '3B', label: '游擊手與三壘手夾殺二壘跑者' }, concept: '移動到三壘後方或本壘前側補位，絕不跑進夾殺線上擋路',
    question: '二壘跑者在二三壘之間被游擊手和三壘手夾殺，捕手守在本壘，一壘手守在一壘。這時候沒有拿球的投手最適合移動到哪裡？',
    options: [
      '留在投手板上休息，等內野手把跑者觸殺完再準備下一球',
      '直接跑進二三壘的跑壘線上幫忙追逐跑者，增加包夾人數',
      '移動到三壘後方（或本壘與三壘間）補位，防止傳偏讓跑者衝回本壘',
      '跑去二壘壘包後方草皮，準備幫中外野手接漏出的球'
    ],
    correctIndex: 2,
    explanation: '夾殺時絕對不能跑進跑壘線裡擋路！待在三壘後方或往本壘延伸的位置當安全網，就能把風險降到最低。'
  },
  {
    id: 'P-U12-43', level: 'advanced', position: 'P', title: '本壘與投手丘間高飛球的指揮角色',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '2局下・平手',
    ball: { type: 'fly', from: 'HP', to: 'HP', label: '本壘附近高飛球，捕手、一壘手、三壘手都跑過來' }, concept: '投手讓開視線並大喊指定位置最好的隊友去接',
    question: '本壘與投手丘之間打出一顆超高沖天砲，捕手、一壘手和三壘手都跑進來了。這時候站在旁邊的投手最棒的幫忙方式是？',
    options: [
      '低頭默默往外野退開不說話，免得干擾三個隊友的判斷',
      '大聲喊出位置最好的人名字（例如「三壘來！」）並閃開路線',
      '自己高喊「My ball!」並衝上去接，因為投手就站在正中間',
      '立刻跑去一壘壘包幫一壘手補位，讓一壘手專心去接飛球'
    ],
    correctIndex: 1,
    explanation: '「聲音指揮」就是投手的超能力！旁邊的投手看得最清楚誰正對球、誰離得最近，大喊一聲名字就能避免三個隊友撞在一起！'
  },
  {
    id: 'P-U12-44', level: 'advanced', position: 'P', title: '一壘邊線滾地球的補位啟動時機',
    outs: 1, bases: { first: false, second: false, third: false }, inningContext: '4局上・領先 1 分',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '沿著一壘邊線滾過去的強襲球，一壘手撲過去沒攔到' }, concept: '球打向一壘方向第一步就要立刻啟動跑往一壘，不能站在丘上等結果',
    question: '打者打出一壘邊線滾地球，一壘手往線邊撲過去，這時投手第一時間的腳步應該是？',
    options: [
      '站在投手丘先看清楚一壘手有沒有接到，有接到再衝去一壘',
      '先往本壘方向跑兩步，準備萬一球打到邊線彈回來',
      '球往一壘方向打出去那瞬間就往一壘衝，穿出去變安打再煞車停住',
      '站在投手丘前等待二壘手過去接，確定二壘手沒接到再補位'
    ],
    correctIndex: 2,
    explanation: '「先跑再說！」如果等一壘手接穩了才開始跑，絕對來不及趕到一壘壘包接球！養成看到球打向右半邊一壘側就立刻啟動的習慣。'
  },
  {
    id: 'P-U12-45', level: 'advanced', position: 'P', title: '兩出局滿壘不死三振的關鍵喊聲',
    outs: 2, bases: { first: true, second: true, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '兩出局滿壘，第三好球落地彈開' }, concept: '大喊「踩本壘！」讓捕手直接踩本壘板抓第 3 個封殺出局',
    question: '六局下領先 1 分、兩人出局滿壘！打者揮棒落空形成不死三振，球滾到本壘板前 2 步，三壘跑者衝過來、打者也往一壘衝。捕手撿球後正想轉身傳一壘，你大喊什麼最安全？',
    options: [
      '「傳一壘！打者跑得比較慢！」',
      '「傳三壘！三壘比較近！」',
      '「踩本壘！」，滿壘時本壘是強迫封殺，踩本壘直接贏球',
      '「傳二壘！二壘沒有跑者擋路！」'
    ],
    correctIndex: 2,
    explanation: '滿壘時傳一壘還要擔心傳偏或撞到打跑者，直接大喊「踩本壘！」讓捕手踩本壘板，零失誤直接結束比賽獲勝！'
  },
  {
    id: 'P-U12-46', level: 'advanced', position: 'P', title: '投手補位踩完一壘後的轉頭看場內習慣',
    outs: 1, bases: { first: true, second: false, third: false }, inningContext: '5局上・平手',
    ball: { type: 'ground', from: 'HP', to: '1B', label: '一壘手傳給補位投手完成刺殺，原一壘跑者衝向三壘' }, concept: '踩過壘包後減速往內野側轉頭（Look inside），防範一壘跑者直衝三壘',
    question: '一人出局一壘有人，一壘手接球後拋給補位的你踩一壘完成刺殺！踩完一壘後，原一壘跑者繞過二壘居然想趁你低頭走路偷衝三壘！這時你踩完一壘應該養成什麼習慣？',
    options: [
      '踩過壘包後迅速減速並往內野側轉頭看場內，發現衝三壘就傳三壘',
      '踩完一壘直接沿界外線跑回休息區旁再慢慢走回投手丘',
      '踩完壘包立刻原地把球高高拋給一壘手，由一壘手決定怎麼傳',
      '低頭加速往左外野方向跑回去，以免撞到一壘上的打跑者'
    ],
    correctIndex: 0,
    explanation: '「踩完一壘立刻往內野轉頭看場內！」這是 U12 進階 PFP 的重要細節！一壘跑者常常趁投手補位踩完壘放鬆時偷衝三壘，轉頭一看就能抓下雙殺。'
  },
  {
    id: 'P-U12-47', level: 'advanced', position: 'P', title: '疑似觸身球或擦棒球的「活球」判斷',
    outs: 0, bases: { first: false, second: false, third: false }, inningContext: '3局上・平手',
    ball: { type: 'throw', from: 'P', to: 'HP', label: '球打到打者附近球棒下緣彈進界內' }, concept: '只要主審沒喊死球或暫停，就先完成守備傳一壘動作',
    question: '一顆內角球飛過去「啪！」一聲滾到本壘前方界內區，打者蹲在地上揉手，但主審沒有喊「Dead Ball」反而比出「Fair（界內）」！這時候投手應該？',
    options: [
      '只要主審沒喊暫停或死球，立刻下丘撿球傳一壘刺殺打者',
      '先走向本壘詢問主審到底是不是觸身球，確定不是再撿球',
      '直接走去安慰打者，因為在社區棒球保護打者禮貌比出局更重要',
      '把球踢出界外線讓它變成界外球，雙方重新再投一次'
    ],
    correctIndex: 0,
    explanation: '「裁判沒有吹哨喊暫停，比賽就還在進行中！」先完成守備傳一壘出局，之後如果真的是觸身球裁判自然會處理，千萬別自己停下來。'
  },
  {
    id: 'P-U12-48', level: 'advanced', position: 'P', title: '一三壘有人退板看三壘跑者的節奏控制',
    outs: 1, bases: { first: true, second: false, third: true }, inningContext: '6局上・領先 1 分',
    ball: { type: 'none', from: 'P', to: '3B', label: '一三壘有人，三壘跑者試探離壘' }, concept: '退板後盯住三壘跑者逼退他，穩住節奏再重新踏板投球',
    question: '六局上領先 1 分、一人出局一三壘有人，對手很可能會短打或雙盜壘！你發現三壘跑者離壘比平常多兩步，這時最好的做法是？',
    options: [
      '趁他離壘多兩步時，趕快不看他直接快速投向本壘讓捕手來不及準備',
      '往後退離投手板，直接轉身拿著球盯著三壘跑者看逼他回壘',
      '踏在投手板上用力把球假裝甩向三壘，測試三壘跑者有沒有起跑',
      '故意投出一顆外角大壞球讓捕手接，再請捕手快傳三壘'
    ],
    correctIndex: 1,
    explanation: '退板看三壘不花任何體力也不會犯規，卻能直接打亂對方想強迫取分或雙盜壘的節奏，讓對手知道「我有在盯著你喔！」。'
  },
  {
    id: 'P-U12-49', level: 'advanced', position: 'P', title: '兩人出局二壘有人，沒比暗號時遇見跑者離壘很大',
    outs: 2, bases: { first: false, second: true, third: false }, inningContext: '4局上・平手',
    ball: { type: 'none', from: 'P', to: '2B', label: '二壘跑者離壘試探盜三壘' }, concept: '沒有暗號補位時切忌亂丟二壘，退板舉球看他或假動作逼退即可',
    question: '兩人出局二壘有人，二壘跑者趁內野手都站在守備位置時離二壘超遠，想賭你不敢丟二壘。這時候你沒有和二遊比暗號要牽制，該怎麼做最聰明？',
    options: [
      '立刻轉身把球平傳向二壘壘包，游擊手看到球過來自然會衝進去接',
      '直接轉身把球丟給三壘手，從三壘那邊開始夾殺他',
      '照樣快速投向本壘，就算他盜三壘也只要抓下打者就好',
      '退離投手板並舉起球看二壘一下（或往二壘跨步逼他回去），不亂傳球'
    ],
    correctIndex: 3,
    explanation: '沒有約定好補位就千萬不要傳球去二壘！退板把球舉起來逼跑者回去既安全又有效，是成熟少棒投手的節奏控制術。'
  },
  {
    id: 'P-U12-50', level: 'advanced', position: 'P', title: 'U12 冠軍戰滿壘危機的投手守備心法',
    outs: 1, bases: { first: true, second: true, third: true }, inningContext: '6局下・領先 1 分',
    ball: { type: 'none', from: 'P', to: 'HP', label: '六局下領先 1 分滿壘危機' }, concept: '穩定節奏引導滾地球抓雙殺，每球投出後保持標準守備與補位準備',
    question: 'U12 冠軍戰六局下領先 1 分、一人出局滿壘！這時候投手在場上最能幫助球隊守住勝利的守備心態是？',
    options: [
      '加快出手速度不讓打者思考，投完球立刻往後退保護投手丘',
      '只投邊角極刁鑽壞球賭打者揮空，盡量不讓打者打到球以免隊友失誤',
      '深呼吸放慢節奏引誘打者打滾地球抓雙殺，每球投完都保持最佳守備準備',
      '每球投完先看三壘跑者有沒有動，確定沒動再做下一個守備動作'
    ],
    correctIndex: 2,
    explanation: 'U12 最高殿堂比的就是誰比較冷靜！用穩定的節奏配合身後的 8 個隊友抓雙殺（1-2-3 或 6-4-3），每球投完都準備好補位與下丘，你就是真正的王牌投手！'
  }
);
