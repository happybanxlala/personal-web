import TrekTwNav from "@/components/layout/trek-tw/TrekTwNav";

export default function DailyLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-8 grid grid-cols-1 xl:grid-cols-5 gap-8">

      {/* 左側：固定導覽 + 資訊卡 */}
      <aside className="hidden xl:block">
        <TrekTwNav className="fixed top-24 w-[250px] h-[80vh] overflow-y-auto" />
      </aside>

      {/* 主體：相簿輪播 + 文章內容 + 上下篇 */}
      <main className="col-span-1 xl:col-span-4 space-y-12">
        {children}
      </main>
    </div>
  );
}
