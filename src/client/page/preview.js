import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import FontAwesome from "react-fontawesome";
import { useLocation } from "react-router-dom";

const Preview = () => {
    const location = useLocation();
    const data = location.state;

    if (!data) {
        return <h1 className="text-white text-center mt-10">No Data Found</h1>;
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white p-10">
            <div className="max-w-3xl mx-auto bg-gray-800 p-8 rounded-lg">
                {data.image && (
                    <img
                        src={data.image}
                        alt="profile"
                        className="w-32 h-32 rounded-full mb-4 object-cover"
                    />
                )}
                {/* Name */}
                <h1 className="text-4xl font-bold mb-4">{data.name}</h1>

                {/* Bio */}
                <p className="mb-6 text-gray-300">{data.bio}</p>

                {/* Skills */}
                <h2 className="text-2xl mt-6 mb-4">Skills</h2>

                {data.skills.map((skill, i) => (
                    <div key={i} className="mb-4">

                        {/* Skill Name + % */}
                        <div className="flex justify-between mb-1">
                            <span>{skill.name}</span>
                            <span>{skill.level}%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-gray-700 h-2 rounded">
                            <div
                                className="bg-blue-500 h-2 rounded"
                                style={{ width: `${skill.level}%` }}
                            ></div>
                        </div>

                    </div>
                ))}
                {/* experience */}

                <h2 className="text-2xl mt-6 mb-2">Experience</h2>
                {data.experience.map((exp, i) => (
                    <div key={i}>
                        <p className="font-bold">{exp.role}</p>
                        <p className="text-gray-400">{exp.company}</p>
                        <p className="text-gray-400">Year : {exp.year}</p>
                    </div>
                ))}

                {/* Project */}
                <h2 className="text-2xl mt-6 mb-2">Projects</h2>
                {data.projects.map((proj, i) => (
                    <div key={i}>
                        <p className="font-bold">{proj.title}</p>
                        <p className="text-gray-400">{proj.desc}</p>
                    </div>
                ))}


                {/* Links */}
                <div className="space-y-2">
                    <a
                        href={data.github}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-blue-400"
                    >
                        <FontAwesomeIcon icon={faGithub} /> GitHub
                    </a>

                    <a
                        href={data.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-blue-400"
                    >
                       
                        <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
                    </a>
                </div>

            </div>
        </div>
    );
};

export default Preview;