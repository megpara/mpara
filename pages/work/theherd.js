import Layout from "../../components/Layout";
import Image from "next/image";

const credits = [
    {
        title: "Commission",
        name: "Chapman University"
    },
    {
        title: "Duration",
        name: "9 minutes 54 seconds"
    },
    {
        title: "Choreographer",
        name: "Megan Paradowski"
    },
    {
        title: "Original Score",
        name: "Greg Miles Lewis"
    },
    {
        title: "Additional Music Production",
        name: "Miles Knight"
    },
    {
        title: "Cast",
        name: "Students of Chapman University"
    },
]

const images = [
]

export default function TheHerd() {
    return (
        <Layout>
            <div className="text-white block md:flex justify-between pt-[24vh] px-4 md:px-8  md:gap-8">
                    <div className="basis-1/3 md:basis-1/2 pb-4 pr-12 md:pb-0 tracking-widest">
                        <div className="font-display text-4xl">The Herd</div>
                        <div className="text-[#bab5b1] text-sm italic pt-8">Created on the students of Chapman University, The Herd explores how conformity has affected our connection to nature, freedom, the ethereal, and the primal.</div>
                    </div>
                    <div className="basis-2/3 md:basis-1/2 text-[#bab5b1] text-sm italic flex flex-col divide-y-[1px] divide-[#bab5b1]">
                    {credits.map((credit, index) => (
                        <div className={"flex justify-between items-center pb-2" + (index !== 0 ? " pt-2" : "")}>
                            <div className="basis-1/2">
                                {credit.title}
                            </div>
                            {credit.ref ? (
                                <div className="flex flex-col basis-2/6">
                                <a className="underline" href={credit.ref} target="_blank">{credit.name}</a>
                                {credit.ref2 && <a className="underline" href={credit.ref2} target="_blank">{credit.name2}</a>}
                                </div>
                            ) : (
                                <div className="basis-2/6">
                                    {credit.name}
                                </div>
                            )}
                            
                        </div>
                    ))}
                    <div className="w-full pt-[70%] relative">
                        <iframe src="https://player.vimeo.com/video/1253423051?autoplay=1&title=0&byline=0&portrait=0" className="w-full absolute h-full top-0 left-0" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen />
                    </div>
                    </div>
                </div>
                <div className="text-white w-full columns-1 md:columns-3 gap-2 md:gap-4 py-8 px-4 md:px-8 pb-[15vh] relative">
                    {/* {images.map((photo, index) => (
                        <div className="w-full flex flex-col items-center justify-center">
                        <Image src={photo} alt="Photo of Simulacra" width={500} height={300} className="pb-2 md:pb-4" />
                        </div>
                    ))} */}
                </div>
        </Layout>
    )
}
