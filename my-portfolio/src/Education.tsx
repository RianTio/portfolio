interface EducationItem {
  school: string;
  degree: string;
  period: string;
  grade?: string;
  highlights: string[];
  courseworkLabel: string;
  coursework: string[];
}

const educationList: EducationItem[] = [
  {
    school: "Singapore Management University",
    degree: "Bachelor of Science (Computer Science)",
    period: "Aug 2026 – Present",
    grade: "GPA: 3.48 / 4.00",
    highlights: [],
    courseworkLabel: "Relevant Modules",
    coursework: [
      "Programming Fundamentals (C Programming)",
      "Discrete Math",
      "Interactive Design Prototyping",
    ],
  },
  {
    school: "St Andrew's Junior College",
    degree: "Singapore-Cambridge GCE A Levels",
    period: "Jan 2022 – Dec 2023",
    grade: "Final Grade: ABB/A",
    highlights: ["SLEAD Activist", "Edusave Good Progress Award 2022"],
    courseworkLabel: "Subjects Taken",
    coursework: [
      "H2 Physics",
      "H2 Chemistry",
      "H2 Mathematics",
      "H1 Economics",
    ],
  },
];

function Education() {
  return (
    <section
      id="education"
      className="max-w-5xl mx-auto px-6 py-20 border-t border-darkgrey/20"
    >
      <h2 className="text-2xl sm:text-3xl font-bold mb-10">Education</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {educationList.map((edu) => (
          <div
            key={edu.degree}
            className="border border-darkgrey rounded-lg p-6 flex flex-col justify-between bg-nearwhite"
          >
            <div>
              {/* Date & Title */}
              <p className="text-xs text-darkgrey/60 mb-1">{edu.period}</p>
              <h3 className="text-xl font-bold leading-snug">{edu.degree}</h3>
              <p className="text-sm text-darkgrey/80 mt-0.5 mb-4">
                at {edu.school}
              </p>

              {/* Optional Grade */}
              {edu.grade && (
                <p className="text-sm font-medium mb-4">{edu.grade}</p>
              )}

              {/* Highlights / CCAs */}
              {edu.highlights.length > 0 && (
                <ul className="list-disc list-inside space-y-1 text-sm text-darkgrey/80 mb-5">
                  {edu.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Subjects / Modules as clean tags (matches your Projects cards) */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-darkgrey/60 mb-2">
                {edu.courseworkLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {edu.coursework.map((subject) => (
                  <span
                    key={subject}
                    className="text-xs px-2 py-1 border border-darkgrey/40 rounded-md"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
