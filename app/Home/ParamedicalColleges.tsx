
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ExpandMore, LocalHospital } from '@mui/icons-material';
import { paramedicalColleges } from '@/app/data/paramedicalColleges';

const categories = [
    {
        id: 'DMLT',
        title: 'DMLT',
        subtitle: 'Medical Laboratory',
        type: 'COURSE',
        color: '#0F766E',
        colleges: paramedicalColleges.filter(c => c.courseCodes.includes('DMLT')),
    },
    {
        id: 'DMIT',
        title: 'DMIT',
        subtitle: 'Medical Imaging',
        type: 'COURSE',
        color: '#0F766E',
        colleges: paramedicalColleges.filter(c => c.courseCodes.includes('DMIT')),
    },
    {
        id: 'DHI',
        title: 'DHI',
        subtitle: 'Health Inspector',
        type: 'COURSE',
        color: '#0F766E',
        colleges: paramedicalColleges.filter(c => c.courseCodes.includes('DHI')),
    },
    {
        id: 'ALL',
        title: 'All Colleges',
        subtitle: 'All Paramedical Courses',
        type: 'ALL COURSES',
        color: '#0F766E',
        colleges: paramedicalColleges,
    },
];

export default function ParamedicalCollegesSection() {
    const [expandedCard, setExpandedCard] = useState<string | null>(null);
    const [hoveredCollege, setHoveredCollege] = useState<string | null>(null);

    return (
        <section className="w-full bg-[#F5F7FA] px-5 py-16 sm:px-8 md:py-20">

            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADER */}
                <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h2 className="mb-3 text-3xl font-bold text-[#17345B] sm:text-4xl">
                            Top Paramedical Colleges
                        </h2>

                        <p className="text-sm leading-relaxed text-gray-500">
                            Explore top paramedical colleges across Karnataka and India
                            with course-wise admission, entrance and cutoff information.
                        </p>
                    </div>

                    <Link
                        href="/paramedicalcolleges"
                        className="flex w-fit items-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#115E59]"
                    >
                        Explore Colleges
                        <ChevronRight fontSize="small" />
                    </Link>

                </div>

                {/* FOUR COURSE CARDS */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {categories.map((category) => (

                        <div
                            key={category.id}
                            className="overflow-hidden rounded-xl border border-[#E4E9EE] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >

                            {/* CARD HEADER */}
                            <div
                                className="relative overflow-hidden px-5 py-5 text-white"
                                style={{
                                    background: 'linear-gradient(135deg, #0F766E, #159B8D)',
                                }}
                            >

                                <LocalHospital
                                    className="absolute right-4 top-4 opacity-40"
                                    fontSize="small"
                                />

                                <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">
                                    {category.type}
                                </span>

                                <h3 className="mt-3 text-xl font-extrabold">
                                    {category.title}
                                </h3>

                                <p className="mt-1 text-[10px] text-white/80">
                                    {category.subtitle}
                                </p>

                            </div>

                            {/* COLLEGE LIST */}
                            <div
                                className={`overflow-hidden transition-all duration-500 ${
                                    expandedCard === category.id
                                        ? 'max-h-[1000px]'
                                        : 'max-h-[230px]'
                                }`}
                            >

                                <div className="paramedical-list-scroll max-h-[300px] space-y-2 overflow-y-auto p-3">

                                    {category.colleges.length > 0 ? (

                                        category.colleges.map((college, index) => {

                                            const hoverId = `${category.id}-${college.slug}`;

                                            return (
                                                <div
                                                    key={`${college.slug}-${index}`}
                                                    onMouseEnter={() => setHoveredCollege(hoverId)}
                                                    onMouseLeave={() => setHoveredCollege(null)}
                                                    className="flex items-center justify-between gap-2 rounded-md border px-2.5 py-2 transition-all duration-300"
                                                    style={{
                                                        background: hoveredCollege === hoverId
                                                            ? '#E6F5F2'
                                                            : '#FAFBFC',

                                                        borderColor: hoveredCollege === hoverId
                                                            ? '#A7DDD5'
                                                            : '#EEF0F2',
                                                    }}
                                                >

                                                    <span
                                                        title={college.name}
                                                        className="line-clamp-1 flex-1 text-[10px] font-medium text-[#505A68]"
                                                    >
                                                        {college.name}
                                                    </span>

                                                    <Link
                                                        href={`/${college.slug}`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="flex-shrink-0 rounded border border-[#D4EAE5] bg-[#EFF9F6] px-2.5 py-1 text-[10px] font-bold text-[#0F766E] transition-all hover:bg-[#0F766E] hover:text-white"
                                                    >
                                                        View
                                                    </Link>

                                                </div>
                                            );
                                        })

                                    ) : (

                                        <p className="py-8 text-center text-xs text-gray-500">
                                            Course information not yet confirmed.
                                        </p>

                                    )}

                                </div>

                            </div>

                            {/* VIEW MORE FOOTER */}
                            <button
                                type="button"
                                onClick={() =>
                                    setExpandedCard(
                                        expandedCard === category.id
                                            ? null
                                            : category.id
                                    )
                                }
                                className="flex w-full items-center justify-center gap-1 border-t border-[#E8ECEF] bg-[#FAFBFC] py-3 text-[11px] font-bold text-[#0F766E] transition-colors hover:bg-[#E6F5F2]"
                            >

                                {expandedCard === category.id
                                    ? 'View Less'
                                    : `View More (${category.colleges.length})`}

                                <ExpandMore
                                    fontSize="small"
                                    className={`transition-transform duration-300 ${
                                        expandedCard === category.id
                                            ? 'rotate-180'
                                            : ''
                                    }`}
                                />

                            </button>

                        </div>

                    ))}

                </div>

            </div>

            <style jsx>{`
                .paramedical-list-scroll::-webkit-scrollbar {
                    width: 4px;
                }

                .paramedical-list-scroll::-webkit-scrollbar-track {
                    background: #f1f5f4;
                }

                .paramedical-list-scroll::-webkit-scrollbar-thumb {
                    background: #9ccbc3;
                    border-radius: 10px;
                }
            `}</style>

        </section>
    );
}
