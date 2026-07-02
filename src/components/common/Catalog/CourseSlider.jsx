import CourseCard from "./CourseCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination,Autoplay } from "swiper/modules";

const CourseSlider = ({ courses }) => {
  return (
    <div className="w-full h-full">
      {courses?.length ? (
        <Swiper
        navigation={true}
        modules={[Autoplay,Pagination,Navigation]}
          pagination={ true }
          spaceBetween={20}
          slidesPerView={3}
					loop={true}
          autoplay={{
            delay:1000,
            disableOnInteraction:false
          }}
          className="mySwiper "
        >
          {courses?.map((course, i) => (
            <SwiperSlide key={i}>
              <CourseCard course={course} height={"h-[250px]"} />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <p className="text-xl text-richblack-5">No Course Found</p>
      )}
    </div>
  );
};

export default CourseSlider;
