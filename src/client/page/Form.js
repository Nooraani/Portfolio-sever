import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Form = () => {
    const [formData, setFormData] = useState({
        name: "",
        bio: "",
        github: "",
        linkedin: "",
        image: "",
        experience: [{ company: "", role: "", year: "" }],
        projects: [{ title: "", desc: "" }],
        skills: [{ name: "", level: "" }],
    });

    // ✅ NEW: loading state
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // ✅ UPDATED submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); // start loading

        try {
            const res = await axios.post(
                "https://backend-portfolio-r4pk.onrender.com/api/portfolio/create",
                formData
            );

            navigate(`/portfolio/${res.data._id}`);

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false); // stop loading
        }
    };

    const handleImage = (e) => {
        if (!e.target.files || e.target.files.length === 0) return;

        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onloadend = () => {
            setFormData((prev) => ({
                ...prev,
                image: reader.result,
            }));
        };

        reader.readAsDataURL(file);
    };

    const addExperience = () => {
        setFormData({
            ...formData,
            experience: [...formData.experience, { company: "", role: "", year: "" }],
        });
    };

    const handleExperienceChange = (index, e) => {
        const newExp = [...formData.experience];
        newExp[index][e.target.name] = e.target.value;

        setFormData({
            ...formData,
            experience: newExp,
        });
    };

    const addProject = () => {
        setFormData({
            ...formData,
            projects: [...formData.projects, { title: "", desc: "" }],
        });
    };

    const handleProjectChange = (index, e) => {
        const newProj = [...formData.projects];
        newProj[index][e.target.name] = e.target.value;

        setFormData({
            ...formData,
            projects: newProj,
        });
    };

    const addSkill = () => {
        setFormData({
            ...formData,
            skills: [...formData.skills, { name: "", level: "" }],
        });
    };

    const handleSkillChange = (index, e) => {
        const newSkills = [...formData.skills];
        newSkills[index][e.target.name] = e.target.value;

        setFormData({
            ...formData,
            skills: newSkills,
        });
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center">
            <form
                onSubmit={handleSubmit}
                className="bg-gray-800 p-8 rounded-lg w-[400px]"
            >
                <h2 className="text-2xl mb-6 font-bold text-center">
                    Create Your Portfolio 🚀
                </h2>

                {/* Image */}
                <input
                    type="file"
                    accept="image/*"
                    className="w-full mb-4"
                    onChange={handleImage}
                />

                {/* Name */}
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="w-full mb-4 p-3 rounded bg-gray-700"
                    onChange={handleChange}
                />

                {/* Bio */}
                <textarea
                    name="bio"
                    placeholder="Bio"
                    className="w-full mb-4 p-3 rounded bg-gray-700"
                    onChange={handleChange}
                />

                {/* Skills */}
                <h3 className="text-xl mb-2">Skills</h3>

                {formData.skills.map((skill, index) => (
                    <div key={index} className="mb-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Skill (e.g. HTML)"
                            className="w-full mb-2 p-2 rounded bg-gray-700"
                            onChange={(e) => handleSkillChange(index, e)}
                        />

                        <input
                            type="number"
                            name="level"
                            placeholder="Level %"
                            className="w-full mb-2 p-2 rounded bg-gray-700"
                            onChange={(e) => handleSkillChange(index, e)}
                        />
                    </div>
                ))}

                <button
                    type="button"
                    onClick={addSkill}
                    className="bg-green-500 px-4 py-2 rounded mb-4"
                >
                    + Add Skill
                </button>

                {/* Experience */}
                <h3 className="text-xl mb-2">Experience</h3>

                {formData.experience.map((exp, index) => (
                    <div key={index} className="mb-4">
                        <input
                            type="text"
                            name="company"
                            placeholder="Company"
                            className="w-full mb-2 p-2 rounded bg-gray-700"
                            onChange={(e) => handleExperienceChange(index, e)}
                        />

                        <input
                            type="text"
                            name="role"
                            placeholder="Role"
                            className="w-full mb-2 p-2 rounded bg-gray-700"
                            onChange={(e) => handleExperienceChange(index, e)}
                        />

                        <input
                            type="number"
                            name="year"
                            placeholder="Year"
                            className="w-full mb-2 p-2 rounded bg-gray-700"
                            onChange={(e) => handleExperienceChange(index, e)}
                        />
                    </div>
                ))}

                <button
                    type="button"
                    onClick={addExperience}
                    className="bg-green-500 px-4 py-2 rounded mb-4"
                >
                    + Add Experience
                </button>

                {/* Projects */}
                <h3 className="text-xl mb-2">Projects</h3>

                {formData.projects.map((proj, index) => (
                    <div key={index} className="mb-4">
                        <input
                            type="text"
                            name="title"
                            placeholder="Project Title"
                            className="w-full mb-2 p-2 rounded bg-gray-700"
                            onChange={(e) => handleProjectChange(index, e)}
                        />

                        <input
                            type="text"
                            name="desc"
                            placeholder="Description"
                            className="w-full mb-2 p-2 rounded bg-gray-700"
                            onChange={(e) => handleProjectChange(index, e)}
                        />
                    </div>
                ))}

                <button
                    type="button"
                    onClick={addProject}
                    className="bg-green-500 px-4 py-2 rounded mb-4"
                >
                    + Add Project
                </button>

                {/* GitHub */}
                <input
                    type="text"
                    name="github"
                    placeholder="GitHub Link"
                    className="w-full mb-4 p-3 rounded bg-gray-700"
                    onChange={handleChange}
                />

                {/* LinkedIn */}
                <input
                    type="text"
                    name="linkedin"
                    placeholder="LinkedIn Link"
                    className="w-full mb-4 p-3 rounded bg-gray-700"
                    onChange={handleChange}
                />

                {/* ✅ Loading Message */}
                {loading && (
                    <p className="text-center text-gray-300 mb-2">
                        Please wait, generating your portfolio...
                    </p>
                )}

                {/* ✅ Button */}
                <button
                    disabled={loading}
                    className="w-full bg-blue-500 py-3 rounded hover:bg-blue-600"
                >
                    {loading ? "Please wait..." : "Generate Portfolio"}
                </button>
            </form>
        </div>
    );
};

export default Form;