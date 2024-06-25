import Image from "next/image";

export default function Home() {
  return (
    <main className="h-[700px] bg-cover bg-center" style={{backgroundImage:'url(/bg.jpeg'}}>

    <div className="prose flex pl-10 pr-5 space-x-3 justify-center items-center bg-white/70 ">
      <h1>Hello,</h1>
      <h1>我係阿餅</h1>
      <h2>歡迎你入到黎我既網頁</h2>
      <h3>正如你所見，網頁既大門口非常簡陋</h3>
      <h3>請見諒，目前仲整修緊，不嫌棄請入內望下</h3>
      <p>聽過不少聲音，主要是內心既聲音都講：「門口功夫好緊要，最緊要包裝既當然係大門口，因為印象就係引起興趣既第一步。」。
        諗返起舊時去未落成既樓宇工作，大門口都未裝修好，已經有人入伙住了，所以話部份人買樓，其實只係想快有擁有自己地方，當屋入面已經擁有需要既東西。」
        大門口靚唔靚仔已經唔係必需之事。」
        呢個網頁有好多部份都未整好，但希望客人都可以搵到有趣既事物啦！！
      </p>
    </div>
    </main>
  );
}
