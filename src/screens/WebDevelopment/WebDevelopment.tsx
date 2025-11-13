import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { ScrollArea, ScrollBar } from "../../components/ui/scroll-area";

const navigationItems = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Services", href: "#", hasDropdown: true },
  { label: "Careers", href: "#" },
  { label: "Contact Us", href: "#" },
];

const features = [
  {
    title: "Intelligent Architecture",
    description:
      "Engineered with smart, scalable frameworks that grow with your business.",
    bgColor: "bg-[#d9d9d9]",
    textColor: "text-black",
    shadow: "shadow-[10px_10px_4px_#29292966]",
  },
  {
    title: "Modern UI/UX",
    description:
      "Designed for seamless interaction and visual consistency across all pages.",
    bgColor: "bg-black",
    textColor: "text-white",
    shadow: "",
  },
  {
    title: "Cloud Ready",
    description:
      "Easily deploy, manage, and scale your website with cloud-based integration.",
    bgColor: "bg-[#d9d9d9]",
    textColor: "text-black",
    shadow: "shadow-[10px_10px_4px_#29292966]",
  },
  {
    title: "Data-Driven Security",
    description:
      "Enhanced protection with encrypted protocols and proactive monitoring.",
    bgColor: "bg-black",
    textColor: "text-white",
    shadow: "",
  },
];

const technologies = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: "/vscode-icons-file-type-reactjs.svg" },
      { name: "Next.js", icon: "/ri-nextjs-fill.svg" },
      { name: "Angular.js", icon: "/devicon-angularjs.svg" },
      { name: "Vue.js", icon: "/devicon-vuejs.svg" },
    ],
  },
  {
    category: "Frameworks",
    items: [
      { name: "Svelte & SvelteKit", icon: "/material-icon-theme-svelte.svg" },
      { name: "Node.js", icon: "/material-icon-theme-nodejs.svg" },
      { name: "Express.js", icon: "/skill-icons-expressjs-dark.svg" },
      { name: "Python", icon: "/material-icon-theme-python.svg" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Django", icon: "/material-icon-theme-django.svg" },
      { name: "FastAPI", icon: "/devicon-plain-fastapi.svg" },
      { name: "MongoDB", icon: "/skill-icons-mongodb.svg" },
      { name: "PostgreSQL", icon: "/devicon-postgresql.svg" },
    ],
  },
];

const projects = [
  {
    description:
      "A modern learning platform built to inspire growth and leadership.",
  },
  {
    description:
      "A powerful analytics solution built to understand and engage customers better.",
  },
  {
    description:
      "A smart food delivery platform built for comfort and convenience.",
  },
  {
    description:
      "A sleek automotive platform built to redefine electric mobility with style.",
  },
  {
    description:
      "A futuristic fashion experience built to merge creativity with technology.",
  },
  {
    description:
      "A modern music interface built to amplify sound and elevate user experience.",
  },
  {
    description:
      "A modern e-commerce platform built to enhance shopping through design",
  },
  {
    description:
      "A cutting-edge concept built to showcase the power of innovation and AI.",
  },
  {
    description:
      "A stylish interior platform built to blend comfort, elegance, and modern living.",
  },
  {
    description:
      "A vibrant fashion platform built to redefine style and elevate online shopping.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "We analyze your requirements, define project scope, and create a detailed technical roadmap.",
    image: "/rectangle-77.png",
    position: "left",
  },
  {
    number: "02",
    title: "Design & Architecture",
    description:
      "Create wireframes, design systems, and technical architecture for optimal performance.",
    image: "/rectangle-75.png",
    position: "right",
  },
  {
    number: "03",
    title: "Development & Testing",
    description:
      "Agile development with continuous testing, code reviews, and quality assurance.",
    image: "/rectangle-76.png",
    position: "left",
  },
  {
    number: "04",
    title: "Consulting & Strategy",
    description:
      "Seamless deployment with ongoing maintenance, updates, and technical support.",
    image: "/rectangle-78.png",
    position: "right",
  },
];

