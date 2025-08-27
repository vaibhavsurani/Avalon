import react from 'react'
import "tailwindcss";

function Services () {
    return(
        <div className="grid lg:grid-cols-4 gap-0 h-[1400px] lg:h-[350px] bg-[url('./images/services-bg.png')] bg-cover bg-center text-white">
            
            
            <div className="group bg-[#F6C04E]/90 h-[350px] flex flex-col justify-center items-center transform hover:rotate-y-180 transition-all duration-500">
                <div className="group-hover:hidden transition-all delay-250 inset-0">
                    <div className="h-[140px] w-[140px] bg-transparent border rounded-full flex justify-center items-center mx-auto">
                        <img src=".\images\heart-icon.png" className=""></img>
                    </div>
                    <div className="font-bold text-lg mt-6 ">ALIQUAM FINIBUS EST</div>
                </div>
                
                <div className="hidden transform rotate-y-180 group-hover:block text-sm inset-0 mx-8 text-center">Donec malesuada eu est in mattis.
                     Aenean velit eros, blandit et tortor non, viverra hendrerit velit.
                     Maecenas ut orci nec velit convallis lobortis sit amet ut magna.
                      Ut rhoncus suscipit arcu, sed facilisis risus.</div>
            </div>

            <div className="group bg-[#ea9a44]/90 h-[350px] flex flex-col justify-center items-center transform hover:rotate-y-180 transition duration-500">
                <div className="group-hover:hidden transition delay-250 inset-0">
                    <div className="transition delay-250 h-[140px] w-[140px] bg-transparent border rounded-full flex justify-center items-center mx-auto">
                        <img src=".\images\home-icon.png" className=""></img>
                    </div>
                    <div className="font-bold text-lg mt-6 ">NULLAM SED TURPIS</div>
                </div>
                
                <div className="hidden transform rotate-y-180 group-hover:block transition delay-250 text-sm inset-0 mx-8 text-center">Donec malesuada eu est in mattis.
                     Aenean velit eros, blandit et tortor non, viverra hendrerit velit.
                     Maecenas ut orci nec velit convallis lobortis sit amet ut magna.
                      Ut rhoncus suscipit arcu, sed facilisis risus.</div>
            </div>

            <div className="group bg-[#b34f61]/90 h-[350px] flex flex-col justify-center items-center transform hover:rotate-y-180 transition duration-500">
                <div className="group-hover:hidden transition delay-250 inset-0">
                    <div className="transition delay-250 h-[140px] w-[140px] bg-transparent border rounded-full flex justify-center items-center mx-auto">
                        <img src=".\images\revision-icon.png" className=""></img>
                    </div>
                    <div className="font-bold text-lg mt-6 ">SED IN LUCTAS</div>
                </div>
                
                <div className="hidden transform rotate-y-180 group-hover:block transition delay-250 text-sm inset-0 mx-8 text-center">Donec malesuada eu est in mattis.
                     Aenean velit eros, blandit et tortor non, viverra hendrerit velit.
                     Maecenas ut orci nec velit convallis lobortis sit amet ut magna.
                      Ut rhoncus suscipit arcu, sed facilisis risus.</div>
            </div>

            <div className="group bg-[#de6453]/90 h-[350px] flex flex-col justify-center items-center transform hover:rotate-y-180 transition duration-500">
                <div className="group-hover:hidden transition delay-250 inset-0">
                    <div className="transition delay-250 h-[140px] w-[140px] bg-transparent border rounded-full flex justify-center items-center mx-auto">
                        <img src=".\images\chat-icon.png" className=""></img>
                    </div>
                    <div className="font-bold text-lg mt-6 ">FUSCHE CONGUE IPSUM</div>
                </div>
                
                <div className="hidden transform rotate-y-180 group-hover:block transition delay-250 text-sm inset-0 mx-8 text-center">Donec malesuada eu est in mattis.
                     Aenean velit eros, blandit et tortor non, viverra hendrerit velit.
                     Maecenas ut orci nec velit convallis lobortis sit amet ut magna.
                      Ut rhoncus suscipit arcu, sed facilisis risus.</div>
            </div>


        </div>
    )
}

export default Services