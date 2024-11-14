/* eslint-disable react/no-unescaped-entities */
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ASSETS_META_LOGO } from '@/lib/constants'
import { svgSourceDict } from "@/lib/svgSourceDict";

export default function Resume() {

  const jobExps = [
    {
      company: 'CoolTech Solution Limited',
      title: 'Analyst Programmer',
      period: '2022/10 - 2023/10',
      lauguage: 'C#, Python, DML, TypeScript',
      frameworks: 'EF6, ASP.NET Core, MySQL, Sanic, React, TailwindCSS',
      hotTasks: [
        'License Management System Development',
        'API Authorization and Audit Logging',
        'Recommendation Engine for Local Article Evaluation',
        'Keyword Search Implementation'
      ],
    },
    {
      company: 'Solar-Med Limited',
      title: 'Software Engineer',
      period: '2021/06 - 2022/05',
      lauguage: 'C, C++, Dart, C#, Java',
      frameworks: 'Arduino, Flutter, Visual C#, SQLite',
      hotTasks: [
        'Central Monitoring Applications for Sensor',
        'API Development for TCP/IP Communication',
        'Integration of Android Apps with Machines',
        'Custom IoT Device Development',
        'BLE Signal Analysis for Optimization'
      ],
    },
    {
      company: 'CoolTech Solution Limited',
      title: 'Junior Programmer',
      period: '2020/07 - 2021/04',
      lauguage: 'C++, DML',
      frameworks: 'C++ bulider, MSSQL',
      hotTasks: [
        'E-Commerce System Back-End Development',
      ]
    },
  ]

  const certs = [
    {
      title: 'Digital Filmmaking',
      period: '100 hours',
      date: '2022/6',
      items: [
        'Camera & Lighting for Video Production', 'Video Editing', 'Sound Editing', 'Motion Graphics Production'
      ]
    },
    {
      title: 'Foundation Art and Design',
      period: '120 hours',
      date: '2023/10',
      items: [
        'Drawing', 'Painting', 'Photography', 'Graphics Design'
      ]
    },
  ]

  const skillLevelDict: { [key: string]: { name: string, level: number }[] } = {
    'Adobe': [
      { name: 'Photoshop', level: 3 },
      { name: 'illustrator', level: 2 },
      { name: 'Premiere', level: 3 },
      { name: 'Lightroom', level: 3 },
    ],
    'Office': [
      { name: 'Excel', level: 3 },
      { name: 'Word', level: 3 },
      { name: 'PowerPoint', level: 3 },
    ],
    '': [
      { name: 'Photography', level: 3 },
      { name: 'Programming', level: 4 }
    ]
  };

  const Levelbar = ({ level, max_lavel = 5 }: { level: number, max_lavel?: number }) => {
    return (
      <div className='flex space-x-1'>
        {Array.from({ length: max_lavel }, (_, i) => {
          return <div key={i} className={`w-10 h-1 ${level > i ? 'bg-yellow-700' : 'bg-yellow-700/20'}`} />
        })}
      </div>
    );
  }

  return (
    <div className='mx-auto w-[794px] h-[1123px]'>
      <div className='bg-cover w-full h-full bg-black'
        style={{ backgroundImage: 'url(/wallpapar-01.png)' }}>


        <div className='w-full h-full bg-yellow-400/10 '>
          <div className='flex h-full'>
            <div className='relative w-[30%] pt-8 bg-yellow-500/80 overflow-hidden'>

              {/* profile */}
              <div className='relative flex flex-col items-center mx-auto p-4 '>
                <div className='absolute -top-[9.5rem] size-72 rounded-full bg-yellow-300'>
                </div>
                <Image src="/assets/users/003.jpeg" alt="icon"
                  width={400} height={400}
                  className='z-20 size-36 bg-yellow-700 rounded-full ring-4 ring-white'
                />
                <div className='mt-4 space-y-1'>
                  <h3 className='text-center text-lg'>阿餅 |
                    <span className='text-base font-bold'> Kenny Lai</span>
                  </h3>
                  <p className='text-sm'>
                    <Image className="inline-block mr-1" src={'/svg/phone.svg'} alt='phone-svg' width={18} height={18} />
                    66459795
                  </p>
                  <p className='text-xs'>
                    <Image className="inline-block mr-1" src={'/svg/mail.svg'} alt='mail-svg' width={18} height={18} />
                    kennylai2375@gmail.com
                  </p>
                </div>

                <Link className='my-2 px-3 py-1 rounded-lg bg-yellow-50 font-medium hover:underline'
                  href='https://happybanxlala.me/portfolio'>
                  <div className='flex'>
                    <Image className="mr-1" src={svgSourceDict['link']} alt='link' width={23} height={23} />
                    {'Portfolio ->'}
                  </div>
                </Link>
              </div>

              {/* about me */}
              <div className='py-4 pl-5 pr-3 bg-white/40'>
                <div className="flex items-center" >
                  <Image src={svgSourceDict['aboutme']} alt={'aboutme'} width={20} height={20} />
                  <div className='pl-1 font-bold text-lg'>About me</div>
                </div>
                <p className='text-xs tracking-wide leading-5 font-medium'>I have been working in the IT industry for nearly 3 years. Despite majoring in Engineering during my university years, I have always had a strong interest in the field of creation. I made sure to take elective courses in art throughout my studies, and even after graduation, I continued to pursue art-related studies in my spare time, with the hope of transitioning into this field.</p>
              </div>


              {/* skill */}
              <div className='my-4 px-5'>
                <div className="flex items-center" >
                  <Image src={svgSourceDict['skill']} alt={'skill'} width={20} height={20} />
                  <div className='pl-1 font-bold text-lg'>Skill</div>
                </div>
                <h4 className='font-bold text-lg'></h4>
                <div className='p-4 border border-gray-700 rounded-lg bg-yellow-50'>
                  {['Adobe', 'Office', ''].map(category => {
                    return (
                      <div key={category} className='mb-5'>
                        {category && <div className="flex font-bold mb-1" >
                          <Image src={svgSourceDict[category]} alt={category} width={20} height={20} />
                          <div className='pl-1 '>{category}</div>
                        </div>}
                        <div className={'mx-3'}>
                          {skillLevelDict[category].map((item) => (
                            <div key={item.name} className='mb-1 text-sm'>
                              {item.name} <Levelbar level={item.level} max_lavel={5} />
                            </div>
                          ))
                          }
                        </div>
                      </div>
                    );
                  })
                  }
                </div>
              </div>

              <div className='absolute -bottom-3 left-4 text-4xl font-bold text-white/90'>
                Resume
              </div>
            </div>

            <div className='w-[70%] pt-10 px-8 '>
              {/* education */}
              <div className='mb-5'>

                <div className="flex items-center" >
                  <Image src={svgSourceDict['edu']} alt={'edu'} width={20} height={20} />
                  <div className='pl-2 font-extrabold text-lg'>Education</div>
                </div>
                <hr className='mb-2 border-2 border-yellow-500' />

                <div className='flex mb-5 items-start'>
                  <div className='w-1/4 pr-3 pt-1 text-right text-xs text-gray-600 font-bold'>
                    <p> 2015 - 2019</p>
                    <p> Bachelor</p>
                  </div>
                  <div className='w-3/4 pl-5'>
                    <h5 className="text-base font-bold">
                      Electrical ＆ Computer Engineering
                    </h5>
                    <p className="text-sm">National Chiao Tung University</p>
                  </div>
                </div>

                <div className='flex mb-5 items-start'>
                  <div className='w-1/4 pr-3 text-right text-xs text-gray-600 font-bold'>
                    <p> 2006 - 2012</p>
                  </div>
                  <div className='w-3/4 pl-5'>
                    <h5 className="text-sm font-bold">
                      Kiangsu-Chekiang College (Kwai Chung)
                    </h5>
                  </div>
                </div>
              </div>

              {/* certification */}
              <div className='mb-5'>

                <div className="flex items-center" >
                  <Image src={svgSourceDict['cert']} alt={'cert'} width={20} height={20} />
                  <div className='pl-2 font-extrabold text-lg'>Certificates</div>
                </div>
                <hr className='mb-2 border-2 border-yellow-500' />

                <div>
                  {certs.map(cert =>
                    <div key={cert.title} className='flex mb-5 items-start'>
                      <div className='w-1/4 pr-3 pt-1 text-right text-xs text-gray-600'>
                        <p className='font-bold'>{cert.date}</p>
                        <p className='text-xs font-base'>HKUSPACE</p>
                        <p className='text-xs font-base'>{cert.period}</p>
                      </div>
                      <div className='w-3/4 pl-5'>
                        <h5 className="text-base font-bold">
                          {cert.title}
                        </h5>
                        <div className='flex flex-wrap'>
                          {cert.items.map((item) => (
                            <div key={item}
                              className='my-1 mr-1 px-2 rounded-lg bg-yellow-200 font-medium text-xs text-gray-800'>
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}
                </div>


              </div>

              {/* work experience */}
              <div className='mb-5'>

                <div className="flex items-center" >
                  <Image src={svgSourceDict['work']} alt={'work'} width={20} height={20} />
                  <div className='pl-2 font-extrabold text-lg'>Work Experience</div>
                </div>
                <hr className='mb-2 border-2 border-yellow-500' />

                <div>
                  {jobExps.map(job =>
                    <div key={job.title} className='flex mb-5 items-start'>
                      <div className='w-1/4 pr-3 pt-1 text-right text-xs text-gray-600'>
                        <p className='font-bold'>{job.period}</p>
                      </div>
                      <div className='w-3/4 pl-5'>
                        <h5 className="text-base font-bold">{job.title}</h5>
                        <p className="text-sm text-gray-600 font-medium">{job.company}</p>
                        <ul className='mt-2 space-y-1 list-disc list-inside '>
                          {job.hotTasks.map((point) => (
                            <li key={point}
                              className='font-medium text-xs text-gray-800'>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Side Project */}
              <div className='mb-5'>
                <div className='flex justify-between'>

                  <div className='relative w-[48%]  overflow-hidden'>
                    <div className="flex items-center" >
                      <Image src={svgSourceDict['project']} alt={'project'} width={20} height={20} />
                      <div className='pl-2 font-extrabold text-lg'>Side Project</div>
                    </div>
                    <hr className='mb-2 border-2 border-yellow-500' />

                    <div className='pl-2'>
                      <div className='pt-3'>

                        <Link href={'https://www.facebook.com/happybanxlala'}>
                          <div className="flex items-start font-bold" >
                            <Image src={svgSourceDict['facebook']} alt={'facebook'} width={20} height={20} />
                            <div className='flex items-baseline pl-1'>
                              <p className='hover:underline'>Travel Log Page</p>
                              <span className='pl-2 text-xs text-gray-600'>2019</span>
                            </div>
                          </div>
                        </Link>

                        <p className='pt-1 font-medium text-sm text-gray-800'>Wrote up to 60 articles from pre-trip prep to post-travel</p>


                      </div>

                      <div className='pt-5 '>
                        <Link href={'https://happybanxlala.me'}>
                          <div className="flex items-start font-bold" >
                            <Image src={svgSourceDict['website']} alt={'website'} width={20} height={20} />
                            <div className='flex items-baseline pl-1'>
                              <p className='hover:underline'>Personal Website</p>
                              <span className='pl-2 text-xs text-gray-600'>2024~</span>
                            </div>
                          </div>
                        </Link>


                        <div className='pl-2 flex flex-wrap'>
                          {['Blogs', 'Portfolio', 'About me']
                            .map((item) => (
                              <div key={item}
                                className='my-1 mr-1 px-2 rounded-lg bg-gray-100 font-medium text-xs text-gray-800'>
                                {item}
                              </div>
                            )
                            )}
                        </div>
                        <p className='font-medium text-sm text-gray-800'>Improved website development skills by starting with
                          <span className='font-bold'> "Sharing Oneself"</span>
                        </p>


                      </div>
                    </div>
                  </div>

                  <div className='relative w-[48%] overflow-hidden'>
                    <div className="flex items-center" >
                      <Image src={svgSourceDict['otherexp']} alt={'otherexp'} width={20} height={20} />
                      <div className='pl-2 font-extrabold text-lg'>Others</div>
                    </div>
                    <hr className='mb-2 border-2 border-yellow-500' />

                    <div className='pl-2'>
                      <div className='pt-3'>
                        <div className="flex items-start font-bold" >
                          <Image src={svgSourceDict['group']} alt={'group'} width={20} height={20} />
                          <div className='pl-1 text-sm'>
                            NCTU-OCAS President
                            <span className='pl-2 text-xs text-gray-600'>2018</span>
                          </div>
                        </div>
                        <p className='pt-1 leading-4 font-medium text-xs text-gray-800'>Led 20 executives in organizing at least 5 major events for a 400-member association</p>
                      </div>

                      <div className='pt-5'>
                      <div className="flex items-start font-bold" >
                          <Image src={svgSourceDict['box']} alt={'box'} width={20} height={20} />
                          <div className='pl-1 text-sm'>
                          Part-time Job
                            <span className='pl-2 text-xs text-gray-600'>2 years</span>
                          </div>
                        </div>
                        <p className='pt-1 font-medium leading-4 text-xs text-gray-800'>Worked part-time as a market stocker and delivery assistant</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
