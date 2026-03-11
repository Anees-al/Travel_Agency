import heroimage from'../assets/heroimage.jpg'

const Hero=() =>{
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            
                .font-berkshire {
                    font-family: 'Berkshire Swash', cursive;
                }
            `}</style>
            <section className="flex flex-col items-center justify-center pb-48 text-center text-sm text-white max-md:px-2  bg-cover bg-center h-[100vh]"  style={{backgroundImage:`url(${heroimage})`}}>
               
                
                <h1 className="font-berkshire text-[45px]/[52px] md:text-6xl/[65px] mt-6 max-w-4xl">
                    Empowering creators to build on their own terms.
                </h1>
                <p className="text-base mt-2 max-w-xl">Flexible tools, thoughtful design and the freedom to build your way. No limitations, no compromises.</p>
                <p className="text-base mt-3 md:mt-7 max-w-xl">
                    Secure your spot early and unlock our limited-time founding rate.
                </p>
            
                <form className="flex items-center mt-8 max-w-lg h-16 w-full rounded-full border border-slate-50">
                    <input type="email" placeholder="Enter email address" className="w-full h-full outline-none bg-transparent pl-6 pr-2 text-white placeholder:text-slate-300 rounded-full" />
                    <button className="bg-white text-slate-800 hover:bg-gray-300 text-nowrap px-8 md:px-10 h-12 mr-2 rounded-full font-medium transition">
                        Early access
                    </button>
                </form>
            </section>
        </>
    );
};

export default Hero