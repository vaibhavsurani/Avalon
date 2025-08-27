import react from 'react'
import "tailwindcss";

function Header () {
    return(
        <div className="overflow-hidden grid grid-cols-1 lg:grid-cols-3 lg:gap-3 h-[1360px] lg:h-[680px]">
            <div className="col-span-2 bg-[url('./images/banner-bg.png')] bg-cover bg-center h-[680px] ">
                <div className="pt-[175px] pb-[175px] lg:pl-[120px] lg:text-left text-white text-center">
                    <div className="font-bold text-sm">There you go</div>
                    <div className="flex grow-y w-[65px] mt-4 border-1 border-[#F6C04E] mx-auto lg:mx-0"></div>
                    <div className="text-7xl font-light mt-6">Clean & Minimal</div>
                    <div className="text-7xl font-light ">Template</div>
                    <a>
                        <div className="inline-block text-white text-sm border px-4 py-3 border-white rounded-full mt-10 flex mx-auto">DISCOVER MORE</div>
                    </a>
                </div>
                
            </div>
            <div className="bg-[#F6C04E] flex flex-col justify-center items-center text-white h-[680px] ">
                <img src="\images\logo.png" ></img>
                <p className="font-bold text-5xl">AVALON</p>
                <p className="font-md text-sm flex flex-row mt-4">CREATIVE <span className="font-bold mx-1"> HTML </span> TEMPLATE</p>
                <div className="border-t-4 mx-12 pt-8 mt-8 text-center">“ Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                     Curabitur et sem blandit, rhoncus ante a, varius libero.
                      Cras elementum tincidunt ullamcorper. Sed vehic ula dictum tortor ut aliquet. ”
                </div>
                <div className="flex flex-row space-x-2">
                    
                </div>
            </div>
        </div>
    )
}

export default Header