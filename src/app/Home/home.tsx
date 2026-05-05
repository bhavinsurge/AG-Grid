import Image from "next/image";
import {
  faArrowUpRightFromSquare,
  faSquarePhone,
  faEnvelopeCircleCheck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function Home() {
  return (
    <div>
      <div id="home" className="p-4 sm:ml-64 grid grid-cols-1 sm:grid-cols-2 h-screen border-b-2">
        <div className="pt-[160px] pl-20">
          <p className="uppercase text-[80px] leading-[80px]">
            My name
            <br />
            is <span className="font-bold">Bhavin Suthar</span>...
          </p>
          <p className="text-[28px] pt-6">
            <span className="font-semibold italic">Frontend Developer </span>
            based in <span className="font-semibold italic">India</span>
          </p>
          <div className="pt-10">
            <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
              <span className="relative flex items-center gap-2 px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                Let&apos;s talk with me
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  className="w-4 h-4"
                />
              </span>
            </button>
          </div>
          <div className="flex items-center space-x-10 pt-10">
            <p className="flex items-center space-x-2">
              <FontAwesomeIcon icon={faSquarePhone} className="w-4 h-4" />
              <span>+91 932 723 99 23</span>
            </p>
            <p className="flex items-center space-x-2">
              <FontAwesomeIcon
                icon={faEnvelopeCircleCheck}
                className="w-4 h-4"
              />
              <span>sutharbhavin1102@gmail.com</span>
            </p>
          </div>
        </div>
        <div className="mt-20 pl-10">
          <Image
            src="/Img.png"
            className="h-190 sm:h-[550px]"
            alt="Profile Photo"
            width={550}
            height={550}
          />
        </div>
      </div>
    </div>
  );
}
