'use client';

import Header1 from '../components/header-1';
import Link from 'next/link';
import { useState } from 'react';
import BackButton from '../components/backButton';
import ForwardButton from '../components/forwardButton';
import Rombuses from '../components/rombuses';

export default function Questions() {

    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [step, setStep] = useState<'name' | 'location'>('name');
    const [validationError, setValidationError] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const cleanName = name.trim().replace(/\s+/g, ' ');
    const cleanLocation = location.trim().replace(/\s+/g, ' ');

    const namePattern = /^[\p{L}\p{M}][\p{L}\p{M} .'\u2019-]{0,99}$/u;
    const locationPattern = /^[\p{L}\p{M}][\p{L}\p{M} .'\u2019-]{0,99}$/u;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (step === 'name') {
            if (!namePattern.test(cleanName)) {
                setValidationError('Enter a valid name using letters only.');
                return;
            }

            setValidationError('');
            setStep('location');
            return;
        }

        if (!locationPattern.test(cleanLocation)) {
            setValidationError('Enter a valid location using letters only.');
            return;
        }

        setValidationError('');

        const response = await fetch('https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name: cleanName, location: cleanLocation }),
        });

        const data = await response.json();
        setSubmitted(true);
        console.log(data);
    };

    return (
        <div className="min-h-screen w-full relative px-8 sm:px-12">
            <Header1 />
            <div className="flex min-h-screen w-full items-center justify-center relative">
                <h3 className="absolute left-0 top-12 uppercase font-bold text-md">To start analysis</h3>
                <Rombuses height="min(640px, 70vw)" />
                <form 
                    className="flex w-full max-w-105 flex-col mx-auto text-center z-10"
                    onSubmit={handleSubmit}
                >
                    <label className="opacity-50">CLICK TO TYPE</label>
                    <input 
                        type="text"
                        className="w-full min-w-0 px-1 text-2xl sm:text-5xl font-light tracking-tighter text-center border-b text-black focus"
                        placeholder={step === 'name' ? "Introduce yourself" : "Where are you from?"}
                        value={step === 'name' ? name : location}
                        required
                        onChange={(e) => 
                            {
                                setValidationError('');
                                step === 'name'
                                    ? setName(e.target.value)
                                    : setLocation(e.target.value);
                            }
                        }
                    />
                    {validationError && <p role="alert" className="mt-3 text-sm text-red-600">{validationError}</p>}
                </form>
            </div>
            <div className="absolute bottom-6 sm:bottom-0 left-0 px-6 sm:px-12 w-full">
                <div className="flex w-full justify-between">
                    <Link href="/landing-000-004">
                        <div className="flex items-center gap-5">
                            <BackButton />
                            <p>BACK</p>
                        </div>
                    </Link>
                    <Link href="/photo-choice">
                        <div className={`flex items-center gap-5 ${
                            submitted ? 'visible' : 'invisible'
                        }`}>
                            <p>PROCEED</p>
                            <ForwardButton />
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}