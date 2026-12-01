import Link from 'next/link';

export default function NavBar() {

    return (
        <div className='fixed top-0 left-0 z-50 flex flex-row justify-between min-w-full backdrop-blur-xl pb-1.5'>
            <div className='flex flex-row justify-between pt-[1vh]'>
                <Link href="/" className='mr-2 pl-2'>
                    <img src="/favicon.svg" alt='Logo' className='w-[15vw] h-[5vh] md:w-[10vw] lg:w-[4vw] md:h-[4vh]'/>
                </Link>
                <Link href="/about" className='pl-1 pt-[1vh] md:pt-[0.5vh] text-fucoraText text-xl font-bold'>About</Link>
                {/* <Link href="/projects" className='pl-2 pt-[1vh] md:pt-[0.5vh] text-fucoraText text-xl font-bold'>Projects</Link> */}
            </div>
                
            <div className='flex flex-row mt-3 mr-2'>
                <Link href='https://www.instagram.com/fucora.app'>
                    <img className='w-[7vw] h-[5vh] md:w-[5vw] lg:w-[3vw] md:h-[3vh] pl-2' src='./Instagram_Glyph_White.svg' alt='Instagram'/>
                </Link>
                <Link href='https://github.com/fucora-studio'>
                    <img className='w-[7vw] h-[5vh] md:w-[5vw] lg:w-[3vw] md:h-[3vh] pl-2' src='./GitHub_Invertocat_White.svg' alt='GitHub'/>
                </Link>
                <Link href='mailto:contact@fucora.app'>
                    <svg xmlns="http://w3.org/2000/svg  " viewBox="0 0 24 24" className="w-[7vw] h-[5vh] lg:w-[3vw] md:h-[3vh] pl-2" fill="#FFFFFF">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                </Link>
            </div>
        </div>
    )
}