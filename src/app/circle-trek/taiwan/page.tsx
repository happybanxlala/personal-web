'use client'

import TrekTwAlbum from "@/components/layout/trek/taiwan/trek-tw-album";
import TrekTwBlogs from "@/components/layout/trek/taiwan/trek-tw-blogs";
import TrekTwDaily from "@/components/layout/trek/taiwan/trek-tw-daily";
import TrekTwPretrip from "@/components/layout/trek/taiwan/trek-tw-pretrip";
import TrekTwProjects from "@/components/layout/trek/taiwan/trek-tw-projects";
import clsx from "clsx";
import { useEffect, useState } from "react";


const trekTWTabs = [
  { title: 'Daily', panel: <TrekTwDaily /> },
  { title: 'Album', panel: <TrekTwAlbum /> },
  { title: 'Pre-Trip', panel: <TrekTwPretrip /> },
  { title: 'Project', panel: <TrekTwProjects /> },
  { title: 'Blogs', panel: <TrekTwBlogs /> }
]


export default function Taiwan() {
  const [activeTab, setActiveTab] = useState(trekTWTabs[0].title);

  useEffect(() => { }, [activeTab]);

  return (
    <div>
      <div className="flex">
        {trekTWTabs.map(({ title }) => (
            <button key={title}
              className={clsx(
                'mx-1 px-1 py-2 w-28 justify-center rounded-full',
                (title === activeTab) ? 'bg-blue-600 text-white' : 'text-blue-600 border-blue-600 border-2'
              )}
              onClick={() => (setActiveTab(title))}>
              {title}
            </button>
        ))}
      </div>


      {/* TODO */}
      <div>
        {trekTWTabs.find(({ title }) => title === activeTab)?.panel}
      </div>


    </div>
  )
}
