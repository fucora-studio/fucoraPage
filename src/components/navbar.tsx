import Link from 'next/link';

export default function NavBar() {

    return (
        <div className='fixed top-0 left-0 z-50 flex flex-row justify-between min-w-full backdrop-blur-lg pb-1.5'>
            <div className='flex flex-row justify-between pt-[1vh]'>
                <Link href="/" className='mr-2 pl-2'>
                    <img src="/favicon.svg" alt='Logo' className='w-[4vw] h-[4vh]'/>
                </Link>

                <Link href="/about" className='pl-1 pt-[0.5vh] text-fucoraText text-xl font-bold'>About</Link>
                <Link href="/projects" className='pl-2 pt-[0.5vh] text-fucoraText text-xl font-bold'>Projects</Link>
            </div>
                
            <div className='flex flex-row mt-3 mr-2'>
                <Link href='https://www.instagram.com/fucora.app'>
                    <img className='w-[3vw] h-[3vh]' src='./Instagram_Glyph_White.svg' alt='Instagram'/>
                </Link>
                <Link href='https://github.com/fucora-studio'>
                    <img className='w-[3vw] h-[3vh]' src='./GitHub_Invertocat_White.svg' alt='GitHub'/>
                </Link>
                <Link href='mailto:contact@fucora.app'>
                    <img className='w-[3vw] h-[3vh]' src='./email.png' alt='email'/>
                </Link>

            </div>
        </div>
    )
}