'use client';

import Rombuses from '../components/rombuses';
import Header1 from '../components/header-1';
import BackButton from '../components/backButton';
import Link from 'next/link';
import AllowPopup from '../components/camera-gallery-allow-popup';
import { useState } from 'react';

export default function analysisPage() {
    const [popupShowing, setPopupShowing] = useState<'camera' | 'gallery' | null>(null);

    const popupClickHandler = (mediaType: 'camera' | 'gallery') => {
        setPopupShowing(mediaType);
    }

    return (
        <div className="h-screen w-full flex flex-col px-12">
            <Header1 />
            <h2 className="py-6 sm:py-10 font-bold">TO START ANALYSIS</h2>
            <div className="h-full w-full flex flex-col justify-center">
                <div className="flex flex-col sm:flex-row items-center justify-between">
                    <div className="relative w-full md:w-1/2 sm:-translate-y-18">
                        <button
                            type="button"
                            onClick={() => popupClickHandler('camera')}
                            className="relative w-full text-center"
                        >
                            <p className="uppercase text-sm flex py-4 justify-center sm:justify-end sm:text-left">Allow A.I. <br className="hidden sm:block" /> to scan your face</p>
                            <div className="relative mx-auto w-20 sm:w-25 md:w-30 lg:w-40.5">
                                <span className="fixed inset-0 z-0 flex justify-center pointer-events-none sm:static">
                                    <Rombuses height="min(450px, 50vw)" />
                                </span>
                                <img
                                    src="/assets/camera-icon.svg"
                                    alt="camera icon"
                                    className="h-auto w-full"
                                />
                                <img
                                    src="/assets/title-arrow.png"
                                    alt=""
                                    className="hidden sm:block sm:absolute left-[80%] top-[-15%]"
                                />
                            </div>
                        </button>
                        {popupShowing === 'camera' && (
                            <div className="relative z-10 flex w-full justify-center">
                                <AllowPopup mediaType="camera" />
                            </div>
                        )}
                    </div>
                    <div className="relative w-full md:w-1/2 py-4">
                        <button
                            type="button"
                            onClick={() => popupClickHandler('gallery')}
                            className="relative w-full text-center"
                        >
                            <div className="relative mx-auto w-20 sm:w-25 md:w-30 lg:w-40.5">
                                <span className="hidden sm:block">
                                    <Rombuses height="min(450px, 50vw)" />
                                </span>
                                <img
                                    src="/assets/title-arrow.png"
                                    alt=""
                                    className="rotate-180 hidden sm:block sm:absolute right-[80%] bottom-[-15%]"
                                />
                                <img
                                    src="/assets/gallery-icon.svg"
                                    alt="gallery icon"
                                    className="relative z-10 w-full h-auto"
                                />
                            </div>
                            <p className="uppercase text-sm text-right flex justify-center sm:justify-start py-4">Allow A.I. <br className="hidden sm:block" /> to access gallery</p>
                        </button>
                        {popupShowing === 'gallery' && (
                            <div className="relative z-10 flex w-full justify-center">
                                <AllowPopup mediaType="gallery" />
                            </div>
                        )}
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