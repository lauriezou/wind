const routeData = {
  A: {
    name: '减少一次伤害',
    accent: 'cyan',
    chapters: [
      {
        code: 'A1', kicker: '成就', title: '一次伤害在退却',
        lead: '天平左端放大，进入全屏。风电装机柱状图持续攀升，煤炭占比下降，碳排放强度下降。灰色散去，蓝天显现。',
        narration: '系统评估：你的选择是正确的。一次伤害正在退却。这是真实的战果。',
        viz: 'capacity',
        media: [{ src: 'assets/A1.jpg', alt: 'A1成就界面：风电装机增长与减排成果' }],
        actions: [['achievement', '成就解锁'], ['blade', '数据更新'], ['map', '地图更新']]
      },
      {
        code: 'A2', kicker: '代价', title: '被搁置的问题浮出水面',
        lead: '时间快进。画面色调从明亮转为灰暗。戈壁滩上，填埋坑扩张；另一处，焚烧炉黑烟升起。',
        narration: '后台进程【叶片退役】正在累积——首批风机寿命归零。退役请求队列已溢出。',
        viz: 'hazard',
        media: [{ src: 'assets/A2.jpg', alt: 'A2代价界面：退役叶片填埋与焚烧造成的环境负担' }],
        actions: [['retire', '退役量预测'], ['material', '材料属性'], ['damage', '伤害清单']]
      },
      {
        code: 'A3', kicker: '反思', title: '不是选择的错，是忘了同步',
        lead: '天平再次出现。左端依然稳稳举着成就——清洁电力，蓝天。右端已堆满破碎叶片，天平严重倾斜。',
        narration: '系统提示：问题不在选择。而在时间是否同步。',
        viz: 'impact',
        media: [{ src: 'assets/A3.jpg', alt: 'A3反思界面：新能源收益与退役负担失衡的天平' }],
        actions: [['compare', '减排收益与退役负担']]
      },
      {
        code: 'A4', kicker: '追问', title: '如果当初也管了退役呢？',
        lead: '节点回溯：风机首装。当时存在并行任务：【退役回收体系建设】。',
        narration: '若该任务与装机同步激活，天平右端权重始终受控。当前倾斜，不会发生。修复补丁正在部署中。',
        viz: 'split',
        media: [{ src: 'assets/A4.jpg', alt: 'A4追问界面：单线推进与同步建设回收体系的两条时间线' }],
        actions: [['patch', '查看并行任务']]
      }
    ]
  },
  B: {
    name: '警惕二次伤害',
    accent: 'gold',
    chapters: [
      {
        code: 'B1', kicker: '正视', title: '退役规模有多大',
        lead: '装机年份从2006年开始滚动。中央探针向下移动时，上方装机节点会映射到20年后的退役年份，预测区间从2026年延伸至2044年。',
        narration: '系统进入退役监测模式。它不是突发事件，而是被二十年前的装机曲线提前写下的周期。',
        viz: 'helix',
        media: [
          { src: 'assets/B1.jpg', alt: 'B1正视界面：装机与退役预测的双螺旋时间映射' },
          { src: 'assets/B1-2.png', alt: '2008年装机节点映射到2028年退役节点的示例' }
        ],
        actions: [['retire', '退役量预测'], ['mapping', '装机—退役映射']]
      },
      {
        code: 'B2', kicker: '行动', title: '中国正在做什么',
        lead: '威胁等级：S级。退役规模：千万吨级。但系统检测到已激活的技能节点。',
        narration: '你不是从零开始。这些不是蓝图，是已经点亮的科技树。',
        viz: 'actions',
        media: [{ src: 'assets/B2.jpg', alt: 'B2行动界面：中国已点亮的六个叶片回收技能节点' }],
        actions: [['skills', '展开科技树'], ['projects', '查看先行项目']]
      },
      {
        code: 'B3', kicker: '困境', title: '两道难题',
        lead: '第一道难题是材料锁：热固性环氧树脂一旦固化，纤维与树脂永久锁死。第二道难题是时间线冲突。',
        narration: '传统叶片的退役压力已被写入2026—2044年的时间轴，而可回收叶片的首批退役要到2055年以后。你等的新装备，赶不上前半程。',
        viz: 'challenges',
        media: [
          { src: 'assets/B3-1.png', alt: 'B3第一道难题：热固性材料锁与处理能力缺口' },
          { src: 'assets/B3-2.png', alt: 'B3第二道难题：退役洪峰与可回收叶片支援的时间冲突' }
        ],
        actions: [['material', '材料锁'], ['timegap', '时间差裂谷']]
      },
      {
        code: 'B4', kicker: '前景', title: '加速后会怎样',
        lead: '回收技术正在进化，成本正在下降，闭环系统正在形成。传统叶片进入物理回收线，可回收叶片进入化学回收线。',
        narration: '如果所有系统协同运行：风机将形成循环，材料将重新进入生产链，能源系统将闭环。',
        viz: 'loop',
        media: [{ src: 'assets/B4.jpg', alt: 'B4前景界面：叶片回收技术加速后的循环闭环系统' }],
        actions: [['tech', '技术成熟度'], ['cost', '处理成本'], ['closedloop', '闭环路径图']]
      }
    ]
  }
};

