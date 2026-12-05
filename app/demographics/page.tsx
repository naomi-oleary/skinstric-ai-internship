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
        <div className="h-screen w-full flex flex-col px-12 relative">
           <Header2 />
           <h2 className="uppercase font-bold mt-10">A. I. Analysis</h2>
           <h1 className="uppercase text-5xl xl:text-7xl py-4">Demographics</h1>
           <h2 className="uppercase">Predicted race & age</h2>
           <div className="w-full flex-1 text-sm">
                <div className="flex gap-2">
                    <div className="flex flex-col w-52 gap-2">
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
                                    className={`flex flex-col justify-between p-4 w-full h-26 border-t text-left cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                                        activeCategory === category
                                            ? 'bg-black text-white'
                                            : 'bg-[#F3F3F4] hover:bg-[#E1E1E2]'
                                    }`}
                                >
                                    <span className="capitalize">{categoryDisplayedScore?.[0] ?? 'No data'}</span>
                                    <span>
                                        {category.toUpperCase()}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="relative p-4 flex-1 h-136 bg-[#F3F3F4] border-t">
                        <span className="capitalize absolute left-4 top-4">{displayedScore?.[0] ?? 'No data'}</span>
                        <div className="absolute right-4 bottom-4">
                            {displayedScore ? `${Math.round(displayedScore[1] * 100)}%` : '—'}
                        </div>
                    </div>
                    <div className="flex flex-col w-100 h-136 overflow-y-auto bg-[#F3F3F4] border-t">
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
           <div className="flex flex-col justify-end px-12">
                <div className="flex w-screen justify-between">
                    <Link href="/landing-000-004">
                        <div className="flex items-center gap-5">
                            <BackButton />
                            <p>BACK</p>
                        </div>
                    </Link>
                    <p className="text-[#A0A4AB]">If A.I. estimate is wrong, select the correct one.</p>
                    <div className="flex items-center gap-5">
                        <button 
                            className="border border-black px-4 py-2 active:scale-95 hover:border-0 hover:bg-black hover:text-white"
                            onClick={handleAnswerReset}
                        >
                            RESET
                        </button>
                        <button 
                            className="px-4 py-2 text-white bg-black active:scale-95 hover:text-black hover:bg-white hover:border hover:border-black"
                            onClick={handleAnswerConfirm}
                        >
                            CONFIRM
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}