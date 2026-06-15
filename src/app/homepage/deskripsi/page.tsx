'use client'
import SocialButton from '@/components/SocialButton';
import Image from 'next/image';
import dynamic from "next/dynamic"
import { useEffect, useState } from 'react';
const MotionSection = dynamic(() => import("@/components/MotionSection"), { ssr: false })

const ROLES = [
    "Software Engineer",
    "Full Stack Developer",
    "Backend Developer",
    "Game Developer",
    "Competitive Programmer"
];

const deskripsi = () => {
    const [displayedText, setDisplayedText] = useState('');
    const [roleIndex, setRoleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = ROLES[roleIndex];
        let timeout: any;

        if (!isDeleting && displayedText === currentRole) {
            timeout = setTimeout(() => setIsDeleting(true), 1500);
        } else if (isDeleting && displayedText === '') {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % ROLES.length);
        } else {
            timeout = setTimeout(() => {
                setDisplayedText(prev =>
                    isDeleting
                        ? prev.slice(0, -1)
                        : currentRole.slice(0, prev.length + 1)
                );
            }, isDeleting ? 60 : 100);
        }

        return () => clearTimeout(timeout);
    }, [displayedText, isDeleting, roleIndex]);

    return (
        <>
            <MotionSection
                initX={40}
                initY={0}
                className="max-[942px]:w-full relative flex justify-between max-[900px]:flex-col max-[900px]:items-center w-[947px] mt-[110px] h-auto z-50">
                <div className="flex justify-center items-center max-md:w-[130px] max-md:h-[130px] w-[250.11px] h-[250.11px]">
                    <Image
                        src="/profilePicture10.jpg"
                        alt="profilePicture10"
                        height={210}
                        width={210}
                        className="rounded-full shadow-[0_0_170px_#00006E] object-cover object-center"
                    />
                </div>

                <div className="max-md:w-full max-md:mt-5 w-[632px] min-[900px]:h-[250.11px] max-[900px]:h-auto min-[900px]:items-center flex">
                    <div className="w-[696.89px] h-[174px] max-md:w-full max-md:flex-col max-md:flex max-md:items-center">
                        <div className="w-[596px] h-[55px] max-md:h-auto flex items-center max-md:w-full max-[900px]:justify-center">
                            <h1 className="text-putih font-extrabold text-[64px] max-[350px]:text-[10px] max-md:text-[30px]">
                                Dimar Ilham Tamara
                            </h1>
                        </div>

                        <div className="w-full h-auto mt-2 max-md:mt-1 flex items-center max-[900px]:justify-center max-md:mb-2">
                            <h2 className="text-[22px] max-md:text-[15px] font-mono flex items-center">
                                <span className="text-putih mr-2">I am a</span>
                                <span className="text-tulisanBiru font-semibold">
                                    {displayedText}
                                </span>
                                <span className="animate-pulse text-tulisanBiru ml-1">|</span>
                            </h2>
                        </div>

                        <div className="w-[306px] h-[25px] max-md:h-[18px] md:mt-[8px] flex items-center max-[900px]:w-full max-[900px]:justify-center">
                            <h1 className="text-putih font-semibold text-[24px] max-md:text-[18px]">
                                &gt; dimartamara1@gmail
                            </h1>
                        </div>
                        <div className="w-[632px] h-[62px] max-md:h-[auto] max-md:mt-3 md:mt-[20px] flex items-center max-md:max-w-[320px] max-md:w-full">
                            <h1 className="text-tulisanBiru font-medium text-justify text-[20px] max-md:text-[15px] leading-tight max-[900px]:text-justify">
                                I&apos;m a student at University of Indonesia majoring in Computer Engineering. I have a huge passion in the field of technology, especially in software.
                            </h1>
                        </div>
                        <div className="w-full mt-[10px] md:mt-[20px] flex items-center max-[900px]:justify-center">
                            <a
                                href="/CV_Dimar_Ilham_Tamara.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-tulisanBiru/10 hover:bg-tulisanBiru/12 md2:drop-shadow-[0_0_100px_#00006E] backdrop-blur-xs rounded-[20px] py-3 px-4 inline-block text-center transition-transform duration-300 hover:scale-105 text-putih"
                            >
                                View My CV
                            </a>
                        </div>
                    </div>
                </div>
            </MotionSection>

            <MotionSection
                initX={-40}
                initY={0}
                className="relative flex max-md:mt-[75px] mt-[85px] w-[845px] h-[214px] max-[900px]:max-w-[650px] max-md:w-[330px] max-[900px]:w-full">
                <div className="max-[900px]:hidden w-[267px] h-[214px]">
                    <div className="h-[47px] flex items-center">
                        <h1 className="text-[55px] font-semibold text-putih">
                            Socials
                        </h1>
                    </div>
                    <div className="mt-[30px] h-[132px] flex items-center">
                        <h1 className="text-[24px] font-semibold text-tulisanBiru">
                            Connect with me, explore my projects, and see my coding journey.
                        </h1>
                    </div>
                </div>
                <div className="absolute right-0 grid grid-rows-2 gap-[44px] w-[548px] h-[214px] max-md:h-[160px] max-[900px]:w-full max-md:gap-[20px]">
                    <div className="grid grid-cols-2 gap-[44px] max-md:gap-[20px]">
                        <div className="relative">
                            <SocialButton
                                namaFoto={'https://res.cloudinary.com/dpdyf6ofg/image/upload/v1754900825/githubb_v1o4lx.png'}
                                text="GitHub"
                                tujuan="https://github.com/Dimar-I-T">
                            </SocialButton>
                        </div>
                        <div className="relative">
                            <SocialButton
                                namaFoto="https://res.cloudinary.com/dpdyf6ofg/image/upload/v1754900983/linkedin_pe7zlj.png"
                                text="LinkedIn"
                                tujuan="https://linkedin.com/in/dimar-ilham-tamara-b145b7315">
                            </SocialButton>
                        </div>
                    </div>
                    <div className=" grid grid-cols-2 gap-[44px] max-md:gap-[20px]">
                        <div className="relative">
                            <SocialButton
                                namaFoto="https://res.cloudinary.com/dpdyf6ofg/image/upload/v1754883737/leetcode_d4mh1r.png"
                                text="LeetCode"
                                tujuan="https://leetcode.com/u/noobCoderHehe/">
                            </SocialButton>
                        </div>
                        <div className="relative">
                            <SocialButton
                                namaFoto="https://res.cloudinary.com/dpdyf6ofg/image/upload/v1754899169/3146788_youtube_logo_icon_s6rzcv.png"
                                text="YouTube"
                                tujuan="https://www.youtube.com/@dimartamara1">
                            </SocialButton>
                        </div>
                    </div>
                </div>
            </MotionSection>
        </>
    )
}

export default deskripsi;