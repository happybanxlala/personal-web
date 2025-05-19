import Image from "next/image";
import { AttributeViewDict } from "@/lib/ArticleHelper";
import { svgSourceDict } from "@/lib/svgSourceDict";
import { classNameProps } from "@/types/props";
import { forwardRef } from "react";

type InfoCardProps = {
  title: string,
  subtitle?: string,
  viewParams: AttributeViewDict,
}

interface Props extends classNameProps { 
  props: InfoCardProps
}

function DailyInfoCardImpl(
  {
    className: outerCss, 
    props: { title, subtitle, viewParams }
  }: Props,
  ref: React.Ref<HTMLDivElement>
) {
  
// { title, subtitle, restDay, stayPoint, startPoint, endPoint, travelDate }
  const { text: rText } = viewParams['休息天'] ?? {};
  const { text: sText, icon: sIcon } = viewParams['落腳處'] ?? {};
  const { text: spText, icon: spIcon } = viewParams['出發點'] ?? {};
  const { text: epText, icon: epIcon } = viewParams['目的地'] ?? {};
  const { text: travelDate } = viewParams['出發日期'] ?? {};

  const day = title.split(' ')[0];

  return (
    <div className={outerCss}>
      {/* <div className="hidden sm:block sm:text-2xl px-2 text-gray-500">#{day}</div>
      <div className="text-2xl sm:text-4xl font-bold">
        {subtitle ?? title.replace(day, '')}
        <span className="sm:hidden text-lg text-gray-500 font-normal">{` #${day}`}</span>
      </div> */}

      {/* <div className="mt-2 md:mt-10"> */}
        {/* <div className="flex-none flex flex-col justify-end">
          <div className="font-normal text-gray-700 ">
            {rText ? `休息天: ` : `出發日期: `}
            <span className="font-medium">{rText ?? travelDate ?? '無資料'}</span>
          </div>
          <div className="mt-1 flex pl-3 pr-4 py-1 space-x-2 text-gray-900 rounded-lg bg-gray-300">
            {
              rText ?
                <AttrVertView keyname={'落腳點'} text={sText} icon={sIcon} /> :
                <>
                  <AttrVertView keyname={'出發點'} text={spText} icon={spIcon} />
                  <div>{'->'}</div>
                  <AttrVertView keyname={'目的地'} text={epText} icon={epIcon} />
                </>

            }
          </div>
        </div> */}

        <AttrsHoriBar className="mt-2 bg-green-300" viewParams={viewParams} />

      {/* </div> */}
    </div>

  );
}
const DailyInfoCard = forwardRef<HTMLDivElement, Props>(DailyInfoCardImpl);
export default DailyInfoCard;

const AttrVertView = ({ keyname, text, icon }: {
  keyname: string, text?: string, icon?: string
}) => {
  return (
    <div className="flex items-center">
      {icon && <Image src={svgSourceDict[icon]} alt={keyname} width={25} height={25} />}
      <div className="ml-1 text-gray-700">{text}</div>
    </div>
  );
}



const AttrsHoriBar = ({ className: outerCss, viewParams }: { 
  className: string, viewParams: AttributeViewDict 
}) => {
  const viewList = viewParams['休息天'] ? ['里程', '天氣', '專輯'] : ['里程', '天氣', '落腳處', '專輯'];

  // TODO: remark alt
  return (
    <div className={outerCss}>
      <div className="flex flex-col space-y-4">

        {viewList.map(attr => {

          const { text, icon } = viewParams[attr] ?? {};
          return (
            text && <AttrHoriView key={attr} keyname={attr} text={text} icon={icon} />
          );
        })}
      </div>
    </div>
  )
}

const AttrHoriView = ({ keyname, text, icon }: {
  keyname: string, text?: string, icon?: string
}) => {
  return (
    <div className="flex items-center bg-green-400">
      <Image src={svgSourceDict[icon ?? '']} alt={keyname} width={35} height={35} />
      <div className="mx-2 text-sm">{text}</div>
    </div>
  );
}
