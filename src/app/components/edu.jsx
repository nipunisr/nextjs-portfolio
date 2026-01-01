


// "use client";
// import React from 'react';

// const Timeline = () => {
//   // Combined timeline data sorted chronologically (oldest to newest)
//   const timelineData = [
//     {
//       id: 1,
//       type: 'education',
//       year: '2017',
//       title: 'G.C.E. Ordinary Level',
//       institution: 'R/Gamini Central College, Kalawana',
//       details: [
//         '9 A\'s including ICT, Commerce & Music'
//       ],
//       icon: '📘'
//     },
//     {
//       id: 2,
//       type: 'education',
//       year: '2020',
//       title: 'G.C.E. Advance Level',
//       institution: 'R/Sivali Central College, Ratnapura',
//       details: [
//         'Stream: Commerce',
//         'Z Score: 1.8755'
//       ],
//       icon: '📚'
//     },
//     {
//       id: 3,
//       type: 'experience',
//       year: '2021',
//       title: 'Banking Internship',
//       company: 'Banking Sector',
//       location: 'Sri Lanka',
//       details: [
//         'Gained exposure to banking operations and financial systems',
//         'Assisted in documentation and process improvement',
//         'Learned about corporate work environment and team collaboration'
//       ],
//       skills: ['Banking Operations', 'Documentation', 'Team Collaboration'],
//       icon: '🏦'
//     },
//     {
//       id: 4,
//       type: 'education',
//       year: '2022 - Present',
//       title: 'BSc Hons in Information Technology & Management',
//       institution: 'University of Moratuwa',
//       details: [
//         'Currently pursuing degree in IT & Management',
//         'Expected graduation: 2025'
//       ],
//       icon: '🎓'
//     },
//     {
//       id: 5,
//       type: 'experience',
//       year: '2025 (1 Year)',
//       title: 'QA Engineering Internship',
//       company: 'Software Company',
//       location: 'Sri Lanka',
//       details: [
//         'Perform manual and automated testing for web applications',
//         'Create and execute test cases, bug reporting',
//         'Work with testing tools and frameworks',
//         'Collaborate with development teams in Agile environment'
//       ],
//       skills: ['Manual Testing', 'Test Automation', 'Jira', 'Agile', 'Bug Tracking'],
//       icon: '🔍'
//     }
//   ];

//   // Sort chronologically from oldest to newest
//   const sortedData = [...timelineData].sort((b, a) => {
//     const getYear = (yearStr) => {
//       // Extract the first year from strings like "2022 - Present" or "2025 (1 Year)"
//       const firstYear = yearStr.split(' - ')[0].split(' ')[0];
//       return parseInt(firstYear);
//     };
//     return getYear(a.year) - getYear(b.year);
//   });

//   return (
//     <section className="text-white py-8 px-4 xl:px-16" id="timeline">
//       <div className="max-w-6xl mx-auto">
//         <h2 className="text-4xl font-bold text-white mb-8">My Journey</h2>
//         <p className="text-gray-300 mb-12 text-lg text-center max-w-3xl mx-auto">
//           A chronological timeline of my educational and professional development
//         </p>
        
//         <div className="relative">
//           {/* Main vertical timeline line */}
//           <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-400 via-gray-600 to-purple-400"></div>
          
//           {sortedData.map((item, index) => (
//             <div key={item.id} className="mb-12 md:flex items-start relative">
//               {/* Left Side - ALWAYS for Experience */}
//               {item.type === 'experience' && (
//                 <div className="md:w-1/2 md:pr-10 md:text-right">
//                   <div className="bg-gray-800/40 backdrop-blur-sm p-5 rounded-xl border border-purple-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-purple-500">
//                     <div className="flex items-center gap-3 mb-3 justify-end">
//                       <span className="font-semibold text-purple-400 text-lg">{item.year}</span>
//                       <div className="w-10 h-10 rounded-full bg-purple-900/40 border border-purple-700 flex items-center justify-center">
//                         <span className="text-xl">{item.icon}</span>
//                       </div>
//                     </div>
                    
//                     <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
//                     <p className="text-gray-300 font-medium mb-2">{item.company}</p>
//                     <p className="text-gray-400 text-sm mb-4">{item.location}</p>
                    
//                     <ul className="space-y-2 mb-4">
//                       {item.details.map((detail, i) => (
//                         <li key={i} className="text-gray-300 flex items-start justify-end">
//                           <span className="text-justify text-sm text-right">{detail}</span>
//                           <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
//                         </li>
//                       ))}
//                     </ul>
                    
