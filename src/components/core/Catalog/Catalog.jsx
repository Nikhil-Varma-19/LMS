import React, { useState, useEffect, memo } from "react";
import { useParams } from "react-router-dom";
import CourseSlider from "../../common/Catalog/CourseSlider";
import Footer from "../../common/Footer/Footer";
import { apiConnector } from "../../../servers/apiconnector";
import { categories } from "../../../servers/apis";
import { getCatalogPageData } from "../../../servers/operations/pageANdComponent";
import CourseCard from "../../common/Catalog/CourseCard";
import {data} from './tempdata'


 function Catalog() {
  const { catalogName } = useParams();
  const [catalogPageData, setCatalogPageData] = useState(null);
  const [catagoryName,setCatagoryName]=useState("")
  const [categoryId, setCategoryId] = useState("");
  const [active,setActive]=useState(1)

  useEffect(() => {
    
    const catalogDataFn = async () => {
      const categorieData = await apiConnector(
        "GET",
        categories.CATEGORIES_API
      );
      const categorieDataId = categorieData?.data?.data?.filter(
        (cc) => cc.name.replace(/[ /]+/g, "-").toLowerCase() == catalogName
      )[0];
      if (categorieDataId) {
       const id=categorieDataId._id
        setCategoryId(id);
        setCatagoryName(categorieDataId.name)
      }
    };
    catalogDataFn();
    
  }, []);

  useEffect(() => {
    
    const catalogPageData1 = async () => {
      const data = await getCatalogPageData(categoryId);
      console.log("catalogPageData",data)
      if (data) setCatalogPageData(data);
    };
    if(categoryId){
    catalogPageData1();

    }
  }, [categoryId]);

  return (
   <>
   <div className="flex flex-col justify-center items-center">
    <div className="text-white w-11/12 items-center">
      <div className="flex flex-col  ">
        <p className="text-lg text-yellow-5">{`Home/Catalog/${catagoryName.split("/").join("-")}`}</p>
        <p>{catalogPageData?.selectedCategory?.name}</p>
        <p>{catalogPageData?.selectedCategory?.description}</p>
      </div>
      <div>
        {/* section 1 */}
        <div>
          <h1>Courses to get you started</h1>
          <div className="flex gap-x-7 border-b border-white/70 ">
            <p
                className={`px-4 py-2 ${
                  active === 1
                    ? "border-b border-b-yellow-25 text-yellow-25"
                    : "text-richblack-50"
                } cursor-pointer`}
                onClick={() => setActive(1)}
              >
                Most Populer
              </p>
            <p
                className={`px-4 py-2 ${
                  active === 2
                    ? "border-b border-b-yellow-25 text-yellow-25"
                    : "text-richblack-50"
                } cursor-pointer`}
                onClick={() => setActive(2)}
              >
                New
              </p>
          </div>
        <div className="m-10">
            <CourseSlider courses={catalogPageData?.data?.selectedCategory?.courses || data}/>
        </div>
        </div>

        {/* sectionn 2 */}
        <div>
          <p>Top Courses in {catagoryName}</p>
          <div>
            {/* <CourseSlider  courses={catalogPageData?.differentCategory?.courses}/> */}
          </div>
        </div>

        {/* section 3 */}

        <div>
          <h1>Frequently Bought </h1>
          <div className="py-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  {
                    (catalogPageData?.mostSellingCourses || [])?.slice(0,4).map((course)=> <CourseCard key={course?._id} course={course} height={"h-[160px]"}/>)
                  }

                </div>
          </div>
        </div>
      </div>
    </div>
   </div>
   <Footer />
   </>

  );
}

export default memo(Catalog)
