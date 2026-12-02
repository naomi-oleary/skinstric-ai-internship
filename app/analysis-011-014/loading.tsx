import Rombuses from '../components/rombuses';

export default function AnalysisLoading() {
    return (
        <div className="h-screen w-full flex flex-col items-center justify-center px-12 relative">
            <Rombuses height={"481px"} />
            <p className="uppercase text-center font-medium w-58">Preparing your analysis...</p>
        </div>
    )
}