//                     {item.skills && (
//                       <div className="flex flex-wrap gap-2 justify-end">
//                         {item.skills.map((skill, i) => (
//                           <span key={i} className="px-3 py-1 bg-purple-900/30 text-purple-300 rounded-full text-xs border border-purple-700/50">
//                             {skill}
//                           </span>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}
              
//               {/* Right Side - ALWAYS for Education */}
//               {item.type === 'education' && (
//                 <div className="md:w-1/2 md:pl-10 md:ml-auto">
//                   <div className="bg-gray-800/40 backdrop-blur-sm p-5 rounded-xl border border-blue-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-blue-500">
//                     <div className="flex items-center gap-3 mb-3">
//                       <div className="w-10 h-10 rounded-full bg-blue-900/40 border border-blue-700 flex items-center justify-center">
//                         <span className="text-xl">{item.icon}</span>
//                       </div>
//                       <span className="font-semibold text-blue-400 text-lg">{item.year}</span>
//                     </div>
                    
//                     <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
//                     <p className="text-gray-300 font-medium mb-3">{item.institution}</p>
                    
//                     <ul className="space-y-2">
//                       {item.details.map((detail, i) => (
//                         <li key={i} className="text-gray-300 flex items-start">
//                           <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
//                           <span className="text-justify text-sm">{detail}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
//               )}
              
//               {/* Middle Timeline Dot and Connector */}
//               <div className="hidden md:flex justify-center items-center absolute left-1/2 transform -translate-x-1/2">
//                 {/* Vertical connector line from previous item */}
//                 {index > 0 && (
//                   <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-0.5 h-6 bg-gray-600"></div>
//                 )}
                
//                 {/* Current dot */}
//                 <div className={`w-5 h-5 rounded-full border-4 border-gray-900 shadow-lg ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                
//                 {/* Horizontal connector line to content */}
//                 <div className={`absolute top-1/2 transform -translate-y-1/2 w-10 h-0.5 ${item.type === 'education' ? '-left-10 bg-blue-500/50' : '-right-10 bg-purple-500/50'}`}></div>
                
//                 {/* Year label near dot */}
//                 <div className={`absolute ${item.type === 'education' ? '-left-14' : '-right-14'} top-1/2 transform -translate-y-1/2`}>
//                   <span className={`text-sm font-semibold ${item.type === 'education' ? 'text-blue-400' : 'text-purple-400'}`}>
//                     {item.year}
//                   </span>
//                 </div>
//               </div>
              
//               {/* Empty space on opposite side */}
//               {item.type === 'experience' && (
//                 <div className="md:w-1/2 md:pl-10"></div>
//               )}
//               {item.type === 'education' && (
//                 <div className="md:w-1/2 md:pr-10"></div>
//               )}
//             </div>
//           ))}
          
//           {/* Mobile View - Stacked Chronologically */}
//           <div className="md:hidden mt-12">
//             {sortedData.map((item) => (
//               <div key={item.id} className="mb-8 relative pl-8">
//                 {/* Mobile timeline dot */}
//                 <div className={`absolute left-0 top-0 w-4 h-4 rounded-full border-4 border-gray-900 ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                
//                 {/* Mobile vertical line connector */}
//                 <div className="absolute left-2 top-4 w-0.5 h-full bg-gray-700"></div>
                
//                 {/* Mobile card */}
//                 <div className={`bg-gray-800/40 backdrop-blur-sm p-5 rounded-xl border ${item.type === 'education' ? 'border-blue-600/30' : 'border-purple-600/30'} shadow-lg`}>
//                   <div className="flex items-center gap-3 mb-3">
//                     <div className={`w-10 h-10 rounded-full ${item.type === 'education' ? 'bg-blue-900/40 border-blue-700' : 'bg-purple-900/40 border-purple-700'} border flex items-center justify-center`}>
//                       <span className="text-xl">{item.icon}</span>
//                     </div>
//                     <div>
//                       <span className={`font-semibold ${item.type === 'education' ? 'text-blue-400' : 'text-purple-400'} text-lg`}>{item.year}</span>
//                       <span className={`ml-3 px-2 py-1 text-xs rounded-full ${item.type === 'education' ? 'bg-blue-900/30 text-blue-300' : 'bg-purple-900/30 text-purple-300'}`}>
//                         {item.type === 'education' ? 'Education' : 'Experience'}
//                       </span>
//                     </div>
//                   </div>
                  
