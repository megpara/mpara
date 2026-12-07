import { use, useState } from "react";
import Layout from "../components/Layout";
import Teaser from "../components/Teaser";
import { useRouter } from "next/router";
import Head from "next/head";
import Image from "next/image";

const works = [
    {
        media: "/work/regenesis/regenesis11_smaller.jpg",
        title: "REGENESIS | NOW Festival REDCAT and Media Art Xploration's MAXmachina",
        subtitle: "Choreography",
        type: "image",
        url: "/work/regenesis",
    },
    {
        media: "/work/ritual/group.jpg",
        title: "Ritual",
        subtitle: "A film by EMPARA & SUUVI",
        type: "image",
        url: "/work/ritual",
    },
    {
        media: "/work/siretok/running.png",
        title: "Sir Etok x Hatis Noit",
        subtitle: "A film by EMPARA",
        type: "image",
        url: "/work/siretok",
    },
        {
        media: "/work/babst.jpg",
        title: "Babst Gallery",
        subtitle: "In collaboration with flautist Daniela Mars",
        type: "image",
        url: "/work/babst",
    },
    {
        media: "/work/simulacra/simulacra1.jpg",
        title: "L.A. Dance Project's LAUNCH:LA 2025 | Simulacra",
        subtitle: "Concept, choreography, and direction",
        type: "image",
        url: "/work/simulacra",
    },
    {
        media: "/work/soho/6.JPG",
        title: "Soho House",
        subtitle: "Choreography",
        type: "image",
        url: "/work/sohohouse",
    },
    {
        media: "/work/bozomag/bozo.gif",
        title: "Contemporary Art Review LA X BOZOMAG",
        subtitle: "Empara guest performance",
        type: "image",
        url: "/work/bozomag"
    },
    {
        media: "/work/theherd/theherdcover.png",
        title: "The Herd",
        subtitle: "Choreography",
        type: "image",
        url: "/work/theherd",
    },
    {
        media: "/work/bloodlust/1.jpg",
        title: "Bloodlust Wine Bar | The Aster LA",
        subtitle: "Choreography",
        type: "image",
        url: "/work/bloodlust",
    },
    {
        media: "/work/welldone/Empara_IWR-8.jpg",
        title: '"Well Done" the Show',
        subtitle: "Concept, choreography, and direction",
        type: "image",
        url: "/work/welldone",
    },
    {
        media: "/work/cloudLift.png",
        title: "Sun Lover",
        subtitle: "In collaboration with Sculptor Leah Piepgras",
        type: "image",
        url: "/work/oracleegg"
    },
    {
        media: "/TravisDCWLaurel.png",
        title: '"Well Done" the Film',
        subtitle: "Concept, choreography, and direction",
        type: "image",
        url: "/work/welldonefilm",
    },
    {
        media: "/work/ssor/2.png",
        title: "She Sprang Out Red",
        subtitle: "In collaboration with Ana Reyes",
        type: "image",
        url: "/work/ssor"
    },
    {
        media: "/work/clozee.gif",
        title: "CloZee",
        subtitle: "Movement direction",
        type: "image",
        url: "/work/clozee",
    },
];

export default function Work() {
    const router = useRouter();
    const mockClick = () => {
    };

    return(
        <Layout>
            <Head>
                <title>Work</title>
                <meta
                name="description"
                content="Past works | View the archive"
                />
            </Head>
            <div className="text-white w-full columns-1 md:columns-3 lg:columns-4 gap-2 md:gap-4 p-8 pt-[15vh] relative">
                {works.map((work) => (
                    <div className="mb-8 md:mb-16 group relative cursor-pointer break-inside-avoid-column w-full relative" onClick={work.url ? () => router.push(work.url) : mockClick}>
                        {(work.type) == "image" && <Image src={work.media} alt="Project image" className="opacity-80 group-hover:opacity-100 duration-300" width={500} height={300} priority/>}
                        {(work.type) == "video" && <video loop autoPlay muted playsInline src={work.media} className="opacity-80 group-hover:opacity-100 duration-300"/>}
                        <div className="text-[#bab5b1] group-hover:text-white duration-300 pt-6">
                            <div className="uppercase text-sm tracking-widest pb-1">{work.title}</div>
                            <div className="text-xs">{work.subtitle}</div>
                        </div>
                    </div>
                ))}
            </div>
        </Layout>
    )
}