const modalContent = {
  about: { tag: 'SYSTEM MANUAL', title: '系统运行说明', html: `<p>白色风机在地表持续旋转，能源稳定输出。告别煤炭的黑烟——那是化石能源对地球的一次伤害。</p><p>但每一台风机都有寿命终点——二十年。如果采取填埋、焚烧等不当处理方式，便会造成二次伤害。</p><div class="about-flow"><div><b>01</b><span>选择系统运行方向</span></div><div><b>02</b><span>完成四个模拟节点</span></div><div><b>03</b><span>回到天平，汇合结论</span></div></div>` },
  achievement: { tag: 'ACHIEVEMENT UNLOCKED', title: '风电装机逐年增长', html: `<h4>捕风时代：中国风电的狂飙二十年</h4><div class="data-grid"><div class="data-cell"><b>5.21亿千瓦</b><span>截至2024年底累计装机</span></div><div class="data-cell"><b>连续14年</b><span>全球第一</span></div><div class="data-cell"><b>70%</b><span>2024年全球新增装机占比</span></div></div><p>从2006年的252万千瓦，到2024年的52126万千瓦。风电装机持续攀升，能源结构正在改变。</p>` },
  blade: { tag: 'DATA UPDATE', title: '风机叶片技术进步', html: `<ul><li>叶片长度演进：从30米到120米</li><li>玻璃纤维增强环氧树脂：强度高、耐腐蚀、难降解</li><li>可回收叶片已从实验室走向量产</li><li>材料正在从“不可逆固化”走向“全循环”</li></ul>` },
  map: { tag: 'MAP UPDATE', title: '风电场分布图', html: `<p>风电光点正在新疆、内蒙古、河北、江苏沿海等区域持续亮起。代表项目包括酒泉千万千瓦基地、乌兰察布基地等。</p><div class="data-grid"><div class="data-cell"><b>新疆</b><span>重要风电基地</span></div><div class="data-cell"><b>内蒙古</b><span>陆上风电走廊</span></div><div class="data-cell"><b>江苏沿海</b><span>海上风电集群</span></div></div>` },
  retire: { tag: 'RETIREMENT FORECAST', title: '退役量逐年预测（2025—2045）', html: `<div class="data-grid"><div class="data-cell"><b>2025</b><span>开始退役</span></div><div class="data-cell"><b>2035—2040</b><span>退役洪峰</span></div><div class="data-cell"><b>2045</b><span>逐步下降</span></div></div><ul><li>累计退役总量：超千万吨</li><li>叶片自然降解时间：至少300年</li><li>当前处理能力与退役预测量之间仍有明显缺口</li></ul>` },
  material: { tag: 'MATERIAL SCAN', title: '材料锁：热固性环氧树脂', html: `<h4>交联键——不可逆</h4><p>一旦固化，纤维与树脂永久锁死，无法自然分离。这不是简单的技术瓶颈，而是材料物理属性带来的约束。</p><ul><li>玻璃纤维增强</li><li>耐腐蚀、强度高</li><li>传统材料不可降解、不可逆</li></ul>` },
  damage: { tag: 'DAMAGE LIST', title: '二次伤害清单', html: `<ul><li>填埋：长期占用土地，叶片主要成分为玻纤 / 树脂，不可生物降解</li><li>焚烧：可能释放二噁英、苯乙烯与玻璃纤维粉尘</li><li>微粉尘与毒性：切割 / 初制玻璃钢叶片时，需要防范粉尘风险</li><li>自然降解时间：至少300年</li></ul>` },
  compare: { tag: 'BALANCE CHECK', title: '减排收益与退役负担', html: `<div class="data-grid"><div class="data-cell"><b>45,000吨</b><span>单台风机运行20年减排CO₂约</span></div><div class="data-cell"><b>30%—70%</b><span>若加速推广，可削减处理碳排放</span></div><div class="data-cell"><b>同步</b><span>装机与回收体系需要并行</span></div></div><p>曾经减少的碳排放，不应被退役处理的负担抵消。问题不在选择，而在时间是否同步。</p>` },
  patch: { tag: 'SYSTEM PATCH', title: '并行任务：退役回收体系建设', html: `<ul><li>风机首装：激活清洁能源建设</li><li>同步任务：建设退役回收体系</li><li>传统叶片：物理回收，粉碎、成型，变成托盘和建材</li><li>可回收叶片：化学回收，纤维提纯，树脂再生</li></ul><p>若该任务与装机同步激活，天平右端权重始终受控。</p>` },
  mapping: { tag: 'TIME MAPPING', title: '装机—退役映射关系', html: `<p>按20年寿命推算：2008年装上的这批叶片，将在2028年批量退役。上方的安装曲线，已经决定了下方退役曲线的形状。</p><div class="data-grid"><div class="data-cell"><b>2008</b><span>装机节点</span></div><div class="data-cell"><b>＋20年</b><span>寿命平移</span></div><div class="data-cell"><b>2028</b><span>退役节点</span></div></div>` },
  skills: { tag: 'SKILL TREE', title: '已点亮的科技树', html: `<ul><li>【万吨级回收工厂】——已投产</li><li>【循环托盘产线】——已跑通</li><li>【艺术化利用】——已落地</li><li>【自动化切割】——已上线</li><li>【可回收叶片】——实验室 → 量产</li><li>【政策框架】——已出台</li></ul>` },
  projects: { tag: 'PILOT PROJECTS', title: '黑洞中的微光', html: `<ul><li>国能龙源张家口项目：万吨级、深耕、年处理</li><li>丰诺环保：循环托盘、高性价</li><li>远景能源 × 同济大学：艺术化、高值化</li><li>自动化切割技术：降本、增效、精准分选</li></ul><p>这些不是蓝图，是已经点亮的科技树。但当前所有已知试点项目的年处理能力总和，仍不足年退役预测量的5%。</p>` },
  timegap: { tag: 'TIMELINE CONFLICT', title: '时间差裂谷', html: `<div class="data-grid"><div class="data-cell"><b>2035—2040</b><span>传统叶片退役洪峰</span></div><div class="data-cell"><b>2035+</b><span>可回收叶片规模替代</span></div><div class="data-cell"><b>2055+</b><span>首批可回收叶片退役</span></div></div><p>洪峰压上来的时候，全是十几年前装下的传统叶片。你等的新装备，赶不上这一仗。</p>` },
  tech: { tag: 'TECHNOLOGY READINESS', title: '各回收技术成熟度', html: `<ul><li>水泥窑协同处置：TRL 9</li><li>机械回收：TRL 7—8</li><li>热解回收：TRL 5—6</li><li>化学回收（溶剂法）：TRL 4—5</li><li>可回收树脂：TRL 3—4</li></ul>` },
  cost: { tag: 'PROCESSING COST', title: '各技术处理成本', html: `<div class="data-grid"><div class="data-cell"><b>500—1000</b><span>水泥窑，元 / 吨</span></div><div class="data-cell"><b>1000—2000</b><span>机械回收，元 / 吨</span></div><div class="data-cell"><b>3000—5000</b><span>化学回收，元 / 吨</span></div></div><p>可回收叶片成本增量：新叶片成本 +15%—20%。回收技术正在进化，成本正在下降。</p>` },
  closedloop: { tag: 'CLOSED LOOP', title: '循环闭环路径图', html: `<div class="about-flow"><div><b>01</b><span>退役风机</span></div><div><b>02</b><span>回收工厂</span></div><div><b>03</b><span>再生材料</span></div></div><div class="about-flow"><div><b>04</b><span>叶片工厂</span></div><div><b>05</b><span>新叶片下线</span></div><div><b>06</b><span>重新进入能源系统</span></div></div>` }
};

