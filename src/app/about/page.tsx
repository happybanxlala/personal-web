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
        'Developed the License Management System (LMS), an administrator system for customer service and license management. Involved in the development of data structure (code-first), business logic, and management operations. Developed using EF6 & ASP.NET Core.',
        'Developed API authorization and audit logging in ASP.NET Core, including user operation recording (CRUD) and detailed content logging. Conducted unit tests.',
        "Utilized a vector database to compare text vectorization training modules for evaluating the artistic conception similarity of local Chinese sentences. Integrated this capability into the web page's recommended article list. Developed primarily using Python.",
        "Implemented keyword search functionality for the web page's search feature using Python.",
        'Assisted with front-end UI changes, utilizing React and Tailwind CSS.'
      ],
    },
    {
      company: 'Solar-Med Limited',
      title: 'Software Engineer',
      period: '2021/06 - 2022/05',
      description: [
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
      description: [
        'Developed back-end development of E-Commerce System with C++ builder, and processing data through MSSQL.',
        'The modules that are mainly responsible are the management systems such as Product, Settings, Inventory and Shipping'
      ],
    }

  ]

  return (
    <>
      <div className="prose dark:prose-dark max-w-none lg:prose-lg">
        <h1 className="text-center font-extrabold">Professional Field</h1>

        <h2>Education</h2>
        <div className="flex flex-row gap-5">
          <div>
            <div className="text-2xl font-extrabold">National Chiao Tung University</div>
            <div className="text-lg">Bachelor | Electrical ＆ Computer Engineering</div>
            <div className="text-lg text-gray-500">2015 - 2019</div>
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
                <Image className="inline-block" key={i.alt} src={i.src} alt={i.alt} width={20} height={20} />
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
                <div className="text-gray-500 font-light">{job.title} {job.period}</div>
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
      </div>
    </>
  );
}