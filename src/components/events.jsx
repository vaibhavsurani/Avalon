import react from 'react'
import React, { useState } from 'react';
import "tailwindcss";
import { motion, AnimatePresence } from 'framer-motion';

const events = [
     {id: 1,
            day: "12",
            month: "MAY",
            title: "FOUR LOKO FRANZEN",
            category: ["Web Conferences"],
            time: "08:00 AM - 11:00 AM",
            dayOfWeek: "Saturday"},
     {id: 2,
            day: "24",
            month: "APRIL",
            title: "DRINK VINEGAR COLORING",
            category: ["Design Meeting"],
            time: "03:00 PM - 07:00 PM",
            dayOfWeek: "Tuesday"},
     {id: 3,
            day: "30",
            month: "MAR",
            title: "CORE HAMMOCK STILLER",
            category: ["App Start Up","Design Meeting"],
            time: "02:30 PM - 09:30 PM",
            dayOfWeek: "Friday"},
     {id: 4,
            day: "22",
            month: "MAR",
            title: "PALO SANTO ART PARTY",
            category: ["Web Conferences"],
            time: "10:00 AM - 05:00 PM",
            dayOfWeek: "Thursday"},
     {id: 5,
            day: "16",
            month: "MAR",
            title: "PALEO CRAFT BEER COPPER",
            category: ["App Start Up","Web Conferences"],
            time: "11:30 AM - 04:30 PM",
            dayOfWeek: "Friday"},
    ];

const categories = ["Show All", "Design Meeting", "App Start Up", "Web Conferences"];

function Events () {

    const [selectedCategory, setSelectedCategory] = useState("Show All");

    const filteredEvents =
        selectedCategory === "Show All"
        ? events
        : events.filter((event) => event.category.includes(selectedCategory));

    return(
       

        <div className="bg-[url('./images/events-bg.png')] bg-cover bg-center lg:h-[900px] lg:px-8 xl:px-24 py-28">
            
            <div className=" w-full h-full">
                <div className="w-full flex flex-row justify-center pb-18">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
                        <button  className="w-[200px] h-[50px] lg:w-[200px] lg:h-[70px] bg-white/90 text-md lg:text-lg font-semibold hover:cursor-pointer focus:text-[#F6C04E] flex items-center justify-center" onClick={() => setSelectedCategory("Show All")}>SHOW ALL</button>
                        <button  className="w-[200px] h-[50px] lg:w-[200px] lg:h-[70px] bg-white/90 text-md lg:text-lg font-semibold hover:cursor-pointer focus:text-[#F6C04E] flex items-center justify-center" onClick={() => setSelectedCategory("Design Meeting")}>DESIGN MEETING</button>
                        <button  className="w-[200px] h-[50px] lg:w-[200px] lg:h-[70px] bg-white/90 text-md lg:text-lg font-semibold hover:cursor-pointer focus:text-[#F6C04E] flex items-center justify-center" onClick={() => setSelectedCategory("App Start Up")}>APP START UP</button>
                        <button  className="w-[200px] h-[50px] lg:w-[200px] lg:h-[70px] bg-white/90 text-md lg:text-lg font-semibold hover:cursor-pointer focus:text-[#F6C04E] flex items-center justify-center" onClick={() => setSelectedCategory("Web Conferences")}>WEB CONFERENCES</button>
                    </div>
                </div>

                <div className="bg-white lg:h-[545px] mx-4 lg:mx-8 xl:mx-16">


                    <ul className="">
                        <AnimatePresence >
                        {filteredEvents.map( event => (
                             <motion.li
                                key={event.id}
                                initial={{ opacity: 0, z: 10}}
                                animate={{ opacity: 1, z: 0 ,transition: { duration: 0.3 }}}
                                exit={{ opacity: 0, z: -10 }}
                                transition={{ duration: 0.3 }}
                                classNameName="mb-[6px] bg-gray-100 even:bg-gray-200"
                            >
                        
                            <div className=" px-2 py-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[110px_280px_170px_1fr] xl:grid-cols-[110px_300px_240px_1fr] gap-1">
                                <div className="bg-[#F6C04E] h-[88px] w-full lg:w-[88px] flex flex-col justify-center items-center text-white text-lg font-bold">
                                    <span>{event.day}</span>
                                    <span>{event.month}</span>
                                </div>
                                <div className=" flex flex-col justify-center items-center lg:items-start">
                                    <span className="font-bold text-lg">{event.title}</span>
                                    <span className="text-sm font-semibold text-[#B94E5E]">{event.category.join(', ')}</span>
                                </div>
                                <div className="flex flex-col items-center justify-center font-light">
                                    <span>{event.time}</span>
                                    <span>{event.dayOfWeek}</span>
                                </div>
                                <div className="flex justify-center lg:justify-end items-center lg:pr-2 xl:pr-8">
                                    <a>
                                        <div className="bg-white text-black text-xs font-bold px-4 py-3 rounded-full  flex mx-auto 
                                        hover:text-white hover:bg-[#F6C04E] transition duration-700 ease-in-out">I AM INTERESTED</div>
                                    </a>
                                </div>
                            </div>
                        
                        </motion.li>
                        ))}
                        </AnimatePresence>
                    </ul>
                    
                    
                </div>
            </div>
        </div>
    )
}

export default Events