let activeRoute = 'A';
let activeChapter = 0;
let journeyStarted = false;
let convergenceUnlocked = false;
let chapterObserver;

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function initStarfield() {
  const canvas = $('#starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let mouse = { x: 0, y: 0 };
  function resize() {
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    canvas.style.width = `${innerWidth}px`; canvas.style.height = `${innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.min(180, Math.floor(innerWidth / 7)) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.4 + .2, a: Math.random() * .65 + .12, s: Math.random() * .008 + .002 }));
  }
  function draw(t) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    stars.forEach((s, i) => {
      const alpha = s.a * (.62 + Math.sin(t * s.s + i) * .38);
      const px = s.x + mouse.x * (s.r / 28); const py = s.y + mouse.y * (s.r / 28);
      ctx.beginPath(); ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(186,245,255,${alpha})`; ctx.fill();
      if (s.r > 1.25) { ctx.strokeStyle = `rgba(117,244,238,${alpha * .25})`; ctx.beginPath(); ctx.moveTo(px - 5, py); ctx.lineTo(px + 5, py); ctx.stroke(); }
    });
    requestAnimationFrame(draw);
  }
  addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = (e.clientX / innerWidth - .5) * 10; mouse.y = (e.clientY / innerHeight - .5) * 10; });
  resize(); requestAnimationFrame(draw);
}

