import { NextResponse } from 'next/server';

export async function POST(request: Request) {

    try {
        const { image } = await request.json();

        if (!image || typeof image !== 'string') {
            return NextResponse.json(
                { error: 'Missing or invalid Base64 image data'},
                { status: 400 }
            );
        }

        const imageBuffer = Buffer.from(image, 'base64');
        console.log(`Received image buffer size: ${imageBuffer.length} bytes`);

        const externalApiUrl = process.env.IMAGE_ANALYSIS_API_URL;
        if (!externalApiUrl) {
            throw new Error('IMAGE_ANALYSIS_API_URL is not configured');
        }

        const externalResponse = await fetch(externalApiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image }),
        });

        const result = await externalResponse.json();

        return NextResponse.json(result, { status: externalResponse.status });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to send to API' },
            { status: 500 }
        );
    }
}