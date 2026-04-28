export default function DashboardPage() {
  const menuItems = [
    "商品图生成",
    "小红书封面",
    "朋友圈九宫格",
    "详情页长图",
    "素材库",
    "品牌设置",
  ];

  const platforms = ["小红书", "朋友圈", "抖音", "淘宝"];
  const styles = ["韩系温柔", "极简高级", "法式复古", "甜酷辣妹", "通勤轻熟"];

  return (
    <div className="min-h-screen bg-[#f5f0e9] text-[#1f1a17]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-8 lg:px-8 lg:py-8">
        <aside className="w-full rounded-3xl border border-black/10 bg-[#f8f4ee] p-4 shadow-sm lg:w-64 lg:p-5">
          <h2 className="mb-4 text-sm font-semibold tracking-wide text-black/70">
            伊宣 AI 工作台
          </h2>
          <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {menuItems.map((item, index) => (
              <button
                key={item}
                className={`rounded-xl px-3 py-2 text-left text-sm transition ${
                  index === 0
                    ? "bg-[#d8c9b7] font-medium text-black"
                    : "bg-white text-black/70 hover:bg-[#efe6dc] hover:text-black"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 rounded-3xl border border-black/10 bg-[#f8f4ee] p-5 shadow-sm sm:p-6 lg:p-8">
          <h1 className="text-2xl font-semibold sm:text-3xl">商品图生成</h1>

          <section className="mt-6 rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
            <form className="space-y-4">
              <div className="rounded-2xl border border-dashed border-black/20 bg-[#fbf8f3] p-6 text-center text-sm text-black/60 sm:p-8">
                点击或拖拽上传商品图片（静态占位）
              </div>

              <div>
                <label htmlFor="product-name" className="mb-2 block text-sm font-medium">
                  商品名称
                </label>
                <input
                  id="product-name"
                  name="product-name"
                  type="text"
                  placeholder="例如：春季针织开衫"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-black/35 focus:border-black/40"
                />
              </div>

              <div>
                <label htmlFor="selling-point" className="mb-2 block text-sm font-medium">
                  商品卖点
                </label>
                <input
                  id="selling-point"
                  name="selling-point"
                  type="text"
                  placeholder="例如：显瘦版型、柔软亲肤、上镜好看"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-black/35 focus:border-black/40"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="platform" className="mb-2 block text-sm font-medium">
                    目标平台
                  </label>
                  <select
                    id="platform"
                    name="platform"
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40"
                    defaultValue={platforms[0]}
                  >
                    {platforms.map((platform) => (
                      <option key={platform} value={platform}>
                        {platform}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="style" className="mb-2 block text-sm font-medium">
                    视觉风格
                  </label>
                  <select
                    id="style"
                    name="style"
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40"
                    defaultValue={styles[0]}
                  >
                    {styles.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="button"
                className="w-full rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-black/85 sm:w-auto"
              >
                生成素材
              </button>
            </form>
          </section>

          <section className="mt-6">
            <h2 className="mb-4 text-lg font-semibold">生成结果</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <article
                  key={item}
                  className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
                >
                  <div className="flex aspect-[4/5] items-center justify-center rounded-xl bg-[#e9e3db] text-sm text-black/60">
                    结果占位图 {item}
                  </div>
                  <p className="mt-3 text-sm text-black/65">商品图生成结果预览（静态）</p>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
