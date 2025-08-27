import react  from "react"
import "tailwindcss";

function About () {
    return(
        <div className="overflow-hidden grid grid-cols-1 lg:grid-cols-3 gap-3 h-[1620px] lg:h-[540px] ">
            <div className="bg-[url('./images/best-offer-bg.png')] bg-cover bg-center flex flex-col justify-center items-center text-white">
                <div className="h-[140px] w-[140px] bg-transparent border rounded-full flex justify-center items-center">
                    <img src=".\images\best-offer-icon.png" className=""></img>
                </div>
                <div className="mt-6 font-bold text-lg">BEST OFFER FOR YOU</div>
            </div>
            <div className="lg:col-span-2 grid lg:grid-cols-2 gap-3 bg-gray-200">
                <div className="flex flex-col justify-center text-center lg:text-left text-black text-3xl px-10">
                    <div className="font-light">Modern Web Design</div>
                    <div className="font-bold text-[#B94E5E]">Avalon Theme</div>
                    <div className="font-light text-sm pt-6">Avalon Theme is a full-width modern HTML template for everyone.
                         Please tell your friends about <a href="https://www.facebook.com/templatemo " className=" text-[#B94E5E]"><div>TemplateMo.</div></a>
                          Thank you.
                           You are allowed to use this template for your business.
                    </div>
                    <div className="font-light text-sm pt-6">You have <a><p className="text-black ">no permission</p></a> to re-distribute this template as a downloadable ZIP file on any website.
                         If you see this on any website, that means an illegal copy.
                         Please contact us if you have any question.
                    </div>
                    <a>
                        <div className="inline-block bg-[#B94E5E] text-white text-sm border border-[#B94E5E] px-4 py-3 rounded-full mt-10 flex mx-auto">DISCOVER MORE</div>
                    </a>
                </div>
                <div className="flex judtify-center items-center mx-auto lg:pl-3">
                    <img src=".\images\best-offer-image.png"></img>
                </div>
            </div>
        </div>
    )
}

export default About