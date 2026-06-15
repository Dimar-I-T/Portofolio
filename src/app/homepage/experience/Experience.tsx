'use client'
import dynamic from "next/dynamic"
const MotionSection = dynamic(() => import("@/components/MotionSection"), { ssr: false })
import NextImage from 'next/image';
import { ExperienceChild, ExperienceParent, Project } from "@/utils/types";
import TimelineWrapper from "@/components/TimelineWrapper";
import { optimizeUrl } from "@/utils/cloudinary";
import { useState } from "react";
import { cleanDate, mergeWords } from "@/utils/functions";

type ExperiencesProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    experiences: ExperienceParent[],
};

const Experience = ({ experiences }: ExperiencesProps) => {
    const ExpandableDescription = ({ text }: { text: string }) => {
        const [isExpanded, setIsExpanded] = useState(false);

        return (
            <div className="flex flex-col w-full items-end">
                <p className={`text-justify max-md:text-left w-full text-base md:text-[18px] text-putih leading-relaxed transition-all duration-300 ${!isExpanded ? 'max-md:line-clamp-6 line-clamp-3' : ''}`}>
                    {text}
                </p>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-[14px] md:text-[16px] text-tulisanBiru font-semibold transition-colors duration-200 focus:outline-none"
                >
                    {isExpanded ? 'Show less' : 'Read more'}
                </button>
            </div>
        );
    };

    return (
        <div className="relative max-[900px]:mt-[50px] px-[100px] max-md:px-0 flex flex-col w-full h-auto mt-[109px] gap-10 justify-center max-md:gap-2 max-[900px]:w-full">
            <div
                className="flex justify-center items-center w-full h-[55px]">
                <h1 className="text-[55px] max-[900px]:text-[35px] text-putih font-semibold">
                    My Experience
                </h1>
            </div>

            <div className="mt-5 p-0">
                <TimelineWrapper gap={10} className="pr-10 max-md:pr-5">
                    {experiences.map((isi, index) => (
                        <MotionSection
                            key={index}
                            initX={-40}
                            initY={0}
                            durationAnim={0.5}
                            className={`bg-tulisanBiru/10 backdrop-blur-xs rounded-[20px] w-full h-auto flex flex-row max-md:flex-col max-md:gap-3 pl-2 pr-2 py-6`}>
                            <div className="w-1/5 max-md:w-full relative flex justify-center items-start mt-3">
                                <NextImage
                                    blurDataURL={optimizeUrl(isi.icon_url)}
                                    placeholder='blur'
                                    src={optimizeUrl(isi.icon_url)}
                                    alt={`exp`}
                                    width={512}
                                    height={512}
                                    className="object-cover size-[140px] max-md:size-[100px] rounded-2xl"
                                />
                            </div>
                            <TimelineWrapper gap={5} className='w-4/5 max-md:w-full pl-5 max-md:pl-1 max-md:pr-5'>
                                {isi.experiences.map((child: ExperienceChild, index1) => (
                                    <div
                                        key={index1}
                                        className={`flex flex-col gap-1 ${isi.experiences.length > 1 ? "md:pr-3" : ""}`}
                                    >
                                        <div className="md:hidden rounded-xl py-1 pl-2">
                                            <h1 className="text-[12px] text-right max-md:mr-0 max-[900px]:text-[10px] text-putih">
                                                {cleanDate(child.start_date as unknown as Date)} - {child.end_date !== null ? cleanDate(child.end_date as unknown as Date) : 'Present'}
                                            </h1>
                                        </div>
                                        <h1 className="text-[30px] text-right max-[900px]:text-[25px] text-putih font-semibold">
                                            {child.role_name}
                                        </h1>
                                        <div className="flex flex-row justify-end items-center gap-5">
                                            <div className="max-md:hidden border-[2px] border-tulisanBiru pr-2 rounded-xl py-1 pl-2">
                                                <h1 className="text-[12px] text-right max-md:mr-0 max-[900px]:text-[10px] text-putih">
                                                    {cleanDate(child.start_date as unknown as Date)} - {child.end_date !== null ? cleanDate(child.end_date as unknown as Date) : 'Present'}
                                                </h1>
                                            </div>
                                            <h1 className="text-[20px] text-right max-[900px]:text-[16px] text-putih font-semibold">
                                                {child.organization_name}
                                            </h1>
                                        </div>
                                        <div className="pl-3 pt-3 max-md:bg-black/40 max-md:pr-3 max-md:pb-3 max-md:mr-0 max-md:pt-2 rounded-lg mt-2">
                                            <ExpandableDescription text={child.description} />
                                        </div>
                                        <div className="max-md:bg-black/40 rounded-2xl mt-2 flex flex-col p-3 max-md:py-2 max-md:px-3 gap-2">
                                            <h1 className="text-[15px] text-left max-[900px]:text-[12px] text-putih font-semibold">
                                                Projects
                                            </h1>

                                            <div className="flex flex-wrap gap-3">
                                                {child.project_name.map((project, index2) => (
                                                    <button
                                                        key={index2}
                                                        className="inline-flex items-center px-5 py-2 max-md:px-3 max-md:py-1 rounded-2xl bg-tulisanBiru/20 hover:bg-tulisanBiru/40 text-putih text-[15px] max-md:text-[12px] md:text-base font-medium transition-all hover:scale-103 backdrop-blur-sm w-fit cursor-pointer"
                                                        onClick={(e) => {
                                                            (e.currentTarget as HTMLButtonElement).blur();
                                                            setTimeout(() => {
                                                                const el = document.getElementById(mergeWords(project));
                                                                if (el) {
                                                                    const top = el.getBoundingClientRect().top + window.scrollY;
                                                                    window.scrollTo({ top, behavior: 'smooth' });
                                                                }
                                                            }, 0);
                                                        }}
                                                        rel="noopener noreferrer"
                                                    >
                                                        <span className="text-[15px] max-md:text-[12px]">
                                                            {project}
                                                        </span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </TimelineWrapper>
                        </MotionSection>
                    ))}
                </TimelineWrapper>
            </div >
        </div >
    )
}

export default Experience