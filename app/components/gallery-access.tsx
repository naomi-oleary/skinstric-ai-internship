
import type { ChangeEvent, Dispatch, SetStateAction } from 'react';

type SetStatus = Dispatch<SetStateAction<string | null>>;

export async function handleGalleryUpload(
    event: ChangeEvent<HTMLInputElement>, 
    setStatus: SetStatus
): Promise<boolean> {
    const input = event.currentTarget;
    const file = event.target.files?.[0];

    if (!file) return false;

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

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || result.message || 'Upload failed');
        }

        console.log('External API success:', result.message);
        setStatus(result.message || 'Upload successful');
        return true;
    } catch {
        setStatus('Failed to upload image.');
        return false;
    } finally {
        input.value = '';
    }
}