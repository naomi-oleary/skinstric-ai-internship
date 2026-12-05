'use client';

import { useEffect, useState } from 'react';
import Header2 from '../components/header-2';
import BackButton from '../components/backButton';
import Link from 'next/link';
import type { ApiResponseData } from '../components/gallery-access';

export default function AnalysisPage() {
    const [demographics, setDemographics] = useState<ApiResponseData['data'] | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [confirmedAnswers, setConfirmedAnswers] = useState<Record<string, string>>({});

    useEffect(() => {
        const storedData = sessionStorage.getItem('demographicsData');
        console.log('Stored demographics:', storedData);
        if (storedData) {
            setDemographics(JSON.parse(storedData));
        }
        setLoading(false);
    }, []);

    const demographicCategories = demographics
        ? Object.entries(demographics)
        : [];
    const activeCategory = selectedCategory ?? demographicCategories[0]?.[0] ?? null;

    const categoryScores = activeCategory && demographics
        ? demographics[activeCategory as keyof ApiResponseData['data']]
        : {};
    const highestScore = Object.entries(categoryScores).sort(
        ([, scoreA], [, scoreB]) => scoreB - scoreA
    )[0];
    const scoresDescending = Object.entries(categoryScores).sort(
        ([, scoreA], [, scoreB]) => scoreB - scoreA
    );

    const activeAnswer = selectedAnswer ?? scoresDescending[0]?.[0] ?? null;
    const confirmedScore = scoresDescending.find(([name]) => name === confirmedAnswers[activeCategory ?? '']);
    const displayedScore = confirmedScore ?? highestScore;
    
    const handleMenuClick = (category: string) => {
        setSelectedCategory(category);
        setSelectedAnswer(confirmedAnswers[category] ?? null);
    }
    const handleAnswerClick = (name: string) => {
        setSelectedAnswer(name);
    }
    const handleAnswerConfirm = () => {
        if (activeCategory && selectedAnswer) {
            setConfirmedAnswers((current) => ({
                ...current,
                [activeCategory]: selectedAnswer,
            }));
        }
    }
    const handleAnswerReset = () => {
        setConfirmedAnswers({});
    }

    if (loading) {
        return <div>Loading demographics...</div>;
    }

    return (
        <div className="min-h-screen w-full flex flex-col px-4 sm:px-6 lg:px-12 relative">
           <Header2 />
           <h2 className="uppercase font-bold mt-10">A. I. Analysis</h2>
           <h1 className="uppercase text-2xl sm:text-4xl md:text-5xl xl:text-7xl py-4">Demographics</h1>
           <h2 className="uppercase">Predicted race & age</h2>
           <div className="w-full flex-1 text-xs sm:text-sm">
                <div className="flex flex-col lg:flex-row gap-2">
                    <div className="flex min-w-0 w-full gap-2 lg:flex-1">
                        <div className="flex w-[38%] shrink-0 flex-col gap-2 sm:w-52">
                            {demographicCategories.map(([category, scores]) => {
                                const categoryHighestScore = Object.entries(scores).sort(
                                    ([, scoreA], [, scoreB]) => scoreB - scoreA
                                )[0];
                                const confirmedCategoryScore = Object.entries(scores).find(
                                    ([name]) => name === confirmedAnswers[category]
                                );
                                const categoryDisplayedScore = confirmedCategoryScore ?? categoryHighestScore;

                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        aria-pressed={activeCategory === category}
                                        onClick={() => handleMenuClick(category)}
                                        className={`flex flex-col justify-between p-4 w-full h-16 md:h-26 border-t text-left cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                                            activeCategory === category
                                                ? 'bg-black text-white'
                                                : 'bg-[#F3F3F4] hover:bg-[#E1E1E2]'
                                        }`}
                                    >
                                        <span className="capitalize wrap-break-word">{categoryDisplayedScore?.[0] ?? 'No data'}</span>
                                        <span>
                                            {category.toUpperCase()}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                        <div className="relative min-w-0 flex-1 p-3 sm:p-4 h-52 md:h-136 bg-[#F3F3F4] border-t">
                            <span className="capitalize absolute left-4 top-4">{displayedScore?.[0] ?? 'No data'}</span>
                            <div className="absolute w-32 h-32 sm:w-40 sm:h-40 md:w-70 md:h-70 lg:w-78 lg:h-78 rounded-full border-2 border-black right-4 bottom-4">
                                <span className="flex h-full items-center justify-center text-xl sm:text-2xl md:text-3xl lg:text-4xl">
                                    {displayedScore ? `${Math.round(displayedScore[1] * 100)}%` : '—'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex w-full flex-col h-80 lg:w-100 lg:h-136 overflow-y-auto bg-[#F3F3F4] border-t">
                        <div className="flex h-12 w-full justify-between p-2 items-center">
                            <span className="uppercase">{activeCategory}</span>
                            <span>A.I. CONFIDENCE</span>
                        </div>
                        {scoresDescending.map(([name, score]) => (
                            <button 
                                key={name} 
                                className={`flex h-12 w-full justify-between items-center p-2 cursor-pointer ${
                                    activeAnswer === name
                                        ? 'bg-black text-white'
                                        : 'bg-[#F3F3F4] hover:bg-[#E1E1E2]'
                                }`}
                                onClick={() => handleAnswerClick(name)}
                            >
                                <span className="flex items-center gap-2">
                                    <img 
                                        src={
                                            activeAnswer === name
                                            ? '/assets/radio-button.png'
                                            : '/assets/empty-diamond.svg'
                                        }
                                        alt="" 
                                        className={`w-3 h-3 ${
                                            activeAnswer === name
                                            ? ''
                                            : 'brightness-0'
                                        }`}
                                    />
                                    <span className="capitalize">{name}</span>
                                </span>
                                <span>{Math.round(score * 100)}%</span>
                            </button>
                        ))}
                    </div>
                </div>
           </div>
         <div className="mt-6 grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 md:grid-cols-[auto_minmax(0,1fr)_auto]">
                    <Link href="/landing-000-004" className="col-start-1 row-start-2 md:row-start-1">
                        <div className="flex items-center gap-5">
                            <BackButton />
                            <p>BACK</p>
                        </div>
                    </Link>
                    <p className="col-span-2 row-start-1 text-center text-[#A0A4AB] md:col-span-1 md:col-start-2">If A.I. estimate is wrong, select the correct one.</p>
                    <div className="col-start-2 row-start-2 flex items-center justify-self-end gap-2 md:col-start-3 md:row-start-1 md:gap-5">
                        <button 
                            className="border border-black px-2 md:px-4 py-1 sm:py-2 active:scale-95 hover:border-0 hover:bg-black hover:text-white"
                            onClick={handleAnswerReset}
                        >
                            RESET
                        </button>
                        <button 
                            className="px-2 md:px-4 py-1 sm:py-2 text-white bg-black active:scale-95 hover:text-black hover:bg-white hover:border hover:border-black"
                            onClick={handleAnswerConfirm}
                        >
                            CONFIRM
                        </button>
                    </div>
            </div>
        </div>
    )
}