import { useMemo, useState } from 'react';
import { ArrowRight, Briefcase, Mail } from 'lucide-react';

type Tab = 'home' | 'about' | 'works' | 'products';

const tabLabels: Record<Tab, string> = {
  home: '首页',
  about: '关于我',
  works: '精彩瞬间',
  products: '产品',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const tabs = useMemo(() => ['home', 'about', 'works', 'products'] as const, []);

  return (
    <div className="min-h-screen flex flex-col items-center pt-8 pb-20 px-4 md:px-8 bg-white text-black">
      <nav className="fixed top-8 z-50 w-full max-w-5xl px-4">
        <div className="bg-yellow-300 neo-border rounded-full py-3 px-6 flex items-center justify-between neo-shadow-lg relative group">
          {/* 背景装饰小元素 - 调整为绝对可见并在框内/边缘显眼位置 */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')] opacity-50 pointer-events-none rounded-full"></div>
          
          {/* 默认一直显示的装饰元素，不仅悬浮才显示 */}
          <div className="absolute -top-3 left-1/4 text-3xl animate-bounce pointer-events-none z-20">✨</div>
          <div className="absolute -bottom-3 right-1/3 text-3xl animate-pulse pointer-events-none z-20">🌸</div>
          <div className="absolute top-2 right-16 text-2xl -rotate-12 pointer-events-none z-20">🍀</div>

          <button
            onClick={() => setActiveTab('home')}
            className="w-8 h-8 rounded-full border-4 border-black flex items-center justify-center font-bold text-xl hover:bg-white transition-colors bg-white relative z-10"
          >
            O
          </button>

          <div className="hidden md:flex items-center gap-8 font-semibold relative z-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`transition-all duration-300 hover:text-accent-pink hover:scale-110 ${
                  activeTab === tab ? 'text-accent-pink underline underline-offset-4 font-extrabold' : 'text-black'
                }`}
              >
                {tabLabels[tab]}
              </button>
            ))}
          </div>

          <button className="bg-black text-white p-2 rounded-lg hover:scale-110 hover:-rotate-6 transition-all relative z-10 neo-border border-2">
            <Mail size={20} />
          </button>
        </div>
      </nav>

      <main className="w-full max-w-6xl mt-24">
        {activeTab === 'home' && <HomeView onNavigate={setActiveTab} />}
        {activeTab === 'about' && <AboutView />}
        {activeTab === 'works' && <WorksView />}
        {activeTab === 'products' && <ProductsView />}
      </main>
    </div>
  );
}

function HomeView({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  return (
    <div className="space-y-20 py-10">
      <section className="flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            我是{' '}
            <span className="bg-pink-300 text-white px-4 py-2 rounded-xl inline-block -rotate-3 transition-transform hover:scale-110 hover:rotate-3 hover:shadow-lg cursor-default neo-border">黄可欣</span>
            ,
            <br />
            一名热爱生活的
            <br />
            <span className="bg-blue-300 text-white px-4 py-2 rounded-xl inline-block rotate-3 transition-transform hover:scale-110 hover:-rotate-3 hover:shadow-lg cursor-default neo-border mt-2">大学生</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            热爱文字，亲近大自然，脑内常驻天马行空，现实里偏爱一个人旅行。
          </p>
        </div>

        <div className="flex-1 relative group mt-12 lg:mt-0">
          {/* 俏皮的背景色块（不规则形状底座） */}
          <div className="absolute inset-0 bg-accent-yellow rounded-[40px] rounded-tl-[80px] rounded-br-[80px] -rotate-3 transform group-hover:rotate-0 transition-transform duration-500 opacity-80 border-4 border-black"></div>
          
          {/* 小元素点缀：星星和波浪线 */}
          <div className="absolute -top-8 -right-6 text-5xl animate-bounce z-20 opacity-0 group-hover:opacity-100 transition-opacity">✨</div>
          <div className="absolute -bottom-6 -left-6 text-4xl animate-pulse z-20 opacity-0 group-hover:opacity-100 transition-opacity">🌸</div>

          <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden neo-border bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-hover:-translate-y-4 group-hover:-translate-x-2 transition-transform duration-500 z-10 m-4">
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img
              src="/profile.jpg"
              alt="头像"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
            />
            
            {/* 拍立得风格的底部白边装饰 */}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-white border-t-4 border-black flex items-center justify-center z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <span className="font-bold text-sm tracking-widest text-black">HELLO WORLD ✌️</span>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-accent-yellow text-black py-6 -mx-4 md:-mx-8 rotate-[-2deg] overflow-hidden whitespace-nowrap flex gap-12 items-center neo-border neo-shadow-lg relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4xKSIvPjwvc3ZnPg==')] opacity-50"></div>
        <div className="flex animate-marquee gap-12 relative z-10">
          {Array(10)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="flex items-center gap-6 text-3xl font-extrabold tracking-wide">
                <span className="text-accent-pink">✧</span>
                生活美学玩家
                <span className="text-accent-blue">✦</span>
                灵魂自由行者
              </div>
            ))}
        </div>
      </div>

      <section className="space-y-16 relative">
        {/* 背景装饰元素 */}
        <div className="absolute -top-10 -left-10 w-20 h-20 bg-accent-yellow rounded-full opacity-50 blur-xl"></div>
        <div className="absolute top-20 -right-10 w-32 h-32 bg-accent-blue rounded-full opacity-30 blur-2xl"></div>

        <div className="text-center space-y-6 relative z-10">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-extrabold relative">
              大学生活
              <span className="bg-pink-300 text-white px-4 py-2 rounded-xl inline-block -rotate-2 ml-2 neo-border shadow-sm hover:rotate-3 hover:scale-105 transition-transform cursor-default">
                三大主线
              </span>
              {/* 标题上的小点缀 */}
              <div className="absolute -top-6 -right-6 text-3xl animate-bounce">✨</div>
            </h2>
          </div>
          <p className="text-gray-500 font-medium tracking-wide">在跌跌撞撞中，找到自己的节奏</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative z-10 px-4 md:px-0">
          {[
            {
              title: '自我成长线',
              icon: '🌱',
              color: 'bg-white',
              borderColor: 'border-accent-blue',
              shadowColor: 'hover:shadow-[8px_8px_0px_0px_rgba(59,130,246,1)]',
              desc: '建立独立认知与稳定内核，在试错中明确方向。',
              textColor: 'text-black',
              descColor: 'text-gray-600',
              rotation: 'hover:-rotate-2',
            },
            {
              title: '热爱探索线',
              icon: '🎨',
              color: 'bg-white',
              borderColor: 'border-accent-pink',
              shadowColor: 'hover:shadow-[8px_8px_0px_0px_rgba(236,72,153,1)]',
              desc: '用文字持续输出，把热爱，活成专长。',
              textColor: 'text-black',
              descColor: 'text-gray-600',
              rotation: 'hover:rotate-2',
              marginTop: 'md:mt-12', // 中间卡片错落排版
            },
            {
              title: '自由体验线',
              icon: '🕊️',
              color: 'bg-white',
              borderColor: 'border-accent-yellow',
              shadowColor: 'hover:shadow-[8px_8px_0px_0px_rgba(250,204,21,1)]',
              desc: '独行看世界，不被规训，忠于本心。',
              textColor: 'text-black',
              descColor: 'text-gray-600',
              rotation: 'hover:-rotate-2',
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`group relative p-8 h-72 flex flex-col bg-white border-4 border-black rounded-3xl transition-all duration-300 cursor-default ${item.shadowColor} hover:-translate-y-4 ${item.rotation} ${item.marginTop || ''}`}
            >
              {/* 卡片顶部的彩色粗条 */}
              <div className={`absolute top-0 left-0 w-full h-4 ${item.borderColor.replace('border-', 'bg-')} border-b-4 border-black rounded-t-2xl`}></div>
              
              {/* 图标装饰 */}
              <div className={`absolute -top-8 -right-4 w-16 h-16 ${item.borderColor.replace('border-', 'bg-')} border-4 border-black rounded-full flex items-center justify-center text-3xl z-20 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                {item.icon}
              </div>

              <div className="relative z-10 flex flex-col h-full mt-4">
                <h3 className={`text-2xl font-extrabold mb-4 ${item.textColor} group-hover:${item.borderColor.replace('border-', 'text-')} transition-colors`}>
                  {item.title}
                </h3>
                
                {/* 描述文字带淡入上浮效果 */}
                <div className="flex-1 flex items-center">
                  <p className={`font-medium leading-relaxed text-lg ${item.descColor} relative`}>
                    {/* 引号装饰 */}
                    <span className="text-4xl text-gray-200 absolute -top-4 -left-4 -z-10 font-serif opacity-50 group-hover:opacity-100 transition-opacity">"</span>
                    {item.desc}
                  </p>
                </div>
                
                {/* 底部的小箭头装饰 */}
                <div className="mt-auto flex justify-end overflow-hidden">
                  <ArrowRight
                    size={24}
                    className={`opacity-0 -translate-x-8 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ${item.borderColor.replace('border-', 'text-')}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AboutView() {
  return (
    <div className="space-y-20 py-10">
      <section className="text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-extrabold">
          关于 <span className="bg-pink-300 text-white px-4 py-2 rounded-xl inline-block -rotate-3 transition-transform hover:scale-110 hover:rotate-3 hover:shadow-lg cursor-default neo-border ml-2">我</span>
        </h1>
      </section>

      <div className="space-y-12 max-w-5xl mx-auto relative px-4">
        {/* 背景虚线连接 */}
        <div className="hidden md:block absolute left-12 top-24 bottom-24 w-1 border-l-4 border-dashed border-gray-200 -z-10"></div>

        <div className="text-center mb-16 relative">
          <div className="inline-block relative">
            <h2 className="text-3xl font-extrabold inline-block border-b-4 border-black pb-2 px-4 relative z-10 bg-white">👀 最近在忙啥？</h2>
            <div className="absolute -bottom-2 -right-4 w-12 h-4 bg-accent-pink -z-10 -rotate-6"></div>
          </div>
        </div>

        <div className="relative group hover:-translate-y-2 transition-transform duration-300">
          {/* 装饰小元素 */}
          <div className="absolute -top-4 -left-4 w-8 h-8 bg-accent-yellow rounded-full border-2 border-black opacity-0 group-hover:opacity-100 transition-opacity z-20"></div>
          
          <div className="neo-card p-6 md:p-8 bg-blue-50 border-4 border-black flex flex-col md:flex-row gap-6 md:gap-8 items-start neo-shadow-lg ml-0 md:ml-8 relative z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue opacity-20 rounded-bl-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
            {/* 背景点缀小元素 */}
            <div className="absolute bottom-4 right-8 text-4xl opacity-10 rotate-12">⭐</div>
            
            <div className="w-16 h-16 shrink-0 bg-accent-blue rounded-2xl border-4 border-black flex items-center justify-center text-black font-black text-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-12 transition-transform">1</div>
            <div className="space-y-4 relative z-10">
              <h3 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
                解锁新技能：疯狂输入中 <span className="text-4xl animate-bounce">📚</span>
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed font-medium bg-white/80 p-4 rounded-xl border-2 border-dashed border-blue-300">
                最近迷上了探索未知领域，从心理学到悬疑推理。
                <br />
                不是在看书，就是在去图书馆的路上。
              </p>
            </div>
          </div>
        </div>

        <div className="relative group hover:-translate-y-2 transition-transform duration-300">
          <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent-pink rounded-sm border-2 border-black rotate-12 opacity-0 group-hover:opacity-100 transition-opacity z-20"></div>
          
          <div className="neo-card p-6 md:p-8 bg-yellow-50 border-4 border-black flex flex-col md:flex-row gap-6 md:gap-8 items-start neo-shadow-lg mr-0 md:mr-8 relative z-10 overflow-hidden">
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-accent-yellow opacity-30 rounded-tl-full -mr-10 -mb-10 group-hover:scale-150 transition-transform duration-500"></div>
            {/* 背景点缀小元素 */}
            <div className="absolute top-8 left-1/2 text-4xl opacity-10 -rotate-12">✨</div>
            
            <div className="w-16 h-16 shrink-0 bg-white rounded-tr-2xl rounded-bl-2xl border-4 border-black flex items-center justify-center text-black font-black text-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:-rotate-12 transition-transform">2</div>
            <div className="space-y-4 relative z-10">
              <h3 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
                专业学习不懈怠 <span className="text-4xl">💻</span>
              </h3>
              <div className="bg-white/80 p-5 rounded-xl border-2 border-yellow-300 space-y-2">
                <p className="text-gray-800 text-lg leading-relaxed font-medium">三段论、假言推理、谬误分析……最近一头扎进了逻辑学的奇妙世界里。 虽然常常被绕得晕头转向，但那种拨开迷雾、让思维变得清晰犀利的过程，真的超级上头！</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group hover:-translate-y-2 transition-transform duration-300">
          <div className="absolute -bottom-4 left-1/2 w-8 h-8 bg-accent-blue rounded-lg border-2 border-black rotate-45 opacity-0 group-hover:opacity-100 transition-opacity z-20"></div>
          
          <div className="neo-card p-6 md:p-8 bg-pink-50 border-4 border-black flex flex-col md:flex-row gap-6 md:gap-8 items-start neo-shadow-lg ml-0 md:ml-8 relative z-10 overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-accent-pink opacity-20 rounded-br-full -ml-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
            {/* 背景点缀小元素 */}
            <div className="absolute bottom-8 right-1/4 text-4xl opacity-10 rotate-45">💖</div>
            
            <div className="w-16 h-16 shrink-0 bg-accent-pink rounded-tl-2xl rounded-br-2xl border-4 border-black flex items-center justify-center text-black font-black text-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-12 transition-transform">3</div>
            <div className="space-y-4 relative z-10">
              <h3 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3">
                走街串巷：捕捉生活碎片 <span className="text-4xl animate-pulse">📸</span>
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed font-medium border-l-4 border-pink-400 pl-4 bg-white/60 p-4 rounded-r-xl">
                学累了就去放风！周末喜欢去城市的犄角旮旯转悠。
                <br />
                看大爷下棋、撸路边的流浪猫、拍一场绝美的日落。生活嘛，就是要慢慢品。
              </p>
            </div>
          </div>
        </div>

        {/* 新增：烦恼的部分 */}
        <div className="text-center mt-20 mb-16 relative">
          <div className="inline-block relative">
            <h2 className="text-3xl font-extrabold inline-block border-b-4 border-black pb-2 px-4 relative z-10 bg-white">😫 最近的烦恼</h2>
            <div className="absolute -bottom-2 -right-4 w-12 h-4 bg-accent-yellow -z-10 rotate-6"></div>
          </div>
        </div>

        <div className="relative group hover:-translate-y-2 transition-transform duration-300">
          <div className="absolute -top-4 right-1/4 w-8 h-8 bg-gray-800 rounded-full border-2 border-black rotate-12 opacity-0 group-hover:opacity-100 transition-opacity z-20"></div>
          
          {/* 调侃小标签 - 放在卡片左上方空白处 */}
          <div className="absolute -top-6 -left-6 bg-blue-500 text-yellow-300 font-black px-4 py-2 rounded-xl border-4 border-black rotate-[-10deg] z-30 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-pulse text-xl">#不想当师范生的第N天 🥲</div>

          <div className="neo-card p-6 md:p-8 bg-gray-50 border-4 border-black flex flex-col md:flex-row gap-6 md:gap-8 items-start neo-shadow-lg mx-0 md:mx-4 relative z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gray-200 opacity-50 rounded-bl-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
            {/* 背景点缀小元素 */}
            <div className="absolute bottom-8 left-1/4 text-4xl opacity-20 -rotate-12">🌪️</div>
            
            <div className="w-16 h-16 shrink-0 bg-accent-yellow rounded-xl border-4 border-black flex items-center justify-center text-black font-black text-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:-rotate-12 transition-transform">?</div>
            <div className="space-y-4 relative z-10 w-full">
              <h3 className="text-2xl md:text-3xl font-extrabold flex items-center gap-3 text-gray-800">
                教技课：痛并快乐着 <span className="text-4xl animate-bounce">💻</span>
              </h3>
              <div className="bg-white/90 p-5 rounded-xl border-2 border-gray-800 space-y-3 shadow-inner">
                <p className="text-gray-800 text-lg font-medium whitespace-nowrap overflow-hidden text-ellipsis">令人头疼的教技课！繁琐的课件制作、教学安排，还有让人抓狂的排版、语言表达和教姿教态......</p>
                <div className="flex items-center gap-2 text-accent-pink font-bold">
                  <span>进度：</span>
                  <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden border-2 border-black">
                    <div className="h-full bg-accent-pink w-1/3 animate-pulse"></div>
                  </div>
                  <span>还在努力挣扎中...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-black text-white -mx-4 md:-mx-8 p-8 md:p-20 rounded-3xl flex flex-col lg:flex-row gap-16">
        <div className="flex-1 space-y-8">
          <h2 className="text-5xl md:text-7xl font-extrabold leading-tight">
            看看我过往的
            <br />
            <span className="bg-purple-400 text-white px-4 py-2 rounded-xl inline-block rotate-2 transition-transform hover:scale-110 hover:-rotate-3 hover:shadow-lg cursor-default neo-border ml-2 mt-4 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">经历</span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            我曾投入大量时间在校内与专业相关的岗位上实践，深入了解后发现与自身兴趣和发展方向并不契合，于是果断选择离开，打算重新寻找更适合自己的路径。
          </p>
        </div>
        <div className="flex-1 space-y-8">
          {[
            {
              date: '2025年2月 - 2026年2月',
              role: '党委统战部/机关党委助理',
              color: 'bg-accent-blue',
              desc: '协助贯彻落实党的统战工作方针和政策，完成学校党建宣传阵地建设工作，定期收集全区高校统战课题。',
            },
            {
              date: '2023年10月 - 2024年12月',
              role: '教工党支部助理',
              color: 'bg-accent-pink',
              desc: '记录党日活动、党小组会等具体党务工作内容，筹备和整理党务知识、学院重大党建专项活动等素材，做好学院党建宣传工作。',
            },
          ].map((exp, i) => (
            <div
              key={i}
              className="bg-white text-black p-8 rounded-2xl neo-border space-y-4 hover:-translate-y-2 transition-transform neo-shadow"
            >
              <div className="flex justify-between items-center gap-4">
                <span className="font-bold text-lg">{exp.date}</span>
                <div className={`w-10 h-10 rounded-full ${exp.color} neo-border flex items-center justify-center text-white`}>
                  <Briefcase size={20} />
                </div>
              </div>
              <hr className="border-black" />
              <h3 className="text-2xl font-extrabold">{exp.role}</h3>
              <p className="text-gray-600 leading-relaxed">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            我的 <span className="bg-yellow-300 text-black px-4 py-2 rounded-xl inline-block rotate-3 transition-transform hover:scale-110 hover:-rotate-2 hover:shadow-lg cursor-default neo-border mx-2">满电时刻</span> ⚡
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">小小记录，偶尔回放，快乐加倍。</p>
        </div>

        <div className="space-y-16">
          {[
            {
              title: '孤独症儿童体育康复游戏',
              tag: '志愿服务',
              tagColor: 'bg-pink-300 text-black',
              bgColor: 'bg-pink-100',
              borderColor: 'border-pink-300',
              hoverTextColor: 'group-hover:text-pink-600',
              icon: '❤️',
              img1: '/vol1a.jpg',
              img2: '/vol1b.jpg',
              desc: '陪着 “星星的孩子” 一起玩体育康复游戏，有时候会稍感无力，但能感受到心与心的距离在拉进。',
            },
            {
              title: '非遗博白芒编调研',
              tag: '实践调研',
              tagColor: 'bg-blue-300 text-black',
              bgColor: 'bg-blue-100',
              borderColor: 'border-blue-300',
              hoverTextColor: 'group-hover:text-blue-600',
              icon: '🧶',
              img1: '/vol2a.jpg',
              img2: '/vol2b.jpg',
              desc: '走街串巷寻访手艺人，我负责记录，他们负责把时光编进生活里。',
            },
            {
              title: '恭城庭院经济调研',
              tag: '社会实践',
              tagColor: 'bg-yellow-300 text-black',
              bgColor: 'bg-yellow-100',
              borderColor: 'border-yellow-400',
              hoverTextColor: 'group-hover:text-yellow-600',
              icon: '🏡',
              img1: '/vol3a.jpg',
              img2: '/vol3b.jpg',
              desc: '蹲在恭城的小院里看生活、算账本。一畦菜地、一间小院，看清了生活最朴素的模样。',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="neo-card group overflow-hidden neo-shadow-lg flex flex-col md:flex-row hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-full md:w-1/2 flex border-b-2 md:border-b-0 md:border-r-2 border-black relative">
                <div
                  className={`absolute top-4 left-4 z-10 ${item.tagColor} px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wider neo-border shadow-sm rotate-[-3deg] group-hover:rotate-3 group-hover:scale-110 transition-transform`}
                >
                  {item.tag}
                </div>
                <div className="w-1/2 h-48 md:h-64 border-r-2 border-black overflow-hidden">
                  <img
                    src={item.img1}
                    alt={`${item.title} 照片1`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="w-1/2 h-48 md:h-64 overflow-hidden">
                  <img
                    src={item.img2}
                    alt={`${item.title} 照片2`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 delay-100"
                  />
                </div>
              </div>
              <div className={`w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center ${item.bgColor} space-y-4 border-l-4 ${item.borderColor} relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-40 rounded-bl-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="absolute top-6 right-8 text-4xl opacity-80 group-hover:rotate-12 group-hover:scale-125 transition-transform duration-300 z-10">
                  {item.icon}
                </div>
                <h3 className={`text-3xl font-extrabold text-black ${item.hoverTextColor} transition-colors relative z-10 pr-12`}>{item.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed relative z-10">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function WorksView() {
  const photos = [
    { title: '军训初相识', desc: '街角的流浪猫。', img: '/photo1.jpg', color: 'bg-yellow-300' },
    { title: '雨天音乐会', desc: '周末的吸氧徒步。', img: '/photo2.jpg', color: 'bg-blue-300' },
    { title: '闲暇聚餐', desc: '工作日的续命水。', img: '/photo3.jpg', color: 'bg-pink-300' },
    { title: '星星的孩子', desc: '被色彩治愈的一天。', img: '/photo4.jpg', color: 'bg-purple-300' },
    { title: '校运会', desc: '今天的晚霞好美。', img: '/photo5.jpg', color: 'bg-green-300' },
    { title: '海边落日', desc: '漫无目的的citywalk。', img: '/photo6.jpg', color: 'bg-yellow-300' },
    { title: '爬山日常', desc: '唯有美食不可辜负。', img: '/photo7.jpg', color: 'bg-orange-300' },
    { title: '橘子洲一游', desc: '随手拍下的小确幸。', img: '/photo8.jpg', color: 'bg-teal-300' },
  ];

  return (
    <div className="space-y-12 py-10">
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-7xl font-extrabold">
          我的 <span className="bg-pink-300 text-white px-4 py-2 rounded-xl inline-block -rotate-2 transition-transform hover:scale-110 hover:rotate-3 hover:shadow-lg cursor-default neo-border ml-2">照片墙</span>
        </h1>
        <p className="text-xl text-gray-600">记录一些美好时刻。</p>
      </div>

      {/* 兴趣标签区域 */}
      <div className="flex flex-wrap justify-center gap-4 mb-16 relative z-10">
        {[
          { text: '📷 胶片摄影', color: 'bg-yellow-300', rotate: '-rotate-2' },
          { text: '🌿 徒步吸氧', color: 'bg-blue-300', rotate: 'rotate-3' },
          { text: '🎵 音乐品味', color: 'bg-pink-300', rotate: '-rotate-3' },
          { text: '❤️ 志愿服务', color: 'bg-purple-300', rotate: 'rotate-2' },
          { text: '🎨 逛展达人', color: 'bg-green-300', rotate: '-rotate-1' },
        ].map((tag, i) => (
          <div
            key={i}
            className={`${tag.color} ${tag.rotate} text-black px-6 py-3 rounded-2xl font-extrabold text-lg neo-border neo-shadow-sm hover:scale-110 hover:-rotate-0 transition-transform cursor-default`}
          >
            {tag.text}
          </div>
        ))}
      </div>

      {/* 照片墙排版区域 - 散落的拍立得风格 */}
      <div className="relative min-h-[800px] w-full max-w-6xl mx-auto py-10 overflow-hidden bg-gray-50/50 rounded-3xl neo-border border-dashed border-gray-300 p-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')] opacity-50"></div>
        
        {/* 使用 grid 和绝对定位结合的方式，制造错落有致的感觉 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12 relative z-10">
          {photos.map((photo, i) => {
            // 为每张照片随机生成一些倾斜角度和偏移，制造散落感
            const rotations = ['rotate-3', '-rotate-6', 'rotate-6', '-rotate-3', 'rotate-2', '-rotate-4'];
            const translates = ['translate-y-4', '-translate-y-6', 'translate-y-8', '-translate-y-2', 'translate-y-0'];
            const randomRotate = rotations[i % rotations.length];
            const randomTranslate = translates[i % translates.length];

            return (
              <div
                key={i}
                className={`relative group ${randomRotate} ${randomTranslate} hover:!rotate-0 hover:!translate-y-0 hover:scale-110 hover:z-50 transition-all duration-500 ease-out`}
              >
                {/* 胶带装饰 */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/60 backdrop-blur-sm border border-gray-200 rotate-[-10deg] z-20 shadow-sm opacity-80"></div>
                
                {/* 拍立得卡片本身 */}
                <div className="bg-white p-3 pb-12 rounded-lg neo-border shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-shadow duration-500">
                  <div className="relative overflow-hidden neo-border aspect-square bg-gray-100">
                    <img 
                      src={photo.img} 
                      alt={photo.title} 
                      className="w-full h-full object-cover filter contrast-110 group-hover:contrast-100 transition-all duration-500" 
                    />
                    {/* 照片上的半透明彩色遮罩，悬浮消失 */}
                    <div className={`absolute inset-0 ${photo.color} opacity-20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500`}></div>
                  </div>
                  
                  {/* 手写风文字区域 */}
                  <div className="absolute bottom-3 left-0 w-full text-center px-4">
                    <h3 className="font-bold text-gray-800 font-serif transform -rotate-1 group-hover:text-black transition-colors">{photo.title}</h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ProductsView() {
  return (
    <div className="space-y-12 py-10">
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-7xl font-extrabold">
          我的 <span className="bg-pink-300 text-white px-4 py-2 rounded-xl inline-block rotate-2 transition-transform hover:scale-110 hover:-rotate-3 hover:shadow-lg cursor-default neo-border ml-2">产品</span>
        </h1>
        <p className="text-xl text-gray-600">记录生活中的奇妙创造与发现。</p>
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <a href="/restaurant" target="_blank" rel="noopener noreferrer" className="block neo-card overflow-hidden neo-shadow-lg group hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-pointer">
          <div className="relative h-64 md:h-96 border-b-2 border-black overflow-hidden bg-accent-yellow/20 flex items-center justify-center">
            {/* 默认使用 /food.png，如果没有图片会显示背景 */}
            <img
              src="/food.png"
              alt="美食奇遇记"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 bg-accent-yellow text-black px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wider neo-border shadow-sm z-10">
              美食探险
            </div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
              <span className="bg-white text-black px-6 py-3 rounded-full font-bold neo-border opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                点击开启美食探索 👉
              </span>
            </div>
          </div>
          <div className="p-8 md:p-10 bg-white space-y-4 relative">
            <div className="absolute -top-6 right-8 w-12 h-12 bg-accent-pink rounded-full neo-border flex items-center justify-center text-white text-xl shadow-sm rotate-12 group-hover:rotate-45 transition-transform duration-300">
              🍔
            </div>
            <h2 className="text-3xl font-extrabold group-hover:text-accent-pink transition-colors">美食奇遇记</h2>
            <p className="text-gray-600 text-lg leading-relaxed">在这里探索每一顿治愈人心的美食，每一次味蕾的奇妙旅行。唯有爱与美食不可辜负。点击进入美食探索，选择今天吃什么！</p>
          </div>
        </a>
      </div>
    </div>
  );
}