const easyWaySteps = [
  { text: "Book a meeting", icon: "/hugeicons-tick-double-02.svg" },
  { text: "Get a Proposal", icon: "/hugeicons-tick-double-02.svg" },
  { text: "Start the Project", icon: "/hugeicons-tick-double-02.svg" },
  { text: "Certified Teams", icon: "/hugeicons-tick-double-02.svg" },
  { text: "100% Transparency", icon: "/hugeicons-tick-double-02.svg" },
  { text: "On-Time Deployment", icon: "/hugeicons-tick-double-02.svg" },
];

const footerSections = [
  {
    title: "Web and Apps Solutions",
    items: [
      "Web Development",
      "App Development",
      "E-Commerce Solutions",
      "Payment Gateway",
      "Payment Orchestration",
      "Progressive Web Apps",
    ],
  },
  {
    title: "Engineering and AI",
    items: [
      "Software Development",
      "API & Microservices",
      "AI and Automation",
      "White Label Solutions",
      "SAAS",
      "System Integration",
    ],
  },
  {
    title: "Build, Design, and DevOps",
    items: [
      "UI/UX Design",
      "Cloud Operations",
      "Software + Hardware Development",
      "R&D and Prototyping",
      "PCB and Hardware Design",
      "DevOps CI/CD",
    ],
  },
  {
    title: "Growth Strategy and Consulting",
    items: [
      "SEO",
      "Digital Marketing",
      "Content Creation",
      "Prototyping and MVP",
      "Consulting & Strategy",
      "Data Analytics",
    ],
  },
];

const socialIcons = [
  { src: "/image-27.png", alt: "Social Icon 1" },
  { src: "/image-19.png", alt: "Social Icon 2" },
  { src: "/image-20.png", alt: "Social Icon 3" },
  { src: "/image-21.png", alt: "Social Icon 4" },
  { src: "/image-22.png", alt: "Social Icon 5" },
];

