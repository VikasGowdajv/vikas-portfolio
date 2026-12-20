import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  RESUME_LAB_PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildResumeHtml() {
  const skillsHtml = SKILL_CATEGORIES.map(
    (category) =>
      `<li><strong>${escapeHtml(category.title)}:</strong> ${escapeHtml(
        category.skills.join(', ')
      )}</li>`
  ).join('\n      ');

  const experienceHtml = EXPERIENCE_DATA.map(
    (exp) => `
    <div class="row">
      <span>${escapeHtml(exp.role)}: ${escapeHtml(exp.company)}</span>
      <span>${escapeHtml(exp.duration)}</span>
    </div>
    <ul>
      ${exp.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n      ')}
    </ul>`
  ).join('\n');

  const projectsHtml = RESUME_LAB_PROJECTS.map(
    (project) => `
    <div class="item-title">${escapeHtml(project.title)}</div>
    <ul>
      ${project.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('\n      ')}
    </ul>`
  ).join('\n');

  const educationHtml = EDUCATION_DATA.map(
    (edu, index) => `
    <div class="row"${index > 0 ? ' style="margin-top:6px;"' : ''}>
      <span>${escapeHtml(edu.degree)}</span>
      <span>${escapeHtml(edu.period)}</span>
    </div>
    <p>${escapeHtml(edu.institution)}</p>`
  ).join('\n');

  const certificationsHtml = CERTIFICATIONS_DATA.map(
    (cert) => `<li>${escapeHtml(cert.title)}</li>`
  ).join('\n      ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(PERSONAL_INFO.name)} - Resume</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Arial, Helvetica, sans-serif;
      color: #111827;
      line-height: 1.45;
      padding: 32px 40px;
      max-width: 820px;
      margin: 0 auto;
      font-size: 12.5px;
    }
    header { text-align: center; margin-bottom: 16px; border-bottom: 2px solid #1f2937; padding-bottom: 10px; }
    h1 { font-size: 22px; letter-spacing: 1px; margin-bottom: 6px; color: #0f172a; }
    .contact { font-size: 11.5px; color: #374151; }
    .contact a { color: #1d4ed8; text-decoration: none; }
    section { margin-bottom: 14px; }
    h2 {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: #0f172a;
      border-bottom: 1px solid #9ca3af;
      padding-bottom: 2px;
      margin-bottom: 7px;
    }
    p { margin-bottom: 6px; }
    ul { padding-left: 18px; margin-top: 3px; }
    li { margin-bottom: 3px; }
    .row { display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 2px; }
    .item-title { font-weight: bold; margin-top: 6px; margin-bottom: 2px; }
    @media print {
      body { padding: 14px 20px; }
      @page { margin: 12mm; }
    }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(PERSONAL_INFO.name.toUpperCase())}</h1>
    <div class="contact">
      Phone: ${escapeHtml(PERSONAL_INFO.phoneRaw)} | E-mail: <a href="mailto:${escapeHtml(PERSONAL_INFO.email)}">${escapeHtml(PERSONAL_INFO.email)}</a><br />
      LinkedIn: <a href="${escapeHtml(PERSONAL_INFO.linkedin)}">${escapeHtml(PERSONAL_INFO.linkedin)}</a><br />
      GitHub: <a href="${escapeHtml(PERSONAL_INFO.github)}">${escapeHtml(PERSONAL_INFO.github)}</a>
    </div>
  </header>

  <section>
    <h2>About Me</h2>
    <p>${escapeHtml(PERSONAL_INFO.resumeAbout)}</p>
  </section>

  <section>
    <h2>Internship Experience</h2>
    ${experienceHtml}
  </section>

  <section>
    <h2>Technical Skills</h2>
    <ul>
      ${skillsHtml}
    </ul>
  </section>

  <section>
    <h2>Projects</h2>
    ${projectsHtml}
  </section>

  <section>
    <h2>Education</h2>
    ${educationHtml}
  </section>

  <section>
    <h2>Certifications</h2>
    <ul>
      ${certificationsHtml}
    </ul>
  </section>

  <section>
    <h2>Additional Information</h2>
    <p><strong>Languages:</strong> ${escapeHtml(PERSONAL_INFO.languages.join(', '))}</p>
  </section>
</body>
</html>`;
}

export function downloadResume() {
  try {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) {
      return false;
    }

    printWindow.document.open();
    printWindow.document.write(buildResumeHtml());
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 300);
    return true;
  } catch (err) {
    console.error('Failed to open PDF resume:', err);
    return false;
  }
}
