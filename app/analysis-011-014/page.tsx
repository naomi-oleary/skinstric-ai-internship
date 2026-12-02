import Header2 from '../components/header-2';
import Link from 'next/link';
import BackButton from '../components/backButton';
import ForwardButton from '../components/forwardButton';


export default function AnalysisPage() {
    return (
        <div className="h-screen w-full flex flex-col px-12 relative">
           <Header2 />
           <h2 className="uppercase font-bold mt-10 py-4">A. I. Analysis</h2>
           <h2 className="uppercase">A. I. has estimated the following.</h2>
           <h2 className="uppercase">Fix estimated information if needed.</h2>
           <div className="absolute bottom-0 left-0 px-12">
                <div className="flex w-screen justify-between">
                    <Link href="/landing-000-004">
                        <div className="flex items-center gap-5">
                            <BackButton />
                            <p>BACK</p>
                        </div>
                    </Link>
                    <Link href="/analysis-005-006">
                        <div className="flex items-center gap-5">
                            <p>GET SUMMARY</p>
                            <ForwardButton />
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}