//                   <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
//                   <p className="text-gray-300 font-medium mb-3">
//                     {item.type === 'education' ? item.institution : item.company}
//                   </p>
                  
//                   {item.type === 'experience' && (
//                     <p className="text-gray-400 text-sm mb-4">{item.location}</p>
//                   )}
                  
//                   <ul className="space-y-2 mb-4">
//                     {item.details.map((detail, i) => (
//                       <li key={i} className="text-gray-300 flex items-start">
//                         <span className={`inline-block w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></span>
//                         <span className="text-justify text-sm">{detail}</span>
//                       </li>
//                     ))}
//                   </ul>
                  
//                   {item.type === 'experience' && item.skills && (
//                     <div className="flex flex-wrap gap-2">
//                       {item.skills.map((skill, i) => (
//                         <span key={i} className={`px-3 py-1 rounded-full text-xs border ${item.type === 'education' ? 'bg-blue-900/30 text-blue-300 border-blue-700/50' : 'bg-purple-900/30 text-purple-300 border-purple-700/50'}`}>
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
        
//         {/* Legend */}
//         <div className="mt-16 pt-6 border-t border-gray-700">
//           <div className="flex flex-wrap gap-8 justify-center">
//             <div className="flex items-center gap-3">
//               <div className="flex items-center">
//                 <div className="w-5 h-5 rounded-full bg-purple-500 border-4 border-gray-900"></div>
//                 <div className="w-12 h-1 bg-purple-500/50"></div>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-gray-300 font-medium">Experience</span>
//                 <span className="text-gray-400 text-sm">Always on the left</span>
//               </div>
//             </div>
//             <div className="flex items-center gap-3">
//               <div className="flex items-center">
//                 <div className="w-12 h-1 bg-blue-500/50"></div>
//                 <div className="w-5 h-5 rounded-full bg-blue-500 border-4 border-gray-900"></div>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-gray-300 font-medium">Education</span>
//                 <span className="text-gray-400 text-sm">Always on the right</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Timeline;



// "use client";
// import React from 'react';

// const Timeline = () => {
//   // Combined timeline data sorted chronologically (oldest to newest)
//   const timelineData = [
//     {
//       id: 1,
//       type: 'education',
//       year: '2017',
//       title: 'G.C.E. Ordinary Level',
//       institution: 'R/Gamini Central College, Kalawana',
//       details: [
//         '9 A\'s including ICT, Commerce & Music'
//       ],
//       icon: '📘'
//     },
//     {
//       id: 2,
//       type: 'education',
//       year: '2020',
//       title: 'G.C.E. Advance Level',
//       institution: 'R/Sivali Central College, Ratnapura',
//       details: [
//         'Stream: Commerce',
//         'Z Score: 1.8755'
//       ],
//       icon: '📚'
//     },
//     {
//       id: 3,
//       type: 'experience',
//       year: '2021',
//       title: 'Banking Internship',
//       company: 'Banking Sector',
//       location: 'Sri Lanka',
//       details: [
//         'Gained exposure to banking operations and financial systems',
//         'Assisted in documentation and process improvement',
//         'Learned about corporate work environment and team collaboration'
//       ],
//       skills: ['Banking Operations', 'Documentation', 'Team Collaboration'],
//       icon: '🏦'
//     },
//     {
//       id: 4,
//       type: 'education',
//       year: '2022 - Present',
//       title: 'BSc Hons in Information Technology & Management',
//       institution: 'University of Moratuwa',
//       details: [
//         'Currently pursuing degree in IT & Management',
//         'Expected graduation: 2025'
//       ],
//       icon: '🎓'
//     },
//     {
//       id: 5,
//       type: 'experience',
//       year: '2025 (1 Year)',
//       title: 'QA Engineering Internship',
//       company: 'Software Company',
//       location: 'Sri Lanka',
//       details: [
//         'Perform manual and automated testing for web applications',
//         'Create and execute test cases, bug reporting',
//         'Work with testing tools and frameworks',
//         'Collaborate with development teams in Agile environment'
//       ],
//       skills: ['Manual Testing', 'Test Automation', 'Jira', 'Agile', 'Bug Tracking'],
//       icon: '🔍'
//     }
//   ];

