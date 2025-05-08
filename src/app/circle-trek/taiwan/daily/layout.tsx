import TrekTwNav from "@/components/layout/trek-tw/TrekTwNav";

export default function DailyLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* 左側：固定導覽 + 資訊卡 */}
      <aside className="hidden lg:block">
        <TrekTwNav className="fixed top-24 w-[250px] h-[80vh] overflow-y-auto" />
      </aside>

      {/* 主體：相簿輪播 + 文章內容 + 上下篇 */}
      <main className="col-span-1 lg:col-span-2 space-y-12">
        {children}
      </main>
    </div>
  );
}