function initAmbientParticles() {
  const canvas = $('#ambientParticles');
  const ctx = canvas.getContext('2d');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let particles = [];
  let pointer = { x: innerWidth * .5, y: innerHeight * .5 };
  let lastScroll = scrollY;
  let scrollImpulse = 0;

  const resetParticle = (particle, randomY = true) => {
    particle.x = Math.random() * innerWidth;
    particle.y = randomY ? Math.random() * innerHeight : innerHeight + 18;
    particle.r = .45 + Math.random() * 1.45;
    particle.vx = -.08 + Math.random() * .16;
    particle.vy = -.12 - Math.random() * .34;
    particle.alpha = .12 + Math.random() * .42;
    particle.warm = Math.random() > .78;
    particle.phase = Math.random() * Math.PI * 2;
  };

  const resize = () => {
    const dpr = Math.min(devicePixelRatio, 1.5);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: Math.min(78, Math.max(38, Math.floor(innerWidth / 21))) }, () => {
      const particle = {};
      resetParticle(particle);
      return particle;
    });
  };

  const draw = time => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    particles.forEach((particle, index) => {
      const dx = pointer.x - particle.x;
      const dy = pointer.y - particle.y;
      const distance = Math.max(90, Math.hypot(dx, dy));
      particle.x += particle.vx + dx / distance * .018;
      particle.y += particle.vy - scrollImpulse * (.018 + particle.r * .01);
      if (particle.y < -20 || particle.x < -30 || particle.x > innerWidth + 30) resetParticle(particle, false);
      const pulse = .56 + Math.sin(time * .0016 + particle.phase + index) * .44;
      const color = particle.warm ? '255,200,92' : '117,244,238';
      const alpha = particle.alpha * pulse;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color},${alpha})`;
      ctx.shadowColor = `rgba(${color},${alpha})`;
      ctx.shadowBlur = particle.r * 7;
      ctx.fill();
      ctx.shadowBlur = 0;
      if (particle.r > 1.3) {
        ctx.strokeStyle = `rgba(${color},${alpha * .3})`;
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y + 2);
        ctx.lineTo(particle.x - particle.vx * 35, particle.y + 14 + scrollImpulse * .15);
        ctx.stroke();
      }
    });
    scrollImpulse *= .9;
    if (!reduceMotion) requestAnimationFrame(draw);
  };

  addEventListener('resize', resize);
  addEventListener('pointermove', event => { pointer = { x: event.clientX, y: event.clientY }; }, { passive: true });
  addEventListener('scroll', () => {
    scrollImpulse = Math.max(-28, Math.min(28, scrollY - lastScroll));
    lastScroll = scrollY;
  }, { passive: true });
  resize();
  requestAnimationFrame(draw);
}

function initOpeningSequence() {
  const intro=$('#videoIntro'), video=$('#openingVideo'), skip=$('#skipVideo');
  let finished=false;
  const finish=()=>{ if(finished)return; finished=true; intro.classList.add('is-done'); document.body.classList.remove('video-playing'); setTimeout(()=>{intro.hidden=true;},1050); };
  video.addEventListener('ended',finish,{once:true});
  video.addEventListener('error',finish,{once:true});
  skip.addEventListener('click',finish);
  video.play().catch(()=>{ $('.video-status span').textContent='点击画面播放片头'; intro.addEventListener('click',()=>video.play().catch(finish),{once:true}); });
  setTimeout(finish,12500);
}

function initCoverParticles() {
  const canvas=$('#coverParticles'), ctx=canvas.getContext('2d'); let dots=[];
  const resize=()=>{const dpr=Math.min(devicePixelRatio,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;canvas.style.width=`${innerWidth}px`;canvas.style.height=`${innerHeight}px`;ctx.setTransform(dpr,0,0,dpr,0,0);dots=Array.from({length:110},(_,i)=>({x:Math.random()*innerWidth,y:Math.random()*2*Math.PI,s:.18+Math.random()*.35,r:.6+Math.random()*1.6,c:i%4===0?'255,220,155':'92,240,233'}));};
  const draw=t=>{ctx.clearRect(0,0,innerWidth,innerHeight);const base=innerHeight*.46,amp=Math.min(24,innerHeight*.03);dots.forEach((d,i)=>{d.x+=d.s;if(d.x>innerWidth+10)d.x=-10;const y=base+Math.sin(d.x*.009+d.y+t*.00035)*amp+Math.sin(d.x*.002+t*.00016)*12;const a=.2+.5*(.5+.5*Math.sin(t*.002+i));ctx.beginPath();ctx.arc(d.x,y,d.r,0,Math.PI*2);ctx.fillStyle=`rgba(${d.c},${a})`;ctx.fill();if(i%12===0){ctx.strokeStyle=`rgba(${d.c},${a*.28})`;ctx.beginPath();ctx.moveTo(d.x-28,y);ctx.lineTo(d.x,y);ctx.stroke();}});requestAnimationFrame(draw);};
  addEventListener('resize',resize);resize();requestAnimationFrame(draw);
}

const windData = [
  { year: 2006, capacity: 252, retireYear: 2026, retire: '3.5—4.5万吨', retireMid: 4 },
  { year: 2007, capacity: 591, retireYear: 2027, retire: '6—8万吨', retireMid: 7 },
  { year: 2008, capacity: 1324, retireYear: 2028, retire: '12—15万吨', retireMid: 13.5 },
  { year: 2009, capacity: 2581, retireYear: 2029, retire: '25—30万吨', retireMid: 27.5 },
  { year: 2010, capacity: 4473, retireYear: 2030, retire: '约50万吨', retireMid: 50 },
  { year: 2011, capacity: 6236, retireYear: 2031, retire: '60—70万吨', retireMid: 65 },
  { year: 2012, capacity: 7532, retireYear: 2032, retire: '50—60万吨', retireMid: 55 },
  { year: 2013, capacity: 9142, retireYear: 2033, retire: '40—50万吨', retireMid: 45 },
  { year: 2014, capacity: 11476, retireYear: 2034, retire: '45—55万吨', retireMid: 50 },
  { year: 2015, capacity: 14510, retireYear: 2035, retire: '50—60万吨', retireMid: 55 },
  { year: 2016, capacity: 16873, retireYear: 2036, retire: '50—60万吨', retireMid: 55 },
  { year: 2017, capacity: 19657, retireYear: 2037, retire: '45—55万吨', retireMid: 50 },
  { year: 2018, capacity: 22100, retireYear: 2038, retire: '35—45万吨', retireMid: 40 },
  { year: 2019, capacity: 25400, retireYear: 2039, retire: '30—40万吨', retireMid: 35 },
  { year: 2020, capacity: 28153, retireYear: 2040, retire: '15—25万吨', retireMid: 20 },
  { year: 2021, capacity: 32848, retireYear: 2041, retire: '15—25万吨', retireMid: 20 },
  { year: 2022, capacity: 36544, retireYear: 2042, retire: '10—20万吨', retireMid: 15 },
  { year: 2023, capacity: 44143, retireYear: 2043, retire: '15—25万吨', retireMid: 20 },
  { year: 2024, capacity: 56126, gridCapacity: 52068, retireYear: 2044, retire: '10—20万吨', retireMid: 15 }
];

const actionNodes = [
  ['万吨级回收工厂', '已投产', '从试点走向工业处理'],
  ['循环托盘产线', '已跑通', '叶片材料转为物流托盘'],
  ['艺术化利用', '已落地', '公共空间与高值化利用'],
  ['自动化切割', '已上线', '识别、拆解与精准分选'],
  ['可回收叶片', '量产推进', '新材料进入规模装机'],
  ['政策框架', '已出台', '责任延伸与回收机制']
];

function getViz(type) {
  const grid = '<div class="viz-grid"></div>';
  if (type === 'capacity') return `${grid}<div class="capacity-module"><div class="module-head"><span>累计风电装机容量 · 2006—2024</span><strong>56,126<small>万千瓦 · 2024吊装口径</small></strong></div><div class="capacity-chart" data-capacity-chart></div><div class="chart-tooltip"></div></div>`;
  if (type === 'hazard') return `${grid}<span class="viz-label">BACKGROUND PROCESS / BLADE RETIREMENT</span><div class="hazard-stream"></div><div class="void"><div><strong>黑洞</strong><span>退役请求队列正在累积</span></div></div><span class="hazard-note n1">填埋 / 焚烧：高环境负担</span><span class="hazard-note n2">自然降解：至少300年</span>`;
  if (type === 'impact') return `${grid}<div class="impact-module"><div class="module-head"><span>减排收益与退役处置负担</span><strong>生命周期天平<small>拖动回收率观察平衡变化</small></strong></div><div class="impact-scale" style="--tilt:7deg"><div class="impact-beam"></div><div class="impact-pan impact-clean"><b>45,000 吨</b><span>单台风机运行20年减排 CO₂ 约</span></div><div class="impact-pan impact-waste"><b>137.5 吨</b><span>填埋焚烧及环境负担（示意）</span></div><div class="impact-core">回收技术<br>可削减 30%—70% 处理碳排放</div></div><div class="impact-control"><label>假设回收率达到</label><input type="range" min="0" max="100" value="30" data-impact-range><output>30%</output></div></div>`;
  if (type === 'split') return `${grid}<div class="split-side"><b>单线推进</b><div class="path-line"></div><p>只装风机<br>不建回收体系<br>最终通向填埋场</p></div><div class="split-side good"><b>并行激活</b><div class="path-line"></div><p>装机同步建设回收工厂<br>通向循环经济</p></div>`;
  if (type === 'helix') return `${grid}<div class="helix-module" data-helix><div class="module-head"><span>双螺旋时间折叠 · 拖动中央探针</span><strong>＋20年<small>装机节点映射退役年份</small></strong></div><div class="helix-stage"><svg class="helix-svg" viewBox="0 0 520 420" role="img" aria-label="风电装机与叶片退役双螺旋"></svg><div class="helix-probe-line"></div><input class="helix-probe" type="range" min="0" max="18" value="2" aria-label="拖动时间探针"></div><div class="helix-info"><div class="probe-year"><i>探针位置</i><span data-probe-year>2008</span></div><div class="helix-card"><span>装机节点</span><b data-install-value>1,324</b><small>万千瓦</small></div><div class="helix-card retire"><span>退役预测 · 2028</span><b data-retire-value>12—15万吨</b><small>单年叶片量区间</small></div></div></div>`;
  if (type === 'actions') return `${grid}<div class="action-module" data-actions-viz><div class="module-head"><span>已激活技能节点 · 06</span><strong>不是从零开始<small>点击卡片查看进展</small></strong></div><div class="action-core"><b>06</b><span>已经点亮<br>仍需扩容</span></div><div class="action-list">${actionNodes.map((node, i) => `<button class="action-node ${i === 0 ? 'active' : ''}" style="--i:${i}" data-action-index="${i}"><b>${i + 1}</b><strong>${node[0]}</strong><small>${node[1]}</small></button>`).join('')}</div></div>`;
  if (type === 'challenges') return `${grid}<div class="challenge-module" data-challenges><div class="module-head"><span>战力评估 · 当前处理能力 &lt; 预测量 5%</span><strong>两道难题<small>材料锁 × 时间线冲突</small></strong></div><div class="challenge-tabs"><button class="challenge-tab active" data-pane="material">01 材料锁</button><button class="challenge-tab" data-pane="time">02 时间线冲突</button></div><div class="challenge-pane active" data-challenge-pane="material"><div class="molecular-lock"><div class="blade-section"></div><div class="molecule-net"></div><div class="lock-icon">▣</div><div class="coverage-gauge"><div><b>&lt;5%</b><span>试点处理能力覆盖率</span></div><div class="gauge-line"><i></i></div></div></div></div><div class="challenge-pane" data-challenge-pane="time"><div class="conflict-timeline"><div class="conflict-axis retire" style="--c:#ff714f"><strong>传统叶片退役压力 · 2026—2044</strong><i style="--x:0%;--w:72%;--c:#ff714f"></i><span>按预测表逐年映射</span></div><div class="conflict-gap">时间差裂谷</div><div class="conflict-axis support" style="--c:#85db5a"><strong>可回收叶片支援</strong><i style="--x:44%;--w:52%;--c:#85db5a"></i><span>规模替代 2035+ · 首批退役 2055+</span></div></div></div></div>`;
  if (type === 'loop') return `${grid}<div class="loop-module" data-loop><div class="module-head"><span>系统模拟 · 加速后的画面</span><strong>闭环正在形成<small>拖动时间轴推进流程</small></strong></div><div class="speed-timeline"><span>2025</span><input type="range" min="2025" max="2050" value="2025" data-loop-range><output>2025</output></div><div class="loop-flow"><i class="flow-particle"></i>${['退役收集','运输入厂','预处理','资源化处理','再生材料','新叶片装机'].map((label,i)=>`<div class="loop-step" data-threshold="${2025+i*5}"><b>${i+1}</b><span>${label}</span></div>`).join('')}</div><div class="loop-metrics"><div><b>物理回收</b><span>传统叶片 → 粉碎 / 成型 → 托盘与建材</span></div><div><b>化学回收</b><span>可回收叶片 → 分离 / 提纯 → 纤维与树脂再生</span></div><div><b>2050</b><span>材料重新进入生产链，能源系统闭环</span></div></div></div>`;
  return grid;
}

function initDynamicVisuals() {
  $$('.capacity-module').forEach(renderCapacityChart);
  $$('.impact-module').forEach(initImpactBalance);
  $$('.helix-module').forEach(initHelix);
  $$('.action-module').forEach(initActionModule);
  $$('.challenge-module').forEach(initChallenges);
  $$('.loop-module').forEach(initLoopModule);
}

function renderCapacityChart(root) {
  const host = $('[data-capacity-chart]', root); if (!host || host.dataset.ready) return;
  host.dataset.ready = 'true';
  const w = 760, h = 380, left = 44, right = 18, top = 38, bottom = 42, max = 60000;
  const plotW = w - left - right, plotH = h - top - bottom, step = plotW / windData.length;
  const x = i => left + step * i + step / 2;
  const y = value => top + plotH - value / max * plotH;
  const bars = windData.map((d,i) => `<rect class="capacity-bar" style="--i:${i}" x="${x(i)-step*.28}" y="${y(d.capacity)}" width="${step*.56}" height="${top+plotH-y(d.capacity)}" rx="2" data-index="${i}"/><circle class="capacity-point" style="--i:${i}" cx="${x(i)}" cy="${y(d.capacity)}" r="3.5" data-index="${i}"/>`).join('');
  const labels = windData.map((d,i) => i % 2 === 0 || i === windData.length-1 ? `<text x="${x(i)}" y="${h-18}" text-anchor="middle">${d.year}</text>` : '').join('');
  const gridLines = [0,20000,40000,60000].map(v => `<line class="gridline" x1="${left}" x2="${w-right}" y1="${y(v)}" y2="${y(v)}"/><text x="${left-7}" y="${y(v)+3}" text-anchor="end">${v/10000}亿</text>`).join('');
  const line = windData.map((d,i) => `${i?'L':'M'} ${x(i)} ${y(d.capacity)}`).join(' ');
  host.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="2006至2024年中国风电累计装机容量"><line class="axis" x1="${left}" x2="${w-right}" y1="${top+plotH}" y2="${top+plotH}"/>${gridLines}${bars}<path class="capacity-line" d="${line}"/>${labels}<text class="milestone" x="${x(4)}" y="${y(windData[4].capacity)-12}" text-anchor="middle">2010 全球第一</text><text class="milestone" x="${x(18)-4}" y="${y(windData[18].capacity)-12}" text-anchor="end">56,126</text></svg>`;
  const tooltip = $('.chart-tooltip', root);
  $$('[data-index]', host).forEach(el => {
    el.addEventListener('pointerenter', () => {
      const d = windData[+el.dataset.index];
      tooltip.innerHTML = `<b>${d.year}年 · ${d.capacity.toLocaleString()}</b>累计装机（万千瓦）${d.gridCapacity ? `<br>并网口径：${d.gridCapacity.toLocaleString()} 万千瓦` : ''}`;
      tooltip.classList.add('show');
    });
    el.addEventListener('pointermove', e => { const box=root.getBoundingClientRect(); tooltip.style.left=`${e.clientX-box.left}px`; tooltip.style.top=`${e.clientY-box.top}px`; });
    el.addEventListener('pointerleave', () => tooltip.classList.remove('show'));
  });
}

