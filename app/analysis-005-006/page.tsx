import Rombuses from '../components/rombuses';
import Header1 from '../components/header-1';
import BackButton from '../components/backButton';
import Link from 'next/link';
import AllowPopup from '../components/camera-gallery-allow-popup';

export default function analysisPage() {
    return (
        <div className="h-screen w-full flex flex-col px-12">
            <Header1 />
            <h2 className="py-10 font-bold">TO START ANALYSIS</h2>
            <div className="h-full w-full flex flex-col justify-center">
                <div className="flex items-center justify-between">
                    <div className="relative w-1/2">
                        <Rombuses height={"482px"} />
                        <p className="uppercase text-sm flex justify-end">Allow A.I. <br /> to scan your face</p>
                        <div className="relative mx-auto w-40.5">
                            <img
                                src="/assets/camera-icon.svg"
                                alt="camera icon"
                                className="h-auto w-full"
                            />
                            <img
                                src="/assets/title-arrow.png"
                                alt=""
                                className="absolute left-[80%] top-[-15%]"
                            />
                        </div>
                    </div>
                    <AllowPopup mediaType="camera" />
                    <div className="relative w-1/2">
                        <Rombuses height={"482px"} />
                        <div className="relative mx-auto w-40.5">
                            <img 
                                src="/assets/title-arrow.png" 
                                className="rotate-180 absolute right-[80%] bottom-[-15%]"
                            />
                            <img 
                                src="/assets/gallery-icon.svg" 
                                alt="camera icon"
                                className="w-full h-auto"
                            />
                        </div>
                        <p className="uppercase text-sm text-right flex justify-start">Allow A.I. <br /> to access gallery</p>
                        <AllowPopup mediaType="gallery" />
                    </div>
                </div>
            </div>
            <Link href="/questions">
                <div className="flex items-center gap-5">
                    <BackButton />
                    <p>BACK</p>
                </div>
            </Link>
        </div>
    )
}