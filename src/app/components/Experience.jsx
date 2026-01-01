"use client";
import React, { useTransition, useState } from "react";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Testing",
    id: "testing",
    content: (
      <ul className="list-disc pl-2 mr-4 leading-10">
        <li>Manual Testing, Test Case Design, Test Execution </li>
        <li>Web & Mobile App Testing (Android / iOS)</li>
        <li>Regression, Smoke, Functional & Non-Functional Testing</li>
        <li>Bug Reporting & Tracking (Jira, Confluence)</li>
        <li>UAT Support & Documentation</li>
        
      </ul>
    ),
  },
  {
    title: "Automation",
    id: "automation",
    content: (
      <ul className="list-disc pl-2 mr-4 leading-8">
        <li>Automation Basics (Selenium / Playwright)</li>
        <li>API Testing (Postman)</li>
        <li>Basic Programming (JavaScript / C / Java)</li>
        <li>Frontend Development (React / Next.js)</li>
        <li>Backend Development (Node.js / Express)</li>
        <li>Database Fundamentals (MySQL / PostgreSQL)</li>
        <li>Version Control (Git / GitHub)</li>
      </ul>
    ),
  },
  {
    title: "SoftSkills",
    id: "softskills",
    content: (
      <ul className="list-disc pl-2 leading-10">
        <li>Attention to Detail</li>
        <li>Team Work</li>
        <li>Analytical Thinking</li>
        <li>Effective Communication</li>
        <li>Adaptability</li>
        <li>Time Management</li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("testing");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
         <h2 className="text-4xl font-bold text-white mb-4">Experience</h2>
          <p className="text-base lg:text-xl text-justify">
            I’m a passionate QA Engineer who believes quality isn’t just about finding bugs,
            It’s about protecting user trust. I work across manual and automation testing, 
            blending structured test design with creative problem-solving to build products 
            that truly work for users, not just on paper. I enjoy breaking systems with curiosity 
            and rebuilding them with logic.<br/><br/>
            
            As an ISTQB-certified tester, I practice testing with intent, clarity, 
            and industry-aligned principles. 
            My goal is simple: to make software feel effortless, dependable, 
            and frustration-free — one test case, one automation flow, 
            one quality decision at a time.
            I am a quick learner and I am always
            looking to expand my knowledge and skill set. I am a team player and
            I am excited to work with others to provide amazing applications.
          </p> 
        </div>
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-white mb-4">Skills</h2>
          
          <div className="flex flex-row justify-start mt-8 gap-x-8 border-b border-gray-700 pb-2 text-xl">
            <TabButton
              selectTab={() => handleTabChange("testing")}
              active={tab === "testing"}
            >
              {" "}
              QA & Testing{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("automation")}
              active={tab === "automation"}
            >
              {" "}
              Automation & Technical{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("softskills")}
              active={tab === "softskills"}
            >
              {" "}
              Soft Skills{" "}
            </TabButton>
          </div>
          <div className="mt-8 text-base lg:text-lg list-inside leading-10">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