//   // Sort chronologically from oldest to newest
//   const sortedData = [...timelineData].sort((a, b) => {
//     const getYear = (yearStr) => {
//       // Extract the first year from strings like "2022 - Present" or "2025 (1 Year)"
//       const firstYear = yearStr.split(' - ')[0].split(' ')[0];
//       return parseInt(firstYear);
//     };
//     return getYear(a.year) - getYear(b.year);
//   });

//   return (
//     <section className="text-white py-8 px-4 xl:px-16" id="timeline">
//       <div className="max-w-6xl mx-auto">
//         <h2 className="text-4xl font-bold text-white mb-8">My Journey</h2>
//         <p className="text-gray-300 mb-12 text-lg text-center max-w-3xl mx-auto">
//           A chronological timeline of my educational and professional development
//         </p>
        
//         <div className="relative">
//           {/* Main vertical timeline line */}
//           <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-400 via-gray-600 to-purple-400"></div>
          
//           {sortedData.map((item, index) => (
//             <div key={item.id} className="mb-12 md:flex items-start relative">
//               {/* Left Side - ALWAYS for Education (Blue) */}
//               {item.type === 'education' && (
//                 <div className="md:w-1/2 md:pr-10">
//                   <div className="bg-gray-800/40 backdrop-blur-sm p-5 rounded-xl border border-blue-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-blue-500">
//                     <div className="flex items-center gap-3 mb-3 justify-end">
//                       <span className="font-semibold text-blue-400 text-lg">{item.year}</span>
//                       <div className="w-10 h-10 rounded-full bg-blue-900/40 border border-blue-700 flex items-center justify-center">
//                         <span className="text-xl">{item.icon}</span>
//                       </div>
//                     </div>
                    
//                     <h3 className="text-xl font-bold text-white mb-2 text-right">{item.title}</h3>
//                     <p className="text-gray-300 font-medium mb-3 text-right">{item.institution}</p>
                    
//                     <ul className="space-y-2 mb-4">
//                       {item.details.map((detail, i) => (
//                         <li key={i} className="text-gray-300 flex items-start justify-end">
//                           <span className="text-justify text-sm text-right">{detail}</span>
//                           <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 ml-3 flex-shrink-0"></span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
//               )}
              
//               {/* Right Side - ALWAYS for Experience (Purple) */}
//               {item.type === 'experience' && (
//                 <div className="md:w-1/2 md:pl-10 md:ml-auto">
//                   <div className="bg-gray-800/40 backdrop-blur-sm p-5 rounded-xl border border-purple-600/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-purple-500">
//                     <div className="flex items-center gap-3 mb-3">
//                       <div className="w-10 h-10 rounded-full bg-purple-900/40 border border-purple-700 flex items-center justify-center">
//                         <span className="text-xl">{item.icon}</span>
//                       </div>
//                       <span className="font-semibold text-purple-400 text-lg">{item.year}</span>
//                     </div>
                    
//                     <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
//                     <p className="text-gray-300 font-medium mb-2">{item.company}</p>
//                     <p className="text-gray-400 text-sm mb-4">{item.location}</p>
                    
//                     <ul className="space-y-2 mb-4">
//                       {item.details.map((detail, i) => (
//                         <li key={i} className="text-gray-300 flex items-start">
//                           <span className="inline-block w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
//                           <span className="text-justify text-sm">{detail}</span>
//                         </li>
//                       ))}
//                     </ul>
                    
//                     {item.skills && (
//                       <div className="flex flex-wrap gap-2">
//                         {item.skills.map((skill, i) => (
//                           <span key={i} className="px-3 py-1 bg-purple-900/30 text-purple-300 rounded-full text-xs border border-purple-700/50">
//                             {skill}
//                           </span>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               )}
              
//               {/* Middle Timeline Dot and Connector */}
//               <div className="hidden md:flex justify-center items-center absolute left-1/2 transform -translate-x-1/2">
//                 {/* Vertical connector line from previous item */}
//                 {index > 0 && (
//                   <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-0.5 h-6 bg-gray-600"></div>
//                 )}
                
//                 {/* Current dot */}
//                 <div className={`w-5 h-5 rounded-full border-4 border-gray-900 shadow-lg ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                
//                 {/* Horizontal connector line to content */}
//                 <div className={`absolute top-1/2 transform -translate-y-1/2 w-10 h-0.5 ${item.type === 'education' ? '-right-10 bg-blue-500/50' : '-left-10 bg-purple-500/50'}`}></div>
                
