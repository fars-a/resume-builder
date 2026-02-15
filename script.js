// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const generateBtn = document.getElementById('generateBtn');
const analyzeBtn = document.getElementById('analyzeBtn');
const resumePreview = document.getElementById('resumePreview');
const analysisResults = document.getElementById('analysisResults');

// --- Navigation Logic ---
function switchTab(targetId) {
    // Update Nav Links
    navLinks.forEach(link => {
        if (link.getAttribute('data-target') === targetId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Update Sections
    sections.forEach(section => {
        if (section.id === targetId) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });

    // Smooth scroll if needed (optional)
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event Listeners for Nav
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('data-target');
        switchTab(target);
    });
});

// --- Resume Builder Logic (Mock AI) ---
generateBtn.addEventListener('click', () => {
    const prompt = document.getElementById('userPrompt').value.trim();
    
    if (!prompt) {
        alert('Please enter a description about yourself first.');
        return;
    }

    // Show Loading State
    generateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
    generateBtn.disabled = true;

    // Simulate AI Delay
    setTimeout(() => {
        const generatedResume = generateMockResume(prompt);
        renderResume(generatedResume);
        
        // Reset Button
        generateBtn.innerHTML = '<i class="fa-solid fa-bolt"></i> Generate Resume';
        generateBtn.disabled = false;
    }, 1500);
});

function generateMockResume(prompt) {
    // In a real app, this would call an API (OpenAI/Gemini)
    // Here we parse simple keywords or just return a template with the prompt content
    
    return {
        name: "Alex Doe", // Mock name
        title: "Professional",
        summary: prompt.length > 50 ? prompt : "A dedicated professional seeking new opportunities. " + prompt,
        experience: [
            {
                role: "Senior Associate",
                company: "Tech Solutions Inc.",
                date: "2021 - Present",
                desc: "Led a team of 5 developers. Improved system efficiency by 20%."
            },
            {
                role: "Junior Developer",
                company: "WebCorp",
                date: "2018 - 2021",
                desc: "Developed responsive websites and maintained legacy codebases."
            }
        ],
        skills: ["Communication", "Leadership", "Problem Solving", "Strategic Planning"]
    };
}

function renderResume(data) {
    const html = `
        <div class="resume-preview-content">
            <div class="resume-header">
                <h1>${data.name}</h1>
                <p><strong>${data.title}</strong></p>
                <p>email@example.com | (555) 123-4567</p>
            </div>
            
            <div class="resume-section">
                <h3><i class="fa-solid fa-user"></i> Professional Summary</h3>
                <p>${data.summary}</p>
            </div>

            <div class="resume-section">
                <h3><i class="fa-solid fa-briefcase"></i> Experience</h3>
                ${data.experience.map(exp => `
                    <div class="resume-item">
                        <div class="resume-item-header">
                            <span>${exp.role}, ${exp.company}</span>
                            <span>${exp.date}</span>
                        </div>
                        <p>${exp.desc}</p>
                    </div>
                `).join('')}
            </div>

            <div class="resume-section">
                <h3><i class="fa-solid fa-lightbulb"></i> Skills</h3>
                <p>${data.skills.join(' • ')}</p>
            </div>
        </div>
    `;
    
    resumePreview.innerHTML = html;
}

// --- ATS Analyzer Logic (Mock) ---
analyzeBtn.addEventListener('click', () => {
    const resumeText = document.getElementById('resumeText').value.trim();
    const jobDesc = document.getElementById('jobDescription').value.trim();

    if (!resumeText || !jobDesc) {
        alert('Please provide both your resume text and the job description.');
        return;
    }

    // Show Loading
    analyzeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing...';
    analyzeBtn.disabled = true;

    setTimeout(() => {
        const result = analyzeATS(resumeText, jobDesc);
        renderAnalysis(result);

        analyzeBtn.innerHTML = '<i class="fa-solid fa-check-double"></i> Analyze Match';
        analyzeBtn.disabled = false;
    }, 1500);
});

function analyzeATS(resume, jd) {
    // Simple mock logic: Check for keyword overlap length
    // In reality, this would use TF-IDF or vector embeddings
    
    // Simulate a score between 60 and 95
    const randomScore = Math.floor(Math.random() * (95 - 60 + 1)) + 60;
    
    return {
        score: randomScore,
        missingKeywords: ["Project Management", "Agile", "Python"], // Mock missing
        foundKeywords: ["Communication", "Leadership", "Analysis"],
        summary: "Your resume is a good match, but missing a few technical skills mentioned in the JD."
    };
}

function renderAnalysis(data) {
    let scoreClass = 'medium';
    if (data.score >= 80) scoreClass = 'good';
    if (data.score < 60) scoreClass = 'bad';

    const html = `
        <div class="analysis-content">
            <div class="score-circle ${scoreClass}">
                ${data.score}%
            </div>
            <h3 style="text-align: center; margin-bottom: 1rem;">ATS Match Score</h3>
            
            <div class="analysis-feedback">
                <p><strong>Feedback:</strong> ${data.summary}</p>
                
                <h4 style="margin-top: 1.5rem;">Missing Keywords:</h4>
                <ul>
                    ${data.missingKeywords.map(kw => `
                        <li><i class="fa-solid fa-triangle-exclamation status-warning"></i> Missing: <strong>${kw}</strong></li>
                    `).join('')}
                </ul>

                <h4 style="margin-top: 1rem;">Found Keywords:</h4>
                <ul>
                    ${data.foundKeywords.map(kw => `
                        <li><i class="fa-solid fa-check status-check"></i> Found: <strong>${kw}</strong></li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;

    analysisResults.innerHTML = html;
}
