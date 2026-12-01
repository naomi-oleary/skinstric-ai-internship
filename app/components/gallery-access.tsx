
import type { ChangeEvent, Dispatch, SetStateAction } from 'react';

type SetStatus = Dispatch<SetStateAction<string | null>>;

export async function handleGalleryUpload(
    event: ChangeEvent<HTMLInputElement>, 
    setStatus: SetStatus
): Promise<void> {
    const input = event.currentTarget;
    const file = event.target.files?.[0];

    if (!file) return;

    try {
        setStatus('Upload successful');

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

        if (!response.ok) throw new Error('Upload failed');

        const result = await response.json();
        setStatus(result.message);
    } catch {
        setStatus('Failed to upload image.');
    } finally {
        input.value = '';
    }
}