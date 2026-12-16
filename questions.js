// 9 個守備位置基本資料（國小社區棒球版）
const POSITIONS = [
  { id: 'P',  num: '1', name: '投手',   eng: 'Pitcher',       role: '投球、下丘處理短打與一壘/本壘補位' },
  { id: 'C',  num: '2', name: '捕手',   eng: 'Catcher',       role: '球場小隊長、接捕擋球與指揮隊友' },
  { id: '1B', num: '3', name: '一壘手', eng: 'First Baseman', role: '穩穩接住傳球、看管跑者與一壘守備' },
  { id: '2B', num: '4', name: '二壘手', eng: 'Second Baseman',role: '一二壘間防守、補位一壘與雙殺配合' },
  { id: '3B', num: '5', name: '三壘手', eng: 'Third Baseman', role: '擋下強勁滾地球、處理短打與守三壘' },
  { id: 'SS', num: '6', name: '游擊手', eng: 'Shortstop',     role: '內野中心、補位二/三壘與左外野轉傳' },
  { id: 'LF', num: '7', name: '左外野手', eng: 'Left Fielder', role: '接左邊飛球、擋下安打與三壘後方補位' },
  { id: 'CF', num: '8', name: '中外野手', eng: 'Center Fielder',role: '外野小隊長、大範圍追球與二壘補位' },
  { id: 'RF', num: '9', name: '右外野手', eng: 'Right Fielder', role: '接右邊飛球、一壘後方補位與長傳內野' },
  { id: 'BR', num: '🏃', name: '跑壘員', eng: 'Baserunner', role: '進壘判斷、離壘 Halfway、Tag up 與繞壘跑位' }
];

// 各守備位置題庫會由 data/questions_*.js 依序加入此陣列
const QUESTIONS = [];
