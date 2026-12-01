import React from "react";
import Image from "next/image";
import AchievementsCarousel from "@/components/AchievementsCarousel";

const experience = [
    { company: "Juxta Technologies", team: "Hospital logistics", logo: "juxta" },
    { company: "Northwestern University", team: "Computer science teaching", logo: "northwestern" },
    { company: "Amazon", team: "Customer support infrastructure", logo: "amazon" },
    { company: "Databricks", team: "Developer tooling", logo: "databricks" },
    { company: "DRW Holdings", team: "Core C++ · Incoming", logo: "drw" },
];

const AboutPage = () => {
    return (
        <div className="about-page-container max-w-4xl mx-auto p-6 fade-in">
            <section className="introduction mb-8">
                <h1 className="text-4xl font-bold mb-4">About Me</h1>
                <p className="text-lg leading-relaxed">
                    Hi, I’m Ryan, a CS and Math student at
                    Northwestern University. I have a deep passion for solving
                    complex problems through technology, with a focus on
                    full-stack development and machine learning.
                </p>
            </section>

            <section className="academic-background mb-8">
                <h2 className="text-3xl font-semibold mb-3">
                    Academic Background
                </h2>
                <p className="text-lg leading-relaxed pb-12">
                    I’m pursuing a Bachelor’s degree in Computer Science and
                    Mathematics at Northwestern University (2023-2026). Here are some
                    of my achievements.
                </p>
                <AchievementsCarousel />
            </section>

            <section className="professional-journey mb-8" aria-labelledby="experience-heading">
                <h2 id="experience-heading" className="text-3xl font-semibold mb-4">
                    Experience
                </h2>
                <div
                    className="overflow-x-auto pb-3 pt-1 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2"
                    tabIndex={0}
                    role="region"
                    aria-label="Experience timeline, earliest to latest"
                >
                    <ol role="list" className="grid min-w-[46rem] grid-cols-5 border-t border-current pt-4">
                        {experience.map(({ company, team, logo }) => (
                            <li
                                key={company}
                                className="relative pr-3 before:absolute before:-top-5 before:left-0 before:h-2 before:w-2 before:rounded-full before:bg-current"
                            >
                                <div className="mb-2 flex h-11 w-16 items-center justify-center rounded-md border border-neutral-200 bg-white">
                                    <Image
                                        src={`/experience/${logo}.png`}
                                        alt=""
                                        width={56}
                                        height={32}
                                        className="h-8 w-14 object-contain"
                                    />
                                </div>
                                <p className="text-sm font-semibold text-neutral-900 [@media(prefers-color-scheme:dark)]:text-neutral-100">
                                    {company}
                                </p>
                                <p className="mt-1 text-sm text-neutral-600 [@media(prefers-color-scheme:dark)]:text-neutral-400">
                                    {team}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="skills-expertise mb-8">
                <h2 className="text-3xl font-semibold mb-3">
                    Skills and Expertise
                </h2>
                <p className="text-lg leading-relaxed">
                    My technical expertise includes programming in Python,
                    JavaScript, C++, and TypeScript, as well as working with
                    frameworks and tools like React, TensorFlow, Docker, and
                    TailwindCSS. I excel in building efficient systems,
                    optimizing workflows, and crafting scalable solutions.
                </p>
            </section>

            <section className="personal-interests mb-8">
                <h2 className="text-3xl font-semibold mb-3">
                    Personal Interests
                </h2>
                <p className="text-lg leading-relaxed">
                    Outside of work, I’m a badminton player and competitive programmer.
                </p>
            </section>
        </div>
    );
};

export default AboutPage;
