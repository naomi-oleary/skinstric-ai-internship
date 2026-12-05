'use client';

import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CameraCapture() {
    const router = useRouter();
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [status, setStatus] = useState<string | null>(null);

    useEffect(() => {

        let stream: MediaStream | null = null;

        async function startCamera() {
            try {
                stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'user'},
                    audio: false,
                });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } 
            catch (err) {setStatus('Error accessing camera.');}
        }

        startCamera();

        return () => {
            stream?.getTracks().forEach((track) => track.stop());
        };
    }, []);

    const captureAndUpload = async () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (!video || !canvas) return;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const context = canvas.getContext('2d');
        if (!context) return;
        
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        const rawBase64 = dataUrl.split(',')[1];

        setIsUploading(true);
        setStatus(null);

        try {
            const response = await fetch('/api/upload-photo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: rawBase64 }),
            });
            if (!response.ok) throw new Error('Upload failed');
            const result = await response.json();
            if (result.data == null) {
                throw new Error('API response is missing demographics data');
            }
            sessionStorage.setItem('demographicsData', JSON.stringify(result.data));
            setStatus('Great shot!');
            router.push('/analysis-landing');
        } 
        catch (error) {
            console.error('Camera upload failed:', error);
            setStatus('Failed to send image to API.');
        }
        finally {setIsUploading(false);}
    };

    

    return (
        <div className="fixed inset-0 z-10 h-dvh w-screen overflow-hidden bg-black">
            <video 
                ref={videoRef}
                autoPlay
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div>
                <button
                    onClick={captureAndUpload}
                    disabled={isUploading}
                    className="group absolute top-[50%] right-8 text-white uppercase"
                >
                    {isUploading 
                        ? '' 
                        : (
                            <div className="flex items-center gap-4">
                                <span>Take picture</span>
                                <img 
                                    src="/assets/take-picture-camera.png"
                                    alt=""
                                    aria-hidden="true"
                                    className="mx-auto h-auto w-15.5 transition-transform duration-200 ease-out group-hover:scale-90 group-active:scale-75"
                                />
                            </div>
                        )
                    }
                </button>
                <div className="uppercase text-center mx-auto w-full absolute bottom-2 text-xs sm:text-base text-white">
                    <p className="py-10">To get better results make sure to have</p>
                    <div className="flex gap-16 justify-center">
                        <span className="flex gap-2 items-center">
                            <img src="/assets/empty-diamond.svg" className="w-4 h-4" />
                            <p>Neutral expression</p>
                        </span>
                        <span className="flex gap-2 items-center">
                            <img src="/assets/empty-diamond.svg" className="w-4 h-4" />
                            <p>Frontal Pose</p>
                        </span>
                        <span className="flex gap-2 items-center">
                            <img src="/assets/empty-diamond.svg" className="w-4 h-4" />
                            <p>Adequate Lighting</p>
                        </span>
                    </div>
                </div>

                { status && <p className="absolute top-[25%] left-1/2 -translate-x-1/2 z-10 text-white text-sm uppercase">{status}</p>}

                <canvas ref={canvasRef} className="hidden" />
            </div>
        </div>
    )
}