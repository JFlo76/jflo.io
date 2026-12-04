import Image from 'next/image';
import { motion, MotionValue, useTransform } from 'motion/react';
import { robotoCondensed } from '../fonts';
import { projectHref } from '../projectSlugs';
import { useEffect, useState } from 'react';

interface FeaturedProjectsProps {
    workScroll: MotionValue<number>;
    handleModalOpen: (item: string, event: React.MouseEvent<HTMLElement>) => void;
}

const FeaturedProjects = ({ workScroll, handleModalOpen }: FeaturedProjectsProps) => {
    const [xEnd, setXEnd] = useState(-60);

    useEffect(() => {
        const handleResize = () => {
            setXEnd(window.innerWidth <= 768 ? 0 : -60);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className='pt-10'>
            <motion.h2
                className={`${robotoCondensed.className} uppercase text-center lg:text-right text-[10vw] lg:text-[4vw] md:text-[5vw] mb-10`}
                style={{
                    x: useTransform(workScroll, [0, 0.25], [100, xEnd]),
                }}
            >Featured projects</motion.h2>
            {/* Indeed */}
            <div className='flex flex-col lg:flex-row items-end lg:items-center justify-end mb-20'>
                <motion.div className='flex flex-col items-end me-4 lg:me-8'
                    style={{
                        opacity: useTransform(workScroll, [0.15, 0.30], [0, 1]),
                        x: useTransform(workScroll, [0.15, 0.30], [60, 0]),
                    }}>
                    <h3 className={`${robotoCondensed.className} uppercase leading-[6vw] lg:leading-[3vw] text-[8vw] lg:text-[3vw]`}>Indeed</h3>
                    <p>UX Developer</p>
                </motion.div>

                <motion.a href={projectHref('Indeed')} onClick={(event) => handleModalOpen('Indeed', event)}
                    className={`rounded-lg overflow-hidden block relative group mb-4`}
                    style={{
                        x: useTransform(workScroll, [0, 0.30], [900, 60]),
                    }}>
                    <Image
                        src='/images/indeed/interview-scheduling-modal.webp'
                        alt='Indeed.com interface with the interview scheduling modal open'
                        className="transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale aspect-video object-cover lg:w-[60vw] h-full"
                        sizes="(max-width: 768px) 100vw, 60vw"
                        width={1200}
                        height={800}
                    />
                    <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <h3 className={`${robotoCondensed.className} text-white text-4xl uppercase text-[--primary-blue-200]`}>View case study</h3>
                    </div>
                </motion.a>
            </div>
            {/* Property & Finance Manager */}
            <div className='flex flex-col-reverse lg:flex-row items-start lg:items-center justify-start mb-20'>
                <motion.a href={projectHref('Property Finance Manager')} onClick={(event) => handleModalOpen('Property Finance Manager', event)}
                    className={`rounded-lg overflow-hidden block relative group mb-4`}
                    style={{
                        x: useTransform(workScroll, [0.25, 0.45], [-900, -60]),
                    }}>
                    <Image
                        src='/images/property-finance/pfm-expenses@2x.webp'
                        alt='Expense list with AI-assigned categories for personal and rental transactions'
                        className="transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale aspect-video object-cover lg:w-[60vw] h-full"
                        sizes="(max-width: 768px) 100vw, 60vw"
                        width={1480}
                        height={812}
                    />
                    <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <h3 className={`${robotoCondensed.className} text-white text-4xl uppercase text-[--primary-blue-200]`}>View case study</h3>
                    </div>
                </motion.a>
                <motion.div className='flex flex-col items-start ms-4 lg:ms-8'
                    style={{
                        opacity: useTransform(workScroll, [0.35, 0.45], [0, 1]),
                        x: useTransform(workScroll, [0.35, 0.45], [-60, 0]),
                    }}>
                    <h3 className={`${robotoCondensed.className} uppercase leading-[8vw] lg:leading-[3vw] text-[8vw] lg:text-[3vw]`}>Property &amp;<br />Finance Manager</h3>
                    <p>Designer &amp; Developer</p>
                </motion.div>
            </div>
            {/* Hitachi Studio */}
            <div className='flex flex-col lg:flex-row items-end lg:items-center justify-end mb-20'>
                <motion.div className='flex flex-col items-end me-4 lg:me-8'
                    style={{
                        opacity: useTransform(workScroll, [0.55, 0.65], [0, 1]),
                        x: useTransform(workScroll, [0.55, 0.65], [60, 0]),
                    }}>
                    <h3 className={`${robotoCondensed.className} uppercase leading-[6vw] lg:leading-[3vw] text-[8vw] lg:text-[3vw]`}>Hitachi Studio</h3>
                    <p>UI/UX Designer</p>
                </motion.div>
                <motion.a href={projectHref('HitachiStudio')} onClick={(event) => handleModalOpen('HitachiStudio', event)}
                    className={`rounded-lg overflow-hidden block relative group mb-4`}
                    style={{
                        x: useTransform(workScroll, [0.45, 0.65], [900, 60]),
                    }}>
                    <Image
                        src='/images/hitachi/LumadaStudio-RegionMapActive.webp'
                        alt='Hitachi Studio interface with the region map active'
                        className="transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale aspect-video object-cover lg:w-[60vw] h-full"
                        sizes="(max-width: 768px) 100vw, 60vw"
                        width={1200}
                        height={800}
                    />
                    <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <h3 className={`${robotoCondensed.className} text-white text-4xl uppercase text-[--primary-blue-200]`}>View case study</h3>
                    </div>
                </motion.a>
            </div>
            {/* Hitachi Solutions Manager */}
            <div className='flex flex-col-reverse lg:flex-row items-start lg:items-center justify-start mb-20'>
                <motion.a href={projectHref('HitachiSolutionsManager')} onClick={(event) => handleModalOpen('HitachiSolutionsManager', event)}
                    className={`rounded-lg overflow-hidden block relative group mb-4`}
                    style={{
                        x: useTransform(workScroll, [0.65, 0.85], [-900, -60]),
                    }}>
                    <Image
                        src='/images/hitachi/solutions-manager-new-templates-card.webp'
                        alt='Hitachi Solutions Manager interface with the new templates card'
                        className="transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale aspect-video object-cover lg:w-[60vw] h-full"
                        sizes="(max-width: 768px) 100vw, 60vw"
                        width={1200}
                        height={800}
                    />
                    <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <h3 className={`${robotoCondensed.className} text-white text-4xl uppercase text-[--primary-blue-200]`}>View case study</h3>
                    </div>
                </motion.a>
                <motion.div className='flex flex-col items-start ms-4 lg:ms-8'
                    style={{
                        opacity: useTransform(workScroll, [0.75, 0.85], [0, 1]),
                        x: useTransform(workScroll, [0.75, 0.85], [-60, 0]),
                    }}>
                    <h3 className={`${robotoCondensed.className} uppercase leading-[8vw] lg:leading-[3vw] text-[8vw] lg:text-[3vw]`}>Hitachi<br />Solutions Manager</h3>
                    <p>UI/UX Designer</p>
                </motion.div>
            </div>

        </div>
    );

}; export default FeaturedProjects;