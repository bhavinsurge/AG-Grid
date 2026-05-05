import Image from "next/image";
import {
  faSquarePhone,
  faEnvelopeCircleCheck,
  faUser,
  faLocationDot,
  faQuoteLeft,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function About() {
  return (
    <div id="about" className="pl-[400px] border-b-2 border-gray-400">
      <div className="h-screen grid grid-cols-1 sm:grid-cols-2">
        <section className="pt-[70px]">
          <p className="font-semibold text-[18px] italic">Nice to meet you!</p>
          <p className="text-[48px] uppercase font-bold pb-10">welcome to...</p>
          <Image
            src="/Image.png"
            alt="Profile Photo"
            className="h-[380px] w-[350px]"
            width={350}
            height={380}
          />
          <div className="pt-10">
            <p className="text-[45px] -mb-[20px]  font-extrabold uppercase text-transparent bg-clip-text bg-[linear-gradient(90deg,#B86ADF_0%,#FF6C63_20%,#FF6C63_55%,#FFB147_0%)]">
              Bhavin Suthar
            </p>
            <p className="font-semibold italic text-[30px] -ml-[50px]">
              Fronted Developer{" "}
              <span className="font-extralight">based in</span> India
            </p>
          </div>
          <a
            href="your-file.pdf"
            download
            className="relative ml-24 mt-5 inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-500 to-pink-500 group-hover:from-purple-500 group-hover:to-pink-500 hover:text-white dark:text-black focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-sky-200"
          >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-black dark:bg-white rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Download CV
            </span>
          </a>
        </section>
        <section className="pt-[70px]">
          <div className="items-center grid grid-cols-2 p-5 border-b-2 space-y-4 italic">
            <p className="flex items-center space-x-2">
              <FontAwesomeIcon icon={faSquarePhone} className="w-5 h-5" />
              <span>+91 932 723 99 23</span>
            </p>
            <p className="flex items-center space-x-2">
              <FontAwesomeIcon
                icon={faEnvelopeCircleCheck}
                className="w-5 h-5"
              />
              <span> sutharbhavin1102@gmail.com</span>
            </p>
            <p className="flex items-center space-x-2">
              <FontAwesomeIcon icon={faUser} className="w-5 h-5" />
              <span>23 yrs</span>
            </p>
            <p className="flex items-center space-x-2">
              <FontAwesomeIcon icon={faLocationDot} className="w-5 h-5" />
              <span>Ahmedabad, Gujarat, India</span>
            </p>
          </div>
          <div className="grid grid-cols-2 mt-8">
            <span className="flex">
              <p className="text-[48px] font-extrabold">02+</p>
              <p className="text-[18px] mt-3 ml-4 font-bold">
                Years
                <br />
                experiance
              </p>
            </span>
            <span className="flex">
              <p className="text-[48px] font-extrabold">08</p>
              <p className="text-[18px] mt-3 ml-4 font-bold">
                Clients
                <br />
                Worldwide...
              </p>
            </span>
            <p className="mt-5">
              Hello there! My name is{" "}
              <span className="text-purple-500">Bhavin Suthar</span>. I am a web
              designer & developer, and I&apos;m very passionate and dedicated to my
              work.
            </p>
            <p className="mt-5">
              With 10+ years experience as a professional a graphic designer, I
              have acquired the skills and knowledge necessary to make your
              project a success.
            </p>
          </div>
          <div className="flex text-white bg-black p-5 mt-[100px]">
            <FontAwesomeIcon
              icon={faQuoteLeft}
              className="h-[100px] text-gray-600 pr-5"
            />
            <p>
              You might not think that programmers are artists, but programming
              is an extremely creative profession. It&apos;s logic-based creativity.
              - John Romero
            </p>
          </div>
        </section>
      </div>

      <div className=" -ml-[144px] p-16 grid grid-cols-2 space-x-8 bg-gradient-to-r from-purple-500 via-pink-400 via-red-400 to-orange-400 text-white">
        <div>
          <h3 className="text-[18px] font-[600] italic">Experience</h3>
          <h1 className="text-[48px] font-[700] uppercase">my experience</h1>
          <p className="text-[18px] font-[400]">
            Hello there! My name is Bhavin Suthar. I am a web designer &
            developer, and I&apos;m very passionate and dedicated to my work.
          </p>
          <a
            href="your-file.pdf"
            download
            className="relative ml-2 mt-5 inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-500 to-pink-500 group-hover:from-purple-500 group-hover:to-pink-500 hover:text-white dark:text-black focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-sky-200"
          >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-black dark:bg-white rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Download my resume
            </span>
          </a>
        </div>
        <div>
          <div className="border-b border-white">
            <section className="grid grid-cols-2">
              <p className="text-[18px] italic font-[700]">2024 - Present</p>
              <p className="text-[16px] font-[500] ml-[110px]">
                Veerranvi Technologies
              </p>
            </section>
            <p className="text-[32px] font-[700] uppercase pb-[20px] ">
              junior Frontend developer
            </p>
          </div>
          <div className="border-b border-white mt-[30px]">
            <section className="grid grid-cols-2">
              <p className="text-[18px] italic font-[700]">2024 - Present</p>
              <p className="text-[16px] font-[500] ml-[70px]">
                Veerranvi Technologies
              </p>
            </section>
            <p className="text-[32px] font-[700] uppercase pb-[20px] ">
              junior Frontend developer
            </p>
          </div>
          <div className="border-b border-white mt-[30px]">
            <section className="grid grid-cols-2">
              <p className="text-[18px] italic font-[700]">2024 - Present</p>
              <p className="text-[16px] font-[500] ml-[110px]">
                Veerranvi Technologies
              </p>
            </section>
            <p className="text-[32px] font-[700] uppercase pb-[20px] ">
              junior Frontend developer
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
