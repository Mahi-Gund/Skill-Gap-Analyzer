const { useState, useEffect, useRef } = React;

const API_BASE = "http://localhost:8000";

// Quiz logic moved to quiz.js

function App() {
    const [darkMode, setDarkMode] = useState(true);
    const [view, setView] = useState("dashboard"); // 'dashboard', 'upload'
    const [profile, setProfile] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [roles, setRoles] = useState([]);
    const [targetRole, setTargetRole] = useState("Data Scientist");
    const [activeCourse, setActiveCourse] = useState(null);
    const [skillLevels, setSkillLevels] = useState({});


    useEffect(() => {
        if (darkMode) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');

        // lucide.createIcons(); // Removed because it mutates DOM and crashes React on unmount
    }, [darkMode, view, analysis]);

    useEffect(() => {
        // Mock Roles for MVP
        setRoles(["Data Scientist", "Frontend Developer", "Backend Engineer", "DevOps Engineer", "UI/UX Designer", "Product Manager"]);
    }, []);

    // Restore profile & analysis from localStorage when returning from quiz page
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const fromQuiz = urlParams.get('from') === 'quiz';

        if (fromQuiz) {
            const storedProfile = localStorage.getItem('profile');
            const storedAnalysis = localStorage.getItem('analysis');
            if (storedProfile) {
                setProfile(JSON.parse(storedProfile));
            }
            if (storedAnalysis) {
                setAnalysis(JSON.parse(storedAnalysis));
            }
            // Restore per-skill levels from quiz result
            const storedQuizResult = localStorage.getItem('quizResult');
            if (storedQuizResult) {
                const qr = JSON.parse(storedQuizResult);
                if (qr.skillBreakdown) {
                    const levelsOnly = {};
                    Object.entries(qr.skillBreakdown).forEach(([sk, val]) => {
                        levelsOnly[sk] = (typeof val === 'object' && val !== null) ? val.level : val;
                    });
                    setSkillLevels(levelsOnly);
                }
            }
            // Clean up query param from URL so refresh starts clean
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }, []);

    useEffect(() => {
        if (profile && view === 'dashboard') {
            performAnalysis();
        }
    }, [profile, view, targetRole]);

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch(`${API_BASE}/upload/`, {
                method: "POST",
                body: formData
            });
            const data = await res.json();

            if (res.ok) {
                setProfile({
                    name: data.extracted_name || "User",
                    skills: data.extracted_skills
                });
                setView("dashboard");
            } else {
                alert("Upload failed: " + data.detail);
            }
        } catch (error) {
            console.error("Failed to connect to backend", error);
            alert("Upload failed. Make sure the backend server is running and you uploaded a valid PDF.");
        } finally {
            setLoading(false);
        }
    };

    const performAnalysis = async () => {
        if (!profile) return;
        setLoading(true);
        try {
            // In a full app, we would save profile and target role to DB first,
            // then call /analyze/{id}. For this MVP demo, we will calculate it directly or mock.
            // Since we didn't hook up a full flow in UI to create role and profile IDs seamlessly yet,
            // we'll mock the analyzer response using our frontend logic or a simulated API call.

            const targetSkills = {
                "Data Scientist": ["python", "machine learning", "data analysis", "sql", "scikit-learn", "tensorflow"],
                "Frontend Developer": ["javascript", "react", "html", "css", "git"],
                "Backend Engineer": ["python", "java", "sql", "docker", "aws", "fastapi"],
                "DevOps Engineer": ["linux", "docker", "kubernetes", "aws", "ci/cd", "terraform"],
                "UI/UX Designer": ["figma", "wireframing", "prototyping", "user research", "css", "html"],
                "Product Manager": ["agile", "jira", "scrum", "product strategy", "data analysis", "communication"]
            };

            const reqSkills = targetSkills[targetRole] || ["python", "sql"];
            const currentSkillsList = profile.skills || [];
            const current = new Set(currentSkillsList.map(s => s.toLowerCase()));
            const req = new Set(reqSkills.map(s => s.toLowerCase()));

            const matched = [...req].filter(x => current.has(x));
            const missing = [...req].filter(x => !current.has(x));

            const matchScore = req.size === 0 ? 100 : Math.round((matched.length / req.size) * 100);

            setTimeout(() => {
                setAnalysis({
                    match_score: matchScore,
                    matched_skills: matched,
                    missing_skills: missing,
                    recommendations: missing.map(m => ({
                        skill: m,
                        course: `Mastering ${m.toUpperCase()}`,
                        type: "Course",
                        duration: "4 weeks"
                    }))
                });
                setLoading(false);
            }, 800);

        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };



    return (
        <div className="min-h-screen">
            {/* Navbar */}
            <nav className="glass-panel sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('dashboard')}>
                            <i className="text-primary w-8 h-8 fa-solid fa-brain"></i>
                            <span className="font-bold text-xl text-gradient tracking-tight">Skill Gap Analyser</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                                <i className={`fa-solid ${darkMode ? "fa-sun" : "fa-moon"} text-xl text-slate-600 dark:text-slate-300`}></i>
                            </button>
                            <img src="https://ui-avatars.com/api/?name=User&background=4f46e5&color=fff" className="w-9 h-9 rounded-full border-2 border-primary/50" alt="Avatar" />
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {view === "upload" && (
                    <div className="slide-up max-w-2xl mx-auto mt-12">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold mb-4">Let's find your skill gaps</h2>
                            <p className="text-slate-500 dark:text-slate-400">Upload your resume to instantly extract your current skills using NLP.</p>
                        </div>
                        <div className="glass-panel p-10 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-colors text-center relative overflow-hidden group">
                            {loading && <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-10">
                                <i className="w-10 h-10 text-primary fa-solid fa-spinner fa-spin"></i>
                            </div>}
                            <i className="w-16 h-16 mx-auto text-slate-400 group-hover:text-primary transition-colors mb-4 fa-solid fa-file-lines"></i>
                            <h3 className="text-xl font-semibold mb-2">Drag & Drop Resume</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Supports PDF formats</p>
                            <label className="bg-primary hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-medium cursor-pointer shadow-lg shadow-primary/30 transition-all inline-block">
                                Browse Files
                                <input type="file" className="hidden" accept=".pdf" onChange={handleFileUpload} />
                            </label>
                        </div>
                    </div>
                )}

                {view === "dashboard" && !profile && (
                    <div className="slide-up text-center mt-20">
                        <div className="inline-block p-4 rounded-full bg-primary/10 mb-6">
                            <i className="w-12 h-12 text-primary fa-solid fa-bullseye"></i>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Unlock Your Career Potential</h1>
                        <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
                            Our AI-powered analyzer extracts your skills and compares them against industry-standard requirements for your dream role.
                        </p>
                        <button onClick={() => setView('upload')} className="bg-primary hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-medium text-lg cursor-pointer shadow-xl shadow-primary/30 transition-all hover:-translate-y-1">
                            Get Started Free
                        </button>
                    </div>
                )}

                {view === "dashboard" && profile && (
                    <div className="slide-up space-y-8">
                        {/* Header Section */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 glass-panel p-6 rounded-2xl">
                            <div>
                                <h2 className="text-2xl font-bold mb-1">Welcome back, {profile.name}</h2>
                                <p className="text-slate-500 dark:text-slate-400">Let's check your readiness for your next role.</p>
                            </div>
                            <div className="flex gap-4 items-center">
                                <select
                                    value={targetRole}
                                    onChange={(e) => setTargetRole(e.target.value)}
                                    className="bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary font-medium"
                                >
                                    {roles.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                                <button onClick={performAnalysis} className="bg-primary hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-lg shadow-primary/30 transition-all">
                                    {loading ? <i className="w-5 h-5 fa-solid fa-spinner fa-spin"></i> : <i className="w-5 h-5 fa-solid fa-bolt"></i>}
                                    Analyze Gap
                                </button>
                            </div>
                        </div>

                        {analysis && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 slide-up delay-100">
                                {/* Left Column: Charts */}
                                <div className="lg:col-span-1 space-y-8">
                                    <div className="glass-panel p-6 rounded-2xl text-center">
                                        <h3 className="text-lg font-semibold text-slate-400 mb-2">Role Match Score</h3>
                                        <div className="text-5xl font-bold text-gradient mb-2">{analysis.match_score}%</div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 mb-2">
                                            <div className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-1000" style={{ width: `${analysis.match_score}%` }}></div>
                                        </div>
                                        <p className="text-sm text-slate-500">{analysis.match_score >= 80 ? 'Highly Qualified!' : 'A few gaps to fill.'}</p>
                                    </div>



                                    <div className="glass-panel p-6 rounded-2xl">
                                        <h3 className="text-lg font-semibold mb-6">Skill Radar</h3>
                                        <RadarChart analysis={analysis} profile={profile} targetRole={targetRole} skillLevels={skillLevels} />
                                    </div>
                                </div>

                                {/* Right Column: Details & Recs */}
                                <div className="lg:col-span-2 space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {/* Current Skills */}
                                        <div className="glass-panel p-6 rounded-2xl">
                                            <div className="flex justify-between items-center mb-4">
                                                <h3 className="text-lg font-semibold flex items-center gap-2">
                                                    <i className="text-secondary w-5 h-5 fa-solid fa-circle-check"></i>
                                                    Skills & Proficiency
                                                </h3>
                                                {analysis.matched_skills.length > 0 && (
                                                    <button onClick={() => {
                                                        localStorage.setItem('profile', JSON.stringify(profile));
                                                        localStorage.setItem('analysis', JSON.stringify(analysis));
                                                        window.location.href = 'quiz.html';
                                                    }} className="text-xs bg-secondary hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg font-medium transition-colors shadow-sm">
                                                        Assess Proficiency
                                                    </button>
                                                )}
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {profile.skills.length === 0 ? <span className="text-slate-500 italic">No skills extracted.</span> : null}
                                                {profile.skills.map(skill => {
                                                    const level = skillLevels[skill];
                                                    const isVerified = !!level;
                                                    return (
                                                        <span key={skill} className={`px-3 py-1.5 rounded-lg text-sm font-medium border flex items-center gap-1.5 transition-all ${
                                                            isVerified 
                                                                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-sm' 
                                                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                                                        }`}>
                                                            {isVerified && <i className="fa-solid fa-circle-check text-xs"></i>}
                                                            {skill} {isVerified && `(${level})`}
                                                        </span>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {/* Missing Skills */}
                                        <div className="glass-panel p-6 rounded-2xl">
                                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                                <i className="text-amber-500 w-5 h-5 fa-solid fa-circle-exclamation"></i>
                                                Missing Requirements
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {analysis.missing_skills.length === 0 ? <span className="text-slate-500 italic">You meet all requirements!</span> : null}
                                                {analysis.missing_skills.map(skill => (
                                                    <span key={skill} className="px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-500 text-sm font-medium border border-amber-500/20">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Recommendations */}
                                    <div className="glass-panel p-6 rounded-2xl slide-up delay-200">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="text-xl font-bold flex items-center gap-2">
                                                <i className="text-primary w-6 h-6 fa-solid fa-map-location-dot"></i>
                                                Personalized Learning Path
                                            </h3>
                                            <button onClick={() => setView('learning_path')} className="text-sm text-primary hover:text-indigo-400 font-medium">View Full Path &rarr;</button>
                                        </div>

                                        {analysis.recommendations.length === 0 ? (
                                            <div className="text-center p-8 bg-slate-800/50 rounded-xl border border-slate-700">
                                                <i className="w-12 h-12 text-secondary mx-auto mb-3 fa-solid fa-champagne-glasses"></i>
                                                <p className="text-lg font-medium">You're ready to apply!</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                {analysis.recommendations.map((rec, i) => (
                                                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-primary transition-colors group">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 rounded-lg bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">
                                                                {i + 1}
                                                            </div>
                                                            <div>
                                                                <h4 className="font-semibold text-lg group-hover:text-primary transition-colors">{rec.course}</h4>
                                                                <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                                                                    <i className="w-4 h-4 fa-solid fa-book-open"></i> {rec.type} &bull;
                                                                    <i className="w-4 h-4 ml-1 fa-solid fa-clock"></i> {rec.duration}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <button onClick={() => { setActiveCourse(rec); setView('course'); }} className="hidden sm:block px-4 py-2 rounded-lg bg-white dark:bg-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors shadow-sm border border-slate-200 dark:border-slate-600">
                                                            Start Now
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}



                {view === "learning_path" && profile && analysis && (
                    <div className="slide-up max-w-4xl mx-auto mt-8 space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-3xl font-bold flex items-center gap-3">
                                <i className="text-primary w-8 h-8 fa-solid fa-graduation-cap"></i>
                                Your Learning Journey
                            </h2>
                            <button onClick={() => setView('dashboard')} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                                &larr; Back to Dashboard
                            </button>
                        </div>

                        {/* Growth Projection Section */}
                        <div className="glass-panel p-6 rounded-2xl">
                            <h3 className="text-xl font-bold mb-4">Projected Growth</h3>
                            <div className="flex flex-col md:flex-row items-center gap-4 mb-2">
                                <div className="flex-1 w-full">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm font-medium">Current Match</span>
                                        <span className="text-sm font-medium">{analysis.match_score}%</span>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                                        <div className="bg-primary h-3 rounded-full transition-all duration-1000" style={{ width: `${analysis.match_score}%` }}></div>
                                    </div>
                                </div>
                                <i className="hidden md:block text-slate-400 w-6 h-6 my-4 fa-solid fa-arrow-right"></i>
                                <div className="flex-1 w-full">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm font-medium text-secondary">Projected Match</span>
                                        <span className="text-sm font-medium text-secondary">100%</span>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                                        <div className="bg-secondary h-3 rounded-full transition-all duration-1000" style={{ width: `100%` }}></div>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm text-slate-500 mt-6">Complete the courses below to acquire your missing skills and become fully qualified for the <strong>{targetRole}</strong> role.</p>
                        </div>

                        {/* Courses List */}
                        <div className="space-y-6">
                            {analysis.recommendations.map((rec, i) => (
                                <div key={i} className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row gap-6 hover:border-primary/50 transition-colors">
                                    <div className="md:w-1/3 bg-slate-800 rounded-xl overflow-hidden relative group cursor-pointer border border-slate-700">
                                        <img src={`https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&q=80`} alt="Course Thumbnail" className="w-full h-48 md:h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center text-white backdrop-blur-sm group-hover:scale-110 transition-transform shadow-lg">
                                                <i className="w-6 h-6 ml-1 fa-solid fa-play"></i>
                                            </div>
                                        </div>
                                        <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white font-medium">
                                            12:45
                                        </div>
                                    </div>
                                    <div className="md:w-2/3 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="text-xl font-bold text-slate-900 dark:text-white">{rec.course}</h4>
                                                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20">Module {i + 1}</span>
                                            </div>
                                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Learn the fundamentals and advanced concepts of {rec.skill.toUpperCase()} to bridge your skill gap and become a competitive candidate.</p>

                                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400 mb-6 bg-slate-100 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                                                <span className="flex items-center gap-2"><i className="w-4 h-4 text-primary fa-solid fa-clock"></i> {rec.duration}</span>
                                                <span className="flex items-center gap-2"><i className="w-4 h-4 text-secondary fa-solid fa-video"></i> 14 Lessons</span>
                                                <span className="flex items-center gap-2"><i className="w-4 h-4 text-amber-500 fa-solid fa-file-lines"></i> 5 Resources</span>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            <button onClick={() => { setActiveCourse(rec); setView('course'); }} className="flex-1 bg-primary hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl font-medium transition-colors flex justify-center items-center gap-2 shadow-lg shadow-primary/20">
                                                <i className="w-5 h-5 fa-solid fa-circle-play"></i> Start Module
                                            </button>
                                            <button className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white px-4 py-2.5 rounded-xl font-medium transition-colors flex justify-center items-center gap-2 border border-slate-300 dark:border-slate-600">
                                                <i className="w-5 h-5 fa-solid fa-arrow-up-right-from-square"></i> Resources
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {view === "course" && profile && activeCourse && (
                    <div className="slide-up max-w-6xl mx-auto mt-8 space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-3xl font-bold flex items-center gap-3">
                                <i className="text-primary w-8 h-8 fa-solid fa-book-open"></i>
                                {activeCourse.course}
                            </h2>
                            <button onClick={() => setView('learning_path')} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                                &larr; Back to Learning Path
                            </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-6">
                                {/* Video Player Placeholder */}
                                <div className="w-full aspect-video bg-slate-900 rounded-2xl overflow-hidden relative shadow-xl border border-slate-800">
                                    <img src={`https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1000&q=80`} className="w-full h-full object-cover opacity-40" alt="Video thumbnail" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center text-white backdrop-blur-sm shadow-[0_0_30px_rgba(79,70,229,0.5)] cursor-pointer hover:scale-110 transition-transform">
                                            <i className="w-8 h-8 ml-2 fa-solid fa-play text-2xl"></i>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex justify-between items-center text-white">
                                        <div className="flex gap-4 items-center">
                                            <i className="fa-solid fa-pause cursor-pointer hover:text-primary transition-colors"></i>
                                            <i className="fa-solid fa-volume-high cursor-pointer hover:text-primary transition-colors"></i>
                                            <span className="text-sm font-medium text-slate-300">02:14 / 12:45</span>
                                        </div>
                                        <div className="flex gap-4 items-center">
                                            <i className="fa-solid fa-closed-captioning cursor-pointer hover:text-primary transition-colors"></i>
                                            <i className="fa-solid fa-gear cursor-pointer hover:text-primary transition-colors"></i>
                                            <i className="fa-solid fa-expand cursor-pointer hover:text-primary transition-colors"></i>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass-panel p-6 rounded-2xl">
                                    <h3 className="text-xl font-bold mb-4">Module Overview</h3>
                                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                                        In this comprehensive module, you will dive deep into the core principles of <strong>{activeCourse.skill.toUpperCase()}</strong>.
                                        By the end of this session, you'll be able to confidently apply these concepts in real-world scenarios. We'll cover everything from fundamental syntax to advanced patterns.
                                    </p>
                                </div>
                            </div>

                            <div className="lg:col-span-1 space-y-6">
                                <div className="glass-panel p-6 rounded-2xl">
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                        <i className="fa-solid fa-list-check text-secondary"></i> Course Content
                                    </h3>
                                    <div className="space-y-3">
                                        {[1, 2, 3, 4, 5].map(num => (
                                            <div key={num} className={`p-4 rounded-xl border transition-colors cursor-pointer ${num === 1 ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-primary/30'}`}>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <i className={`fa-solid ${num === 1 ? 'fa-circle-play text-primary' : (num === 2 ? 'fa-circle text-slate-400' : 'fa-lock text-slate-500')}`}></i>
                                                        <span className={`font-medium ${num === 1 ? '' : 'text-slate-700 dark:text-slate-300'}`}>Lesson {num}: {num === 1 ? 'Introduction' : 'Advanced Topics'}</span>
                                                    </div>
                                                    <span className="text-xs font-medium opacity-70">10:00</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

function RadarChart({ analysis, profile, targetRole, skillLevels }) {
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        if (!chartRef.current) return;

        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const allSkills = [...new Set([...analysis.matched_skills, ...analysis.missing_skills])];

        const ctx = chartRef.current.getContext('2d');

        const isDark = document.documentElement.classList.contains('dark');
        const textColor = isDark ? '#94a3b8' : '#64748b';
        const gridColor = isDark ? '#334155' : '#e2e8f0';

        chartInstance.current = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: allSkills.map(s => s.toUpperCase()),
                datasets: [
                    {
                        label: 'Target Requirement',
                        data: allSkills.map(() => 100),
                        backgroundColor: 'rgba(79, 70, 229, 0.2)',
                        borderColor: '#4f46e5',
                        pointBackgroundColor: '#4f46e5',
                        borderWidth: 2,
                    },
                    {
                        label: 'Your Proficiency',
                        data: allSkills.map(s => {
                            if (!analysis.matched_skills.includes(s)) return 20;
                            const level = skillLevels[s];
                            if (level === 'Expert') return 90;
                            if (level === 'Intermediate') return 60;
                            if (level === 'Beginner') return 30;
                            return 90; // Default if not assessed
                        }),
                        backgroundColor: 'rgba(16, 185, 129, 0.4)',
                        borderColor: '#10b981',
                        pointBackgroundColor: '#10b981',
                        borderWidth: 2,
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    r: {
                        angleLines: { color: gridColor },
                        grid: { color: gridColor },
                        pointLabels: {
                            color: textColor,
                            font: { family: 'Inter', size: 11, weight: '600' }
                        },
                        ticks: { display: false, max: 100, min: 0 }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: textColor, font: { family: 'Inter' } }
                    }
                }
            }
        });

        return () => {
            if (chartInstance.current) chartInstance.current.destroy();
        }
    }, [analysis, targetRole, skillLevels]); // Re-render when analysis, target role, or skill levels change

    return <canvas ref={chartRef}></canvas>;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
