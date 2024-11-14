import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { svgSourceDict } from "@/lib/svgSourceDict";

export default function Resume() {

  const jobExps = [
    {
      company: 'CoolTech Solution Limited',
      title: 'Analyst Programmer',
      period: '2022/10 - 2023/10',
      lauguage: 'C#, Python, DML, TypeScript',
      frameworks: 'EF6, ASP.NET Core, MySQL, Sanic, Docker, React, TailwindCSS',
      hotTasks: [
        'Developed the License Management System (LMS), an administrator system for customer service and license management. Involved in the development of data structure (code-first), business logic, and management operations. Developed using EF6 & ASP.NET Core.',
        'Developed API authorization and audit logging in ASP.NET Core, including user operation recording (CRUD) and detailed content logging. Conducted unit tests.',
        "Utilized a vector database to compare text vectorization training modules. Integrated this capability into the web page's recommended article list. Developed primarily using Python.",
        "Implemented keyword search functionality for the web page's search feature using Python.",
        'Assisted with UI changes, utilizing React and Tailwind CSS.'
      ],
    },
    {
      company: 'Solar-Med Limited',
      title: 'Software Engineer',
      period: '2021/06 - 2022/05',
      lauguage: 'C, Dart, C#, Java',
      frameworks: 'Arduino, Flutter, SQLite',
      hotTasks: [
        'Developed Central Monitoring Applications for ESP32 using Arduino, involving data acquisition from sensors, BLE broadcasting, and creating mobile apps with Flutter.',
        'Created an API using Visual C# to facilitate communication between clients and machines, handling TCP/IP data transfer and converting JSON to HL7 data format.',
        'Integrated Android apps with machines, incorporating functionalities like RFID, NFC, and ARM.',
        'Developed custom IoT devices for ESP32, enhancing off-the-shelf products with additional features.',
        'Conducted BLE signal analysis to optimize its usage in various applications.'
      ],
    },
    {
      company: 'CoolTech Solution Limited',
      title: 'Junior Programmer',
      period: '2020/07 - 2021/04',
      lauguage: 'C++, DML',
      frameworks: 'C++ bulider, MSSQL',
      hotTasks: [
        'Developed back-end development of E-Commerce System with C++ builder, and processing data through MSSQL.'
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
    'Language': [
      { name: 'C#', level: 4 },
      { name: 'Python', level: 3 },
      { name: 'TypeScript', level: 3 },
      { name: 'DML', level: 3 },
      { name: 'C++', level: 4 },
    ],
    'Framework': [
      { name: 'React', level: 3 },
      { name: 'TailwindCSS', level: 3 },
      { name: 'Nextjs', level: 3 },
      { name: 'Sanic', level: 3 },
    ],
    'Tool': [
      { name: 'GitHub', level: 3 },
      { name: 'Adobe', level: 3 },
      { name: 'Office', level: 2 }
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
              <div className='relative flex flex-col items-center mx-auto p-4 pb-10 '>
                <div className='absolute -top-[9.5rem] size-72 rounded-full bg-yellow-300'></div>
                <Image src="/assets/users/003.jpeg" alt="icon"
                  width={400} height={400}
                  className='z-20 size-36 bg-yellow-700 rounded-full ring-4 ring-white'
                />
                <div className='mt-4 space-y-1'>
                  <h3 className='text-center text-lg'>阿餅 |
                    <span className='text-base font-bold'> Kenny Lai</span>
                  </h3>
                  {/* <p className='text-sm'>
                    <Image className="inline-block mr-1" src={'/svg/phone.svg'} alt='phone-svg' width={18} height={18} />
                    66459795
                  </p> */}
                  <p className='text-sm'>
                    <Image className="inline-block mr-1" src={'/svg/linkedin.svg'} alt='phone-svg' width={20} height={20} />
                    <Link className="hover:underline" href='https://www.linkedin.com/in/kennylai2375/'>kennylai2375</Link>
                  </p>
                  <p className='text-xs'>
                    <Image className="inline-block mr-1" src={'/svg/mail.svg'} alt='mail-svg' width={16} height={16} />
                    kennylai2375@gmail.com
                  </p>

                </div>

                {/* <Link className='my-2 px-3 py-1 rounded-lg bg-yellow-50 font-medium shadow-lg '
                  href='https://happybanxlala.me/portfolio'>
                  {'Portfolio ->'}
                </Link> */}
              </div>



              {/* Side Project */}
              <div className='py-4 pl-5 pr-3 bg-white/40'>
                <div className="flex items-center" >
                  <Image src={svgSourceDict['project']} alt={'project'} width={20} height={20} />
                  <div className='pl-2 font-bold text-lg'>Side Project</div>
                </div>
                {/* <p className='text-xs tracking-wide leading-5 font-medium'>個人網站: 使網站成為我其中一塊畫布，讓對方能靠網站內容更了解自己，主要內容為旅行計劃、作品集、日誌、和個人經歷等。</p> */}
                <p className='mt-1 text-xs tracking-wide leading-5 font-medium'>Personal Website: Transforming my website into a canvas, allowing others to get to know me better through its content, which primarily includes travel plans, portfolio, journal, and personal experiences ...</p>
                <p className='text-xs italic text-transparent/60'>Making from 2024/6</p>
                <div className='flex justify-end'>
                  <Link className='my-2 px-3 py-1 rounded-lg bg-yellow-50 text-sm font-medium' href={'https://happybanxlala.me/'}>
                    <div className='flex items-center hover:underline'>
                      <Image className="mr-1" src={svgSourceDict['link']} alt='link' width={23} height={23} />
                      {'Preview ->'}
                    </div>
                  </Link>
                </div>
              </div>


              {/* skill */}
              <div className='my-4 px-5'>
                <div className="flex items-center" >
                  <Image src={svgSourceDict['skill']} alt={'skill'} width={20} height={20} />
                  <div className='pl-1 font-bold text-lg'>Skill</div>
                </div>
                <div className='p-4 border border-gray-700 rounded-lg bg-yellow-50'>
                  {['Language', 'Framework', 'Tool'].map(category => {
                    return (
                      <div key={category} className='mb-5'>
                        <div className='font-bold mb-1'>{category}</div>
                        <div className={'mx-3'}>
                          {skillLevelDict[category].map((item) => (
                            <div key={item.name} className='mb-1 text-xs'>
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
                  <div className='w-1/5 pr-3 pt-1 text-right text-xs text-gray-600 font-bold '>
                    <p> 2015 - 2019</p>
                    <p> Bachelor</p>
                  </div>
                  <div className='w-4/5 pl-5'>
                    <h5 className="text-base font-bold">
                      Electrical ＆ Computer Engineering
                    </h5>
                    <p className="text-sm">National Chiao Tung University</p>
                  </div>
                </div>

                <div className='flex mb-5 items-start'>
                  <div className='w-1/5 pr-3 text-right text-xs text-gray-600 font-bold '>
                    <p> 2006 - 2012</p>
                  </div>
                  <div className='w-4/5 pl-5'>
                    <h5 className="text-sm font-bold">
                      Kiangsu-Chekiang College (Kwai Chung)
                    </h5>
                  </div>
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
                      <div className='w-1/5 pr-3 pt-1 text-right text-xs text-gray-600'>
                        <p className='font-bold'>{job.period}</p>
                      </div>
                      <div className='w-4/5 pl-5'>
                        <h5 className="text-base font-bold">{job.title}</h5>
                        <p className="text-sm text-gray-600 font-medium">{job.company}</p>
                        {
                          <div className='flex flex-wrap'>
                            {job.lauguage.split(', ').map((item) => (
                              <div key={item}
                                className='my-1 mr-1 px-2 rounded-lg bg-yellow-400 font-medium text-xs text-gray-800'>
                                {item}
                              </div>
                            ))}
                            {job.frameworks.split(', ').map((item) => (
                              <div key={item}
                                className='my-1 mr-1 px-2 rounded-lg bg-yellow-200 font-medium text-xs text-gray-800'>
                                {item}
                              </div>
                            ))}
                          </div>
                        }
                        <ul className='mt-2 space-y-1 list-disc list-outside '>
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

              {/* certification */}
              <div className='mb-5'>
                <div className="flex items-center" >
                  <Image src={svgSourceDict['cert']} alt={'cert'} width={20} height={20} />
                  <div className='pl-2 font-extrabold text-lg'>Certificates</div>
                </div>
                <hr className='mb-2 border-2 border-yellow-500' />

                <div>
                  {certs.map(cert =>
                    <div key={cert.title} className='flex mb-1 items-center'>
                      <div className='w-1/5 pr-3 text-right text-xs text-gray-600'>
                        <p className='font-bold'>{cert.date}</p>
                      </div>
                      <div className='w-4/5 pl-5'>
                        <h5 className="text-base font-bold">
                          {cert.title}
                          <span className='text-right text-xs font-normal text-gray-600'> {`(HKUSPACE ${cert.period})`} </span>
                        </h5>
                      </div>
                    </div>
                  )}
                </div>


              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