//                 {/* Year label near dot */}
//                 <div className={`absolute ${item.type === 'education' ? '-right-14' : '-left-14'} top-1/2 transform -translate-y-1/2`}>
//                   <span className={`text-sm font-semibold ${item.type === 'education' ? 'text-blue-400' : 'text-purple-400'}`}>
//                     {item.year}
//                   </span>
//                 </div>
//               </div>
              
//               {/* Empty space on opposite side */}
//               {item.type === 'education' && (
//                 <div className="md:w-1/2 md:pl-10"></div>
//               )}
//               {item.type === 'experience' && (
//                 <div className="md:w-1/2 md:pr-10"></div>
//               )}
//             </div>
//           ))}
          
//           {/* Mobile View - Stacked Chronologically */}
//           <div className="md:hidden mt-12">
//             {sortedData.map((item) => (
//               <div key={item.id} className="mb-8 relative pl-8">
//                 {/* Mobile timeline dot */}
//                 <div className={`absolute left-0 top-0 w-4 h-4 rounded-full border-4 border-gray-900 ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                
//                 {/* Mobile vertical line connector */}
//                 <div className="absolute left-2 top-4 w-0.5 h-full bg-gray-700"></div>
                
//                 {/* Mobile card */}
//                 <div className={`bg-gray-800/40 backdrop-blur-sm p-5 rounded-xl border ${item.type === 'education' ? 'border-blue-600/30' : 'border-purple-600/30'} shadow-lg`}>
//                   <div className="flex items-center gap-3 mb-3">
//                     <div className={`w-10 h-10 rounded-full ${item.type === 'education' ? 'bg-blue-900/40 border-blue-700' : 'bg-purple-900/40 border-purple-700'} border flex items-center justify-center`}>
//                       <span className="text-xl">{item.icon}</span>
//                     </div>
//                     <div>
//                       <span className={`font-semibold ${item.type === 'education' ? 'text-blue-400' : 'text-purple-400'} text-lg`}>{item.year}</span>
//                       <span className={`ml-3 px-2 py-1 text-xs rounded-full ${item.type === 'education' ? 'bg-blue-900/30 text-blue-300' : 'bg-purple-900/30 text-purple-300'}`}>
//                         {item.type === 'education' ? 'Education' : 'Experience'}
//                       </span>
//                     </div>
//                   </div>
                  
//                   <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
//                   <p className="text-gray-300 font-medium mb-3">
//                     {item.type === 'education' ? item.institution : item.company}
//                   </p>
                  
//                   {item.type === 'experience' && (
//                     <p className="text-gray-400 text-sm mb-4">{item.location}</p>
//                   )}
                  
//                   <ul className="space-y-2 mb-4">
//                     {item.details.map((detail, i) => (
//                       <li key={i} className="text-gray-300 flex items-start">
//                         <span className={`inline-block w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></span>
//                         <span className="text-justify text-sm">{detail}</span>
//                       </li>
//                     ))}
//                   </ul>
                  
//                   {item.type === 'experience' && item.skills && (
//                     <div className="flex flex-wrap gap-2">
//                       {item.skills.map((skill, i) => (
//                         <span key={i} className={`px-3 py-1 rounded-full text-xs border ${item.type === 'education' ? 'bg-blue-900/30 text-blue-300 border-blue-700/50' : 'bg-purple-900/30 text-purple-300 border-purple-700/50'}`}>
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
        
//         {/* Legend */}
//         <div className="mt-16 pt-6 border-t border-gray-700">
//           <div className="flex flex-wrap gap-8 justify-center">
//             <div className="flex items-center gap-3">
//               <div className="flex items-center">
//                 <div className="w-5 h-5 rounded-full bg-blue-500 border-4 border-gray-900"></div>
//                 <div className="w-12 h-1 bg-blue-500/50"></div>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-gray-300 font-medium">Education</span>
//                 <span className="text-gray-400 text-sm">Always on the left</span>
//               </div>
//             </div>
//             <div className="flex items-center gap-3">
//               <div className="flex items-center">
//                 <div className="w-12 h-1 bg-purple-500/50"></div>
//                 <div className="w-5 h-5 rounded-full bg-purple-500 border-4 border-gray-900"></div>
//               </div>
//               <div className="flex flex-col">
//                 <span className="text-gray-300 font-medium">Experience</span>
//                 <span className="text-gray-400 text-sm">Always on the right</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Timeline;















