import Terminal from '@/components/terminal';
export default function Home() {
	return (
		<div className="flex flex-col items-center justify-center h-screen relative">
			<div className='flex flex-col w-fit ml-5 mr-5 md:pl-0 lg:pl-0 xl:pl-0 absolute z-50'>
				<div className='flex flex-col'>
					<h1 className="font-bold text-7xl md:text-9xl">Fucora</h1>
					<p className='font-bold text-lg md:text-2xl text-highlight items-center'>[/fuːˈkɔːrə/]</p>
				</div>
				<h2 className="font-semibold text-lg w-[70vw] md:text-2xl lg:text-4xl">
					Derived from Fuciphagus(Indonesian Swiftlet)
					and Phascolarctos(Australian Koala).
					A tribute to a dual heritage, built and developed on Eora land.
				</h2>
				<p className="text-md md:text-lg lg:text-xl">Engineering the invisible. Impact by design.</p>

				<div className='flex justify-items-start pt-5 isolate relative rounded-xl'>
					<Terminal/>
				</div>
			</div>		
		</div>
	);
}
