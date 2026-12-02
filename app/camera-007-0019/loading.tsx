import Rombuses from '../components/rombuses';

export default function CameraLoading() {
    return (
        <div className="h-screen w-full flex flex-col px-12 relative">
            <Rombuses height={"481px"} />
            <div className="absolute mx-auto w-40.5">
                <img
                    src="/assets/camera-icon.svg"
                    alt="camera icon"
                    className="h-auto w-full"
                />
            </div>
        </div>
    )
}