export const WebDevelopment = (): JSX.Element => {
  return (
    <div className="bg-white overflow-x-auto w-full min-h-screen relative">
      <div className="min-w-[1440px] w-[1440px] relative">
      <img
        className="absolute top-[700px] left-[534px] w-[902px] h-[663px]"
        alt="Decorative background"
        src="/group-327.png"
      />

      <header className="absolute top-[31px] left-[calc(50.00%_-_680px)] w-[1360px] h-[86px] bg-white rounded-[100px] shadow-[0px_4px_4px_#4d4d4d40,inset_0px_4px_4px_#a4a4a440]">
        <img
          className="absolute top-[19px] left-[69px] w-[183px] h-12 object-cover"
          alt="Logo"
          src="/frame-60-3.png"
        />

        <nav className="flex items-center gap-8 absolute top-[34px] left-[291px]">
          {navigationItems.map((item, index) => (
            <div key={index} className="flex items-center gap-1">
              <a
                href={item.href}
                className="[font-family:'Roboto',Helvetica] font-normal text-black text-base tracking-[0] leading-[normal] whitespace-nowrap"
              >
                {item.label}
              </a>
              {item.hasDropdown && (
                <ChevronRightIcon className="w-5 h-5 text-black" />
              )}
            </div>
          ))}
        </nav>

        <Button className="absolute top-[12px] left-[1201px] w-[183px] h-[62px] rounded-[30px] bg-[linear-gradient(90deg,rgba(38,38,38,1)_0%,rgba(50,50,50,1)_100%)] [font-family:'Roboto',Helvetica] font-semibold text-white text-base h-auto">
          Book a Meeting
        </Button>
      </header>

      <section className="absolute top-[196px] left-[89px] w-[545px] h-[429px]">
        <h1 className="absolute w-[87.71%] h-[24.71%] top-0 left-0 flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-5xl tracking-[0] leading-[normal]">
          WEB DEVELOPMENT
        </h1>

        <h2 className="absolute w-full h-[12.59%] top-[18.41%] left-0 flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-5xl tracking-[0] leading-[normal] whitespace-nowrap">
          <span className="text-[#141414]">Building</span>
          <span className="text-black"> Ideas into Reality</span>
        </h2>

        <p className="absolute w-[95.41%] h-[18.88%] top-[37.06%] left-0 flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-xl tracking-[0] leading-[normal]">
          Crafting responsive, high-performance, and secure
          websites&nbsp;&nbsp;that drive business growth and deliver exceptional
          user&nbsp;&nbsp;experiences across all devices.
        </p>

        <div className="absolute top-[59.21%] left-0 flex gap-[183px]">
          <div>
            <div className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-5xl tracking-[0] leading-[normal]">
              2k+
            </div>
            <div className="flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-xl tracking-[0] leading-[normal] whitespace-nowrap">
              clients
            </div>
          </div>
          <div>
            <div className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-5xl tracking-[0] leading-[normal]">
              5k+
            </div>
            <div className="flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-xl tracking-[0] leading-[normal] whitespace-nowrap">
              projects
            </div>
          </div>
        </div>

        <Button className="absolute w-[33.58%] h-[14.45%] top-[85.55%] left-0 rounded-[30px] bg-[linear-gradient(90deg,rgba(38,38,38,1)_0%,rgba(50,50,50,1)_100%)] [font-family:'Roboto',Helvetica] font-semibold text-white text-base h-auto">
          Book a Meeting
        </Button>
      </section>

      <div className="absolute top-[227px] left-[721px] w-[629px] h-[332px] overflow-hidden">
        <img
          className="absolute inset-0 w-full h-full object-cover rounded-[30px]"
          alt="Hero illustration"
          src="/subtract.png"
          style={{
            clipPath: 'path("M 0 30 Q 0 0 30 0 L 520 0 Q 520 0 520 30 Q 520 80 570 80 L 599 80 Q 629 80 629 110 L 629 302 Q 629 332 599 332 L 30 332 Q 0 332 0 302 Z")'
          }}
        />
      </div>

      <div className="absolute top-[200px] left-[1250px] w-[109px] h-[109px] flex bg-[url(/arrow--2--1.png)] bg-[100%_100%]">
        <img
          className="mt-[43.8px] w-[19.5px] h-[23.38px] ml-[61.5px]"
          alt="Arrow"
          src="/polygon-1.svg"
        />
      </div>

      <section className="flex flex-col w-[623px] items-center absolute top-[719px] left-[408px]">
        <h2 className="relative flex items-center justify-center self-stretch h-[54px] mt-[-1.00px] [font-family:'Roboto',Helvetica] font-light text-black text-[40px] text-center tracking-[0] leading-[normal]">
          Our Mission Is To Make Your
        </h2>
        <p className="relative flex items-center justify-center self-stretch h-[54px] [font-family:'Roboto',Helvetica] font-light text-black text-[40px] text-center tracking-[0] leading-[normal]">
          Business Better Through
        </p>
        <p className="relative flex items-center justify-center self-stretch h-[54px] [font-family:'Roboto',Helvetica] font-semibold text-black text-[40px] text-center tracking-[0] leading-[normal]">
          Technology
        </p>
      </section>

      <section className="absolute top-[991px] left-[70px] w-[1300px]">
        <div className="flex gap-[34px]">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`w-[300px] h-[200px] ${feature.bgColor} rounded-[30px] ${feature.shadow} border-0`}
            >
              <CardContent className="p-[17px] flex flex-col items-center justify-center h-full">
                <h3
                  className={`w-[266px] h-[45px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal ${feature.textColor} text-2xl text-center tracking-[0] leading-[normal] mb-2`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`w-[226px] h-[70px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light ${feature.textColor} text-base tracking-[0] leading-[normal] text-center`}
                >
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="absolute top-[1301px] left-[134px] w-[109px] h-[109px] -rotate-90">
        <img
          className="absolute top-px left-0 w-[109px] h-[109px] rotate-90"
          alt="Arrow"
          src="/arrow--2--1-1.png"
        />
        <img
          className="absolute top-[46px] left-[60px] w-[23px] h-5 rotate-90"
          alt="Arrow pointer"
          src="/polygon-1-1.svg"
        />
      </div>

      <section className="absolute top-[1368px] left-[494px] w-[452px]">
        <h2 className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-black text-[40px] tracking-[0] leading-[normal]">
          <span className="font-bold">TECHNOLOGIES </span>
          <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-[40px] tracking-[0]">
            WE USE
          </span>
        </h2>
      </section>

      <section className="absolute top-[1485px] left-[172px] w-[1097px]">
        <div className="grid grid-cols-3 gap-x-[360px]">
          {technologies.map((techGroup, groupIndex) => (
            <div key={groupIndex} className="flex flex-col gap-[96px]">
              {techGroup.items.map((tech, techIndex) => (
                <div key={techIndex} className="flex items-center gap-4">
                  <img
                    className="w-[50px] h-[50px]"
                    alt={tech.name}
                    src={tech.icon}
                  />
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black text-xl text-center tracking-[0] leading-[normal]">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <img
        className="absolute top-[1943px] left-[3px] w-[625px] h-[663px]"
        alt="Decorative background"
        src="/group-325.png"
      />

      <section className="absolute top-[2049px] left-[563px] w-[313px]">
        <h2 className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-black text-[40px] tracking-[0] leading-[normal]">
          <span className="font-bold">OUR</span>
          <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-[40px] tracking-[0]">
            {" "}
            PROJECTS
          </span>
        </h2>
      </section>

      <p className="absolute top-[2121px] left-[467px] w-[505px] h-[46px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
        From startups to enterprises, we help brands grow through design,
        development, and innovation.
      </p>

      <div className="absolute top-[2205px] left-[-18px] w-[720px] h-[416px] bg-[#d9d9d966] rounded-[30px]" />

      <div className="absolute top-[2266px] left-14 w-[646px] h-[293px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-semibold text-black text-[50px] tracking-[0] leading-[normal]">
        SMART DESIGN. <br />
        SEAMLESS DEVELOPMENT.
        <br />
        SUPERIOR RESULTS.
      </div>

      <ScrollArea className="absolute top-[2232px] left-[718px] w-[710px] h-[389px]">
        <div className="flex flex-col">
          <img
            className="w-[6079px] h-[300px] relative"
            alt="Projects showcase"
            src="/frame-24.svg"
          />
          <div className="inline-flex w-[5874px] h-[89px] relative items-center gap-[316px]">
            {projects.map((project, index) => (
              <p
                key={index}
                className="relative flex items-center justify-center w-[303px] h-[89px] mt-[-1.00px] [font-family:'Roboto',Helvetica] font-light text-[#141414] text-xl tracking-[0] leading-[normal]"
              >
                {project.description}
              </p>
            ))}
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <section className="absolute top-[2810px] left-[478px] w-[465px]">
        <h2 className="font-normal h-[52px] flex items-center justify-center [font-family:'Roboto',Helvetica] text-black text-[40px] tracking-[0] leading-[normal]">
          <span className="font-bold">DEVELOPMENT</span>
          <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-[40px] tracking-[0]">
            {" "}
            PROCESS
          </span>
        </h2>
      </section>

      <p className="absolute top-[2862px] left-[453px] w-[515px] h-[60px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-light text-black text-[15px] text-center tracking-[0] leading-[normal]">
        We craft digital experiences that inspire through design, development,
        and innovation.
      </p>

      <section className="absolute top-[2975px] left-0 w-[1440px]">
        {processSteps.map((step, index) => (
          <div key={index}>
            {step.position === "left" ? (
              <>
                <img
                  className={`absolute ${
                    index === 0
                      ? "top-0 left-0"
                      : index === 2
                        ? "top-[454px] left-0"
                        : ""
                  } w-[858px] h-[214px] rounded-[30px] object-cover opacity-25`}
                  alt={`Process step ${step.number}`}
                  src={step.image}
                />
                <div
                  className={`absolute ${
                    index === 0
                      ? "top-[48px] left-[110px]"
                      : index === 2
                        ? "top-[499px] left-[110px]"
                        : ""
                  } w-[115px] h-[129px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-8xl tracking-[0] leading-[normal]`}
                >
                  {step.number}
                </div>
                <h3
                  className={`absolute ${
                    index === 0
                      ? "top-[32px] left-[292px]"
                      : index === 2
                        ? "top-[483px] left-[292px]"
                        : ""
                  } w-[403px] h-[52px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-medium text-black text-[40px] tracking-[0] leading-[normal]`}
                >
                  {step.title}
                </h3>
                <p
                  className={`absolute ${
                    index === 0
                      ? "top-[116px] left-[292px]"
                      : index === 2
                        ? "top-[567px] left-[292px]"
                        : ""
                  } w-[555px] h-[61px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-black text-2xl tracking-[0] leading-[normal]`}
                >
                  {step.description}
                </p>
              </>
            ) : (
              <>
                <img
                  className={`absolute ${
                    index === 1
                      ? "top-[228px] left-[598px]"
                      : index === 3
                        ? "top-[701px] left-[591px]"
                        : ""
                  } w-[842px] h-[214px] rounded-[30px] object-cover opacity-25`}
                  alt={`Process step ${step.number}`}
                  src={step.image}
                />
                <div
                  className={`absolute ${
                    index === 1
                      ? "top-[254px] left-[1218px]"
                      : index === 3
                        ? "top-[749px] left-[1218px]"
                        : ""
                  } w-[115px] h-[129px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-8xl tracking-[0] leading-[normal]`}
                >
                  {step.number}
                </div>
                <h3
                  className={`absolute ${
                    index === 1
                      ? "top-[254px] left-[678px]"
                      : index === 3
                        ? "top-[724px] left-[649px]"
                        : ""
                  } w-[393px] h-[52px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-medium text-black text-[40px] tracking-[0] leading-[normal]`}
                >
                  {step.title}
                </h3>
                <p
                  className={`absolute ${
                    index === 1
                      ? "top-[338px] left-[678px]"
                      : index === 3
                        ? "top-[798px] left-[649px]"
                        : ""
                  } w-[555px] h-[61px] flex items-center justify-center [font-family:'Poppins',Helvetica] font-medium text-black text-2xl tracking-[0] leading-[normal]`}
                >
                  {step.description}
                </p>
              </>
            )}
          </div>
        ))}
      </section>

      <img
        className="absolute top-[3948px] left-[799px] w-[625px] h-[663px]"
        alt="Decorative background"
        src="/group-328.png"
      />

      <section className="absolute top-[4024px] left-1/2 -translate-x-1/2 text-center">
        <h2 className="[font-family:'Roboto',Helvetica] font-semibold text-black text-[40px] tracking-[0] leading-[normal]">
          Check Out The Easy Way
        </h2>
        <h3 className="[font-family:'Roboto',Helvetica] font-semibold text-black text-[40px] tracking-[0] leading-[normal]">
          To Get Our Services
        </h3>
      </section>

      <p className="absolute top-[4149px] left-1/2 -translate-x-1/2 w-[505px] [font-family:'Poppins',Helvetica] font-light text-[#292929] text-[15px] text-center tracking-[0] leading-[normal]">
        We make the process smooth and effortless.
        <br />
        Here&apos;s exactly how you can get started.
      </p>

      <div className="absolute top-[3991px] right-[90px] w-[162px] h-[162px] rounded-[81px] border border-solid border-[#292929]" />
      <div className="absolute top-[4021px] right-[120px] w-[102px] h-[102px] rounded-[51px] border border-solid border-[#292929]" />
      <img
        className="absolute top-[4001px] right-[100px] w-[141px] h-[142px]"
        alt="Trust badge"
        src="/trusted-by-trusted-by-trusted-by-trusted-by.svg"
      />
      <img
        className="absolute top-[4056px] right-[155px] w-8 h-8 object-cover"
        alt="Shield icon"
        src="/shield--2--4.png"
      />

      <Card className="absolute top-[4246px] left-[97px] w-[1245px] h-[190px] bg-white rounded-[25px] overflow-visible border border-solid border-[#cbd5e1]">
        <CardContent className="p-0 h-full relative">
          <img
            className="absolute top-[28px] left-[35px] w-[255px] h-[134px] rounded-[18px] object-cover z-10"
            alt="Team collaboration"
            src="/image-34.png"
          />
          <img
            className="absolute top-[16px] left-[225px] w-[165px] h-[158px] rounded-[18px] object-cover z-20"
            alt="Team meeting"
            src="/image-35.png"
          />
          <div className="absolute top-[38px] left-[430px] flex flex-col gap-[22px]">
            {easyWaySteps.slice(0, 3).map((step, index) => (
              <div key={index} className="flex items-center gap-2.5">
                <svg className="w-5 h-5 text-[#22c55e] flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(0.5, 0.5)" opacity="0.6"/>
                </svg>
                <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-[14px] tracking-[0] leading-[normal]">
                  {step.text}
                </span>
              </div>
            ))}
          </div>
          <div className="absolute top-[38px] left-[690px] flex flex-col gap-[22px]">
            {easyWaySteps.slice(3, 6).map((step, index) => (
              <div key={index + 3} className="flex items-center gap-2.5">
                <svg className="w-5 h-5 text-[#22c55e] flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" transform="translate(0.5, 0.5)" opacity="0.6"/>
                </svg>
                <span className="[font-family:'Roboto',Helvetica] font-normal text-black text-[14px] tracking-[0] leading-[normal]">
                  {step.text}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="absolute top-[4395px] left-[360px] flex gap-[40px] z-30">
        <Button
          className="w-[290px] h-[52px] rounded-[28px] bg-[#2d2d2d] [font-family:'Roboto',Helvetica] font-semibold text-white text-[14px] h-auto shadow-md"
        >
          Let&apos;s Build Together
        </Button>
        <Button className="w-[290px] h-[52px] bg-white rounded-[28px] border border-solid border-black [font-family:'Roboto',Helvetica] font-semibold text-black text-[14px] h-auto hover:bg-gray-50">
          Book a Meeting
        </Button>
      </div>

      <footer className="absolute top-[4651px] left-0 w-[1439px] h-[557px]">
        <img
          className="absolute top-0 left-0 w-[1439px] h-[557px]"
          alt="Grid background"
          src="/grid.png"
        />
        <div className="absolute top-0 left-px w-[1439px] h-[534px] bg-[#ffffff1a] shadow-[inset_2px_2px_4px_#5a5a5a40]" />

        <div className="absolute top-[16px] left-[7px] w-[340px] h-[139px]">
          <img
            className="absolute top-px left-[66px] w-px h-[100px] object-cover"
            alt="Line decoration"
            src="/line-99.svg"
          />
          <img
            className="absolute top-[53px] left-4 w-[100px] h-px object-cover"
            alt="Line decoration"
            src="/line-100.svg"
          />
          <div className="absolute top-2.5 left-[23px] w-[87px] h-[87px] rounded-[43.5px] border-2 border-dashed border-[#31313199]" />
          <img
            className="absolute top-3.5 left-[15px] w-px h-[79px]"
            alt="Vector decoration"
            src="/vector-16.svg"
          />
          <img
            className="absolute top-[102px] left-[107px] w-[225px] h-px"
            alt="Vector decoration"
            src="/vector-19.svg"
          />
          <img
            className="absolute top-[11px] left-[11px] w-[7px] h-1"
            alt="Vector decoration"
            src="/vector-17.svg"
          />
          <img
            className="absolute top-[91px] left-3 w-1.5 h-[5px]"
            alt="Vector decoration"
            src="/vector-18.svg"
          />
          <img
            className="absolute top-[66px] left-[3px] w-2.5 h-1.5"
            alt="Decorative element"
            src="/group-322.png"
          />
          <div className="absolute top-11 -left-1 h-3.5 flex items-center justify-center -rotate-90 [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#6f6f6f] text-[10px] tracking-[0] leading-[normal]">
            Tech
          </div>
          <div className="absolute top-[105px] left-[165px] h-3.5 flex items-center justify-center [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#6f6f6f] text-[10px] tracking-[0] leading-[normal]">
            Future Integration
          </div>
          <div className="absolute top-[22px] left-[212px] h-3.5 flex items-center justify-center [font-family:'Walter_Turncoat',Helvetica] font-normal text-[#6f6f6f] text-[10px] tracking-[0] leading-[normal]">
            Cutting-edge
          </div>
          <img
            className="absolute top-[99px] left-[106px] w-1 h-1.5"
            alt="Vector decoration"
            src="/vector-21.svg"
          />
          <img
            className="absolute top-[100px] left-[329px] w-[5px] h-1.5"
            alt="Vector decoration"
            src="/vector-22.svg"
          />
          <img
            className="absolute top-0 left-[65px] w-1 h-0.5"
            alt="Vector decoration"
            src="/vector-23.svg"
          />
          <img
            className="absolute top-[52px] left-4 w-0.5 h-px"
            alt="Vector decoration"
            src="/vector-24.svg"
          />
          <img
            className="absolute top-[53px] left-4 w-px h-0.5"
            alt="Vector decoration"
            src="/vector-25.svg"
          />
          <img
            className="absolute top-[99px] left-[65px] w-0.5 h-[3px]"
            alt="Vector decoration"
            src="/vector-26.svg"
          />
          <img
            className="absolute top-[99px] left-[67px] w-0.5 h-0.5"
            alt="Vector decoration"
            src="/vector-27.svg"
          />
          <img
            className="absolute top-[52px] left-[110px] w-0.5 h-[3px]"
            alt="Vector decoration"
            src="/vector-28.svg"
          />
          <img
            className="absolute top-[119px] left-[223px] w-[47px] h-5"
            alt="Vector decoration"
            src="/vector-29.svg"
          />
          <img
            className="absolute top-[122px] left-[267px] w-[7px] h-1"
            alt="Vector decoration"
            src="/vector-30.svg"
          />
          <img
            className="absolute top-[117px] left-[276px] w-2.5 h-[7px]"
            alt="Vector decoration"
            src="/vector-31.svg"
          />
          <img
            className="absolute top-[118px] left-[280px] w-px h-1"
            alt="Vector decoration"
            src="/vector-32.svg"
          />
          <img
            className="absolute top-[120px] left-[279px] w-1 h-px"
            alt="Vector decoration"
            src="/vector-33.svg"
          />
          <img
            className="absolute top-8 left-[279px] w-[42px] h-px"
            alt="Vector decoration"
            src="/vector-34.svg"
          />
          <img
            className="absolute top-[30px] left-[319px] w-[5px] h-[5px]"
            alt="Vector decoration"
            src="/vector-35.svg"
          />
          <img
            className="absolute top-8 left-[181px] w-7 h-px"
            alt="Vector decoration"
            src="/vector-36.svg"
          />
          <img
            className="absolute top-[30px] left-[179px] w-1.5 h-2"
            alt="Vector decoration"
            src="/vector-37.svg"
          />
        </div>

        <img
          className="absolute top-[36px] left-10 w-[248px] h-[65px] object-cover"
          alt="Company logo"
          src="/frame-60-3.png"
        />

        <div className="absolute top-[244px] left-[42px] flex gap-[13px]">
          {socialIcons.map((icon, index) => (
            <img
              key={index}
              className="w-[30px] h-[30px] object-cover"
              alt={icon.alt}
              src={icon.src}
            />
          ))}
        </div>

        <div className="absolute top-[35px] left-[439px] flex gap-[246px]">
          {footerSections.map((section, index) => (
            <div key={index} className="flex flex-col">
              <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#323232] text-[11px] tracking-[0] leading-10">
                {section.title}
              </h4>
              {section.items.map((item, itemIndex) => (
                <p
                  key={itemIndex}
                  className="[font-family:'Poppins',Helvetica] font-normal text-[#323232] text-[10px] tracking-[0] leading-10"
                >
                  {item}
                </p>
              ))}
            </div>
          ))}
        </div>

        <img
          className="absolute top-[447px] left-0 w-[1440px] h-2.5 object-cover"
          alt="Divider line"
          src="/line-102.svg"
        />

        <div className="absolute top-[460px] left-[29px] h-10 flex items-center justify-center [font-family:'Poppins',Helvetica] font-normal text-[#313131] text-[10px] tracking-[0] leading-10 whitespace-nowrap">
          © 2025 Inteloite Techonologies&nbsp;&nbsp;Private Limited. All rights
          reserved.
        </div>

        <div className="absolute top-[460px] left-[1225px] h-10 flex items-center justify-center [font-family:'Poppins',Helvetica] font-normal text-[#313131] text-[10px] tracking-[0] leading-10 whitespace-nowrap">
          Privacy Policy&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Terms
          of Use
        </div>
      </footer>
      </div>
    </div>
  );
};
