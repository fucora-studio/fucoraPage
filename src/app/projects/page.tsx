import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Projects | Fucora",
	description: "Official Fucora Page, Home of multiple projects created by Fucora Team",
	openGraph: {
    url: 'https://fucora.app/projects',
    siteName: 'Projects | Fucora',
    locale: 'en_AU',
    type: 'website',
  },
};

export default function Projects() {
    return(
        <div className="flex justify-center items-center">
            <a href='https://tally.fucora.app' rel='noopener noreferrer' className='flex flex-col'>
                <div className="flex flex-row">
                    <img src='/TALY-logo.svg' alt="tally logo" className='w-[3vw] h-[3vh]'></img>
                    <p className="text-lg pl-3">Fucora Tally</p>
                </div>
                <p className="text-md">UNSW Pre-Exam marks tracker</p>
            </a>
        </div>
    )
}