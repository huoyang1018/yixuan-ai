import Link from "next/link";

export default function Home() {
  const features = [
    "商品图优化",
    "AI 模特展示",
    "小红书封面",
    "朋友圈九宫格",
    "活动海报",
    "详情页长图",
  ];

  const steps = [
    "上传商品图",
    "选择平台和风格",
    "生成宣发素材",
    "下载并发布",
  ];

  const plans = [
    {
      name: "免费版",
      price: "¥0",
      desc: "适合首次体验 AI 宣发流程",
      points: ["每月基础生成额度", "基础风格模板", "社区支持"],
    },
    {
      name: "单店版",
      price: "¥199/月",
      desc: "适合单一门店持续运营",
      points: ["更高生成额度", "多平台尺寸一键适配", "店铺素材云端管理"],
    },
    {
      name: "专业版",
      price: "¥599/月",
      desc: "适合连锁店和团队协作",
      points: ["团队协作与权限管理", "专属品牌风格训练", "优先客服支持"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f0e9] text-[#1f1a17]">
      <header className="border-b border-black/10 bg-[#f5f0e9]/95 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="text-lg font-semibold tracking-wide">伊宣 AI</div>
          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#features" className="transition hover:text-black/70">
              功能
            </a>
            <a href="#cases" className="transition hover:text-black/70">
              案例
            </a>
            <a href="#pricing" className="transition hover:text-black/70">
              价格
            </a>
          </div>
          <Link
            href="/login"
            className="rounded-full border border-black/20 px-4 py-2 text-sm transition hover:bg-black hover:text-white"
          >
            登录
          </Link>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-12 sm:px-6 lg:gap-24 lg:px-8 lg:py-20">
        <section className="rounded-3xl border border-black/10 bg-[#f8f4ee] px-6 py-12 shadow-sm sm:px-10 lg:px-14 lg:py-16">
          <p className="mb-5 inline-block rounded-full bg-[#e8ddcf] px-4 py-1 text-sm text-[#5b4d41]">
            服装行业 AI 宣发工作台
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            上传一件衣服，生成一周服装店宣发内容。
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-black/70 sm:text-lg">
            为服装店、买手店、直播间和私域卖家打造的 AI 宣发视觉工作台。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-black/85">
              立即开始
            </button>
            <button className="rounded-full border border-black/20 bg-white px-6 py-3 text-sm font-medium transition hover:bg-[#efe8de]">
              查看案例
            </button>
          </div>
        </section>

        <section id="features" className="space-y-6">
          <h2 className="text-2xl font-semibold sm:text-3xl">核心功能</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => (
              <article
                key={item}
                className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-medium">{item}</h3>
                <p className="mt-2 text-sm leading-6 text-black/60">
                  一键生成符合服装行业审美的素材，提升日常宣发效率。
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold sm:text-3xl">使用流程</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {steps.map((step, index) => (
              <article
                key={step}
                className="rounded-2xl border border-black/10 bg-[#fbf8f3] p-5"
              >
                <p className="text-sm text-black/50">STEP {index + 1}</p>
                <h3 className="mt-2 text-base font-medium">{step}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="cases" className="space-y-6">
          <h2 className="text-2xl font-semibold sm:text-3xl">案例展示</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {["针织上衣", "连衣裙", "秋冬外套"].map((name) => (
              <article
                key={name}
                className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
              >
                <h3 className="mb-4 text-sm font-medium text-black/70">{name}</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#e9e3db] p-4 text-center text-sm text-black/60">
                    原图
                  </div>
                  <div className="rounded-xl bg-[#d5c6b2] p-4 text-center text-sm text-black/70">
                    生成后
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="space-y-6">
          <h2 className="text-2xl font-semibold sm:text-3xl">价格方案</h2>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="mt-2 text-2xl font-semibold">{plan.price}</p>
                <p className="mt-2 text-sm text-black/60">{plan.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-black/70">
                  {plan.points.map((point) => (
                    <li key={point}>- {point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold sm:text-3xl">常见问题 FAQ</h2>
          <div className="space-y-3">
            <article className="rounded-2xl border border-black/10 bg-white p-5">
              <h3 className="text-base font-medium">需要设计经验才能使用吗？</h3>
              <p className="mt-2 text-sm leading-6 text-black/65">
                不需要。上传商品图后，系统会自动按服装宣发场景生成视觉素材。
              </p>
            </article>
            <article className="rounded-2xl border border-black/10 bg-white p-5">
              <h3 className="text-base font-medium">可以生成哪些平台素材？</h3>
              <p className="mt-2 text-sm leading-6 text-black/65">
                可用于小红书、朋友圈、直播封面、电商详情页等主流渠道。
              </p>
            </article>
            <article className="rounded-2xl border border-black/10 bg-white p-5">
              <h3 className="text-base font-medium">手机上可以操作吗？</h3>
              <p className="mt-2 text-sm leading-6 text-black/65">
                可以。页面为移动端优化，方便店主随时处理上新宣发。
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
