
import type { ChangeEvent, Dispatch, SetStateAction } from 'react';

type SetStatus = Dispatch<SetStateAction<string | null>>;

export type DemographicScores = Record<string, number>;

export interface ApiResponseData {
    message: string;
    data: {
       race: DemographicScores;
       age: DemographicScores;
       gender: DemographicScores;
    }
}

export async function handleGalleryUpload(
    event: ChangeEvent<HTMLInputElement>, 
    setStatus: SetStatus
): Promise<ApiResponseData | null> {
    const input = event.currentTarget;
    const file = event.target.files?.[0];

    if (!file) return null;

    try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result === 'string') {
                    resolve(reader.result);
                } else {
                    reject(new Error('Could not read image data as URL'));
                }
            };
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(file);
        });

        const image = dataUrl.split(',')[1];
        const response = await fetch('/api/upload-photo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image }),
        });

        const result = await response.json() as ApiResponseData & { message?: string; error?: string };

        if (!response.ok) {
            throw new Error(result.error || result.message || 'Upload failed');
        }

        if (result.data == null) {
            throw new Error('API response is missing demographics data');
        }

        setStatus(result.message || 'Upload successful');
        sessionStorage.setItem('demographicsData', JSON.stringify(result.data));
        return result;
    } catch (error) {
        console.error('Gallery upload failed:', error);
        setStatus('Failed to upload image.');
        return null;
    } finally {
        input.value = '';
    }
}