"use client";
import React from 'react';

const Timeline = () => {
  // Combined timeline data sorted chronologically (oldest to newest)
  const timelineData = [
    {
      id: 1,
      type: 'education',
      year: '2017',
      title: 'G.C.E. Ordinary Level',
      institution: 'R/Gamini Central College, Kalawana',
      details: [
        '9 A\'s including ICT, Commerce & Music'
      ],
      icon: '📘'
    },
    {
      id: 2,
      type: 'education',
      year: '2020',
      title: 'G.C.E. Advance Level',
      institution: 'R/Sivali Central College, Ratnapura',
      details: [
        'Stream: Commerce',
        'Z Score: 1.8755'
      ],
      icon: '📚'
    },
    {
      id: 3,
      type: 'experience',
      year: '2021',
      title: 'Banking Internship',
      company: 'Banking Sector',
      location: 'Sri Lanka',
      details: [
        'Gained exposure to banking operations and financial systems',
        'Assisted in documentation and process improvement',
        'Learned about corporate work environment and team collaboration'
      ],
      skills: ['Banking Operations', 'Documentation', 'Team Collaboration'],
      icon: '🏦'
    },
    {
      id: 4,
      type: 'education',
      year: '2022 - Present',
      title: 'BSc Hons in Information Technology & Management',
      institution: 'University of Moratuwa',
      details: [
        'Currently pursuing degree in IT & Management',
        'Expected graduation: 2025'
      ],
      icon: '🎓'
    },
    {
      id: 5,
      type: 'experience',
      year: '2025 (1 Year)',
      title: 'QA Engineering Internship',
      company: 'Software Company',
      location: 'Sri Lanka',
      details: [
        'Perform manual and automated testing for web applications',
        'Create and execute test cases, bug reporting',
        'Work with testing tools and frameworks',
        'Collaborate with development teams in Agile environment'
      ],
      skills: ['Manual Testing', 'Test Automation', 'Jira', 'Agile', 'Bug Tracking'],
      icon: '🔍'
    }
  ];

  // Sort chronologically from oldest to newest
  const sortedData = [...timelineData].sort((b, a) => {
    const getYear = (yearStr) => {
      // Extract the first year from strings like "2022 - Present" or "2025 (1 Year)"
      const firstYear = yearStr.split(' - ')[0].split(' ')[0];
      return parseInt(firstYear);
    };
    return getYear(a.year) - getYear(b.year);
  });

  return (
    <section className="text-white py-8 px-4 xl:px-16" id="timeline">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-6xl font-bold text-white mb-8 text-center">Education & Experience</h2> <br/><br/>
        
        <div className="relative">
          {/* Main vertical timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500"></div>
          
          {sortedData.map((item, index) => (
            <div key={item.id} className="mb-12 flex items-start relative">
              
              {/* Year on LEFT side */}
              <div className="w-24 md:w-1/4 md:pr-6 flex-shrink-0">
                <div className="bg-gray-800/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-700">
                  <span className={`font-bold text-lg ${item.type === 'education' ? 'text-blue-400' : 'text-purple-400'}`}>
                    {item.year}
                  </span>
                </div>
              </div>
              
              {/* Middle dot and connector */}
              <div className="absolute left-24 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 flex items-center justify-center z-10">
                <div className={`w-4 h-4 rounded-full border-4 border-gray-900 ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
              </div>
              
              {/* Content on RIGHT side - ALL content goes here */}
              <div className="flex-1 md:w-3/4 md:pl-10 ml-6 md:ml-0">
                <div className={`bg-gray-800/40 backdrop-blur-sm p-5 rounded-xl border ${item.type === 'education' ? 'border-blue-600/30' : 'border-purple-600/30'} shadow-lg hover:shadow-xl transition-all duration-300 hover:border-${item.type === 'education' ? 'blue' : 'purple'}-500/30`}>
                  
                  {/* Title and type indicator */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-3 h-3 rounded-full ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <span className={`ml-auto px-2 py-1 text-xs rounded-full ${item.type === 'education' ? 'bg-blue-900/30 text-blue-300' : 'bg-purple-900/30 text-purple-300'}`}>
                      {item.type === 'education' ? 'Education' : 'Experience'}
                    </span>
                  </div>
                  
                  {/* Institution/Company */}
                  <p className="text-gray-300 font-medium mb-4">
                    {item.type === 'education' ? item.institution : item.company}
                  </p>
                  
                  {/* Location for experience */}
                  {item.type === 'experience' && (
                    <p className="text-gray-400 text-sm mb-4">{item.location}</p>
                  )}
                  
                  {/* Details list */}
                  {item.details.length > 0 && (
                    <ul className="space-y-2 mb-4">
                      {item.details.map((detail, i) => (
                        <li key={i} className="text-gray-300 flex items-start">
                          <span className={`inline-block w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></span>
                          <span className="text-justify text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  {/* Special details for education (Stream, Z Score, etc.) */}
                  {item.type === 'education' && item.year === '2020' && (
                    <div className="bg-gray-800/60 p-3 rounded-lg border border-gray-700 mt-4">
                      <ul className="space-y-1">
                        <li className="text-gray-300 text-sm">Stream: Commerce</li>
                        <li className="text-gray-300 text-sm">Z Score: 1.8755</li>
                      </ul>
                    </div>
                  )}
                  
                  {/* Special details for 2017 O/L */}
                  {item.type === 'education' && item.year === '2017' && (
                    <div className="bg-gray-800/60 p-3 rounded-lg border border-gray-700 mt-4">
                      <p className="text-gray-300 text-sm">9 A's including ICT, Commerce & Music</p>
                    </div>
                  )}
                  
                  {/* Skills for experience */}
                  {item.type === 'experience' && item.skills && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <p className="text-gray-400 text-sm mb-2">Skills gained:</p>
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map((skill, i) => (
                          <span key={i} className={`px-3 py-1 rounded-full text-xs border ${item.type === 'education' ? 'bg-blue-900/30 text-blue-300 border-blue-700/50' : 'bg-purple-900/30 text-purple-300 border-purple-700/50'}`}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile View - Simplified */}
        <div className="md:hidden mt-12">
          {sortedData.map((item) => (
            <div key={item.id} className="mb-8 relative">
              {/* Mobile year badge */}
              <div className="mb-3">
                <div className="inline-block bg-gray-800/60 px-4 py-2 rounded-lg border border-gray-700">
                  <span className={`font-bold ${item.type === 'education' ? 'text-blue-400' : 'text-purple-400'}`}>
                    {item.year}
                  </span>
                </div>
              </div>
              
              {/* Mobile card */}
              <div className={`bg-gray-800/40 backdrop-blur-sm p-5 rounded-xl border ${item.type === 'education' ? 'border-blue-600/30' : 'border-purple-600/30'} shadow-lg`}>
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-3 h-3 rounded-full ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
                
                <p className="text-gray-300 font-medium mb-3">
                  {item.type === 'education' ? item.institution : item.company}
                </p>
                
                {item.type === 'experience' && (
                  <p className="text-gray-400 text-sm mb-4">{item.location}</p>
                )}
                
                <ul className="space-y-2 mb-4">
                  {item.details.map((detail, i) => (
                    <li key={i} className="text-gray-300 flex items-start">
                      <span className={`inline-block w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 ${item.type === 'education' ? 'bg-blue-500' : 'bg-purple-500'}`}></span>
                      <span className="text-justify text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Special details for education */}
                {item.type === 'education' && item.year === '2020' && (
                  <div className="bg-gray-800/60 p-3 rounded-lg border border-gray-700 mt-4">
                    <ul className="space-y-1">
                      <li className="text-gray-300 text-sm">Stream: Commerce</li>
                      <li className="text-gray-300 text-sm">Z Score: 1.8755</li>
                    </ul>
                  </div>
                )}
                
                {item.type === 'education' && item.year === '2017' && (
                  <div className="bg-gray-800/60 p-3 rounded-lg border border-gray-700 mt-4">
                    <p className="text-gray-300 text-sm">9 A's including ICT, Commerce & Music</p>
                  </div>
                )}
                
                {item.type === 'experience' && item.skills && (
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <p className="text-gray-400 text-sm mb-2">Skills gained:</p>
                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill, i) => (
                        <span key={i} className={`px-3 py-1 rounded-full text-xs border ${item.type === 'education' ? 'bg-blue-900/30 text-blue-300 border-blue-700/50' : 'bg-purple-900/30 text-purple-300 border-purple-700/50'}`}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Legend */}
        <div className="mt-16 pt-6 border-t border-gray-700">
          <div className="flex flex-wrap gap-6 justify-center">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-gray-300">Education</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-gray-300">Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;