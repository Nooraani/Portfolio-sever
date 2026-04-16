import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Portfolio = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://backend-portfolio-r4pk.onrender.com/api/portfolio/${id}`
        );
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [id]);

  if (!data) return <h1 className="text-white">Loading...</h1>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">

      {/* Image */}
      {data.image && (
        <img
          src={data.image}
          alt="profile"
          className="w-32 h-32 rounded-full mb-4 object-cover"
        />
      )}

      {/* Name + Bio */}
      <h1 className="text-4xl font-bold">{data.name}</h1>
      <p className="text-gray-300 mb-6">{data.bio}</p>

      {/* Skills */}
      <h2 className="text-2xl mb-3">Skills</h2>
      {data.skills.map((skill, i) => (
        <div key={i} className="mb-3">
          <div className="flex justify-between">
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>
          <div className="w-full bg-gray-700 h-2 rounded">
            <div
              className="bg-blue-500 h-2 rounded"
              style={{ width: `${skill.level}%` }}
            ></div>
          </div>
        </div>
      ))}

      {/* Experience */}
      <h2 className="text-2xl mt-6 mb-2">Experience</h2>
      {data.experience.map((exp, i) => (
        <div key={i} className="mb-3">
          <p className="font-bold">
            {exp.role} ({exp.year})
          </p>
          <p className="text-gray-400">{exp.company}</p>
        </div>
      ))}

      {/* Projects */}
      <h2 className="text-2xl mt-6 mb-2">Projects</h2>
      {data.projects.map((proj, i) => (
        <div key={i} className="mb-3">
          <p className="font-bold">{proj.title}</p>
          <p className="text-gray-400">{proj.desc}</p>
        </div>
      ))}

      {/* Links */}
      <div className="mt-6 space-y-2">
        <a href={data.github} className="text-blue-400 block">
          GitHub
        </a>
        <a href={data.linkedin} className="text-blue-400 block">
          LinkedIn
        </a>
      </div>

    </div>
  );
};

export default Portfolio;