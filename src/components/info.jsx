import react from 'react'
import "tailwindcss";
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


function Info () {
    return(
        <div className="bg-white h-[1200px] lg:h-[600px]">
            <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-3">
                <div className="h-[600px] flex items-center overflow-hidden">
                    <div className="bg-[url('./images/testimonial-left-image.png')] bg-cover bg-center h-[600px] w-full" ></div>
                </div>
                <div className="col-span-2 bg-[url('./images/testimonial-bg.png')] h-[600px] overflow-hidden">
                
                    <Swiper className="flex-1 h-[600px] relative [&_.swiper-pagination]:absolute [&_.swiper-pagination]:bottom-4"
                    
                    spaceBetween={50}
                    slidesPerView={1}
                    pagination={{
                    clickable: true,
                    }}
                    modules={[Pagination]}
                    >
                    <SwiperSlide>
                        <div className="h-[500px] w-full px-40 flex flex-col justify-center items-center">
                            <div className="h-[140px] w-[140px] bg-transparent  rounded-full flex justify-center items-center">
                                <img src=".\images\author_01.png" className=""></img>
                            </div>
                            <i className="font-light text-sm text-[#B94E5E] pt-6">Web Designer</i>
                            <span className="font-bold text-lg pt-1">STEVEN WALKER</span>
                            <p className="font-light text-lg text-gray-600 text-center pt-6"><i>"Lorem ipsum dolor sit amet, consectetur adipiscing elit
                                . Cura bitur et sem blandit, rhoncus ante, varius libero.
                                 Cras elemen tum tincidunt ullamcorper sed vehic ula dictum."</i>
                            </p>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="h-[500px] w-full px-40 flex flex-col justify-center items-center">
                            <div className="h-[140px] w-[140px] bg-transparent  rounded-full flex justify-center items-center">
                                <img src=".\images\author_02.png" className=""></img>
                            </div>
                            <i className="font-light text-sm text-[#B94E5E] pt-6">Web Developer</i>
                            <span className="font-bold text-lg pt-1">JOHNNY SMITH</span>
                            <p className="font-light text-lg text-gray-600 text-center pt-6"><i>"Morbi elit est, pharetra ac enim a, faucibus dignissim augue.
                                 Quisque erat erat, placerat non pulvinar eget, sodales eget ex.
                                  Cras pulvinar purus et rutrum faucibus."</i>
                            </p>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="h-[500px] w-full px-40 flex flex-col justify-center items-center">
                            <div className="h-[140px] w-[140px] bg-transparent  rounded-full flex justify-center items-center">
                                <img src=".\images\author_03.png" className=""></img>
                            </div>
                            <i className="font-light text-sm text-[#B94E5E] pt-6">Managing Director</i>
                            <span className="font-bold text-lg pt-1">WILLIAM SMOKER</span>
                            <p className="font-light text-lg text-gray-600 text-center pt-6"><em>"Praesent luctus lacinia erat, quis lacinia ipsum varius a.
                                 Nullam a velit mollis, suscipit felis vitae, dictum libero hendrerit nibh quis sodales gravida ornare ultricies viverra."</em>
                            </p>
                        </div>
                    </SwiperSlide>
                    
                    
                    </Swiper>
                </div>
                
            </div>
        </div>
    )
}

export default Info