function initImpactBalance(root) {
  const input = $('[data-impact-range]', root), output = $('output', root), scale = $('.impact-scale', root);
  if (!input) return;
  const update = () => { const rate=+input.value; output.value=`${rate}%`; output.textContent=`${rate}%`; scale.style.setProperty('--tilt', `${7-rate*.11}deg`); };
  input.addEventListener('input', update); update();
}

function initHelix(root) {
  const svg = $('.helix-svg', root), slider = $('.helix-probe', root); if (!svg || svg.dataset.ready) return;
  svg.dataset.ready = 'true';
  const makeStrand = (startY, spanY, amp, phase) => windData.map((d,i) => [260 + Math.sin(i*.85+phase)*amp, startY + spanY*i/(windData.length-1)]);
  const a1=makeStrand(22,170,64,0), a2=makeStrand(22,170,64,Math.PI), r1=makeStrand(226,170,70,.5), r2=makeStrand(226,170,70,Math.PI+.5);
  const path = pts => pts.map((p,i)=>`${i?'L':'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const rungs = (p1,p2,cls) => p1.map((p,i)=>`<line class="helix-rung" x1="${p[0]}" y1="${p[1]}" x2="${p2[i][0]}" y2="${p2[i][1]}"/><circle class="${cls}" cx="${p[0]}" cy="${p[1]}" r="2.5"/>`).join('');
  svg.innerHTML = `<text x="18" y="18">装机螺旋 · 2006—2024</text><path class="install-path" d="${path(a1)}"/><path class="install-path" d="${path(a2)}"/>${rungs(a1,a2,'install-dot')}<text x="18" y="222">退役螺旋 · 2026—2044</text><path class="retire-path" d="${path(r1)}"/><path class="retire-path" d="${path(r2)}"/>${rungs(r1,r2,'retire-dot')}`;
  const update = () => {
    const i=+slider.value, d=windData[i], pct=7+i/18*86;
    $('[data-probe-year]', root).textContent=d.year;
    $('[data-install-value]', root).textContent=d.capacity.toLocaleString();
    $('[data-retire-value]', root).textContent=d.retire;
    $('.helix-card.retire span', root).textContent=`退役预测 · ${d.retireYear}`;
    root.style.setProperty('--probe-y', `${pct}%`);
  };
  slider.addEventListener('input', update); slider.addEventListener('pointerdown', ()=>clearInterval(root._probeTimer)); update();
  root._probeTimer=setInterval(()=>{ if(!document.body.contains(root)){clearInterval(root._probeTimer);return;} slider.value=(+slider.value+1)%windData.length; update(); },2200);
}

function initActionModule(root) {
  const core=$('.action-core',root);
  $$('.action-node',root).forEach(btn=>btn.addEventListener('click',()=>{ const i=+btn.dataset.actionIndex; $$('.action-node',root).forEach(x=>x.classList.toggle('active',x===btn)); core.innerHTML=`<b>0${i+1}</b><span>${actionNodes[i][0]}<br>${actionNodes[i][2]}</span>`; }));
}

function initChallenges(root) {
  const tabs=$$('.challenge-tab',root), panes=$$('.challenge-pane',root); let index=0;
  const show=i=>{index=i;tabs.forEach((x,n)=>x.classList.toggle('active',n===i));panes.forEach((x,n)=>x.classList.toggle('active',n===i));};
  tabs.forEach((btn,i)=>btn.addEventListener('click',()=>show(i))); root._challengeTimer=setInterval(()=>{if(!document.body.contains(root)){clearInterval(root._challengeTimer);return;} show((index+1)%2);},6000);
}

function initLoopModule(root) {
  const input=$('[data-loop-range]',root), output=$('output',root), steps=$$('.loop-step',root), particle=$('.flow-particle',root);
  const update=()=>{const year=+input.value;output.value=year;output.textContent=year;steps.forEach(s=>s.classList.toggle('active',year>=+s.dataset.threshold));particle.style.setProperty('--speed',`${Math.max(1.8,5-(year-2025)*.1)}s`);};
  input.addEventListener('input',update);input.addEventListener('pointerdown',()=>clearInterval(root._loopTimer));update();root._loopTimer=setInterval(()=>{if(!document.body.contains(root)){clearInterval(root._loopTimer);return;}input.value=+input.value>=2050?2025:+input.value+1;update();},420);
}

function selectRoute(route) {
  activeRoute = route; activeChapter = 0;
  $('#simulation').classList.remove('hidden');
  $('#routeCode').textContent = `PATH / ${route}`;
  $('#routeName').textContent = routeData[route].name;
  $('#simStatus').textContent = '连续阅读模式';
  $('#simulation').style.setProperty('--cyan', route === 'A' ? '#75f4ee' : '#ffc85c');
  const buttons = routeData[route].chapters.map((c, i) => `<button class="chapter-btn ${i === 0 ? 'active' : ''}" data-chapter="${i}"><b>${i + 1}</b>${c.kicker}</button>`).join('');
  $('#chapterButtons').innerHTML = buttons;
  $$('.chapter-btn').forEach(btn => btn.addEventListener('click', () => setChapter(+btn.dataset.chapter)));
  renderRouteStack();
  setTimeout(() => $('#simulation').scrollIntoView({ behavior: 'smooth' }), 60);
}

function setChapter(index) {
  if (index < 0 || index > 3) return;
  const panel = $(`.story-panel[data-chapter="${index}"]`);
  if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderChapterMedia(chapter) {
  const media = chapter.media || [];
  if (!media.length) return '';
  return `<figure class="story-media ${media.length > 1 ? 'story-media-grid' : ''}">
    ${media.map((item, index) => `<button type="button" class="story-media-item" data-image-src="${item.src}" data-image-alt="${item.alt}" aria-label="点开放大：${item.alt}"><img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async"><span>${chapter.code}${media.length > 1 ? ` · 0${index + 1}` : ''}</span><i aria-hidden="true"></i></button>`).join('')}
  </figure>`;
}

function renderRouteStack() {
  const chapters = routeData[activeRoute].chapters;
  const summary = activeRoute === 'A'
    ? { src: 'assets/A结算.jpg', alt: '路线A结算：新能源成就成立，同时修复回收体系缺口' }
    : { src: 'assets/B结算.jpg', alt: '路线B结算：回收行动已开始，同时需要持续扩容' };
  $('#storyStack').innerHTML = chapters.map((chapter, index) => `
    <article class="story-panel" data-chapter="${index}" data-progress="0${index + 1} / 04">
      <div class="story-number">${chapter.code}</div>
      <div class="story-content">
        <div class="story-kicker">${chapter.kicker.toUpperCase()}</div>
        <h3>${chapter.title}</h3>
        <p class="story-lead">${chapter.lead}</p>
        <div class="story-quote"><span>系统旁白</span><p>${chapter.narration}</p></div>
        <div class="data-actions">${chapter.actions.map(([key, label]) => `<button class="data-btn" data-open="${key}">＋ ${label}</button>`).join('')}</div>
      </div>
      <div class="story-visual-stack">
        ${renderChapterMedia(chapter)}
        <div class="story-viz ${chapter.viz}-viz">${getViz(chapter.viz)}</div>
      </div>
    </article>
  `).join('') + `
    <div class="route-finish">
      <figure class="route-summary"><button type="button" class="route-summary-media" data-image-src="${summary.src}" data-image-alt="${summary.alt}" aria-label="点开放大：${summary.alt}"><img src="${summary.src}" alt="${summary.alt}" loading="lazy" decoding="async"><i aria-hidden="true"></i></button></figure>
      <div>
        <span>PATH / ${activeRoute} · COMPLETE</span>
        <h3>路线阅读完成</h3>
        <p>你已经走完四个节点。现在，系统允许进入最后的协同部分。</p>
        <button class="primary-btn" id="enterConvergence">进入协同系统 <span>→</span></button>
      </div>
    </div>`;

  $$('.data-btn', $('#storyStack')).forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.open)));
  $$('[data-image-src]', $('#storyStack')).forEach(btn => btn.addEventListener('click', () => openImageModal(btn.dataset.imageSrc, btn.dataset.imageAlt)));
  $('#enterConvergence').addEventListener('click', enterConvergence);
  initDynamicVisuals();
  observeChapters();
  setActiveChapter(0);
}

function setActiveChapter(index) {
  activeChapter = index;
  $$('.chapter-btn').forEach((btn, i) => btn.classList.toggle('active', i === index));
  $('#chapterProgress').style.height = `${(index + 1) * 25}%`;
  $('#simStatus').textContent = index === 3 ? '最终节点阅读中' : `节点 0${index + 1} 阅读中`;
}

function observeChapters() {
  if (chapterObserver) chapterObserver.disconnect();
  chapterObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActiveChapter(+visible.target.dataset.chapter);
  }, { rootMargin: '-35% 0px -45%', threshold: [0, .15, .35, .6] });
  $$('.story-panel', $('#storyStack')).forEach(panel => chapterObserver.observe(panel));
}

function enterConvergence() {
  convergenceUnlocked = true;
  $('#converge').classList.remove('locked');
  const nav = $('.nav-link[data-target="converge"]');
  nav.classList.remove('gated'); nav.setAttribute('aria-disabled', 'false');
  setTimeout(() => $('#converge').scrollIntoView({ behavior: 'smooth' }), 50);
}

function returnToChoice() {
  convergenceUnlocked = false;
  $('#converge').classList.add('locked');
  $('#simulation').classList.add('hidden');
  const nav = $('.nav-link[data-target="converge"]');
  nav.classList.add('gated'); nav.setAttribute('aria-disabled', 'true');
  activeChapter = 0;
  setTimeout(() => $('#explore').scrollIntoView({ behavior: 'smooth' }), 30);
}

function showGateHint(target) {
  const el = target === 'converge' ? $('.nav-link[data-target="converge"]') : $('#startExperience');
  el.classList.remove('gate-hint'); void el.offsetWidth; el.classList.add('gate-hint');
  setTimeout(() => el.classList.remove('gate-hint'), 1000);
}

function getModalData(key) {
  if (key === 'achievement') return { tag:'ACHIEVEMENT UNLOCKED', title:'全球排名变化', html:`<figure class="modal-media"><img src="assets/第一个解锁成就.jpg" alt="首个成就解锁：全球排名变化" loading="lazy"></figure><h4>捕风时代：中国风电的加速二十年</h4><div class="rank-timeline"><div class="rank-step"><b>2010</b><span>累计装机首次超过美国，成为全球第一</span></div><div class="rank-step"><b>2024</b><span>吊装口径 56,126 万千瓦，并网口径 52,068 万千瓦</span></div><div class="rank-step"><b>15年</b><span>2010—2024 连续位居全球第一</span></div></div><div class="data-grid"><div class="data-cell"><b>70%</b><span>2024年全球新增风电装机中中国占比</span></div><div class="data-cell"><b>46%</b><span>全球累计风电装机中中国占比</span></div><div class="data-cell"><b>56,126</b><span>2024年吊装口径，万千瓦</span></div></div><p>装机增长主图使用预测表中的 2006—2024 年累计装机数据；全球排名与份额信息按参考素材呈现。</p>` };
  if (key === 'blade') return { tag:'DATA UPDATE', title:'叶片长度与材料演进', html:`<figure class="modal-media"><img src="assets/数据更新.jpg" alt="数据更新：叶片长度与材料演进" loading="lazy"></figure><p>拖动滑块观察叶片从早期约30米向超长柔性叶片演进。叶片越长，扫风面积越大，对材料强度与回收设计的要求也越高。</p><div class="blade-evolution" data-blade-evolution><div class="blade-silhouettes">${[[2006,30],[2009,45],[2012,60],[2015,75],[2018,90],[2021,110],[2023,123],[2025,153]].map((d,i)=>`<i class="blade-unit" style="--h:${d[1]/153*100}%;--i:${i}" data-y="${d[0]}"></i>`).join('')}</div><input class="blade-range" type="range" min="0" max="7" value="7"><div class="data-grid"><div class="data-cell"><b data-blade-length>153米</b><span>当前探针叶片长度</span></div><div class="data-cell"><b>玻璃纤维</b><span>增强环氧树脂</span></div><div class="data-cell"><b>难降解</b><span>热固性结构不可逆</span></div></div></div>` };
  if (key === 'map') return { tag:'MAP UPDATE', title:'风电场分布与重点区域', html:`<figure class="modal-media modal-media-portrait"><img src="assets/风电场分布图.jpg" alt="中国风电场重点区域分布图" loading="lazy"></figure><p>光点表示装机较为集中的重点区域。下方保留原有动态网络表达，可继续查看重点区域。</p><div class="map-stage"><div class="map-grid"></div><div class="china-shape"></div><i class="map-point" style="--x:25%;--y:46%;--d:.1s" data-name="新疆"></i><i class="map-point" style="--x:49%;--y:31%;--d:.4s" data-name="内蒙古"></i><i class="map-point" style="--x:68%;--y:47%;--d:.8s" data-name="河北"></i><i class="map-point" style="--x:74%;--y:63%;--d:1.1s" data-name="江苏沿海"></i><div class="map-legend">装机密度 <i></i></div></div>` };
  if (key === 'retire') return { tag:'RETIREMENT FORECAST', title:'叶片退役预测表 · 2026—2044', html:`<p>以下数据严格使用《双螺旋探针风电装机与叶片退役预测表》。柱高采用区间中位值，表格保留原始预测区间。</p><div class="retire-modal-chart" data-retire-chart></div><div class="forecast-table"><table><thead><tr><th>装机年份</th><th>累计装机</th><th>退役年份</th><th>单年叶片量</th></tr></thead><tbody>${windData.map(d=>`<tr><td>${d.year}</td><td>${d.capacity.toLocaleString()}万千瓦</td><td>${d.retireYear}</td><td>${d.retire}</td></tr>`).join('')}</tbody></table></div>` };
  if (key === 'mapping') return { tag:'TIME MAPPING', title:'装机—退役二十年映射', html:`<p>拖动年份探针，查看任一装机节点在20年后的退役映射。</p><div class="mapping-control" data-mapping-control><input type="range" min="0" max="18" value="2"><div class="data-grid"><div class="data-cell"><b data-map-install-year>2008</b><span>装机年份</span></div><div class="data-cell"><b data-map-capacity>1,324万千瓦</b><span>累计装机</span></div><div class="data-cell"><b data-map-retire>2028 · 12—15万吨</b><span>退役年份与单年叶片量</span></div></div></div>` };
  if (key === 'timegap') return { tag:'TIMELINE CONFLICT', title:'时间差裂谷', html:`<div class="data-grid"><div class="data-cell"><b>2026—2044</b><span>预测表覆盖的传统叶片退役年份</span></div><div class="data-cell"><b>2035+</b><span>可回收叶片规模替代节点（参考情景）</span></div><div class="data-cell"><b>2055+</b><span>首批可回收叶片退役节点（参考情景）</span></div></div><p>传统叶片的退役压力先到，可回收叶片的回收优势后到。前半程仍需要依靠机械回收、协同处置和既有叶片的存量治理。</p>` };
  return modalContent[key];
}

function openModal(key) {
  const data = getModalData(key); if (!data) return;
  $('#modal').classList.remove('image-viewer');
  $('#modalTag').textContent = data.tag; $('#modalTitle').textContent = data.title; $('#modalBody').innerHTML = data.html;
  $('#modal').hidden = false; document.body.classList.add('modal-open');
  initModalVisuals(key);
}

function openImageModal(src, alt) {
  $('#modal').classList.add('image-viewer');
  $('#modalTag').textContent = 'IMAGE VIEWER';
  $('#modalTitle').textContent = alt;
  $('#modalBody').innerHTML = `<figure class="zoomed-media"><img src="${src}" alt="${alt}"></figure>`;
  $('#modal').hidden = false;
  document.body.classList.add('modal-open');
}

function initModalVisuals(key) {
  if (key === 'blade') {
    const root=$('[data-blade-evolution]'), input=$('input',root), lengths=[30,45,60,75,90,110,123,153];
    input.addEventListener('input',()=>{ $('[data-blade-length]',root).textContent=`${lengths[+input.value]}米`; $$('.blade-unit',root).forEach((x,i)=>x.style.opacity=i<=+input.value?'1':'.22'); });
  }
  if (key === 'mapping') {
    const root=$('[data-mapping-control]'), input=$('input',root);
    const update=()=>{const d=windData[+input.value];$('[data-map-install-year]',root).textContent=d.year;$('[data-map-capacity]',root).textContent=`${d.capacity.toLocaleString()}万千瓦`;$('[data-map-retire]',root).textContent=`${d.retireYear} · ${d.retire}`;};
    input.addEventListener('input',update); update();
  }
  if (key === 'retire') renderRetireModalChart($('[data-retire-chart]'));
}

function renderRetireModalChart(host) {
  if (!host) return; const w=780,h=220,left=38,bottom=32,max=70,step=(w-left-12)/windData.length;
  const bars=windData.map((d,i)=>{const bh=d.retireMid/max*(h-bottom-18);return `<rect x="${left+i*step+5}" y="${h-bottom-bh}" width="${Math.max(8,step-10)}" height="${bh}" rx="2" style="--i:${i}"/><text x="${left+i*step+step/2}" y="${h-12}" text-anchor="middle">${i%2===0||i===18?d.retireYear:''}</text>`;}).join('');
  host.innerHTML=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="2026至2044年退役叶片量预测"><line x1="${left}" x2="${w-10}" y1="${h-bottom}" y2="${h-bottom}"/>${bars}<text x="6" y="17">万吨</text></svg>`;
}
function closeModal() { $('#modal').hidden = true; $('#modal').classList.remove('image-viewer'); document.body.classList.remove('modal-open'); }

function initEndingVideo() {
  const video = $('#endingVideo');
  if (!video) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting && entry.intersectionRatio > .35) video.play().catch(() => {});
    else video.pause();
  }), { threshold: [0, .35, .7] });
  observer.observe(video);
}

