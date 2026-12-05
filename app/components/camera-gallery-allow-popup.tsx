'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { handleGalleryUpload } from './gallery-access';


export default function AllowPopup({ mediaType }: { mediaType: 'camera' | 'gallery'}) {
    
    const router = useRouter();
    const galleryInputRef = useRef<HTMLInputElement | null>(null);
    const [cameraChoice, setCameraChoice] = useState<
        'allowed' | 'denied' | null
    >(null);
    const [status, setStatus] = useState<string | null>(null);

    function handleAllow() {
        if (mediaType === 'gallery') {
            galleryInputRef.current?.click();
        }
        if (mediaType === 'camera') {
            setCameraChoice('allowed')
            router.push('/camera-007-0019');
        } 
    }

    return (
        <div className="text-xs w-60 md:w-88 h-21 sm:h-30 md:h-34 bg-black text-white sm:text-sm uppercase flex flex-col">
            <p className="h-2/3 p-4">
                {(cameraChoice === 'denied') 
                    ? "To continue, please use the gallery option" 
                    : `Allow A.I. to access your ${mediaType}`
                }
            </p>
            <span className="flex justify-end items-center p-4 gap-4 h-1/3 border-t border-white">
                <button onClick={() => setCameraChoice('denied')} className="hover:text-gray-500 transition-all duration-200">DENY</button>
                <button onClick={handleAllow} className="hover:text-gray-500 transition-all duration-200">ALLOW</button>
                <input 
                    className="hidden"
                    ref={galleryInputRef}
                    type="file"
                    accept='image/*'
                    onChange={async (event) => {
                        const uploaded = await handleGalleryUpload(event, setStatus);
                        if (uploaded) {
                            router.push('/analysis-landing');
                        }
                    }}
                />
                {status && <p>{status}</p>}
            </span>
        </div>
    )
}