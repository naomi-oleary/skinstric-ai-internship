import Rombuses from '../components/rombuses';


export default function AnalysisPage() {
    return (
         <div className="h-screen w-full flex flex-col items-center justify-center px-12 relative">
            <Rombuses height={"481px"} />
            <div className="w-40.5 mx-auto z-10">
                <img
                    src="/assets/camera-icon.svg"
                    alt="camera icon"
                    className="h-auto w-full"
                />
            </div>
            <p className="uppercase text-center font-medium w-58">Setting up camera...</p>
            <div className="uppercase text-center absolute bottom-20">
                <p className="py-10">To get better results make sure to have</p>
                <div className="flex gap-16">
                    <span className="flex gap-2 items-center">
                        <img src="/assets/empty-diamond.svg" className="w-4 h-4 brightness-0" />
                        <p>Neutral expression</p>
                    </span>
                    <span className="flex gap-2 items-center">
                        <img src="/assets/empty-diamond.svg" className="w-4 h-4 brightness-0" />
                        <p>Frontal Pose</p>
                    </span>
                    <span className="flex gap-2 items-center">
                        <img src="/assets/empty-diamond.svg" className="w-4 h-4 brightness-0" />
                        <p>Adequate Lighting</p>
                    </span>
                </div>
            </div>
        </div>
    )
}