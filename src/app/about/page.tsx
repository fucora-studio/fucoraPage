export default function About() {
    return (
        <div className="w-screen min-h-screen flex justify-center px-5 pt-28 pb-10">
            <div className="w-full max-w-2xl">
                <div
                style={{ borderRadius: '10px' }}
                className="flex flex-col bg-fucoraCards p-5 md:p-8 lg:p-10">
                    <div className="flex flex-row justify-center">
                        <h2 className="font-bold text-lg md:text-xl lg:text-2xl">Who We Are</h2>
                    </div>
                    <p className="mt-3 text-sm md:text-base lg:text-lg">
                        Fucora is initiated at 6th of April 2026 by a group of UNSW students, 
                        the idea is to create a tools that could help everyone activities. <br/><br/>
                        Other than that, we encourage everyone to join and help us with developing
                        our projects as our projects are open-source and the code could be accessed
                        from our GitHub.  
                    </p>
                    <div className="mt-5 flex flex-row justify-center">
                        <h2 className="font-bold text-lg md:text-xl lg:text-2xl">Our Mission</h2>
                    </div>
                    <p className="mt-3 text-sm md:text-base lg:text-lg">
                        Our mission is to offers a solution to others by utilising our projects,
                        such as tally to track pre-exam marks for UNSW student,
                        ticker to track investment portfolio and much more.<br/><br/>
                        Provide a place where future computer science students to
                        gain experience they need as it's getting harder and harder to
                        land an internship in the past year due to high layoffs rate.
                    </p>
                </div>
            </div>
        </div>
    );
}
