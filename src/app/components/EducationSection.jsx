// "use client";
// import React from "react";

// const EDUCATION = [
//   {
//     year: "2025 – Present",
//     title: "BSc (Hons) in Information Technology",
//     place: "Your University Name",
//     description:
//       "Studying core IT modules with a focus on Software Engineering, QA, and Full-Stack Development.",
//   },
//   {
//     year: "2022 – 2023",
//     title: "Diploma in Information Technology",
//     place: "Institute / Academy Name",
//     description:
//       "Learned programming fundamentals, web development, database basics, and software testing.",
//   },
//   {
//     year: "2020 – 2021",
//     title: "Advanced Level – Commerce Stream",
//     place: "Your School Name",
//     description:
//       "Specialized in Accounting, Business Studies, and Economics with strong analytical skills.",
//   },
// ];

// const EducationSection = () => {
//   return (
//     <section id="education" className="text-white">
//       <div className="py-12 px-4 md:px-16">
//     <h2 className="text-center text-6xl font-bold text-white mt-4 mb-8 md:mb-12">Education</h2>

//         <div className="grid md:grid-cols-2 gap-10">
//           {/* Timeline left column (years) */}
//           <div className="flex flex-col items-start space-y-10 border-r border-gray-500 pr-6">
//             {EDUCATION.map((item, index) => (
//               <div key={index} className="text-3xl font-light">
//                 {item.year}
//               </div>
//             ))}
//           </div>

//           {/* Right content */}
//           <div className="flex flex-col space-y-10 pl-6">
//             {EDUCATION.map((item, index) => (
//               <div key={index} className="group">
//                 <h3 className="text-xl font-semibold group-hover:text-pink-400 transition-all">
//                   {item.title}
//                 </h3>
//                 <p className="text-sm text-gray-300 mb-2">{item.place}</p>
//                 <p className="text-gray-400 leading-relaxed">{item.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default EducationSection;

// import React from 'react';

// const EducationTimeline = () => {
//   const educationData = [
//     {
//       year: '2022 - Present',
//       title: 'BSc Hons in Information Technology & Management',
//       institution: 'University of Moratuwa',
//       details: []
//     },
//     {
//       year: '2020',
//       title: 'G.C.E. Advance Level',
//       institution: 'R/Sivali Central College, Ratnapura',
//       details: [
//         'Stream: Commerce',
//         'Z Score: 1.8755'
//       ]
//     },
//     {
//       year: '2017',
//       title: 'G.C.E. Ordinary Level',
//       institution: 'R/Gamini Central College, Kalawana',
//       details: [
//         '9 A\'s including ICT, Commerce & Music'
//       ]
//     }
//   ];

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-8">
//       <h2 className="text-3xl font-bold text-gray-800 mb-8">Education</h2>
      
//       <div className="relative">
//         {/* Vertical timeline line */}
//         <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-300 hidden md:block"></div>
        
//         {educationData.map((item, index) => (
//           <div key={index} className="mb-10 md:flex items-start relative">
//             {/* Year - Left side */}
//             <div className="md:w-1/2 md:pr-10 md:text-right mb-4 md:mb-0">
//               <div className="inline-block bg-blue-50 px-4 py-2 rounded-lg border border-blue-100">
//                 <span className="font-semibold text-blue-700">{item.year}</span>
//               </div>
//             </div>
            
//             {/* Middle line with dot - visible on larger screens */}
//             <div className="hidden md:flex justify-center items-center absolute left-1/2 transform -translate-x-1/2 w-6 h-6">
//               <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-md"></div>
//             </div>
            
//             {/* Middle line with dot - visible on mobile */}
//             <div className="md:hidden flex justify-center mb-4">
//               <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-md"></div>
//             </div>
            
//             {/* Details - Right side */}
//             <div className="md:w-1/2 md:pl-10">
//               <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
//                 <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
//                 <p className="text-gray-700 font-medium mb-3">{item.institution}</p>
                
//                 {item.details.length > 0 && (
//                   <ul className="space-y-1">
//                     {item.details.map((detail, i) => (
//                       <li key={i} className="text-gray-600 flex items-start">
//                         <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
//                         <span>{detail}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default EducationTimeline;





import React from 'react';

const EducationTimeline = () => {
  const educationData = [
    {
      year: '2022 - Present',
      title: 'BSc Hons in Information Technology & Management',
      institution: 'University of Moratuwa',
      details: []
    },
    {
      year: '2020',
      title: 'G.C.E. Advance Level',
      institution: 'R/Sivali Central College, Ratnapura',
      details: [
        'Stream: Commerce',
        'Z Score: 1.8755'
      ]
    },
    {
      year: '2017',
      title: 'G.C.E. Ordinary Level',
      institution: 'R/Gamini Central College, Kalawana',
      details: [
        '9 A\'s including ICT, Commerce & Music'
      ]
    }
  ];

  return (
    <section className="text-white py-8 px-4 xl:px-16" id="education">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-6xl text-center font-bold text-white mb-8">Education</h2><br/><br/>
        
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-700 hidden md:block"></div>
          
          {educationData.map((item, index) => (
            <div key={index} className="mb-10 md:flex items-start relative">
              {/* Year - Left side */}
              <div className="md:w-1/2 md:pr-10 md:text-right mb-4 md:mb-0">
                <div className="inline-block px-4 py-2 rounded-lg border border-gray-700 bg-gray-800/50 backdrop-blur-sm">
                  <span className="font-semibold text-blue-400">{item.year}</span>
                </div>
              </div>
              
              {/* Middle line with dot - visible on larger screens */}
              <div className="hidden md:flex justify-center items-center absolute left-1/2 transform -translate-x-1/2 w-6 h-6">
                <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 shadow-lg"></div>
              </div>
              
              {/* Middle line with dot - visible on mobile */}
              <div className="md:hidden flex justify-center mb-4">
                <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 shadow-lg"></div>
              </div>
              
              {/* Details - Right side */}
              <div className="md:w-1/2 md:pl-10">
                <div className="bg-gray-800/30 backdrop-blur-sm p-5 rounded-xl border border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-blue-500/30">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 font-medium mb-3">{item.institution}</p>
                  
                  {item.details.length > 0 && (
                    <ul className="space-y-2">
                      {item.details.map((detail, i) => (
                        <li key={i} className="text-gray-300 flex items-start">
                          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-justify">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationTimeline;