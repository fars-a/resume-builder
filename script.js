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
let selectedTemplate = 'modern';

const templateCards = document.querySelectorAll('.template-card');
templateCards.forEach(card => {
    card.addEventListener('click', () => {
        // Remove active class from all
        templateCards.forEach(c => c.classList.remove('active'));
        // Add active to clicked
        card.classList.add('active');
        selectedTemplate = card.getAttribute('data-template');
    });
});

generateBtn.addEventListener('click', () => {
    const prompt = document.getElementById('userPrompt').value.trim();
    const jobDescription = document.getElementById('jobDescriptionInput').value.trim();

    if (!prompt) {
        alert('Please enter a description about yourself first.');
        return;
    }

    // Show Loading State
    generateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
    generateBtn.disabled = true;

    // Simulate AI Delay
    setTimeout(() => {
        const generatedResume = generateMockResume(prompt, jobDescription);
        renderResume(generatedResume, selectedTemplate);

        // Reset Button
        generateBtn.innerHTML = '<i class="fa-solid fa-bolt"></i> Generate Resume';
        generateBtn.disabled = false;
    }, 1500);
});

function generateMockResume(prompt, jd) {
    // 1. Parse User Prompt (Heuristic based)

    // Attempt to extract name (first 2-3 words if they look like a name, else generic)
    // Heuristic: If prompt starts with "I am [Name]", extract it.
    let name = "Alex Doe";
    const nameMatch = prompt.match(/I am ([A-Z][a-z]+ [A-Z][a-z]+)/);
    if (nameMatch) {
        name = nameMatch[1];
    }

    // Attempt to extract Role
    // Look for "as a [Role]" or "experience as [Role]"
    let title = "Professional";
    const roleMatch = prompt.match(/(?:as a|position of|title of) ([a-zA-Z\s]+?)(?:,|\.|with)/i);
    if (roleMatch) {
        title = capitalize(roleMatch[1].trim());
    }

    // Attempt to extract experience
    let experience = [
        {
            role: title,
            company: "Recent Company",
            date: "2022 - Present",
            desc: "Leveraged skills to drive business growth and innovation."
        }
    ];

    // Attempt to extract Skills (look for comma separated words after "skills", "technologies", "proficient in")
    let skills = ["Communication", "Leadership", "Problem Solving"];
    const skillKeywords = /(?:skills|technologies|proficient in|knows|knowledge of)[:\s]+(.*?)(?:\.|;|$)/i;
    const skillMatch = prompt.match(skillKeywords);

    if (skillMatch) {
        // Split by comma or 'and'
        const extracted = skillMatch[1].split(/,| and /).map(s => s.trim()).filter(s => s.length > 0);
        if (extracted.length > 0) {
            skills = extracted.map(capitalize);
        }
    }

    // 2. Parse Job Description (if provided) & Tailor
    let summary = prompt.length > 50 ? prompt : `A dedicated ${title} with a proven track record.`;

    if (jd) {
        // Extract keywords from JD to "tailor" the resume
        // Simple logic: Find words in JD that are also in our known "tech buzzwords" list (mocked)
        // Or just finding common technical terms.

        // For this mock, let's extract capitalized words from JD as potential "keywords"
        // and if the user also has them (fuzzy match), highlight them.
        // Also, add a "Tailored Summary" prefix.

        summary = `Targeting the position described, bringing relevant expertise. ${summary}`;

        // Mock suggestion: If user doesn't have a skill mentioned in JD, maybe add it as "Learning"? 
        // For now, let's just ensure relevant skills from prompt are top of the list.
    }

    // 3. Construct Data Object
    return {
        name: name,
        title: title,
        summary: summary,
        experience: experience,
        skills: skills,
        jdContext: jd // Pass for rendering highlights if needed
    };
}

function capitalize(str) {
    return str.replace(/\b\w/g, c => c.toUpperCase());
}

function renderResume(data, template) {
    // Basic logic to highlight skills found in JD
    const processedSkills = data.skills.map(skill => {
        // If skill is found in JD (case insensitive), mark it
        if (data.jdContext && data.jdContext.toLowerCase().includes(skill.toLowerCase())) {
            return `<strong>${skill} <i class="fa-solid fa-check" style="font-size: 0.7em; color: var(--primary-color);"></i></strong>`;
        }
        return skill;
    });

    const html = `
        <div class="resume-preview-content ${template}">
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
                <p>${processedSkills.join(' • ')}</p>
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
