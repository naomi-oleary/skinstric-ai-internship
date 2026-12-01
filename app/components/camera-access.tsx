'use client';

import { useRef, useState, useEffect } from 'react';

export default function CameraCapture() {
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
            setStatus(`Success: ${result.message}`);
        } 
        catch (error) {setStatus('Failed to send image to API.');} 
        finally {setIsUploading(false);}
    };

    return (
        <div className="flex flex-col items-center gap-4 p-4">
            <video 
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full rounded-lg bg-black"
            />
            <button
                onClick={captureAndUpload}
                disabled={isUploading}
                className="rounded bg-blue-500 px-4 text-white hover:bg-blue-700"
            >
                {isUploading ? 'Sending...' : 'Capture and Send'}
            </button>

            { status && <p className="text-sm font-medium">{status}</p>}

            <canvas ref={canvasRef} className="hidden" />
        </div>
    )
}