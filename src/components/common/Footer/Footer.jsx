import { useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookSquare, FaYoutube } from "react-icons/fa";
import { AiOutlineGoogle } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { FaXTwitter } from "react-icons/fa6";
import Logo from "../../../assets/Logo/Logo-Full-Light.png";
import FooterLists from "./FooterLists";
import { FooterLink2 } from "../../../data/footer-links";

const BottomFooter = ["Privacy Policy", "Cookie Policy", "Terms"];
const Resources = [
  "Articles",
  "Blog",
  "Chart Sheet",
  "Code challenges",
  "Docs",
  "Projects",
  "Videos",
  "Workspaces",
];
const Plans = ["Paid memberships", "For students", "Business solutions"];
const Community = ["Forums", "Chapters", "Events"];

export default function Footer() {
  const [isGoogleHovered, setIsGoogleHovered] = useState(false);

  return (
    <div className="bg-richblack-800 font-thin">
      <div className=" flex flex-col w-11/12 max-w-maxContent mx-auto py-16">
        <div className="flex flex-row justify-evenly pb-10 border-b border-richblack-700">
          {/* left side */}
          <div className="flex flex-row  gap-10 ">
            <div className="flex flex-col gap-y-4 ">

                <img
                  src={Logo}
                  alt="Logo"
                  className="object-contain"
                  width={190}
                />

              <h3 className="text-richblack-50 text-lg font-medium">Company</h3>
              <div className="text-richblack-500 flex flex-col gap-y-2">
                <p className="cursor-pointer hover:text-richblack-50 transition-all duration-200">
                  About
                </p>
                <p className="cursor-pointer hover:text-richblack-50 transition-all duration-200">
                  Careers
                </p>
                <p className="cursor-pointer hover:text-richblack-50 transition-all duration-200">
                  Affiliates
                </p>
              </div>
              <div className="flex flex-row gap-x-2 text-richblack-500 text-2xl font-semibold">
                <FaFacebookSquare className="hover:text-[#1877F2] cursor-pointer hover:scale-125" />
                <div
                  onMouseEnter={() => setIsGoogleHovered(true)}
                  onMouseLeave={() => setIsGoogleHovered(false)}
                  className="cursor-pointer hover:scale-125"
                >
                  {isGoogleHovered ? <FcGoogle /> : <AiOutlineGoogle />}
                </div>
                <FaXTwitter className="hover:text-black cursor-pointer hover:scale-125" />
                <FaYoutube className="hover:text-[#FF0000] cursor-pointer hover:scale-125" />
              </div>
            </div>

            <div className=" flex flex-col gap-y-10">
              <FooterLists
                lists={Resources}
                name={"Resources"}
                links={Resources.map((e) =>
                  e.toLowerCase().split(" ").join("-")
                )}
              />

              <FooterLists
                name={"Support"}
                lists={["Help Center"]}
                links={["help-center"]}
              />
            </div>

            <div className=" flex flex-col gap-y-10">
              <FooterLists
                name={"Plan"}
                lists={Plans}
                links={Plans.map((e) => e.toLowerCase().split(" ").join("-"))}
              />

              <FooterLists
                name={"Community"}
                lists={Community}
                links={Community.map((e) =>
                  e.toLowerCase().split(" ").join("-")
                )}
              />
            </div>
          </div>
 <div className="border border-richblack-700"></div>
          {/* right Side */}
          <div className="flex flex-row  gap-10  ">
            {FooterLink2.map((e, i) => (
              <FooterLists
                key={i}
                name={e.title}
                lists={e.links.map((e) => e.title)}
                links={e.links.map((e) => e.link)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-row items-center justify-between w-[90%] mx-auto  pt-14">
          <div className="flex flex-row items-center font-thin text-richblack-500 font-inter">
            {BottomFooter.map((e, i) => (
              <div
                key={i}
                className={`cursor-pointer hover:text-richblack-50 transition-all duration-200 px-3 ${
                  BottomFooter.length - 1 === i
                    ? ""
                    : `border-r border-[#fbf7f5]`
                }`}
              >
                <Link to={e.toLowerCase().split(" ").join("-")}>{e}</Link>
              </div>
            ))}
          </div>
          <div>
            <p className="text-base font-inter font-thin hover:text-richblue-25 text-richblack-500">
              {" "}
              Made By Nikhil © 2030 Study Notion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
