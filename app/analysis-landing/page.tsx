import Header2 from '../components/header-2';
import Link from 'next/link';
import BackButton from '../components/backButton';
import ForwardButton from '../components/forwardButton';
import Rombuses from '../components/rombuses';


export default function AnalysisPage() {
    return (
        <div className="h-screen w-full flex flex-col px-12 relative">
           <Header2 />
           <h2 className="uppercase font-bold mt-10 py-4">A. I. Analysis</h2>
           <h2 className="uppercase">A. I. has estimated the following.</h2>
           <h2 className="uppercase">Fix estimated information if needed.</h2>
           <div className="flex w-screen h-auto items-center justify-center">
            <Rombuses height={null} className="top-2/3 md:top-1/2 h-[min(600px,60vw)] lg:h-190.5" />
                <div className="absolute left-1/2 top-2/3 md:top-1/2 -translate-x-1/2 -translate-y-1/2 w-50 sm:w-72 md:w-80 lg:w-100 aspect-square z-10 rotate-45">
                    <div className="grid grid-rows-2 grid-cols-2 w-full h-full font-bold text-center text-sm sm:text-base">
                        <Link 
                            href="/demographics"
                            className="bg-[#F3F3F4] flex items-center justify-center m-1 hover:bg-[#E1E1E2] transition-all duration-200 ease-in-out cursor-grab"
                        >
                            <p className="-rotate-45 uppercase">Demographics</p>
                        </Link>
                        <div className="bg-[#F3F3F4] flex items-center justify-center m-1 hover:bg-[#E1E1E2] transition-all duration-200 ease-in-out cursor-not-allowed">
                            <p className="-rotate-45 uppercase">Cosmetic <br />Concerns</p>
                        </div>
                        <div className="bg-[#F3F3F4] flex items-center justify-center m-1 hover:bg-[#E1E1E2] transition-all duration-200 ease-in-out cursor-not-allowed">
                            <p className="-rotate-45 uppercase">Skintype <br />Details</p>
                        </div>
                        <div className="bg-[#F3F3F4] flex items-center justify-center m-1 hover:bg-[#E1E1E2] transition-all duration-200 ease-in-out cursor-not-allowed">
                            <p className="-rotate-45 uppercase">Weather</p>
                        </div>
                    </div>
                </div>
           </div>
           <div className="absolute bottom-0 left-0 px-6 sm:px-10 md:px-12">
                <div className="flex w-screen justify-between">
                    <Link href="/landing-000-004">
                        <div className="flex items-center gap-2 sm:gap-5">
                            <BackButton />
                            <p>BACK</p>
                        </div>
                    </Link>
                    <Link href="/demographics">
                        <div className="flex items-center gap-2 sm:gap-5">
                            <p>GET SUMMARY</p>
                            <ForwardButton />
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}