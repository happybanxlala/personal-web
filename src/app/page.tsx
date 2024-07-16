"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const aboutMeDict: { [key: string]: string } = {
  哥哥: "家中的哥哥，有一個妹妹。家庭氣氛良好，定期進行家庭活動，但長期受晚飯的問題吵鬧著。",
  天秤座: "10月18日，太陽天秤座，月亮射手座",
  ISFP: "MBTI型別：ISFP-T (探險家/藝術家), 探險家靈動有魅力，隨時準備探索和體驗新事物。",
  兩隻喵喵的主人: "姐姐「彩彩」與妹妹「小月」，差不多4歲，命名來自當初遊戲中動森的島名「彩月島」。來自元朗的兩隻流浪貓，經義工拯救後，有緣遇上他們，於2020年12月14日入屋。",
  Programmer: "剛好會寫程式，相關工作三年，大多因應需求學習所需的程式語言。",
  交大電機仔: "就讀國立交通大學電機系，成績一般，順利畢業(2019)。當年活躍於僑生聯誼會，擔任400人社團會長及籌備大小活動。",
  不專業藝術家: "具創意力，心願是工作轉型到藝術或多媒體創意行業。大學時選修各樣藝術相關課程，及在業時亦有報讀藝術證書課程",
  資訊潔癖: "於21世紀，在資訊龐大的世界，不同媒體用盡辦法用明確或潛意識往我們的大腦亂塞資訊。唯有拒絕資訊，才能保持自我清醒。",
  行山露營: "喜歡到戶外走走，很想瘋狂露營，但仍然遇不到同好營友。而且帳篷已經被野豬咬破了。",
  Switch深度玩家: "超過10部遊戲遊玩時間超過100小時，動物森友會是玩最久的遊戲。(1300小時)",
  徒步環台: "45天遊歷台灣各處，以一步一眼的視覺，親身體驗台灣不易看到的美景。",
  麥徑全走: "背著15kg行囊，4天挑戰夏季的100公里麥里浩徑"
};

export default function Home() {
  const [aboutMeTag, setAboutMeTag] = useState("");
  const isEmptyTag = useMemo(() => aboutMeTag === "", [aboutMeTag]);

  const clearTagClick = () => {
    setAboutMeTag("");
  }

  const selectTagClick = (key: string) => {
    setAboutMeTag(key);
  }

  useEffect(() => { }, [aboutMeTag, isEmptyTag]);

  return (
    <main>
      <div className="h-vh-body bg-gray-50 flex flex-col justify-center">
        {/* FIXME: height size:500 */}
        <div className="h-[500px]">
          <Image src="/assets/users/003.jpeg" alt="icon"
            width={400} height={400}
            className='mx-auto size-40 bg-yellow-700 rounded-full ring-2 ring-offset-4 ring-slate-800'
          />
          <div className="mx-auto p-5 text-center">
            <h4 className="text-3xl mb-2">
              <span className="font-medium">餅</span>
            </h4>
            <p>歡迎來到我的小堡壘</p>
            <p className="text-slate-600">#happybanxlala.me</p>
          </div>
          <div className="mx-auto max-w-[500px] w-4/5">
            <div className="mx-auto mb-2 py-1 px-2 items-center flex space-x-1 border border-slate-400 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"
                className="border-slate-700 size-6"><path fillRule="evenodd" d="M3.792 2.938A49.069 49.069 0 0112 2.25c2.797 0 5.54.236 8.209.688a1.857 1.857 0 011.541 1.836v1.044a3 3 0 01-.879 2.121l-6.182 6.182a1.5 1.5 0 00-.439 1.061v2.927a3 3 0 01-1.658 2.684l-1.757.878A.75.75 0 019.75 21v-5.818a1.5 1.5 0 00-.44-1.06L3.13 7.938a3 3 0 01-.879-2.121V4.774c0-.897.64-1.683 1.542-1.836z" clipRule="evenodd"></path></svg>

              <div className={`flex-auto text-sm ${isEmptyTag && "text-slate-400"}`}> {isEmptyTag ? "about me" : aboutMeTag}</div>

              {!isEmptyTag && <button className="size-6" aria-label="Toggle Menu" onClick={() => clearTagClick()}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>}

            </div>
            {isEmptyTag ? (
              <div className="flex flex-wrap">
                {Object.entries(aboutMeDict).map(([key]) => {
                  return (
                    <button key={key} onClick={() => selectTagClick(key)}
                      className="mr-2 mb-1 py-1 px-3 text-xs border rounded-full bg-slate-200">
                      {"#" + key}
                    </button>
                  );
                })}
              </div>
            ) :
              <div className="text-sm">{aboutMeDict[aboutMeTag]}</div>
            }

          </div>
        </div>
      </div>
    </main>
  );
}
