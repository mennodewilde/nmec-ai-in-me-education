// Self-contained GitHub Pages dataset (Option 2: shareable sources only)
window.NMEC_DEFAULT_DATA = {
  "meta": {
    "title": "AI in Mechanical Engineering Education",
    "subtitle": "NMEC Interactive Synthesis & Position Paper Workspace",
    "shortTag": "NMEC SYMPOSIUM · 18 NOVEMBER 2026 · UTRECHT",
    "organisation": "Netherlands Mechanical Engineering Council (NMEC) / Raad voor de Werktuigbouwkunde",
    "lastUpdated": "2026-12-08",
    "version": "1.0-draft",
    "statusNotice": "Living editorial workspace synthesizing all five Rotating Tables and the MIT AI Committee Report (Aug 2026). Items are explicitly labelled by evidence status to prevent false consensus prior to formal NMEC adoption.",
    "overarchingThesis": "AI is shifting mechanical engineering from routine task execution toward problem framing, physical validation, and accountable human judgement. Mechanical Engineering education must therefore expand inquiry, experimentation, and authentic practice—while deliberately safeguarding the foundational mastery, productive struggle, and human learning communities through which engineers develop.",
    "overarchingThesisStatus": "editorial",
    "overarchingThesisSource": {
      "sourceId": "STORYLINE",
      "anchor": "Editorial synthesis across RT1–RT5, Storyline Rev2 & MIT Report §2.4, §2.7"
    },
    "narrativeChain": [
      {
        "id": "rt1",
        "label": "1. Practice",
        "sub": "Future Engineer Capabilities"
      },
      {
        "id": "rt2",
        "label": "2. Curriculum",
        "sub": "Foundations, AI & Applications"
      },
      {
        "id": "rt3",
        "label": "3. Learning Design",
        "sub": "Productive Struggle & Pedagogy"
      },
      {
        "id": "rt4",
        "label": "4. Assessment",
        "sub": "Evidence of Learning"
      },
      {
        "id": "rt5",
        "label": "5. Implementation",
        "sub": "Staff, Tools & Governance"
      }
    ]
  },
  "sources": {
    "RT1_PDF": {
      "id": "RT1_PDF",
      "code": "RT1-PDF",
      "title": "Table 1 Bilingual Synthesis & 40 Post-it Transcription",
      "category": "Rotating Table 1",
      "relPath": "sources/RT1_Top5_Future_ME_Skills_Bilingual.pdf",
      "format": "PDF (6 pp.)",
      "reliability": "Thematic post-it synthesis (40 handwritten notes transcribed + source photo). Thematic prioritisation, not a formal vote.",
      "internalOnly": false
    },
    "RT1_SLIDES": {
      "id": "RT1_SLIDES",
      "code": "RT1-PPT",
      "title": "Rotating Table 1 Briefing Slides — Practice",
      "category": "Rotating Table 1",
      "relPath": "sources/NMEC_RT1_Practice_Slides.pptx",
      "format": "PPTX",
      "reliability": "Official table framing, key question, and moderator/rapporteur assignment.",
      "internalOnly": false
    },
    "RT2_DOC": {
      "id": "RT2_DOC",
      "code": "RT2-DOC",
      "title": "Table 2 Workshop Summary — Curriculum (Part A & B)",
      "category": "Rotating Table 2",
      "relPath": "sources/RT2_Curriculum_Summary.docx",
      "format": "DOCX",
      "reliability": "Structured rapporteur notes including sticker counts (8/7/4), recommendations, and curriculum choices; unedited discussion notes.",
      "internalOnly": false,
      "previewPath": "sources/previews/RT2_Curriculum_Summary.html"
    },
    "RT2_SLIDES": {
      "id": "RT2_SLIDES",
      "code": "RT2-PPT",
      "title": "Rotating Table 2 Briefing Slides — Curriculum",
      "category": "Rotating Table 2",
      "relPath": "sources/NMEC_RT2_Curriculum_Slides.pptx",
      "format": "PPTX",
      "reliability": "Official table framing, key question, and moderator/rapporteur assignment.",
      "internalOnly": false
    },
    "RT3_REPORT": {
      "id": "RT3_REPORT",
      "code": "RT3-REP",
      "title": "Table 3 Integrated Workshop Report — Learning Design",
      "category": "Rotating Table 3",
      "relPath": "sources/RT3_LearningDesign_Integrated_Report.docx",
      "format": "DOCX",
      "reliability": "Audited 2-round synthesis cross-checked against Whisper transcripts and flipcharts F1–F4. Explicitly separates workshop outcomes from editorial proposals.",
      "internalOnly": false,
      "previewPath": "sources/previews/RT3_LearningDesign_Integrated_Report.html"
    },
    "RT3_SLIDES_REV": {
      "id": "RT3_SLIDES_REV",
      "code": "RT3-SLD",
      "title": "Table 3 Revised Results Slide — Learning Design",
      "category": "Rotating Table 3",
      "relPath": "sources/RT3_LearningDesign_Results_Revised.pptx",
      "format": "PPTX",
      "reliability": "Revised results slide aligning 3 core principles, 2 open issues, and 3 editorial action proposals.",
      "internalOnly": false
    },
    "RT3_R1_TXT": {
      "id": "RT3_R1_TXT",
      "code": "RT3-R1",
      "title": "Table 3 Raw Transcript — Round 1",
      "category": "Rotating Table 3",
      "relPath": "",
      "format": "TXT (Whisper)",
      "reliability": "Primary automated Whisper transcript of Round 1 (contains ASR artefacts; verify audio before verbatim quoting).",
      "internalOnly": true,
      "internalNote": "Excluded from public GitHub package (contains raw Whisper ASR transcript or participant names). Retained in the NMEC internal archive and available upon request."
    },
    "RT3_R2_TXT": {
      "id": "RT3_R2_TXT",
      "code": "RT3-R2",
      "title": "Table 3 Raw Transcript — Round 2",
      "category": "Rotating Table 3",
      "relPath": "",
      "format": "TXT (Whisper)",
      "reliability": "Primary automated Whisper transcript of Round 2 (line-numbered reference anchors; contains ASR artefacts).",
      "internalOnly": true,
      "internalNote": "Excluded from public GitHub package (contains raw Whisper ASR transcript or participant names). Retained in the NMEC internal archive and available upon request."
    },
    "RT3_F1": {
      "id": "RT3_F1",
      "code": "RT3-F1",
      "title": "Table 3 Flipchart F1 — Round 1 Post-its (IMG_9147)",
      "category": "Rotating Table 3",
      "relPath": "sources/RT3_Flipchart_F1_Round1_PostIts.jpg",
      "format": "JPEG Photo",
      "reliability": "Primary workshop photograph of initial observations and post-it clustering.",
      "internalOnly": false
    },
    "RT3_F2": {
      "id": "RT3_F2",
      "code": "RT3-F2",
      "title": "Table 3 Flipchart F2 — Draft Principles & Review Marks (IMG_9149)",
      "category": "Rotating Table 3",
      "relPath": "sources/RT3_Flipchart_F2_Draft_Principles.jpg",
      "format": "JPEG Photo",
      "reliability": "Primary photograph showing draft principles with green/red sticker feedback and marginal notes.",
      "internalOnly": false
    },
    "RT3_F3": {
      "id": "RT3_F3",
      "code": "RT3-F3",
      "title": "Table 3 Flipchart F3 — Additional Post-its (IMG_9146)",
      "category": "Rotating Table 3",
      "relPath": "sources/RT3_Flipchart_F3_PostIts_Detail.jpg",
      "format": "JPEG Photo",
      "reliability": "Primary photograph showing additional view of Round 1 post-it board.",
      "internalOnly": false
    },
    "RT3_F4": {
      "id": "RT3_F4",
      "code": "RT3-F4",
      "title": "Table 3 Flipchart F4 — Final Round 2 Headlines (IMG_9152)",
      "category": "Rotating Table 3",
      "relPath": "sources/RT3_Flipchart_F4_Final_Headlines.jpg",
      "format": "JPEG Photo",
      "reliability": "Primary photograph of the final three visible headline principles and closing concerns.",
      "internalOnly": false
    },
    "RT4_DOC": {
      "id": "RT4_DOC",
      "code": "RT4-DOC",
      "title": "Table 4 Workshop Summary — Rethinking Assessment",
      "category": "Rotating Table 4",
      "relPath": "sources/RT4_Assessment_Summary.docx",
      "format": "DOCX",
      "reliability": "Polished editorial synthesis (~30 participants) from AI transcripts of Sessions 1 & 2; recommendations are editorial synthesis, not formal votes.",
      "internalOnly": false,
      "previewPath": "sources/previews/RT4_Assessment_Summary.html"
    },
    "RT4_SLIDES": {
      "id": "RT4_SLIDES",
      "code": "RT4-PPT",
      "title": "Rotating Table 4 Briefing Slides — Assessment",
      "category": "Rotating Table 4",
      "relPath": "sources/NMEC_RT4_Assessment_Slides.pptx",
      "format": "PPTX",
      "reliability": "Official table framing, key question, and moderator/rapporteur assignment.",
      "internalOnly": false
    },
    "RT5_DOC": {
      "id": "RT5_DOC",
      "code": "RT5-DOC",
      "title": "Table 5 Uniform Output Summary — Implementation",
      "category": "Rotating Table 5",
      "relPath": "sources/RT5_Implementation_Summary.docx",
      "format": "DOCX",
      "reliability": "Completed uniform rapporteur output template (items 1–10) with explicit responsible actors.",
      "internalOnly": false,
      "previewPath": "sources/previews/RT5_Implementation_Summary.html"
    },
    "RT5_SLIDES": {
      "id": "RT5_SLIDES",
      "code": "RT5-PPT",
      "title": "Rotating Table 5 Briefing Slides — Implementation",
      "category": "Rotating Table 5",
      "relPath": "sources/NMEC_RT5_Implementation_Slides.pptx",
      "format": "PPTX",
      "reliability": "Official table framing, key question, and moderator/rapporteur assignment.",
      "internalOnly": false
    },
    "MIT_REPORT": {
      "id": "MIT_REPORT",
      "code": "MIT-2026",
      "title": "Report of MIT's Ad Hoc Committee on AI Use in Teaching, Learning, and Research Training (13 Aug 2026)",
      "category": "External Benchmark",
      "relPath": "sources/MIT_AI_Committee_Final_Report_Aug_2026.pdf",
      "format": "PDF (40 pp.)",
      "reliability": "External institutional benchmark from MIT (co-chairs E. Klopfer & S. Madden; includes ME Prof. Faez Ahmed, NMEC symposium keynote speaker). Includes 8 principles, 3 action areas, syllabus policy menu, and 3 surveys (N=1,002–8,200).",
      "internalOnly": false
    },
    "STORYLINE": {
      "id": "STORYLINE",
      "code": "SYMP-STR",
      "title": "NMEC Symposium Storyline Rev2 (incl. CAETS AI4EE & MIT Summaries)",
      "category": "Symposium Context",
      "relPath": "sources/NMEC_Symposium_Storyline_Rev2.docx",
      "format": "DOCX",
      "reliability": "Official pre-symposium framing document including schedule, keynote context (M. Fumarola, F. Ahmed), and Appendices A (AI4EE) & B (MIT).",
      "internalOnly": false,
      "previewPath": "sources/previews/NMEC_Symposium_Storyline_Rev2.html"
    },
    "AI4EE": {
      "id": "AI4EE",
      "code": "CAETS-26",
      "title": "CAETS AI4EE Report — AI in Engineering Education (2026)",
      "category": "External Benchmark",
      "relPath": "sources/CAETS_AI4EE_Report_2026.pdf",
      "format": "PDF",
      "reliability": "International engineering academies report on AI competencies, verification, and accreditation (summarized in Symposium Storyline Appendix A).",
      "internalOnly": false
    },
    "WO_BRAINSTORM": {
      "id": "WO_BRAINSTORM",
      "code": "PRE-WO",
      "title": "Pre-Symposium Brainstorm — Academic Universities (WO)",
      "category": "Symposium Context",
      "relPath": "",
      "format": "DOCX",
      "reliability": "Preparatory WO sessions (28 April & 11 May 2026) framing Bloom's taxonomy, AI Assessment Scale, and institutional perspectives.",
      "internalOnly": true,
      "internalNote": "Excluded from public GitHub package (contains raw Whisper ASR transcript or participant names). Retained in the NMEC internal archive and available upon request."
    },
    "HBO_BRAINSTORM": {
      "id": "HBO_BRAINSTORM",
      "code": "PRE-HBO",
      "title": "Pre-Symposium Brainstorm — Universities of Applied Sciences (HBO)",
      "category": "Symposium Context",
      "relPath": "",
      "format": "DOCX",
      "reliability": "Preparatory HBO sessions (16 & 18 June 2026) highlighting AI-ready vs. AI-proof education, staged learning, and industry alignment.",
      "internalOnly": true,
      "internalNote": "Excluded from public GitHub package (contains raw Whisper ASR transcript or participant names). Retained in the NMEC internal archive and available upon request."
    }
  },
  "themes": [
    {
      "id": "rt1",
      "number": 1,
      "shortName": "Practice",
      "title": "The AI-Equipped Mechanical Engineer",
      "keyQuestion": "How is AI changing engineering practice, and what should future mechanical engineers be able to do as a result?",
      "moderator": "Viktoria Houwing",
      "rapporteur": "Jan Withag",
      "maturityBadge": "Post-it Synthesis (40 notes)",
      "maturityLevel": "synthesized",
      "maturityNote": "Bilingual thematic synthesis of 40 handwritten post-its plus source photograph. Ordering reflects thematic clustering rather than a formal participant vote or adopted national competency profile.",
      "keyMessage": "Future engineers must do more than use AI. They must frame the right problem, validate the outcome, and remain accountable.",
      "keyMessageStatus": "workshop",
      "keyMessageSource": {
        "sourceId": "RT1_PDF",
        "anchor": "p. 1 (Core message)"
      },
      "pillars": [
        {
          "id": "rt1-p1",
          "title": "Critical engineering judgement & validation",
          "summary": "Independently assess AI outputs, interpret analyses, challenge assumptions, dare to argue against an AI outcome, and validate results via hand calculations, simulations, or complex physical tests.",
          "status": "workshop",
          "sourceId": "RT1_PDF",
          "sourceAnchor": "p. 2 (Skill #01); Post-its #08–11, #22, #30",
          "notes": ""
        },
        {
          "id": "rt1-p2",
          "title": "Problem framing & deliberate tool selection",
          "summary": "Shift from task execution to task preparation: ask the right engineering questions, specify design requirements and constraints, and deliberately choose among AI, simulation, analytical calculation, and physical experiment.",
          "status": "workshop",
          "sourceId": "RT1_PDF",
          "sourceAnchor": "p. 2 (Skill #02); Post-its #03, #04, #14, #18, #25, #39",
          "notes": ""
        },
        {
          "id": "rt1-p3",
          "title": "Strong ME foundations with T-shaped specialist depth",
          "summary": "Combine solid mathematics, physics, and mechanical engineering fundamentals with broad design literacy and deeper specialisation in at least one domain.",
          "status": "workshop",
          "sourceId": "RT1_PDF",
          "sourceAnchor": "p. 2 (Skill #03); Post-its #05, #06, #15, #29, #33, #38",
          "notes": ""
        },
        {
          "id": "rt1-p4",
          "title": "Practical AI & digital fluency",
          "summary": "Effectively use prompting, coding, AI-supported simulation/modelling, analysis, and reporting—and guide others (e.g. company management) in making AI-related decisions.",
          "status": "workshop",
          "sourceId": "RT1_PDF",
          "sourceAnchor": "p. 2 (Skill #04); Post-its #18, #19, #24, #26, #28, #32",
          "notes": ""
        },
        {
          "id": "rt1-p5",
          "title": "Responsible & communicative professional practice",
          "summary": "Work safely with confidential/classified company data, weigh negative impacts (energy/power consumption, legal, copyright, ethics) against workflow gains, set boundaries, and communicate design decisions clearly.",
          "status": "workshop",
          "sourceId": "RT1_PDF",
          "sourceAnchor": "p. 2 (Skill #05); Post-its #01, #23, #27, #31, #36, #37",
          "notes": ""
        }
      ],
      "shifts": {
        "remain": [
          {
            "text": "Physics, mathematics, and core ME domain fundamentals remain indispensable to verify outputs.",
            "status": "workshop",
            "sourceId": "RT1_PDF",
            "sourceAnchor": "Post-its #05, #33, #38"
          },
          {
            "text": "Hands-on validation, creative & critical thinking, and human teamwork/client communication.",
            "status": "workshop",
            "sourceId": "RT1_PDF",
            "sourceAnchor": "Post-its #01, #12, #16, #20, #34, #35"
          }
        ],
        "change": [
          {
            "text": "Engineering focus shifts from task execution toward task preparation, constraint setup, and verification.",
            "status": "workshop",
            "sourceId": "RT1_PDF",
            "sourceAnchor": "Post-it #03"
          },
          {
            "text": "Physical testing becomes more complex: simple checks go to numerical/AI tools, while physical labs validate complex AI outcomes.",
            "status": "workshop",
            "sourceId": "RT1_PDF",
            "sourceAnchor": "Post-it #22"
          }
        ],
        "add": [
          {
            "text": "System-requirement specification via prompting and iterative dialogue with AI to improve designs.",
            "status": "workshop",
            "sourceId": "RT1_PDF",
            "sourceAnchor": "Post-its #18, #26"
          },
          {
            "text": "Handling classified company data safely and advising management on AI-related trade-offs.",
            "status": "workshop",
            "sourceId": "RT1_PDF",
            "sourceAnchor": "Post-its #27, #31, #32"
          }
        ],
        "reduce": [
          {
            "text": "Routine executive design and repetitive calculation tasks delegated to AI/numerical tools.",
            "status": "workshop",
            "sourceId": "RT1_PDF",
            "sourceAnchor": "Post-its #03, #15, #22"
          }
        ]
      },
      "tensions": [
        {
          "id": "rt1-t1",
          "title": "Broad T-shaped fluency vs. deep ME specialisation",
          "description": "Participants call simultaneously for broader problem-framing, AI fluency, and communication AND deeper specialisation in a specific ME topic—raising programme-space trade-offs across HBO and WO.",
          "status": "contested",
          "sourceId": "RT1_PDF",
          "sourceAnchor": "Post-its #06, #15, #29"
        },
        {
          "id": "rt1-t2",
          "title": "Faster AI workflows vs. environmental, IP & confidentiality risks",
          "description": "Engineers must weigh speed and knowledge gains against power consumption, legal/copyright exposure, and classified industrial data protection.",
          "status": "contested",
          "sourceId": "RT1_PDF",
          "sourceAnchor": "Post-its #27, #31, #37"
        }
      ],
      "mitLinks": [
        {
          "id": "rt1-m1",
          "mitSection": "§2.7 (p. 7)",
          "mitTitle": "Augmentation not automation ('pro-learner' AI)",
          "relation": "Reinforces",
          "insight": "Draws on MIT economists Acemoglu, Autor & Johnson: AI should help humans tackle harder tasks and build new expertise rather than deskill or replace human judgement.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§2.7, p. 7"
        },
        {
          "id": "rt1-m2",
          "mitSection": "§3.1.3 (p. 13)",
          "mitTitle": "'Tinkerers and doers' & Mens et Manus",
          "relation": "Reinforces",
          "insight": "Cites Harvard economist R. Sadun: those who thrive in the AI era translate ideas rapidly into action and revise intuition through experimentation and validation—directly mirroring RT1 post-it #22.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.1.3, p. 13"
        },
        {
          "id": "rt1-m3",
          "mitSection": "§3.2.4 (p. 21) & App. C.3 (p. 38)",
          "mitTitle": "Effective, responsible & ethical AI — and the preparation gap",
          "relation": "Extends / Evidence",
          "insight": "Separates effective use (specify, verify, spot hallucinations), responsible use (augmentation vs. automation, disclosure), and ethical use (IP, bias, energy). MIT survey shows 70% of students see AI as vital for careers, yet only 25% feel adequately prepared.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.2.4, p. 21; App. C.3, p. 38"
        }
      ],
      "actions": [
        {
          "id": "rt1-a1",
          "title": "Translate the 5 capability clusters into observable HBO/WO exit profiles",
          "description": "Use RT1's five capability clusters as a bridge to curriculum and assessment design—explicitly validating differences between HBO (applied design/industry integration) and WO (theoretical/meta-engineering depth).",
          "actors": [
            "Programme Teams",
            "Workfield Partners",
            "NMEC"
          ],
          "firstStep": "Validate the 5 post-it clusters with industry advisory boards and KIVI before formalising national capability language.",
          "status": "editorial",
          "sourceId": "RT1_PDF",
          "sourceAnchor": "p. 1–2 (Editorial proposal derived from RT1 synthesis & Storyline Rev2)"
        }
      ],
      "visualArtifacts": [],
      "primarySources": [
        "RT1_PDF",
        "RT1_SLIDES",
        "AI4EE",
        "MIT_REPORT"
      ]
    },
    {
      "id": "rt2",
      "number": 2,
      "shortName": "Curriculum",
      "title": "Curriculum: Foundations, AI & Applications",
      "keyQuestion": "What engineering foundations and AI knowledge, tools and applications should be part of the Mechanical Engineering curriculum?",
      "moderator": "Raf van de Plas",
      "rapporteur": "Antonis Vakis",
      "maturityBadge": "Rapporteur Notes + Sticker Tallies",
      "maturityLevel": "notes",
      "maturityNote": "Structured notes from Part A & B including sticker votes (Fundamental understanding: 8; Group dynamics: 7; Effective use of AI: 4). Contains raw discussion points and explicit disagreements; not yet editorially harmonized.",
      "keyMessage": "Safeguard core engineering fundamentals via dedicated non-AI blocks, rebuild collaborative group dynamics, and teach high-level conceptual engineering and constraint-driven AI use.",
      "keyMessageStatus": "editorial",
      "keyMessageSource": {
        "sourceId": "RT2_DOC",
        "anchor": "Part B — Recommendations & Curriculum Choices"
      },
      "pillars": [
        {
          "id": "rt2-p1",
          "title": "Non-AI foundational blocks (8 stickers)",
          "summary": "Ensure students attain genuine fundamental understanding of how the physical world works through dedicated non-AI blocks—potentially agreeing on core fundamentals nationally (Body of Knowledge & Skills / BOKS).",
          "status": "workshop",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part A Conclusions; Part B Voting (8) & Rec. 1",
          "notes": ""
        },
        {
          "id": "rt2-p2",
          "title": "Rebuild group dynamics & social communication (7 stickers)",
          "summary": "Counteract the dissolution of the social fabric of learning (students interacting more with AI than peers) by increasing interdependent group work, training staff/students in teamwork, and experimenting with integrated courses (e.g. TU Delft 15 ECTS, Fontys gamified clusters).",
          "status": "workshop",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part A 'Add: social skills'; Part B Voting (7) & Rec. 2",
          "notes": ""
        },
        {
          "id": "rt2-p3",
          "title": "Effective, constraint-driven AI literacy (4 stickers)",
          "summary": "Teach students how to specify constraints and requirements, prompt effectively, choose the right AI/engineering tool for the job, verify outcomes, and evaluate ethical implications—noting traditional ML courses are not the same as modern AI fluency.",
          "status": "workshop",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part B 'What to add', Voting (4) & Rec. 3",
          "notes": ""
        },
        {
          "id": "rt2-p4",
          "title": "Elevate from syntax & button-pushing to conceptual mastery",
          "summary": "Shift from low-level coding syntax toward algorithmic/computational thinking (e.g. pseudocode in exams), and from CAD button-pushing (e.g. SolidWorks mechanics) toward spatial conceptualisation, hand sketching, and inter-tool data exchange.",
          "status": "workshop",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part A 'Out: learning tasks'; Curriculum Choices #4",
          "notes": ""
        },
        {
          "id": "rt2-p5",
          "title": "Accelerated iterative prototyping & experimental validation",
          "summary": "Use AI-enabled digital twins, rapid simulations, and cheap physical prototypes to iterate faster ('fail 9 times, succeed on the 10th') paired with lab validation and real industry cases—while staying mindful of resource costs.",
          "status": "workshop",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part A 'Make things fast'; Part B; Curriculum Choices #5",
          "notes": ""
        }
      ],
      "shifts": {
        "remain": [
          {
            "text": "Fundamental understanding of engineering physics, mechanics, and how the world works (protected in non-AI blocks).",
            "status": "workshop",
            "sourceId": "RT2_DOC",
            "sourceAnchor": "Part A Conclusions; Part B #1"
          },
          {
            "text": "Experimental lab time for physical validation and real industry problem cases.",
            "status": "workshop",
            "sourceId": "RT2_DOC",
            "sourceAnchor": "Part B 'What to add'"
          }
        ],
        "change": [
          {
            "text": "Programming education shifts from manual syntax writing to algorithmic thinking, pseudocode, and AI-assisted coding.",
            "status": "workshop",
            "sourceId": "RT2_DOC",
            "sourceAnchor": "Part A lines 7–9, 27–28"
          },
          {
            "text": "CAD/drawing shifts away from tool-specific button mechanics toward spatial conceptualisation and sketching.",
            "status": "workshop",
            "sourceId": "RT2_DOC",
            "sourceAnchor": "Part A lines 29–31"
          },
          {
            "text": "Course structures move toward larger integrated team modules (e.g. TU Delft 5×3 ECTS → 1×15 ECTS).",
            "status": "workshop",
            "sourceId": "RT2_DOC",
            "sourceAnchor": "Part B #2 Group dynamics"
          }
        ],
        "add": [
          {
            "text": "Prompting with engineering specifications, constraints, requirements, tool selection, and output verification.",
            "status": "workshop",
            "sourceId": "RT2_DOC",
            "sourceAnchor": "Part B 'What to add' & #3"
          },
          {
            "text": "Structured training on group dynamics, peer feedback, and philosophy/ethics of AI using freed-up curriculum time.",
            "status": "workshop",
            "sourceId": "RT2_DOC",
            "sourceAnchor": "Part A lines 48–55; Part B #2"
          }
        ],
        "reduce": [
          {
            "text": "Repetitive low-level tasks superseded by AI (syntax drills, routine CAD operations) and isolated individual assignments easily bypassed with AI.",
            "status": "workshop",
            "sourceId": "RT2_DOC",
            "sourceAnchor": "Part A lines 26–30, 41"
          }
        ]
      },
      "tensions": [
        {
          "id": "rt2-t1",
          "title": "Top-down fundamentals first vs. bottom-up rapid prototyping",
          "description": "Some advocated building physical prototypes quickly and working backwards ('students want to play', fail 9 times); others strongly disagreed: 'Being empirical without the knowledge doesn't say much'—and rapid prototyping may skip essential curriculum concepts or consume excessive resources.",
          "status": "contested",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part A lines 11–25"
        },
        {
          "id": "rt2-t2",
          "title": "Defining national fundamentals (BOKS) & HBO vs. WO balance",
          "description": "Broad call to define core fundamentals nationally, yet uncertainty on how to reach agreement—plus differing room for electives and distinct emphases between WO (meta-engineering) and HBO (human aspect & industry co-creation).",
          "status": "contested",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part B lines 60–62, 75–82"
        },
        {
          "id": "rt2-t3",
          "title": "Grading the student vs. grading their paid AI tool",
          "description": "Unequal student access to premium AI tools raises fairness concerns; participants even debated whether tuition/institutional fees should cover uniform access to level the playing field.",
          "status": "contested",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part B 'Financial considerations' lines 70–72"
        }
      ],
      "mitLinks": [
        {
          "id": "rt2-m1",
          "mitSection": "§2.5 (p. 6) & §3.1.1 (p. 11)",
          "mitTitle": "Backward design & revisiting course goals",
          "relation": "Extends / Tool",
          "insight": "Recommends 'backward design': start by defining what students must know, do, and value—not whether to ban AI—explicitly asking whether writing complex programs by hand remains a core goal for all students.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§2.5, p. 6; §3.1.1, p. 11"
        },
        {
          "id": "rt2-m2",
          "mitSection": "§3.1.3 (p. 12–13) & §3.1.10 (p. 18)",
          "mitTitle": "Ambitious experiential projects & 'AI Light' / 'AI Heavy' pathways",
          "relation": "Extends / Tool",
          "insight": "Notes AI enables far more ambitious capstone projects (e.g. near production-quality builds in one term) and suggests coordinated curricular experiments including rigorous 'AI Light' and 'AI Heavy' course variants.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.1.3, p. 12–13; §3.1.10, p. 18"
        },
        {
          "id": "rt2-m3",
          "mitSection": "§3.2.4 (p. 21)",
          "mitTitle": "'AI-I-M' (AI Intensive in the Major) courses",
          "relation": "Extends / Tool",
          "insight": "Proposes discipline-specific 'AI Intensive in the Major' modules and capstone AI reflection components to embed AI fluency directly into engineering practice rather than generic add-ons.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.2.4, p. 21"
        }
      ],
      "actions": [
        {
          "id": "rt2-a1",
          "title": "Protect core ME fundamentals with explicit non-AI course blocks",
          "description": "Define and safeguard essential mechanics, maths, physics, and algorithmic fundamentals in non-AI blocks so students can critically evaluate and validate AI outputs; explore shared national BOKS alignment.",
          "actors": [
            "Programme Teams",
            "NMEC"
          ],
          "firstStep": "Audit existing bachelor core courses to designate non-AI foundational milestones.",
          "status": "workshop",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part B Recommendations #1 & Curriculum Choices #1"
        },
        {
          "id": "rt2-a2",
          "title": "Redesign team projects to require genuine human interdependence",
          "description": "Expand interdependent group assignments, train staff and students in group dynamics/peer feedback, and structure tasks (e.g. complementary roles or shared tools) so AI cannot replace peer collaboration.",
          "actors": [
            "Programme Teams",
            "Course Teams"
          ],
          "firstStep": "Exchange proven Dutch models (TU Delft 15 ECTS module, Fontys gamified team clusters) via NMEC.",
          "status": "workshop",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part B Recommendations #2 & #2 Group dynamics"
        },
        {
          "id": "rt2-a3",
          "title": "Integrate constraint-driven prompting, tool selection & AI ethics into ME courses",
          "description": "Replace superseded syntax/button drills with higher-level conceptual engineering, specification/prompting skills, tool-choice judgement, and AI ethics discussions.",
          "actors": [
            "Course Teams",
            "Programme Teams"
          ],
          "firstStep": "Embed an 'AI tool selection + constraint specification + verification' rubric into one flagship design course per year.",
          "status": "workshop",
          "sourceId": "RT2_DOC",
          "sourceAnchor": "Part B Recommendations #3 & Curriculum Choices #3–4"
        }
      ],
      "visualArtifacts": [],
      "primarySources": [
        "RT2_DOC",
        "RT2_SLIDES",
        "MIT_REPORT",
        "AI4EE"
      ]
    },
    {
      "id": "rt3",
      "number": 3,
      "shortName": "Learning Design",
      "title": "Learning Design: Productive Struggle & AI-Aware Pedagogy",
      "keyQuestion": "How should students learn to become AI-equipped engineers while developing deep engineering understanding?",
      "moderator": "Valerie Reiter",
      "rapporteur": "Menno de Wilde",
      "maturityBadge": "Audited 2-Round Report",
      "maturityLevel": "audited",
      "maturityNote": "Most thoroughly cross-checked table (Round 1 & 2 Whisper transcripts + 4 flipchart photos F1–F4). Round 2 did not complete a formal numerical vote on 3 actions; therefore the 3 principles reflect final flipchart F4 while the 3 actions are explicitly marked as editorial proposals.",
      "keyMessage": "AI must extend—not bypass—engineering learning.",
      "keyMessageStatus": "editorial",
      "keyMessageSource": {
        "sourceId": "RT3_SLIDES_REV",
        "anchor": "Slide 3 (Key Message) & RT3 Report §9"
      },
      "pillars": [
        {
          "id": "rt3-p1",
          "title": "Create a social learning ecosystem",
          "summary": "Make peer collaboration, teacher–student contact, safe constructive failure, belonging, and links to real engineering practice central to learning—not peripheral to AI tools. ('Sticky campus' was challenged as vague and broadened to a welcoming social-academic community.)",
          "status": "workshop",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "Executive Summary; §3.2; R2 lines 264–298, 840–1012; Flipchart F4",
          "notes": ""
        },
        {
          "id": "rt3-p2",
          "title": "Foster critical engineering thinking",
          "summary": "Require students to question assumptions, reason independently, explain mechanisms, and validate outputs physically or numerically—separating convincing AI-assisted deliverables from genuine understanding and transfer.",
          "status": "workshop",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "Executive Summary; §2.1; R1 ~13–24 min; Flipchart F4",
          "notes": ""
        },
        {
          "id": "rt3-p3",
          "title": "Trust that students want to learn",
          "summary": "Design learning and AI expectations from curiosity, partnership, and emerging professional agency rather than default suspicion or anti-cheating policing—while preserving clear boundaries, verification, and accountability.",
          "status": "workshop",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "Executive Summary; §3.5; R2 lines 241–260, 1161–1412; Flipchart F4",
          "notes": ""
        },
        {
          "id": "rt3-p4",
          "title": "Metacognition: 'Learn how learning works' (delivery contested)",
          "summary": "Students need to recognise what they genuinely understand, when to practice independently vs. consult AI, and that understanding differs from ability to apply. Valued in principle, but standalone course vs. embedded delivery remained disputed.",
          "status": "contested",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "§2.4, §3.4, §4; R1 ~39–43 min; R2 lines 453–529; Flipchart F2",
          "notes": ""
        }
      ],
      "shifts": {
        "remain": [
          {
            "text": "Hands-on experimentation, constructive failure, peer discussion, and meaningful human contact with teachers and industry.",
            "status": "workshop",
            "sourceId": "RT3_REPORT",
            "sourceAnchor": "§2.2; R1 ~16–19, 34–46 min; F1/F2"
          },
          {
            "text": "Productive cognitive struggle and independent verification against physical or numerical reality.",
            "status": "workshop",
            "sourceId": "RT3_REPORT",
            "sourceAnchor": "§2.1, §2.4; R1 ~21–24, 39–56 min"
          }
        ],
        "change": [
          {
            "text": "Reframe 'teacher designs AI' into 'teachers design pedagogical conditions for AI-on, guided-AI, and AI-off learning' rather than requiring every lecturer to build custom bots.",
            "status": "editorial",
            "sourceId": "RT3_REPORT",
            "sourceAnchor": "§3.3, §4; R2 lines 300–445; F2"
          },
          {
            "text": "Move from policing/fraud-prevention framing toward transparent expectations rooted in curiosity and student agency.",
            "status": "workshop",
            "sourceId": "RT3_REPORT",
            "sourceAnchor": "§3.5; R2 lines 1161–1412; F4"
          }
        ],
        "add": [
          {
            "text": "Deliberate AI-on / guided-AI / AI-off learning design patterns (concept-to-test, troubleshooting, foundations transfer) with metacognitive reflection.",
            "status": "editorial",
            "sourceId": "RT3_REPORT",
            "sourceAnchor": "§5, §8 (Editorial examples aligned with workshop)"
          },
          {
            "text": "Responsive AI tutoring for explanations, unlimited practice, and immediate feedback—explicitly designed to ask questions rather than supply answers.",
            "status": "workshop",
            "sourceId": "RT3_REPORT",
            "sourceAnchor": "§2.3; R1 ~25–38 min"
          }
        ],
        "reduce": [
          {
            "text": "Equating polished AI-generated deliverables with evidence of learning—risking non-acquisition of basic skills before students ever master them.",
            "status": "workshop",
            "sourceId": "RT3_REPORT",
            "sourceAnchor": "§2.1; R1 ~13–24 min; F1/F3"
          },
          {
            "text": "Excessive deadline stacking and creeping summative testing disguised as 'short-cycle assessment-as-learning'.",
            "status": "contested",
            "sourceId": "RT3_REPORT",
            "sourceAnchor": "§3.4, §6; R2 lines 563–779; F2"
          }
        ]
      },
      "tensions": [
        {
          "id": "rt3-t1",
          "title": "Open Issue Q1: Who should shape AI use in learning?",
          "description": "Round 1's 'Teacher designs the AI students use' drew heavy red-dot objections in Round 2 over feasibility, staff capacity, embedded AI in engineering software, and the reality that students keep using familiar general-purpose AI tools outside class.",
          "status": "contested",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "§3.3, §6; R2 lines 300–445; F2; Revised Slide Q1"
        },
        {
          "id": "rt3-t2",
          "title": "Open Issue Q2: How to scaffold without over-testing?",
          "description": "Advocates saw short-cycle formative checks as helpful scaffolding; critics warned strongly against deadline pressure, micromanagement, stress, and undermining student autonomy and self-regulation.",
          "status": "contested",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "§3.4, §6; R1 ~49–56 min; R2 lines 563–779, 1386–1412; F2; Revised Slide Q2"
        },
        {
          "id": "rt3-t3",
          "title": "Compelling campus community vs. commuting & resource realities",
          "description": "Building a vibrant social learning ecosystem requires attractive spaces, people, and coaching time—yet commuting distances, housing constraints, and staff workload limit participation.",
          "status": "contested",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "§3.2, §6; R2 lines 840–1012"
        }
      ],
      "mitLinks": [
        {
          "id": "rt3-m1",
          "mitSection": "§2.4 (p. 5–6) & §2.7 (p. 7)",
          "mitTitle": "Productive struggle, 'cognitive surrender' & new social contract",
          "relation": "Reinforces",
          "insight": "MIT warns that chatbot shortcuts trigger 'cognitive surrender' and erode the social contract. Students must understand that the primary product of education is not a GPA or deliverable, but themselves—requiring metacognition and personal agency.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§2.4, p. 5–6; §2.7, p. 7"
        },
        {
          "id": "rt3-m2",
          "mitSection": "§3.1.4 (p. 13–14) & §3.2.1–3.2.2 (p. 19–20)",
          "mitTitle": "Structured in-person social learning & campus belonging",
          "relation": "Extends / Tool",
          "insight": "Recommends embedding a regular in-person social component into EVERY subject (weekly staff check-ins, TA-guided problem-solving, rubric feedback dialogues) plus community rituals and wellbeing support—noting undergrads feel more 'replaceable' (40%) than 'capable' (34%).",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.1.4, p. 13–14; §3.2.1–3.2.2, p. 19–20; App. C.2, p. 35"
        },
        {
          "id": "rt3-m3",
          "mitSection": "§2.3 (p. 5) & §3.2.3 (p. 20–21)",
          "mitTitle": "Avoiding mutual suspicion & instructor AI disclosure",
          "relation": "Nuance / Addition",
          "insight": "Adds a crucial angle for RT3's trust principle: policing creates 'an underground river of mutual suspicion', while undisclosed instructor AI use for slides or grading feels like a double standard to students. Transparent modelling by teachers strengthens the social contract.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§2.3, p. 5; §3.2.3, p. 20–21"
        }
      ],
      "actions": [
        {
          "id": "rt3-a1",
          "title": "Pilot authentic, social, AI-aware ME learning experiences",
          "description": "Connect social learning with practical validation: pilot projects where students use AI to explore concepts while independently justifying assumptions, building/measuring, and explaining discrepancies with physical results alongside peers and industry partners.",
          "actors": [
            "Programme Teams",
            "Workfield Partners"
          ],
          "firstStep": "Run 2–3 concept-to-test ME pilot modules and evaluate student explanations, physical test evidence, and observed peer/teacher interaction.",
          "status": "editorial",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "§7 Action 01; §8; Revised Slide Action 1 (Editorial proposal)"
        },
        {
          "id": "rt3-a2",
          "title": "Develop and evaluate AI-on / guided-AI / AI-off learning design patterns",
          "description": "Replace the contested 'every teacher builds AI' idea with shareable pedagogical design patterns combining deliberate AI-on, guided-AI, and AI-off moments with metacognitive reflection—and study actual student tool uptake.",
          "actors": [
            "Course Teams",
            "Educational Support / CTL",
            "NMEC"
          ],
          "firstStep": "Publish a compact set of ME learning design patterns (troubleshooting, foundations transfer, design review) and test uptake against general-purpose AI tools.",
          "status": "editorial",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "§7 Action 02; §8; Revised Slide Action 2 (Editorial proposal)"
        },
        {
          "id": "rt3-a3",
          "title": "Resource teacher contact, coaching, staff AI skills & learning spaces",
          "description": "Make human-centred social learning and safe experimentation feasible without escalating assessment burden or teacher burnout; review deadline density and participation barriers.",
          "actors": [
            "Institutional Leadership",
            "Programme Teams",
            "Student Representatives"
          ],
          "firstStep": "Audit deadline clustering per semester and allocate protected coaching and staff AI induction time.",
          "status": "editorial",
          "sourceId": "RT3_REPORT",
          "sourceAnchor": "§7 Action 03; Revised Slide Action 3 (Editorial proposal)"
        }
      ],
      "visualArtifacts": [
        {
          "sourceId": "RT3_F1",
          "label": "F1 — Round 1 Post-its (IMG_9147)",
          "caption": "Initial Round 1 observations and clustering of where AI strengthens or weakens deep learning."
        },
        {
          "sourceId": "RT3_F2",
          "label": "F2 — Principles & Review Marks (IMG_9149)",
          "caption": "Draft design principles with Round 2 green/red review stickers showing contested points."
        },
        {
          "sourceId": "RT3_F3",
          "label": "F3 — Additional Post-it View (IMG_9146)",
          "caption": "Detailed view of Round 1 post-it contributions."
        },
        {
          "sourceId": "RT3_F4",
          "label": "F4 — Final 3 Headlines (IMG_9152)",
          "caption": "Final Round 2 synthesis flipchart showing the three enduring headline principles and closing concerns."
        }
      ],
      "primarySources": [
        "RT3_REPORT",
        "RT3_SLIDES_REV",
        "RT3_R1_TXT",
        "RT3_R2_TXT",
        "RT3_F1",
        "RT3_F2",
        "RT3_F3",
        "RT3_F4",
        "MIT_REPORT"
      ]
    },
    {
      "id": "rt4",
      "number": 4,
      "shortName": "Assessment",
      "title": "Assessment: Evidence of Learning in the AI Era",
      "keyQuestion": "How do we know that students understand and can apply what they learned when AI is available?",
      "moderator": "Joris Remmers / Nick Jaensson",
      "rapporteur": "Diletta Giuntini (briefing) · Editorial summary from Sessions 1 & 2",
      "maturityBadge": "Editorial Synthesis (~30 participants)",
      "maturityLevel": "synthesized",
      "maturityNote": "Consolidated from AI-generated transcripts of Sessions 1 & 2. Recommendations synthesise Session 2 priorities supported by Session 1 themes and are explicitly labelled as editorial synthesis, not formally voted resolutions.",
      "keyMessage": "In the age of AI, assessment must continue to safeguard fundamental knowledge while increasingly focusing on individual understanding, human interaction, and the ability to apply knowledge responsibly in authentic professional contexts.",
      "keyMessageStatus": "editorial",
      "keyMessageSource": {
        "sourceId": "RT4_DOC",
        "anchor": "§4 Proposed key message for the national discussion"
      },
      "pillars": [
        {
          "id": "rt4-p1",
          "title": "From final products to demonstrable individual learning",
          "summary": "Take-home reports, coding exercises, and presentations are no longer reliable standalone proof of competence. Even process artefacts (portfolios, progress logs) can be AI-fabricated—so personal human interaction (milestones, check-ins, short oral defences, master–apprentice supervision like MSc theses) remains indispensable.",
          "status": "workshop",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§2.1 (From assessing products to demonstrating individual learning)",
          "notes": ""
        },
        {
          "id": "rt4-p2",
          "title": "Dual-track assessment: independent fundamentals & AI-enabled competence",
          "summary": "Explicitly separate learning outcomes students must demonstrate without AI (e.g. core mathematics, mechanics, independent algorithmic understanding) from authentic professional competences using AI responsibly—avoiding a false binary between AI-free exams and unrestricted AI tasks.",
          "status": "workshop",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§2.2, §3.1, §4",
          "notes": ""
        },
        {
          "id": "rt4-p3",
          "title": "Assessment for learning, not merely certification or compliance",
          "summary": "Excessive compulsory deadlines and heavy reporting pressure push time-constrained students toward superficial AI reliance. Authentic industry challenges, personal teacher contact, and meaningful student agency stimulate intrinsic engagement.",
          "status": "workshop",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§2.3, §3.3",
          "notes": ""
        },
        {
          "id": "rt4-p4",
          "title": "Purposeful diversity of formats & authentic deliverables",
          "summary": "Match assessment format to learning outcome: retain written exams for fundamentals, while replacing automatic lengthy written reports with authentic deliverables (technical docs, calculations, design drawings, datasets, videos, portfolios) paired with short oral defences.",
          "status": "workshop",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§2.4, §2.5",
          "notes": ""
        }
      ],
      "shifts": {
        "remain": [
          {
            "text": "Rigorous, independent written/controlled assessment of essential disciplinary foundations (maths, mechanics, core programming).",
            "status": "workshop",
            "sourceId": "RT4_DOC",
            "sourceAnchor": "§2.2, §2.4, §3.1"
          },
          {
            "text": "Master–apprentice style continuous supervision and oral defence (exemplified by MSc thesis supervision).",
            "status": "workshop",
            "sourceId": "RT4_DOC",
            "sourceAnchor": "§2.1, §3.2"
          }
        ],
        "change": [
          {
            "text": "Shift focus from grading static final reports to verifying reasoning, decision-making, and individual contribution in real time.",
            "status": "workshop",
            "sourceId": "RT4_DOC",
            "sourceAnchor": "§2.1, §2.4, §2.5"
          },
          {
            "text": "Critically review learning outcomes to distinguish what must be mastered independently vs. delegated to AI.",
            "status": "workshop",
            "sourceId": "RT4_DOC",
            "sourceAnchor": "§2.2"
          }
        ],
        "add": [
          {
            "text": "Short structured individual oral check-ins during project work, peer-to-peer and senior-student mentoring to aid scalability.",
            "status": "workshop",
            "sourceId": "RT4_DOC",
            "sourceAnchor": "§3.2, §4"
          },
          {
            "text": "Flexible deliverable formats (technical documentation, datasets, videos, portfolios) and thoughtful flexibility in assessment timing.",
            "status": "workshop",
            "sourceId": "RT4_DOC",
            "sourceAnchor": "§2.5, §3.3, §4"
          }
        ],
        "reduce": [
          {
            "text": "Standalone take-home reports and conventional assignments treated as sole evidence of individual mastery.",
            "status": "workshop",
            "sourceId": "RT4_DOC",
            "sourceAnchor": "§2.1, §2.5"
          },
          {
            "text": "Unnecessary deadline density and bureaucratic reporting requirements that trigger shortcut AI use.",
            "status": "workshop",
            "sourceId": "RT4_DOC",
            "sourceAnchor": "§2.3, §3.3"
          }
        ]
      },
      "tensions": [
        {
          "id": "rt4-t1",
          "title": "Human-centred oral/process assessment vs. large-cohort scalability",
          "description": "The most significant unresolved challenge: how to sustain meaningful personal interactions and reliable evidence of individual learning in programmes with hundreds or thousands of students without unsustainable staff workloads.",
          "status": "contested",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§2.4, §4 (Most significant unresolved challenge)"
        },
        {
          "id": "rt4-t2",
          "title": "Fairness across AI access, oral-exam anxiety & group work",
          "description": "Unequal access to paid AI models, differing student comfort/equity in oral exams, obscured individual contributions in team products, and reliability/dehumanisation risks of AI-automated grading.",
          "status": "contested",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§2.4"
        },
        {
          "id": "rt4-t3",
          "title": "Reducing assessment pressure vs. scaffolding first-year study habits",
          "description": "Some argued intrinsic motivation reduces the need for frequent intermediate checks; others stressed that first-year students still need structure, feedback, and accountability.",
          "status": "contested",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§2.3, §3.3"
        }
      ],
      "mitLinks": [
        {
          "id": "rt4-m1",
          "mitSection": "§3.1.2 (p. 12) & §3.1.6 (p. 15)",
          "mitTitle": "Durable assessment & rethinking grades/incentives",
          "relation": "Reinforces & Extends",
          "insight": "Warns that merely increasing in-class exam weight narrows what a degree signals and lowers investment in deep projects. Recommends oral exams, portfolios, out-of-class work paired with in-class dialogue, rejecting grade rationing, and exploring mastery/competency-based models.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.1.2, p. 12; §3.1.6, p. 15"
        },
        {
          "id": "rt4-m2",
          "mitSection": "§3.1.8 (p. 16) & App. B (p. 29–30)",
          "mitTitle": "4-option traffic-light AI policy menu with learning rationale",
          "relation": "Extends / Tool",
          "insight": "Provides a standardized, adaptable syllabus menu (Unrestricted / Limited Support Tool / Required / Strictly Prohibited) ALWAYS paired with an explicit pedagogical rationale tied to course learning goals—eliminating student confusion.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.1.8, p. 16; Appendix B, p. 29–30"
        },
        {
          "id": "rt4-m3",
          "mitSection": "§3.1.9 (p. 17) & §3.2.3 (p. 21)",
          "mitTitle": "Caution on AI detectors, lockdown browsers & AI graders",
          "relation": "Extends / Evidence",
          "insight": "Advises against relying on AI detectors (arms race, false positives hurting non-native/neurodivergent students) and buggy surveillance lockdown browsers; endorses version-history platforms and giving AI rubric-checkers directly to students for formative self-feedback rather than machine-only grading (only 7% of MIT instructors use AI for grading).",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.1.9, p. 17; §3.2.3, p. 21; App. C.1, p. 31"
        }
      ],
      "actions": [
        {
          "id": "rt4-a1",
          "title": "Safeguard fundamental knowledge & align assessment explicitly with AI-on/AI-off outcomes",
          "description": "Maintain rigorous independent assessment for essential foundations while distinguishing without-AI vs. with-AI competences across each programme.",
          "actors": [
            "Programme Teams",
            "Examination Boards"
          ],
          "firstStep": "Map every programme's assessment matrix into 'AI-free foundational verification' vs. 'AI-integrated authentic competence' using a shared traffic-light policy menu.",
          "status": "editorial",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§3 Recommendation 1 (Editorial synthesis)"
        },
        {
          "id": "rt4-a2",
          "title": "Make human interaction & individual learning visible at scale",
          "description": "Pair written/practical work with short structured individual oral defences, intermediate milestones, and master–apprentice/senior-student mentoring models.",
          "actors": [
            "Course Teams",
            "Programme Teams",
            "Institutional Leadership"
          ],
          "firstStep": "Pilot scalable 10-minute structured oral verification protocols supported by trained senior-student TAs in high-enrolment project courses.",
          "status": "editorial",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§3 Recommendation 2 & §4 (Editorial synthesis)"
        },
        {
          "id": "rt4-a3",
          "title": "Strengthen motivation, autonomy & authentic deliverables",
          "description": "Reduce unnecessary assessment pressure and experiment with alternative deliverables (technical docs, datasets, portfolios, videos) and flexible timing while keeping strong first-year guidance.",
          "actors": [
            "Course Teams",
            "Examination Boards",
            "Workfield Partners"
          ],
          "firstStep": "Replace at least one conventional lengthy project report per year with an authentic engineering dossier + brief defence.",
          "status": "editorial",
          "sourceId": "RT4_DOC",
          "sourceAnchor": "§3 Recommendation 3 & §4 (Editorial synthesis)"
        }
      ],
      "visualArtifacts": [],
      "primarySources": [
        "RT4_DOC",
        "RT4_SLIDES",
        "MIT_REPORT",
        "HBO_BRAINSTORM"
      ]
    },
    {
      "id": "rt5",
      "number": 5,
      "shortName": "Implementation",
      "title": "Implementation: Staff, Tools, Governance & National Collaboration",
      "keyQuestion": "What do programmes, teachers and institutions need to implement AI-aware Mechanical Engineering Education effectively?",
      "moderator": "Herman van der Kooij",
      "rapporteur": "René Alderliesten",
      "maturityBadge": "Uniform Output Template (Items 1–10)",
      "maturityLevel": "template",
      "maturityNote": "Completed uniform rapporteur output template directly naming responsible actors (NMEC, Faculty boards/CvB/CTL, Ministry of Education). Compact and action-focused; underlying participant arguments and cost/feasibility analyses still require elaboration.",
      "keyMessage": "The government should facilitate a national infrastructure of equitable AI tools and teacher training, while NMEC coordinates a shared community to exchange pilots and practices across institutions.",
      "keyMessageStatus": "workshop",
      "keyMessageSource": {
        "sourceId": "RT5_DOC",
        "anchor": "Items 9 & 10 (One sentence for national document & NMEC action)"
      },
      "pillars": [
        {
          "id": "rt5-p1",
          "title": "Equity of access via national AI tool infrastructure",
          "summary": "Current AI adoption across Dutch institutes is ad hoc (some hold premium licences, others do not). Wealthy students must never outperform peers due to licence fees—requiring easy, equitable, nationally coordinated access to SOTA AI models, workflows, and agent teams without single-vendor lock-in.",
          "status": "workshop",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Items 1, 2, 4, 6.3, 7.1",
          "notes": ""
        },
        {
          "id": "rt5-p2",
          "title": "Staff AI capability, formal qualification & protected time",
          "summary": "Students currently outpace educators in AI fluency. Teachers need structured training, official recognition embedded in teaching qualifications (including current staff), trust-building, and explicit task relief—freezing or stopping legacy tasks to accommodate time-intensive shifts like oral assessments.",
          "status": "workshop",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Items 1, 3, 5, 7.2, 7.4",
          "notes": ""
        },
        {
          "id": "rt5-p3",
          "title": "Agile quality assurance & coordinated risk-piloting",
          "summary": "Adaptation requires rapid experimentation and learning by failure. Quality assurance policies must explicitly allow controlled flexibility and piloting rather than obstructing educational innovation.",
          "status": "workshop",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Items 3, 6.2, 7.3, 7.5",
          "notes": ""
        },
        {
          "id": "rt5-p4",
          "title": "Shared NMEC community of practice & toolbox",
          "summary": "Establish a shared national environment coordinated by NMEC where educators and institutes continuously exchange pilots, teaching practices, workflows, and lessons learned.",
          "status": "workshop",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Items 4, 6.1, 7.1, 7.5, 10",
          "notes": ""
        }
      ],
      "shifts": {
        "remain": [
          {
            "text": "Equality in education: student performance must never depend on personal ability to pay for premium AI licences.",
            "status": "workshop",
            "sourceId": "RT5_DOC",
            "sourceAnchor": "Item 2"
          }
        ],
        "change": [
          {
            "text": "Build an institutional sense of urgency and move from ad-hoc individual efforts to coordinated national/institutional action.",
            "status": "workshop",
            "sourceId": "RT5_DOC",
            "sourceAnchor": "Items 1, 3"
          },
          {
            "text": "Embed AI proficiency and trust-building formally into teaching qualifications (including existing staff) and make quality assurance pilot-friendly.",
            "status": "workshop",
            "sourceId": "RT5_DOC",
            "sourceAnchor": "Items 3, 7.2, 7.3"
          }
        ],
        "add": [
          {
            "text": "NMEC shared community & national toolbox providing equitable access to SOTA models, workflows, and agent teams.",
            "status": "workshop",
            "sourceId": "RT5_DOC",
            "sourceAnchor": "Items 4, 6.1, 7.1, 10"
          },
          {
            "text": "Dedicated government/institutional funding for staff relief and coordinated risk-piloting ('learn by failure').",
            "status": "workshop",
            "sourceId": "RT5_DOC",
            "sourceAnchor": "Items 7.4, 7.5"
          }
        ],
        "reduce": [
          {
            "text": "Stop or freeze lower-priority legacy tasks so educators gain real hours for AI redesign and oral/interactive assessments.",
            "status": "workshop",
            "sourceId": "RT5_DOC",
            "sourceAnchor": "Item 5"
          }
        ]
      },
      "tensions": [
        {
          "id": "rt5-t1",
          "title": "What constitutes responsible & sustainable AI use?",
          "description": "Explicitly flagged as an unresolved question—balancing rapid adoption of SOTA models and agent teams with environmental sustainability, energy impact, and ethical boundaries.",
          "status": "contested",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Item 8.1 (Tensions / unresolved questions)"
        },
        {
          "id": "rt5-t2",
          "title": "Institutional agility vs. the pace of AI evolution",
          "description": "Are Dutch higher-education governance structures, quality assurance frameworks, and funding cycles flexible enough to adapt to AI's compressed timescale?",
          "status": "contested",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Item 8.2 (Tensions / unresolved questions)"
        }
      ],
      "mitLinks": [
        {
          "id": "rt5-m1",
          "mitSection": "§3.3.7–3.3.8 (p. 25–26)",
          "mitTitle": "Equitable, model-agnostic infrastructure ('Parley') & data privacy",
          "relation": "Extends / Tool",
          "insight": "MIT directly mirrors RT5's equity warning ($200/mo commercial plans vs. peers who cannot afford them) through Parley: a model-agnostic institutional platform offering commercial + open models, coding APIs, privacy protection (no training capture), and equal user credits.",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.3.7–3.3.8, p. 25–26"
        },
        {
          "id": "rt5-m2",
          "mitSection": "§3.3.1–3.3.5 (p. 23–24)",
          "mitTitle": "Governance & support architecture: AI Leads, Fellows, Pilot Fund & CoPs",
          "relation": "Extends / Tool",
          "insight": "Offers a concrete organizational blueprint: an ongoing AI & Education committee, department-level AI Leads, an AI Implementation Team & Fellows (blending AI + learning science), an AI Pilot Fund (TA/summer/AI-credit grants), and discipline-grounded 'lunch-and-learn' CoPs (avoiding generic checkbox training).",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.3.1–3.3.5, p. 23–24"
        },
        {
          "id": "rt5-m3",
          "mitSection": "§3.3.6, §3.3.9–3.3.10 (p. 24, 26–27)",
          "mitTitle": "Metrics, privacy/logging rules & environmental footprint transparency",
          "relation": "Extends / Tool",
          "insight": "Addresses RT5's sustainability tension directly: publish per-model environmental/financial cost estimates, audit institutional AI footprint, track student engagement/wellbeing metrics, and set transparent logging/privacy policies (balancing learning analytics vs. personal confidentiality).",
          "sourceId": "MIT_REPORT",
          "sourceAnchor": "§3.3.6, p. 24; §3.3.9–3.3.10, p. 26–27"
        }
      ],
      "actions": [
        {
          "id": "rt5-a1",
          "title": "Create a shared NMEC community & repository to exchange pilots and practices",
          "description": "Coordinate a national Dutch ME community of practice (spanning WO, HBO, CTLs, and workfield) to share AI-aware courses, assessment pilots, workflows, and failures openly.",
          "actors": [
            "NMEC"
          ],
          "firstStep": "Launch an NMEC AI-in-ME working group and lightweight quarterly 'pilot-exchange' showcase across all member institutions.",
          "status": "workshop",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Items 6.1 & 10"
        },
        {
          "id": "rt5-a2",
          "title": "Start internal institutional rethinking: flexible QA, staff relief & pilot space",
          "description": "Empower faculty boards, executive boards (CvB), and Centres for Teaching & Learning (CTL) to enable risk-piloting within quality assurance and explicitly free up teacher hours by stopping legacy tasks.",
          "actors": [
            "Institutional Leadership",
            "Educational Support / CTL"
          ],
          "firstStep": "Establish a fast-track 'curricular pilot pathway' with Examination Boards and allocate protected redesign hours / micro-grants.",
          "status": "workshop",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Items 5, 6.2, 7.3, 7.5"
        },
        {
          "id": "rt5-a3",
          "title": "Advocate for national AI tool infrastructure & teacher training funding",
          "description": "Call on the Ministry of Education (OCW) and national partners (e.g. SURF) to fund equitable, model-agnostic AI infrastructure (avoiding commercial lock-in) and formal teacher AI professionalisation.",
          "actors": [
            "Ministry of Education / National",
            "NMEC"
          ],
          "firstStep": "Submit a joint NMEC brief aligned with SURF/sector initiatives specifying ME requirements (coding agents, privacy-safe models, compute & equity).",
          "status": "workshop",
          "sourceId": "RT5_DOC",
          "sourceAnchor": "Items 6.3, 7.1, 7.2, 7.4, 9"
        }
      ],
      "visualArtifacts": [],
      "primarySources": [
        "RT5_DOC",
        "RT5_SLIDES",
        "MIT_REPORT",
        "WO_BRAINSTORM"
      ]
    }
  ],
  "crossCuttingTensions": [
    {
      "id": "cc-1",
      "title": "Convincing AI Output vs. Genuine Engineering Mastery",
      "summary": "Across all tables, the central risk is that AI lets novices generate polished calculations, code, CAD, or reports before acquiring the foundational understanding needed to spot errors or validate against physical reality.",
      "tables": [
        "rt1",
        "rt2",
        "rt3",
        "rt4"
      ],
      "mitAnchor": "MIT §2.4 (p. 5–6), §2.7 'Cognitive Surrender' (p. 7)",
      "sources": [
        {
          "sourceId": "RT1_PDF",
          "anchor": "Skill #01 & #03"
        },
        {
          "sourceId": "RT2_DOC",
          "anchor": "Part A/B Fundamentals"
        },
        {
          "sourceId": "RT3_REPORT",
          "anchor": "§2.1 (non-acquisition)"
        },
        {
          "sourceId": "RT4_DOC",
          "anchor": "§2.1–2.2"
        },
        {
          "sourceId": "MIT_REPORT",
          "anchor": "§2.4, §2.7"
        }
      ],
      "status": "workshop"
    },
    {
      "id": "cc-2",
      "title": "Erosion of the Social Fabric & Peer Learning Communities",
      "summary": "Students increasingly turn to 1-on-1 chatbots instead of peers, TAs, office hours, or study groups—weakening communication, teamwork, belonging, and professional identity just as industry prizes human collaboration.",
      "tables": [
        "rt1",
        "rt2",
        "rt3",
        "rt4"
      ],
      "mitAnchor": "MIT §1.1 (p. 3), §3.1.4 (p. 13–14), §3.2 (p. 18–20)",
      "sources": [
        {
          "sourceId": "RT2_DOC",
          "anchor": "Part A/B Group dynamics (7 stickers)"
        },
        {
          "sourceId": "RT3_REPORT",
          "anchor": "§3.2 Social ecosystem; F4"
        },
        {
          "sourceId": "RT4_DOC",
          "anchor": "§2.1, §2.3"
        },
        {
          "sourceId": "MIT_REPORT",
          "anchor": "§1.1, §3.1.4, §3.2.1–3.2.2"
        }
      ],
      "status": "workshop"
    },
    {
      "id": "cc-3",
      "title": "Trust & Student Autonomy vs. Structure, Evidence & Over-Testing",
      "summary": "Designing from trust rather than anti-cheating policing is widely desired, yet educators still need reliable individual evidence of learning. Excessive milestones or short-cycle tests risk stress, micromanagement, and shortcut AI use.",
      "tables": [
        "rt3",
        "rt4"
      ],
      "mitAnchor": "MIT §2.3 (p. 5), §3.1.6 (p. 15), §3.1.8–3.1.9 (p. 16–17), App. B",
      "sources": [
        {
          "sourceId": "RT3_REPORT",
          "anchor": "§3.4–3.5, §6; F2"
        },
        {
          "sourceId": "RT4_DOC",
          "anchor": "§2.3, §3.3"
        },
        {
          "sourceId": "MIT_REPORT",
          "anchor": "§2.3, §3.1.8–3.1.9, App. B"
        }
      ],
      "status": "contested"
    },
    {
      "id": "cc-4",
      "title": "Human-Centred Pedagogy & Oral Defences vs. Scalability & Staff Workload",
      "summary": "More coaching, labs, design reviews, and oral examinations are the strongest antidotes to AI shortcuts—yet in cohorts of hundreds to thousands of students they are impossible without stopping legacy tasks, funding TAs, and redesigning work.",
      "tables": [
        "rt3",
        "rt4",
        "rt5"
      ],
      "mitAnchor": "MIT §3.1.2 (p. 12), §3.1.7 (p. 15–16), §3.3.3–3.3.4 (p. 23–24)",
      "sources": [
        {
          "sourceId": "RT3_REPORT",
          "anchor": "§6 Educational ambition vs. capacity"
        },
        {
          "sourceId": "RT4_DOC",
          "anchor": "§2.4, §4 Unresolved scalability challenge"
        },
        {
          "sourceId": "RT5_DOC",
          "anchor": "Items 5, 6.2, 7.4"
        },
        {
          "sourceId": "MIT_REPORT",
          "anchor": "§3.1.2, §3.1.7, §3.3.3–3.3.4"
        }
      ],
      "status": "contested"
    },
    {
      "id": "cc-5",
      "title": "Equitable Access, Data Privacy & Environmental Sustainability",
      "summary": "Paid $200/mo AI tiers create stark performance inequities ('grading the AI, not the student'), while commercial tools pose confidentiality/IP hazards for industry projects and raise growing energy/sustainability concerns.",
      "tables": [
        "rt1",
        "rt2",
        "rt4",
        "rt5"
      ],
      "mitAnchor": "MIT §3.3.7 'Parley' (p. 25), §3.3.8–3.3.10 (p. 25–27)",
      "sources": [
        {
          "sourceId": "RT1_PDF",
          "anchor": "Post-its #27, #31, #37"
        },
        {
          "sourceId": "RT2_DOC",
          "anchor": "Part B Financial considerations"
        },
        {
          "sourceId": "RT4_DOC",
          "anchor": "§2.4 Fairness"
        },
        {
          "sourceId": "RT5_DOC",
          "anchor": "Items 2, 7.1, 8.1"
        },
        {
          "sourceId": "MIT_REPORT",
          "anchor": "§3.3.7–3.3.10"
        }
      ],
      "status": "contested"
    },
    {
      "id": "cc-6",
      "title": "Pace of AI Change vs. Curricular & Governance Agility (HBO & WO)",
      "summary": "AI capabilities evolve faster than traditional curriculum accreditation and QA cycles—requiring controlled risk-piloting, shared national communities, and distinct pathways respecting both HBO and WO profiles.",
      "tables": [
        "rt2",
        "rt3",
        "rt5"
      ],
      "mitAnchor": "MIT §2.1–2.2 (p. 4), §3.1.10 (p. 18), §3.3.1–3.3.5 (p. 23–24)",
      "sources": [
        {
          "sourceId": "RT2_DOC",
          "anchor": "Part B HBO vs. WO & #3 Flexibility"
        },
        {
          "sourceId": "RT5_DOC",
          "anchor": "Items 1, 3, 7.3, 7.5, 8.2"
        },
        {
          "sourceId": "MIT_REPORT",
          "anchor": "§2.1–2.2, §3.1.10, §3.3.1"
        }
      ],
      "status": "contested"
    }
  ],
  "mitFramework": {
    "intro": "MIT's Ad Hoc Committee on AI Use in Teaching, Learning, and Research Training (August 13, 2026) provides an institutional benchmark directly connected to the NMEC symposium through committee member Prof. Faez Ahmed (MIT Mechanical Engineering, symposium keynote speaker).",
    "guidingPrinciples": [
      {
        "num": "2.1",
        "title": "Be humble",
        "summary": "AI evolves faster than institutions can fully analyze; treat policies as iterative and prepare for course corrections.",
        "mapsTo": [
          "rt5"
        ],
        "anchor": "MIT §2.1, p. 4"
      },
      {
        "num": "2.2",
        "title": "Be bold",
        "summary": "Uncertainty is no excuse for patches and duct tape; redesign learning, assessment, and curricula strategically.",
        "mapsTo": [
          "rt2",
          "rt5"
        ],
        "anchor": "MIT §2.2, p. 4–5"
      },
      {
        "num": "2.3",
        "title": "Put humanity front and center",
        "summary": "Protect human flourishing, mentorship, and apprenticeship; avoid mutual suspicion from policing or dehumanised grading.",
        "mapsTo": [
          "rt3",
          "rt4"
        ],
        "anchor": "MIT §2.3, p. 5"
      },
      {
        "num": "2.4",
        "title": "Lean into learning",
        "summary": "Establish a new social contract: education is productive struggle and its real product is student growth, metacognition, and agency.",
        "mapsTo": [
          "rt3",
          "rt4"
        ],
        "anchor": "MIT §2.4, p. 5–6"
      },
      {
        "num": "2.5",
        "title": "Teach with intentionality",
        "summary": "Use backward design: define what students must know, do, and value first—then decide where AI helps or harms.",
        "mapsTo": [
          "rt2",
          "rt3"
        ],
        "anchor": "MIT §2.5, p. 6"
      },
      {
        "num": "2.6",
        "title": "No one size fits all",
        "summary": "Avoid a single uniform rule; provide a shared departmental policy menu tailored by discipline and study year.",
        "mapsTo": [
          "rt2",
          "rt4",
          "rt5"
        ],
        "anchor": "MIT §2.6, p. 7"
      },
      {
        "num": "2.7",
        "title": "Augmentation not automation",
        "summary": "Shape 'pro-learner AI' to expand curiosity and capability rather than triggering 'cognitive surrender' and social isolation.",
        "mapsTo": [
          "rt1",
          "rt3"
        ],
        "anchor": "MIT §2.7, p. 7"
      },
      {
        "num": "2.8",
        "title": "Think beyond classroom & campus",
        "summary": "Resist a transactional model of degrees; cultivate judgment, collaboration, and responsibility for a shared human world.",
        "mapsTo": [
          "rt1",
          "rt3"
        ],
        "anchor": "MIT §2.8, p. 8"
      }
    ],
    "syllabusMenu": [
      {
        "code": "B.1",
        "signal": "green",
        "label": "Unrestricted GenAI Use",
        "policy": "Any GenAI allowed for assignments.",
        "bestFor": "Courses with AI-free in-class assessments, ambitious capstone builds, or tasks where evaluating/integrating AI output is the core learning goal (pair with disclosure/reflection).",
        "anchor": "MIT App. B.1, p. 29–30"
      },
      {
        "code": "B.2",
        "signal": "amber",
        "label": "Limited: Support Tool Only",
        "policy": "Allowed for brainstorming, tutoring, debugging, editing; prohibited for generating full solutions.",
        "bestFor": "Core problem-solving courses where independent mastery is central (requires clear stage-by-stage boundary specification).",
        "anchor": "MIT App. B.2, p. 30"
      },
      {
        "code": "B.3",
        "signal": "blue",
        "label": "Required GenAI Use",
        "policy": "Designated AI tools and workflows must be used and documented.",
        "bestFor": "Courses teaching prompt/constraint specification, AI-assisted engineering design, critique of model outputs, and human-AI collaboration.",
        "anchor": "MIT App. B.3, p. 30"
      },
      {
        "code": "B.4",
        "signal": "red",
        "label": "Strictly Prohibited",
        "policy": "No GenAI permitted in any form.",
        "bestFor": "Controlled in-class / lab foundational verification. MIT warns this is virtually unenforceable out-of-class and risks false accusations.",
        "anchor": "MIT App. B.4, p. 30"
      }
    ],
    "surveyHighlights": [
      {
        "metric": "90%",
        "value": 90,
        "label": "MIT undergrads somewhat or very concerned about overreliance on LLMs (67% very concerned)",
        "survey": "Fall 2025 Tech Survey (N=1,002)",
        "anchor": "MIT App. C.3, p. 38",
        "tone": "warn"
      },
      {
        "metric": "74%",
        "value": 74,
        "label": "Cite inaccuracy & hallucinations as a major consideration in AI use",
        "survey": "Spring 2026 AI Survey (N=1,632)",
        "anchor": "MIT App. C.1, p. 33",
        "tone": "warn"
      },
      {
        "metric": "70% vs 25%",
        "value": 25,
        "label": "70% agree AI proficiency is vital for careers, yet only 25% feel MIT prepares them adequately",
        "survey": "Fall 2025 Tech Survey (N=1,002)",
        "anchor": "MIT App. C.3, p. 38; §3.2.4, p. 21",
        "tone": "teal"
      },
      {
        "metric": "68%",
        "value": 68,
        "label": "Worry about becoming dependent on AI for coursework (32% somewhat + 36% strongly agree)",
        "survey": "Spring 2026 AI Survey (N=1,632)",
        "anchor": "MIT App. C.1, p. 32",
        "tone": "warn"
      },
      {
        "metric": "40% vs 34%",
        "value": 40,
        "label": "Undergrads report AI makes them feel more 'replaceable' (40%) than 'capable' (34%)",
        "survey": "Spring 2026 QoL Survey (N≈8,200)",
        "anchor": "MIT App. C.2, p. 35",
        "tone": "alert"
      },
      {
        "metric": "7%",
        "value": 7,
        "label": "Instructors using AI for automated grading or feedback (vs. 49% for routine admin tasks)",
        "survey": "Spring 2026 AI Survey (N=1,632)",
        "anchor": "MIT App. C.1, p. 31",
        "tone": "navy"
      }
    ]
  }
};
