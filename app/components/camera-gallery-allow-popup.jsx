'use client';

import { useState } from 'react';
import CameraCapture from './camera-access';

export default function AllowPopup({ mediaType }) {

    const [cameraChoice, setCameraChoice] = useState(null);

    if ( mediaType === 'camera' && cameraChoice === 'allowed' ) {
        return (
            <CameraCapture />
        )
    }

    return (
        <div className="w-88 h-34 bg-black text-white text-sm uppercase flex flex-col">
            <p className="h-2/3 p-4">
                {(cameraChoice === 'denied') 
                    ? "To continue, please use the gallery option" 
                    : `Allow A.I. to access your ${mediaType}`
                }
            </p>
            <span className="flex justify-end items-center p-4 gap-4 h-1/3 border-t border-white">
                <button onClick={() => setCameraChoice('denied')} className="hover:text-gray-500 transition-all duration-200">DENY</button>
                <button onClick={() => setCameraChoice('allowed')} className="hover:text-gray-500 transition-all duration-200">ALLOW</button>
            </span>
        </div>
    )
}