function init() {
  history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  initOpeningSequence();
  initCoverParticles();
  initStarfield();
  initAmbientParticles();
  initEndingVideo();
  const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: .12 });
  $$('.reveal').forEach(el => observer.observe(el));
  setTimeout(() => $$('.hero .reveal').forEach(el => el.classList.add('visible')), 120);

  $$('.route-card').forEach(btn => btn.addEventListener('click', () => selectRoute(btn.dataset.route)));
  $$('[data-target]').forEach(btn => btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    if (!journeyStarted && target !== 'home') { showGateHint('start'); return; }
    if (target === 'converge' && !convergenceUnlocked) { showGateHint('converge'); return; }
    const el = document.getElementById(target); if (el) el.scrollIntoView({ behavior: 'smooth' });
  }));
  $$('[data-open]').forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.open)));
  $$('[data-close]').forEach(btn => btn.addEventListener('click', closeModal));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  $('#startExperience').addEventListener('click', () => {
    journeyStarted = true;
    document.body.classList.remove('intro-locked');
    document.body.classList.remove('pre-system');
    const nav = $('.nav-link[data-target="explore"]');
    nav.classList.remove('gated'); nav.setAttribute('aria-disabled', 'false');
    setTimeout(() => $('#explore').scrollIntoView({ behavior: 'smooth' }), 40);
  });
  $('#backToChoice').addEventListener('click', returnToChoice);
  $('#restartExperience').addEventListener('click', returnToChoice);

  const sectionObserver = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { $$('.nav-link').forEach(n => n.classList.toggle('active', n.dataset.target === e.target.id || (e.target.id === 'simulation' && n.dataset.target === 'explore'))); } }), { rootMargin: '-40% 0px -50%' });
  $$('.section').forEach(s => sectionObserver.observe(s));

  const counter = $('.counter'); const start = performance.now();
  function tick(now) { const p = Math.min(1, (now - start) / 1200); counter.textContent = Math.round(20 * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); }
  requestAnimationFrame(tick);
}

document.addEventListener('DOMContentLoaded', init);
