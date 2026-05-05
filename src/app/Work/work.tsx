"use client";
import Image from "next/image";
import { useState } from "react";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "File storage made easy – including powerful features you won’t find anywhere else. Whether you’re.",
    name: "Larry Diamond",
    position: "Chief Executive Officer, Besnik",
  },
  {
    quote:
      "A seamless experience for file management with top-notch security and reliability.",
    name: "Emily Carter",
    position: "Product Manager, TechCorp",
  },
  {
    quote:
      "The best cloud storage service I have ever used. Highly recommended!",
    name: "John Doe",
    position: "Founder, StartupX",
  },
];

export default function Work() {
  const [index, setIndex] = useState(0);

  const nextTestimonial = () => {
    setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };
  return (
    <div id="work" className="pt-28 px-28 sm:ml-64 h-full border-b-2">
      <section>
        <h4 className="text-[18px] italic font-[600]">Work</h4>
        <h2 className="text-[48px] font-[700] uppercase">recent project</h2>

        <div className="">
          <div className="mt-10 pb-8 grid grid-cols-2 border-b-2 mr-14">
            <div className="grid grid-cols-2">
              <section>
                <a href="">
                  <h5 className="text-[18px] italic font-[600]">
                    Frontend with CRUD-API
                  </h5>
                  <h4 className="text-[30px] font-[600] leading-8 mt-8 mb-3">
                    Login & Logout
                    <br />
                    With
                    <br />
                    Authentication
                  </h4>
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="w-7 h-7 text-gray-500"
                  />
                </a>
              </section>
              <section>
                <Image
                  src="/Authentication.png"
                  alt=""
                  className="h-[180px] w-[200px] rounded-lg"
                  width={200}
                  height={180}
                />
              </section>
            </div>

            <div className="grid grid-cols-2 ml-10">
              <section>
                <a href="">
                  <h5 className="text-[18px] italic font-[600]">
                    Frontend with CRUD-API
                  </h5>
                  <h4 className="text-[30px] font-[600] leading-8 mt-8 mb-3">
                    Login & Logout
                    <br />
                    With
                    <br />
                    Authentication
                  </h4>
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="w-7 h-7 text-gray-500"
                  />
                </a>
              </section>
              <section>
                <Image
                  src="/Authentication.png"
                  alt=""
                  className="h-[180px] w-[200px] rounded-lg"
                  width={200}
                  height={180}
                />
              </section>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2">
            <div className="grid grid-cols-2">
              <section>
                <a href="">
                  <h5 className="text-[18px] italic font-[600]">
                    Frontend with CRUD-API
                  </h5>
                  <h4 className="text-[30px] font-[600] leading-8 mt-8 mb-3">
                    Login & Logout
                    <br />
                    With
                    <br />
                    Authentication
                  </h4>
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="w-7 h-7 text-gray-500"
                  />
                </a>
              </section>
              <section>
                <Image
                  src="/Authentication.png"
                  alt=""
                  className="h-[180px] w-[200px] rounded-lg"
                  width={200}
                  height={180}
                />
              </section>
            </div>

            <div className="grid grid-cols-2">
              <section>
                <a href="">
                  <h5 className="text-[18px] italic font-[600]">
                    Frontend with CRUD-API
                  </h5>
                  <h4 className="text-[30px] font-[600] leading-8 mt-8 mb-3">
                    Login & Logout
                    <br />
                    With
                    <br />
                    Authentication
                  </h4>
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="w-7 h-7 text-gray-500"
                  />
                </a>
              </section>
              <section>
                <Image
                  src="/Authentication.png"
                  alt=""
                  className="h-[180px] w-[200px] rounded-lg"
                  width={200}
                  height={180}
                />
              </section>
            </div>
          </div>
        </div>

        <div className="ml-[430px] mt-5">
          <a
            href=""
            className="relative inline-flex items-center justify-center p-0.5 mb-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-500 to-pink-500 group-hover:from-purple-500 group-hover:to-pink-500 hover:text-white dark:text-black focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-sky-200"
          >
            <span className="relative flex items-center gap-2 px-5 py-2.5 transition-all ease-in duration-75 bg-black dark:bg-white rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Load More
              <FontAwesomeIcon
                icon={faArrowUpRightFromSquare}
                className="w-5 h-5 text-gray-500"
              />
            </span>
          </a>
        </div>
      </section>

      <section className="mt-10 text-white bg-gradient-to-r from-[#B86ADF] via-[#FF6C63] to-[#FFB147]">
        <h3 className="text-[18px] font-semibold italic pt-16 text-center">
          Testimonial
        </h3>
        <h1 className="mt-4 text-5xl text-center font-bold uppercase">
          what they says
        </h1>
        <div className="grid grid-cols-2 mt-16 border-b-8">
          <Image
            src={"/TestimoniaImg.png"}
            width={250}
            height={200}
            alt="TestimoniaImg"
            className="ml-[100px]"
          />
          <div className="mr-20 -ml-10">
            <p className="text-xl font-semibold italic text-gray-800">
              “ {testimonials[index].quote} ”
            </p>
            <p className="mt-4 text-lg font-bold text-gray-900">
              - {testimonials[index].name}
            </p>
            <p className="text-gray-600">{testimonials[index].position}</p>

            <div className="flex justify-center mt-6 space-x-4">
              <button
                onClick={prevTestimonial}
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300"
              >Previous
                <ArrowLeft size={24} />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300"
              >
                <ArrowRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
