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
        return NextResponse.json({ message: 'Image processed successfully' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to process request' },
            { status: 500 }
        );
    }
}