import BreadCrumbs from '@/components/ui/bread-crumbs'
import React from 'react'


export default function PortfolioCertFilm() {
  return (
    <main className='mx-auto py-5 md:w-[800px]'>
      <BreadCrumbs className='my-2' />

      {/* Camera and Lighting */}
      <div>
        <iframe width="800"
          src="https://www.youtube.com/embed/rzPEwI5sFj8"
          title="YouTube video player" frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          className='aspect-video w-[100%]'
        ></iframe>

        <div className='m-5'>
          <h6 className='text-sm text-gray-400 font-bold'>2021</h6>
          <h3 className='text-lg font-bold'>Camera & Lighting for Video Production</h3>
          <h4 className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>Premiere</h4>
          <h4 className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>Music Video</h4>
          
          <h5 className='mt-3 font-medium'>Production</h5>
          <div className='px-4 max-w-[400px] divide-y divide-gray-400/30 border-l-[3px] border-gray-400'>
            {
              [
                { title: 'Directed by', by: 'Lydia Wong' },
                { title: 'Produced by', by: '餅' },
                { title: 'Screenplay by', by: 'Lydia Wong & Derek Ng' },
                { title: 'Director of Photography', by: 'Derek Ng' },
                { title: 'Gaffer', by: 'Angus Tai' },
                { title: 'Set Coordinator', by: 'Mandy Choi' },
                { title: 'Costumes & Props', by: 'Mandy Choi' },
                { title: 'Editor', by: ' Lydia Wong' },
                { title: 'Main lead playing 發仔', by: '歐啟發 Au Kai Faat' },
              ].map(({ title, by }) => {
                return (
                  <div key={title} className='flex justify-between items-baseline'>
                    <span className='text-sm text-gray-600 font-medium'>{title}</span>
                    <span className='font-medium text-right'>{by}</span>
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>

      {/* Motion Graphics */}
      <div>
        <iframe width="800"
          src="https://www.youtube.com/embed/29wJixdxc_4?si=aGl89OXY_z5uEUMu"
          title="YouTube video player" frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          className='aspect-video w-[100%]'
        ></iframe>

        <div className='m-5'>
          <h6 className='text-sm text-gray-400 font-bold'>2022</h6>
          <h3 className='text-lg font-bold'>Motion Graphics Production</h3>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>After Effect</div>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>3D Camera</div>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>Motion Graphic</div>

          <h5 className='mt-3 font-medium'>Production</h5>
          <div className='px-4 max-w-[400px] divide-y divide-gray-400/30 border-l-[3px] border-gray-400'>
            {
              [
                { title: 'Directed by', by: 'Lydia Wong & Derek Ng' },
                { title: 'Produced by', by: '餅' },
                { title: 'Screenplay by', by: 'Sonia Yuen' },
                { title: 'Director of Photography', by: 'Derek Ng' },
                { title: 'Videographer', by: 'Lydia Wong' },
                { title: 'Character Graphic Design', by: 'Derek Ng' },
                { title: 'Sound Design', by: 'Sonia Yuen' },
                { title: 'Editor', by: 'Lydia Wong' },
                { title: 'Actress', by: 'Lydia Wong' },
              ].map(({ title, by }) => {
                return (
                  <div key={title} className='flex justify-between items-baseline'>
                    <span className='text-sm text-gray-600 font-medium'>{title}</span>
                    <span className='font-medium text-right'>{by}</span>
                  </div>
                )
              })
            }

            <h5 className='pt-3 font-medium'>Affect Effect
            <div className='max-w-[400px] divide-y divide-gray-400/30'>
              {
                [
                  { title: '3D Camera Composition', by: '餅' },
                  { title: 'Visual Effects(VFX)', by: 'Sonia Yuen' },
                  { title: 'Motion Graphic - Character Movement', by: 'Sonia Yuen' },
                  { title: 'Motion Graphic - Text and Graphic', by: 'Lydia Wong' }
                ].map(({ title, by }) => {
                  return (
                    <div key={title} className='flex justify-between items-baseline'>
                      <span className='text-sm text-gray-600 font-medium'>{title}</span>
                      <span className='font-medium text-right'>{by}</span>
                    </div>
                  )
                })
              }
            </div>

            </h5>
          </div>



          <h5 className='mt-3 font-medium'>Sources</h5>
          <div className='px-4 max-w-[400px] divide-y divide-gray-400/30 border-l-[3px] border-gray-400'>
            {
              [
                { title: 'Game', by: 'NS: Animal Crossing' },
              ].map(({ title, by }) => {
                return (
                  <div key={title} className='flex justify-between items-baseline'>
                    <span className='text-sm text-gray-600 font-medium'>{title}</span>
                    <span className='font-medium text-right'>{by}</span>
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>

      {/* Motion Graphics */}
      <div>
        <iframe width="800"
          src="https://www.youtube.com/embed/SBjSwhBazcg?si=iuBiaEmDsBE_X84z"
          title="YouTube video player" frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          className='aspect-video w-[100%]'
        ></iframe>

        <div className='m-5'>
          <h6 className='text-sm text-gray-400 font-bold'>2022</h6>
          <h3 className='text-lg font-bold'>Motion Graphics Production</h3>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>After Effect</div>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>3D Camera</div>

          <h5 className='mt-3 font-medium'>Sources</h5>
          <div className='px-4 max-w-[400px] divide-y divide-gray-400/30 border-l-[3px] border-gray-400'>
            {
              [
                { title: 'Game', by: 'Sky: Children of the Light' },
              ].map(({ title, by }) => {
                return (
                  <div key={title} className='flex justify-between items-baseline'>
                    <span className='text-sm text-gray-600 font-medium'>{title}</span>
                    <span className='font-medium text-right'>{by}</span>
                  </div>
                )
              })
            }
          </div>

        </div>
      </div>

      {/* Sound Editing */}
      <div>
        <iframe width="800" frameBorder="0"
          src="https://drive.google.com/file/d/1r3RS0B0pb4S5c3eVP3BolNQo4TJg6IKV/preview"
          className='aspect-video w-[100%]'
        ></iframe>

        <div className='m-5'>
          <h6 className='text-sm text-gray-400 font-bold'>2022</h6>
          <h3 className='text-lg font-bold'>Sound Editing</h3>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>Premiere</div>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>Dubbing</div>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>Sound Edit</div>

          <h5 className='mt-3 font-medium'>Sources</h5>
          <div className='px-4 max-w-[400px] divide-y divide-gray-400/30 border-l-[3px] border-gray-400'>
            {
              [
                { title: 'Video', by: 'Weathering With You: 新海誠' },
                { title: 'bgm', by: '神殿: ZENOX' },
                { title: 'Dubbed by', by: '餅' },
              ].map(({ title, by }) => {
                return (
                  <div key={title} className='flex justify-between items-baseline'>
                    <span className='text-sm text-gray-600 font-medium'>{title}</span>
                    <span className='font-medium text-right'>{by}</span>
                  </div>
                )
              })
            }
          </div>
        </div>

      </div>

      {/* Sound Editing */}
      <div className='pt-5'>
        <hr className='mx-auto w-[60%] border-gray-500'></hr>
        <div className='m-5'>
          <h6 className='text-sm text-gray-400 font-bold'>2022</h6>
          <h3 className='text-lg font-bold'>A Story-telling Sound Track</h3>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>GarageBand</div>
          <div className='inline-block my-1 mr-2 px-3 py-1 text-sm bg-gray-300/80 rounded-lg'>Sound Edit</div>

          <div className='px-5 my-5 '>
            <audio controls controlsList="nodownload" className='aspect-video'>
              <source src="/assets/cert-film/A story-telling sound track.mp3" type="audio/mpeg" />
              Your browser does not support the audio tag.
            </audio>
          </div>

          <h5 className='mt-3 font-medium'>
            Summary
            <span className='text-sm text-gray-400'> (Hover to display, recommended to listen audio first)</span></h5>
          <p className='text-black text-opacity-5 hover:text-opacity-100'>背包客在公路上步⾏前往便利店，突然響起雷雨﹐便從背包拿出雨衣，然後奔跑到便利店，到達後
            鬆⼀⼝氣。</p>

        </div>

      </div>

    </main>
  )
}
