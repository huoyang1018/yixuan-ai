export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f5f0e9] px-4 py-10 text-[#1f1a17] sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-3xl border border-black/10 bg-[#f8f4ee] p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-semibold sm:text-3xl">登录衣宣 AI。</h1>
          <p className="mt-2 text-sm text-black/60">
            进入你的 AI 宣发视觉工作台，继续生成服装店素材。
          </p>

          <form className="mt-7 space-y-4">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                邮箱
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="请输入邮箱"
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-black/35 focus:border-black/40"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium">
                密码
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="请输入密码"
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-black/35 focus:border-black/40"
              />
            </div>

            <a
              href="/dashboard"
              className="inline-flex w-full items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-black/85"
            >
              登录
            </a>
          </form>

          <p className="mt-5 text-center text-sm text-black/65">
            还没有账号？{" "}
            <a href="#" className="font-medium text-black hover:text-black/70">
              免费注册
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
