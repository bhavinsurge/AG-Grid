"use client"
import Image from 'next/image';
import vector from '../../../public/Vector.png'; // Update with the correct path to your image
import vector1 from '../../../public/Vector-1.png'; // Update with the correct path to your image
import vector2 from '../../../public/Vector-2.png'; // Update with the correct path to your image
import vector3 from '../../../public/Vector-3.png'; // Update with the correct path to your image
import vector4 from '../../../public/Vector-4.png'; // Update with the correct path to your image
import myimage from '../../../public/my-image.png'; // Update with the correct path to your image
import instagramIcon from '/path/to/instagramIcon.png'; // Update with the correct path to your image
import line from '/path/to/line.png'; // Update with the correct path to your image
import line2 from '/path/to/line2.png'; // Update with the correct path to your image
import northEast from '/path/to/northEast.png'; // Update with the correct path to your image
import communication5024Px from '/path/to/communication5024Px.png'; // Update with the correct path to your image
import communication124Px from '/path/to/communication124Px.png'; // Update with the correct path to your image
import { useEffect } from 'react';
import { Loger } from 'testy-colorfy';


export default function Page() {   
  // use for console log where show the notofication with error and success color
  useEffect(()=>{
Loger.sucess("Hello that sucess")
Loger.error("That is error")
  },[])
  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white w-[1920px] h-[960px] relative">
        <div className="absolute w-[1635px] h-[960px] top-0 left-[285px] bg-white">
          <div className="absolute w-[660px] h-[750px] top-[105px] left-[775px] bg-[url(/img.png)] bg-[100%_100%]">
            <div className="absolute w-[66px] h-[103px] top-[558px] left-[504px]">
              <div className="inline-flex flex-col items-start gap-2.5 relative">
                {/* ...existing code... */}
              </div>
            </div>

            <Image
              src={myimage}
              className="absolute w-[462px] h-[467px] top-[31px] left-[59px]"
              alt="Star"
            />
          </div>

          <div className="absolute w-10 h-[316px] top-[322px] left-[1545px]">
            <div className="absolute w-10 h-40 top-0 left-0">
              <div className="absolute w-10 h-10 top-[120px] left-0 rounded-[20px] border border-solid border-[#1413131a] rotate-[-90.00deg]">
                {/* <Image
                  className="absolute w-3.5 h-[9px] top-3.5 left-3 rotate-[90.00deg]"
                  alt="Vector"
                  src={vector1}
                /> */}
              1</div>

              <div className="absolute w-10 h-10 top-[60px] left-0 rounded-[20px] border border-solid border-[#1413131a] rotate-[-90.00deg]">
                {/* <Image
                  className="absolute w-4 h-4 top-[11px] left-[11px] rotate-[90.00deg]"
                  alt="Vector"
                  src={vector2}
                /> */}
              2</div>

              <div className="absolute w-10 h-10 top-0 left-0 rounded-[20px] border border-solid border-[#1413131a] rotate-[-90.00deg]">
                {/* <Image
                  src={vector3}
                  className="absolute w-[15px] h-[15px] top-[11px] left-[11px] rotate-[90.00deg]"
                  alt="Instagram icon"
                /> */}
              3</div>
            </div>

            {/* <Image
              className="absolute w-0.5 h-[131px] top-[185px] left-[22px]"
              alt="Line"
              src={line}
            /> */}
          4</div>

          <div className="absolute w-[597px] h-[538px] top-[211px] left-[148px]">
            <div className="relative h-[538px]">
              <Image
                src={vector}
                className="absolute w-[216px] h-[135px] top-0 left-0"
                alt="Vector"
              />

              <div className="inline-flex flex-col items-start gap-16 absolute top-3 left-[52px]">
                <div className="inline-flex flex-col items-start gap-12 relative flex-[0_0_auto]">
                  <div className="relative w-[549px] h-[326px] mr-[-4.00px]">
                    <p className="absolute w-[545px] top-0 left-0 [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-[#060200] text-[102px] tracking-[0] leading-[90px]">
                      <span className="text-[#141313]">
                        My name
                        <br />
                        is
                      </span>

                      <span className="text-[#141313] [font-family:'IBM_Plex_Sans-Medium',Helvetica] font-medium">
                        &nbsp;
                      </span>

                      <span className="[font-family:'IBM_Plex_Sans-Bold',Helvetica] font-bold text-[#141313]">
                        Jacob
                        <br />
                        Jones...
                      </span>
                    </p>

                    <p className="absolute w-[545px] top-[294px] left-0 [font-family:'IBM_Plex_Sans-Bold',Helvetica] font-normal text-[#141313] text-[32px] tracking-[-0.96px] leading-8">
                      <span className="[font-family:'IBM_Plex_Sans-BoldItalic',Helvetica] font-bold italic tracking-[-0.31px]">
                        Product Designer
                      </span>

                      <span className="tracking-[-0.31px] [font-family:'IBM_Plex_Sans-Medium',Helvetica] font-medium">
                        &nbsp;
                      </span>

                      <span className="[font-family:'IBM_Plex_Sans-Regular',Helvetica] tracking-[-0.31px]">
                        based in{" "}
                      </span>

                      <span className="[font-family:'IBM_Plex_Sans-BoldItalic',Helvetica] font-bold italic tracking-[-0.31px]">
                        London
                      </span>
                    </p>
                  </div>

                  <button className=" box-border w-[258px] relative h-14">
                    <button className="all-[unset] box-border inline-flex items-center justify-center gap-2 px-10 py-[18px] bg-[#141313] relative h-14">
                      <div className="relative w-fit mt-[-4.17px] [font-family:'IBM_Plex_Sans-Medium',Helvetica] font-medium text-white text-lg tracking-[0] leading-6 whitespace-nowrap">
                        Let’s talk with me
                      </div>

                      {/* <Image
                        className="relative w-6 h-6 mt-[-2.00px] mb-[-2.00px]"
                        alt="North east"
                        src={northEast}
                      /> */}button image
                    </button>
                  </button>
                </div>

                <div className="inline-flex items-start gap-12 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-3 relative flex-[0_0_auto]">
                    <div className="relative w-8 h-8 bg-[#1413130d] rounded-2xl">MO
                     {/* mobile number */}
                      {/* <Image
                        className="absolute w-[21px] h-[21px] top-1.5 left-1.5"
                        alt="Communications"
                        src={communication5024Px}
                      /> */}
                    </div>

                    <p className="relative w-fit [font-family:'IBM_Plex_Sans-BoldItalic',Helvetica] font-bold italic text-[#141313] text-lg tracking-[0] leading-6 whitespace-nowrap">
                      +77 022 444 05 05
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-3 relative flex-[0_0_auto]">
                    <div className="relative w-8 h-8 bg-[#1413130d] rounded-2xl">77
                     {/* Email image */}
                      {/* <Image
                        className="absolute w-[21px] h-[21px] top-1.5 left-1.5"
                        alt="Communications"
                        src={communication124Px}
                      /> */}
                    </div>

                    <div className="relative w-fit [font-family:'IBM_Plex_Sans-BoldItalic',Helvetica] font-bold italic text-[#141313] text-lg tracking-[0] leading-6 whitespace-nowrap">
                      jacob360@gmail.com
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute w-[285px] h-[960px] top-0 left-0 bg-[#141313] border-r [border-right-style:solid] border-[#1413131a]">
          <div className="relative w-[189px] h-[856px] top-[55px] left-[47px]">
            <div className="absolute w-[191px] h-11 top-[812px] left-0">
              <p className="absolute w-[189px] top-0 left-0 [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-white text-base tracking-[0] leading-[22px]">
                Copyright ©2023 Jacob Jones. All right reserved.
              </p>
            </div>

            <div className="inline-flex flex-col items-start gap-3 absolute top-[638px] left-0">
              <div className="relative w-10 h-10 bg-white rounded-[20px]">Dribble
               {/* side bar SM-1 */}
                {/* <Image
                  className="absolute w-[22px] h-3.5 top-[13px] left-[9px]"
                  alt="Vector"
                  src={vector2}
                /> */}
              </div>

              <div className="relative w-10 h-10 bg-white rounded-[20px]">Twitter
               {/* sidebar SM_2 */}
                {/* <Image
                  className="absolute w-5 h-5 top-2.5 left-2.5"
                  alt="Vector"
                  src={vector3}
                /> */}
              </div>

              <div className="relative w-10 h-10 bg-white rounded-[20px]">FA
               {/* sidebar SM-3 */}
                {/* <Image
                  className="absolute w-5 h-[21px] top-[9px] left-2.5"
                  alt="Instagram icon"
                  src={instagramIcon}
                /> */}
              </div>
            </div>

            <div className="absolute w-[92px] h-[280px] top-[140px] left-0">
              <div className="relative h-[280px]">
                {/* <Image
                  className="absolute w-[65px] h-1 top-[15px] left-0"
                  alt="Line"
                  src={myimage}
                /> */}

                <div className="inline-flex flex-col items-start gap-5 absolute top-0 left-0">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'IBM_Plex_Sans-Bold',Helvetica] font-bold text-white text-xl text-center tracking-[0] leading-[30px] whitespace-nowrap">
                    HOME
                  </div>

                  <div className="relative w-fit [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[30px] whitespace-nowrap">
                    ABOUT
                  </div>

                  <div className="relative w-fit [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[30px] whitespace-nowrap">
                    SERVICES
                  </div>

                  <div className="relative w-fit [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[30px] whitespace-nowrap">
                    WORKS
                  </div>

                  <div className="relative w-fit [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[30px] whitespace-nowrap">
                    BLOGS
                  </div>

                  <div className="relative w-fit [font-family:'IBM_Plex_Sans-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-[30px] whitespace-nowrap">
                    CONTACT
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute w-[57px] h-[39px] top-0 left-0">
              <div className="relative h-[39px]">
                <div className="absolute -top-px left-0 [font-family:'IBM_Plex_Serif-Bold',Helvetica] font-bold text-white text-3xl text-center tracking-[0] leading-[normal]">
                  Jac.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}