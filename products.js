/* ===== Спільні дані товарів для index / catalog / product ===== */
/* Поля = колонки майбутньої таблиці постачальника:
   oem — артикул OEM | n — назва | b — бренд | m — марка авто
   fit — сумісність | cat — категорія | price — ціна, грн
   stk — наявність ('in' | 'order') | pop — популярність (для сортування/«Хіт») */

const CATS=[
  {key:'engine',name:'Двигун та паливна система'},
  {key:'brakes',name:'Гальмівна система'},
  {key:'suspension',name:'Підвіска та рульове'},
  {key:'electric',name:'Електрика та освітлення'},
  {key:'body',name:"Кузов та інтер'єр"},
  {key:'transmission',name:'Трансмісія та зчеплення'},
  {key:'cooling',name:'Система охолодження'},
  {key:'filters',name:'Фільтри та оливи'}
];
const CAT_NAME=Object.fromEntries(CATS.map(c=>[c.key,c.name]));

const P=[
  // --- engine ---
  {oem:'06A115561B',n:'Фільтр оливи з прокладкою',b:'MANN',m:'Audi',fit:'Audi A4 B6 1.8T',cat:'engine',price:240,stk:'in',pop:8},
  {oem:'04152-YZZA1',n:'Фільтр масляний',b:'TOYOTA',m:'Toyota',fit:'Toyota Corolla E12 1.4–1.8',cat:'engine',price:210,stk:'in',pop:9},
  {oem:'038103383E',n:'Прокладка ГБЦ',b:'VICTOR REINZ',m:'VW',fit:'VW Passat B5 1.9 TDI',cat:'engine',price:680,stk:'order',pop:5},
  {oem:'0280155868',n:'Форсунка паливна',b:'BOSCH',m:'BMW',fit:'BMW 3 E46 1.8–2.0',cat:'engine',price:1980,stk:'order',pop:4},
  {oem:'06H109158F',n:'Натяжник ланцюга ГРМ',b:'FEBI',m:'Audi',fit:'Audi A4 B8 2.0 TFSI',cat:'engine',price:1420,stk:'in',pop:6},
  {oem:'BO-21500',n:'Помпа паливна електрична',b:'BOSCH',m:'VW',fit:'VW Golf V / Jetta',cat:'engine',price:2350,stk:'in',pop:5},
  // --- brakes ---
  {oem:'04465-33450',n:'Колодки гальмівні передні',b:'TOYOTA',m:'Toyota',fit:'Toyota Camry V50 2011–2017',cat:'brakes',price:1240,stk:'in',pop:10},
  {oem:'1K0615301AA',n:'Диск гальмівний вентильований',b:'FEBI',m:'VW',fit:'VW Golf VI / Passat B7',cat:'brakes',price:1560,stk:'in',pop:8},
  {oem:'34116794300',n:'Колодки гальмівні передні',b:'BOSCH',m:'BMW',fit:'BMW 3 F30 / 4 F32',cat:'brakes',price:1690,stk:'in',pop:7},
  {oem:'7701208265',n:'Барабан гальмівний',b:'SACHS',m:'Renault',fit:'Renault Logan / Sandero',cat:'brakes',price:980,stk:'order',pop:4},
  {oem:'440605154R',n:'Датчик ABS задній',b:'BOSCH',m:'Renault',fit:'Renault Megane III',cat:'brakes',price:760,stk:'in',pop:5},
  {oem:'8E0698451M',n:'Колодки гальмівні задні',b:'MEYLE',m:'Audi',fit:'Audi A4 B7 / A6 C6',cat:'brakes',price:890,stk:'order',pop:6},
  // --- suspension ---
  {oem:'48510-09L25',n:'Амортизатор задній газовий',b:'SACHS',m:'Nissan',fit:'Nissan Qashqai J11',cat:'suspension',price:2980,stk:'order',pop:6},
  {oem:'54618-EG000',n:'Опора стійки амортизатора',b:'FEBI',m:'Nissan',fit:'Nissan Teana J32',cat:'suspension',price:1120,stk:'in',pop:5},
  {oem:'1K0407151AC',n:'Важіль передній нижній',b:'MEYLE',m:'VW',fit:'VW Golf V / Skoda Octavia A5',cat:'suspension',price:1340,stk:'in',pop:7},
  {oem:'48820-42030',n:'Стійка стабілізатора',b:'CTR',m:'Toyota',fit:'Toyota RAV4 III',cat:'suspension',price:420,stk:'in',pop:8},
  {oem:'31336760943',n:'Пружина підвіски передня',b:'SACHS',m:'BMW',fit:'BMW 5 E60',cat:'suspension',price:1850,stk:'order',pop:3},
  {oem:'8200738819',n:'Сайлентблок важеля',b:'FEBI',m:'Renault',fit:'Renault Megane II / Scenic',cat:'suspension',price:380,stk:'in',pop:5},
  // --- electric ---
  {oem:'BKR6E-11',n:'Свічка запалювання NGK (к-т 4)',b:'NGK',m:'Toyota',fit:'Універсальна, к-т 4 шт',cat:'electric',price:520,stk:'in',pop:9},
  {oem:'0986452041',n:'Стартер',b:'BOSCH',m:'VW',fit:'VW Passat B5 / Audi A4',cat:'electric',price:4200,stk:'order',pop:4},
  {oem:'0124525035',n:'Генератор 140A',b:'BOSCH',m:'Audi',fit:'Audi A4 B7 2.0 TDI',cat:'electric',price:5600,stk:'order',pop:3},
  {oem:'33500-SNB',n:'Ліхтар задній лівий',b:'DEPO',m:'Honda',fit:'Honda Civic 4D',cat:'electric',price:1650,stk:'in',pop:5},
  {oem:'H7-12V-55',n:'Лампа галогенна H7 (к-т 2)',b:'OSRAM',m:'VW',fit:'Універсальна, к-т 2 шт',cat:'electric',price:280,stk:'in',pop:8},
  {oem:'12787703',n:'Котушка запалювання',b:'BOSCH',m:'Opel',fit:'Opel Astra H 1.6–1.8',cat:'electric',price:740,stk:'in',pop:6},
  // --- body ---
  {oem:'963024817R',n:'Дзеркало бічне праве',b:'DEPO',m:'Renault',fit:'Renault Logan I',cat:'body',price:990,stk:'order',pop:4},
  {oem:'5707A100',n:'Капот',b:'AFTERMARKET',m:'Mitsubishi',fit:'Mitsubishi Lancer X',cat:'body',price:5800,stk:'order',pop:2},
  {oem:'1850803',n:'Бампер передній',b:'AFTERMARKET',m:'Opel',fit:'Opel Astra J',cat:'body',price:3200,stk:'order',pop:3},
  {oem:'6Q0821135',n:'Підкрилок передній',b:'AFTERMARKET',m:'VW',fit:'VW Polo Sedan',cat:'body',price:560,stk:'in',pop:5},
  {oem:'69210-05',n:'Ручка дверей зовнішня',b:'AFTERMARKET',m:'Toyota',fit:'Toyota Avensis T25',cat:'body',price:430,stk:'in',pop:4},
  // --- transmission ---
  {oem:'3000951081',n:'Комплект зчеплення',b:'SACHS',m:'VW',fit:'VW Golf IV 1.6',cat:'transmission',price:3400,stk:'in',pop:6},
  {oem:'883083',n:'Підшипник вижимний',b:'SACHS',m:'Skoda',fit:'Skoda Octavia A5 1.6',cat:'transmission',price:980,stk:'order',pop:4},
  {oem:'7700100078',n:'ШРУС зовнішній',b:'GKN',m:'Renault',fit:'Renault Kangoo',cat:'transmission',price:1280,stk:'in',pop:5},
  {oem:'G052162A2',n:'Олива трансмісійна DSG 1л',b:'VAG',m:'VW',fit:'VW / Audi DSG DQ250',cat:'transmission',price:520,stk:'in',pop:6},
  // --- cooling ---
  {oem:'1300263',n:'Радіатор охолодження',b:'NRF',m:'Opel',fit:'Opel Astra H 1.6',cat:'cooling',price:2100,stk:'order',pop:5},
  {oem:'06A121011',n:'Помпа водяна',b:'HEPU',m:'VW',fit:'VW Bora / Golf IV 1.6',cat:'cooling',price:880,stk:'in',pop:7},
  {oem:'90916-03088',n:'Термостат',b:'AISIN',m:'Toyota',fit:'Toyota Corolla / Avensis',cat:'cooling',price:640,stk:'in',pop:6},
  {oem:'G013A8JM1',n:'Антифриз концентрат G13 1.5л',b:'VAG',m:'VW',fit:'Універсальний VAG',cat:'cooling',price:390,stk:'in',pop:8},
  {oem:'17117590739',n:'Вентилятор радіатора',b:'NRF',m:'BMW',fit:'BMW 3 E90',cat:'cooling',price:3600,stk:'order',pop:3},
  // --- filters ---
  {oem:'W712/75',n:'Фільтр масляний MANN',b:'MANN',m:'BMW',fit:'BMW 3 / 5 серії E-кузови',cat:'filters',price:310,stk:'in',pop:9},
  {oem:'C25114',n:'Фільтр повітряний',b:'MANN',m:'VW',fit:'VW Passat B6 / Audi A4 B7',cat:'filters',price:420,stk:'in',pop:8},
  {oem:'CU2939',n:'Фільтр салону вугільний',b:'MANN',m:'VW',fit:'VW Golf V / Jetta',cat:'filters',price:360,stk:'in',pop:7},
  {oem:'KL233',n:'Фільтр паливний',b:'MAHLE',m:'Renault',fit:'Renault Megane II 1.5 dCi',cat:'filters',price:480,stk:'order',pop:5},
  {oem:'5W30-4L',n:'Олива моторна 5W-30 4л',b:'CASTROL',m:'VW',fit:'Універсальна VW 504/507',cat:'filters',price:1450,stk:'in',pop:9}
];

/* пошук товару за OEM (без урахування регістру) */
function findByOem(oem){
  if(!oem)return null;
  const k=String(oem).trim().toLowerCase();
  return P.find(p=>p.oem.toLowerCase()===k)||null;
}
