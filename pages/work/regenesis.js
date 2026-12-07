import Layout from "../../components/Layout";
import Image from "next/image";

const credits = [
    {
        title: "Performances",
        name: "REDCAT's New Original Works Festival, Los Angeles 2026 and Media Art Xploration's MAXmachina at BRIC, Brooklyn 2026"
    },
    {
        title: "Duration",
        name: "25 minutes"
    },
    {
        title: "Choreographer and Performance Director",
        name: "Megan Paradowski"
    },
    {
        title: "Director and Composer",
        name: "SUUVI"
    },
    {
        title: "Los Angeles Cast",
        name: "Isabella Caso, Maddie Lacambra, Chloe Rauch, Hope Spears, Jacquelyn Tepper"
    },
    {
        title: "New York Cast",
        name: "Sydney Chow, Jessy Crist, Maddy Joss, Skye Kita, Jacquelyn Tepper"
    },
    {
        title: "Costume Design",
        name: "Chloe O'hayon-Crosby"
    },
    {
        title: "Lighting and Projection",
        name: "Matt Brown"
    },
    {
        title: "Photography",
        name: "Angel Origgi"
    }
]

const images = [
    "/work/regenesis/regenesis11_smaller.jpg",
    "/work/regenesis/regenesis7_smaller.jpg",
    "/work/regenesis/regenesis4_smaller.jpg",
    "/work/regenesis/regenesis8_smaller.jpg",
    "/work/regenesis/regenesis2_smaller.jpg",
    "/work/regenesis/regenesis12_smaller.jpg",    
    "/work/regenesis/regenesis9_smaller.jpg",
    "/work/regenesis/regenesis3_smaller.jpg",
]

export default function Regenesis() {
    return (
        <Layout>
            <div className="text-white block md:flex justify-between pt-[24vh] px-4 md:px-8  md:gap-8">
                    <div className="basis-1/3 md:basis-1/2 pb-4 pr-12 md:pb-0 tracking-widest">
                        <div className="font-display text-4xl">REGENESIS</div>
                        <div className="text-[#bab5b1] text-sm italic pt-8">Created in residency at REDCAT for New Original Works Festival 2026, REGENESIS explores cycles of life, death, and transformation.</div>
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
                    </div>
                </div>
                <div className="text-white w-full columns-1 md:columns-3 gap-2 md:gap-4 py-8 px-4 md:px-8 pb-[15vh] relative">
                    {images.map((photo, index) => (
                        <div className="w-full flex flex-col items-center justify-center">
                        <Image src={photo} alt="Photo of Regenesis" width={500} height={300} className="pb-2 md:pb-4" />
                        </div>
                    ))}
                </div>
        </Layout>
    )
}
