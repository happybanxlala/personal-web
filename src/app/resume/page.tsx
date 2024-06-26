import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ASSETS_META_LOGO } from '@/lib/constants'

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
      period: '120 hours',
      date: '2022/6',
      items: [
        'Camera & Lighting for Video Production', 'Video Editing', 'Sound Editing', 'Motion Graphics Production'
      ]
    },
    {
      title: 'Foundation Art and Design',
      period: '100 hours',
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
    <main className='mx-auto w-[794px] h-[1123px]'>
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

                <Link className='my-2 px-3 py-1 rounded-lg bg-yellow-50 font-medium shadow-lg'
                  href='https://happybanxlala.me/portfolio'>
                  {'Portfolio ->'}
                </Link>
              </div>

              {/* about me */}
              <div className='py-4 pl-5 pr-3 bg-white/40'>
                <h4 className='font-bold text-lg'>About me</h4>
                <p className='text-xs tracking-wide leading-5 font-medium'>I have been working in the IT industry for nearly 3 years. Despite majoring in Engineering during my university years, I have always had a strong interest in the field of art. I made sure to take elective courses in art throughout my studies, and even after graduation, I continued to pursue art-related studies in my spare time, with the hope of transitioning into this field.</p>
              </div>


              {/* skill */}
              <div className='my-4 px-5'>
                <h4 className='font-bold text-lg'>Skill</h4>
                <div className='p-4 border border-gray-700 rounded-lg bg-yellow-50'>
                  {['Adobe', 'Office', ''].map(category => {
                    return (
                      <div key={category} className='mb-5'>
                        <div className='font-bold mb-1'>{category}</div>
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
                <h4 className='font-extrabold text-lg'>Education</h4>
                <hr className='mb-2 border-2 border-yellow-500' />

                <div className='flex mb-5 items-start'>
                  <div className='w-1/4 pr-3 pt-1 text-right text-xs text-gray-600 font-bold '>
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
                  <div className='w-1/4 pr-3 text-right text-xs text-gray-600 font-bold '>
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
                <h4 className='font-extrabold text-lg'>Certificates</h4>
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
                <h4 className='font-extrabold text-lg'>Work Experience</h4>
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
                <h4 className='font-extrabold text-lg'>Side Project</h4>
                <hr className='mb-2 border-2 border-yellow-500' />

                <div className='flex justify-between'>
                  <div className='relative w-[48%] rounded-lg bg-gray-100 overflow-hidden shadow-md'>
                    <div className='w-full h-[90px] bg-white bg-cover'
                      style={{ backgroundImage: 'url(/blogs.jpg)' }} />
                    <div className='relative p-5'>
                      <div className="absolute -top-5 right-5 w-[50px] h-[50px] bg-white rounded-full shadow-sm">
                        <Image src={ASSETS_META_LOGO} alt={"logo"} fill className="object-full" />
                      </div>
                      <h6 className='font-bold'>Blogs for Travel</h6>
                      <li className='text-sm'>Published over 60 articles</li>
                      <li className='text-sm'>300 followers</li>
                      {/* <p className='mt-2 text-xs'>Operating Period</p>
                        <p className='text-sm'>2019.3 - 2019.12</p> */}

                    </div>
                    <Link href={'https://www.facebook.com/happybanxlala'} className='absolute bottom-2 right-3 flex items-baseline text-yellow-700 hover:underline'>
                      <Image className="inline-block" src={'/facebook.svg'} alt='facebook' width={20} height={20} />
                      <p className='ml-1 mr-3'> {'Go->'}</p>
                    </Link>
                  </div>

                  <div className='relative w-[48%] rounded-lg bg-gray-100 overflow-hidden shadow-md'>
                    <div className='w-full h-[90px] bg-white bg-cover'
                      style={{ backgroundImage: 'url(/personal-web.png)' }} />
                    <div className='p-5'>
                      <h6 className='font-bold'>Personal Website</h6>
                      <div className='flex flex-wrap'>
                        {['Blogs', 'Portfolio', 'Resume', 'About me']
                          .map((item) => (
                            <div key={item}
                              className='my-1 mr-1 px-2 rounded-lg bg-gray-200 font-medium text-xs text-gray-800'>
                              {item}
                            </div>
                          )
                          )}
                      </div>

                      <p className='text-sm font-normal'>On going ...</p>
                    </div>

                    <Link href={'https://happybanxlala.me'} className='absolute bottom-2 right-3 text-yellow-700 hover:underline'>
                      <p className='mx-3'> {'Go->'}</p>
                    </Link>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
