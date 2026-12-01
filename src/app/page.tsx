import Terminal from '@/components/terminal';
export default function Home() {
	return (
		<div className="flex flex-col items-center justify-center h-screen relative">
			<div className='flex flex-col w-fit ml-5 mr-5 md:pl-0 lg:pl-0 xl:pl-0 absolute z-50'>
				<div className='flex flex-row'>
					<h1 className="font-bold text-3xl md:text-5xl">Fucora</h1>
					<p className='flex font-bold text-2xl md:text-2xl text-foreground/40 ml-2 items-center'>[/fuːˈkɔːrə/]</p>
				</div>
				<h2 className="font-semibold text-xl w-[70vw] md:text-2xl lg:text-3xl">
					Derived from Fuciphagus(Indonesian Swiftlet)
					and Phascolarctos(Australian Koala).
					A tribute to a dual heritage, built and developed on Eora land.
				</h2>
				<p className="text-sm md:text-md lg:text-lg">Engineering the invisible. Impact by design.</p>

				<div className='flex justify-items-start pt-5 isolate relative rounded-xl'>
					<Terminal/>
				</div>
			</div>		
		</div>
	);
}
