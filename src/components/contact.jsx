import react  from "react"
import "tailwindcss";

function Contact () {
    
    const myFunction = (event) => {
        event.preventDefault();
        // console.log(event);
        const obj = Object.fromEntries(new FormData(event.target).entries())
        console.log(obj);
    }

    return(
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-3 h-[1100px] lg:h-[500px]">
            <div className="col-span-2 bg-[url('./images/contact-bg.png')] bg-cover bg-center h-[600px] lg:h-[500px]">
                <form className="grid lg:grid-cols-3 gap-8 mx-16 lg:mx-32 my-16 lg:my-28 text-white" onSubmit={myFunction}>
                    <div>
                        <input id="name" name="name" type="text" placeholder="Your name..." className="bg-white/10 py-2 px-4 text-sm w-full border-b-2 focus:outline-none" ></input>
                    </div>
                    <div>
                        <input id="email" name="email" type="text" placeholder="Your email..." className="bg-white/10 py-2 px-4 text-sm w-full border-b-2 focus:outline-none" ></input>
                    </div>
                    <div>
                        <input id="subject" name="subject" type="text" placeholder="Subject..." className="bg-white/10 py-2 px-4 text-sm w-full border-b-2 focus:outline-none" ></input>
                    </div>
                    <div className="lg:col-span-3 ">
                        <textarea id="message" name="message" type="textbox" placeholder="Your message..." className="bg-white/10 py-2 px-4 text-sm w-full border-b-2 focus:outline-none h-40" ></textarea>
                    </div>
                        <button type="submit" value="SEND IT NOW" className="inline-block bg-[#ea9a44] font-semibold text-white text-sm border border-[#ea9a44] px-4 py-3 rounded-full  flex mx-auto"> Submit</button>
                    
                </form>
            </div>

            <div className="w-full h-[500px]">
                <div className="bg-[url('./images/contact-right-bg.png')] bg-cover bg-center flex flex-col justify-center items-center text-white h-[500px]">
                    <div className="h-[140px] w-[140px] bg-transparent border rounded-full flex justify-center items-center  ">
                        <img src=".\images\map-marker-icon.png" className=""></img>
                    </div>
                    <div className="mt-6 font-bold text-lg">YOU CAN FIND US ON MAPS</div>
                </div>
            </div>
        </div>
    )
}

export default Contact