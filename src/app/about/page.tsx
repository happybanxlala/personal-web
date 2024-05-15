// TODO
import Link from "next/link";
import Image from "next/image";

export default function About() {

  const FrameworksNToolsIcons = [
    { src: '/nextjs.svg', alt: 'NextJs Icon' },
    { src: '/react.svg', alt: 'React Icon' },
    { src: '/typescript.svg', alt: 'Typescript Icon' },
    { src: '/tailwindcss.svg', alt: 'Tailwind CSS Icon' }
  ];

  const jobExps = [
    {
      company: 'CoolTech Solution Limited',
      title: 'Analyst Programmer',
      period: '2022/10 - 2023/10',
      description: [
        'Constructed adjacency lists describing the music influence network topology of musicians, establishing relationships between influencers and followers through weighted directed paths. Computed the music influence value for each musician using DFS recursion',
        'Combined graph networks with mathematical modeling to calculate musician similarity using cosine similarity and music feature influence using Pearson correlation coefficient',
      ],
    },
    {
      company: 'Solar-Med Limited',
      title: 'Software Engineer',
      period: '2021/06 - 2022/05',
      description: [
        'Central Monitoring Development includes developing for ESP32 with arduino, acquiring data through Sensor and broadcasting BLE, and developing mobile Apps and central monitoring applications with Flutter.',
        'Developing an API with Visual C#, get data from the client through TCP/IP, and send requests to the machine. Convert JSON data format to HL7 data format.',
        'Integrating android Apps for machines with three functions, including RFID, NFC, and ARM.',
        'Developing IoT-device for ESP32 to provide functional additions to off-the-shelf products.',
        'Dissecting BLE Signal'
      ],
    },
    {
      company: 'CoolTech Solution Limited',
      title: 'Junior Programmer',
      period: '2020/07 - 2021/04',
      description: [
        'Developing back-end development of E-Commerce System with C++ builder, and processing data through MSSQL.',
        'The modules that are mainly responsible are the management systems such as Product, Settings, Inventory and Shipping'
      ],
    }

  ]

  return (
    <>
      <div className="prose max-w-none dark:prose-dark lg:prose-lg">
        <h1 className="text-center font-extrabold">Professional Field</h1>

        <h2>Education</h2>
        <div className="flex flex-row gap-5">
          <div>
            <div className="text-2xl font-extrabold">Beihang University</div>
            <div className="text-lg">Bachelor | Computer Science & Technology</div>
            <div className="text-lg text-gray-500">2019 - 2023</div>
          </div>
        </div>

        <div className="flex flex-row gap-5">
          <div>
            <div className="text-2xl font-extrabold">National University of Singapore</div>
            <div className="text-lg">Master | Computer Engineering</div>
            <div className="text-lg text-gray-500">2024 - now</div>
          </div>
        </div>
      </div>

      <hr />

      <h2>Skills</h2>
      <div>
        <p>
          <b>Programming Languages:</b> C, C++, C#, Python, JavaScript, Dark
        </p>
        <p>
          <b>Frameworks & Tools:</b>
          <span className="ml-2 space-x-2">
            {FrameworksNToolsIcons.map(i =>
              <i className="inline-block" key={i.alt}>
                <Image src={i.src} alt={i.alt} width={20} height={6} />
              </i>
            )}
          </span>
        </p>
      </div>

      <hr />

      <h2>Job Experience</h2>
      <div>
        {jobExps.map(job =>
          <div key={job.period}>
            <h4>
              <div className="font-extrabold">{job.company}</div>
              <div className="text-gray-500">{job.title} {job.period}</div>
            </h4>
            <ul>
              {job.description.map((point) => (
                <li key={point} className="text-sm">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}